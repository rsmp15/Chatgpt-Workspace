import json,re,difflib,pathlib,math
P=pathlib.Path(__file__).parent;v=json.loads((P/'voice-timeline.json').read_text());raw=json.loads((P/'word-alignment.json').read_text())['chunks'];D=v['duration']
def tokens(s):return re.findall(r"[a-z0-9]+(?:'[a-z]+)*",s.lower())
expected=[];owners=[]
for i,l in enumerate(v['lines']):
 for w in tokens(l['text']):expected.append(w);owners.append(i)
actual=[(" ".join(tokens(q['text'])) or q['text'].lower(),q['timestamp'])for q in raw]
a=[i[0] for i in actual]
sm=difflib.SequenceMatcher(None,expected,a,autojunk=False);words=[];coverage={'exact':0,'corrected':0,'grouped':0,'estimated':0}
for tag,x,y,z,w in sm.get_opcodes():
 if tag=='equal':
  for i,j in zip(range(x,y),range(z,w)):
   s,e=actual[j][1];words.append(dict(word=expected[i].upper(),start=float(s),end=float(e),owner=owners[i],quality='actual',indices=[j]));coverage['exact']+=1
 elif tag=='replace':
  n=y-x;m=w-z;s=float(actual[z][1][0])if m else v['lines'][owners[x]]['start'];e=float(actual[w-1][1][1])if m else s+.12*n
  if n==m:
   for i,j in zip(range(x,y),range(z,w)):
    aa,bb=actual[j][1];words.append(dict(word=expected[i].upper(),start=float(aa),end=float(bb),owner=owners[i],quality='corrected actual ASR interval',indices=[j]));coverage['corrected']+=1
  elif n<=3 and len(set(owners[x:y]))==1 and m:
   words.append(dict(word=' '.join(expected[x:y]).upper(),start=s,end=e,owner=owners[x],quality='grouped measured span',indices=list(range(z,w))));coverage['grouped']+=n
  else:
   for j,i in enumerate(range(x,y)):
    aa=s+(e-s)*j/max(1,n);bb=s+(e-s)*(j+1)/max(1,n);words.append(dict(word=expected[i].upper(),start=aa,end=bb,owner=owners[i],quality='estimated inside measured span',indices=list(range(z,w))));coverage['estimated']+=1
 elif tag=='delete':
  aa=float(actual[z-1][1][1])if z else v['lines'][owners[x]]['start'];bb=float(actual[z][1][0])if z<len(actual) else aa+.12*(y-x);bb=max(bb,aa+.06*(y-x))
  for j,i in enumerate(range(x,y)):
   words.append(dict(word=expected[i].upper(),start=aa+(bb-aa)*j/(y-x),end=aa+(bb-aa)*(j+1)/(y-x),owner=owners[i],quality='estimated missing ASR token',indices=[]));coverage['estimated']+=1
 # ASR insertions not part of authored script intentionally excluded.
assert sum(coverage.values())==len(expected),(coverage,len(expected))
for q in words:
 l=v['lines'][q['owner']];q['start']=round(max(l['start']-.055,min(l['end'],q['start'])),3);q['end']=round(min(l['end']+.025,max(q['start']+.045,q['end'])),3)
 # words that are entirely outside isolated measured line get nearest line boundary
 if q['end']<q['start']:q['end']=q['start']+.04
