import json, pathlib, wave, numpy as np, soundfile as sf, re
from kokoro_onnx import Kokoro
P=pathlib.Path(__file__).parent
M=pathlib.Path(r"D:\03_STARTUP\Make Money\output\Remote-Production-20261225\voice-model")
lines=[["jam","I pushed. He pulled. The station door stayed shut.",0.24],["rule","Then a sign flashed: agree on a destination.",0.22],["choice","We both pointed at platform two. The panel turned green.",0.18],["payoff","The doors opened. Finally, we could catch our train.",0.28]]
k=Kokoro(str(M/"kokoro-v1.0.int8.onnx"),str(M/"voices-v1.0.bin"))
voice="am_adam"
assert voice in k.get_voices(), "missing approved Adam variant"
chunks=[];cue=[];elapsed=.18;sr=24000
chunks.append(np.zeros(round(elapsed*sr),np.float32))
for key,txt,gap in lines:
 x,rate=k.create(txt,voice=voice,speed=1.09,lang="en-us",trim=True,sentence_pause=.12,clause_pause=.05)
 assert rate==sr
 dur=len(x)/sr
 sf.write(P/f"voice-{key}.wav",x,sr)
 cue.append({"key":key,"text":txt,"start":round(elapsed,4),"end":round(elapsed+dur,4)})
 chunks.append(x);chunks.append(np.zeros(round(gap*sr),np.float32));elapsed+=dur+gap
 print(key,round(dur,2),flush=True)
raw=np.concatenate(chunks)
target=max(14.4,len(raw)/sr+.30); target=round(target*30)/30
raw=np.pad(raw,(0,max(0,round(target*sr)-len(raw))))
sf.write(P/"Kokoro-Adam-Narration.wav",raw,sr)
(P/"voice-timeline.json").write_text(json.dumps({"voice":voice,"duration":target,"words":sum(len(re.findall(r"\b[\w']+\b",i[1])) for i in lines),"lines":cue},indent=2))
(P/"SCRIPT.txt").write_text("\n".join(i[1] for i in lines))
print("duration",target,"voice",voice)
