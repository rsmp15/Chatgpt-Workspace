import importlib.util, pathlib, json, subprocess, numpy as np, cv2
from PIL import Image, ImageDraw
P=pathlib.Path(r'D:\Downloads\Client-Reel-Edit\Song-Sync-V5')
source=pathlib.Path(r'D:\Downloads\download.mp4')
spec=importlib.util.spec_from_file_location('cinema',P.parent/'S-Tier-V4'/'cinematic-v4.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
# Main techniques preserved from V4, timing aligned to actual strong transient peaks.
times=[0,1.161,2.316,3.471,4.627,5.788,6.954,8.684,9.265,10.130,10.687,11.558,12.423,14.30]
# wide hook, floral detail, craft, symmetry, full entrance on bass return,
# chandelier, canopy, rapid big drop montage, stage and brand.
ids=[0,1,2,3,10,7,6,14,15,9,17,18,20]
trans=['cut','zoom','cut','cut','zoom','cut','whip','zoom','cut','whip','cut','zoom','light']
m.P=P;m.bounds=[round(x*30) for x in times];m.N=m.bounds[-1];m.duration=m.N/30
old=m.cuts
m.cuts=[]
for i,k in enumerate(ids):
 c=list(old[k]); dur=(m.bounds[i+1]-m.bounds[i])/30
 c[2]=min(c[2],max(.52,dur*1.12));c[9]=trans[i];m.cuts.append(tuple(c))
manifest={'source_audio':str(source),'fps':30,'frames':m.N,'duration':m.duration,'method':'manual editorial cut points based on detected spectral-flux transients and low-frequency return','shots':[{'source':m.files[c[0]-1],'purpose':c[10],'start_seconds':m.bounds[i]/30,'target_audio_onset_seconds':times[i],'error_ms':round(1000*(m.bounds[i]/30-times[i]),2),'end_seconds':m.bounds[i+1]/30,'transition':c[9]} for i,c in enumerate(m.cuts)]}
(P/'timeline-v5.json').write_text(json.dumps(manifest,indent=2),encoding='utf8')
out=P/'Guru-Mandap-V5-Visual.mp4'
cmd=['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{m.W}x{m.H}','-r','30','-i','pipe:0','-vf','scale=1080:1920:flags=lanczos,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','18','-movflags','+faststart','-an',str(out)]
proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
prev=None
for i,c in enumerate(m.cuts):
 frames=m.render_shot(i,c)
 if prev is not None:
  m.blend_boundary(prev,frames,c[9],i)
  for f in prev:proc.stdin.write(f.tobytes())
 if i==len(m.cuts)-1: frames=[m.brand(x,j/30) for j,x in enumerate(frames)]
 prev=frames
 print(f'{i+1}/{len(m.cuts)}: {c[10]} {len(frames)} frames',flush=True)
for f in prev:proc.stdin.write(f.tobytes())
proc.stdin.close();assert proc.wait()==0
m.soundfx()
# Preserve source song as supplied, only gain reduction for hot input, very brief end fade.
final=P/'Guru-Mandap-V5-Song-Synced.mp4'
m.ff('-i',out,'-i',source,'-i',P/'original-transition-sfx.wav','-filter_complex',f'[1:a]aresample=48000,volume=0.38,afade=t=out:st={m.duration-.12:.4f}:d=0.12[m];[2:a]volume=0.24[fx];[m][fx]amix=inputs=2:duration=first:normalize=0,alimiter=limit=.86:latency=1,atrim=duration={m.duration:.6f}[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t',str(m.duration),'-movflags','+faststart',final)
# QA: decode all frames and inspect beginning/middle/end of each shot, including transitions.
cap=cv2.VideoCapture(str(final)); frames=[]; bad=[]; sample=set()
for st,en in zip(m.bounds[:-1],m.bounds[1:]):sample.update([st,min(st+4,en-1),(st+en)//2,max(st,en-4),en-1])
n=0
while True:
 ok,f=cap.read()
 if not ok:break
 if f.mean()<5:bad.append(n)
 if n in sample:frames.append((n,cv2.resize(f,(108,192))))
 n+=1
cap.release();assert n==m.N,(n,m.N);assert not bad,bad
cols=9; rows=(len(frames)+cols-1)//cols
sheet=Image.new('RGB',(cols*114,rows*216),(20,20,20));d=ImageDraw.Draw(sheet)
for j,(i,f) in enumerate(frames):
 x=(j%cols)*114;y=(j//cols)*216;sheet.paste(Image.fromarray(cv2.cvtColor(f,cv2.COLOR_BGR2RGB)),(x,y));d.text((x+3,y+195),f'{i/30:.2f}s',fill='white')
sheet.save(P/'review-v5.jpg',quality=92)
print('COMPLETE',n,final.stat().st_size,flush=True)
