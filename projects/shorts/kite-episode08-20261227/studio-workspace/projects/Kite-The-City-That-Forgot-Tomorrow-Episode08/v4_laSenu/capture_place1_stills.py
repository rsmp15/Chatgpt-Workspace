import json, pathlib, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

V4 = pathlib.Path(__file__).parent
PROJ = V4.parent
TIMES = [0.0, 2.0, 4.0, 6.5, 9.0, 11.0, 13.0, 14.8, 16.2]

raw_dir = V4 / "stills_raw"
raw_dir.mkdir(exist_ok=True)
crop_dir = V4 / "stills_916"
crop_dir.mkdir(exist_ok=True)

# 1. Build single MCP command list: warm-up frame + all 9 stills + reset camera Fixed
cmds = [
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": (V4 / "frame_place1.luau").read_text(encoding="utf-8")}},
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": "settings().Rendering.EditQualityLevel = Enum.QualityLevel.Level21; _G.E08V4.frame(0); return 'WARM'"}},
    {"name": "screen_capture", "arguments": {"datamodel_type": "Edit", "capture_id": "v4_warm"}, "image_path": str(raw_dir / "warm.jpg")},
]
for i, t in enumerate(TIMES):
    cmds.append({
        "name": "execute_luau",
        "arguments": {"datamodel_type": "Edit", "code": f"local m=_G.E08V4.measure({t:.2f}); return game:GetService('HttpService'):JSONEncode(m)"},
    })
    cmds.append({
        "name": "screen_capture",
        "arguments": {"datamodel_type": "Edit", "capture_id": f"v4_p1_{i}"},
        "image_path": str(raw_dir / f"p1_{i:02d}_{t:.1f}s.jpg"),
    })
cmds.append({
    "name": "execute_luau",
    "arguments": {"datamodel_type": "Edit", "code": "workspace.CurrentCamera.CameraType = Enum.CameraType.Fixed; return 'FIXED'"},
})

cmd_file = V4 / "stills_cmds.json"
cmd_file.write_text(json.dumps(cmds), encoding="utf-8")

env = dict(__import__("os").environ)
env["STUDIO_TARGET"] = "Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl"
print("Running StudioMCP Edit-mode capture loop for 9 Place 1 stills...")
subprocess.run([sys.executable, str(PROJ / "StudioMCP-Curated.py"), str(cmd_file)], cwd=str(PROJ), env=env, check=True)

# 2. Exact centered 9:16 crop from measured height (pipeline.md §2) + 3x3 labeled sheet (~1380 px wide)
tiles = []
for i, t in enumerate(TIMES):
    src = raw_dir / f"p1_{i:02d}_{t:.1f}s.jpg"
    im = Image.open(src).convert("RGB")
    w, h = im.size
    crop_w = int(round(h * 9 / 16))
    if crop_w <= w:
        left = (w - crop_w) // 2
        im = im.crop((left, 0, left + crop_w, h))
    else:
        crop_h = int(round(w * 16 / 9))
        top = (h - crop_h) // 2
        im = im.crop((0, top, w, top + crop_h))
    im.save(crop_dir / f"p1_{i:02d}_{t:.1f}s_916.jpg", quality=92)
    tw, th = 440, 782
    tile = im.resize((tw, th), Image.LANCZOS)
    dr = ImageDraw.Draw(tile)
    dr.rectangle([0, th - 36, tw, th], fill=(16, 18, 24))
    try:
        font = ImageFont.truetype("arialbd.ttf", 22)
    except Exception:
        font = ImageFont.load_default()
    dr.text((12, th - 30), f"t = {t:.1f}s  ({w}x{h} -> {crop_w}x{h} 9:16)", fill=(255, 232, 120), font=font)
    tiles.append(tile)

cols, rows = 3, 3
pad = 12
sheet = Image.new("RGB", (cols * 440 + (cols + 1) * pad, rows * 782 + (rows + 1) * pad), (12, 14, 18))
for idx, tile in enumerate(tiles):
    r, c = divmod(idx, cols)
    sheet.paste(tile, (pad + c * (440 + pad), pad + r * (782 + pad)))

out_sheet = V4 / "Place1-Stills-Sheet.jpg"
sheet.save(out_sheet, quality=92)
print(f"SAVED {out_sheet} ({sheet.size[0]}x{sheet.size[1]})")
