from pathlib import Path
import json,numpy as np,soundfile as sf
P=Path(__file__).parent
voice,sr=sf.read(P/'Episode06-Exact-Guide-Narration.wav');tl=json.loads((P/'timeline-episode06.json').read_text());D=tl['duration'];beats=tl['beats'];words=json.loads((P/'word-timing-reviewed.json').read_text())['units']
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
Style: Main,Arial,60,&H00FFFFFF,&H00FFFFFF,&H00131B28,&H65000000,-1,0,0,0,100,100,1,0,1,4.1,1.0,2,65,65,180,1
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""
keys={'FLOWERPOT', 'DISASTER', 'WIND', 'RAINSTORM', 'WHEEL', 'UNWRAPPED', 'SMASHED', 'FLAGS', 'CLOUDS', 'CART', 'LIGHTS', 'VANISHED', 'HANDLES', 'POLE', 'AXLE', 'CLICKED', 'DRAIN', 'STAGE', 'EDGE', 'RIBBONS', 'CLOCK', 'TOGETHER', 'FORECAST', 'WEATHER', 'CHEERED', 'FESTIVAL', 'SOCKET', 'TROPHY', 'FLOODED', 'CAUGHT', 'ENGRAVED', 'WORKSHOP', 'PUDDLE', 'SQUARE', 'STAR', 'MUSEUM', 'SEATS', 'PLANTER', 'DOWNHILL', 'GREENHOUSE', 'SCHOOLYARD', 'NOON', 'NAME', 'TANGLED', 'TOMORROW', 'PARADE', 'COVER'}
lines=[head]
for i,w in enumerate(words):
 s=w['start'];e=min(w['end'],words[i+1]['start']if i+1<len(words) else D)
 if e<=s:continue
 text=("{\\c&H003DEFFF&}"+w['word'])if any(q in keys for q in w['word'].split()) else w['word']
 lines.append(f"Dialogue: 0,{stamp(s)},{stamp(e)},Main,,0,0,0,,{text}")
(P/'captions.ass').write_text("\n".join(lines),encoding="utf-8")
SR=48000;N=round(D*SR);t=np.arange(N)/SR;mix=np.zeros((N,2),np.float32);rng=np.random.default_rng(502)
def add(at,x,gain=1.,pan=0.):
 i=round(at*SR);x=np.asarray(x,dtype=np.float32)[:max(0,N-i)]*gain
 if len(x):mix[i:i+len(x),0]+=x*(1-pan*.35);mix[i:i+len(x),1]+=x*(1+pan*.35)
def noise(n):return rng.normal(0,1,n).astype(np.float32)
def hit(at,f,amp,pan=0,d=.22):
 x=np.arange(round(d*SR))/SR;sig=(np.sin(2*np.pi*(f*x-25*x*x))*.33+noise(len(x))*.20)*np.exp(-x*23);add(at,sig,amp,pan)
def sweep(at,d,f0,f1,amp,pan=0):
 x=np.arange(round(d*SR))/SR;z=x/d;y=np.sin(2*np.pi*(f0*x+(f1-f0)*x*x/(2*d)))*.26+noise(len(x))*.17;add(at,y*np.sin(np.pi*z)**1.6,amp,pan)
def puff(at,d,amp,pan=0):
 x=np.arange(round(d*SR))/SR;z=x/d;y=np.convolve(noise(len(x)),np.ones(17)/17,mode='same');add(at,y*np.sin(np.pi*z)**1.3,amp,pan)
voice48=np.interp(t,np.arange(len(voice))/sr,voice,right=0)
# Original continuous voice-first ambient texture, gradually shifts with each actual destination.
bed=(.008*np.sin(2*np.pi*123.47*t)+.0035*np.sin(2*np.pi*185*t)+.002*np.sin(2*np.pi*246.94*t)+np.convolve(noise(N),np.ones(65)/65,mode='same')*.016)
for vi,(lo,hi,f) in enumerate([(0,3,123.47),(3,6,98.0),(6,8,146.83),(8,10,130.81),(10,12,110),(12,15,98),(15,17,164.81),(17,20,123.47)]):
 a=beats[lo]['a'];b=beats[hi-1]['b'];z=np.arange(round((b-a)*SR))/SR;edge=np.minimum(1,(z+.02)/.38)*np.minimum(1,(b-a-z+.02)/.38);arr=(.004*np.sin(2*np.pi*f*z)+.003*np.sin(2*np.pi*f*1.5*z))*edge;add(a,arr,1.,(-1)**vi*.18)
