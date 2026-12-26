from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps
import numpy as np, math, json,struct,random,sys,os
ROOT=Path(__file__).parent; P=Path(os.environ.get('FRAME_CHARACTER_OUTPUT',str(ROOT/'models'/'roblox-style'))); D=Path(os.environ.get('FRAME_CHARACTER_TEXTURES',str(ROOT/'roblox-style-textures'))); D.mkdir(parents=True,exist_ok=True)
S=512
colors={'varsity-npc':('#184d38','#173324'),'plaid-npc':('#a6a39a','#927c5a'),'bacon-npc':('#313438','#293b36'),'crown-npc':('#ac1722','#15191c'),'silver-dancer':('#202122','#202122'),'battle-dummy':('#344152','#212e3c'),'street-avatar':('#26282b','#283b42'),'frost-boss':('#355276','#2d4569'),'classic-builder':('#efede7','#1c5caa')}
from PIL import ImageColor
def rgb(c):return ImageColor.getrgb(c)
def font(size,bold=False):
 for name in ['arialbd.ttf' if bold else 'arial.ttf','segoeuib.ttf']:
  f=Path('C:/Windows/Fonts')/name
  if f.exists():return ImageFont.truetype(str(f),size)
 return ImageFont.load_default()
def fabric(col,seed,amount=4,weave=2):
 rng=np.random.default_rng(seed); X,Y=np.meshgrid(np.arange(S),np.arange(S))
 n=rng.normal(0,amount,(S,S))+weave*np.sin(X*2.4)+weave*np.sin(Y*2.1)+2*np.sin(X*.055+Y*.018)+2*np.cos(Y*.036-X*.025)
 c=np.clip(np.array(rgb(col))[None,None,:]+n[:,:,None],0,255).astype('uint8')
 return Image.fromarray(c,'RGB')
