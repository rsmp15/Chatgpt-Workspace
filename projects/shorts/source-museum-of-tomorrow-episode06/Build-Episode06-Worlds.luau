-- All native, original Museum of Tomorrow sets. Build in Episode06 copy only.
local S=workspace.GravityUmbrella; assert(not S:FindFirstChild("Episode06Worlds"))
local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB
local navy=C(27,45,65);local cream=C(241,231,201);local cyan=C(51,145,175);local dark=C(40,49,61);local red=C(206,53,45);local gold=C(241,188,47);local metal=Enum.Material.Metal
local old=S:FindFirstChild("Episode05Worlds");if old then old:Destroy()end
local old2=S:FindFirstChild("TransitProof");local extraSource=old2.Commuters:FindFirstChild("Passenger1"):Clone();old2:Destroy()
for _,m in S:GetChildren()do if m:IsA("Model")and m.Name~="LeadDummy"and m.Name~="Friend"then m:Destroy()end end
local W=Instance.new("Folder",S);W.Name="Episode06Worlds";local A=Instance.new("Folder",S);A.Name="Episode06Props"
local sky=Instance.new("Folder",S);sky.Name="IKTargets"
local function part(p,n,size,pos,c,mat,shape)local q=Instance.new("Part",p);q.Name=n;q.Size=size;q.Position=pos;q.Color=c;q.Material=mat or Enum.Material.SmoothPlastic;q.Shape=shape or Enum.PartType.Block;q.Anchored=true;q.CanCollide=false;q.CanQuery=false;q.CanTouch=false;if math.max(size.X,size.Y,size.Z)<.25 then q.CastShadow=false end;return q end
local function model(p,n,pos)local m=Instance.new("Model",p);m.Name=n;local q=part(m,"Root",V(.08,.08,.08),pos,navy);q.Transparency=1;q.CastShadow=false;m.PrimaryPart=q;return m end
local function cyl(p,n,size,pos,c,mat)return part(p,n,size,pos,c,mat,Enum.PartType.Cylinder)end
local function vertical(p,n,h,r,pos,c,mat)local q=cyl(p,n,V(h,r*2,r*2),pos,c,mat);q.CFrame*=CFrame.Angles(0,0,math.pi/2);return q end
local function ball(p,n,size,pos,c,mat)return part(p,n,size,pos,c,mat,Enum.PartType.Ball)end
local function sign(p,n,pos,size,txt,bg,fg,sz)local q=part(p,n,size,pos,bg or navy);local s=Instance.new("SurfaceGui",q);s.Name="Display";s.Face=Enum.NormalId.Front;s.SizingMode=Enum.SurfaceGuiSizingMode.FixedSize;s.CanvasSize=Vector2.new(800,200);s.LightInfluence=.12;local l=Instance.new("TextLabel",s);l.Name="Text";l.Size=UDim2.fromScale(1,1);l.BackgroundTransparency=1;l.Text=txt;l.TextColor3=fg or cream;l.Font=Enum.Font.GothamBold;l.TextScaled=true;return q end
local function beam(p,n,a,b,w,c,mat)local d=b-a;local q=part(p,n,V(w,w,d.Magnitude),(a+b)*.5,c,mat);q.CFrame=CF((a+b)*.5,b);return q end
local function light(p,n,pos,color,b,r)local q=part(p,n,V(.1,.1,.1),pos,cream);q.Transparency=1;local l=Instance.new("PointLight",q);l.Color=color;l.Brightness=b;l.Range=r end
local function tree(p,pos,s,c)
 vertical(p,"Trunk",2.5*s,.2*s,pos+V(0,1.25*s,0),C(99,70,44),Enum.Material.Wood)
 for _,o in ipairs{V(0,3.2,0),V(.7,2.7,0),V(-.7,2.7,.2),V(0,2.8,-.65)}do ball(p,"Foliage",V(1.8,1.8,1.8)*s,pos+o*s,c or C(56,133,72),Enum.Material.Grass)end
