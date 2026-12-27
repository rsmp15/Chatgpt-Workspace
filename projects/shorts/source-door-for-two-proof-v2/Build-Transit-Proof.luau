local S=workspace.GravityUmbrella;local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB
local L=S.LeadDummy;local F=S.Friend;local old=S:FindFirstChild("PromiseProduction");local helper=old and old:FindFirstChild("YoungKiteMaker");local extraSource=helper and helper:Clone()or F:Clone()
for _,d in S:GetChildren()do if d~=L and d~=F then d:Destroy()end end
local E=Instance.new("Folder",S);E.Name="TransitProof"
local navy=C(28,40,63);local dark=C(18,27,39);local steel=C(102,122,139);local bright=C(184,202,206);local warm=C(235,209,164);local teal=C(40,141,151);local copper=C(177,96,57);local ivory=C(228,236,233)
local function model(n,parent)local m=Instance.new("Model",parent or E);m.Name=n;return m end
local function p(parent,n,size,pos,color,material,shape)
 local q=Instance.new("Part",parent);q.Name=n;q.Size=size;q.Position=pos;q.Color=color;q.Material=material or Enum.Material.SmoothPlastic;q.Shape=shape or Enum.PartType.Block;q.Anchored=true;q.CanCollide=false;q.CanQuery=false;q.CanTouch=false;return q
end
local function root(n,sz,pos,c,mat)local m=model(n);local r=p(m,"Root",sz,pos,c,mat);m.PrimaryPart=r;return m,r end
local function sign(parent,n,size,pos,txt,bg,fg,face,ratio)
 local q=p(parent,n,size,pos,bg,Enum.Material.SmoothPlastic);local sg=Instance.new("SurfaceGui",q);sg.Name="Display";sg.Face=face or Enum.NormalId.Front;sg.CanvasSize=ratio or Vector2.new(1100,260);sg.LightInfluence=.18;sg.AlwaysOnTop=false
 local text=Instance.new("TextLabel",sg);text.Name="Text";text.Size=UDim2.fromScale(1,1);text.BackgroundTransparency=1;text.Text=txt;text.TextColor3=fg;text.Font=Enum.Font.GothamBold;text.TextScaled=true;text.TextWrapped=false
 return q,text
end
local hall=model("TerminalArchitecture")
p(hall,"Ground",V(35,.4,40),V(0,.25,0),C(92,101,112),Enum.Material.Slate)
for z=-18,18,3 do for x=-15,15,3 do local c=(math.floor((x+15)/3+(z+18)/3)%2==0)and C(96,111,120)or C(85,101,111);p(hall,"TerrazzoTile",V(2.96,.075,2.96),V(x,.49,z),c,Enum.Material.Marble)end end
for _,x in {-7.0,7.0}do p(hall,"WayfindingStrip",V(.18,.02,30),V(x,.542,-1),C(213,193,128),Enum.Material.SmoothPlastic)end
for _,x in {-15.9,15.9}do for z=-16,14,6 do
 local col=p(hall,"SteelColumn",V(.34,10.9,.42),V(x,5.88,z),navy,Enum.Material.Metal);p(hall,"ColumnFoot",V(.63,.25,.64),V(x,.62,z),dark,Enum.Material.Metal)
 local pane=p(hall,"GlassCurtainWall",V(.11,8.7,5.55),V(x,5.35,z+2.85),C(130,177,195),Enum.Material.Glass);pane.Transparency=.48;pane.Reflectance=.04;pane.CastShadow=false
 p(hall,"LowerMullion",V(.15,.13,5.9),V(x,2.2,z+2.80),steel,Enum.Material.Metal)
 p(hall,"UpperMullion",V(.15,.13,5.9),V(x,7.7,z+2.80),steel,Enum.Material.Metal)
end end
for z=-14,16,6 do 
 p(hall,"Crossbeam",V(32,.29,.38),V(0,10.75,z),navy,Enum.Material.Metal)
 for _,x in {-8.1,8.1}do p(hall,"RoofPurlin",V(.13,.16,6),V(x,10.91,z+2.95),steel,Enum.Material.Metal);local pane=p(hall,"Skylight",V(15.65,.10,5.66),V(x,11.04,z+2.95),C(132,176,190),Enum.Material.Glass);pane.Transparency=.44;pane.CastShadow=false
 local strip=p(hall,"CeilingPractical",V(5.3,.09,.14),V(x,10.46,z+.12),C(234,235,211),Enum.Material.Neon);strip.CastShadow=false end