def folds(draw,base,seed,n=11,width=4):
 rng=random.Random(seed); base=np.array(rgb(base)); dark=tuple(np.maximum(0,base-26).astype(int)); light=tuple(np.minimum(255,base+18).astype(int)); 
 for k in range(n):
  x=rng.randint(3,450); y=rng.randint(30,485); w=rng.randint(30,115); h=rng.randint(12,55)
  draw.line([(x,y),(x+w*.3,y-h*.4),(x+w*.7,y-h),(x+w,y-h*.75)],fill=dark,width=width)
  draw.line([(x,y+width+1),(x+w*.3,y-h*.4+width),(x+w*.7,y-h+width)],fill=light,width=max(2,width//2))
def polygon(draw,points,fill):draw.polygon(points,fill=fill)
def star(cx,cy,r):
 return [(cx+math.cos(i*math.pi/5-math.pi/2)*(r if i%2==0 else r*.43),cy+math.sin(i*math.pi/5-math.pi/2)*(r if i%2==0 else r*.43)) for i in range(10)]
def center_text(draw,text,y,f,fill,stroke=0,stroke_fill=None):
 bbox=draw.textbbox((0,0),text,font=f,stroke_width=stroke);draw.text(((S-(bbox[2]-bbox[0]))/2-bbox[0],y),text,font=f,fill=fill,stroke_width=stroke,stroke_fill=stroke_fill)
def line(draw,points,fill,w):draw.line(points,fill=fill,width=w,joint='curve')
def jersey():
 im=fabric('#184d38',1,7,3);d=ImageDraw.Draw(im);folds(d,'#184d38',42,6,3);d.arc((115,-120,400,115),0,180,fill='#102e22',width=17)
 for x in [203,302]:d.polygon(star(x,129,31),fill='#e5e6dd')
 f=font(256,True);center_text(d,'8',152,f,'#b9c3bf',13,'#e9e9e0');center_text(d,'8',152,f,'#bbc4c0',7,'#25312d')
 return im
def plaid():
 im=fabric('#989892',2,6,2);d=ImageDraw.Draw(im)
 for x in range(17,S,89):
  d.rectangle((x,0,x+8,S),fill='#727a77');d.rectangle((x+11,0,x+13,S),fill='#6d7976');d.rectangle((x+20,0,x+24,S),fill='#bfb7a8');d.line((x+32,0,x+32,S),fill='#a16a62',width=2)
 for y in range(22,S,88):
  d.rectangle((0,y,S,y+7),fill='#777c77');d.line((0,y+11,S,y+11),fill='#5e6360',width=2);d.line((0,y+28,S,y+28),fill='#98655e',width=2)
 folds(d,'#8e8d85',18,13,5)
 d.rectangle((237,45,277,S),fill='#a09d94',outline='#85877f',width=3)
 polygon(d,[(135,0),(235,32),(256,118),(148,66)],'#8d938e');polygon(d,[(375,0),(277,35),(257,118),(366,66)],'#b4b0a6')
 for y in [126,201,278,357,433]:d.ellipse((248,y,264,y+15),fill='#615d54',outline='#ded7c6',width=2)
 for x in (76,318):
  d.rectangle((x,190,x+103,267),outline='#7e8179',width=5);line(d,[(x,205),(x+50,219),(x+103,205)],'#b8b1a7',3)
 return im
def bacon():
 im=fabric('#303235',3,6,2);d=ImageDraw.Draw(im);d.rectangle((190,0,322,512),fill='#0875a6')
 # Hand-painted blue undershirt graphic, variant of the thumbnail's dark motif.
 for ang in [0,.6,1.1,1.6,2.1,2.7,3.2,3.8,4.3,5.4]:
  x=256+math.cos(ang)*59;y=210+math.sin(ang)*60
  line(d,[(256,210),(x,y),(x+math.cos(ang+.9)*19,y+math.sin(ang+.9)*28)],'#111c23',9)
 d.ellipse((234,177,280,238),fill='#101d24')
 polygon(d,[(0,0),(182,0),(202,70),(184,512),(0,512)],'#323437');polygon(d,[(512,0),(330,0),(310,70),(329,512),(512,512)],'#303235')
 for x in [31,352]:d.rounded_rectangle((x,200,x+123,320),radius=7,outline='#17191b',width=5)
 line(d,[(181,0),(203,70),(185,512)],'#080b0e',5);line(d,[(330,0),(310,70),(329,512)],'#0a0c0f',5)
 d.arc((185,-95,327,65),0,180,fill='#10181d',width=10)
 return im
def knit():
 im=fabric('#b71923',4,7,4);d=ImageDraw.Draw(im)
 for Y in [74,175,355,459]:
  for x in range(-24,550,94):
   line(d,[(x,Y),(x+24,Y-24),(x+48,Y),(x+24,Y+24),(x,Y)],'#cbc8bf',9);line(d,[(x+48,Y),(x+70,Y),(x+70,Y-10)],'#dfd9d2',5)
 for y in [24,117,398,493]:line(d,[(0,y),(S,y)],'#d3ccc2',5)
 return im
def suit():
 im=fabric('#202223',5,4,1);d=ImageDraw.Draw(im)
 polygon(d,[(153,0),(359,0),(310,146),(201,146)],'#bfc0bf');polygon(d,[(205,23),(255,87),(307,21),(286,144),(234,144)],'#202124')
 polygon(d,[(0,25),(155,0),(253,193),(153,140),(117,201),(170,272),(0,245)],'#2a2b2b')
 polygon(d,[(512,25),(357,0),(259,193),(359,140),(395,201),(342,272),(512,245)],'#2a2b2b')
 line(d,[(256,165),(256,440)],'#0b0b0d',5)
 for y in [199,249,304,364]:d.ellipse((247,y,262,y+16),fill='#9f9e9a',outline='#141414',width=2)
 for x in [57,334]:d.rectangle((x,327,x+128,356),outline='#0d0e0e',width=5)
 d.rectangle((0,431,512,472),fill='#121416');d.rounded_rectangle((215,437,298,464),radius=5,outline='#65686a',width=5)
 return im
def fighter():
 im=fabric('#344152',6,3,0);d=ImageDraw.Draw(im)
 polygon(d,[(178,0),(334,0),(313,512),(189,512)],'#aeb0aa')
 for i,(x,y) in enumerate([(200,105),(271,149),(211,253),(289,320),(215,421)]):
  polygon(d,[(x-28,y),(x+10,y-14),(x+34,y+12),(x+4,y+23),(x+26,y+39),(x-38,y+22)],'#78302e')
 polygon(d,[(0,0),(150,0),(249,138),(198,180),(179,512),(0,512)],'#273343');polygon(d,[(512,0),(355,0),(263,138),(314,180),(333,512),(512,512)],'#283645')
 for x,s in [(60,1),(452,-1)]:
  for y in [70,159,278,386]:
   polygon(d,[(x,y),(x+s*65,y-14),(x+s*120,y+29),(x+s*45,y+14),(x+s*29,y+47)],'#18222f')
   line(d,[(x,y+5),(x+s*64,y+45),(x+s*40,y+86)],'#475465',8)
 line(d,[(150,0),(194,41),(237,140),(187,173)],'#151e27',8);line(d,[(355,0),(315,41),(275,140),(326,173)],'#151e27',8)
 d.ellipse((356,166,373,184),fill='#a18e4b',outline='#0b1519',width=3)
 return im
def street():
 im=fabric('#24282b',7,5,2);d=ImageDraw.Draw(im);folds(d,'#24282b',24,8,3)
 d.arc((100,-190,412,143),0,180,fill='#393d40',width=20);d.arc((155,-133,357,105),0,180,fill='#141719',width=12)
 line(d,[(250,70),(255,205),(255,512)],'#16191b',7);line(d,[(263,73),(263,512)],'#45494a',3)
 d.rounded_rectangle((30,240,243,405),radius=24,outline='#111315',width=8);d.rounded_rectangle((275,240,482,405),radius=24,outline='#111315',width=8)
 d.text((285,113),'STREET',font=font(39,True),fill='#d0d2ce')
 return im
def frost():
 im=fabric('#34537a',8,3,1);d=ImageDraw.Draw(im);d.rectangle((0,0,512,31),fill='#3d5c81');d.rectangle((0,453,512,512),fill='#263d59');d.polygon([(255+58*math.cos(i*math.pi/3),180+58*math.sin(i*math.pi/3)) for i in range(6)],fill='#f0ffff');return im
def builder():
 im=fabric('#ebeae3',9,2,1);d=ImageDraw.Draw(im)
 # Independently drawn red slogan and miniature classic blocky mascot from the visual reference.
 f=font(77,True);d.text((35,32),'BLAME',font=f,fill='#c83a36',stroke_width=1,stroke_fill='#b92625');d.text((85,110),'JOHN.',font=f,fill='#c83a36')
 d.rounded_rectangle((304,178,389,264),radius=13,fill='#e7bd33',outline='#b49327',width=4);d.ellipse((327,195,338,211),fill='#212020');d.ellipse((357,195,368,211),fill='#212020');d.arc((326,215,370,249),0,180,fill='#1c2427',width=4)
 polygon(d,[(291,267),(387,264),(416,352),(300,365)],'#a2a09a');polygon(d,[(293,278),(253,301),(230,278),(219,290),(247,335),(303,319)],'#e6b933')
 polygon(d,[(389,271),(429,286),(441,260),(451,282),(441,319),(414,325)],'#e6b933')
 polygon(d,[(305,363),(350,362),(350,431),(306,445)],'#1d5cae');polygon(d,[(350,362),(399,352),(409,429),(369,444)],'#2264ba');d.rounded_rectangle((290,431,352,462),radius=10,fill='#e4b72d');d.rounded_rectangle((365,430,423,459),radius=10,fill='#e4b72d')
 d.ellipse((246,463,453,478),fill='#515254')
 return im
TORSOS={'varsity-npc':jersey,'plaid-npc':plaid,'bacon-npc':bacon,'crown-npc':lambda:sweater_wrap(),'silver-dancer':suit,'battle-dummy':fighter,'street-avatar':street,'frost-boss':frost,'classic-builder':builder}
def arms(id,col):
 if id=='plaid-npc':return plaid()
 if id=='crown-npc':return sweater_wrap()
 im=fabric(col,17,4,2);d=ImageDraw.Draw(im)
 if id=='varsity-npc':
  for y in [405,452]:line(d,[(0,y),(S,y)],'#d7ddd4',15)
 if id=='silver-dancer':
  d.rectangle((0,330,512,403),fill='#55595c');d.rectangle((0,420,512,477),fill='#9fa2a3')
 if id=='street-avatar':
  d.rectangle((0,410,512,512),fill='#7f8383')
 if id=='battle-dummy':
  for x,y in [(100,40),(260,113),(60,315),(233,386)]:polygon(d,[(x,y),(x+142,y-22),(x+216,y+44),(x+100,y+30),(x+45,y+58)],'#17202b')
  folds(d,col,29,6,5)
 if id=='frost-boss':
  for x in range(9,S,26):
   for y in range(190,S,26):d.ellipse((x,y,x+21,y+21),outline='#151f30',width=2)
  d.rectangle((0,420,512,512),fill='#29435f')
 return im
def legs(id,col,side):
 im=fabric(col,28 if side=='L' else 29,11 if id=='bacon-npc' else 7 if id in ('street-avatar','varsity-npc') else 4,3);d=ImageDraw.Draw(im)
 folds(d,col,39 if side=='L' else 41,12,5)
 dark=tuple(np.maximum(0,np.array(rgb(col))-24).astype(int));light=tuple(np.minimum(255,np.array(rgb(col))+21).astype(int))
 line(d,[(21,0),(26,241),(24,512)],dark,5);line(d,[(480,0),(476,512)],light,3)
 if id in ('plaid-npc','street-avatar','battle-dummy','bacon-npc','classic-builder'):
  d.arc((58,-55,280,142),5,145,fill=dark,width=7);d.arc((62,-46,273,136),10,140,fill=light,width=3)
 if id=='street-avatar':
  for y in [96,187,310,426]:
   line(d,[(20,y),(165,y-45),(330,y+28),(490,y-13)],dark,11);line(d,[(30,y+16),(160,y-29),(330,y+42),(470,y+1)],light,4)
 if id=='classic-builder':
  line(d,[(286,12),(272,50),(279,83),(268,112)],'#efece2',8);d.ellipse((260,103,276,122),fill='#eae9e2');d.rectangle((0,457,512,512),fill='#e9e7dc')
 if id=='battle-dummy' and side=='L':polygon(d,[(38,107),(125,84),(190,126),(144,151),(202,205),(78,182),(55,222),(15,168)],'#612b2a')
 if id=='frost-boss':d.rectangle((0,400,512,512),fill='#3b5a81')
 return im

def sculpted_folds(img,col,seed,rows=7):
 d=ImageDraw.Draw(img);rng=random.Random(seed);base=np.array(rgb(col));dark=tuple(np.maximum(0,base-34).astype(int));soft=tuple(np.maximum(0,base-17).astype(int));light=tuple(np.minimum(255,base+19).astype(int))
 for k in range(rows):
  y=int((k+.6)*S/rows)+rng.randint(-13,13);pts=[]
  for x in range(0,S+16,16):pts.append((x,y+int(12*math.sin(x*.018+k*.65)+9*math.sin(x*.045+rng.random()*.3))))
  d.line(pts,fill=soft,width=13);d.line(pts,fill=dark,width=4);d.line([(x,z+8) for x,z in pts],fill=light,width=3)
 return img

def plaid_wrap():
 im=fabric('#979791',73,7,2);d=ImageDraw.Draw(im)
 for x in range(-32,560,90):
  d.rectangle((x,0,x+10,S),fill='#6f7774');d.line((x+13,0,x+13,S),fill='#515856',width=3);d.line((x+22,0,x+22,S),fill='#b8b4aa',width=5);d.line((x+34,0,x+34,S),fill='#936d65',width=3)
 for y in range(-20,560,87):
  d.rectangle((0,y,S,y+8),fill='#777c76');d.line((0,y+11,S,y+11),fill='#5d6460',width=3);d.line((0,y+26,S,y+26),fill='#9c7167',width=3)
 sculpted_folds(im,'#909088',77,3);return im

def sweater_wrap():
 im=fabric('#b91e28',8,8,4);d=ImageDraw.Draw(im)
 for y in (103,305):
  for x in range(-105,570,118):
   d.line([(x,y),(x+30,y-30),(x+60,y),(x+90,y-30),(x+118,y)],fill='#dfd8d0',width=9,joint='curve');d.line([(x,y+19),(x+30,y+49),(x+60,y+19),(x+90,y+49),(x+118,y+19)],fill='#cfc6c1',width=6,joint='curve')
 for y in (44,205,255,435,482):d.line((0,y,S,y),fill='#dad7d0',width=5)
 return im

def fighter_wrap():
 im=fabric('#344152',55,4,1);d=ImageDraw.Draw(im);rng=random.Random(91)
 for k in range(16):
  x=rng.randint(-70,485);y=rng.randint(-40,515);w=rng.randint(70,160);h=rng.randint(20,70)
  polygon(d,[(x,y),(x+w*.38,y-h*.4),(x+w*.95,y+h*.12),(x+w*.55,y+h*.22),(x+w*.32,y+h*.85),(x+w*.2,y+h*.28)],'#1d2a39');line(d,[(x+w*.14,y+3),(x+w*.6,y+h*.12),(x+w*.37,y+h*.60)],'#4c596a',5)
 return im

def garment_wrap(id,role,top,bot):
 if role.startswith('leg'):
  im=legs(id,bot,role[-1]);return sculpted_folds(im,bot,84,5) if id in ('plaid-npc','street-avatar','battle-dummy') else im
 if id=='plaid-npc':return plaid_wrap()
 if id=='crown-npc':return sweater_wrap()
 if id=='battle-dummy':return fighter_wrap()
 if role=='arm':return arms(id,top)
 im=fabric(top,66,7,3)
 if id in ('street-avatar','silver-dancer','varsity-npc','bacon-npc'):sculpted_folds(im,top,93,4)
 return im

only=sys.argv[1] if len(sys.argv)>1 else None
for id,(top,bot) in colors.items():
 if only and id!=only:continue
 for role,img in [('torso',TORSOS[id]()),('arm',arms(id,top)),('legL',legs(id,bot,'L')),('legR',legs(id,bot,'R'))]:
  if id=='plaid-npc' and role.startswith('leg'):sculpted_folds(img,bot,82,5)
  ImageOps.flip(img).save(D/f'{id}-{role}.png')
  ImageOps.flip(garment_wrap(id,role,top,bot)).save(D/f'{id}-{role}-wrap.png')
print('Hand-painted',8 if only else len(colors)*8,'original clothing surface maps')
# Add textures to GLB materials after Three.js serializes meshes. Preserve node and animation data.
def embed(f):
 raw=f.read_bytes();jl,kind=struct.unpack_from('<II',raw,12);assert kind==0x4e4f534a;doc=json.loads(raw[20:20+jl]);bl,bk=struct.unpack_from('<II',raw,20+jl);assert bk==0x004e4942;bin=bytearray(raw[28+jl:28+jl+bl]);count=0;seen={}
 for m in doc.get('materials',[]):
  name=m.get('name','')
  if not name.startswith('paint-'):continue
  texfile=D/(name[6:]+'.png')
  if not texfile.exists():raise FileNotFoundError(texfile)
  if name in seen:ti=seen[name]
  else:
   data=texfile.read_bytes()
   while len(bin)%4:bin.append(0)
   off=len(bin);bin.extend(data)
   bv=len(doc.setdefault('bufferViews',[]));doc['bufferViews'].append({'buffer':0,'byteOffset':off,'byteLength':len(data)})
   ii=len(doc.setdefault('images',[]));doc['images'].append({'bufferView':bv,'mimeType':'image/png','name':name})
   ti=len(doc.setdefault('textures',[]));doc['textures'].append({'source':ii});seen[name]=ti
  m.setdefault('pbrMetallicRoughness',{})['baseColorTexture']={'index':ti};m['pbrMetallicRoughness'].setdefault('baseColorFactor',[1,1,1,1]);count+=1
 if not count:return 0
 while len(bin)%4:bin.append(0)
 doc['buffers'][0]['byteLength']=len(bin);js=json.dumps(doc,separators=(',',':')).encode();js+=b' '*((-len(js))%4)
 f.write_bytes(struct.pack('<III',0x46546c67,2,28+len(js)+len(bin))+struct.pack('<II',len(js),0x4e4f534a)+js+struct.pack('<II',len(bin),0x004e4942)+bin)
 return count
manifest=P/'manifest.json';d=json.loads(manifest.read_text(encoding='utf-8'))
for a in d['assets']:
 if only and a['id']!='rstyle-'+only:continue
 f=P/Path(a['path']).name; count=embed(f);a['bytes']=f.stat().st_size;a['surfaceTextures']=count
 if count:a['desc']='Reference-matched original '+('R15' if 'r15' in a['tags'] else 'R6')+'-style articulated character with hand-painted clothing surfaces, seven motion clips and visual comparison.'
 print(a['name'],count,'textures',a['bytes'],'bytes')
manifest.write_text(json.dumps(d,indent=2),encoding='utf-8')

