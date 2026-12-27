from pathlib import Path
import json,numpy as np,soundfile as sf
P=Path(__file__).parent
voice,sr=sf.read(P/'Kokoro-Eric-Exact-Guide-V4.wav')
timeline=json.loads((P/'voice-timeline.json').read_text());D=timeline['duration'];W=json.loads((P/'word-alignment.json').read_text())['chunks']
assert len(W)==37,len(W)
# The exact guide's raised pitch caused Whisper to split/mishear a few known authored words.
# Merge actual measured intervals for FLASHED and PLATFORM, not invented word timing.
spec=[("I",0,0),("PUSHED",1,1),("HE",2,2),("PULLED",3,3),("THE",4,4),("STATION",5,5),("DOOR",6,6),("STAYED",7,7),("SHUT",8,8),("THEN",9,9),("A SIGN",10,10),("FLASHED",11,12),("AGREE",13,13),("ON",14,14),("A",15,15),("DESTINATION",16,16),("WE",17,17),("BOTH",18,18),("POINTED",19,19),("AT",20,20),("PLATFORM",21,22),("TWO",23,23),("THE",24,24),("PANEL",25,25),("TURNED",26,26),("GREEN",27,27),("THE",28,28),("DOORS",29,29),("OPENED",30,30),("FINALLY",31,31),("WE",32,32),("COULD",33,33),("CATCH",34,34),("OUR",35,35),("TRAIN",36,36)]
bounds=[(0,9),(9,16),(16,26),(26,35)];w=[]
for i,(txt,a,b) in enumerate(spec):
 line=next(j for j,(lo,hi) in enumerate(bounds)if lo<=i<hi);cue=timeline['lines'][line];s,e=W[a]['timestamp'][0],W[b]['timestamp'][1]
 w.append(dict(text=txt,start=max(cue['start'],float(s)),end=min(cue['end'],float(e)),asrUnits=list(range(a,b+1))))
# The last ASR token extends into silence: use measured voice energy in each line's final interval,
# constrained by predicted duration from the original unprocessed line and exact speed.
voice_ends=[]
for j,(a,b) in enumerate(bounds):
 cue=timeline['lines'][j];hop=round(sr*.01);win=round(sr*.02);lo=max(0,round((cue['end']-.35)*sr));hi=min(len(voice)-win,round((cue['end']+.08)*sr));active=[]
 for n in range(lo,hi,hop):
  if np.sqrt(np.mean(voice[n:n+win]**2))>.004:active.append((n+win)/sr)
 end=min(cue['end']+.03,max(active)if active else cue['end']);w[b-1]['end']=max(w[b-1]['start']+.06,min(w[b-1]['end']+.05,end));voice_ends.append(round(w[b-1]['end'],4))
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
Style: Main,Arial,64,&H00FFFFFF,&H00FFFFFF,&H00131B28,&H65000000,-1,0,0,0,100,100,1,0,1,4.1,1.0,2,65,65,180,1
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""
out=[head];keys={"PUSHED","PULLED","SHUT","A SIGN","FLASHED","DESTINATION","POINTED","PLATFORM","TWO","GREEN","OPENED","TRAIN"}
for i,u in enumerate(w):
 start,end=u['start'],u['end']
 if i+1<len(w):end=min(end,w[i+1]['start'])
 if end<=start:continue
 txt=("{\\c&H003DEFFF&}"+u['text'])if u['text']in keys else u['text']
 out.append(f"Dialogue: 0,{stamp(start)},{stamp(end)},Main,,0,0,0,,{txt}")
(P/'captions.ass').write_text("\n".join(out),encoding="utf-8")
(P/'word-timing-reviewed.json').write_text(json.dumps({"source":"Whisper-base actual processed guide WAV; neutral ASR corroborates platform; exact authored spelling corrected; A SIGN fused, FLASHED and PLATFORM use merged measured ASR intervals; line tails constrained with voice-energy measurement","units":w,"captionMode":"one actual word/unit at a time; key words yellow, white ordinary text","measuredLineCaptionEnds":voice_ends},indent=2))
warp=np.array(json.loads((P/'timeline-stage-warp.json').read_text())['warp'])
def real(old):return float(np.interp(old,warp[:,1],warp[:,0]))
SR=48000;N=round(D*SR);t=np.arange(N)/SR;mix=np.zeros((N,2),np.float32);rng=np.random.default_rng(222)
def add(at,x,gain=1.,pan=0.):
 i=round(at*SR);x=np.asarray(x,dtype=np.float32)[:max(0,N-i)]*gain
 if len(x):mix[i:i+len(x),0]+=x*(1-pan*.38);mix[i:i+len(x),1]+=x*(1+pan*.38)
