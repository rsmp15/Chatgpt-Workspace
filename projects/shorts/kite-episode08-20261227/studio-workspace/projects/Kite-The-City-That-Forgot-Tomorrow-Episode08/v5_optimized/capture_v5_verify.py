import json, os, pathlib, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

V5 = pathlib.Path(__file__).parent
PROJ = V5.parent

SAMPLES = [
    (0.4,  "01 Wide Town Panorama"),
    (2.1,  "02 Calendar PAGE FLIP!"),
    (6.0,  "03 Full TODAY Sign"),
    (24.2, "04 Mina Arms FIXED!"),
    (34.5, "05 Bridge Flying Pages"),
    (50.5, "06 3 Interlocking Gears"),
]

raw_dir = V5 / "verify_raw"
raw_dir.mkdir(exist_ok=True)

cmds = [
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": (V5 / "build_v5_details.luau").read_text(encoding="utf-8")}},
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": (V5 / "frame_v5.luau").read_text(encoding="utf-8")}},
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": "_G.E08V5.frame(0); return 'WARM'"}},
    {"name": "screen_capture", "arguments": {"datamodel_type": "Edit", "capture_id": "v5_warm"}},
]
for i, (t, label) in enumerate(SAMPLES):
    cmds.append({"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": f"return _G.E08V5.frame({t:.2f})"}})
    cmds.append({"name": "screen_capture", "arguments": {"datamodel_type": "Edit", "capture_id": f"v5v_{i}"}, "image_path": str(raw_dir / f"v_{i:02d}.jpg")})
cmds.append({"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": "workspace.CurrentCamera.CameraType=Enum.CameraType.Fixed; return 'FIXED'"}})
cmds.append({"name": "save_place", "arguments": {}})

cmd_file = V5 / "verify_cmds.json"
cmd_file.write_text(json.dumps(cmds), encoding="utf-8")

env = dict(os.environ)
env["STUDIO_TARGET"] = "Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl"
subprocess.run([sys.executable, str(PROJ / "StudioMCP-Curated.py"), str(cmd_file)], cwd=str(PROJ), env=env, check=True)

try:
    font = ImageFont.truetype("arialbd.ttf", 20)
except Exception:
    font = ImageFont.load_default()
tiles = []
for i, (t, label) in enumerate(SAMPLES):
    im = Image.open(raw_dir / f"v_{i:02d}.jpg").convert("RGB")
    w, h = im.size
    cw = int(round(h * 9 / 16))
    if cw <= w:
        l = (w - cw) // 2; im = im.crop((l, 0, l + cw, h))
    else:
        ch = int(round(w * 16 / 9)); tp = (h - ch) // 2; im = im.crop((0, tp, w, tp + ch))
    im = im.resize((420, 746), Image.LANCZOS)
    dr = ImageDraw.Draw(im)
    dr.rectangle([0, 710, 420, 746], fill=(16, 18, 24))
    dr.text((10, 716), f"{label} ({t:.1f}s)", fill=(255, 232, 120), font=font)
    tiles.append(im)

sheet = Image.new("RGB", (3 * 420 + 4 * 12, 2 * 746 + 3 * 12), (12, 14, 18))
for idx, tile in enumerate(tiles):
    r, c = divmod(idx, 3)
    sheet.paste(tile, (12 + c * 432, 12 + r * 758))
out = V5 / "V5-Verify-Sheet.jpg"
sheet.save(out, quality=92)
print(f"SAVED {out} ({sheet.size[0]}x{sheet.size[1]})")
