"""V8 exact-time Studio capture, preview and restartable, content-verified rendering."""
import argparse, base64, hashlib, io, json, math, os, pathlib, queue, re, shutil, subprocess, threading, time
from PIL import Image, ImageDraw, ImageFont
HERE=pathlib.Path(__file__).resolve().parent
TARGET="Kite-Episode08-V8.rbxl"
FPS=30
CONFIG=json.loads((HERE/"shots.json").read_text())
SHOTS=CONFIG["shots"]; D=CONFIG["duration"]; TOTAL=round(D*FPS)
SIZE=(720,1280)
def expected(t):
    return next(s["label"] for s in SHOTS if s["t0"]<=t<s["t1"])
def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()
def fingerprint():
    return hashlib.sha256(json.dumps({n:digest(HERE/n) for n in [TARGET,"frame_v8.luau","shots.json","render_v8.py"]}|{"fps":FPS,"size":SIZE},sort_keys=True).encode()).hexdigest()
def shot_keys():
    # Cache identity excludes the shot table itself but includes every other
    # directive, asset/source place, camera implementation and capture setting.
    src=(HERE/"frame_v8.luau").read_text(encoding="utf-8")
    template=re.sub(r"local SHOTS = \{.*?\n\}", "local SHOTS = {}", src, count=1, flags=re.S)
    base=hashlib.sha256((template+digest(HERE/TARGET)+digest(HERE/"render_v8.py")+str(FPS)+str(SIZE)).encode()).hexdigest()
    return {shot["label"]:hashlib.sha256((base+json.dumps(shot,sort_keys=True)).encode()).hexdigest() for shot in SHOTS}

def atomic_bytes(p,b):
    tmp=p.with_suffix(p.suffix+".tmp"); tmp.write_bytes(b); tmp.replace(p)
def atomic_json(p,x):
    atomic_bytes(p,json.dumps(x,indent=2).encode())
def jpg_valid(path,sha=None):
    try:
        with Image.open(path) as im:
            if im.size!=SIZE or im.format!="JPEG": return False
            im.verify()
        return sha is None or digest(path)==sha
    except (OSError,ValueError): return False
