import os, pathlib, json, subprocess, numpy as np, soundfile as sf, re
from scipy.signal import correlate, find_peaks
from kokoro_onnx import Kokoro

P = pathlib.Path(__file__).parent
M = pathlib.Path(os.environ["KITE_VOICE_MODEL_DIR"])
k = Kokoro(str(M / "kokoro-v1.0.int8.onnx"), str(M / "voices-v1.0.bin"))

def pitch(x, sr):
    n = round(sr * 0.040)
    hop = round(sr * 0.010)
    freq = []
    for a in range(0, len(x) - n, hop):
        z = x[a:a + n].astype(float)
        z -= z.mean()
        if (z @ z / n) ** 0.5 < 0.012:
            continue
        ac = correlate(z, z, mode="full", method="fft")[n - 1:]
        lo = round(sr / 400)
        hi = round(sr / 75)
        ac = ac / (np.arange(n, 0, -1) / n + 1e-8)
        ac /= ac[0] + 1e-8
        pk, _ = find_peaks(ac[lo:hi + 1], height=0.52)
        if len(pk) == 0:
            continue
        ks = pk + lo
        best = max(ac[ks])
        near = ks[ac[ks] >= max(0.55, best - 0.10)]
        if len(near) == 0:
            continue
        i = int(near[0])
        freq.append(sr / i)
    f = np.asarray(freq)
    return dict(
        voicedFrames=len(f),
        medianF0=round(float(np.median(f)), 1),
        p10=round(float(np.percentile(f, 10)), 1),
        p90=round(float(np.percentile(f, 90)), 1),
        stdHz=round(float(f.std()), 1),
    )

story = json.loads((P / "STORY.json").read_text(encoding="utf-8"))
sr = 24000
voice = "am_eric"
base = [np.zeros(round(0.15 * sr), np.float32)]
clips = []
cue = []
elapsed = 0.15

for item in story:
    txt = item["text"]
    x, rate = k.create(txt, voice=voice, speed=1.0, lang="en-us", trim=True, sentence_pause=0.12, clause_pause=0.05)
    assert rate == sr
    start = elapsed
    dur = len(x) / sr
    cue.append(dict(index=item["index"], key=item["key"], text=txt, start=round(start, 4), end=round(start + dur, 4), gap=item["gap"]))
    base.extend([x, np.zeros(round(item["gap"] * sr), np.float32)])
    clips.append(x)
    elapsed += dur + item["gap"]
    sf.write(P / f"neutral-{item['index']:02}.wav", x, sr)
    print(item["index"], item["key"], round(dur, 2), "cumulative", round(elapsed, 2), flush=True)

base = np.concatenate(base)
sf.write(P / "Episode08-Neutral-Eric.wav", base, sr)

chain = "aresample=44100,asetrate=44100*1.36,aresample=44100,atempo=0.9191,loudnorm=I=-16:TP=-1.5:LRA=11"
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", "-i", str(P / "Episode08-Neutral-Eric.wav"), "-af", chain, "-ar", "44100", str(P / "Episode08-Exact-Guide-Narration.wav")],
    check=True,
)
# Also keep a copy named voice_roblox.wav for convenience
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", "-i", str(P / "Episode08-Exact-Guide-Narration.wav"), str(P / "voice_roblox.wav")],
    check=True,
)

y, s = sf.read(P / "Episode08-Exact-Guide-Narration.wav")
actual = len(y) / s
D = round((actual + 0.3) * 30) / 30
words = sum(len(re.findall(r"\b[\w']+\b", i["text"])) for i in story)
baseDur = sum(len(x) / sr for x in clips)
m = dict(
    baseVoice=voice,
    nativeSpeed=1.0,
    exactFilter=chain,
    neutralDuration=round(len(base) / sr, 3),
    processedDuration=round(actual, 3),
    measuredDurationRatio=round((len(base) / sr) / actual, 6),
    neutralPitch=pitch(np.concatenate(clips), sr),
    processedPitch=pitch(y, s),
    wordCount=words,
    estimatedSpokenWPM=round(words * 60 / (baseDur / 1.25), 2),
    duration=D,
)
print(json.dumps(m, indent=2), flush=True)
(P / "voice-recipe-metrics.json").write_text(json.dumps(m, indent=2), encoding="utf-8")
(P / "voice-timeline.json").write_text(
    json.dumps(
        dict(
            duration=D,
            metrics=m,
            lines=[
                dict(
                    index=l["index"],
                    key=l["key"],
                    text=l["text"],
                    start=round(l["start"] / 1.25, 4),
                    end=round(l["end"] / 1.25, 4),
                    gap=l["gap"] / 1.25,
                )
                for l in cue
            ],
            neutralLines=cue,
        ),
        indent=2,
    ),
    encoding="utf-8",
)