def noise(n):return rng.normal(0,1,n).astype(np.float32)
def hit(at,pitch,amp,pan=0):
 x=np.arange(round(.22*SR))/SR;sig=(np.sin(2*np.pi*(pitch*x-28*x*x))*.34+noise(len(x))*.20)*np.exp(-x*28)
 add(at,sig,amp,pan)
def sweep(at,dur,f0,f1,amp,pan=0):
 x=np.arange(round(dur*SR))/SR;z=x/dur;y=np.sin(2*np.pi*(f0*x+(f1-f0)*x*x/(2*dur)))*.22+noise(len(x))*.12
 add(at,y*np.sin(np.pi*z)**1.7,amp,pan)
voice48=np.interp(t,np.arange(len(voice))/sr,voice,right=0)
# Quiet uninterrupted original ambient bed, no bells/chirps/music-box sounds.
fade=np.minimum(1,(t+.1)/.35)*np.minimum(1,(D-t+.04)/.40)
green=1/(1+np.exp(-np.clip((t-real(8.56))*6,-60,60)))
a=np.sin(2*np.pi*110*t)+np.sin(2*np.pi*164.81*t)*.48+np.sin(2*np.pi*220*t)*.21
b=np.sin(2*np.pi*130.81*t)+np.sin(2*np.pi*196*t)*.5+np.sin(2*np.pi*261.63*t)*.18
ambient=((1-green)*a+green*b)*.012+np.convolve(noise(N),np.ones(81)/81,mode='same')*.018
add(0,ambient*fade,1.0)
active=np.abs(voice48)>.018
vref=np.sqrt(np.mean((voice48[active]*.92)**2));bedref=np.sqrt(np.mean(mix[active]**2));target=10**(-14.0/20)
mix*=vref*target/max(.000001,bedref)
bed_rms=np.sqrt(np.mean(mix[active]**2))
events=[{"time":.38,"name":"lead push contact"},{"time":.97,"name":"rival grip strain"},{"time":1.44,"name":"locked door rattle"},{"time":2.42,"name":"rival grip release"},{"time":2.54,"name":"red lock deny"},{"time":3.54,"name":"rule sign flash"},{"time":7.04,"name":"left destination touch"},{"time":7.28,"name":"right destination touch"},{"time":8.56,"name":"both confirmed green"},{"time":9.35,"name":"door slide begins"},{"time":10.40,"name":"door motor settles"},{"time":10.94,"name":"first crossing step"},{"time":11.40,"name":"second crossing step"},{"time":11.86,"name":"third crossing step"},{"time":12.32,"name":"fourth crossing step"}]
events=[dict(time=round(real(e['time']),3),stageTime=e['time'],name=e['name'])for e in events]
hit(real(.38),94,.075,-.35);sweep(real(.91),.26,160,88,.034,.32);hit(real(1.44),120,.065,.1);hit(real(2.42),100,.033,.25)
hit(real(2.54),74,.045);sweep(real(3.54),.19,84,110,.026);hit(real(7.04),110,.040,-.4);hit(real(7.28),117,.040,.4);hit(real(8.56),130,.065)
sweep(real(9.35),real(10.40)-real(9.35),105,78,.06);hit(real(10.4),95,.07)
for j,at in enumerate([10.94,11.4,11.86,12.32]):hit(real(at),57,.03,(-1)**j*.18)
add(0,voice48,.92)
peak=np.max(np.abs(mix))
if peak>.91:mix*=.91/peak
sf.write(P/'final-mix.wav',mix,SR)
(P/'sound-events.json').write_text(json.dumps(events,indent=2))
(P/'audio-mix-metrics.json').write_text(json.dumps(dict(voiceRMS=float(vref),bedRMS=float(bed_rms),bedRelativeDB=float(20*np.log10(bed_rms/vref)),peak=float(np.max(np.abs(mix))),music="uninterrupted original soft ambient bed (no external track)",fx="physical latch, gate, footsteps; no beeps/chimes"),indent=2))
print("caption units",len(w),"duration",D,"music/Foley peak",float(np.max(np.abs(mix))),"bed dB relative to voice",20*np.log10(bed_rms/vref))