class Bridge:
    def __init__(self):
        base=pathlib.Path(os.environ["LOCALAPPDATA"])/"Roblox"
        bins=sorted(base.glob("Versions/*/StudioMCP.exe"),key=lambda p:p.stat().st_mtime,reverse=True)
        if not bins: raise RuntimeError("StudioMCP.exe not found")
        self.p=subprocess.Popen([str(bins[0])],cwd=base,stdin=subprocess.PIPE,stdout=subprocess.PIPE,
          stderr=subprocess.DEVNULL,text=True,encoding="utf-8",errors="replace",bufsize=1,creationflags=getattr(subprocess,"CREATE_NO_WINDOW",0))
        self.queue=queue.Queue(); self.seq=0; self.sid=None
        def read():
            for line in self.p.stdout:
                try:self.queue.put(json.loads(line))
                except ValueError:pass
            self.queue.put(None)
        threading.Thread(target=read,daemon=True).start()
    def send(self,x):
        self.p.stdin.write(json.dumps(x,separators=(",",":"))+"\n");self.p.stdin.flush()
    def request(self,method,args=None,timeout=60):
        self.seq+=1; cid=self.seq
        self.send({"jsonrpc":"2.0","id":cid,"method":method,"params":args or {}})
        expiry=time.monotonic()+timeout
        while True:
            remaining=expiry-time.monotonic()
            if remaining<=0: raise TimeoutError(method)
            try:r=self.queue.get(timeout=remaining)
            except queue.Empty:raise TimeoutError(method)
            if r is None:raise RuntimeError("Studio bridge closed")
            if r.get("id")==cid:
                if "error" in r: raise RuntimeError(str(r["error"]))
                return r["result"]
    def call(self,name,args=None,timeout=60):
        a=dict(args or {})
        if self.sid and name!="list_roblox_studios":a["studio_id"]=self.sid
        r=self.request("tools/call",{"name":name,"arguments":a},timeout)
        if r.get("isError"):raise RuntimeError(f"{name}: {r}")
        return r
    def luau(self,code,timeout=60):
        r=self.call("execute_luau",{"datamodel_type":"Edit","code":code},timeout)
        return r["content"][0]["text"]
    def setup(self):
        self.request("initialize",{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"E08V8","version":"1.0"}})
        self.send({"jsonrpc":"2.0","method":"notifications/initialized"})
        self.request("tools/list")
        for _ in range(15):
            studios=json.loads(self.call("list_roblox_studios")["content"][0]["text"]).get("studios",[])
            match=[s for s in studios if s.get("file")==TARGET and s.get("mode")=="Edit"]
            if len(match)==1:self.sid=match[0]["id"];break
            time.sleep(1)
        if not self.sid:raise RuntimeError(f"Expected one Edit-mode V8 copy, found {studios}")
        print("TARGET",TARGET,self.sid,flush=True)
        # Keep the same rest state between preview and render in the same window.
        # No save_place call: the source on disk remains pristine.
        loaded=self.luau((HERE/"frame_v8.luau").read_text(encoding="utf-8"),120)
        print("DIRECTOR",loaded,flush=True)
        if "LOADED_V8:60" not in loaded:raise RuntimeError("Director did not load")
        self.luau("settings().Rendering.EditQualityLevel=Enum.QualityLevel.Level15; _G.E08V8.frame(0); return 'WARM'")
        self.capture("warm")
    def capture(self,ident):
        r=self.call("screen_capture",{"datamodel_type":"Edit","capture_id":str(ident)})
        b=base64.b64decode(next(c["data"] for c in r["content"] if c["type"]=="image"),validate=True)
        im=Image.open(io.BytesIO(b)).convert("RGB");w,h=im.size
        cw=round(h*9/16)
        if cw<=w:l=(w-cw)//2;im=im.crop((l,0,l+cw,h))
        else:ch=round(w*16/9);top=(h-ch)//2;im=im.crop((0,top,w,top+ch))
        im=im.resize(SIZE,Image.Resampling.LANCZOS)
        buf=io.BytesIO();im.save(buf,format="JPEG",quality=93,subsampling=0)
        return buf.getvalue()
    def frame(self,t,ident,previous=None):
        want=expected(t)
        raw=self.luau(f"local l,_,__,d=_G.E08V8.frame({t:.7f}); return game:GetService('HttpService'):JSONEncode({{label=l,physics=d}})")
        diag=json.loads(raw);label=diag["label"]
        if want != label.strip():raise RuntimeError(f"Timeline mismatch {t}: expected {want}, got {label}")
        if diag["physics"]["unresolved"] and str(ident).startswith("v8_"):
            raise RuntimeError(f"Unresolved physical placement at {t}: {diag['physics']['unresolved']}")
        # Studio's Edit-mode capture can lag the camera by several repaints
        # after a set change. Time + multiple discarded captures prevent that.
        if previous!=want:
            time.sleep(1.0)
            self.capture(f"settle1_{ident}")
            self.capture(f"settle2_{ident}")
            self.capture(f"settle3_{ident}")
        else:
            time.sleep(0.12)
        return want,self.capture(ident)
    def close(self):
        if self.sid:
            try:self.luau("workspace.CurrentCamera.CameraType=Enum.CameraType.Fixed; settings().Rendering.EditQualityLevel=Enum.QualityLevel.Automatic; return 'RESET'")
            except Exception as e:print("Reset warning",e,flush=True)
        self.p.terminate()
        try:self.p.wait(timeout=5)
        except subprocess.TimeoutExpired:self.p.kill()
