"""Evaluate exact 30 FPS frame placements before committing to full capture."""
from render_v8 import *
b=Bridge()
try:
    b.setup()
    unresolved=[];adjustments=0;maxTilt=0;maxGap=0
    for low in range(0,TOTAL,240):
        high=min(TOTAL,low+240)
        code=f"""local errors={{}};local n=0;local tilt=0;local gap=0;for i={low},{high-1} do local l,_,__,d=_G.E08V8.frame(i/{FPS});n+=d.adjusted; if #d.unresolved>0 then table.insert(errors,{{index=i,label=l,unresolved=d.unresolved}}) end; for _,name in ipairs({{"LeadDummy","Friend","CaretakerOrin","TownBaker","Kid1","Kid2"}}) do local r=workspace.GravityUmbrella:FindFirstChild(name); local neck=r:FindFirstChild("Neck",true); local h=neck.Part1; local torso=neck.Part0; tilt=math.max(tilt,math.deg(math.acos(math.clamp(h.CFrame.UpVector:Dot(torso.CFrame.UpVector),-1,1))));gap=math.max(gap,((torso.CFrame*neck.C0).Position-(h.CFrame*neck.C1).Position).Magnitude) end end;return game:GetService("HttpService"):JSONEncode({{adjusted=n,errors=errors,maxTilt=tilt,maxGap=gap}})"""
        a=json.loads(b.luau(code,timeout=180));unresolved.extend(a["errors"] if isinstance(a["errors"],list) else []);adjustments+=a["adjusted"];maxTilt=max(maxTilt,a["maxTilt"]);maxGap=max(maxGap,a["maxGap"])
        print(f"DENSE {high}/{TOTAL} unresolved={len(unresolved)} maxTilt={maxTilt:.3f}",flush=True)
    ok=not unresolved and maxTilt<=8 and maxGap<=0.05
    atomic_json(HERE/"physics_dense.json",{"status":"PASS" if ok else "FAIL","fingerprint":fingerprint(),"frames":TOTAL,"adjustments":adjustments,"unresolvedCount":len(unresolved),"unresolved":unresolved,"maxHeadTilt":maxTilt,"maxJointGap":maxGap})
    if not ok:raise RuntimeError(f"Dense placement check: {len(unresolved)} unresolved frames")
finally:b.close()
