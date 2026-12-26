local S=workspace.GravityUmbrella;local l=S.LeadDummy;local t=l.Torso;local h=l.Head;local c=l.CourierRig;local C=Color3.fromRGB;local V=Vector3.new
local c1=C(37,133,130);local c2=C(43,61,76);local skin=C(207,144,101)
for _,item in ipairs(l:GetChildren())do if item:IsA("BodyColors")then item.TorsoColor3=c1;item.HeadColor3=skin;item.LeftLegColor3=c2;item.RightLegColor3=c2;item.LeftArmColor3=skin;item.RightArmColor3=skin end end
t.Color=c1;h.Color=skin;l["Left Arm"].Color=skin;l["Right Arm"].Color=skin;l["Left Leg"].Color=c2;l["Right Leg"].Color=c2
-- Torso front and trouser shells keep costume fixed even when the humanoid applies its original description at runtime.
local function coat(q,n,sz,off,col)
 local p=Instance.new("Part");p.Name=n;p.Color=col;p.Size=sz;p.Material=Enum.Material.SmoothPlastic;p.Massless=true;p.CanCollide=false;p.CanTouch=false;p.CanQuery=false;p.CFrame=q.CFrame*off;p.Parent=c;local w=Instance.new("Weld");w.Part0=q;w.Part1=p;w.C0=off;w.Parent=p
end
coat(t,"TailoredJacket",V(2.009,1.96,1.012),CFrame.new(),c1)
for _,n in ipairs({"Left Leg","Right Leg"})do coat(l[n],"Trouser",V(1.008,1.59,1.013),CFrame.new(0,.205,0),c2)end
c.CapButton.SurfaceMount.C0=CFrame.new(-.13,.982,.04);c.CapButton.Size=V(.16,.07,.15)
c.PilotFin.SurfaceMount.C0=CFrame.new(-.55,.91,.01)*CFrame.Angles(-.1,.08,math.rad(30))
-- Sew a bright narrow gust into the cap instead of extra intersecting domes.
local function stitch(n,pos,sz,rot,col)coat(h,n,sz,CFrame.new(pos)*CFrame.Angles(.1,0,rot),col)end
stitch("CapStitch1",V(-.44,.67,-.549),V(.20,.025,.025),.32,C(245,180,80))
stitch("CapStitch2",V(-.27,.71,-.601),V(.12,.023,.024),.20,C(245,180,80))
return {shirt=t.Color:ToHex(),legs=l["Left Leg"].Color:ToHex()}

