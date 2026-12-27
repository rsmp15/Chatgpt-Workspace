import json,re,pathlib
P=pathlib.Path(__file__).parent;T=json.loads((P/'timeline-episode06.json').read_text())
base=json.loads((P/'capture-b.json').read_text())
groups={'h':['04-04-low'],'i':['06-06-front'],'j':['09-04-track','10-02-contact','10-03-low'],'k':['15-05-prop','16-03-widefront','16-04-hands','16-05-prop','16-06-rival']}
ranges={}
for lab,names in groups.items():
 shots=[q for q in T['shots']if q['name']in names];assert len(shots)==len(names)
 a=max(0,min(q['a']for q in shots)-.22);b=min(T['duration'],max(q['b']for q in shots)+.22);ranges[lab]=[[s['a'],s['b']]for s in shots]
 c=json.loads(json.dumps(base))
 for q in c:
  d=q.get('arguments',{});code=d.get('code','')
  if 'StartOffset' in code:
   for label,num in [('StartOffset',a),('EndOffset',b),('PreviewTime',a)]:code=re.sub(label+r'",[^)]+',f'{label}",{num:.6f}',code)
  if 'local samples=' in code:
   code=re.sub(r'deadline=os.clock\(\)\+[^;]+',f'deadline=os.clock()+{b-a+7:.6f}',code);code=re.sub(r'nextSample=[^;]+',f'nextSample={a:.6f}',code);d['timeout']=int(b-a+10);q['timeout']=int(b-a+15)
  if code:d['code']=code
 (P/f'capture-{lab}.json').write_text(json.dumps(c));print(lab,a,b,names)
(P/'release-patch-ranges.json').write_text(json.dumps(ranges,indent=2))
p=P/'Assemble-Episode06.py';s=p.read_text();s=s.replace("list('abcdefg')","list('abcdefghijk')")
old="k=bisect.bisect_left(clocks,target);opts=options[max(0,k-3):min(len(options),k+4)];n,j,i=min(opts,key=lambda x:(abs(x[0]-target),x[0]>target,x[1],x[2]));timeline.append((j,i));errs.append(abs(n-target))"
new="""k=bisect.bisect_left(clocks,target);opts=options[max(0,k-8):min(len(options),k+9)]
 patch=next((lab for lab,rs in patchRanges.items() if any(round(a*30)<=target<round(b*30) for a,b in rs)),None)
 if patch:
  opts=[x for x in opts if clips[x[1]]['label']==patch]
  if not opts:opts=[x for x in options if clips[x[1]]['label']==patch and abs(x[0]-target)<=4]
 else:opts=[x for x in opts if clips[x[1]]['label'] not in patchRanges]
 assert opts,(target,patch)
 n,j,i=min(opts,key=lambda x:(abs(x[0]-target),x[0]>target,x[1],x[2]));timeline.append((j,i));errs.append(abs(n-target))"""
assert old in s;s=s.replace(old,new).replace('for target in range(N):','patchRanges=json.loads((P/"release-patch-ranges.json").read_text())\nfor target in range(N):');p.write_text(s)
for f in ['Audit-Episode06.py','Package-Episode06.py']:
 p=P/f;s=p.read_text();s=s.replace("'abcdefg'","'abcdefghijk'")
 if f=='Package-Episode06.py':s=s.replace("'TEXT-HANDOVER-FILES.txt']","'TEXT-HANDOVER-FILES.txt','Patch-Episode06-ReleaseSightlines.py','Build-Episode06-ReleaseCaptures.py','release-patch-ranges.json']")
 p.write_text(s)

