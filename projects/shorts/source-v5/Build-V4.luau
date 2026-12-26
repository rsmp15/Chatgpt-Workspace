-- Local, non-destructive to V3. Run once in new unpublished V4 in Edit mode.
local S=workspace.GravityUmbrella;local lead=S.LeadDummy;local friend=S.Friend;local bird=S.Props.Bird
assert(game.PlaceId==0 and not lead:FindFirstChild("CourierRig"),"Run on clean local copy only")
local V=Vector3.new;local C=Color3.fromRGB;local CF=CFrame.new;local A=CFrame.Angles;local rad=math.rad
local ink=C(40,35,45);local pine=C(20,78,79);local teal=C(37,133,130);local gold=C(247,176,63);local cream=C(250,230,183);local umber=C(83,45,39);local skin=C(207,144,101);local wine=C(150,60,54)
local function p(parent,n,sz,col,shape)
 local q=Instance.new("Part");q.Name=n;q.Size=sz;q.Color=col;q.Material=Enum.Material.SmoothPlastic;q.Shape=shape or Enum.PartType.Block;q.CanCollide=false;q.CanQuery=false;q.CanTouch=false;q.Massless=true;q.TopSurface=Enum.SurfaceType.Smooth;q.BottomSurface=Enum.SurfaceType.Smooth;q.Parent=parent;return q
end
local function mount(part,anchor,rel)
 part.CFrame=anchor.CFrame*rel;local w=Instance.new("Weld");w.Part0=anchor;w.Part1=part;w.C0=rel;w.Name="SurfaceMount";w.Parent=part;return part
end
local function build(parent,anchor,n,sz,rel,col,shape)return mount(p(parent,n,sz,col,shape),anchor,rel)end
local function erase(m,names)for _,n in ipairs(names)do local q=m:FindFirstChild(n);if q then q:Destroy()end end end
erase(lead,{"MouthCover","MouthOpen","MouthTeeth","ShockBrowL","ShockBrowR"})
erase(friend,{"EyeL","EyeR","BrowL","BrowR","PupilL","PupilR","GlintL","GlintR","Mouth","SmileCornerL","SmileCornerR"})
for _,q in ipairs(lead:GetChildren())do if q:IsA("Accessory")or q:IsA("Clothing")or q:IsA("ShirtGraphic")then q:Destroy()end end
for _,q in ipairs(lead.Torso:GetChildren())do if q:IsA("Decal")then q:Destroy()end end
local costume=Instance.new("Model");costume.Name="CourierRig";costume.Parent=lead
local sphere=Enum.PartType.Ball;local cyl=Enum.PartType.Cylinder
local function makeHead(m,col,sz)
 local h=m.Head;for _,q in ipairs(h:GetChildren())do if q:IsA("DataModelMesh")or q:IsA("Decal")or q:IsA("SurfaceGui")then q:Destroy()end end
 h.Color=col;h.Material=Enum.Material.SmoothPlastic;h.Transparency=0
 -- The center block IS the head, not a floating board. Rounded side cheeks complete the section.
 h.Size=sz;local fit=Instance.new("Folder");fit.Name="HeadContour";fit.Parent=h
 for _,sign in ipairs({-1,1})do
  build(fit,h,"CheekRound",V(sz.Y,sz.Z,sz.Z),CF(sign*sz.X*.5,0,0)*A(0,0,math.pi/2),col,cyl)
 end
 return h
end
local h=makeHead(lead,skin,V(.83,1.06,1.09))
local fh=makeHead(friend,friend.Head.Color,V(.78,.98,1.04))
local function ui(parent,n,x,y,w,h,col,r,rot)
 local e=Instance.new("Frame");e.Name=n;e.AnchorPoint=Vector2.new(.5,.5);e.Position=UDim2.fromScale(x,y);e.Size=UDim2.fromScale(w,h);e.Rotation=rot or 0;e.BackgroundColor3=col;e.BorderSizePixel=0;e.Parent=parent
 if r and r>0 then local c=Instance.new("UICorner");c.CornerRadius=UDim.new(r,0);c.Parent=e end;return e
