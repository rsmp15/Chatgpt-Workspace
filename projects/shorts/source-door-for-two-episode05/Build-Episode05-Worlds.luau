-- Episode 05: original modular native film sets. Existing approved cast/terminal preserved.
local S=workspace.GravityUmbrella;local E=S.TransitProof;local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB
local old=S:FindFirstChild("Episode05Worlds");assert(not old,"Build only in new place")
local W=Instance.new("Folder",S);W.Name="Episode05Worlds"
local navy=C(30,43,61);local teal=C(40,143,152);local cream=C(232,222,190);local steel=C(126,147,157);local dark=C(25,37,48)
local function folder(n,off)local m=Instance.new("Folder",W);m.Name=n;m:SetAttribute("Offset",off);return m,off end
local function part(parent,n,size,pos,color,mat,shape)
 local q=Instance.new("Part",parent);q.Name=n;q.Size=size;q.Position=pos;q.Color=color;q.Material=mat or Enum.Material.SmoothPlastic;q.Shape=shape or Enum.PartType.Block;q.Anchored=true;q.CanCollide=false;q.CanQuery=false;q.CanTouch=false
 if math.max(size.X,size.Y,size.Z)<.25 then q.CastShadow=false end;return q
end
local function model(parent,n,pos)local m=Instance.new("Model",parent);m.Name=n;local q=part(m,"Root",V(.08,.08,.08),pos,navy);q.Transparency=1;q.CastShadow=false;m.PrimaryPart=q;return m end
local function makeText(q,txt,color,sz,font)
 local sg=Instance.new("SurfaceGui",q);sg.Name="Display";sg.Face=Enum.NormalId.Front;sg.SizingMode=Enum.SurfaceGuiSizingMode.FixedSize;sg.CanvasSize=V(1,1,1) and Vector2.new(700,180);sg.LightInfluence=.18
 local l=Instance.new("TextLabel",sg);l.Name="Text";l.Size=UDim2.fromScale(1,1);l.BackgroundTransparency=1;l.Text=txt;l.TextColor3=color or cream;l.TextSize=sz or 46;l.Font=font or Enum.Font.GothamBold
 return l
end
local function sign(parent,n,size,pos,txt,bg,fg,sz)local q=part(parent,n,size,pos,bg or navy);makeText(q,txt,fg,sz);return q end
local function cylinder(parent,n,size,pos,col,mat)
 local q=part(parent,n,size,pos,col,mat,Enum.PartType.Cylinder);return q
end
local function ball(parent,n,size,pos,col,mat)return part(parent,n,size,pos,col,mat,Enum.PartType.Ball)end
local function light(parent,n,pos,col,b,r)local p=part(parent,n,V(.1,.1,.1),pos,cream);p.Transparency=1;p.CastShadow=false;local l=Instance.new("PointLight",p);l.Color=col;l.Brightness=b;l.Range=r;l.Shadows=false end
local function tree(parent,n,pos,s,c)
 local m=model(parent,n,pos);local tr=cylinder(m,"Trunk",V(3.1,.42,.42)*s,pos+V(0,1.6*s,0),C(101,76,47),Enum.Material.Wood);tr.CFrame*=CFrame.Angles(0,0,math.pi/2)
 for i,o in ipairs{V(-.7,3.4,0),V(.8,3.4,.2),V(0,4.2,0),V(0,3.25,.8),V(0,3.4,-.7)}do ball(m,"Canopy",V(2.1,2.1,2.1)*s,pos+o*s,c or C(76,137,76),Enum.Material.Grass)end;return m
