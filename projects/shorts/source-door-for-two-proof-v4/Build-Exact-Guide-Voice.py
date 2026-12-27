import pathlib,json,subprocess,numpy as np,soundfile as sf
from scipy.signal import correlate,find_peaks
from kokoro_onnx import Kokoro
P=pathlib.Path(__file__).parent
M=pathlib.Path(r"D:\03_STARTUP\Make Money\output\Remote-Production-20261225\voice-model")
k=Kokoro(str(M/"kokoro-v1.0.int8.onnx"),str(M/"voices-v1.0.bin"))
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

lines=[("jam","I pushed. He pulled. The station door stayed shut.",.15),("rule","Then a sign flashed: agree on a destination.",3.30),("choice","We both pointed at platform two. The panel turned green.",6.44),("payoff","The doors opened. Finally, we could catch our train.",11.275)]
voice="am_eric";sr=24000;D=16.50
base=np.zeros(round(D*sr),np.float32);cue=[];clips=[]
for key,txt,at in lines:
 x,rate=k.create(txt,voice=voice,speed=1.0,lang="en-us",trim=True,sentence_pause=.12,clause_pause=.05)
 assert rate==sr
 start=round(at*sr);end=start+len(x);dur=len(x)/sr
 assert end<=len(base)
 if cue:assert at>=cue[-1]["end"],"Voice lines overlap"
 base[start:end]=x;clips.append(x);cue.append(dict(key=key,text=txt,start=at,end=round(at+dur,4)));sf.write(P/f"neutral-{key}.wav",x,sr);print(key,at,round(at+dur,3),flush=True)
sf.write(P/"Kokoro-Eric-Neutral-Base-V4.wav",base,sr)
chain="aresample=44100,asetrate=44100*1.36,aresample=44100,atempo=0.9191,loudnorm=I=-16:TP=-1.5:LRA=11"
out=P/"Kokoro-Eric-Exact-Guide-V4.wav"
subprocess.run(["ffmpeg","-v","error","-y","-i",str(P/"Kokoro-Eric-Neutral-Base-V4.wav"),"-af",chain,"-ar","44100",str(out)],check=True)
y,rate=sf.read(out);duration=len(y)/rate
old=pitch(np.concatenate(clips),sr);new=pitch(y,rate)
metrics={"baseVoice":voice,"nativeSpeed":1.0,"filter":chain,"pitchMultiplier":1.36,"speedMultiplier":1.25,"atempo":0.9191,"neutralDuration":len(base)/sr,"processedDuration":duration,"measuredDurationRatio":(len(base)/sr)/duration,"neutral":old,"processed":new,"measuredMedianPitchRatio":new["medianF0"]/old["medianF0"],"baseSpokenSeconds":sum(len(x)/sr for x in clips),"estimatedProcessedSpokenSeconds":sum(len(x)/sr for x in clips)/1.25,"estimatedProcessedWPM":36*60/(sum(len(x)/sr for x in clips)/1.25),"source":"User-supplied Episode 4 kit references/roblox/R6_VOICE_SOUND.md and code/src/engine/tools/voice_roblox.sh; exact defaults, applied once to complete final neutral narration"}
print(json.dumps(metrics,indent=2),flush=True)
(P/"voice-recipe-metrics.json").write_text(json.dumps(metrics,indent=2))
(P/"voice-timeline.json").write_text(json.dumps({"voice":voice,"duration":13.2,"words":36,"exactRecipe":metrics,"neutralLines":cue,"lines":[dict(key=l["key"],text=l["text"],start=round(l["start"]/1.25,4),end=round(l["end"]/1.25,4))for l in cue]},indent=2))
(P/"SCRIPT.txt").write_text("\n".join(l["text"]for l in cue))

