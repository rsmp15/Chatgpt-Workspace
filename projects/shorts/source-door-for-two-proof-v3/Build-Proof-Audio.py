from pathlib import Path
import re,json,numpy as np,soundfile as sf
P=Path(__file__).parent
voice,sr=sf.read(P/'Kokoro-Eric-V3-Narration.wav')
timeline=json.loads((P/'voice-timeline.json').read_text());D=timeline['duration'];W=json.loads((P/'word-alignment.json').read_text())['chunks']
w=[];bounds=[(0,9),(9,16),(16,26),(26,35)]
for i,x in enumerate(W):
 txt=x['text'].strip().strip(".,!?").upper()
 if txt=="ASSIGNED":txt="A SIGN"
 if txt=="STAGE":txt="STAYED"
 if txt=="2":txt="TWO"
 a,b=x['timestamp'];line=next(j for j,(lo,hi) in enumerate(bounds)if lo<=i<hi);cue=timeline['lines'][line]
 w.append(dict(text=txt,start=max(cue['start'],float(a)),end=min(cue['end'],float(b))))
assert len(w)==35,len(w)
for j,(a,b) in enumerate(bounds):w[b-1]['end']=timeline['lines'][j]['end']
groups=[(0,2),(2,4),(4,7),(7,9),(9,12),(12,16),(16,19),(19,22),(22,26),(26,29),(29,32),(32,35)]
def stamp(t):
 t=max(0,round(t*100));return f"{t//360000}:{(t//6000)%60:02d}:{(t//100)%60:02d}.{t%100:02d}"
head="""[Script Info]
ScriptType: v4.00+
PlayResX: 720
PlayResY: 1280
WrapStyle: 2
ScaledBorderAndShadow: yes
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: Main,Arial,50,&H00F8F6F3,&H00F8F6F3,&H000D1521,&H65000000,-1,0,0,0,100,100,1,0,1,3.8,1.1,2,75,75,180,1
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""

out=[head]
for a,b in groups:
 g=w[a:b]
 for i,j in enumerate(g):
  start=j['start'];end=g[i+1]['start']if i+1<len(g)else j['end']
  if end<=start:continue
  cap=" ".join(("{\\c&HCEF1FF&}"+k['text']+"{\\c&HF3F6F8&}")if z==i else k['text'] for z,k in enumerate(g))
  out.append(f"Dialogue: 0,{stamp(start)},{stamp(end)},Main,,0,0,0,,{cap}")
(P/'captions.ass').write_text("\n".join(out),encoding="utf-8")
(P/'word-timing-reviewed.json').write_text(json.dumps({"source":"local cached Whisper-base word timing from selected Eric audio; STAGE corrected to authored STAYED, A SIGN kept fused; per-line timestamp trimmed to synthesis boundary","units":w,"groups":groups},indent=2))
warp=np.array(json.loads((P/'timeline-stage-warp.json').read_text())['warp'])
def real(old):return float(np.interp(old,warp[:,1],warp[:,0]))
# Original restrained station bed, contact-specific designed Foley (no sampled music).
SR=48000;N=round(D*SR);t=np.arange(N)/SR;mix=np.zeros((N,2),np.float32);rng=np.random.default_rng(222)
def add(at,x,gain=1.,pan=0.):
 i=round(at*SR);x=np.asarray(x,dtype=np.float32)[:max(0,N-i)]*gain
 if len(x):mix[i:i+len(x),0]+=x*(1-pan*.38);mix[i:i+len(x),1]+=x*(1+pan*.38)
def noise(n):return rng.normal(0,1,n).astype(np.float32)
def hit(at,pitch,amp,pan=0):
 x=np.arange(round(.28*SR))/SR;sig=(np.sin(2*np.pi*(pitch*x-28*x*x))*.55+noise(len(x))*.20)*np.exp(-x*23)
 add(at,sig,amp,pan)
def tone(at,notes,dur,amp,pan=0):
 x=np.arange(round(dur*SR))/SR;y=sum(np.sin(2*np.pi*f*x+.05*np.sin(2*np.pi*3*x)) for f in notes)/len(notes);en=np.minimum(1,x*75)*np.exp(-x*5.5)*(1-np.minimum(x/dur,1))**.5
 add(at,y*en,amp,pan)
def sweep(at,dur,f0,f1,amp,pan=0):
 x=np.arange(round(dur*SR))/SR;z=x/dur;y=np.sin(2*np.pi*(f0*x+(f1-f0)*x*x/(2*dur)))*.4+noise(len(x))*.15
 add(at,y*np.sin(np.pi*z)**1.7,amp,pan)
voice48=np.interp(t,np.arange(len(voice))/sr,voice)
add(0,voice48,.91)
bed=(.0028*np.sin(2*np.pi*60*t)+.0016*np.sin(2*np.pi*121*t)+np.convolve(noise(N),np.ones(61)/61,mode='same')*.008)
add(0,bed,.8)
# Sparse original suspense under the narrative, uplifting chord at resolution.
for i,at in enumerate(np.arange(.20,6.98,.52)):
 f=[146.83,164.81,196.00,174.61][i%4];tone(float(at),[f,2*f],.38,.008,(-1)**i*.15)
for i,at in enumerate([7.00,8.07,9.15,10.22,11.29,12.28]):
 f=[261.63,329.63,392.0,523.25,392.,329.63][i];tone(at,[f,f*2],.60,.016,.15)

events=[{"time":.38,"name":"lead push contact"},{"time":.97,"name":"rival grip strain"},{"time":1.44,"name":"locked door rattle"},{"time":2.42,"name":"rival grip release"},{"time":2.54,"name":"red lock deny"},{"time":3.54,"name":"rule sign flash"},{"time":7.04,"name":"left destination touch"},{"time":7.28,"name":"right destination touch"},{"time":8.56,"name":"both confirmed green"},{"time":9.35,"name":"door slide begins"},{"time":10.40,"name":"door motor settles"},{"time":10.94,"name":"first crossing step"},{"time":11.40,"name":"second crossing step"},{"time":11.86,"name":"third crossing step"},{"time":12.32,"name":"fourth crossing step"}]

events=[dict(time=round(real(e['time']),3),stageTime=e['time'],name=e['name'])for e in events]
hit(real(.38),94,.10,-.35);sweep(real(.91),.28,220,105,.036,.32);hit(real(1.44),145,.052,.1);hit(real(2.42),110,.033,.25)
tone(real(2.54),[220,248],.38,.09);tone(real(3.54),[550,690],.25,.045);tone(real(7.04),[480],.13,.065,-.4);tone(real(7.28),[510],.13,.065,.4)
tone(real(8.56),[392,523.25,659.25],.72,.095)
sweep(real(9.35),real(10.40)-real(9.35),105,78,.06);hit(real(10.40),95,.07)
for j,at in enumerate([10.94,11.40,11.86,12.32]):hit(real(at),57,.03,(-1)**j*.18)
sweep(real(12.30),1.45,90,132,.025)
peak=np.max(np.abs(mix))
if peak>.91:mix*=.91/peak
sf.write(P/'final-mix.wav',mix,SR)
(P/'sound-events.json').write_text(json.dumps(events,indent=2))
print("caption units",len(w),"duration",D,"music/Foley peak",float(np.max(np.abs(mix))))

