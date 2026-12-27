import json, pathlib, numpy as np, soundfile as sf, re
from scipy.signal import correlate,find_peaks
from kokoro_onnx import Kokoro
P=pathlib.Path(__file__).parent
M=pathlib.Path(r"D:\03_STARTUP\Make Money\output\Remote-Production-20261225\voice-model")
k=Kokoro(str(M/"kokoro-v1.0.int8.onnx"),str(M/"voices-v1.0.bin"))
print("Available",k.get_voices(),flush=True)
lines=[["jam","I pushed. He pulled. The station door stayed shut!",0.17],["rule","Then a sign flashed: agree on a destination.",0.15],["choice","We both pointed at platform two. The panel turned green!",0.13],["payoff","The doors opened. Finally, we could catch our train!",0.18]]
def pitch(x,sr):
 n=round(sr*.040);hop=round(sr*.010);freq=[]
 for a in range(0,len(x)-n,hop):
  z=x[a:a+n].astype(float);z-=z.mean()
  if (z@z/n)**.5<.012:continue
  ac=correlate(z,z,mode='full',method='fft')[n-1:]
  lo=round(sr/400);hi=round(sr/75)
  ac=ac/(np.arange(n,0,-1)/n+1e-8);ac/=ac[0]+1e-8
  pk,_=find_peaks(ac[lo:hi+1],height=.52)
  if len(pk)==0:continue
  ks=pk+lo;best=max(ac[ks]);near=ks[ac[ks]>=max(.55,best-.10)]
  if len(near)==0:continue
  i=int(near[0]);freq.append(sr/i)
 f=np.asarray(freq);return dict(voicedFrames=len(f),medianF0=round(float(np.median(f)),1),p10=round(float(np.percentile(f,10)),1),p90=round(float(np.percentile(f,90)),1),stdHz=round(float(f.std()),1))
old,sr=sf.read(P/"Kokoro-Adam-Narration.wav");m=pitch(old,sr);m["source"]="V2 actual Adam";m["speed"]=1.09;m["estimatedWordsPerMinute"]=190
summary={"am_adam_v2":m}
for voice,speed in [('am_puck',1.18),('am_michael',1.22),('am_fenrir',1.18),('am_eric',1.20)]:
 if voice not in k.get_voices():continue
 chunks=[np.zeros(round(.15*sr),np.float32)];cue=[];elapsed=.15;voiced=[]
 for key,txt,gap in lines:
  # End emphasis and short punctuation pauses are part of the performance, not a pitch-up shortcut.
  x,rate=k.create(txt,voice=voice,speed=speed,lang="en-us",trim=True,sentence_pause=.08,clause_pause=.035)
  assert rate==sr
  dur=len(x)/sr;sf.write(P/f"{voice}-{key}.wav",x,sr)
  cue.append({"key":key,"text":txt,"start":round(elapsed,4),"end":round(elapsed+dur,4)})
  chunks.extend([x,np.zeros(round(gap*sr),np.float32)]);voiced.append(x);elapsed+=dur+gap
 raw=np.concatenate(chunks);sf.write(P/f"candidate-{voice}.wav",raw,sr)
 vv=pitch(np.concatenate(voiced),sr);vv["speed"]=speed;vv["speechSeconds"]=round(sum(len(x)/sr for x in voiced),2);vv["spanSeconds"]=round(elapsed,2);vv["estimatedWordsPerMinute"]=round(36*60/vv["speechSeconds"],1)
 summary[voice]=vv;(P/f"timeline-{voice}.json").write_text(json.dumps({"voice":voice,"speed":speed,"words":36,"lines":cue},indent=2));print(voice,vv,flush=True)
(P/"voice-comparison.json").write_text(json.dumps(summary,indent=2))
print(json.dumps(summary,indent=2))