end
local function stage(n,k,floorColor,wallColor,label,interior)
 local m=Instance.new("Folder",W);m.Name=n;local O=V(k*120,0,0);m:SetAttribute("Offset",O)
 part(m,"Ground",V(42,.5,44),O+V(0,.26,0),floorColor,interior and Enum.Material.Marble or Enum.Material.Concrete)
 for i=-18,18,3 do for j=-18,18,3 do part(m,"Tile",V(2.96,.055,2.96),O+V(i,.53,j),((i+j)%6==0)and floorColor:Lerp(cream,.10)or floorColor,interior and Enum.Material.Marble or Enum.Material.Slate)end end
 if interior then
  part(m,"BackWall",V(41,10,.5),O+V(0,5.5,18),wallColor,Enum.Material.Concrete)
  for x=-17,17,5.6 do part(m,"Column",V(.72,10,.72),O+V(x,5.5,17.6),cream,Enum.Material.Marble);part(m,"CeilingLight",V(2.2,.12,.7),O+V(x,8.5,4),cream,Enum.Material.Neon);light(m,"Practical",O+V(x,8.3,3),C(255,240,203),1.8,16)end
  for _,x in {-20,20}do part(m,"SideWall",V(.5,8,28),O+V(x,4.5,4),wallColor,Enum.Material.Concrete)end
 else
  for i=-3,3 do local x=i*6.6;local h=8+(i*i%4)*2;part(m,"DistantBuilding",V(5.8,h,4),O+V(x,h/2+.53,22),wallColor:Lerp(cyan,(i+3)*.06),Enum.Material.Concrete)
   for y=2,h-1,2.3 do for dx=-1.7,1.7,1.7 do part(m,"Window",V(.7,1.15,.07),O+V(x+dx,y,19.96),C(110,164,190),Enum.Material.Glass)end end end
  for _,x in {-17,17}do for z=-13,12,8 do tree(m,O+V(x,.55,z),1.15,wallColor:Lerp(C(55,150,75),.7))end end
 end
 local board=sign(m,"Location",O+V(0,6.1,8.4),V(8,.95,.18),label,navy,cream)
 local e=Instance.new("Folder",m);e.Name="Extras"
 local function extra(n,x,z,color)local d=extraSource:Clone();d.Name=n;for _,q in d:GetDescendants()do if q:IsA("Script")or q:IsA("LocalScript")then q:Destroy()elseif q:IsA("BasePart")then q.CanCollide=false;q.CanQuery=false;q.Anchored=(q.Name=="HumanoidRootPart")end;if q:IsA("MeshPart")and (q.Name:find("Torso")or q.Name:find("UpperArm")or q.Name:find("LowerArm"))then q.TextureID="";q.Color=color end end;d.Parent=e;d:PivotTo(CF(O+V(x,3.55,z)));return d end
 extra("VisitorA",-8,5,wallColor:Lerp(red,.3));extra("VisitorB",8,6,wallColor:Lerp(cyan,.4))
 return m,O
end
local function trophy(parent,n,pos)
 local m=model(parent,n,pos);part(m,"Base",V(.95,.20,.75),pos+V(0,.1,0),dark,metal);vertical(m,"Stem",.55,.15,pos+V(0,.53,0),gold,metal);vertical(m,"Foot",.16,.41,pos+V(0,.26,0),gold,metal)
 vertical(m,"CupBottom",.25,.42,pos+V(0,.81,0),gold,metal);vertical(m,"Cup",.56,.57,pos+V(0,1.12,0),gold,metal);vertical(m,"Rim",.11,.64,pos+V(0,1.45,0),cream,metal)
 for _,s in {-1,1}do for i=0,5 do local a=i/6*math.pi;local b=(i+1)/6*math.pi;beam(m,"Handle",pos+V(s*(.48+.30*math.sin(a)),.89+.52*i/6,0),pos+V(s*(.48+.30*math.sin(b)),.89+.52*(i+1)/6,0),.11,gold,metal)end end
 local plate=sign(m,"Nameplate",pos+V(0,.16,-.385),V(.74,.20,.04),"KITE",dark,gold);return m
