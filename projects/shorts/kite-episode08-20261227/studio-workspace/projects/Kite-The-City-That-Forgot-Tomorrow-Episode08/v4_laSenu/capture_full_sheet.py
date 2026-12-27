import json, os, pathlib, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

V4 = pathlib.Path(__file__).parent
PROJ = V4.parent

# 12 key timestamps showcasing EVERY single narrated prop & zone!
SAMPLES = [
    (1.0,  "01 Blank Calendar"),
    (6.2,  "02 TODAY Sign"),
    (8.0,  "03 Clock 11:59"),
    (14.0, "04 Flour Sacks"),
    (19.5, "05 Desk + Compass"),
    (25.2, "06 Mina + GearTooth"),
    (34.5, "07 Stone Bridge"),
    (45.5, "08 Tower Iron Bar"),
    (50.5, "09 Giant BrassGears"),
    (60.5, "10 Orin + Lantern"),
    (89.5, "11 Pull BronzeBell"),
    (106.5,"12 BreadBasket End"),
]

raw_dir = V4 / "full_stills_raw"
raw_dir.mkdir(exist_ok=True)

cmds = [
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": (V4 / "build_full_world.luau").read_text(encoding="utf-8")}},
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": (V4 / "frame_full.luau").read_text(encoding="utf-8")}},
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": "_G.E08V4F.frame(0); return 'WARM'"}},
    {"name": "screen_capture", "arguments": {"datamodel_type": "Edit", "capture_id": "v4f_warm"}},
]
for i, (t, label) in enumerate(SAMPLES):
    cmds.append({"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": f"return _G.E08V4F.frame({t:.2f})"}})
    cmds.append({"name": "screen_capture", "arguments": {"datamodel_type": "Edit", "capture_id": f"v4f_{i}"}, "image_path": str(raw_dir / f"s_{i:02d}.jpg")})
cmds.append({"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": "workspace.CurrentCamera.CameraType=Enum.CameraType.Fixed; return 'FIXED'"}})
cmds.append({"name": "save_place", "arguments": {}})

cmd_file = V4 / "full_stills_cmds.json"
cmd_file.write_text(json.dumps(cmds), encoding="utf-8")

env = dict(os.environ)
env["STUDIO_TARGET"] = "Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl"
subprocess.run([sys.executable, str(PROJ / "StudioMCP-Curated.py"), str(cmd_file)], cwd=str(PROJ), env=env, check=True)

# Exact centered 9:16 crop + 4x3 labeled contact sheet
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
out = V4 / "Full-NewAssets-Sheet.jpg"
sheet.save(out, quality=92)
print(f"SAVED {out} ({sheet.size[0]}x{sheet.size[1]})")
