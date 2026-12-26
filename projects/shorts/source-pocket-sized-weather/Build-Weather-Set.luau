local S=workspace.GravityUmbrella;local L=S.LeadDummy;local F=S.Friend;local V=Vector3.new;local C=Color3.fromRGB;local CF=CFrame.new
local src=game.ServerStorage.AssetCandidates.Candidate_99366607079990.Dummy
for _,p in L:GetChildren()do if p:IsA("Shirt") or p:IsA("Pants")then p:Destroy()end end
-- Tailored clean navy uniform with white shirt center and red-accent embroidery, not injury marks.
local old=L:FindFirstChild("CourierRig");if old then old:Destroy() end
local ward=Instance.new("Model",L);ward.Name="TailoredWeatherUniform"
local function item(parent,name,size,col,cf,shape,mat)
 local p=Instance.new("Part");p.Name=name;p.Size=size;p.Color=col;p.Material=mat or Enum.Material.SmoothPlastic;p.CFrame=cf;p.Shape=shape or Enum.PartType.Block;p.Anchored=true;p.CanCollide=false;p.CanQuery=false;p.CanTouch=false;p.Massless=true;p.Parent=parent;return p
end
local function trim(body,name,size,col,rel,shape,mat)
 local p=item(ward,name,size,col,body.CFrame*rel,shape,mat);p.Anchored=false
 local w=Instance.new("Weld");w.Part0=body;w.Part1=p;w.C0=rel;w.Parent=p;return p
end
local navy=C(30,47,79);local blue=C(53,72,104);local shade=C(21,31,49);local gold=C(220,175,73);local cream=C(245,238,223);local red=C(169,47,48);local torso=L.Torso
for _,n in {"Torso","Left Arm","Right Arm","Left Leg","Right Leg"} do
 local p=L[n];p.Color=navy
 if n~="Torso" then 
  local isArm=n:find("Arm")~=nil;local dh=isArm and .18 or .0
  if isArm then
   trim(p,"Sleeve",V(1.015,1.72,1.015),navy,CF(0,.13,0));trim(p,"Cuff",V(1.02,.085,1.02),cream,CF(0,-.73,0));trim(p,"Piping",V(.018,1.51,.025),blue,CF(-.38,.13,-.511))
   trim(p,"Fold",V(.65,.043,.018),shade,CF(0,-.32,-.518)*CFrame.Angles(0,0,.13))
  else
   trim(p,"Trouser",V(1.015,1.75,1.015),navy,CF(0,.12,0));trim(p,"PressedCrease",V(.035,1.38,.018),blue,CF(.08,.21,-.515));trim(p,"Shoe",V(1.03,.25,1.10),shade,CF(0,-.86,-.042))
  end
 end
end
trim(torso,"ShirtPanel",V(.66,1.90,.025),cream,CF(0,0,-.516))
for _,sign in {-1,1}do
 trim(torso,"TailoredLapel",V(.34,1.18,.052),blue,CF(sign*.45,.3,-.545)*CFrame.Angles(0,0,sign*.18))
 trim(torso,"SideSeam",V(.024,1.65,.021),shade,CF(sign*.86,-.03,-.517))
 trim(torso,"PocketWelt",V(.31,.045,.032),shade,CF(sign*.60,-.44,-.536)*CFrame.Angles(0,0,sign*.15))
