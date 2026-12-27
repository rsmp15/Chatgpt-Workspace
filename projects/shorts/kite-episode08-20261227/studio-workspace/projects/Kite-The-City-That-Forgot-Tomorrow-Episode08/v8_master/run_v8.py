"""Run cached full V8 capture and low-memory assembly after verified preflight."""
import os, subprocess, sys, time,json
from render_v8 import HERE,atomic_json,fingerprint
status=HERE/"job_status.json"
def record(state,**kw):
    atomic_json(status,{"state":state,"pid":os.getpid(),"updated":time.time(),**kw})
try:
    for name in ("physics_preflight.json","physics_dense.json"):
        a=json.loads((HERE/name).read_text())
        if a.get("fingerprint")!=fingerprint() or a.get("status")!="PASS":
            raise RuntimeError(f"Preflight incomplete: {name}")
    record("rendering")
    subprocess.run([sys.executable,"-u",str(HERE/"render_v8.py"),"--render"],cwd=HERE,check=True)
    record("assembling")
    subprocess.run([sys.executable,"-u",str(HERE/"assemble_v8.py")],cwd=HERE,check=True)
    record("technical_pass_manual_review_pending")
except BaseException as e:
    record("failed",error=repr(e))
    raise
