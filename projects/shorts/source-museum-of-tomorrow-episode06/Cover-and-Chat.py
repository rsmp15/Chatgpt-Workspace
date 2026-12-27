from pathlib import Path
import subprocess as sp,json,cv2
from PIL import Image,ImageDraw,ImageFont
P=Path(__file__).parent;master=P/'Museum-of-Tomorrow-Episode06-Master.mp4';tl=json.loads((P/'timeline-episode06.json').read_text())
sp.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(master),'-vf','scale=540:960','-c:v','libx264','-preset','veryfast','-crf','24','-c:a','aac','-b:a','128k','-movflags','+faststart',str(P/'Museum-of-Tomorrow-Episode06-Chat.mp4')],check=True)
shot=next(s for s in tl['shots']if s['beat']==18 and s['mode']=='widefront');t=(shot['a']+shot['b'])/2;c=cv2.VideoCapture(str(master));c.set(1,round(t*30));ok,x=c.read();assert ok;c.release();im=Image.fromarray(cv2.cvtColor(x,cv2.COLOR_BGR2RGB))
# High-contrast native still with film-title typography; no Roblox logo.
d=ImageDraw.Draw(im,'RGBA');d.rectangle((0,0,720,250),fill=(12,24,43,200));d.rectangle((0,0,12,250),fill=(255,208,80,255))
def font(n):return ImageFont.truetype(r'C:\Windows\Fonts\arialbd.ttf',n)
d.text((40,45),'MUSEUM OF',font=font(70),fill=(255,252,238,255),stroke_width=1,stroke_fill=(15,26,35,255));d.text((40,131),'TOMORROW',font=font(70),fill=(255,211,87,255),stroke_width=1,stroke_fill=(15,26,35,255));d.text((42,222),'Can you change the future?',font=font(26),fill=(230,241,242,255));im.save(P/'Museum-of-Tomorrow-Episode06-Cover.jpg',quality=94)
print('cover from actual movie',round(t,2))

