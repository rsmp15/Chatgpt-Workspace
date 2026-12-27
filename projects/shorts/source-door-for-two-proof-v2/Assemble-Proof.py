from pathlib import Path
import json,cv2,numpy as np, subprocess as sp,sys
from PIL import Image,ImageOps,ImageDraw
P=Path(__file__).parent
labels=sys.argv[1:]or['a']
clips=[]
for lab in labels:
 cap=cv2.VideoCapture(str(P/f'native-{lab}.mp4'))
 meta=json.loads((P/f'native-{lab}-manifest.json').read_text(encoding='utf-8-sig'))
 width,height=meta['video']['width'],meta['video']['height']
 assert (width,height)==(720,1280),(width,height)
 pts=[]; last=-1; ix=-1; rowid=[]
 while True:
  ret,img=cap.read()
  if not ret:break
  ix+=1
  def color(x):
   b,g,r=img[3:9,x-2:x+3].mean(axis=(0,1)).astype(int); assert b>120 and abs(r-g)>75,(lab,ix, (b,g,r));return int(r>g)
  assert color(9)==1 and color(139)==0
  n=sum(color(19+i*10)<<i for i in range(12))
  rowid.append(n)
  if n<=432:
   if n<last: raise RuntimeError((lab,'reversed',n,last))
   pts.append((n,ix));last=n
 cap.release(); assert len(pts)>10
 print(lab,'native frames',ix+1,'valid',len(pts),'range=',pts[0],pts[-1])
 clips.append({'label':lab,'pts':pts,'tc':rowid,'meta':meta})
# Single pass through native files, exact story clock selection vs blindly stretching a recording.
options=sorted((n,j,i)for j,c in enumerate(clips)for n,i in c['pts'])
timeline=[];errs=[]
for target in range(432):
 n,j,i=min(options,key=lambda x:(abs(x[0]-target),x[0]>target,x[1],x[2]))
 timeline.append((j,i));errs.append(abs(n-target))
## V2 frame 134 has a single-frame door-stile occlusion on reaction cut; use adjacent same-shot native frame 135.
timeline[134]=timeline[135];errs[134]=1
assert max(errs)<=3,max(errs)
print('max alignment offset in frames:',max(errs),'exact samples',errs.count(0), 'of 432',flush=True)
cmd=['ffmpeg','-hide_banner','-loglevel','warning','-y','-f','rawvideo','-pixel_format','bgr24','-video_size','720x1280','-framerate','30','-i','pipe:0','-i','final-mix.wav','-vf','subtitles=captions.ass','-map','0:v:0','-map','1:a:0','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-af','loudnorm=I=-14.5:LRA=8:TP=-1.5','-t','14.4','-movflags','+faststart','Door-for-Two-Proof-V2-Master.mp4']
writer=sp.Popen(cmd,stdin=sp.PIPE,cwd=P)
cap=None;prev=-1;ix=-1;frame=None
for fi,(j,i)in enumerate(timeline):
 if j!=prev:
  if cap:cap.release()
  cap=cv2.VideoCapture(str(P/f"native-{clips[j]['label']}.mp4"));prev=j;ix=-1
 if ix>i:cap.set(cv2.CAP_PROP_POS_FRAMES,i);ix=i-1
 while ix<i:
  ok,img=cap.read();assert ok
  ix+=1
  # Uniform 9:16 production crop, removes the on-set sync slate from the master.
  frame=cv2.resize(img[12:1276,4:715],(720,1280),interpolation=cv2.INTER_CUBIC)
 writer.stdin.write(frame.tobytes())
writer.stdin.close(); assert writer.wait()==0;cap.release()
(P/'QA-timing.json').write_text(json.dumps({'exported':432,'fps':30,'maxNativeClockOffsetFrames':max(errs),'exactMatches':errs.count(0),'meanAbsoluteFrames':sum(errs)/len(errs),'nativeSegments':[{'label':c['label'],'manifest':c['meta'],'firstClock':c['pts'][0][0],'lastClock':c['pts'][-1][0]}for c in clips]},indent=2))
cap=cv2.VideoCapture(str(P/'Door-for-Two-Proof-V2-Master.mp4'))
def sheet(name,ts,tw,th,cols):
 im=Image.new('RGB',(cols*tw,((len(ts)+cols-1)//cols)*(th+19)),(23,27,31));d=ImageDraw.Draw(im)
 for i,sec in enumerate(ts):
  cap.set(cv2.CAP_PROP_POS_FRAMES,round(sec*30));ok,x=cap.read();assert ok
  f=Image.fromarray(cv2.cvtColor(x,cv2.COLOR_BGR2RGB)).resize((tw,th),Image.Resampling.LANCZOS)
  c=i%cols*tw;r=(i//cols)*(th+19);im.paste(f,(c,r));d.text((c+4,r+th+2),f'{sec:.2f}s',fill='white')
 im.save(P/name,quality=92)
sheet('QA-shots.jpg',[.24,1.12,1.80,3.7,4.95,6.8,8.02,8.85,9.85,11.2,12.5,13.7],160,284,4)
sheet('QA-motion.jpg',[i*.60+.15 for i in range(24)],124,220,6)
cap.release()