end
p(hall,"RearSill",V(32,.55,.38),V(0,.83,17.8),navy,Enum.Material.Metal)
for x=-15,15,5 do local glass=p(hall,"NorthGlass",V(4.7,8.7,.11),V(x,5.25,17.85),C(145,191,204),Enum.Material.Glass);glass.Transparency=.44;glass.CastShadow=false;p(hall,"NorthMullion",V(.24,10.2,.26),V(x-2.4,5.7,17.8),navy,Enum.Material.Metal)end
-- A monumental portal with transit-system signage and visible platform beyond.
local gate=model("GateArchitecture")
for _,x in {-3.12,3.12}do
 p(gate,"GateColumn",V(.44,7.45,.64),V(x,4.18,2.35),navy,Enum.Material.Metal);p(gate,"ColumnHighlight",V(.065,7,.03),V(x-.105,4.18,1.98),steel,Enum.Material.Metal)
 local side=p(gate,"GateSideGlass",V(4.5,6.9,.11),V(x<0 and -5.55 or 5.55,3.94,2.35),C(143,190,202),Enum.Material.Glass);side.Transparency=.51;side.CastShadow=false
 p(gate,"SideTop",V(4.5,.18,.25),V(x<0 and -5.55 or 5.55,7.4,2.35),navy,Enum.Material.Metal)
 p(gate,"SideFoot",V(4.5,.22,.34),V(x<0 and -5.55 or 5.55,.68,2.35),navy,Enum.Material.Metal)
end
p(gate,"Lintel",V(6.65,.50,.65),V(0,7.65,2.35),navy,Enum.Material.Metal)
p(gate,"Track",V(6.25,.18,.28),V(0,.66,2.35),steel,Enum.Material.Metal)
local signPart,sg=sign(gate,"RuleSign",V(6.05,1.04,.19),V(0,8.29,2.08),"PLATFORM  02",navy,C(239,241,228),Enum.NormalId.Front,Vector2.new(1000,180))
local badge,bt=sign(gate,"RouteBadge",V(1.60,.51,.14),V(0,7.55,1.97),"LOCKED",dark,C(255,123,106),nil,Vector2.new(400,100))
local stripe=p(gate,"StateStrip",V(5.9,.095,.09),V(0,7.12,1.94),C(230,77,74),Enum.Material.Neon);stripe.CastShadow=false
local function door(n,x)
 local m,r=root(n,V(.10,.10,.10),V(x,.65,2.35),steel);r.Transparency=1;r.CanCollide=false
 local glass=p(m,"SafetyGlass",V(2.75,6.32,.095),V(x,3.98,2.35),C(136,183,199),Enum.Material.Glass);glass.Transparency=.64;glass.Reflectance=.045;glass.CastShadow=false
 for _,xx in {x-1.38,x+1.38}do p(m,"Stile",V(.12,6.43,.21),V(xx,3.97,2.35),navy,Enum.Material.Metal)end
 for _,y in {.75,7.16}do p(m,"Rail",V(2.88,.17,.21),V(x,y,2.35),navy,Enum.Material.Metal)end
 p(m,"SafetyStripe",V(2.72,.085,.025),V(x,3.42,2.245),C(203,223,221),Enum.Material.Neon)
 local hx=n=="LeftDoor"and x+.87 or x-.87
 local h=p(m,"Grip",V(.13,.90,.15),V(hx,3.29,2.02),steel,Enum.Material.Metal)
 for _,y in {2.87,3.70}do p(m,"GripMount",V(.14,.13,.22),V(hx,y,2.13),steel,Enum.Material.Metal)end
 return m
end
door("LeftDoor",-1.49);door("RightDoor",1.49)
-- Two independent confirmation buttons, actual touch pads flush with gate.
local function pad(n,x)
 local m,r=root(n,V(.08,.08,.08),V(x,2.95,1.92),steel);r.Transparency=1
 p(m,"Mount",V(.88,1.02,.19),V(x,3.45,1.91),navy,Enum.Material.Metal)
 p(m,"Inset",V(.74,.80,.045),V(x,3.47,1.79),C(33,63,80),Enum.Material.SmoothPlastic)
 local button,text=sign(m,"Choice2",V(.61,.49,.06),V(x,3.49,1.75),"02",C(32,67,87),C(231,238,232),nil,Vector2.new(200,150))
 local led=p(m,"LED",V(.38,.055,.045),V(x,3.11,1.73),C(228,76,63),Enum.Material.Neon);led.CastShadow=false
 return m
