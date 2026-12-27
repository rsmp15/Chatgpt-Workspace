import pathlib,json,shutil,cv2
from PIL import Image,ImageDraw
P=pathlib.Path(__file__).parent
rows=[json.loads(x)for x in (P/'last-proof-angle.log').read_text(encoding='utf-8-sig').splitlines() if x.lstrip().startswith('{')]
for r in rows:
 if r.get('tool')!='execute_luau':continue
 txt=r['result']['content'][0]['text']
 if 'leadPalm' in txt:m=json.loads(txt);m=sorted(m.values(),key=lambda row:row['t']) if isinstance(m,dict) else m;(P/'contact-metrics.json').write_text(json.dumps(m,indent=2))
obj=next(json.loads(r['result']['content'][0]['text'])for r in rows if r.get('tool')=='video_capture'and r['result']['content'][0]['text'].startswith('{'))
shutil.copy2(obj['artifacts']['video'],P/'contact-review.mp4')
c=cv2.VideoCapture(str(P/'contact-review.mp4'));frames=[]
while True:
 ok,f=c.read()
 if not ok:break
 frames.append(f)
im=Image.new('RGB',(6*150,2*281),(26,30,35));d=ImageDraw.Draw(im)
for i in range(12):
 n=round(i*(len(frames)-1)/11);f=frames[n];x=i%6*150;y=i//6*281;im.paste(Image.fromarray(cv2.cvtColor(f,cv2.COLOR_BGR2RGB)).resize((150,267)),(x,y));d.text((x,y+267),str(n),fill='white')
im.save(P/'contact-review-board.jpg')
print('native review frames',len(frames),'metrics',len(m))
for key,start,end in [('leadPalm',.39,1.62),('leadShoulder',.39,1.62),('rivalGrip',1.02,1.78),('feet',0,3.1)]:
 vals=[v[key]for v in m if start<=v['t']<=end];print(key,len(vals),min(vals),max(vals))