end
trim(torso,"Tie",V(.15,.93,.044),red,CF(0,.36,-.563));trim(torso,"TieKnot",V(.22,.21,.052),red,CF(0,.83,-.57))
for i=1,3 do trim(torso,"Fastener",V(.08,.08,.046),gold,CF(.31,.24-i*.23,-.56),Enum.PartType.Ball) end
trim(torso,"CourierCompass",V(.26,.26,.056),gold,CF(-.65,.53,-.566)*CFrame.Angles(0,0,math.pi/4))
trim(torso,"CourierCompassNeedle",V(.035,.19,.024),blue,CF(-.65,.53,-.601)*CFrame.Angles(0,0,-.53))
trim(torso,"SatchelStrap",V(.12,2.0,.045),C(107,77,47),CF(.05,0,-.58)*CFrame.Angles(0,0,-.62))
trim(torso,"Satchel",V(.62,.48,.28),C(137,83,54),CF(.65,-.67,-.57));trim(torso,"SatchelFlap",V(.66,.23,.06),C(188,127,75),CF(.65,-.52,-.733));trim(torso,"SatchelBrass",V(.10,.13,.025),gold,CF(.65,-.60,-.774))
local bc=L:FindFirstChildOfClass("BodyColors");if bc then bc.TorsoColor3=navy;bc.LeftArmColor3=src["Left Arm"].Color;bc.RightArmColor3=src["Right Arm"].Color;bc.LeftLegColor3=navy;bc.RightLegColor3=navy end
L:SetAttribute("LookID","battlegrounds-dummy-weather-courier-navy-03")
local P=S.Props
for _,name in {"Umbrella","Bicycle","Bird"} do local d=P:FindFirstChild(name);if d then d.Parent=game.ServerStorage end end
S.FriendUmbrella.Parent=game.ServerStorage
if S:FindFirstChild("Rain volume")then S["Rain volume"]:Destroy()end
local stage=Instance.new("Folder",S);stage.Name="WeatherProduction";local deco=Instance.new("Folder",stage);deco.Name="Park"
local function obj(name)local m=Instance.new("Model",stage);m.Name=name;return m end
local function p(m,name,size,col,pos,shape,mat)return item(m,name,size,col,CF(pos),shape,mat)end
local function jar(name,col,label)
 local m=obj(name);local base=p(m,"Root",V(.86,.10,.86),C(111,83,51),V(0,0,0));m.PrimaryPart=base
 local glass=p(m,"Glass",V(1.12,1.25,1.12),col,V(0,.68,0),Enum.PartType.Ball,Enum.Material.Glass);glass.Transparency=.19
 local inner=p(m,"Contents",V(.72,.77,.72),col,V(0,.72,0),Enum.PartType.Ball,Enum.Material.Neon);inner.Transparency=.1
 local lid=p(m,"Lid",V(.20,.94,.94),gold,V(0,1.23,0),Enum.PartType.Cylinder,Enum.Material.Metal);lid.CFrame*=CFrame.Angles(0,0,math.pi/2)
 local plaque=p(m,"Label",V(.82,.40,.045),cream,V(0,.58,-.55))
 local sg=Instance.new("SurfaceGui",plaque);sg.Face=Enum.NormalId.Front;sg.CanvasSize=Vector2.new(340,160);local txt=Instance.new("TextLabel",sg);txt.Size=UDim2.fromScale(1,1);txt.BackgroundTransparency=1;txt.TextColor3=C(31,44,66);txt.Font=Enum.Font.GothamBold;txt.TextScaled=true;txt.Text=label
 return m