end
local function gate(parent,off,z,label,col)
 local m=model(parent,"ShortcutGate",off+V(0,0,z));local center=off+V(0,0,z);col=col or navy
 for _,x in {-3.15,3.15}do part(m,"Post",V(.50,6.9,.60),center+V(x,3.95,0),col,Enum.Material.Metal);local l=part(m,"PostLight",V(.12,5.6,.06),center+V(x,3.80,-.34),teal,Enum.Material.Neon);l.CastShadow=false end
 part(m,"Lintel",V(6.75,.52,.64),center+V(0,7.34,0),col,Enum.Material.Metal)
 sign(m,"Destination",V(6.15,.95,.21),center+V(0,7.97,-.35),label,col,cream,57)
 local st=sign(m,"State",V(2.65,.42,.18),center+V(0,6.85,-.37),"CHOOSE TOGETHER",dark,cream,39)
 local led=part(m,"GateLED",V(5.85,.09,.07),center+V(0,6.55,-.36),C(240,149,48),Enum.Material.Neon);led.CastShadow=false
 for _,side in {-1,1}do local d=model(m,side==-1 and "LeftLeaf"or"RightLeaf",center+V(side*1.50,0,0));local glass=part(d,"Glass",V(2.85,5.77,.09),center+V(side*1.50,3.69,0),C(92,168,177),Enum.Material.Glass);glass.Transparency=.87;glass.CastShadow=false
 for _,x in {side*1.5-1.44,side*1.5+1.44}do part(d,"Stile",V(.10,5.80,.16),center+V(x,3.69,0),col,Enum.Material.Metal)end
 part(d,"BottomRail",V(2.88,.14,.20),center+V(side*1.5,.79,0),col,Enum.Material.Metal)
 local p=part(m,side==-1 and "LeftPad"or "RightPad",V(.78,.67,.15),center+V(side*2.53,3.54,-.43),C(35,82,94),Enum.Material.SmoothPlastic);makeText(p,"GO",cream,68)
 end;return m
end
local function pedestrian(parent,off,n,col,pos)
 local source=E.Commuters:FindFirstChild("Passenger1")or S.Friend;local m=source:Clone();m.Name=n;for _,d in m:GetDescendants()do if d:IsA("Script")or d:IsA("LocalScript")then d:Destroy()elseif d:IsA("BasePart")then d.CanCollide=false;d.CanQuery=false;d.Anchored=(d.Name=="HumanoidRootPart")end;if d:IsA("MeshPart")and (d.Name:find("Torso")or d.Name:find("UpperArm")or d.Name:find("LowerArm"))then d.TextureID="";d.Color=col end end;m.Parent=parent;m:PivotTo(CF(off+pos));return m
end
-- Counter and departure board inside the already-approved terminal stage.
local counter=model(E,"TicketCounter",V(-5,0,-3.8));part(counter,"Body",V(3,2.30,1.35),V(-5,1.73,-3.8),navy,Enum.Material.Metal);part(counter,"Top",V(3.22,.21,1.6),V(-5,2.97,-3.8),steel,Enum.Material.Marble)
sign(counter,"CounterSign",V(3.0,.55,.10),V(-5,4.18,-3.1),"TICKETS",navy,cream,66)
local timer=sign(E.TerminalArchitecture,"DepartureCountdown",V(3.4,.70,.18),V(-4.45,6.86,2.02),"LAST TRAIN  00:90",navy,C(247,201,94),47)
local market,O=folder("Market",V(100,0,0));local function M(x,y,z)return O+V(x,y,z)end
part(market,"Ground",V(34,.45,41),M(0,.24,1),C(161,125,83),Enum.Material.Cobblestone)
for x=-15,15,3 do for z=-17,16,3 do part(market,"Paver",V(2.96,.075,2.96),M(x,.49,z),((x+z)%6==0)and C(174,143,111)or C(145,121,98),Enum.Material.Slate)end end
for _,side in {-1,1}do for i=0,4 do local z=-14+i*6.4;local color=({C(192,128,99),C(204,170,108),C(120,159,149),C(211,183,141),C(180,127,105)})[i+1]
 local shop=model(market,"Shop"..side.."_"..i,M(side*13,0,z));part(shop,"Wall",V(4.8,6.3,6.0),M(side*14,3.58,z),color,Enum.Material.Brick)
 local x=side*11.52;local door=part(shop,"Door",V(.13,2.75,1.38),M(x,1.95,z-.78),C(71,67,61),Enum.Material.WoodPlanks)
 for _,zz in {z+1.35,z-2.15}do local w=part(shop,"DisplayWindow",V(.14,2.25,1.30),M(x,2.86,zz),C(50,83,97),Enum.Material.Glass);w.Transparency=.18 end
 part(shop,"Cornice",V(.34,.24,6.0),M(x,6.45,z),cream,Enum.Material.SmoothPlastic)
 for j=0,5 do local aw=part(shop,"Awning",V(1.75,.18,.93),M(side*10.80,4.05,z-2.35+j*.93),j%2==0 and C(226,227,209)or color,Enum.Material.Fabric);aw.CFrame*=CFrame.Angles(0,0,side*.14)end
 end end
