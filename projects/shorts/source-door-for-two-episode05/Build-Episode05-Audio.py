from pathlib import Path
import json,numpy as np,soundfile as sf
P=Path(__file__).parent
voice,sr=sf.read(P/'Episode05-Exact-Guide-Narration.wav');tl=json.loads((P/'timeline-episode05.json').read_text());D=tl['duration'];beats=tl['beats'];words=json.loads((P/'word-timing-reviewed.json').read_text())['units']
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
keys={"TRAIN","STUCK","AGREE","MARKET","KITTEN","TICKET","GATE","RUNAWAY","TROLLEY","ORANGES","ESCAPED","BASKET","PARK","FOUNTAIN","PLANK","PAWS","GUST","ROOFTOP","WINDMILLS","VANE","SYMBOL","CANAL","BRIDGE","STRANDED","CRATE","ROPE","STATION","WHISTLE","CONDUCTOR","BRAKE","CARRIAGE","SEATS","FRIEND","TOGETHER"}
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
bed=(.009*np.sin(2*np.pi*110*t)+.0035*np.sin(2*np.pi*164.81*t)+.002*np.sin(2*np.pi*220*t)+np.convolve(noise(N),np.ones(65)/65,mode='same')*.016)
for vi,(lo,hi,f) in enumerate([(0,4,110),(4,7,130.81),(7,10,146.83),(10,13,123.47),(13,16,98),(16,18,110),(18,20,130.81)]):
 a=beats[lo]['a'];b=beats[hi-1]['b'];z=np.arange(round((b-a)*SR))/SR;edge=np.minimum(1,(z+.02)/.38)*np.minimum(1,(b-a-z+.02)/.38);arr=(.004*np.sin(2*np.pi*f*z)+.003*np.sin(2*np.pi*f*1.5*z))*edge;add(a,arr,1.,(-1)**vi*.18)
add(0,bed,1.0)
active=np.abs(voice48)>.018;vr=np.sqrt(np.mean((voice48[active]*.92)**2));br=np.sqrt(np.mean(mix[active]**2));mix*=vr*10**(-14/20)/max(br,.000001);br=np.sqrt(np.mean(mix[active]**2))
events=[]
def ev(i,u,name,kind="hit",amp=.06,f=100,d=.2,pan=0):
 b=beats[i-1];at=b['a']+(b['b']-b['a'])*u;events.append(dict(beat=i,physicalPhase=u,time=round(at,3),name=name,kind=kind));(hit(at,f,amp,pan,d)if kind=="hit"else sweep(at,d,f,max(45,f*.63),amp,pan)if kind=="sweep"else puff(at,d,amp,pan))
ev(1,.16,"lead pushes locked gate","hit",.08,92);ev(1,.25,"rival grips latch","hit",.06,118);ev(1,.72,"door rattle and denial","sweep",.05,105,.28)
ev(2,.2,"station selection","hit",.045,135);ev(2,.35,"conflicting market selection","hit",.045,125)
ev(3,.16,"ticket paper slides","puff",.06,90,.31);ev(3,.60,"kitten lands","hit",.04,156);ev(3,.72,"market door slide","sweep",.048,110,.75)
ev(4,.20,"rival touches market","hit",.045,110);ev(4,.25,"Kite touches market","hit",.05,120);ev(4,.64,"gate opening","sweep",.06,115,.70)
ev(5,.24,"trolley wheels roll","sweep",.055,82,.75);ev(5,.57,"kitten scrambles","puff",.04,100,.36)
ev(6,.22,"two-character trolley brace","hit",.08,85);ev(6,.32,"cart slows","sweep",.055,70,.42)
for j in range(4):ev(6,.32+j*.06,"orange drops","hit",.04,105+j*18,.13,(-1)**j*.2)
ev(7,.46,"basket lift","puff",.04,90,.32);ev(7,.68,"kitten springs away","hit",.045,135);ev(7,.91,"park gate opens","sweep",.05,108,.34)
ev(8,.50,"fountain splash","puff",.065,120,.45);ev(8,.87,"tiny paw hits ledge","hit",.035,142)
ev(9,.18,"Kite slips on stone","hit",.06,95);ev(9,.60,"wood plank slides","sweep",.065,84,.42)
for j in range(4):ev(10,.12+j*.12,"kitten paw on plank","hit",.035,132+j*3,.12)
ev(10,.57,"gust takes paper","puff",.06,100,.62);ev(10,.91,"roof shortcut","sweep",.04,100,.40)
ev(11,.25,"wind vane creak","sweep",.045,92,.8);ev(12,.35,"metal vane brush","hit",.045,105)
ev(13,.44,"catch spare ticket","puff",.05,90,.22);ev(13,.60,"wipe dirt","puff",.04,95,.27);ev(13,.93,"canal shortcut","sweep",.04,110,.40)
ev(14,.38,"drawbridge clank","hit",.08,66,.30);ev(14,.63,"kitten steps onto beam","hit",.035,141)
ev(15,.22,"crate splash","puff",.075,110,.50);ev(15,.32,"rope pulls","sweep",.06,80,.70);ev(15,.86,"crate docks","hit",.07,84)
ev(16,.34,"lift kitten","puff",.045,110,.25);ev(16,.88,"station pads","hit",.06,120);ev(16,.95,"station gate slide","sweep",.045,110,.36)
ev(17,.25,"train rolling","sweep",.045,75,1.35);ev(17,.62,"running footsteps","hit",.05,59)
ev(18,.22,"ticket wave","puff",.04,100,.36);ev(18,.36,"train brake","sweep",.075,130,.9);ev(18,.73,"carriage opens","sweep",.05,92,.60)
ev(19,.65,"kitten reunites","puff",.04,90,.25);ev(20,.55,"sit in seats","hit",.035,80,.24)
add(0,voice48,.92);peak=np.max(np.abs(mix))
if peak>.91:mix*=.91/peak
sf.write(P/'final-mix.wav',mix,SR)
(P/'sound-events.json').write_text(json.dumps(events,indent=2));(P/'audio-mix-metrics.json').write_text(json.dumps(dict(bedRelativeDB=float(20*np.log10(br/vr)),voiceRMS=float(vr),bedRMS=float(br),peak=float(np.max(np.abs(mix))),captionCount=len(lines)-1),indent=2));print('caption units',len(lines)-1,'events',len(events),'bed ratio',20*np.log10(br/vr),'duration',D)