end
local museum,O=stage("Museum",0,C(79,93,110),C(41,60,81),"MUSEUM OF TOMORROW",true)
for _,x in {-8,8}do for z=1,12,5 do part(museum,"Plinth",V(2,1.8,2),O+V(x,1.45,z),dark,Enum.Material.Marble);local orb=ball(museum,"Exhibit",V(1.1,1.1,1.1),O+V(x,3.02,z),C(121,176,200),Enum.Material.Glass);orb.Transparency=.22;part(museum,"ExhibitLED",V(1.8,.08,1.8),O+V(x,2.36,z),cyan,Enum.Material.Neon)end end
part(museum,"MainPlinth",V(4.8,1.8,3.1),O+V(0,1.45,2.1),navy,Enum.Material.Marble);part(museum,"PlinthTop",V(4.9,.13,3.2),O+V(0,2.42,2.1),C(103,125,146),metal)
local glass=part(museum,"DisplayBack",V(4.75,2,.12),O+V(0,3.48,3.6),cyan,Enum.Material.Glass);glass.Transparency=.78
for _,x in {-2.37,2.37}do local q=part(museum,"DisplaySide",V(.12,2,3.1),O+V(x,3.48,2.1),cyan,Enum.Material.Glass);q.Transparency=.85 end
sign(museum,"FutureLabel",O+V(0,1.6,.51),V(3.8,.65,.10),"TOMORROW",navy,cream);light(museum,"TrophySpot",O+V(0,4.7,1),C(111,230,252),4,10)
local broken=trophy(museum,"BrokenTrophy",O+V(-.55,2.48,1.7));broken:PivotTo(broken:GetPivot()*CFrame.Angles(0,0,.45));part(broken,"Crack",V(.075,.55,.045),O+V(-.39,3.59,1.12),dark)
local workshop,B=stage("Workshop",1,C(104,99,91),C(104,70,48),"FESTIVAL WORKSHOP",true)
for _,x in {-8,8}do for z=1,9,4 do part(workshop,"Bench",V(4,1.6,1.9),B+V(x,1.36,z),C(124,78,41),Enum.Material.WoodPlanks);part(workshop,"BenchTop",V(4.2,.15,2),B+V(x,2.23,z),cream,Enum.Material.Wood);for i=-1,1 do part(workshop,"Toolbox",V(.85,.48,.6),B+V(x+i*1.1,2.55,z),i==0 and red or cyan,metal)end end end
for i=0,7 do local q=cyl(workshop,"SpareWheel",V(.22,1.05,1.05),B+V(-12+(i%4)*1.25,1.1+math.floor(i/4)*1.22,8),dark,Enum.Material.Rubber);q.CFrame*=CFrame.Angles(0,math.pi/2,0)end
local school,F=stage("School",2,C(161,171,154),C(132,158,184),"SCHOOL REHEARSAL",false)
for _,x in {-12,12}do for z=-6,8,4 do part(school,"Bench",V(3.2,.24,.9),F+V(x,1.06,z),C(74,107,141),Enum.Material.Wood);part(school,"BenchLeg",V(2.7,.56,.18),F+V(x,.8,z),dark,metal)end end
for _,x in {-3.0,3.0}do vertical(school,"FlagPole",6,.075,F+V(x,3.53,1),cream,metal);part(school,"Flag",V(1.35,.88,.07),F+V(x+.65,5.5,1),x<0 and red or cyan,Enum.Material.Fabric)end
local ribbon=model(school,"Ribbon",F+V(0,0,0));for i=0,8 do local z=math.sin(i*.9)*.65;part(ribbon,"Strip"..i,V(.83,.12,.12),F+V(-3.1+i*.76,3.4+math.sin(i*.8)*.42,z),C(239,77,147),Enum.Material.Fabric)end
local garden,G=stage("Greenhouse",3,C(105,131,101),C(78,143,113),"COMMUNITY GREENHOUSE",false)
for _,x in {-9,9}do for z=-5,7,3 do local p=vertical(garden,"Planter",.95,.65,G+V(x,1.05,z),C(163,99,54),Enum.Material.Brick);for i=0,5 do local a=i*math.pi/3;ball(garden,"PlantLeaf",V(.75,1.2,.42),G+V(x+math.cos(a)*.3,2+math.sin(a)*.1,z+math.sin(a)*.3),C(64,151,72),Enum.Material.Grass)end;ball(garden,"Bloom",V(.62,.42,.62),G+V(x,2.55,z),C(245,150+(z%3)*30,80))end end
for i=-3,3 do local x=i*4;beam(garden,"GreenhouseRib",G+V(x,.55,10),G+V(x,6,10),.16,cream,metal);beam(garden,"RoofRib",G+V(x,6,10),G+V(x,7.5,0),.16,cream,metal);beam(garden,"RoofRib",G+V(x,7.5,0),G+V(x,6,-10),.16,cream,metal)end
local pot=model(garden,"GiantPot",G+V(0,.55,1));vertical(pot,"Pot",1.25,.73,G+V(0,1.18,1),C(162,88,49),Enum.Material.Brick);vertical(pot,"Rim",.17,.83,G+V(0,1.86,1),C(186,103,55),Enum.Material.Brick);vertical(pot,"Soil",.06,.72,G+V(0,1.95,1),C(72,53,37));for i=0,5 do local a=i*math.pi/3;ball(pot,"Leaf",V(.83,1.2,.55),G+V(math.cos(a)*.4,2.46,1+math.sin(a)*.4),C(53,137,73))end;ball(pot,"HugeFlower",V(1.15,.75,1.15),G+V(0,3.17,1),C(241,182,55))
local weather,Q=stage("Weather",4,C(88,115,133),C(75,94,124),"WEATHER OBSERVATORY",false)
for _,x in {-10,10}do part(weather,"WalledTower",V(4,7.5,4),Q+V(x,4.32,7),cream,Enum.Material.Concrete);ball(weather,"RadarDome",V(4.1,2.7,4.1),Q+V(x,8.14,7),C(122,168,179),Enum.Material.Metal)end
local wind=model(weather,"WindIndicator",Q+V(0,4.4,2));vertical(weather,"WindPole",4,.12,Q+V(0,2.55,2),cream,metal);beam(wind,"Arrow",Q+V(-1.55,4.4,2),Q+V(1.55,4.4,2),.21,red,metal);part(wind,"TailFin",V(.30,.82,.09),Q+V(-1.40,4.75,2),red,metal);for i=0,2 do local q=part(wind,"Arrowhead",V(.75-i*.21,.14,.13),Q+V(1.34+i*.15,4.4+(i==1 and .13 or 0),2),gold,metal)end
sign(weather,"Forecast",Q+V(0,2.25,1.4),V(3.9,.72,.12),"RAIN  12:00",navy,gold)
local plaza,P=stage("Square",5,C(129,139,146),C(152,130,117),"FESTIVAL SQUARE",false)
local puddle=part(plaza,"Puddle",V(9,.065,7),P+V(0,.62,1),C(75,154,195),Enum.Material.Glass);puddle.Transparency=.38
local drain=part(plaza,"Drain",V(1.25,.07,1.25),P+V(2,.65,1),dark,metal);for i=0,5 do part(plaza,"DrainSlat",V(.075,.08,1.1),P+V(1.5+i*.2,.71,1),cream,metal)end
local planter=model(plaza,"Planter",P+V(2,0,1));part(planter,"Box",V(2.2,1,1.25),P+V(2,1.06,1),C(150,91,53),Enum.Material.WoodPlanks);for i=0,4 do ball(planter,"Shrub",V(.65,.75,.55),P+V(1.18+i*.41,1.75,1),C(58,130,61))end
for _,x in {-9,9}do vertical(plaza,"LampPole",5,.1,P+V(x,3.05,4),dark,metal);ball(plaza,"Lamp",V(.6,.6,.6),P+V(x,5.68,4),cream,Enum.Material.Neon)end
local festival,T=stage("Stage",6,C(121,104,151),C(98,72,142),"TOMORROW FESTIVAL",false)
part(festival,"Platform",V(12,.25,7),T+V(0,.64,2.3),C(82,57,108),Enum.Material.WoodPlanks)
for _,x in {-6,6}do beam(festival,"Truss",T+V(x,.76,5.9),T+V(x,7,5.9),.38,metal and dark,metal);for i=0,4 do part(festival,"StageLight",V(.55,.58,.7),T+V(x,6.5-i*1.2,5.55),i%2==0 and gold or cyan,Enum.Material.Neon)end end
beam(festival,"Truss",T+V(-6,7,5.9),T+V(6,7,5.9),.4,dark,metal)
for i=0,12 do local x=-5.5+i*.92;part(festival,"Backdrop",V(.9,4.7,.13),T+V(x,3.23,6.2),i%2==0 and C(116,65,151)or C(152,78,140),Enum.Material.Fabric)end
for i=0,5 do ball(festival,"ConfettiOrb",V(.12,.12,.12),T+V(-2+i*.8,4.5,3.5),i%2==0 and gold or cyan,Enum.Material.Neon)end
-- The recurring prop is a single cart, wheel, star, forecast, cover and trophy.
local cart=model(A,"Cart",V(0,0,0));part(cart,"Bed",V(2.9,.34,3.1),V(0,.94,0),C(52,132,171),metal);part(cart,"Deck",V(2.6,.09,2.85),V(0,1.16,0),cream,Enum.Material.WoodPlanks)
for _,x in {-1.52,1.52}do for _,z in {-1.02,1.02}do local w=cyl(cart,(x>0 and z>0)and "BadWheel"or "Wheel",V(.23,.92,.92),V(x,.73,z),dark,Enum.Material.Rubber);local hub=cyl(cart,(x>0 and z>0)and "BadHub"or "Hub",V(.28,.52,.52),V(x,.73,z),red,metal);for i=0,3 do local a=i*math.pi/2;local s=part(cart,(x>0 and z>0)and "BadSpoke"or "Spoke",V(.30,.055,.42),V(x,.73,z),cream,metal);s.CFrame*=CFrame.Angles(a,0,0)end end end
for _,x in {-1.27,1.27}do beam(cart,"Handle",V(x,1.10,-1.3),V(x,2.20,-2.12),.12,dark,metal);beam(cart,"Grip",V(x-.24,2.20,-2.12),V(x+.24,2.20,-2.12),.16,cream,Enum.Material.Rubber)end
part(cart,"Front",V(2.66,1,.12),V(0,1.70,1.44),cyan,metal);part(cart,"Socket",V(.70,.70,.15),V(0,1.75,1.54),dark,metal)
for _,x in {-1.05,1.05}do local l=part(cart,"CartLamp",V(.34,.34,.16),V(x,1.68,1.53),gold,Enum.Material.Neon);l.CastShadow=false end
sign(cart,"CartLogo",V(0,1.43,-1.48),V(2.32,.53,.06),"TOMORROW CART",navy,cream)
local wheel=model(A,"RedWheel",V(0,0,0));cyl(wheel,"Tire",V(.23,.92,.92),V(0,0,0),dark,Enum.Material.Rubber);cyl(wheel,"Hub",V(.29,.53,.53),V(0,0,0),red,metal);for i=0,3 do local q=part(wheel,"Spoke",V(.30,.055,.41),V(0,0,0),cream,metal);q.CFrame*=CFrame.Angles(i*math.pi/2,0,0)end
local star=model(A,"GoldenStar",V(0,0,0));for i=0,4 do local a=i*math.pi*2/5;local q=part(star,"Point",V(.22,.54,.14),V(math.sin(a)*.20,math.cos(a)*.20,0),gold,metal);q.CFrame*=CFrame.Angles(0,0,-a)end;ball(star,"Center",V(.36,.36,.18),V(0,0,0),gold,metal)
local cover=model(A,"BlueCover",V(0,0,0));for i=0,6 do local q=part(cover,"Fold",V(.44,.09,3.15),V(-1.32+i*.44,.07*math.sin(i),0),C(59,132,210),Enum.Material.Fabric)end
local note=sign(A,"ForecastNote",V(0,0,0),V(1.25,.72,.08),"RAIN AT 12:00",cream,navy)
local prize=trophy(A,"Trophy",V(0,0,0))
local rain=Instance.new("Folder",plaza);rain.Name="Rain";for i=1,38 do local q=part(rain,"Raindrop",V(.035,.62,.035),P+V((i*2.37)%13-6,6,(i*3.17)%13-6),C(178,218,244),Enum.Material.Neon);q.Transparency=.22;q.CastShadow=false end
extraSource:Destroy()
-- Park all sets in ReplicatedStorage between visits; only active set rendered.
W.Parent=game:GetService("ReplicatedStorage")
return {sets=7,parts=#W:GetDescendants(),props=#A:GetDescendants(),cast={S.LeadDummy:GetAttribute("AssetID"),S.Friend.Name}}


