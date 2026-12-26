import cv2,sys
from PIL import Image
n=sys.argv[1]
c=cv2.VideoCapture('native-'+n+'.mp4')
count=int(c.get(cv2.CAP_PROP_FRAME_COUNT));frames=[];i=0
while True:
 ok,f=c.read()
 if not ok:break
 if i%max(1,count//24)==0 and len(frames)<24:frames.append(Image.fromarray(cv2.cvtColor(f,cv2.COLOR_BGR2RGB)).resize((100,178)))
 i+=1
im=Image.new('RGB',(600,((len(frames)+5)//6)*178))
for i,f in enumerate(frames):im.paste(f,(i%6*100,i//6*178))
im.save('native-'+n+'-review.jpg')
print(count,i,len(frames))