def preview(b, selected=None):
    print("Running 420-sample material, neck and collision audit including shot boundaries",flush=True)
    physics=json.loads(b.luau("return _G.E08V8.auditPhysics()",timeout=240))
    physics["fingerprint"]=fingerprint()
    atomic_json(HERE/"physics_audit.json",physics)
    print("PHYSICS",json.dumps({k:v for k,v in physics.items() if k!="unresolved"}),flush=True)
    print("Running 540-sample framing/occlusion audit",flush=True)
    audit=b.luau("return _G.E08V8.auditAll()",timeout=180)
    # MCP returns JSON text; preserve raw evidence even if wrapped.
    atomic_bytes(HERE/"preview_audit.txt",audit.encode())
    d=HERE/"preview";d.mkdir(exist_ok=True)
    tiles=[]
    for i,s in enumerate(SHOTS):
        t=(s["t0"]+s["t1"])/2
        label=s["label"]; path=d/f"{i:02d}_{label}.jpg"
        if not selected or label in selected:
            label,raw=b.frame(t,f"v8preview_{i}")
            atomic_bytes(path,raw)
        elif not path.exists():raise RuntimeError(f"Missing prior preview for {label}")
        pic=Image.open(path).convert("RGB").resize((180,320),Image.Resampling.LANCZOS)
        draw=ImageDraw.Draw(pic)
        draw.rectangle((0,297,180,320),fill=(12,12,15));draw.text((5,301),f"{label} {t:.2f}",fill=(255,255,255))
        tiles.append(pic)
        print("PREVIEW",i+1,len(SHOTS),label,flush=True)
    for page in range(3):
        sheet=Image.new("RGB",(5*180,4*320),(12,12,15))
        for i,im in enumerate(tiles[page*20:(page+1)*20]):sheet.paste(im,((i%5)*180,(i//5)*320))
        sheet.save(HERE/f"preview_sheet_{page+1}.jpg",quality=92)
def render(b):
    fp=fingerprint()
    audit=json.loads((HERE/"physics_audit.json").read_text())
    if audit.get("fingerprint")!=fp or audit["unresolvedCount"] or audit["maxHeadTilt"]>8 or audit["maxJointGap"]>0.05:
        raise RuntimeError("V8 physics audit did not pass. Review unresolved placements before rendering.")
    d=HERE/"renders"/fp[:16];d.mkdir(parents=True,exist_ok=True)
    manifest=d/"manifest.json"
    if manifest.exists():
        data=json.loads(manifest.read_text())
        if data["fingerprint"]!=fp:raise RuntimeError("Cache identity mismatch")
    else:data={"fingerprint":fp,"fps":FPS,"total":TOTAL,"frames":{}}
    keys=shot_keys()
    donors={}
    for old_manifest in (HERE/"renders").glob("*/manifest.json"):
        if old_manifest==manifest:continue
        try:
            old=json.loads(old_manifest.read_text())
            for idx, rec in old["frames"].items():
                if rec.get("shot_key") and rec.get("sha256"):
                    donors[(idx,rec["shot_key"])]=(old_manifest.parent/f"f_{int(idx):05d}.jpg",rec)
        except (OSError,ValueError,KeyError):continue
    previous=None; start=time.monotonic()
    for i in range(TOTAL):
        t=i/FPS; path=d/f"f_{i:05d}.jpg"; r=data["frames"].get(str(i),{})
        if r.get("label")==expected(t) and r.get("sha256") and jpg_valid(path,r["sha256"]):
            previous=None;continue
        donor=donors.get((str(i),keys[expected(t)]))
        if donor and donor[1].get("label")==expected(t) and jpg_valid(donor[0],donor[1]["sha256"]):
            atomic_bytes(path,donor[0].read_bytes())
            data["frames"][str(i)]=donor[1]
            atomic_json(manifest,data);previous=None
            continue
        for attempt in range(4):
            try:
                label,raw=b.frame(t,f"v8_{i}",previous)
                atomic_bytes(path,raw)
                if not jpg_valid(path):raise RuntimeError("Invalid captured JPEG")
                data["frames"][str(i)]={"label":label,"sha256":digest(path),"t":round(t,7),"shot_key":keys[label]}
                atomic_json(manifest,data);previous=label;break
            except Exception:
                previous=None
                if attempt==3:raise
                time.sleep(0.7)
        if i%60==0 or i==TOTAL-1:print(f"RENDER {i+1}/{TOTAL} {label} {(time.monotonic()-start)/60:.1f}m",flush=True)
    atomic_json(HERE/"latest_render.json",{"fingerprint":fp,"directory":str(d),"complete":True,"total":TOTAL})
    print("RENDER COMPLETE",d,flush=True)
if __name__=="__main__":
    ap=argparse.ArgumentParser(); mode=ap.add_mutually_exclusive_group(required=True)
    mode.add_argument("--preview",action="store_true");mode.add_argument("--render",action="store_true")
    ap.add_argument("--shots",nargs="+",help="Retake only selected preview shot labels")
    args=ap.parse_args()
    if args.shots and (not args.preview or set(args.shots)-{s["label"] for s in SHOTS}):ap.error("Invalid preview shot selection")
    b=Bridge()
    try:
        b.setup(); preview(b,args.shots) if args.preview else render(b)
    finally:b.close()
