import cv2, numpy as np, math, json, subprocess, wave, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
cv2.setNumThreads(3)
P=Path(r"D:\Downloads\Client-Reel-Edit\S-Tier-V4")
S=Path(r"D:\Downloads")
B=Path(r"D:\Downloads\Client-Reel-Edit\Phonk-V3")
P.mkdir(parents=True,exist_ok=True)
files=["WhatsApp Video 2026-12-25 at 11.02.50 PM.mp4","WhatsApp Video 2026-12-25 at 11.02.51 PM.mp4","WhatsApp Video 2026-12-25 at 11.02.53 PM.mp4","hatsApp Video 2026-12-25 at 11.02.53 PM.mp4","WhatsApp Video 2026-12-25 at 11.02.52 PM.mp4"]
W,H,FPS=720,1280,30
bpm=91; half=30/bpm
# Source, in-point, source window, half-beats, subject anchor, zoom start/end, velocity, incoming transition, purpose.
cuts=[
(5,5.30,2.05,6,.5,.52,1.02,1.15,"fastin","cut","Hero floral arch; immediate hook"),
(2,.25,1.45,4,.48,.13,1.08,1.17,"slowout","zoom","Bouquet detail"),
(3,16.16,1.28,4,.48,.78,1.00,1.12,"slowout","cut","Craftsmanship: petal placement"),
(3,7.25,1.22,4,.5,.78,1.15,1.0,"fastin","cut","Finished flower heart"),
(3,22.30,1.10,3,.5,.80,1.01,1.17,"steady","cut","Petals along staircase"),
(1,5.66,1.02,3,.5,.65,1.13,1.0,"fastin","zoom","Circular floral stage shape match"),
(5,3.10,1.18,4,.55,.55,1.15,1.01,"fastin","whip","Canopy through corridor"),
(2,6.10,.72,2,.38,.16,1.03,1.14,"fastin","cut","Crystal chandelier macro"),
(2,12.10,.76,2,.54,.14,1.12,1.01,"fastin","cut","Suspended floral strings"),
(5,12.10,.65,2,.51,.54,1.03,1.16,"slowout","cut","White floral macro"),
(2,2.57,1.48,4,.50,.13,1.14,1.01,"fastin","zoom","Diagonal grand entry reveal"),
(2,9.25,1.37,4,.5,.14,1.00,1.14,"slowout","cut","Ornament and red fabric"),
(5,15.65,1.16,3,.63,.55,1.16,1.01,"fastin","whip","Geometric drapes"),
(1,.24,1.18,3,.50,.67,1.02,1.13,"fastin","cut","Pastel fabric detail"),
(2,15.10,1.51,4,.49,.13,1.13,1.01,"slowout","light","Evening entrance wide"),
(2,18.64,1.00,3,.42,.13,1.00,1.15,"fastin","cut","Crystal light detail"),
(5,8.00,1.00,3,.50,.53,1.14,1.02,"fastin","cut","Flower ring, alternate angle"),
(2,21.65,1.29,4,.43,.13,1.02,1.14,"slowout","whip","Overhead floral canopy"),
(4,2.10,1.40,4,.51,.52,1.24,1.38,"slowout","zoom","Ceremony statue close detail"),
(2,20.30,1.27,4,.45,.12,1.07,1.17,"fastin","cut","Floral chandelier bridge"),
(4,5.40,2.05,6,.5,.52,1.18,1.00,"steady","light","Final hero pullback and brand"),
]
# Beat grid: nearest video frame, not independent rounded shot lengths.
bounds=[0]
for c in cuts:bounds.append(round((sum(k[3] for k in cuts[:len(bounds)]))*half*FPS))
N=bounds[-1];duration=N/FPS
assert sum(c[3] for c in cuts)==76
def ff(*args): subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y",*map(str,args)],check=True)
def smooth(t):t=np.clip(t,0,1);return t*t*(3-2*t)
def input_frames(src,start,length):
    p=S/files[src-1]; dims={1:(720,1280),2:(478,850),3:(476,848),4:(476,850),5:(478,850)}
    w,h=dims[src]
    cmd=["ffmpeg","-hide_banner","-loglevel","error","-ss",str(start),"-t",str(length),"-i",str(p),"-an","-vf","fps=60","-pix_fmt","bgr24","-f","rawvideo","pipe:1"]
    raw=subprocess.check_output(cmd)
    a=np.frombuffer(raw,dtype=np.uint8).reshape(-1,h,w,3)
    assert len(a)>5,(src,start,length,len(a))
    return a.copy()