(P/'word-timing-reviewed.json').write_text(json.dumps(dict(coverage=coverage,source='actual processed Whisper word intervals aligned to authored script; neutral corroboration saved separately. Corrections mapped to actual intervals, grouped or estimated marked explicitly.',units=words),indent=2))
# Each story beat has individualized viewpoint order selected for the prop/story action.
# Each entry = camera mode and key-word anchors. Search actual measured word onsets, enforce short minimum.
plans=[[('widefront', 'my trophy'), ('prop', 'smashed'), ('lead', 'competition'), ('rival', 'strange museum'), ('sign', 'tomorrow')], [('establish', 'in our town'), ('sign', 'museum'), ('prop', 'displays'), ('contact', 'change'), ('front', 'happens')], [('prop', 'cracked trophy'), ('rival', 'rival'), ('hands', 'red wheel'), ('low', 'matched'), ('front', 'parade')], [('establish', 'workshop'), ('track', 'ran'), ('prop', 'festival cart'), ('low', 'three wheels'), ('hands', 'fourth')], [('side', 'held'), ('contact', 'steady'), ('hands', 'pushed'), ('prop', 'axle'), ('rival', 'clicked')], [('widefront', 'cart rolled'), ('low', 'downhill'), ('contact', 'grabbed'), ('side', 'handles'), ('track', 'pulled'), ('front', 'schoolyard')], [('establish', 'school dancers'), ('prop', 'ribbons'), ('high', 'tangled'), ('rival', 'couldn'), ('side', 'music')], [('side', 'rival held'), ('contact', 'pole'), ('hands', 'unwrapped'), ('prop', 'ribbon'), ('track', 'lifted'), ('front', 'through')], [('establish', 'golden star'), ('prop', 'fell'), ('low', 'bounced'), ('track', 'greenhouse'), ('hands', 'flowerpot')], [('side', 'lifted'), ('contact', 'together'), ('low', 'bottom'), ('prop', 'forecast'), ('rival', 'rainstorm')], [('establish', 'weather tower'), ('prop', 'indicator'), ('high', 'swing'), ('lead', 'dark clouds'), ('sign', 'festival square')], [('widefront', 'tried'), ('prop', 'flying blue'), ('contact', 'caught'), ('hands', 'corner'), ('high', 'stretched'), ('rival', 'cart')], [('establish', 'square'), ('widefront', 'rain'), ('high', 'flooded'), ('prop', 'trophy'), ('low', 'edge')], [('side', 'reached'), ('contact', 'held'), ('hands', 'arm'), ('prop', 'caught'), ('rival', 'puddle')], [('widefront', 'pushed'), ('side', 'planter'), ('hands', 'drain'), ('high', 'water rushed'), ('prop', 'dried')], [('establish', 'clock'), ('track', 'cart rolled'), ('widefront', 'festival stage'), ('hands', 'golden star'), ('prop', 'socket'), ('rival', 'socket')], [('widefront', 'lights'), ('prop', 'flickered'), ('contact', 'trophy'), ('lead', 'undamaged'), ('rival', 'tomorrow')], [('establish', 'museum'), ('prop', 'vanished'), ('widefront', 'shiny'), ('hands', 'name'), ('rival', 'engraved')], [('front', 'jealous'), ('rival', 'saved'), ('contact', 'turned'), ('prop', 'around'), ('lead', 'my name')], [('side', 'laughed'), ('contact', 'together'), ('prop', 'display'), ('establish', 'cart'), ('cart', 'two drivers')]]
beats=[];shots=[]
for i,line in enumerate(v['lines']):
 ws=[w for w in words if w['owner']==i];start=max(0,line['start']-.06)if i else 0
 end=(v['lines'][i+1]['start']-.06)if i+1<len(v['lines'])else D
 beats.append(dict(a=round(start,3),b=round(end,3),key=line['key'],text=line['text']))
 modes=plans[i];ss=[start];last=start
 for j,(mode,key)in enumerate(modes[1:],1):
  keyparts=key.upper().split();candidates=[q['start']for q in ws if any(p in q['word'].split() or q['word'].startswith(p) for p in keyparts) and q['start']>last+.42 and q['start']<end-.40*(len(modes)-j)]
  fallback=start+(end-start)*j/len(modes)
  target=min(candidates,key=lambda x:abs(x-fallback))if candidates else min(max(fallback,last+.43),end-.43*(len(modes)-j))
  target=max(last+.42,min(target,end-.40*(len(modes)-j)));ss.append(target);last=target
 ss.append(end)
 for j,(mode,key)in enumerate(modes):shots.append(dict(name=f"{i+1:02}-{j+1:02}-{mode}",mode=mode,a=round(ss[j],3),b=round(ss[j+1],3),beat=i+1,anchor=key))
assert 95<=len(shots)<=120,len(shots)
assert all(q['b']>q['a']for q in shots)
(P/'timeline-episode06.json').write_text(json.dumps(dict(duration=D,beats=beats,shots=shots),indent=2))
def luastr(s):return json.dumps(s,ensure_ascii=True)
bt='{'+','.join('{a=%.3f,b=%.3f,key=%s}'%(b['a'],b['b'],luastr(b['key']))for b in beats)+'}'
st='{'+','.join('{a=%.3f,b=%.3f,mode=%s,name=%s}'%(q['a'],q['b'],luastr(q['mode']),luastr(q['name']))for q in shots)+'}'
code=(P/'Episode06-Director.template.luau').read_text(encoding='utf-8-sig').replace('__DURATION__',str(D)).replace('__BEATS__',bt).replace('__SHOTS__',st)
(P/'Episode06-Director.client.luau').write_text(code,encoding='utf-8')
print('coverage',coverage,'beats',len(beats),'shots',len(shots),'duration',D,'minimum shot',min(q['b']-q['a']for q in shots),'mean shot',D/len(shots))

