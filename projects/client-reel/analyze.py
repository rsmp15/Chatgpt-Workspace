import subprocess,numpy as np
from scipy.signal import stft,find_peaks
f=r'D:\Downloads\download.mp4'
sr=22050
a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-vn','-ac','1','-ar',str(sr),'-f','f32le','-']),np.float32)
print('audio',len(a)/sr, 'peak',np.max(np.abs(a)), 'rms',np.sqrt(np.mean(a*a)))
freq,t,z=stft(a,sr,nperseg=1024,noverlap=896)
mag=np.abs(z)
for lo,hi in [(25,130),(130,450),(450,2500),(2500,8500),(25,8500)]:
 q=np.log1p(600*mag[(freq>=lo)&(freq<hi)])
 flux=np.maximum(np.diff(q,axis=1,prepend=q[:,0:1]),0).mean(axis=0)
 rms=(mag[(freq>=lo)&(freq<hi)]**2).mean(axis=0)**.5
 pp,_=find_peaks(flux,distance=int(.16/(t[1]-t[0])),prominence=np.percentile(flux,80)*.67)
 print(lo,hi,'peaks:', [(round(t[i],3),round(flux[i]/max(flux),2)) for i in pp])
 print('energy per half sec',np.round([np.sqrt(np.mean(rms[(t>=s)&(t<s+.5)]**2)) for s in np.arange(0,t[-1],.5)],3))