def stabilize(a,src):
    if src!=2 or len(a)<20:return a
    # Optical camera motion from central set details; ignore baked text and edges.
    gray=[cv2.cvtColor(f,cv2.COLOR_BGR2GRAY) for f in a]
    h,w=gray[0].shape; mask=np.zeros((h,w),np.uint8);mask[int(h*.2):int(h*.81),int(w*.10):int(w*.9)]=255
    traj=np.zeros((len(a),3),float)
    for i in range(1,len(a)):
        pts=cv2.goodFeaturesToTrack(gray[i-1],120,.025,8,mask=mask)
        if pts is None or len(pts)<8:traj[i]=traj[i-1];continue
        nxt,st,_=cv2.calcOpticalFlowPyrLK(gray[i-1],gray[i],pts,None)
        ok=st.ravel()==1
        if ok.sum()<8:traj[i]=traj[i-1];continue
        m,_=cv2.estimateAffinePartial2D(pts[ok],nxt[ok],method=cv2.RANSAC,ransacReprojThreshold=2.0)
        if m is None:traj[i]=traj[i-1];continue
        delta=np.array([m[0,2],m[1,2],math.atan2(m[1,0],m[0,0])])
        delta=np.clip(delta,[-11,-11,-.035],[11,11,.035])
        traj[i]=traj[i-1]+delta
    sm=np.stack([np.convolve(np.pad(traj[:,i],(5,5),mode="edge"),np.ones(11)/11,mode="valid") for i in range(3)],axis=1)
    corr=sm-traj;corr=np.clip(corr,[-7,-7,-.018],[7,7,.018])
    for i,(dx,dy,rot) in enumerate(corr):
        m=cv2.getRotationMatrix2D((w/2,h/2),rot*180/math.pi,1.015);m[:,2]+=[dx,dy]
        a[i]=cv2.warpAffine(a[i],m,(w,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT_101)
    return a
def framing(im,src):
    if src==4:
        # Original still has a letterboxed 640px region. Full-height 9:16 crop.
        im=im[106:746,58:418]
    h,w=im.shape[:2];ratio=W/H
    tw=min(w,round(h*ratio));th=min(h,round(w/ratio)); x=(w-tw)//2;y=(h-th)//2
    return cv2.resize(im[y:y+th,x:x+tw],(W,H),interpolation=cv2.INTER_CUBIC)
def grade(im,src):
    # Reproducible soft luminance curve, gentle saturation, restrained warm highlights.
    lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB);L=lab[:,:,0].astype(np.float32)/255
    gamma={1:.96,2:.88,3:.97,4:.97,5:.97}[src]
    Y=np.power(L,gamma);Y=Y+.105*(Y-.50)*(1-np.abs(Y-.50)*2)
    Y=np.clip(Y-.035*np.maximum(Y-.72,0),0,1)
    lab[:,:,0]=(Y*255+.5).astype(np.uint8)
    lab[:,:,1]=np.clip(128+(lab[:,:,1].astype(float)-128)*1.035,0,255).astype(np.uint8)
    lab[:,:,2]=np.clip(128+(lab[:,:,2].astype(float)-128)*1.035+1.8*np.maximum(Y-.5,0),0,255).astype(np.uint8)
    im=cv2.cvtColor(lab,cv2.COLOR_LAB2BGR)
    if src in (2,5):
        # Optical glow around tungsten and chandelier highlights, no global fog.
        l=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);mask=np.clip((l.astype(np.float32)-218)/37,0,1)
        light=cv2.GaussianBlur((im.astype(np.float32)*mask[:,:,None]),(0,0),5)
        im=np.clip(im.astype(np.float32)+light*.045,0,255).astype(np.uint8)
    low=cv2.GaussianBlur(im,(0,0),.65)
    return cv2.addWeighted(im,1.12,low,-.12,0)
def transform(im,z=1,ax=.5,ay=.5,dx=0,dy=0,angle=0):
    # Virtual camera transform, anchored subject. Reflect borders only during fleeting whip.
    x=ax*W;y=ay*H
    m=cv2.getRotationMatrix2D((x,y),angle,z);m[:,2]+=[dx,dy]
    return cv2.warpAffine(im,m,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT_101)
