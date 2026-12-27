import json, pathlib, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont

V6 = pathlib.Path(__file__).parent
PROJ = V6.parent
DUR = 111.067
CAPTURE_FPS = 12
OUT_FPS = 30
frames_dir = V6 / "frames_v6"
ass_esc = (PROJ / "captions.ass").as_posix().replace(":", r"\:")
mix_wav = PROJ / "v5_optimized" / "final-mix-v5.wav"

# 1. Automated per-frame luminance / solid-color / whiteout QA scan across ALL 1,333 frames!
frame_files = sorted(frames_dir.glob("f_*.jpg"))
dark_frames = []
flat_frames = []
for f in frame_files:
    arr = np.asarray(Image.open(f).convert("L").resize((64, 114)), dtype=np.float32)
    mean_l, std_l = float(arr.mean()), float(arr.std())
    idx = int(f.stem.split("_")[1])
    t = round(idx / CAPTURE_FPS, 2)
    if mean_l < 18.0:
        dark_frames.append({"frame": idx, "t": t, "mean": round(mean_l, 1)})
    if std_l < 8.0:
        flat_frames.append({"frame": idx, "t": t, "std": round(std_l, 1)})

master = PROJ / "Episode08-V6-MASTER.mp4"
compact = PROJ / "Episode08-V6-COMPACT.mp4"

subprocess.run([
    "ffmpeg", "-y",
    "-framerate", str(CAPTURE_FPS),
    "-i", str(frames_dir / "f_%05d.jpg"),
    "-i", str(mix_wav),
    "-t", f"{DUR:.3f}",
    "-vf", f"fps={OUT_FPS},ass='{ass_esc}'",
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

# Cover + First 3s Strip + Full 20-beat Contact Sheet
cover = PROJ / "Episode08-V6-Cover.jpg"
subprocess.run(["ffmpeg", "-y", "-ss", "0.4", "-i", str(master), "-frames:v", "1", "-q:v", "2", str(cover)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

qa20 = PROJ / "Episode08-V6-QA-20Beats.jpg"
subprocess.run([
    "ffmpeg", "-y", "-i", str(master),
    "-vf", f"fps=20/{DUR:.2f},scale=270:480,tile=5x4",
    "-frames:v", "1", "-q:v", "2", str(qa20),
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

f3s = PROJ / "Episode08-V6-First3s.jpg"
subprocess.run([
    "ffmpeg", "-y", "-ss", "0", "-t", "3.0", "-i", str(master),
    "-vf", "fps=4,scale=240:427,tile=4x3",
    "-frames:v", "1", "-q:v", "2", str(f3s),
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# Strict blackdetect (d=0.04)
bd = subprocess.run(["ffmpeg", "-i", str(master), "-vf", "blackdetect=d=0.04:pix_th=0.10", "-f", "null", "-"], capture_output=True, text=True)
blacks = [ln for ln in bd.stderr.splitlines() if "black_start" in ln]

# Loudness ebur128
eb = subprocess.run(["ffmpeg", "-i", str(master), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True)
lufs = [ln.strip() for ln in eb.stderr.splitlines() if "I:" in ln or "Peak:" in ln][-4:]

audit = {
    "version": "V6_4sets_animatedFaces_stairs_zeroOcclusion",
    "bgm": "<authorized local BGM input; not archived> (-14 dB under narration)",
    "durationSec": DUR,
    "resolution": "720x1280",
    "captureFps": CAPTURE_FPS,
    "outputFps": OUT_FPS,
    "framesScanned": len(frame_files),
    "darkFramesCount": len(dark_frames),
    "darkFramesSample": dark_frames[:10],
    "flatFramesCount": len(flat_frames),
    "flatFramesSample": flat_frames[:10],
    "blackDetectCount": len(blacks),
    "blackIntervals": blacks,
    "loudness": lufs,
    "masterSizeMB": round(master.stat().st_size / 1_000_000, 2),
    "compactSizeMB": round(compact.stat().st_size / 1_000_000, 2),
}
(PROJ / "QA-V6-FULL-AUDIT.json").write_text(json.dumps(audit, indent=2), encoding="utf-8")
print("AUDIT:", json.dumps(audit, indent=2))
