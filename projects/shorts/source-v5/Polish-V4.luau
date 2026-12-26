local s=workspace.GravityUmbrella;local l=s.LeadDummy;local f=s.Friend;local b=s.Props.Bird;local r=b.FlightRig
local V=Vector3.new;local C=Color3.fromRGB;local cf=CFrame.new;local A=CFrame.Angles
-- A scaled MeshPart with unscaled bone centres displaced V3 eyes and feet. Scale BOTH bind pose and geometry from the pristine source.
local src=game.ServerStorage.AssetCandidates.Candidate_13656715867.Bird.BirdOrange
local old=b.CreatorStoreBird;local pose=old.CFrame
local holder=Instance.new("Model");holder.Name="RobinBindScale";holder.Parent=game.ServerStorage
local m=src:Clone();m.Parent=holder;holder.PrimaryPart=m;local factor=.48
holder:ScaleTo(factor)
-- Studio ScaleTo scales MeshPart.Size but Studio revisions vary in whether they scale bones. Enforce pristine exact proportional positions.
local function descend(x,y)
 for _,c in ipairs(x:GetChildren())do if c:IsA("Bone")then local d=y:FindFirstChild(c.Name);if d and d:IsA("Bone")then d.CFrame=cf(c.Position*factor)*c.CFrame.Rotation;d.Transform=CFrame.identity;descend(c,d)end end end
end
descend(src,m);m.Size=src.Size*factor;m.CFrame=pose;m.Anchored=true;m.CanCollide=false;m.CanTouch=false;m.CanQuery=false;m.Parent=b;m.Name="RestoredRobin";old:Destroy();m.Name="CreatorStoreBird";holder:Destroy()
b:SetAttribute("NativeBindScale",factor)
for _,char in ipairs({l,f})do
 local h=char.Head;char.Humanoid.AutomaticScalingEnabled=false
 local fold=h:FindFirstChild("HeadContour");if fold then fold:Destroy()end
 h.Size=char==l and V(1.49,1.12,1.10)or V(1.26,1.05,1.03)
 local os=h:FindFirstChild("OriginalSize");if os and os:IsA("Vector3Value")then os.Value=h.Size end
 local cc=char:FindFirstChildOfClass("BodyColors")
 if char==l and cc then cc.HeadColor3=h.Color;cc.LeftArmColor3=h.Color;cc.RightArmColor3=h.Color;cc.TorsoColor3=l.Torso.Color;cc.LeftLegColor3=l["Left Leg"].Color;cc.RightLegColor3=l["Right Leg"].Color
 elseif char==f then local skin=C(230,178,135);h.Color=skin;if cc then cc.HeadColor3=skin;cc.LeftArmColor3=skin;cc.RightArmColor3=skin end;for _,p in ipairs(char:GetChildren())do if p:IsA("BasePart")and(p.Name:find("Arm")or p.Name:find("Hand"))then p.Color=skin end end end
 local gui=h.InkFace;gui.CanvasSize=Vector2.new(600,450)
end
-- A single continuous cap dome avoids intersecting fabrics shimmering over each other.
local cost=l.CourierRig;cost.CrownPanel:Destroy();cost.StormCap.Color=C(25,105,111);cost.StormCap.Size=V(1.75,.69,1.41)
for _,pair in ipairs({{cost.StormCap,'Cap shell'},{cost.SaffronPeak,'Brim'},{cost.DarkUnderPeak,'Binding'},{cost.PilotFin,'Feather'},{cost.CapButton,'Button'}})do
 local p=pair[1];p.Shape=Enum.PartType.Block;local mesh=Instance.new("SpecialMesh");mesh.Name=pair[2];mesh.MeshType=Enum.MeshType.Sphere;mesh.Scale=V(1,1,1);mesh.Parent=p
end
cost.PilotFin.SurfaceMount.C0=cf(-.57,.95,.02)*A(.04,.09,math.rad(24));cost.PilotFin.Size=V(.19,.58,.23)
cost.SaffronPeak.SurfaceMount.C0=cf(.015,.49,-.5)*A(-.08,0,-.06);cost.DarkUnderPeak.SurfaceMount.C0=cf(.015,.455,-.50)*A(-.08,0,-.06)
-- Actual triangulated wings give clear mobile silhouettes. Existing thin feather ellipsoids become tapered fans through SpecialMesh scaling.
for _,q in ipairs(r:GetChildren())do if q:IsA("BasePart")and q.Transparency<1 then q.Shape=Enum.PartType.Block;local sp=Instance.new("SpecialMesh");sp.MeshType=Enum.MeshType.Sphere;sp.Parent=q end end
local function triangle(parent,root,n,a,b,c,color)
 local ab,ac,bc=b-a,c-a,c-b
 if ab:Dot(ab)>ac:Dot(ac)and ab:Dot(ab)>bc:Dot(bc)then a,c=c,a elseif ac:Dot(ac)>ab:Dot(ab)and ac:Dot(ac)>bc:Dot(bc)then a,b=b,a end
 ab,ac,bc=b-a,c-a,c-b;local right=ac:Cross(ab).Unit;local up=bc:Cross(right).Unit;local back=bc.Unit;local ht=math.abs(ab:Dot(up))
 for i,k in ipairs({{(a+b)/2,right,up,back,math.abs(ab:Dot(back))},{(a+c)/2,-right,up,-back,math.abs(ac:Dot(back))}})do 
 local q=Instance.new("WedgePart");q.Name=n..i;q.Size=V(.027,ht,k[5]);q.Color=color;q.Material=Enum.Material.SmoothPlastic;q.CanCollide=false;q.CanQuery=false;q.CanTouch=false;q.Massless=true;q.TopSurface=Enum.SurfaceType.Smooth;q.BottomSurface=Enum.SurfaceType.Smooth
 local rel=CFrame.fromMatrix(k[1],k[2],k[3],k[4]);q.CFrame=root.CFrame*rel;q.Parent=parent
 local j=Instance.new("Weld");j.Part0=root;j.Part1=q;j.C0=rel;j.Parent=q
 end
end
for _,side in ipairs({-1,1})do local tag=side==1 and "L"or"R";local u=r[tag.."Humerus"];local o=r[tag.."Hand"]
 local function tri(root,n,a,b,c,cc)local function pt(j)return V(j[1],j[2],j[3]*side)end;triangle(r,root,tag..n,pt(a),pt(b),pt(c),cc)end
 local pal={C(157,76,47),C(192,101,57),C(120,55,38)}
 tri(u,"PanelA",{-.27,0,-.10},{-.22,.07,.54},{.32,.055,.53},pal[2]);tri(u,"PanelB",{-.27,0,-.10},{.32,.055,.53},{.44,0,-.04},pal[1])
 tri(o,"FanA",{-.24,.06,-.09},{-.03,-.04,.84},{.38,-.035,.58},pal[1]);tri(o,"FanB",{-.24,.06,-.09},{.38,-.035,.58},{.39,.05,-.07},pal[3])
end
return {bindScale=b:GetAttribute("NativeBindScale"),eyeLocal=tostring(m.CFrame:PointToObjectSpace(m:FindFirstChild("Eye_L",true).WorldPosition)),wingParts=#r:GetChildren(),heroHead=tostring(l.Head.Size)}

