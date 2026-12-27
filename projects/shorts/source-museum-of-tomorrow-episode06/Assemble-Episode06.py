from pathlib import Path
import json,cv2,numpy as np,subprocess as sp,sys,bisect
from PIL import Image,ImageDraw,ImageFont
P=Path(__file__).parent;tl=json.loads((P/'timeline-episode06.json').read_text());D=tl['duration'];N=round(D*30);labels=sys.argv[1:]or list('abcdefghijk');clips=[]
for lab in labels:
 cap=cv2.VideoCapture(str(P/f'native-{lab}.mp4'));meta=json.loads((P/f'native-{lab}-manifest.json').read_text(encoding='utf-8-sig'));assert (meta['video']['width'],meta['video']['height'])==(720,1280)
 pts=[];last=-1;ix=-1
 while True:
  ok,img=cap.read()
  if not ok:break
  ix+=1
  def color(x):
   b,g,r=img[3:9,x-2:x+3].mean(axis=(0,1)).astype(int);assert b>120 and abs(r-g)>75,(lab,ix,(b,g,r));return int(r>g)
  assert color(9)==1 and color(139)==0
  n=sum(color(19+i*10)<<i for i in range(12))
  if n<=N:
   assert n>=last,(lab,n,last);pts.append((n,ix));last=n
 cap.release();assert len(pts)>10
 print(lab,'raw frames',ix+1,'clock',pts[0],pts[-1],flush=True);clips.append(dict(label=lab,pts=pts,meta=meta))
options=sorted((n,j,i)for j,c in enumerate(clips)for n,i in c['pts']);clocks=[x[0]for x in options];timeline=[];errs=[]
patchRanges=json.loads((P/"release-patch-ranges.json").read_text())
for target in range(N):
 k=bisect.bisect_left(clocks,target);opts=options[max(0,k-8):min(len(options),k+9)]
 patch=next((lab for lab,rs in patchRanges.items() if any(round(a*30)<=target<round(b*30) for a,b in rs)),None)
 if patch:
  opts=[x for x in opts if clips[x[1]]['label']==patch]
  if not opts:opts=[x for x in options if clips[x[1]]['label']==patch and abs(x[0]-target)<=4]
 else:opts=[x for x in opts if clips[x[1]]['label'] not in patchRanges]
 assert opts,(target,patch)
 n,j,i=min(opts,key=lambda x:(abs(x[0]-target),x[0]>target,x[1],x[2]));timeline.append((j,i));errs.append(abs(n-target))
print('max alignment',max(errs),'exact',errs.count(0),'of',N,flush=True);assert max(errs)<=3,max(errs)
transitionBeats=[3,6,8,10,12,15,17];transitionFrames={}
for k in transitionBeats:
 b=round(tl['beats'][k]['a']*30);transitionFrames[max(0,b-11)]=(k,'out');transitionFrames[min(N-1,b+12)]=(k,'in')
transitionImgs={}
out='Museum-of-Tomorrow-Episode06-Master.mp4'
cmd=['ffmpeg','-hide_banner','-loglevel','warning','-y','-f','rawvideo','-pixel_format','bgr24','-video_size','720x1280','-framerate','30','-i','pipe:0','-i','final-mix.wav','-vf','subtitles=captions.ass','-map','0:v:0','-map','1:a:0','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-af','loudnorm=I=-14.5:LRA=8:TP=-1.5','-t',str(D),'-movflags','+faststart',out]
writer=sp.Popen(cmd,stdin=sp.PIPE,cwd=P);cap=None;prev=-1;ix=-1;frame=None
for fi,(j,i)in enumerate(timeline):
 if j!=prev:
  if cap:cap.release()
  cap=cv2.VideoCapture(str(P/f"native-{clips[j]['label']}.mp4"));prev=j;ix=-1
 if ix>i:cap.set(cv2.CAP_PROP_POS_FRAMES,i);ix=i-1
 while ix<i:
  ok,img=cap.read();assert ok;ix+=1;frame=cv2.resize(img[12:1276,4:715],(720,1280),interpolation=cv2.INTER_CUBIC)
 if fi in transitionFrames:transitionImgs[transitionFrames[fi]]=Image.fromarray(cv2.cvtColor(frame,cv2.COLOR_BGR2RGB)).resize((180,320))
 writer.stdin.write(frame.tobytes())
 if fi%600==0:print('encoded',fi,'/',N,flush=True)
writer.stdin.close();assert writer.wait()==0;cap.release()
(P/'QA-timing.json').write_text(json.dumps(dict(exported=N,fps=30,maxNativeClockOffsetFrames=max(errs),exactMatches=errs.count(0),meanAbsoluteFrames=sum(errs)/len(errs),nativeSegments=[dict(label=c['label'],manifest=c['meta'],firstClock=c['pts'][0][0],lastClock=c['pts'][-1][0])for c in clips]),indent=2))
b=Image.new('RGB',(3*360,3*346),(22,26,30));d=ImageDraw.Draw(b)
for j,k in enumerate(transitionBeats):
 x=(j%3)*360;y=(j//3)*346
 for q,s in enumerate(['out','in']):b.paste(transitionImgs[(k,s)],(x+q*180,y))
 d.text((x+3,y+320),f'Beat {k} -> {k+1}  (raw no captions)',fill='white')
b.save(P/'QA-destination-transitions.jpg',quality=91)
cap=cv2.VideoCapture(str(P/out))
def sheet(name,ts,tw,th,cols):
 im=Image.new('RGB',(cols*tw,((len(ts)+cols-1)//cols)*(th+16)),(23,27,31));d=ImageDraw.Draw(im)
 for i,sec in enumerate(ts):
  cap.set(cv2.CAP_PROP_POS_FRAMES,min(N-1,round(sec*30)));ok,x=cap.read();assert ok
  f=Image.fromarray(cv2.cvtColor(x,cv2.COLOR_BGR2RGB)).resize((tw,th),Image.Resampling.LANCZOS);c=i%cols*tw;r=i//cols*(th+16);im.paste(f,(c,r));d.text((c+2,r+th+1),f'{sec:.2f}',fill='white')
 im.save(P/name,quality=92)
for group in range((len(tl["shots"])+20)//21):
 ss=tl['shots'][group*21:(group+1)*21];ts=[(q['a']+q['b'])/2 for q in ss];sheet(f'QA-shots-{group+1}.jpg',ts,112,199,7)
for group in range(int(np.ceil(D/.48/29))):
 ts=[min(D-.05,j*.48+.14)for j in range(group*29,min((group+1)*29,math.ceil(D/.48))) ] if False else [min(D-.05,j*.48+.14)for j in range(group*29,min((group+1)*29,int(np.ceil(D/.48))))]
 if ts:sheet(f'QA-motion-{group+1}.jpg',ts,102,181,7)
cap.release()

