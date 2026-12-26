import json, pathlib, wave, numpy as np, soundfile as sf, re
from kokoro_onnx import Kokoro
P=pathlib.Path(__file__).parent
M=pathlib.Path(r"D:\03_STARTUP\Make Money\output\Remote-Production-20261225\voice-model")
lines=[["hook","Today, a flock of paper birds blocked our entire bridge. Every single one was mine.",0.18],["rule","In this town, whenever you make a promise, a tiny paper bird appears. It flies away only when you keep your word.",0.18],["first","I promised my friend I would return his library book. A green bird landed on my shoulder. Easy.",0.18],["second","Then a gardener asked me to water her flowers. I said yes. A little blue bird joined the green one.",0.18],["third","Then the kite festival needed helpers. I promised to bring every kite to the hill before sunset.",0.18],["stack","A red bird appeared, then another. Everyone needed something. Soon my paper birds covered both of my arms.",0.18],["trouble","I tucked the library book under my arm, picked up the watering can, and somehow carried three kites too.",0.18],["fall","But right in the middle of the bridge, I stumbled. The book slid out. The kites flew off. The birds multiplied.",0.18],["block","The flock was so big that nobody could cross the bridge. A little girl was trying to get to the festival.",0.18],["run","I waved at the birds, chased them across the bridge, and tried to stuff them into my delivery bag.",0.18],["fail","They kept coming back. I had promised too many things, and I hadn't finished a single one.",0.18],["choice","My friend picked up the fallen book. Instead of promising something else, I went with him to the library.",0.18],["book","I placed the book on the return counter. The green bird unfolded, turned into a leaf, and floated out of the window.",0.18],["flower","We took the watering can to the garden. As the flowers stood up again, the blue bird folded itself into a little raindrop.",0.18],["kites","Then my friend helped me untangle the kites. We carried the last one onto the hill just as the sun went down.",0.18],["fly","The red birds opened their wings, turned into ribbons, and flew between the real kites.",0.18],["last","But one yellow bird was still sitting on my shoulder. The little girl wanted me to build her a kite too.",0.18],["honest","I told her that I couldn't finish one tonight. I could help tomorrow, after my delivery. She smiled and gave me a little folded star.",0.18],["calendar","The yellow bird folded itself into a tiny calendar, and landed right beside the star, on my bag.",0.18],["end","That was the first promise that didn't fly away. It stayed there to remind me, and tomorrow, the two of us finally built that kite.",0.18]]
k=Kokoro(str(M/"kokoro-v1.0.int8.onnx"),str(M/"voices-v1.0.bin"))
voice="am_adam"
assert voice in k.get_voices(), "missing approved Adam variant"
chunks=[];cue=[];elapsed=.18;sr=24000
chunks.append(np.zeros(round(elapsed*sr),np.float32))
for key,txt,gap in lines:
 x,rate=k.create(txt,voice=voice,speed=1.23,lang="en-us",trim=True,sentence_pause=.12,clause_pause=.05)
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