end
pad("LeftPad",-2.53);pad("RightPad",2.53)
local barrier=model("PlatformFurniture")
for _,x in {-10,10}do
 p(barrier,"BenchSeat",V(4.3,.23,.81),V(x,1.28,-3.7),C(101,125,134),Enum.Material.Metal);p(barrier,"BenchBack",V(4.3,1.0,.13),V(x,1.95,-3.26),navy,Enum.Material.Metal)
 for _,s in {-1,1}do p(barrier,"BenchLeg",V(.13,.73,.64),V(x+s*1.72,.89,-3.71),steel,Enum.Material.Metal)end
 local vending=p(barrier,"TicketKiosk",V(1.25,3.6,.65),V(x-1,2.28,4.6),navy,Enum.Material.Metal)
 sign(barrier,"KioskScreen",V(.92,.62,.07),V(x-1,3.02,4.24),"TICKETS",C(37,85,105),ivory,nil,Vector2.new(300,150))
end
local board,boardText=sign(hall,"DepartureBoard",V(6.5,2.15,.19),V(-9.7,7.65,-8.3),"DEPARTURES\n02  •  NORTH LINE\n08:45   BOARDING",navy,C(168,235,217),nil,Vector2.new(900,300))
local direction=sign(hall,"OverheadPlatform",V(5.5,.72,.15),V(9.4,7.6,-7.8),"←  PLATFORM 02",navy,ivory,nil,Vector2.new(800,140))
-- Rail line and smooth modern train behind glass, unique terminal depth.
local tracks=model("RailPlatform");p(tracks,"RailBed",V(29,.22,4.6),V(0,.62,12.8),C(56,60,65),Enum.Material.Slate)
for _,z in {11.25,14.15}do p(tracks,"TrackRail",V(31,.16,.13),V(0,.82,z),steel,Enum.Material.Metal)end
for i=-13,13 do p(tracks,"Sleeper",V(.36,.14,3.7),V(i*1.05,.70,12.7),C(96,85,72),Enum.Material.Wood)end
p(tracks,"PlatformEdge",V(29,.14,.24),V(0,.58,8.45),C(231,184,69),Enum.Material.SmoothPlastic)
local train,base=root("Train",V(21.5,4.30,3.85),V(0,3.1,12.8),C(170,194,203),Enum.Material.Metal)
p(train,"TrainRoof",V(21.6,.44,3.78),V(0,5.47,12.8),navy,Enum.Material.Metal);p(train,"TrainLower",V(21.6,.55,3.88),V(0,.70,12.8),navy,Enum.Material.Metal)
p(train,"TrainTealStripe",V(21.4,.31,.065),V(0,2.27,10.838),teal,Enum.Material.Metal)
for i=-4,4 do local xx=i*2.35;local w=p(train,"TrainWindow",V(1.89,1.57,.06),V(xx,3.75,10.806),C(65,105,123),Enum.Material.Glass);w.Transparency=.14;w.Reflectance=.06
 p(train,"TrainInteriorWarm",V(1.74,1.34,.02),V(xx,3.75,10.85),C(212,189,138),Enum.Material.Neon);p(train,"TrainMullion",V(.065,1.55,.07),V(xx,3.75,10.77),navy,Enum.Material.Metal)
end
for _,x in {-7.0,7.0}do p(train,"PassengerDoor",V(1.64,3.31,.075),V(x,2.66,10.77),C(120,154,163),Enum.Material.Metal);p(train,"DoorGlass",V(1.33,1.44,.04),V(x,3.46,10.719),C(78,125,143),Enum.Material.Glass)end
sign(train,"LineNumber",V(1.32,.53,.05),V(-9.8,4.94,10.75),"02",navy,C(219,240,203),nil,Vector2.new(300,120))
-- Restrained practical lighting: cool skylight, warm platform glow and a camera-side key.
local function practical(n,pos,col,pow,range,shadows)local q=p(hall,n,V(.12,.12,.12),pos,C(255,255,255));q.Transparency=1;q.CastShadow=false;local l=Instance.new("PointLight",q);l.Color=col;l.Brightness=pow;l.Range=range;l.Shadows=shadows end
practical("GateKey",V(-4.9,6.95,-3.9),C(244,232,213),1.9,23,true)
practical("GateFill",V(5.0,5.85,-2.6),C(152,195,220),.95,21,false)
practical("GateRim",V(1.6,6.88,5.8),C(255,207,146),1.65,24,false)
practical("PlatformPractical",V(0,8.8,9.3),C(240,210,166),1.25,27,false)
-- Supporting rival is same approved native R15 foundation + dynamic head; change only costume and hair tone/fit.
for _,d in F:GetChildren()do if d:IsA("Shirt")or d:IsA("Pants")or d:IsA("ShirtGraphic")then d:Destroy()end end
for _,d in F:GetDescendants()do
 if d:IsA("MeshPart")and(d.Name:find("Torso")or d.Name:find("UpperArm")or d.Name:find("LowerArm")or d.Name:find("UpperLeg")or d.Name:find("LowerLeg"))then d.TextureID="";d.Color=d.Name:find("Leg")and C(46,53,73)or copper
 elseif d:IsA("SpecialMesh")and d.Parent and d.Parent:IsA("BasePart")and d.Parent.Parent and d.Parent.Parent:IsA("Accessory")then d.VertexColor=V(.64,.59,.52)
 elseif d:IsA("BodyColors")then d.TorsoColor3=copper;d.LeftArmColor3=copper;d.RightArmColor3=copper;d.LeftLegColor3=C(46,53,73);d.RightLegColor3=C(46,53,73)end