end
local function faceSurface(head,isLead)
 local gui=Instance.new("SurfaceGui");gui.Name="InkFace";gui.Adornee=head;gui.Face=Enum.NormalId.Front;gui.AlwaysOnTop=false;gui.LightInfluence=.75;gui.Brightness=1;gui.ZOffset=0;gui.SizingMode=Enum.SurfaceGuiSizingMode.FixedSize;gui.CanvasSize=Vector2.new(416,530);gui.Parent=head
 local plate=Instance.new("Frame");plate.Name="Art";plate.Size=UDim2.fromScale(1,1);plate.BackgroundTransparency=1;plate.Parent=gui
 local iris=isLead and C(53,102,91)or C(115,72,44)
 for i,n in ipairs({"L","R"})do
  local xx=i==1 and .236 or .764
  local eye=ui(plate,"Eye"..n,xx,.48,.28,.128,ink,.45);local white=ui(eye,"White",.5,.54,.84,.78,C(251,239,218),.40)
  local ball=ui(eye,"Iris",.53,.53,.48,.75,iris,.45);ui(ball,"Pupil",.48,.50,.54,.89,ink,.5);ui(ball,"Catchlight",.36,.31,.40,.28,C(255,247,226),.5)
  ui(plate,"Brow"..n,xx,.362,.265,.039,isLead and umber or ink,.42,i==1 and -4 or 4)
 end
 ui(plate,"NoseMark",.52,.622,.10,.022,isLead and C(150,86,64)or C(151,104,77),.4,-8)
 local mouth=ui(plate,"Mouth",.50,.773,.318,.047,C(83,45,46),.49)
 local teeth=ui(mouth,"Teeth",.50,.25,.76,.21,C(251,231,200),.3);teeth.Visible=false
 local tongue=ui(mouth,"Tongue",.5,.75,.59,.22,C(212,111,99),.4);tongue.Visible=false
 if isLead then -- three off-center freckle stars, inked directly on the same skin.
  for i,xy in ipairs({{.79,.645},{.89,.62},{.87,.665}})do ui(plate,"Freckle"..i,xy[1],xy[2],.031,.022,C(142,79,63),.48)end
 end
 return gui
end
faceSurface(h,true);faceSurface(fh,false)
-- A weather courier: asymmetric squash-yellow/teal cap and a split-tail scarf.
local function gear(part,n,size,offset,color,shape)return build(costume,part,n,size,offset,color,shape)end
gear(h,"StormCap",V(1.82,.74,1.50),CF(-.065,.64,.03)*A(0,0,rad(-9)),pine,sphere)
gear(h,"CrownPanel",V(1.55,.67,1.37),CF(-.15,.73,.05)*A(0,0,rad(-11)),teal,sphere)
gear(h,"SaffronPeak",V(1.55,.12,.60),CF(.015,.491,-.54)*A(rad(-5),0,rad(-4)),gold,sphere)
gear(h,"DarkUnderPeak",V(1.46,.062,.54),CF(.005,.453,-.547)*A(rad(-5),0,rad(-4)),umber,sphere)
gear(h,"PilotFin",V(.18,.59,.30),CF(-.68,.93,.09)*A(rad(-23),0,rad(31)),gold,sphere)
gear(h,"CapButton",V(.19,.106,.19),CF(-.16,1.056,.06),gold,sphere)
for _,k in ipairs({-1,1})do
 gear(h,"Curl",V(.20,.38,.37),CF(.848*k,.18,-.01)*A(.2,0,k*.10),umber,sphere)
 gear(h,"Ear",V(.23,.28,.25),CF(.90*k,-.02,.014),skin,sphere)
end
local t=lead.Torso;t.Color=teal
for _,n in ipairs({"Left Arm","Right Arm","Left Leg","Right Leg"})do
 local a=lead[n];local arm=n:find("Arm")~=nil;a.Color=arm and skin or C(43,61,76)
 if arm then
  gear(a,"JacketSleeve",V(1.025,1.37,1.025),CF(0,.32,0),teal)
  gear(a,"Cuff",V(1.035,.15,1.036),CF(0,-.385,0),pine)
  if n=="Left Arm"then gear(a,"Reflector",V(1.034,.10,1.034),CF(0,.24,0),gold)end
 else
  gear(a,"Boot",V(1.035,.43,1.13),CF(0,-.81,-.045),umber)
  gear(a,"Sole",V(1.045,.10,1.15),CF(0,-.984,-.05),C(49,42,48))
 end