sign(market,"MarketBanner",V(7,.8,.14),M(0,7.25,-8.0),"CLOVER MARKET",C(101,64,50),cream,65)
for _,x in {-7.5,7.5}do for i=1,3 do local z=-9+(i-1)*6;local stand=model(market,"Stall"..x.."_"..i,M(x,0,z));part(stand,"Counter",V(3.0,1.2,1.65),M(x,1.13,z),C(121,73,42),Enum.Material.WoodPlanks)
 for _,dx in {-1.3,1.3}do for _,dz in {-.68,.68}do part(stand,"Leg",V(.12,3.5,.12),M(x+dx,2.28,z+dz),navy,Enum.Material.Wood)end end
 for j=0,4 do part(stand,"Canopy",V(.64,.19,2.1),M(x-1.28+j*.64,4.02,z),j%2==0 and C(236,198,104)or C(168,71,58),Enum.Material.Fabric)end
 for j=0,11 do local c=i==1 and C(242,117,45)or i==2 and C(98,166,85)or C(218,74,68);ball(stand,"Produce",V(.38,.38,.38),M(x-1.12+(j%6)*.43,1.91,z-.40+math.floor(j/6)*.42),c)end end end
for _,x in {-11,11}do tree(market,"MarketTree",M(x,.53,10),.85,C(93,132,70))end
local cart=model(market,"FruitCart",M(0,0,0));part(cart,"Deck",V(2.4,.27,2.4),M(0,1.16,0),C(135,80,46),Enum.Material.WoodPlanks)
for _,x in {-1.12,1.12}do part(cart,"SideRail",V(.16,.60,2.4),M(x,1.55,0),C(163,103,58),Enum.Material.Wood)
 for _,z in {-.78,.78}do local wheel=cylinder(cart,"Wheel",V(.25,.82,.82),M(x,0.85,z),dark,Enum.Material.Rubber);wheel.CFrame*=CFrame.Angles(0,0,0);ball(cart,"Hub",V(.27,.30,.30),M(x+(x>0 and .13 or -.13),.85,z),steel)end end
