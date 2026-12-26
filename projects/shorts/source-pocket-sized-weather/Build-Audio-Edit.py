import pathlib, json, numpy as np, soundfile as sf, re
P=pathlib.Path(__file__).parent
v=json.loads((P/'voice-timeline.json').read_text())
x,sr=sf.read(P/'Kokoro-Adam-Narration.wav')
D=v['duration']
x=x[:round(D*sr)]
if len(x)<D*sr:x=np.pad(x,(0,round(D*sr)-len(x)))
sf.write(P/'Kokoro-Adam-Weather.wav',x,sr)
# Voiceover only: no lip envelope.
capt=[]
def weight(w):return max(1.0,len(re.findall(r'[aeiouy]+',w.lower()))+.13*len(w))
for line in v['lines']:
 ws=line['text'].split()
 # 2-3 words per phrase with longer final phrase only when needed.
 chunks=[]
 while ws:
  n=3 if len(ws)>3 else len(ws); chunks.append(ws[:n]);ws=ws[n:]
 weights=[sum(weight(w) for w in c) for c in chunks]; total=sum(weights)
 a=line['start'];b=line['end'];starts=[a];cum=0
 for w in weights[:-1]:
  cum+=w; est=a+(b-a)*cum/total
  low=max(starts[-1]+.27,est-.10); high=min(b-.25,est+.10)
  if high>low:
   candidate=np.arange(low,high,.012);energy=[np.mean(x[max(0,int(t*sr)-240):min(len(x),int(t*sr)+240)]**2)for t in candidate]
   chosen=float(candidate[int(np.argmin(energy))])
  else:chosen=est
  starts.append(chosen)
 starts.append(b)
 for i,ws in enumerate(chunks):capt.append({'start':round(starts[i],3),'end':round(starts[i+1],3),'text':' '.join(ws)})
def stamp(t):
 n=int(round(t*100));return f"{n//360000}:{(n//6000)%60:02d}:{(n//100)%60:02d}.{n%100:02d}"
head="""[Script Info]
ScriptType: v4.00+
PlayResX: 720
PlayResY: 1280
WrapStyle: 0
ScaledBorderAndShadow: yes
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Main,Arial,48,&H00FFFFFF,&H0000CCFF,&H0010161B,&H90000000,-1,0,0,0,100,100,0,0,1,4,1,2,55,55,220,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
with (P/'captions.ass').open('w',encoding='utf-8') as file:
 file.write(head)
 for cap in capt:
  txt=cap['text'].upper().replace('.','')
  txt=re.sub(r'\b(THUNDERSTORM|WEATHER|UNLIMITED|CLOUD|SUNSHINE|RAINBOW)\b',r'{\\c&H43D8FF&}\1{\\c&HFFFFFF&}',txt)
  file.write(f"Dialogue: 0,{stamp(cap['start'])},{stamp(cap['end'])},Main,,0,0,0,,{txt}\n")
# Local original sound design and understated original playful score.
SR=44100;N=round(D*SR)
mix=np.zeros((N,2),np.float32);rng=np.random.default_rng(275)
def add(t,a,gain=1,pan=0):
 n=int(t*SR);a=np.asarray(a,dtype=np.float32)[:N-n]*gain
 if len(a):mix[n:n+len(a),0]+=a*(1-pan*.45);mix[n:n+len(a),1]+=a*(1+pan*.45)
def noise(n):return rng.normal(0,1,n).astype(np.float32)
voice=np.interp(np.arange(N)/SR,np.arange(len(x))/sr,x).astype(np.float32)
# keep spoken words comfortably above score
add(0,voice,0.84)
raw=noise(N);add(0,np.diff(raw,prepend=0)*.004+np.convolve(raw,np.ones(22)/22,mode='same')*.014,.7)
def swoosh(start,dur,f0,f1,amp=.10,pan=0):
 t=np.arange(round(dur*SR))/SR;u=t/dur
 ph=2*np.pi*(f0*t+(f1-f0)*t*t/(2*dur))
 add(start,(np.sin(ph)*.65+np.sin(ph*1.7)*.18+noise(len(t))*.17)*np.sin(np.pi*u)**1.5,amp,pan)
def hit(start,amp=.10,pan=0):
 t=np.arange(round(.24*SR))/SR
 add(start,(np.sin(2*np.pi*(72*t-35*t*t))*.75+noise(len(t))*.13)*np.exp(-t*17),amp,pan)
def chirp(t):
 swoosh(t,.14,1300,2200,.045,.24)
for j,line in enumerate(v['lines']):
 t=line['start']
 if line['key'] in ['hook','release','attempt','wind','snow','idea','failure','ending']:swoosh(t+.27,.45,125,710,.08);hit(t+.39,.045)
 if line['key'] in ['release','drop','garden','home']:chirp(t+.4)
# Original, non-referential mallet/bass accompaniment. Very quiet and ducked around narration.
beat=.49
chords=[[62,65,69],[58,62,65],[60,64,67],[57,60,64]]
music=np.zeros(N,np.float32)
for k in range(int(D/beat)):
 t=k*beat;ch=chords[(k//8)%4];note=ch[(k*2+k//3)%3]+(12 if k%4==3 else 0)
 f=440*2**((note-69)/12)
 dur=.29;tt=np.arange(round(dur*SR))/SR;env2=np.exp(-tt*11)*np.minimum(1,tt*500)
 a=(np.sin(2*np.pi*f*tt)+.2*np.sin(2*np.pi*2.01*f*tt))*env2
 idx=int(t*SR);a=a[:N-idx];music[idx:idx+len(a)]+=a*.032
 if k%4==0:
  f2=440*2**((ch[0]-24-69)/12);bt=np.arange(round(.36*SR))/SR;b=np.sin(2*np.pi*f2*bt)*np.exp(-bt*8)
  b=b[:N-idx];music[idx:idx+len(b)]+=b*.032
duck=np.ones(N,np.float32)
for line in v['lines']:duck[int(line['start']*SR):int(line['end']*SR)]=.42
add(0,music*duck,.8)
if np.max(np.abs(mix))>.89:mix*=.89/np.max(np.abs(mix))
sf.write(P/'final-mix.wav',mix,SR)
v['duration']=D;v['phrase_captions']=capt;v['caption_precision']='estimated phrase alignment snapped to speech energy; line boundaries measured directly';v['narration_is_voiceover']=True
(P/'timeline.json').write_text(json.dumps(v,indent=2))
print('Audio',D,'seconds',len(capt),'caption phrases; original score and foley')
