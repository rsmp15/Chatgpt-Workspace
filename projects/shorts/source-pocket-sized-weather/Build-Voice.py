import json, pathlib, wave, numpy as np, soundfile as sf, re
from kokoro_onnx import Kokoro
P=pathlib.Path(__file__).parent
M=pathlib.Path(r"D:\03_STARTUP\Make Money\output\Remote-Production-20261225\voice-model")
lines=[["hook","Today, a tiny thunderstorm chased me all the way across town.",0.23],["rule","In this town, the weather arrives in little glass jars. You open the lid, and out comes exactly one day's weather.",0.23],["market","My friend was buying sunshine for the soccer match. I was delivering rain to the gardener, just like every Friday.",0.23],["mistake","But a label on my last jar said, unlimited. Obviously, I wanted to see what would happen.",0.23],["release","I unscrewed the lid. A tiny cloud popped out, landed on my head, and started raining. Only on me.",0.23],["attempt","I tried to put it back. The cloud slipped through my fingers, sneezed, and turned the fruit stand into a swimming pool.",0.23],["run","My friend waved me toward the park. I grabbed the jar, sprinted down the street, and the cloud followed.",0.23],["wind","Then it sneezed again. A huge gust picked up every apple and rolled them straight toward my friend.",0.23],["rescue","He caught a crate before it hit the ground. I jumped over a rolling barrel, and somehow caught the last apple.",0.23],["snow","Then the cloud got cold. In seconds, a snowdrift blocked the road. Even the gardener's flowers disappeared under the snow.",0.23],["frozen","I climbed onto a bench. My friend pulled himself up beside me, but the glass jar was frozen shut.",0.23],["idea","I remembered the sunshine my friend bought. We heated the lid with it. The ice cracked, and the jar finally opened.",0.23],["failure","I held it right under the cloud, but instead of going inside, the cloud grew bigger. Now it was raining over the whole town.",0.23],["quiet","Then I noticed something. Every time I yelled at the cloud, it flashed. Every time I stopped moving, it became quiet.",0.23],["trust","So I sat down in the rain. My friend sat beside me. We stopped chasing it.",0.23],["drop","A little drop fell on the gardener's empty watering can. She held it up, and the cloud drifted over to her.",0.23],["garden","It watered every flower, filled the little fountain, and finally shrank down to the size of a balloon.",0.23],["home","I held the jar open again. This time, the tiny cloud floated inside all by itself. My friend slowly closed the lid.",0.23],["twist","But the gardener smiled and handed me a new label. It didn't say unlimited. It said, carry gently.",0.23],["ending","I put the jar back in my delivery bag. Then a tiny rainbow popped out of my pocket. Apparently, it wanted a ride too.",0.23]]
k=Kokoro(str(M/"kokoro-v1.0.int8.onnx"),str(M/"voices-v1.0.bin"))
voice="am_adam"
assert voice in k.get_voices(), "missing approved Adam variant"
chunks=[];cue=[];elapsed=.18;sr=24000
chunks.append(np.zeros(round(elapsed*sr),np.float32))
for key,txt,gap in lines:
 x,rate=k.create(txt,voice=voice,speed=1.19,lang="en-us",trim=True,sentence_pause=.12,clause_pause=.05)
 assert rate==sr
 dur=len(x)/sr
 sf.write(P/f"voice-{key}.wav",x,sr)
 cue.append({"key":key,"text":txt,"start":round(elapsed,4),"end":round(elapsed+dur,4)})
 chunks.append(x);chunks.append(np.zeros(round(gap*sr),np.float32));elapsed+=dur+gap
 print(key,round(dur,2),flush=True)
raw=np.concatenate(chunks)
target=len(raw)/sr+.45; target=round(target*30)/30
raw=np.pad(raw,(0,max(0,round(target*sr)-len(raw))))
sf.write(P/"Kokoro-Adam-Narration.wav",raw,sr)
(P/"voice-timeline.json").write_text(json.dumps({"voice":voice,"duration":target,"words":sum(len(re.findall(r"\b[\w']+\b",i[1])) for i in lines),"lines":cue},indent=2))
(P/"SCRIPT.txt").write_text("\n".join(i[1] for i in lines))
print("duration",target,"voice",voice)