for _,x in {-.83,.83}do part(cart,"HandlePost",V(.17,1.48,.17),M(x,1.85,-1.28),steel,Enum.Material.Metal)end
part(cart,"Handle",V(1.75,.16,.16),M(0,2.52,-1.28),steel,Enum.Material.Metal)
for i=1,10 do ball(cart,"Orange",V(.43,.43,.43),M(-.78+(i%5)*.38,1.55,-.4+math.floor((i-1)/5)*.65),C(240,112,32))end
for i=1,4 do ball(market,"LooseFruit"..i,V(.44,.44,.44),M(-1.3+i*.55,.79,1.2),C(237,116,24))end
local basket=model(market,"FlowerBasket",M(3.7,0,4.3));part(basket,"Bottom",V(1.55,.17,1.24),M(3.7,.77,4.3),C(161,111,60),Enum.Material.Wood)
for _,x in {-1,1}do part(basket,"Side",V(.13,.58,1.24),M(3.7+x*.73,1.04,4.3),C(177,122,64),Enum.Material.WoodPlanks);part(basket,"End",V(1.43,.58,.13),M(3.7,1.04,4.3+x*.58),C(177,122,64),Enum.Material.WoodPlanks)end
for i=1,7 do local x=3.7-.55+(i%4)*.35;local z=4.1+math.floor(i/4)*.40;part(basket,"Stem",V(.05,.52,.05),M(x,1.36,z),C(65,126,58));ball(basket,"Flower",V(.28,.25,.28),M(x,1.66,z),({C(239,115,106),C(240,204,96),C(176,130,209)})[i%3+1])end
gate(market,O,8.3,"PARK SHORTCUT",C(98,74,55));local marketPeople=Instance.new("Folder",market);marketPeople.Name="Extras";pedestrian(marketPeople,O,"Vendor",C(104,132,81),V(7,3.25,-4));pedestrian(marketPeople,O,"Shopper",C(115,117,160),V(-8.0,3.25,2))
-- Green city park, separate fountain and rescue plank.
local park,O2=folder("Park",V(210,0,0));local function P(x,y,z)return O2+V(x,y,z)end
part(park,"Lawn",V(35,.45,39),P(0,.24,0),C(94,142,77),Enum.Material.Grass)
part(park,"GardenPath",V(8,.10,34),P(-6,.52,0),C(173,166,146),Enum.Material.Cobblestone);part(park,"CrossPath",V(29,.10,4.0),P(0,.52,7.5),C(180,169,151),Enum.Material.Cobblestone)
for x=-14,14,7 do for _,z in {-14,13}do tree(park,"Oak",P(x,.53,z),1.0+(x%3)*.06,C(73,132+(x%3)*8,73))end end
for _,x in {-13,13}do for z=-7,7,7 do tree(park,"PathTree",P(x,.53,z),.88,C(61,116,72))end end
local fountain=model(park,"Fountain",P(0,0,1.5))
local pool=part(fountain,"Water",V(7.6,.10,5.5),P(0,.90,1.6),C(73,166,191),Enum.Material.Glass);pool.Transparency=.28;pool.CastShadow=false
for _,x in {-3.85,3.85}do part(fountain,"StoneEdge",V(.40,.80,5.9),P(x,1.10,1.6),C(194,188,170),Enum.Material.Marble)end
for _,z in {-1.18,4.38}do part(fountain,"StoneEdge",V(8.0,.80,.44),P(0,1.1,z),C(194,188,170),Enum.Material.Marble)end
part(fountain,"Island",V(1.2,.90,1.2),P(.1,1.20,2.00),C(211,204,189),Enum.Material.Marble)
local jet=part(fountain,"Jet",V(.15,2.55,.15),P(.1,2.5,2.0),C(162,226,235),Enum.Material.Glass);jet.Transparency=.42;jet.CastShadow=false
for i=1,6 do local a=i*math.pi/3;local dr=ball(fountain,"WaterDrop",V(.2,.35,.2),P(.1+math.cos(a)*1.3,2.0,2+math.sin(a)*1.2),C(143,210,232),Enum.Material.Glass);dr.Transparency=.22;dr.CastShadow=false end
local plank=model(park,"RescuePlank",P(-4.6,0,1.90));part(plank,"Board",V(4.65,.17,.82),P(-4.6,1.08,1.90),C(142,97,58),Enum.Material.WoodPlanks);for _,x in {-.9,.9}do part(plank,"Brace",V(.12,.08,.85),P(-4.6+x,1.18,1.90),steel,Enum.Material.Metal)end
for _,x in {-9,9}do for _,z in {-4,5}do local b=model(park,"Bench",P(x,0,z));part(b,"Seat",V(3.1,.23,.81),P(x,1.28,z),C(125,92,56),Enum.Material.WoodPlanks);part(b,"Back",V(3.1,1.0,.15),P(x,1.93,z+.32),C(125,92,56),Enum.Material.WoodPlanks)
 for _,dx in {-1.2,1.2}do part(b,"Leg",V(.15,.75,.62),P(x+dx,.92,z),navy,Enum.Material.Metal)end end end
for i=1,20 do local x=-12+(i%10)*2.2;local z=i<11 and -9 or 10;ball(park,"LowShrub",V(1.8,1.3,1.6),P(x,1.03,z),C(71,127,62),Enum.Material.Grass);for j=1,3 do ball(park,"Blossom",V(.18,.22,.18),P(x-.5+j*.33,1.62,z),j%2==0 and C(240,168,87)or C(224,110,146))end end
gate(park,O2,8.4,"ROOFTOP SHORTCUT",C(62,107,88));local parkPeople=Instance.new("Folder",park);parkPeople.Name="Extras";pedestrian(parkPeople,O2,"Walker",C(96,156,160),V(-8,3.25,-5));pedestrian(parkPeople,O2,"Gardener",C(157,114,57),V(9,3.25,5))
-- Roof: distinct industrial landmark, wind turbines and skyscraper backdrop.
local roof,O3=folder("Roof",V(320,0,0));local function R(x,y,z)return O3+V(x,y,z)end
part(roof,"Deck",V(33,.50,35),R(0,.25,0),C(112,120,133),Enum.Material.Metal)
for _,x in {-15,15}do part(roof,"Parapet",V(.48,1.22,33),R(x,1.16,0),C(60,77,94),Enum.Material.Metal);part(roof,"Rail",V(.13,.13,33),R(x,2.02,0),steel,Enum.Material.Metal)end
for _,z in {-16,16}do part(roof,"Parapet",V(30,1.22,.48),R(0,1.16,z),C(60,77,94),Enum.Material.Metal);part(roof,"Rail",V(30,.13,.13),R(0,2.02,z),steel,Enum.Material.Metal)end
for i=1,10 do local x=-25+(i-1)*5.5;local h=8+(i%4)*3.8;local z=24+(i%3)*4;part(roof,"Skyline",V(4.5,h,4.4),R(x,h*.5-2,z),({C(100,119,142),C(128,143,154),C(79,101,123)})[i%3+1],Enum.Material.Concrete)
 for j=1,math.floor(h/2.3)do for dx=-1,1,2 do part(roof,"Window",V(1.3,.77,.06),R(x+dx*.9,j*2.2-1,z-2.22),C(183,206,220),Enum.Material.Glass)end end end