def render_shot(i,c):
    src,start,length,beats,ax,ay,z0,z1,vel,trans,label=c;count=bounds[i+1]-bounds[i];a=stabilize(input_frames(src,start,length),src)
    out=[]
    for j in range(count):
        t=j/max(1,count-1)
        u=(.53*t+.47*(1-(1-t)**3)) if vel=="fastin" else (.62*t+.38*t**3 if vel=="slowout" else t)
        ix=u*(len(a)-1);lo=int(ix);hi=min(len(a)-1,lo+1);q=ix-lo
        # High source frame-rate where available; subframe blending only modest, avoids doubled edges.
        im=a[lo] if q<.18 else a[hi] if q>.82 else cv2.addWeighted(a[lo],1-q,a[hi],q,0)
        im=grade(framing(im,src),src)
        z=z0+(z1-z0)*smooth(t)
        # Purposeful gentle impact on only a few cut-downbeats.
        if i in (5,10,18): z+=.055*math.sin(math.pi*min(1,j/10))*math.exp(-j/18)
        im=transform(im,z,ax,ay)
        out.append(im)
    return out
def radial(im,strength,ax=.5,ay=.5):
    if strength<.003:return im
    a=np.zeros_like(im,dtype=np.float32)
    for f,w in [(0,.41),(.35,.28),(.70,.20),(1,.11)]:
        a+=transform(im,1+strength*f,ax,ay).astype(np.float32)*w
    return np.clip(a,0,255).astype(np.uint8)
def motionblur(im,strength,vertical=False):
    k=max(1,round(strength*21)); k=k if k%2 else k+1
    return cv2.blur(im,(1,k) if vertical else (k,1)) if k>1 else im
xx=np.linspace(0,1,W)[None,:]
yy=np.linspace(0,1,H)[:,None]
def blend_boundary(left,right,kind,idx):
    if kind=="cut":return
    # Six frames total, fraction aligned to the planned cut; clean wide shots before and after.
    n=min(3,len(left)//4,len(right)//4)
    a0=left[-n-1].copy();b0=right[n].copy()
    for j in range(2*n):
        t=(j+1)/(2*n+1);e=smooth(t);peak=math.sin(math.pi*t)
        a=left[-n+j] if j<n else a0;b=right[j-n] if j>=n else b0
        if kind=="zoom":
            a=radial(transform(a,1+.20*e),.075*peak)
            b=radial(transform(b,1+.21*(1-e)),.075*peak)
        elif kind=="whip":
            direction=-1 if idx%2 else 1
            a=motionblur(transform(a,1+.09*peak,dx=direction*-W*.19*e,dy=-H*.022*e,angle=direction*2*e),peak)
            b=motionblur(transform(b,1+.09*peak,dx=direction*W*.19*(1-e),dy=H*.022*(1-e),angle=direction*-2*(1-e)),peak)
        im=cv2.addWeighted(a,1-e,b,e,0)
        if kind=="light":
            stripe=np.exp(-((xx-(.8-1.6*t))/(.21))**2 - ((yy-.43)/1.0)**2)
            opacity=(.22*peak*stripe)[:,:,None];color=np.array([130,207,255],np.float32)[None,None,:]
            im=np.clip(im.astype(np.float32)*(1-opacity)+color*opacity,0,255).astype(np.uint8)
        if j<n:left[-n+j]=im
        else:right[j-n]=im
def brand(im,t):
    # Subtle editorial wordmark, based only on the name visible in supplied clips.
    o=Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGR2RGB)).convert("RGBA")
    lay=Image.new("RGBA",(W,H));d=ImageDraw.Draw(lay);fade=smooth((t-.12)/.42)
    for y in range(1010,H):
        alpha=round(fade*min(116,(y-1010)*.43));d.line((0,y,W,y),fill=(4,8,12,alpha))
    title=ImageFont.truetype(r"C:\Windows\Fonts\georgia.ttf",38)
    sub=ImageFont.truetype(r"C:\Windows\Fonts\segoeui.ttf",17)
    def centered(text,y,font,col):
        box=d.textbbox((0,0),text,font=font);x=(W-(box[2]-box[0]))/2
        d.text((x,y),text,font=font,fill=(*col,round(fade*255)))
    d.line((W/2-68,1090,W/2+68,1090),fill=(230,191,126,round(200*fade)),width=2)
    centered("GURU MANDAP",1101,title,(255,249,235));centered("E R A N D O L I",1152,sub,(236,211,170))
    return cv2.cvtColor(np.array(Image.alpha_composite(o,lay).convert("RGB")),cv2.COLOR_RGB2BGR)
