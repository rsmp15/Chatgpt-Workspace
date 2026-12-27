import json, pathlib, subprocess
import numpy as np, soundfile as sf

P = pathlib.Path(__file__).parent
vo_path = P / "Episode08-Exact-Guide-Narration.wav"
vt = json.loads((P / "voice-timeline.json").read_text(encoding="utf-8"))
D = float(vt["duration"])
sr = 44100
n = int(round(D * sr))

# Read processed voice
vo, vsr = sf.read(str(vo_path))
if vo.ndim > 1:
    vo = vo.mean(axis=1)
if len(vo) < n:
    vo = np.pad(vo, (0, n - len(vo)))
else:
    vo = vo[:n]

# Measure active voice RMS
active = vo[np.abs(vo) > 0.02]
vo_rms = float(np.sqrt(np.mean(active ** 2))) if len(active) else 0.08

# Original procedural ambient bed (soft cinematic warm pad, zero protected music!)
t = np.linspace(0, D, n, endpoint=False)
pad = (
    0.35 * np.sin(2 * np.pi * 110.0 * t) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.09 * t))
    + 0.25 * np.sin(2 * np.pi * 164.81 * t) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.13 * t))
    + 0.20 * np.sin(2 * np.pi * 220.0 * t) * (0.6 + 0.4 * np.cos(2 * np.pi * 0.07 * t))
    + 0.12 * np.sin(2 * np.pi * 261.63 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.05 * t))
)
# Gentle fade in/out
fi = int(1.5 * sr)
fo = int(2.2 * sr)
pad[:fi] *= np.linspace(0, 1, fi)
pad[-fo:] *= np.linspace(1, 0, fo)

# Scale bed to exact -14.0 dB below active voice RMS
target_bed_rms = vo_rms * (10 ** (-14.0 / 20.0))
bed_rms = float(np.sqrt(np.mean(pad ** 2)))
bed = pad * (target_bed_rms / (bed_rms + 1e-9))

# Contact-synced procedural Foley cues at key story beats
sfx = np.zeros(n, dtype=np.float64)
def add_thump(t_sec, amp=0.22, f0=95.0, dur=0.28):
    i0 = int(t_sec * sr)
    m = min(int(dur * sr), n - i0)
    if i0 < 0 or m <= 0:
        return
    tt = np.linspace(0, m / sr, m)
    env = np.exp(-tt * 14.0)
    sfx[i0:i0 + m] += amp * env * np.sin(2 * np.pi * f0 * np.exp(-tt * 4.0) * tt)

def add_chime(t_sec, amp=0.26, f0=196.0, dur=2.8):
    i0 = int(t_sec * sr)
    m = min(int(dur * sr), n - i0)
    if i0 < 0 or m <= 0:
        return
    tt = np.linspace(0, m / sr, m)
    env = np.exp(-tt * 1.4)
    wave = (
        0.55 * np.sin(2 * np.pi * f0 * tt)
        + 0.25 * np.sin(2 * np.pi * f0 * 2.0 * tt) * np.exp(-tt * 1.1)
        + 0.15 * np.sin(2 * np.pi * f0 * 2.99 * tt) * np.exp(-tt * 2.0)
    )
    sfx[i0:i0 + m] += amp * env * wave

def add_click(t_sec, amp=0.18):
    add_thump(t_sec, amp=amp, f0=420.0, dur=0.06)

lines_by_key = {l["key"]: l for l in vt["lines"]}
events = []
if "compare_compass" in lines_by_key:
    tc = lines_by_key["compare_compass"]["start"] + 1.8
    add_click(tc, 0.16); events.append({"t": round(tc, 2), "cue": "compass_lock"})
if "gust_catch" in lines_by_key:
    tc = lines_by_key["gust_catch"]["start"] + 2.4
    add_thump(tc, 0.20, 120.0, 0.18); events.append({"t": round(tc, 2), "cue": "satchel_catch"})
if "tower_door" in lines_by_key:
    tc = lines_by_key["tower_door"]["start"] + 2.0
    add_thump(tc, 0.22, 82.0, 0.25); events.append({"t": round(tc, 2), "cue": "door_bar"})
if "insert_tooth" in lines_by_key:
    tc = lines_by_key["insert_tooth"]["start"] + 1.9
    add_click(tc, 0.24); add_thump(tc + 0.08, 0.22, 68.0, 0.45)
    events.append({"t": round(tc, 2), "cue": "gear_click_wake"})
if "pull_rope" in lines_by_key:
    tc = lines_by_key["pull_rope"]["start"] + 2.1
    add_thump(tc, 0.20, 92.0, 0.30); events.append({"t": round(tc, 2), "cue": "rope_pull"})
if "midnight_chime" in lines_by_key:
    tc = lines_by_key["midnight_chime"]["start"] + 0.35
    add_chime(tc, 0.30, 196.0, 3.2); events.append({"t": round(tc, 2), "cue": "midnight_bell_chime"})

# Combine mono -> stereo & loudness normalize to ~ -14.5 LUFS
mix = np.clip(vo + bed + sfx, -0.98, 0.98)
stereo = np.stack([mix, mix], axis=1)
raw_mix = P / "final-mix-raw.wav"
sf.write(str(raw_mix), stereo, sr)

subprocess.run([
    "ffmpeg", "-v", "error", "-y", "-i", str(raw_mix),
    "-af", "loudnorm=I=-14.5:TP=-1.5:LRA=8",
    "-ar", "44100", str(P / "final-mix.wav")
], check=True)
raw_mix.unlink(missing_ok=True)

metrics = {
    "duration": D,
    "voiceActiveRMS": round(vo_rms, 5),
    "bedTargetRelDB": -14.0,
    "sfxEvents": events,
    "targetLUFS": -14.5,
}
(P / "audio-mix-metrics.json").write_text(json.dumps(metrics, indent=2), encoding="utf-8")
(P / "sound-events.json").write_text(json.dumps(events, indent=2), encoding="utf-8")
print("DONE final-mix.wav", json.dumps(metrics))
