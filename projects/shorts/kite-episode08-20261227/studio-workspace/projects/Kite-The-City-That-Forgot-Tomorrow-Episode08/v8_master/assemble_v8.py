"""Strict V8 assembly. Fail closed; never replace V6 or publish a failed render."""
from pathlib import Path
import json, re, subprocess, hashlib
from PIL import Image
import numpy as np
from render_v8 import HERE,FPS,TOTAL,D,SIZE,SHOTS,digest,fingerprint,expected,jpg_valid,atomic_json
PROJ=HERE.parent
def run(args):
    # Bound every FFmpeg process's decoder and filter parallelism. On the
    # 16-GB production PC Studio may still be open while encoding.
    if args[0]=="ffmpeg":
        args=[args[0],"-threads","1","-filter_threads","1","-filter_complex_threads","1",*args[1:]]
    print("START",args[0],str(args[-1]),flush=True)
    p=subprocess.run(args,capture_output=True,text=True,encoding="utf-8",errors="replace")
    if p.returncode: raise RuntimeError(f"{args[0]} failed: {p.stderr[-3000:]}")
    return p
receipt=HERE/"qa_v8.json"
def fail(reason,**details):
    atomic_json(receipt,{"status":"FAIL","reason":reason,**details})
    raise RuntimeError(reason)
latest=json.loads((HERE/"latest_render.json").read_text())
fp=fingerprint()
if not latest.get("complete") or latest.get("fingerprint")!=fp:fail("Incomplete or stale render")
frames=(HERE/"renders"/fp[:16]).resolve()
m=json.loads((frames/"manifest.json").read_text())
if m["fingerprint"]!=fp or len(m["frames"])!=TOTAL:fail("Invalid manifest")
want={f"f_{i:05d}.jpg" for i in range(TOTAL)}
actual={p.name for p in frames.glob("f_*.jpg")}
if want!=actual:fail("Wrong frame inventory",missing=sorted(want-actual),extra=sorted(actual-want))
dark=[];flat=[];white=[];duplicate=[];prev=None;prev_label=None;streak=0;long_streaks=[]
for i in range(TOTAL):
    path=frames/f"f_{i:05d}.jpg"; rec=m["frames"].get(str(i),{})
    if rec.get("label")!=expected(i/FPS) or rec.get("sha256")!=digest(path) or not jpg_valid(path):
        fail("Bad frame or wrong shot",frame=i)
    with Image.open(path) as im: a=np.asarray(im.convert("L").resize((64,114)),dtype=np.float32)
    if float(a.mean())<18:dark.append(i)
    if float(a.std())<8:flat.append(i)
    if float((a>248).mean())>0.95:white.append(i)
    sha=rec["sha256"]
    if sha==prev:
        duplicate.append(i);streak+=1
        if rec["label"]!=prev_label:fail("Identical capture at a shot cut",frame=i)
        if streak>=15:long_streaks.append(i)
    else:streak=0
    prev=sha;prev_label=rec["label"]
if dark or flat or white or long_streaks:fail("Frame QA gate failed",dark=dark,flat=flat,white=white,longDuplicateStreaks=long_streaks)
# Existing user supplied soundtrack/narration and captions; no new music is created.
wav=PROJ/"v5_optimized"/"final-mix-v5.wav"
media_inputs={"mix":digest(wav),"captions":digest(PROJ/"captions.ass")}
ass=(PROJ/"captions.ass").as_posix().replace(":",r"\:")
tmp=HERE/"Episode08-V8-MASTER.pending.mp4"; master=HERE/"Episode08-V8-MASTER.mp4"
run(["ffmpeg","-y","-framerate",str(FPS),"-i",str(frames/"f_%05d.jpg"),"-i",str(wav),
     "-vf",f"ass='{ass}'","-map","0:v","-map","1:a","-frames:v",str(TOTAL),"-af","apad",
     "-t",f"{TOTAL/FPS:.9f}","-c:v","libx264","-threads","2","-preset","veryfast","-x264-params","rc-lookahead=8:ref=2:bframes=2","-crf","17","-pix_fmt","yuv420p",
     "-ar","48000","-c:a","aac","-b:a","192k","-movflags","+faststart",str(tmp)])
probe=json.loads(run(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(tmp)]).stdout)
video=next(s for s in probe["streams"] if s["codec_type"]=="video")
audio=next(s for s in probe["streams"] if s["codec_type"]=="audio")
if (video["width"],video["height"])!=SIZE or video["avg_frame_rate"]!=f"{FPS}/1" or int(video["nb_frames"])!=TOTAL or abs(float(video["duration"])-D)>1/FPS:
    fail("Output frame timing mismatch",video=video)
if abs(float(audio["duration"])-float(video["duration"]))>0.05:fail("Audio/video duration mismatch")
bd=run(["ffmpeg","-hide_banner","-i",str(tmp),"-vf","blackdetect=d=0.033:pix_th=0.10","-an","-f","null","-"])
blacks=[line for line in bd.stderr.splitlines() if "black_start" in line]
if blacks:fail("Black output interval",intervals=blacks)
eb=run(["ffmpeg","-hide_banner","-i",str(tmp),"-af","ebur128=peak=true","-vn","-f","null","-"])
lufs=re.findall(r"^\s*I:\s*(-?[\d.]+) LUFS",eb.stderr,re.M)
peaks=re.findall(r"^\s*Peak:\s*(-?[\d.]+) dBFS",eb.stderr,re.M)
if not lufs or not peaks:fail("Loudness measurement missing")
loud=float(lufs[-1]);peak=float(peaks[-1])
if not -18<=loud<=-12 or peak>-1.0:fail("Loudness outside guardrails",lufs=loud,peak=peak)
if media_inputs!={"mix":digest(wav),"captions":digest(PROJ/"captions.ass")}:fail("Media inputs changed during render")
tmp.replace(master)
compact=HERE/"Episode08-V8-COMPACT.mp4"
run(["ffmpeg","-y","-i",str(master),"-c:v","libx264","-threads","2","-preset","veryfast","-x264-params","rc-lookahead=8:ref=2:bframes=2","-crf","24","-pix_fmt","yuv420p","-c:a","aac","-b:a","128k","-movflags","+faststart",str(compact)])
run(["ffmpeg","-y","-ss","0.4","-i",str(master),"-frames:v","1","-q:v","2",str(HERE/"Episode08-V8-Cover.jpg")])
run(["ffmpeg","-y","-i",str(master),"-vf","fps=20/111.067,scale=270:480,tile=5x4","-frames:v","1","-q:v","2",str(HERE/"Episode08-V8-QA.jpg")])
atomic_json(receipt,{"status":"PASS_TECHNICAL","fp":fp,"duration":float(video["duration"]),"fps":FPS,"sourceFramesVerified":TOTAL,
  "badDarkFrames":0,"badFlatFrames":0,"whiteoutFrames":0,"blackIntervals":0,"duplicateSourceFrames":len(duplicate),"lufs":loud,"peakDbfs":peak,"masterSha256":digest(master),"mediaInputs":media_inputs,"manualReviewRequired":True})
print("PASS_TECHNICAL",master,flush=True)
