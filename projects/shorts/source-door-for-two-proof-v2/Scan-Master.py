import cv2,numpy as np,json
c=cv2.VideoCapture('Door-for-Two-Proof-V2-Master.mp4');r=[];p=None;i=0
while True:
 ok,f=c.read()
 if not ok:break
 g=cv2.resize(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),(90,160));r.append({'frame':i,'time':i/30,'mean_luma':float(g.mean()),'diff':float(np.mean(cv2.absdiff(g,p))) if p is not None else 0});p=g;i+=1
cuts=sorted(r,key=lambda x:x['diff'],reverse=True)[:15]
json.dump({'frames':i,'min_mean_luma':min(j['mean_luma'] for j in r),'max_mean_luma':max(j['mean_luma'] for j in r),'strongest_visual_differences':cuts},open('QA-motion-metrics.json','w'),indent=2);print('decoded',i,'luma min',min(j['mean_luma'] for j in r),'strongest visual differences',[(j['frame'],round(j['diff'],1))for j in cuts])
assert i==432

