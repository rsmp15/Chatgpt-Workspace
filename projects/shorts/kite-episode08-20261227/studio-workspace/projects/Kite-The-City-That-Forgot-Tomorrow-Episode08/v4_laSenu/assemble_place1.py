import json, pathlib, subprocess
from PIL import Image, ImageDraw, ImageFont

V4 = pathlib.Path(__file__).parent
PROJ = V4.parent
DUR = 16.51
FPS = 30
frames_dir = V4 / "frames_p1"
ass_esc = (PROJ / "captions.ass").as_posix().replace(":", r"\:")
mix_wav = PROJ / "final-mix.wav"

master = V4 / "Place1-MASTER.mp4"
compact = V4 / "Place1-COMPACT.mp4"

# Assemble exact 720x1280 30fps Place 1 video with captions + exact voice slice normalized to -15 LUFS
subprocess.run([
    "ffmpeg", "-y",
    "-framerate", str(FPS),
    "-i", str(frames_dir / "f_%05d.jpg"),
    "-i", str(mix_wav),
    "-t", f"{DUR:.3f}",
    "-vf", f"ass='{ass_esc}'",
    "-af", "loudnorm=I=-15:TP=-1.5:LRA=11",
    "-map", "0:v", "-map", "1:a",
    "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p",
    "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
    str(master),
], check=True)
print(f"MASTER -> {master} ({master.stat().st_size / 1_000_000:.2f} MB)")

subprocess.run([
    "ffmpeg", "-y", "-i", str(master),
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
    str(compact),
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print(f"COMPACT -> {compact} ({compact.stat().st_size / 1_000_000:.2f} MB)")

# First 3s strip at 0.25s steps (12 frames, 4x3) per laSenu pipeline.md §9
strip_times = [i * 0.25 for i in range(12)]
tiles = []
try:
    font = ImageFont.truetype("arialbd.ttf", 20)
except Exception:
    font = ImageFont.load_default()
for t in strip_times:
    idx = min(int(round(t * FPS)), 494)
    im = Image.open(frames_dir / f"f_{idx:05d}.jpg").convert("RGB").resize((240, 427), Image.LANCZOS)
    dr = ImageDraw.Draw(im)
    dr.rectangle([0, 397, 240, 427], fill=(16, 18, 24))
    dr.text((8, 401), f"t = {t:.2f}s", fill=(255, 232, 120), font=font)
    tiles.append(im)
strip = Image.new("RGB", (4 * 240 + 5 * 8, 3 * 427 + 4 * 8), (12, 14, 18))
for k, tile in enumerate(tiles):
    r, c = divmod(k, 4)
    strip.paste(tile, (8 + c * 248, 8 + r * 435))
strip.save(V4 / "Place1-First3s-Strip.jpg", quality=92)

# Full Place 1 contact sheet (3x3)
qa = V4 / "Place1-QA-Sheet.jpg"
subprocess.run([
    "ffmpeg", "-y", "-i", str(master),
    "-vf", f"fps=9/{DUR:.2f},scale=360:640,tile=3x3",
    "-frames:v", "1", "-q:v", "2", str(qa),
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# Blackdetect audit
bd = subprocess.run([
    "ffmpeg", "-i", str(master), "-vf", "blackdetect=d=0.1:pix_th=0.10", "-f", "null", "-"
], capture_output=True, text=True)
blacks = [ln for ln in bd.stderr.splitlines() if "black_start" in ln]
audit = {
    "place": "Place 1 (Town Square & Bakery)",
    "durationSec": DUR,
    "resolution": "720x1280",
    "fps": FPS,
    "frames": len(list(frames_dir.glob("f_*.jpg"))),
    "masterSizeMB": round(master.stat().st_size / 1_000_000, 2),
    "compactSizeMB": round(compact.stat().st_size / 1_000_000, 2),
    "blackDetectCount": len(blacks),
}
(V4 / "Place1-QA.json").write_text(json.dumps(audit, indent=2), encoding="utf-8")
print("AUDIT:", json.dumps(audit, indent=2))
