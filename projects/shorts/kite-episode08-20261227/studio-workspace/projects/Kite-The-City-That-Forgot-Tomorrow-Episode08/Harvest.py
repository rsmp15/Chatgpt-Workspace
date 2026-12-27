import sys, pathlib as P,json,shutil
root=P.Path(__file__).parent
def read_any(p):
 b=p.read_bytes()
 return b.decode('utf-16') if b.startswith((b'\xff\xfe',b'\xfe\xff')) else b.decode('utf-8-sig')
for label in sys.argv[1:]:
 rows=[json.loads(x) for x in read_any(root/('capture-'+label+'.log')).splitlines() if x.lstrip().startswith('{')]
 obj=next(json.loads(r['result']['content'][0]['text']) for r in rows if r.get('tool')=='video_capture' and r['result']['content'][0]['text'].startswith('{'))
 for k in ('video','manifest','frame_times'):
  f=P.Path(obj['artifacts'][k]); dest=root/('native-'+label+({'video':'.mp4','manifest':'-manifest.json','frame_times':'-pts.json'}[k]));shutil.copy2(f,dest)
 print(label, dest)

