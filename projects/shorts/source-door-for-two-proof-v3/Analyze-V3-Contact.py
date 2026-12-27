import pathlib,json
P=pathlib.Path(__file__).parent
rows=[json.loads(x) for x in (P/'capture-a.log').read_text(encoding='utf-8-sig').splitlines() if x.lstrip().startswith('{')]
obj=next(json.loads(r['result']['content'][0]['text']) for r in rows if r.get('tool')=='execute_luau' and '"samples"' in r['result']['content'][0]['text'])
m=obj['samples'];m=sorted(m.values(),key=lambda x:x['t']) if isinstance(m,dict)else m
(P/'contact-v3-samples.json').write_text(json.dumps({"stats":obj['stats'],"samples":m},indent=2))
for key,a,b in [('leadPalm',.30,1.27),('leadShoulder',.30,1.27),('rivalGrip',.74,1.55),('leadPalm',5.93,7.12),('rivalPad',6.24,7.12),('feet',0,2.3)]:
 vals=[s[key] for s in m if a<=s['t']<=b];print(key,a,b,len(vals),min(vals),max(vals))