end
gear(t,"JacketHem",V(2.04,.17,1.04),CF(0,-.86,0),pine)
gear(t,"Zip",V(.032,1.57,.026),CF(0,-.05,-.504),C(152,189,164))
gear(t,"ScarfCollar",V(1.36,.33,1.16),CF(0,.85,0),gold)
gear(t,"ScarfTailShort",V(.26,.66,.09),CF(.24,.44,-.55)*A(0,0,-.22),C(218,133,46))
gear(t,"ScarfTailLong",V(.30,.90,.11),CF(.05,.37,-.565)*A(0,0,.19),gold)
gear(t,"BagStrap",V(.175,2.11,.055),CF(-.06,0,-.542)*A(0,0,-.69),umber)
gear(t,"Satchel",V(.73,.60,.27),CF(.61,-.60,-.52)*A(0,0,.06),C(158,86,56))
gear(t,"Flap",V(.76,.28,.09),CF(.61,-.43,-.655)*A(0,0,.06),C(195,119,76))
gear(t,"BrassClasp",V(.12,.14,.05),CF(.62,-.54,-.717),gold)
gear(t,"WeatherBadge",V(.29,.29,.046),CF(-.61,.42,-.538)*A(0,0,math.pi/4),cream)
gear(t,"BadgeNeedle",V(.038,.19,.045),CF(-.61,.42,-.56)*A(0,0,-.50),wine)
lead:SetAttribute("CharacterName","Kite, the Weather Courier");lead:SetAttribute("LookID","kite-weather-courier-01")
-- Two shoulder hinges, two elbow hinges, feather fans. Wings fasten to the existing bird's own root.
-- Build hollow low-poly feather panels with triangle wedges, no scripts, no external uploads.
local flight=Instance.new("Folder");flight.Name="FlightRig";flight.Parent=bird
local base=bird.PrimaryPart;assert(base and bird:FindFirstChild("CreatorStoreBird"))
local function motor(parent,n,a,b,cf)
 b.CFrame=a.CFrame*cf;local m=Instance.new("Motor6D");m.Name=n;m.Part0=a;m.Part1=b;m.C0=cf;m.Parent=parent;return m
end
local feather=C(162,79,44);local chestnut=C(183,93,47);local copper=C(205,119,59);local dark=C(118,60,43);local edge=C(220,144,81)
for _,side in ipairs({-1,1})do
 local tag=side==1 and "L"or"R";local upper=p(flight,tag.."Humerus",V(.08,.08,.08),feather);upper.Transparency=1
 local origin=CF(-.11,.17,.22*side)
 motor(base,tag.."Shoulder",base,upper,origin)
 local outer=p(flight,tag.."Hand",V(.07,.07,.07),feather);outer.Transparency=1
 motor(upper,tag.."Elbow",upper,outer,CF(.045,.015,.52*side))
 local function plume(root,n,a,b,width,thickness,col)
  local start,finish=V(a[1],a[2],a[3]*side),V(b[1],b[2],b[3]*side);local d=finish-start
  local part=build(flight,root,n,V(width,thickness,d.Magnitude+.075),CFrame.lookAt((start+finish)*.5,finish),col,sphere)
  return part
 end
 plume(upper,tag.."ShoulderCover", {-.22,.015,-.07},{-.04,.046,.58},.40,.18,chestnut)
 plume(upper,tag.."Scapular", {-.10,.053,-.06},{.24,.046,.51},.40,.16,copper)
 plume(upper,tag.."Covert", {.05,.054,.02},{.42,.025,.48},.26,.13,edge)
 for j=0,5 do
  local v=j/5;local start={-.155+.41*v,.025-.012*v,-.10}
  local finish={-.02+.65*v,-.06+.04*v,.82-.38*v}
  plume(outer,tag.."Primary"..j,start,finish,.17+.06*v,.072,j%2==0 and feather or dark)
 end
 plume(outer,tag.."Alula",{-.16,.045,-.03},{.03,.045,.62},.21,.086,chestnut)
end
bird:SetAttribute("Wings","Original paired articulated shoulder and elbow joints; folded, power stroke, glide, landing.")
return {lead=lead:GetAttribute("LookID"),head=lead.Head.Size.X,friendSurface=friend.Head.InkFace.AlwaysOnTop,wingRoots=2,wingElbows=2}

