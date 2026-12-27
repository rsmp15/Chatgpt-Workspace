from pathlib import Path
import json,cv2,numpy as np
P=Path(__file__).parent;tl=json.loads((P/'timeline-episode06.json').read_text());N=round(tl['duration']*30);c=cv2.VideoCapture(str(P/'Museum-of-Tomorrow-Episode06-Master.mp4'));r=[];p=None;i=0
while True:
 ok,f=c.read()
 if not ok:break
 g=cv2.resize(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),(90,160));d=float(np.mean(cv2.absdiff(g,p)))if p is not None else 0;r.append(dict(frame=i,t=i/30,mean=float(g.mean()),diff=d));p=g;i+=1
assert i==N,(i,N)
expect=[round(s['a']*30)for s in tl['shots'][1:]]
matched=[]
for e in expect:
 q=max(r[max(0,e-3):min(N,e+4)],key=lambda x:x['diff']);matched.append(dict(expectedFrame=e,observedFrame=q['frame'],delta=round(q['diff'],2)))
unexpected=[q for q in r if q['diff']>40 and min(abs(q['frame']-e)for e in expect)>3]
report=dict(frames=N,minMeanLuma=min(q['mean']for q in r),maxMeanLuma=max(q['mean']for q in r),expectedCuts=len(expect),strongCuts=sum(q['delta']>=28 for q in matched),weakCuts=sum(q['delta']<28 for q in matched),cutMatches=matched,unexpectedStrongChanges=unexpected)
(P/'QA-cut-audit.json').write_text(json.dumps(report,indent=2));print('frames',N,'min luma',report['minMeanLuma'],'expected',len(expect),'strong',report['strongCuts'],'weak',report['weakCuts'],'unexpected >40',[(q['frame'],round(q['diff'],1))for q in unexpected])
# parse actual native contact and run health metrics, both PowerShell output encodings.
samples=[];segments=[]
for lab in 'abcdefghijk':
 f=P/f'capture-{lab}.log';b=f.read_bytes();txt=b.decode('utf-16') if b[:2]==b'\xff\xfe' else b.decode('utf-8-sig')
 rows=[json.loads(x)for x in txt.splitlines()if x.lstrip().startswith('{')]
 obj=next(json.loads(q['result']['content'][0]['text']) for q in rows if q.get('tool')=='execute_luau'and 'samples' in q['result']['content'][0]['text'])
 raw=obj['samples'];raw=sorted(raw.values(),key=lambda x:x['t'])if isinstance(raw,dict)else raw;samples.extend(raw);segments.append(dict(segment=lab,stats=obj['stats'],n=len(raw)))
by=[]
for i in range(1,21):
 ss=[q for q in samples if q['beat']==i];v=[q for q in ss if q['leadPalm']>=0];firm=[q for q in v if q['leadPalm']<=.08];rv=[q for q in ss if q['rivalGrip']>=0];rvFirm=[q for q in rv if q['rivalGrip']<=.08]
 by.append(dict(beat=i,samples=len(ss),leadTargetSamples=len(v),leadNearContact=len(firm),leadNearContactMaxShoulder=max([q['leadShoulder']for q in firm]or[0]),rivalRightTargetSamples=len(rv),rivalNearContact=len(rvFirm)))
(P/'QA-contact-samples.json').write_text(json.dumps(dict(segments=segments,beats=by,samples=samples),indent=2));print('native',segments);print('contact firm counts',[(q['beat'],q['leadNearContact'],round(q['leadNearContactMaxShoulder'],3),q['rivalNearContact'])for q in by])

