import json,re,pathlib
P=pathlib.Path(__file__).parent
D=json.loads((P/'voice-recipe-metrics.json').read_text())['duration'];N=round(D*30)
template=json.loads((P.parent/'Kite-The-Door-for-Two-Episode05'/'capture-b.json').read_text(encoding='utf-8-sig'))
labels='abcdef';segments=[(max(0,k*20-.2),min(D,(k+1)*20)) for k in range(6)]
for lab,(a,b) in zip(labels,segments):
 c=json.loads(json.dumps(template))
 for q in c:
  args=q.get('arguments',{});code=args.get('code','')
  if 'Timecode' in code:code=code.replace('2923',str(N))
  if 'StartOffset' in code:
   code=re.sub(r'StartOffset",[^)]+',f'StartOffset",{a}',code)
   code=re.sub(r'EndOffset",[^)]+',f'EndOffset",{b}',code)
   code=re.sub(r'PreviewTime",[^)]+',f'PreviewTime",{a}',code)
  if 'local samples=' in code:
   code=re.sub(r'deadline=os.clock\(\)\+[^;]+',f'deadline=os.clock()+{b-a+7}',code)
   code=re.sub(r'nextSample=[^;]+',f'nextSample={a}',code)
   args['timeout']=int(b-a+10);q['timeout']=int(b-a+15)
  if code:args['code']=code
 (P/f'capture-{lab}.json').write_text(json.dumps(c),encoding='utf-8')
print('native capture',N,segments)
for name in ['Assemble-Episode06.py','Audit-Episode06.py','Cover-and-Chat.py']:
 p=P/name;s=p.read_text(encoding='utf-8-sig')
 if name.startswith('Assemble'):
  s=s.replace("list('abcde')","list('abcdef')").replace('transitionBeats=[4,7,10,13,16,18]','transitionBeats=[3,6,8,10,12,15,17]').replace('(3*360,2*346)','(3*360,3*346)').replace('for group in range(5):','for group in range((len(tl["shots"])+20)//21):').replace('for group in range(7):','for group in range(int(np.ceil(D/.48/29))):')
 if name.startswith('Audit'):s=s.replace("for lab in 'abcde':","for lab in 'abcdef':")
 if name.startswith('Cover'):
  s=s.replace("s['beat']==19 and s['mode']=='cat'","s['beat']==18 and s['mode']=='widefront'").replace("'THE DOOR'","'MUSEUM OF'").replace("'FOR TWO'","'TOMORROW'").replace("'A last-train adventure'","'Can you change the future?'").replace('font(78)','font(70)')
 p.write_text(s,encoding='utf-8')

