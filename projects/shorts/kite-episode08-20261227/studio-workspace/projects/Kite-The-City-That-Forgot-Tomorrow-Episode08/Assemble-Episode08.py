import json, pathlib, subprocess

P = pathlib.Path(__file__).parent
D = 111.067
FPS = 30
TOTAL_FRAMES = int(round(D * FPS))

# Exact measured native durations (all 6 segments hit finished:true with zero warnings!)
SEGS = [
    ("a", 0.0, 20.0),
    ("b", 19.8, 40.0),
    ("c", 39.8, 60.0),
    ("d", 59.8, 80.0),
    ("e", 79.8, 100.0),
    ("f", 99.8, D),
]

seg_stats = []
trimmed_files = []
tmp_dir = P / "_asm_tmp"
tmp_dir.mkdir(exist_ok=True)

for idx, (label, t0, t1) in enumerate(SEGS):
    src = P / f"native-{label}.mp4"
    dur_raw = float(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)
    ]).decode().strip())
    frames_raw = int(subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets",
        "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", str(src)
    ]).decode().strip())
    # Keep non-overlapping exact timeline slice: segment b-f skip the 0.2s overlap from previous segment
    target_dur = (t1 - t0) if idx == 0 else (t1 - (t0 + 0.2))
    # Skip leading 0.2s overlap on b-f (plus tiny pre-start latency inside recording)
    ss_off = max(0.0, dur_raw - (t1 - t0)) if idx == 0 else max(0.0, (dur_raw - (t1 - t0)) + 0.2)
    out_seg = tmp_dir / f"seg_{label}.mp4"
    subprocess.run([
        "ffmpeg", "-y", "-ss", f"{ss_off:.3f}", "-i", str(src),
        "-t", f"{target_dur:.3f}",
        "-vf", "crop=720:1262:0:18,scale=720:1280:flags=lanczos,setsar=1,fps=30,format=yuv420p",
        "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16",
        str(out_seg),
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    trimmed_files.append(out_seg)
    seg_stats.append({"segment": label, "rawDuration": round(dur_raw, 3), "rawFrames": frames_raw, "sliceDur": round(target_dur, 3)})
    print(f"  Trimmed {label}: raw={dur_raw:.2f}s ({frames_raw} frames) -> slice={target_dur:.2f}s")

concat_txt = tmp_dir / "concat.txt"
concat_txt.write_text("\n".join(f"file '{p.as_posix()}'" for p in trimmed_files), encoding="utf-8")

master_mp4 = P / "Episode08-The-City-That-Forgot-Tomorrow-MASTER.mp4"
compact_mp4 = P / "Episode08-COMPACT.mp4"
ass_esc = (P / "captions.ass").as_posix().replace(":", r"\:")
mix_wav = P / "final-mix.wav"

subprocess.run([
    "ffmpeg", "-y",
    "-f", "concat", "-safe", "0", "-i", str(concat_txt),
    "-i", str(mix_wav),
    "-t", f"{D:.3f}",
    "-vf", f"ass='{ass_esc}'",
    "-map", "0:v", "-map", "1:a",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
    str(master_mp4),
], check=True)
print(f"MASTER -> {master_mp4} ({master_mp4.stat().st_size / 1_000_000:.2f} MB)")

subprocess.run([
    "ffmpeg", "-y", "-i", str(master_mp4),
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
    str(compact_mp4),
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print(f"COMPACT -> {compact_mp4} ({compact_mp4.stat().st_size / 1_000_000:.2f} MB)")

# QA contact sheet (4x4 across 111s) + cover frame
sheet = P / "Episode08-QA-sheet.jpg"
subprocess.run([
    "ffmpeg", "-y", "-i", str(master_mp4),
    "-vf", f"fps=16/{D:.2f},scale=270:480,tile=4x4",
    "-frames:v", "1", "-q:v", "2", str(sheet),
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
cover = P / "Episode08-Cover.jpg"
subprocess.run([
    "ffmpeg", "-y", "-ss", "2.8", "-i", str(master_mp4),
    "-frames:v", "1", "-q:v", "2", str(cover),
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# Full blackdetect audit
bd = subprocess.run([
    "ffmpeg", "-i", str(master_mp4),
    "-vf", "blackdetect=d=0.1:pix_th=0.10",
    "-f", "null", "-",
], capture_output=True, text=True)
blacks = [ln for ln in bd.stderr.splitlines() if "black_start" in ln]

# Cleanup temp slices
for f in trimmed_files:
    f.unlink(missing_ok=True)
concat_txt.unlink(missing_ok=True)
tmp_dir.rmdir()

audit = {
    "durationSec": D,
    "resolution": "720x1280",
    "fps": FPS,
    "segments": seg_stats,
    "masterSizeMB": round(master_mp4.stat().st_size / 1_000_000, 2),
    "compactSizeMB": round(compact_mp4.stat().st_size / 1_000_000, 2),
    "blackDetectCount": len(blacks),
    "blackIntervals": blacks,
}
(P / "QA-timing.json").write_text(json.dumps(audit, indent=2), encoding="utf-8")
print("AUDIT:", json.dumps(audit, indent=2))