for _,x in {-10,10}do for _,z in {-8,8}do part(roof,"Vent",V(2.8,1.12,2.0),R(x,1.1,z),steel,Enum.Material.Metal);for j=1,5 do part(roof,"VentSlat",V(2.55,.05,.23),R(x,1.68,z-.78+j*.25),navy,Enum.Material.Metal)end end end
local function wind(parent,n,x,z,height,blade)
 part(parent,n.."Mast",V(.45,height,.50),R(x,.53+height/2,z),C(190,201,201),Enum.Material.Metal)
 local rot=model(parent,n,R(x,.53+height,z-.34));ball(rot,"Hub",V(.73,.73,.50),R(x,.53+height,z-.34),C(211,220,214),Enum.Material.Metal)
 for i=0,2 do local a=i*math.pi*2/3;local q=part(rot,"Blade",V(.38,blade,.21),R(x,.53+height,z-.34)+V(math.sin(a)*blade/.2*0.1,math.cos(a)*blade/.2*0.1,0),C(227,231,222),Enum.Material.Metal);q.CFrame=CF(R(x,.53+height,z-.34))*CFrame.Angles(0,0,-a)*CF(0,blade*.55,0)end;return rot
end
local mainVane=wind(roof,"VaneRotor",0,2.3,4.70,2.45);wind(roof,"WindmillA",-8,8,6.8,2.7);wind(roof,"WindmillB",8,8,6.1,2.5)
sign(roof,"MaintenanceSign",V(5,.80,.13),R(7.5,5.3,-3),"ROOF ACCESS",navy,cream,55)
gate(roof,O3,8.5,"CANAL BRIDGE",C(71,95,118));local roofPeople=Instance.new("Folder",roof);roofPeople.Name="Extras";pedestrian(roofPeople,O3,"Technician",C(196,147,62),V(-9,3.25,1))
-- Canal, raised drawbridge and a floating rescue crate.
local canal,O4=folder("Canal",V(430,0,0));local function A(x,y,z)return O4+V(x,y,z)end
part(canal,"Ground",V(35,.45,38),A(0,.20,0),C(108,118,112),Enum.Material.Slate)
local water=part(canal,"CanalWater",V(7.6,.14,36),A(0,.40,0),C(44,133,163),Enum.Material.Glass);water.Transparency=.18;water.CastShadow=false
for _,x in {-4.1,4.1}do part(canal,"CanalWall",V(.55,.80,35),A(x,.81,0),C(158,156,143),Enum.Material.Concrete);part(canal,"Walkway",V(8,.18,35),A(x+math.sign(x)*4.0,.45,0),C(171,159,134),Enum.Material.Cobblestone)
 for z=-14,14,3 do part(canal,"RailPost",V(.13,1.5,.13),A(x+math.sign(x)*.28,1.31,z),navy,Enum.Material.Metal)end;part(canal,"Rail",V(.13,.13,30),A(x+math.sign(x)*.28,2.05,0),navy,Enum.Material.Metal)end