add(0,bed,1.0)
active=np.abs(voice48)>.018;vr=np.sqrt(np.mean((voice48[active]*.92)**2));br=np.sqrt(np.mean(mix[active]**2));mix*=vr*10**(-14/20)/max(br,.000001);br=np.sqrt(np.mean(mix[active]**2))
events=[]
def ev(i,u,name,kind="hit",amp=.06,f=100,d=.2,pan=0):
 b=beats[i-1];at=b['a']+(b['b']-b['a'])*u;events.append(dict(beat=i,physicalPhase=u,time=round(at,3),name=name,kind=kind));(hit(at,f,amp,pan,d)if kind=="hit"else sweep(at,d,f,max(45,f*.63),amp,pan)if kind=="sweep"else puff(at,d,amp,pan))
ev(*(1, 0.28, 'trophy exhibit shimmer', 'sweep', 0.045, 240, 0.38))
ev(*(3, 0.18, 'wheel rolls out', 'hit', 0.07, 135, 0.2))
ev(*(3, 0.73, 'wheel reaches floor', 'hit', 0.07, 125, 0.22))
ev(*(4, 0.38, 'workshop arrival', 'puff', 0.045, 120, 0.4))
ev(*(5, 0.29, 'wheel approaches axle', 'puff', 0.045, 120, 0.23))
ev(*(5, 0.72, 'axle clicks', 'hit', 0.085, 155, 0.22))
ev(*(6, 0.12, 'cart starts rolling', 'sweep', 0.055, 100, 0.7))
ev(*(6, 0.28, 'grab handles', 'hit', 0.07, 105, 0.19))
ev(*(6, 0.68, 'wheels stop', 'hit', 0.07, 90, 0.24))
ev(*(7, 0.25, 'ribbon flutters', 'puff', 0.05, 100, 0.6))
ev(*(8, 0.28, 'ribbon held', 'puff', 0.045, 130, 0.34))
ev(*(8, 0.76, 'free ribbon', 'sweep', 0.05, 175, 0.45))
ev(*(9, 0.13, 'star slips', 'hit', 0.06, 195, 0.2))
ev(*(9, 0.74, 'star lands', 'hit', 0.07, 180, 0.18))
ev(*(10, 0.22, 'pot lifted', 'hit', 0.065, 72, 0.24))
ev(*(10, 0.67, 'paper forecast unfolds', 'puff', 0.06, 125, 0.34))
ev(*(11, 0.25, 'wind rattles gauge', 'sweep', 0.05, 115, 0.74))
ev(*(12, 0.3, 'catch flying cover', 'puff', 0.08, 130, 0.42))
ev(*(12, 0.66, 'cover stretches', 'puff', 0.06, 110, 0.45))
ev(*(13, 0.1, 'rain begins', 'puff', 0.055, 120, 1.2))
ev(*(13, 0.55, 'trophy scrapes', 'sweep', 0.055, 110, 0.5))
ev(*(14, 0.33, 'two handed catch', 'hit', 0.08, 145, 0.25))
ev(*(14, 0.7, 'trophy safely raised', 'sweep', 0.04, 160, 0.25))
ev(*(15, 0.23, 'planter slides', 'sweep', 0.065, 82, 0.6))
ev(*(15, 0.55, 'water drains', 'puff', 0.08, 108, 0.8))
ev(*(16, 0.14, 'cart arrives', 'hit', 0.065, 88, 0.24))
ev(*(16, 0.62, 'star approaching', 'puff', 0.04, 150, 0.3))
ev(*(16, 0.89, 'star clicks into socket', 'hit', 0.08, 240, 0.28))
ev(*(17, 0.37, 'trophy rises', 'sweep', 0.045, 230, 0.42))
ev(*(17, 0.7, 'festival light payoff', 'hit', 0.065, 260, 0.25))
ev(*(18, 0.42, 'museum shimmer', 'sweep', 0.052, 250, 0.52))
ev(*(19, 0.61, 'name revealed', 'sweep', 0.06, 235, 0.45))
ev(*(20, 0.15, 'two hands hold trophy', 'hit', 0.05, 145, 0.2))
add(0,voice48,.92);peak=np.max(np.abs(mix))
if peak>.91:mix*=.91/peak
sf.write(P/'final-mix.wav',mix,SR)
(P/'sound-events.json').write_text(json.dumps(events,indent=2));(P/'audio-mix-metrics.json').write_text(json.dumps(dict(bedRelativeDB=float(20*np.log10(br/vr)),voiceRMS=float(vr),bedRMS=float(br),peak=float(np.max(np.abs(mix))),captionCount=len(lines)-1),indent=2));print('caption units',len(lines)-1,'events',len(events),'bed ratio',20*np.log10(br/vr),'duration',D)

