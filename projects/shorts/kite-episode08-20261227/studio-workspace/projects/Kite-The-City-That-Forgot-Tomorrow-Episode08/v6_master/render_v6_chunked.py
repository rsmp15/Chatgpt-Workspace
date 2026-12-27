import base64, io, json, os, pathlib, queue, subprocess, threading, time
from PIL import Image

V6 = pathlib.Path(__file__).parent
DUR = 111.067
CAPTURE_FPS = 12  # 1333 optimized frames -> smooth 30fps output
TOTAL = int(round(DUR * CAPTURE_FPS))
TARGET = "Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl"

frames_dir = V6 / "frames_v6"
frames_dir.mkdir(exist_ok=True)

base = pathlib.Path(os.environ["LOCALAPPDATA"]) / "Roblox"
bins = sorted(base.glob("Versions/*/StudioMCP.exe"), key=lambda x: x.stat().st_mtime, reverse=True)
if not bins:
    raise RuntimeError("StudioMCP.exe not found")

p = subprocess.Popen(
    [str(bins[0])], cwd=str(base),
    stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
    text=True, encoding="utf-8", errors="replace", bufsize=1,
    creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
)
msgs = queue.Queue()
def reader():
    for line in p.stdout:
        try:
            msgs.put(json.loads(line))
        except ValueError:
            pass
threading.Thread(target=reader, daemon=True).start()

seq = 0
def send(obj):
    p.stdin.write(json.dumps(obj, separators=(",", ":")) + "\n")
    p.stdin.flush()

def req(method, params=None, timeout=60):
    global seq
    seq += 1
    cid = seq
    send({"jsonrpc": "2.0", "id": cid, "method": method, "params": params or {}})
    while True:
        x = msgs.get(timeout=timeout)
        if x.get("id") == cid:
            return x

def call(name, args, timeout=60):
    r = req("tools/call", {"name": name, "arguments": args}, timeout=timeout)
    out = r.get("result", r.get("error", {}))
    if "error" in r or out.get("isError"):
        raise RuntimeError(f"{name} failed: {out}")
    return out

def crop_916_bytes(jpg_bytes: bytes, out_path: pathlib.Path):
    im = Image.open(io.BytesIO(jpg_bytes)).convert("RGB")
    w, h = im.size
    cw = int(round(h * 9 / 16))
    if cw <= w:
        l = (w - cw) // 2
        im = im.crop((l, 0, l + cw, h))
    else:
        ch = int(round(w * 16 / 9))
        tp = (h - ch) // 2
        im = im.crop((0, tp, w, tp + ch))
    im = im.resize((720, 1280), Image.LANCZOS)
    im.save(out_path, quality=90)

sid = None
t_start = time.time()
prev_shot = None
try:
    init = req("initialize", {"protocolVersion": "2024-11-05", "capabilities": {}, "clientInfo": {"name": "E08V6Render", "version": "1.0"}})
    if "result" not in init:
        raise RuntimeError(str(init))
    send({"jsonrpc": "2.0", "method": "notifications/initialized"})
    req("tools/list")

    studios = []
    for _ in range(10):
        lst = call("list_roblox_studios", {})
        studios = json.loads(lst["content"][0]["text"]).get("studios", [])
        if studios:
            break
        time.sleep(1.0)
    match = [s for s in studios if s.get("file") == TARGET or s.get("id") == TARGET]
    if len(match) != 1:
        raise RuntimeError(f"Expected exact {TARGET}, got {studios}")
    sid = match[0]["id"]
    print(f"Connected to {TARGET} ({sid}) | V6 rendering {TOTAL} frames at {CAPTURE_FPS}fps (Level15)", flush=True)

    # Load fresh V6 module + reset rest cache + warm-up frame
    call("execute_luau", {"datamodel_type": "Edit", "studio_id": sid, "code": "_G.E08V6_REST=nil; return 1"})
    luau_src = (V6 / "frame_v6.luau").read_text(encoding="utf-8")
    call("execute_luau", {"datamodel_type": "Edit", "studio_id": sid, "code": luau_src})
    call("execute_luau", {"datamodel_type": "Edit", "studio_id": sid, "code": "settings().Rendering.EditQualityLevel = Enum.QualityLevel.Level15; _G.E08V6.frame(0); return 'WARM'"})
    call("screen_capture", {"datamodel_type": "Edit", "studio_id": sid, "capture_id": "v6_warm0"})

    rendered = 0
    for i in range(TOTAL):
        out_f = frames_dir / f"f_{i:05d}.jpg"
        if out_f.exists() and out_f.stat().st_size > 1000:
            continue
        t = i / CAPTURE_FPS
        for attempt in range(5):
            try:
                lbl_out = call("execute_luau", {"datamodel_type": "Edit", "studio_id": sid, "code": f"local l=_G.E08V6.frame({t:.4f}); return l"})
                lbl = lbl_out["content"][0]["text"]
                # On shot change, render 1 dummy settle frame so Studio flushes texture/camera cache (ZERO stale frames!)
                if lbl != prev_shot:
                    call("screen_capture", {"datamodel_type": "Edit", "studio_id": sid, "capture_id": f"v6settle_{i}"})
                    prev_shot = lbl
                cap = call("screen_capture", {"datamodel_type": "Edit", "studio_id": sid, "capture_id": f"v6_{i}"})
                img_item = next(c for c in cap["content"] if c.get("type") == "image")
                crop_916_bytes(base64.b64decode(img_item["data"]), out_f)
                rendered += 1
                break
            except Exception:
                if attempt == 4:
                    raise
                time.sleep(0.5)
        if (i + 1) % 100 == 0 or i == TOTAL - 1:
            elapsed = time.time() - t_start
            spf = elapsed / max(1, rendered)
            rem = (TOTAL - (i + 1)) * spf
            print(f"  Frame {i+1}/{TOTAL} (t={t:.2f}s, {lbl}) | {elapsed/60:.1f}m elapsed | {spf:.2f}s/f | ~{rem/60:.1f}m left", flush=True)
finally:
    if sid:
        try:
            call("execute_luau", {
                "datamodel_type": "Edit", "studio_id": sid,
                "code": "workspace.CurrentCamera.CameraType = Enum.CameraType.Fixed; settings().Rendering.EditQualityLevel = Enum.QualityLevel.Automatic; return 'RESET'"
            })
            print("Camera reset to Fixed, QualityLevel to Automatic.", flush=True)
        except Exception as e:
            print("Reset warning:", e, flush=True)
    p.terminate()

print(f"DONE rendering {TOTAL} Episode 08 V6 frames in {(time.time() - t_start)/60:.1f}m!", flush=True)