def soundfx():
    sr=48000;n=round(duration*sr);a=np.zeros((n,2),np.float32);rng=np.random.default_rng(173)
    def add(x,t,amp,pan=0):
        i=max(0,round(t*sr));j=min(n,i+len(x));x=x[:j-i]*amp
        if j>i:a[i:j,0]+=x*math.sqrt((1-pan)/2);a[i:j,1]+=x*math.sqrt((1+pan)/2)
    for i,c in enumerate(cuts):
        if i==0 or c[9]=="cut":continue
        t=bounds[i]/FPS;s=np.arange(int(.24*sr))/sr;noise=rng.normal(size=len(s));noise=np.r_[noise[0],np.diff(noise)]
        env=np.sin(np.pi*s/.24)**2;add(noise*env,t-.115,.024 if c[9]!="whip" else .032,(-.28 if i%2 else .28))
        s=np.arange(int(.30*sr))/sr;hit=np.sin(2*np.pi*(43*s+35*.03*(1-np.exp(-s/.03))))*np.exp(-s*14)
        add(hit,t,.062)
    with wave.open(str(P/"original-transition-sfx.wav"),"wb") as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(sr);f.writeframes((np.clip(a,-.9,.9)*32767).astype("<i2").tobytes())
def run():
    manifest=[]
    for i,c in enumerate(cuts):
        manifest.append({"shot":i+1,"source":files[c[0]-1],"source_in":c[1],"source_window":c[2],"beat_half_index":sum(x[3] for x in cuts[:i]),"start_frame":bounds[i],"end_frame":bounds[i+1],"transition_in":c[9],"motion":c[8],"purpose":c[10],"zoom":[c[6],c[7]]})
    (P/"timeline-v4.json").write_text(json.dumps({"fps":FPS,"bpm":bpm,"grid":"91 BPM with half-beat subdivisions","video_frames":N,"duration":duration,"reference_track":"FUNK MANDALA (SUPER SLOWED) - Dj Samir, Zericxxn & Nulteex; tempo metadata only; not embedded","shots":manifest},indent=2),encoding="utf8")
    # Write original frames to one encoder; output master and social deliverables are derived from it.
    out=P/"Guru-Mandap-S-Tier-Visual-Master.mp4"
    cmd=["ffmpeg","-hide_banner","-loglevel","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{W}x{H}","-r",str(FPS),"-i","pipe:0","-vf","scale=1080:1920:flags=lanczos,format=yuv420p","-c:v","libx264","-preset","veryfast","-crf","18","-movflags","+faststart","-an",str(out)]
    proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    prev=None
    for i,c in enumerate(cuts):
        frames=render_shot(i,c)
        if prev is not None:
            blend_boundary(prev,frames,c[9],i)
            for f in prev:proc.stdin.write(f.tobytes())
        if i==len(cuts)-1:
            frames=[brand(x,j/FPS) for j,x in enumerate(frames)]
        prev=frames
        print(f"{i+1}/{len(cuts)}: {c[10]} ({len(frames)} frames)",flush=True)
    for f in prev:proc.stdin.write(f.tobytes())
    proc.stdin.close();assert proc.wait()==0
    soundfx()
    # Existing original V3 soundtrack, retimed to match the 91bpm double-time edit grid. Not the listed commercial song.
    ff("-i",B/"original-phonk-150bpm.wav","-i",P/"original-transition-sfx.wav","-filter_complex",f"[0:a]atempo={182/150:.10f},apad,atrim=duration={duration:.6f},volume=0.91[m];[m][1:a]amix=inputs=2:duration=first:normalize=0,alimiter=limit=.84[a]","-map","[a]","-ar",48000,"-c:a","aac","-b:a","192k",P/"original-guide.m4a")
    # 1080p upload-sized versions. Actual commercial track is intentionally only applied via authorized Instagram library.
    ff("-i",out,"-i",P/"original-guide.m4a","-map","0:v","-map","1:a","-c:v","libx264","-preset","fast","-b:v","4400k","-maxrate","4800k","-bufsize","9600k","-c:a","copy","-shortest","-movflags","+faststart",P/"Guru-Mandap-S-Tier-Guide.mp4")
    ff("-i",P/"Guru-Mandap-S-Tier-Guide.mp4","-i",P/"original-transition-sfx.wav","-map","0:v","-map","1:a","-c:v","copy","-c:a","aac","-b:a","128k","-shortest","-movflags","+faststart",P/"Guru-Mandap-S-Tier-Instagram-Ready.mp4")
    print("COMPLETE",N,duration,flush=True)
if __name__=="__main__":run()
