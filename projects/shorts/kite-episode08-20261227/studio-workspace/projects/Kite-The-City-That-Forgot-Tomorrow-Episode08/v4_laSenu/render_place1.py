import base64, json, os, pathlib, queue, subprocess, threading, time
from PIL import Image

V4 = pathlib.Path(__file__).parent
DUR = 16.51
FPS = 30
TOTAL = int(round(DUR * FPS))  # 495 frames (0..494 -> 16.50s)
TARGET = "Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl"

frames_dir = V4 / "frames_p1"
frames_dir.mkdir(exist_ok=True)

# Launch ONE persistent StudioMCP.exe JSON-RPC session (laSenu pipeline.md §1-2)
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
    import io
    im = Image.open(io.BytesIO(jpg_bytes)).convert("RGB")
    w, h = im.size
    crop_w = int(round(h * 9 / 16))
    if crop_w <= w:
        left = (w - crop_w) // 2
        im = im.crop((left, 0, left + crop_w, h))
    else:
        crop_h = int(round(w * 16 / 9))
        top = (h - crop_h) // 2
        im = im.crop((0, top, w, top + crop_h))
    im = im.resize((720, 1280), Image.LANCZOS)
    im.save(out_path, quality=94)

sid = None
t_start = time.time()
try:
    init = req("initialize", {"protocolVersion": "2024-11-05", "capabilities": {}, "clientInfo": {"name": "E08V4Render", "version": "1.0"}})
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
    print(f"Connected to {TARGET} ({sid})", flush=True)

    # Load pure frame(t) module + set EditQualityLevel=Level21 + warm-up frame
    luau_src = (V4 / "frame_place1.luau").read_text(encoding="utf-8")
    call("execute_luau", {"datamodel_type": "Edit", "studio_id": sid, "code": luau_src})
    call("execute_luau", {"datamodel_type": "Edit", "studio_id": sid, "code": "settings().Rendering.EditQualityLevel = Enum.QualityLevel.Level21; _G.E08V4.frame(0); return 'WARM'"})
    call("screen_capture", {"datamodel_type": "Edit", "studio_id": sid, "capture_id": "v4_render_warm"})

    rendered = 0
    for i in range(TOTAL):
        out_f = frames_dir / f"f_{i:05d}.jpg"
        if out_f.exists() and out_f.stat().st_size > 1000:
            continue
        t = i / FPS
        for attempt in range(5):
            try:
                call("execute_luau", {"datamodel_type": "Edit", "studio_id": sid, "code": f"_G.E08V4.frame({t:.4f}); return 1"})
                cap = call("screen_capture", {"datamodel_type": "Edit", "studio_id": sid, "capture_id": f"p1_{i}"})
                img_item = next(c for c in cap["content"] if c.get("type") == "image")
                crop_916_bytes(base64.b64decode(img_item["data"]), out_f)
                rendered += 1
                break
            except Exception as e:
                if attempt == 4:
                    raise
                time.sleep(0.4)
        if (i + 1) % 30 == 0 or i == TOTAL - 1:
            elapsed = time.time() - t_start
            rate = max(0.01, rendered / elapsed) if rendered else 0.0
            print(f"  Frame {i+1}/{TOTAL} (t={t:.2f}s) | {elapsed:.1f}s elapsed | {1/max(rate,0.01):.2f}s/frame", flush=True)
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

print(f"DONE rendering {TOTAL} Place 1 frames in {time.time() - t_start:.1f}s!", flush=True)
