from pathlib import Path
p=Path("Episode05-Director.template.luau");s=p.read_text(encoding="utf-8-sig")
s=s.replace('local terminalTrain=E.Train;local train0=terminalTrain:GetPivot()','''local terminalTrain=E.Train;local train0=terminalTrain:GetPivot()
local portal=terminalTrain.CarriagePortal;local brake=E.ConductorBrake
local pL=portal:GetPivot():ToObjectSpace(portal.LeftPanel:GetPivot());local pR=portal:GetPivot():ToObjectSpace(portal.RightPanel:GetPivot())
local function showCarriage(show,open,stopped)
 for _,m in {portal,brake}do for _,q in m:GetDescendants()do if q:IsA("BasePart")then q.LocalTransparencyModifier=show and 0 or 1 elseif q:IsA("SurfaceGui")then q.Enabled=show end end end
 portal.LeftPanel:PivotTo(portal:GetPivot()*pL*CFrame.new(-.73*open,0,0));portal.RightPanel:PivotTo(portal:GetPivot()*pR*CFrame.new(.73*open,0,0));portal.DoorLamp.Color=open>.65 and C(110,236,160)or C(230,79,67);brake.Button.Color=stopped and C(105,230,142)or C(231,80,62)
end''')
s=s.replace('if i>=19 then local wt=i==20 and 1 or phase(u,.32,.66);','if i==18 then cRT.CFrame=CF(V(3.10,3.44,9.29));cRight.Weight=wave(u,.08,.22,.42,.54);cLeft.Weight=0 elseif i>=19 then local wt=i==20 and 1 or phase(u,.32,.66);')
s=s.replace('ctx.st=st;ctx.off=off;', 'showCarriage(i==17 or i==18,i==18 and phase(u,.48,.79)or 0,i==18 and u>.32);ctx.st=st;ctx.off=off;')
s=s.replace('if ctx.st=="Terminal"and k>=17 then','if ctx.st=="Terminal"and k>=17 then')
s=s.replace('if eye.Z>10.10 then eye=V(eye.X,eye.Y,10.10)end\nend','if k==18 and m=="reverse"then at=portal:GetPivot().Position;eye=at+V(-3.10,1.36,-4.8);fov=62 end\n if eye.Z>10.10 then eye=V(eye.X,eye.Y,10.10)end\nend')
p.write_text(s,encoding="utf-8")

