"""V8 replay/seek and collision preflight. Studio must be on the V8 copy."""
import json
from render_v8 import *
from PIL import ImageDraw
cases=[(13.73,"baker_neck"),(35.34,"bridge_crossing"),(45.67,"door_neck"),(61.46,"stair"),(82.71,"belfry_cast")]
b=Bridge()
def snapshot(t):
    code=f"""local l,p,q,d=_G.E08V8.frame({t:.7f}); local a={{}}; for _, name in ipairs({{"LeadDummy","Friend","CaretakerOrin","TownBaker","Kid1","Kid2"}}) do local r=workspace.GravityUmbrella:FindFirstChild(name); local h=r:FindFirstChild("Head"); local n=r:FindFirstChild("Neck",true); a[name]={{root={{r:GetPivot():GetComponents()}},head={{h.CFrame:GetComponents()}},neck={{n.C0:GetComponents()}}}} end; return game:GetService("HttpService"):JSONEncode({{label=l,physics=d,cast=a}})"""
    return json.loads(b.luau(code))
def frame_capture(t,ident):
    state=snapshot(t)
    time.sleep(1)
    for i in range(3):b.capture(f"preflight_settle_{ident}_{i}")
    raw=b.capture(f"preflight_{ident}")
    return state,raw
try:
    b.setup()
    sheet=Image.new("RGB",(360*2,510*len(cases)),(15,15,18))
    receipts=[]
    for idx,(t,name) in enumerate(cases):
        snapshot(t-1/30)
        linear,a=frame_capture(t,name+"_linear")
        snapshot(103.8)
        seek,c=frame_capture(t,name+"_seek")
        delta=max(abs(x-y) for rig in linear["cast"] for field in linear["cast"][rig] for x,y in zip(linear["cast"][rig][field],seek["cast"][rig][field]))
        assert linear["label"]==seek["label"] and not linear["physics"]["unresolved"] and not seek["physics"]["unresolved"],(name,linear["physics"],seek["physics"])
        assert delta<0.02,(name,delta)
        receipts.append({"case":name,"t":t,"label":linear["label"],"maxTransformDelta":delta,"physics":seek["physics"]})
        for side,raw in enumerate([a,c]):
            img=Image.open(io.BytesIO(raw)).resize((360,480),Image.Resampling.LANCZOS)
            sheet.paste(img,(side*360,idx*510))
            ImageDraw.Draw(sheet).text((side*360+6,idx*510+485),f"{name} {t:.2f}s {'linear' if side==0 else 'seek'}",fill="white")
        print("PASS",name,"transform delta",delta,flush=True)
    sheet.save(HERE/"V8-Physics-Preflight.jpg",quality=92)
    atomic_json(HERE/"physics_preflight.json",{"status":"PASS","fingerprint":fingerprint(),"cases":receipts})
finally:b.close()
