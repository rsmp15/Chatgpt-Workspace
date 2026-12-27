import json, pathlib, subprocess
from PIL import Image, ImageDraw, ImageFont

V4 = pathlib.Path(__file__).parent
PROJ = V4.parent
DUR = 111.067
CAPTURE_FPS = 15
OUT_FPS = 30
frames_dir = V4 / "frames_full"
ass_esc = (PROJ / "captions.ass").as_posix().replace(":", r"\:")
mix_wav = PROJ / "final-mix.wav"

master = PROJ / "Episode08-V4-MASTER.mp4"
compact = PROJ / "Episode08-V4-COMPACT.mp4"

subprocess.run([
    "ffmpeg", "-y",
    "-framerate", str(CAPTURE_FPS),
    "-i", str(frames_dir / "f_%05d.jpg"),
    "-i", str(mix_wav),
    "-t", f"{DUR:.3f}",
    "-vf", f"fps={OUT_FPS},ass='{ass_esc}'",
    "-af", "loudnorm=I=-15:TP=-1.5:LRA=11",
    "-map", "0:v", "-map", "1:a",
    "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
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

# Cover frame + 4x4 QA contact sheet
cover = PROJ / "Episode08-V4-Cover.jpg"
subprocess.run(["ffmpeg", "-y", "-ss", "1.2", "-i", str(master), "-frames:v", "1", "-q:v", "2", str(cover)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

qa = PROJ / "Episode08-V4-QA-sheet.jpg"
subprocess.run([
    "ffmpeg", "-y", "-i", str(master),
    "-vf", f"fps=16/{DUR:.2f},scale=270:480,tile=4x4",
    "-frames:v", "1", "-q:v", "2", str(qa),
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

bd = subprocess.run(["ffmpeg", "-i", str(master), "-vf", "blackdetect=d=0.1:pix_th=0.10", "-f", "null", "-"], capture_output=True, text=True)
blacks = [ln for ln in bd.stderr.splitlines() if "black_start" in ln]
audit = {
    "version": "V4_laSenu_60cuts",
    "durationSec": DUR,
    "resolution": "720x1280",
    "captureFps": CAPTURE_FPS,
    "outputFps": OUT_FPS,
    "framesCaptured": len(list(frames_dir.glob("f_*.jpg"))),
    "masterSizeMB": round(master.stat().st_size / 1_000_000, 2),
    "compactSizeMB": round(compact.stat().st_size / 1_000_000, 2),
    "blackDetectCount": len(blacks),
    "blackIntervals": blacks,
}
(PROJ / "QA-timing-V4.json").write_text(json.dumps(audit, indent=2), encoding="utf-8")
print("AUDIT:", json.dumps(audit, indent=2))