end
for _,d in F:GetDescendants()do if d:IsA("Accessory")then local h=d:FindFirstChild("Handle");if h then for _,w in h:GetChildren()do if w:IsA("Weld")and w.Name=="AccessoryWeld"then w.C0=CFrame.new(0,-.12,.18)*w.C0 end end end end end
F:SetAttribute("Role","Rival courier / native reaction performer")
-- Environmental passengers are distinct supporting silhouettes, not lead swaps.
local extraFolder=model("Commuters")
for i=1,3 do local m=extraSource:Clone();m.Name="Passenger"..i
 for _,d in m:GetDescendants()do if d:IsA("Script")or d:IsA("LocalScript")then d:Destroy()elseif d:IsA("BasePart")then d.CanCollide=false;d.CanQuery=false;d.Anchored=true end end
 for _,d in m:GetDescendants()do if d:IsA("MeshPart")and(d.Name:find("Torso")or d.Name:find("UpperArm")or d.Name:find("LowerArm"))then d.TextureID="";d.Color=({C(80,124,121),C(97,106,162),C(175,143,78)})[i]end end
 m.Parent=extraFolder;m:ScaleTo(i==3 and .83 or 1.02);m:PivotTo(CF(({ -9,9,-7 })[i],3.15,({-4.2,-2.2,6.2})[i]))
end
extraSource:Destroy()
local luggage,lr=root("Suitcase",V(.71,.89,.44),V(8.6,1.05,-2.1),C(86,116,136),Enum.Material.Metal);p(luggage,"Handle",V(.35,.08,.10),V(8.6,1.65,-2.1),dark,Enum.Material.Metal)
for _,x in {8.39,8.81}do p(luggage,"Wheel",V(.17,.18,.17),V(x,.63,-2.1),dark,Enum.Material.Metal,Enum.PartType.Ball)end
local Lighting=game:GetService("Lighting");Lighting.ClockTime=16.3;Lighting.Brightness=1.8;Lighting.Ambient=C(104,113,126);Lighting.OutdoorAmbient=C(146,155,163);Lighting.ExposureCompensation=-.14;Lighting.GlobalShadows=true;Lighting.ShadowSoftness=.34
for _,q in Lighting:GetChildren()do if q:IsA("ColorCorrectionEffect")or q:IsA("BloomEffect")or q:IsA("DepthOfFieldEffect")or q:IsA("Atmosphere")or q:IsA("SunRaysEffect")then q:Destroy()end end
local cc=Instance.new("ColorCorrectionEffect",Lighting);cc.Name="TransitGrade";cc.Brightness=-.025;cc.Contrast=.14;cc.Saturation=.08;cc.TintColor=C(248,248,255)
local dof=Instance.new("DepthOfFieldEffect",Lighting);dof.Name="TransitLens";dof.NearIntensity=.05;dof.FarIntensity=.13;dof.InFocusRadius=10
local bloom=Instance.new("BloomEffect",Lighting);bloom.Name="TransitPracticalBloom";bloom.Intensity=.12;bloom.Size=14;bloom.Threshold=1.85
L:PivotTo(CFrame.lookAt(V(-1.50,3.05,-.05),V(-1.50,3.05,2.35)));F:PivotTo(CFrame.lookAt(V(1.62,3.20,-.05),V(1.62,3.20,2.35)))
S:SetAttribute("Episode","The Door for Two • proof");return {terminalParts=#E:GetDescendants(),exactHead=L.Head:FindFirstChildWhichIsA("SpecialMesh").MeshId,leadId=L:GetAttribute("AssetID"),rivalFace=F:FindFirstChildWhichIsA("FaceControls",true)~=nil}
