import json, pathlib, wave, numpy as np, soundfile as sf, re
from kokoro_onnx import Kokoro
P=pathlib.Path(__file__).parent
M=pathlib.Path(r"D:\03_STARTUP\Make Money\output\Remote-Production-20261225\voice-model")
lines=[["hook","Today, every clock in town stopped. But somebody's oven was still ticking.",0.21],["world","In this town, you can borrow a minute from the giant clock in the square. Just remember to return it.",0.21],["work","I needed one extra minute to deliver flour to the bakery. I pressed the clock, and a little gold token fell out.",0.21],["token","The street slowed down. My friend held a door open, and I rushed inside just before the flour shop shut.",0.21],["bakery","When we reached the bakery, there were dozens of gold tokens stacked by the oven. The baker was covered in flour.",0.21],["why","She was trying to finish one big birthday cake. The clock said she only had three minutes left.",0.21],["borrow","So she borrowed another minute. Then another. Then enough minutes to fill an entire mixing bowl.",0.21],["freeze","Suddenly, the school bell froze halfway through ringing. The bus stopped at a crosswalk. Even the fountain stopped in midair.",0.21],["escape","I ran back to the giant clock and dropped in my gold token. It spun around and came straight back out.",0.21],["rule","A little sign lit up. Return all the borrowed minutes, and the town can move again.",0.21],["offer","We ran back to the bakery. The baker looked at the unfinished cake, then at her bowl of tokens. She didn't know what to do.",0.21],["helper","My friend picked up a rolling pin. I grabbed a piping bag. We decided to finish it together, with no extra minutes.",0.21],["teams","A girl carried candles across the counter. A neighbor put the trays in the oven. The delivery driver brought a box of strawberries.",0.21],["spill","Then my cake layer slid right off the table. I caught it with both hands before it hit the floor.",0.21],["finish","We stacked it, spread the icing, and placed the last strawberry on top. The baker finally took her hands off the mixing bowl.",0.21],["return","We carried every gold token back to the clock. My friend lifted the bowl, and I tipped the minutes inside.",0.21],["restart","The school bell finished ringing. The bus pulled away. And the fountain splashed me right in the face.",0.21],["reveal","When we reached the bakery again, everyone was hiding behind the counter. Then they jumped out and sang happy birthday to the baker.",0.21],["meaning","She had forgotten her own birthday. The little girl she was baking for had been planning this surprise all week.",0.21],["end","The giant clock awarded the baker one more minute. This time, she didn't borrow it. She sat down, ate a slice of cake, and took it for herself.",0.21]]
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
