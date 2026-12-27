"""Run full capture and assembly with a durable local status receipt."""
import os, subprocess, sys, time
from pathlib import Path
from render_v7 import HERE,atomic_json
status=HERE/"job_status.json"
def record(state,**kw):
    atomic_json(status, {"state":state, "pid":os.getpid(),"updated":time.time(),**kw})
try:
    record("rendering")
    subprocess.run([sys.executable,"-u",str(HERE/"render_v7.py"),"--render"],cwd=HERE,check=True)
    record("assembling")
    subprocess.run([sys.executable,"-u",str(HERE/"assemble_v7.py")],cwd=HERE,check=True)
    record("technical_pass_manual_review_pending")
except BaseException as e:
    record("failed",error=repr(e))
    raise