end
jar("RainJar",C(103,156,236),"UNLIMITED")
jar("SunJar",C(255,215,80),"SUNSHINE")
jar("DayJar",C(100,193,159),"RAIN")
local cloud=obj("Cloud");local a=p(cloud,"Root",V(.08,.08,.08),C(140,149,164),V(0,0,0));a.Transparency=1;cloud.PrimaryPart=a
local shapes={{0,0,0,2.2},{-.91,-.12,0,1.45},{.99,-.14,0,1.6},{-.48,.54,.19,1.55},{.63,.48,.08,1.60},{0,-.45,.05,1.68},{.18,.25,-.52,1.62}}
for i,k in ipairs(shapes)do local size=k[4];p(cloud,"Cloudlet"..i,V(size,size*.80,size*.85),C(124+i*3,146+i*2,175+i),V(k[1],k[2],k[3]),Enum.PartType.Ball)end
local function cube(name,sz,col,pos)local m=obj(name);local a=p(m,"Root",sz,col,V(0,0,0));m.PrimaryPart=a;m:PivotTo(CF(pos));return m end
local field=cube("ParkGrass",V(22,.12,22),C(83,135,79),V(27,.44,-2));field.Root.Material=Enum.Material.Grass
for i=1,6 do local x=18+i*2.6;for j=1,3 do local z=3.3+j*1.2;local stem=p(deco,"Stem",V(.07,.75,.07),C(45,95,56),V(x,.9,z));local bloom=p(deco,"Blossom",V(.43,.23,.43),({C(240,164,52),C(221,94,137),C(220,229,242)})[(i+j)%3+1],V(x,1.32,z),Enum.PartType.Ball)end end
for i=1,4 do local x=17+i*5;p(deco,"GardenEdge",V(4,.25,.40),C(112,98,70),V(x,.62,8));p(deco,"WalkBorder",V(4,.25,.35),C(112,98,70),V(x,.62,-3))end
local bench=cube("Bench",V(4,.22,.92),C(105,71,44),V(26,1.56,-2));p(bench,"Back",V(4,1.07,.15),C(147,96,56),V(26,2.25,-1.52));for _,x in {24.45,27.55} do p(bench,"Leg",V(.16,1.2,.72),C(54,61,69),V(x,1,-2)) end
local barrel=cube("Barrel",V(1.4,1.2,1.2),C(148,98,55),V(16,1.2,.5));barrel.Root.Shape=Enum.PartType.Cylinder
for _,x in {15.55,16.45}do p(barrel,"Band",V(.13,1.24,1.24),C(56,61,71),V(x,1.2,.5),Enum.PartType.Cylinder,Enum.Material.Metal)end
local fountain=cube("Fountain",V(.34,4.2,4.2),C(164,166,153),V(32,.74,3));fountain.Root.Shape=Enum.PartType.Cylinder;fountain.Root.CFrame*=CFrame.Angles(0,0,math.pi/2)
local water=p(fountain,"Water",V(.12,3.8,3.8),C(85,164,194),V(32,.98,3),Enum.PartType.Cylinder,Enum.Material.Glass);water.CFrame*=CFrame.Angles(0,0,math.pi/2);water.Transparency=.98
p(fountain,"Spout",V(.35,1.05,.35),C(151,151,145),V(32,1.39,3)); 
local can=cube("WateringCan",V(.7,1,.7),C(81,141,116),V(27,1.15,2.5));can.Root.Shape=Enum.PartType.Ball
p(can,"Spout",V(.16,.16,.84),C(81,141,116),V(27,.95,2.0));p(can,"Handle",V(.12,.68,.12),C(63,96,85),V(27.4,1.3,2.5))
local snow=cube("Snow",V(12,.73,8),C(232,240,247),V(24,.60,.4));snow.Root.Transparency=1
for i=1,6 do local x=19+i*1.8;local mound=p(snow,"Drift",V(5,1.7+(i%2)*.5,6),C(236,242,248),V(x,1,0),Enum.PartType.Ball);mound.Transparency=1 end
local puddle=cube("Flood",V(9,.06,6),C(61,136,181),V(1,.54,2));puddle.Root.Transparency=1;puddle.Root.Material=Enum.Material.Glass
local ice=cube("IceShell",V(1.32,1.69,1.32),C(150,221,245),V(0,0,0));ice.Root.Transparency=1;ice.Root.Shape=Enum.PartType.Ball;ice.Root.Material=Enum.Material.Ice
local rainbow=obj("Rainbow");local root=p(rainbow,"Root",V(.1,.1,.1),cream,V(0,0,0));root.Transparency=1;rainbow.PrimaryPart=root
for ring=1,5 do for i=0,14 do local a=math.pi*i/14;local rad=.45+ring*.082;p(rainbow,"Ray",V(.13,.13,.13),({C(239,87,74),C(244,170,62),C(233,212,72),C(86,194,152),C(109,144,221)})[ring],V(math.cos(a)*rad,math.sin(a)*rad,0),Enum.PartType.Ball,Enum.Material.Neon)end end
local gardener
for _,m in game.ServerStorage.AssetCandidates.Candidate_571680307:GetDescendants() do if m:IsA("Model")and m:FindFirstChildWhichIsA("Humanoid")then gardener=m:Clone();break end end
if gardener then gardener.Name="Gardener";for _,p in gardener:GetDescendants()do if p:IsA("BasePart")then p.CanCollide=false;p.Anchored=true elseif p:IsA("Script")or p:IsA("LocalScript")then p:Destroy()end end;gardener.Parent=stage;gardener:PivotTo(CF(28,3,3.8));end
S:SetAttribute("Episode","Pocket-Sized Weather");return {gardener=gardener~=nil,worldProps=#stage:GetChildren(),lead=L:GetAttribute("LookID")}