for _,x in {-11,11}do for i=1,4 do local z=-12+(i-1)*6.5;local color=({C(170,138,109),C(193,170,112),C(145,166,156),C(185,130,107)})[i]
 part(canal,"CanalHouse",V(5.4,5.7,6.0),A(x+math.sign(x)*2.5,3.37,z),color,Enum.Material.Brick);part(canal,"Roof",V(5.7,.36,6.3),A(x+math.sign(x)*2.5,6.3,z),C(105,73,65),Enum.Material.WoodPlanks)
 for j=0,2 do local w=part(canal,"Window",V(.14,.9,1.2),A(x,2.25+j*1.26,z),C(82,112,124),Enum.Material.Glass);w.Transparency=.10 end end end
local bridge=model(canal,"Drawbridge",A(0,0,2.0))
for _,side in {-1,1}do local leaf=model(bridge,side==-1 and "LeftBridge"or"RightBridge",A(side*3.9,1.0,2.0));part(leaf,"Deck",V(3.8,.30,3.0),A(side*1.98,1.08,2.0),C(140,103,67),Enum.Material.WoodPlanks);for _,z in {.65,3.35}do part(leaf,"SafetyRail",V(3.72,.15,.15),A(side*1.98,1.78,z),steel,Enum.Material.Metal)end;leaf:PivotTo(leaf:GetPivot()*CFrame.Angles(0,0,side*-.66))end
local crate=model(canal,"RescueCrate",A(1.1,0,2.3));part(crate,"Bottom",V(1.5,.22,1.45),A(1.1,.72,2.3),C(144,100,58),Enum.Material.WoodPlanks)
for _,s in {-1,1}do part(crate,"Side",V(.13,.62,1.45),A(1.1+s*.69,1.04,2.3),C(172,124,77),Enum.Material.WoodPlanks);part(crate,"End",V(1.4,.62,.13),A(1.1,1.04,2.3+s*.66),C(172,124,77),Enum.Material.WoodPlanks)end
local rope=part(canal,"RescueRope",V(.08,1,.08),A(0,1,2.3),C(175,141,92),Enum.Material.Fabric);rope.CastShadow=false
-- Left bank shortcut with clear walking space. Gate offset shifts to bank as a single model.
local cg=gate(canal,O4,8.5,"STATION SHORTCUT",C(66,108,127));cg:PivotTo(cg:GetPivot()+V(-7.0,0,0))
local canalPeople=Instance.new("Folder",canal);canalPeople.Name="Extras";pedestrian(canalPeople,O4,"LockKeeper",C(79,124,115),V(-8,3.25,-5));pedestrian(canalPeople,O4,"Walker",C(171,95,59),V(8,3.25,5))
-- Train cabin: warmer practical lamps, seats, conductor, platform visible through windows.
local cabin,O5=folder("Cabin",V(540,0,0));local function B(x,y,z)return O5+V(x,y,z)end
part(cabin,"CabinFloor",V(12,.40,28),B(0,.26,0),C(77,90,100),Enum.Material.Metal)
for _,x in {-6,6}do part(cabin,"WallLower",V(.20,2.25,28),B(x,1.63,0),C(128,158,167),Enum.Material.Metal);part(cabin,"WallUpper",V(.20,1.35,28),B(x,6.0,0),cream,Enum.Material.SmoothPlastic)
 for z=-12,12,4 do local w=part(cabin,"Window",V(.10,2.6,3.55),B(x,4.05,z),C(81,145,165),Enum.Material.Glass);w.Transparency=.27;w.CastShadow=false;part(cabin,"Mullion",V(.17,3.1,.20),B(x,4.05,z+1.85),navy,Enum.Material.Metal)end end
