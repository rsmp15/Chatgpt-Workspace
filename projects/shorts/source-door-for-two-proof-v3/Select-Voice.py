from pathlib import Path
import json, numpy as np, soundfile as sf, subprocess
from scipy.signal import correlate,find_peaks
P=Path(__file__).parent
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

data=json.loads((P/'timeline-am_eric.json').read_text())
starts=[.12,2.64,5.15,9.02];sr=24000;D=13.2;voice=np.zeros(round(D*sr),np.float32);cues=[];chunks=[]
for line,at in zip(data["lines"],starts):
 key=line["key"];fn=P/f"voice-{key}.wav"
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(P/f'am_eric-{key}.wav'),'-af','rubberband=tempo=1.08:pitch=1.08:formant=preserved:pitchq=quality:transients=crisp','-ar',str(sr),'-ac','1',str(fn)],check=True)
 x,r=sf.read(fn);assert r==sr;dur=len(x)/sr;i=round(at*sr);voice[i:i+len(x)]=x;chunks.append(x);cues.append(dict(key=key,text=line["text"],start=at,end=round(at+dur,4)));print(key,at,round(at+dur,3))
sf.write(P/'Kokoro-Eric-V3-Narration.wav',voice,sr)
metrics=pitch(np.concatenate(chunks),sr);metrics['speechSeconds']=round(sum(len(x)/sr for x in chunks),3);metrics['estimatedWordsPerMinute']=round(36*60/metrics['speechSeconds'],1);metrics['pitchScale']=1.08;metrics['tempoScale']=1.08;metrics['selected']="am_eric";metrics['formants']="preserved"
r=json.loads((P/'voice-comparison.json').read_text());r['am_eric_v3_selected']=metrics;(P/'voice-comparison.json').write_text(json.dumps(r,indent=2))
(P/'voice-timeline.json').write_text(json.dumps({"voice":"am_eric","duration":D,"words":36,"voiceMetrics":metrics,"lines":cues},indent=2))
(P/'SCRIPT.txt').write_text('\n'.join(l['text']for l in cues))
old,_=sf.read(P/'Kokoro-Adam-Narration.wav');fen,_=sf.read(P/'am_fenrir-jam.wav');eric,_=sf.read(P/'voice-jam.wav')
def level(x):
 return x*min(2,.85/max(.001,np.max(np.abs(x))))
sil=np.zeros(round(.55*sr),np.float32)
sample=np.concatenate([level(old[round(.18*sr):round(3.05*sr)]),sil,level(fen),sil,level(eric)])
sf.write(P/'Voice-Comparison-Adam-Fenrir-Eric.wav',sample,sr)
(P/'VOICE-COMPARISON.md').write_text("# Same opening, three vocal performances\nAudio order: V2 Adam, native Fenrir audition, selected V3 Eric (+1.08 pitch and tempo, formant preserved). Distinct native voice, measured pitch shift and faster cadence. Durations measured from waveform; F0 estimated from voiced autocorrelation frames, not listener preference.\n\n"+'\n'.join(f"- {k}: median {v['medianF0']} Hz, 10–90% {v['p10']}–{v['p90']} Hz, spread {v['stdHz']} Hz; {v.get('estimatedWordsPerMinute')} wpm."for k,v in r.items()))
print(json.dumps(metrics,indent=2))

