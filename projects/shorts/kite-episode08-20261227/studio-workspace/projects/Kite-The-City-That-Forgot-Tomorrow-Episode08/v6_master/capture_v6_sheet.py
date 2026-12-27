import json, os, pathlib, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

V6 = pathlib.Path(__file__).parent
PROJ = V6.parent

# 12 critical verification frames covering EVERY new interior set, face, stairs walk, bridge, & finale!
SAMPLES = [
    (2.1,   "01 Flip BELOW header"),
    (13.2,  "02 Baker + Empty Shelf"),
    (18.5,  "03 Courier Office ROOM"),
    (23.8,  "04 Mina Bursts In!"),
    (29.0,  "05 Compass Lock Office"),
    (34.5,  "06 StoneBridge Side!"),
    (40.0,  "07 Gust Satchel Catch!"),
    (50.2,  "08 Gear Vault ROOM"),
    (59.8,  "09 Orin Walks Stairs!"),
    (66.5,  "10 High Belfry Platform"),
    (77.5,  "11 Overlook Down Town"),
    (101.5, "12 Kids Chalk Picnic!"),
]

raw_dir = V6 / "verify_raw"
raw_dir.mkdir(exist_ok=True)

cmds = [
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": "_G.E08V6_REST=nil; return 1"}},
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": (V6 / "frame_v6.luau").read_text(encoding="utf-8")}},
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": "return _G.E08V6.auditAll()"}},
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": "settings().Rendering.EditQualityLevel = Enum.QualityLevel.Level21; _G.E08V6.frame(0); return 'WARM'"}},
    {"name": "screen_capture", "arguments": {"datamodel_type": "Edit", "capture_id": "v6_warm"}},
]
for i, (t, label) in enumerate(SAMPLES):
    cmds.append({"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": f"local l=_G.E08V6.frame({t:.2f}); return l"}})
    cmds.append({"name": "screen_capture", "arguments": {"datamodel_type": "Edit", "capture_id": f"v6s_{i}"}, "image_path": str(raw_dir / f"s_{i:02d}.jpg")})
cmds.append({"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": "workspace.CurrentCamera.CameraType=Enum.CameraType.Fixed; return 'FIXED'"}})
cmds.append({"name": "save_place", "arguments": {}})

cmd_file = V6 / "verify_v6.json"
cmd_file.write_text(json.dumps(cmds), encoding="utf-8")

env = dict(os.environ)
env["STUDIO_TARGET"] = "Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl"
res = subprocess.run([sys.executable, str(PROJ / "StudioMCP-Curated.py"), str(cmd_file)], cwd=str(PROJ), env=env, capture_output=True, text=True, check=True)
for line in res.stdout.splitlines():
    if "failCount" in line or "LOADED_V6" in line or "Saved:" in line:
        print(line)

try:
    font = ImageFont.truetype("arialbd.ttf", 20)
except Exception:
    font = ImageFont.load_default()
tiles = []
for i, (t, label) in enumerate(SAMPLES):
    im = Image.open(raw_dir / f"s_{i:02d}.jpg").convert("RGB")
    w, h = im.size
    cw = int(round(h * 9 / 16))
    if cw <= w:
        l = (w - cw) // 2; im = im.crop((l, 0, l + cw, h))
    else:
        ch = int(round(w * 16 / 9)); tp = (h - ch) // 2; im = im.crop((0, tp, w, tp + ch))
    im = im.resize((340, 604), Image.LANCZOS)
    dr = ImageDraw.Draw(im)
    dr.rectangle([0, 570, 340, 604], fill=(16, 18, 24))
    dr.text((10, 576), f"{label} ({t:.1f}s)", fill=(255, 232, 120), font=font)
    tiles.append(im)

cols, rows, pad = 4, 3, 10
sheet = Image.new("RGB", (cols * 340 + (cols + 1) * pad, rows * 604 + (rows + 1) * pad), (12, 14, 18))
for idx, tile in enumerate(tiles):
    r, c = divmod(idx, cols)
    sheet.paste(tile, (pad + c * (340 + pad), pad + r * (604 + pad)))
out = V6 / "V6-AllSets-Verify.jpg"
sheet.save(out, quality=92)
print(f"SAVED {out} ({sheet.size[0]}x{sheet.size[1]})")