part(cabin,"Ceiling",V(12.2,.2,28.2),B(0,6.78,0),cream,Enum.Material.SmoothPlastic)
for z=-10,10,5 do for _,x in {-1.7,1.7}do local l=part(cabin,"CeilingLamp",V(.72,.09,2.2),B(x,6.55,z),C(255,229,177),Enum.Material.Neon);l.CastShadow=false;light(cabin,"WarmPractical",B(x,6.15,z),C(255,215,166),.72,13)end end
for _,x in {-3.85,3.85}do for _,z in {-7,-1.5,4.0,9.5}do local seat=model(cabin,"Seat",B(x,0,z));part(seat,"Bench",V(3.2,.35,1.45),B(x,1.55,z),C(39,103,117),Enum.Material.Fabric);part(seat,"Back",V(3.2,1.7,.22),B(x,2.38,z+.68),C(42,110,123),Enum.Material.Fabric);part(seat,"Support",V(2.55,.68,.49),B(x,.89,z),navy,Enum.Material.Metal)end end
part(cabin,"RearWall",V(12.0,6.4,.25),B(0,3.63,13.8),C(133,160,166),Enum.Material.Metal)
sign(cabin,"CoachSign",V(4.8,.62,.12),B(0,5.65,13.60),"NORTH LINE  COACH 02",navy,cream,44)
local conductor=pedestrian(cabin,O5,"Conductor",C(31,66,92),V(0,3.36,4.6));local head=conductor:FindFirstChild("Head");if head then local hat=part(conductor,"ConductorCap",V(1.32,.42,1.22),head.Position+V(0,.60,0),navy,Enum.Material.Fabric);hat.Anchored=false;local weld=Instance.new("WeldConstraint",hat);weld.Part0=hat;weld.Part1=head end
-- One original articulated kitten, one ticket. All features remain rigidly surface-mounted in local head space.
local kitten=model(W,"BlueCollarKitten",V(0,0,0));local function kp(n,sz,ps,col,shape)local q=part(kitten,n,sz,ps,col,nil,shape);return q end
local fur=C(191,136,81);local pale=C(237,208,162);local back=C(151,98,57)
kp("Body",V(.83,.70,1.30),V(0,.80,0),fur,Enum.PartType.Ball);kp("Chest",V(.61,.66,.58),V(0,.79,.40),pale,Enum.PartType.Ball);kp("Head",V(.79,.73,.81),V(0,1.07,.62),fur,Enum.PartType.Ball)
for _,side in {-1,1}do local ear=Instance.new("WedgePart",kitten);ear.Name=side<0 and "EarL"or"EarR";ear.Size=V(.28,.40,.25);ear.Color=fur;ear.Anchored=true;ear.CanCollide=false;ear.CanQuery=false;ear.Position=V(side*.27,1.48,.62)
 kp(side<0 and "EyeL"or"EyeR",V(.13,.15,.08),V(side*.19,1.13,.984),C(35,31,26),Enum.PartType.Ball)
 kp(side<0 and "EyeGlintL"or"EyeGlintR",V(.036,.036,.035),V(side*.19-.017,1.155,1.019),C(254,248,221),Enum.PartType.Ball)
 kp(side<0 and "MuzzleL"or"MuzzleR",V(.29,.21,.21),V(side*.095,.97,1.00),pale,Enum.PartType.Ball)
 for _,front in {-1,1}do kp("Leg"..side.."_"..front,V(.21,.64,.22),V(side*.28,.42,front*.42),fur,Enum.PartType.Ball);kp("Paw"..side.."_"..front,V(.25,.14,.34),V(side*.28,.12,front*.42+.065),pale,Enum.PartType.Ball)end end
kp("Nose",V(.115,.08,.11),V(0,1.04,1.10),C(100,59,61),Enum.PartType.Ball);kp("Collar",V(.65,.145,.62),V(0,.84,.42),C(31,125,206),Enum.PartType.Ball);kp("Tag",V(.14,.19,.07),V(0,.77,.75),C(244,200,78),Enum.PartType.Ball)
for i=1,3 do kp("Tail"..i,V(.17,.17,.38),V(0,.86,-.58-i*.24),i==3 and pale or back,Enum.PartType.Ball)end
local ticket=model(W,"BlueTicket",V(0,0,0));local paper=part(ticket,"Paper",V(.64,.035,.43),V(0,0,0),C(50,142,211));local sg=Instance.new("SurfaceGui",paper);sg.Face=Enum.NormalId.Top;sg.CanvasSize=Vector2.new(340,230);sg.LightInfluence=0;local txt=Instance.new("TextLabel",sg);txt.Size=UDim2.fromScale(1,1);txt.BackgroundTransparency=1;txt.Text="02    TRAIN";txt.TextColor3=Color3.new(1,1,1);txt.Font=Enum.Font.GothamBold;txt.TextSize=40
return {worlds=#W:GetChildren(),stageDescendants=#W:GetDescendants(),catParts=#kitten:GetDescendants(),originalLead=S.LeadDummy:GetAttribute("AssetID")}
