local S=workspace.GravityUmbrella;local V=Vector3.new;local C=Color3.fromRGB;local CF=CFrame.new
local old=S:WaitForChild("WeatherProduction");local baker=old.Gardener:Clone();baker.Name="Baker"
old:Destroy()
local P=S.Props;for _,d in P:GetChildren()do d:Destroy()end
local E=Instance.new("Folder",S);E.Name="TimeProduction"
local function model(n,parent)local m=Instance.new("Model",parent or E);m.Name=n;return m end
local function part(m,n,size,pos,c,shape,mat)
 local p=Instance.new("Part",m);p.Name=n;p.Size=size;p.Position=pos;p.Color=c;p.Shape=shape or Enum.PartType.Block;p.Material=mat or Enum.Material.SmoothPlastic;p.Anchored=true;p.CanCollide=false;p.CanQuery=false;p.CanTouch=false;return p
end
local function root(n,sz,pos,c,shape,mat)local m=model(n);local p=part(m,"Root",sz,pos,c,shape,mat);m.PrimaryPart=p;return m,p end
local function text(p,n,txt,col,color,font)
 local sg=Instance.new("SurfaceGui",p);sg.Name=n;sg.Face=Enum.NormalId.Front;sg.CanvasSize=Vector2.new(460,300);sg.LightInfluence=.3;local x=Instance.new("TextLabel",sg);x.Name="Text";x.Size=UDim2.fromScale(1,1);x.BackgroundColor3=col;x.BackgroundTransparency=.12;x.Font=font or Enum.Font.GothamBold;x.TextColor3=color;x.TextScaled=true;x.Text=txt;return x
end
local navy=C(30,45,71);local cream=C(246,230,196);local brass=C(229,175,64);local walnut=C(121,76,41);local brick=C(163,95,62);local pale=C(219,198,159);local black=C(37,37,48);local sugar=C(235,221,208);local pink=C(211,119,143)
local square=model("ClockSquare");local clock,pivot=root("Clock",V(1.0,4.6,4.6),V(0,6.4,3.9),brass,Enum.PartType.Cylinder,Enum.Material.Metal);pivot.CFrame*=CFrame.Angles(0,math.pi/2,0)
local face=part(clock,"Face",V(.18,4.14,4.14),V(0,6.4,3.34),cream,Enum.PartType.Cylinder);face.CFrame*=CFrame.Angles(0,math.pi/2,0)
for i=0,11 do local a=i*math.pi/6;local x=math.sin(a)*1.78;local y=math.cos(a)*1.78;local o=part(clock,"Index",V(.11,.30,.055),V(x,6.4+y,3.22),navy);o.CFrame*=CFrame.Angles(0,0,-a)end
local hand=part(clock,"Minute",V(.12,1.56,.055),V(0,7.15,3.17),navy)
local hour=part(clock,"Hour",V(.21,1.13,.06),V(0,6.90,3.12),black)
part(clock,"Hub",V(.27,.27,.12),V(0,6.4,3.08),brass,Enum.PartType.Ball)
local pillar=part(clock,"Pedestal",V(1.06,4,.93),V(0,2.05,4.0),pale,nil,Enum.Material.Slate)
part(clock,"Base",V(3,.35,2),V(0,.74,4),walnut,nil,Enum.Material.Wood)
local plate=part(clock,"ClockSign",V(4.15,.88,.19),V(0,3.03,3.38),navy)
text(plate,"Rules","BORROW A MINUTE",navy,cream)
local slot=part(clock,"TokenSlot",V(.79,.22,.21),V(.0,1.97,3.15),black)
local btn=part(clock,"BorrowButton",V(.24,.55,.55),V(.86,2.18,3.12),brass,Enum.PartType.Cylinder,Enum.Material.Metal);btn.CFrame*=CFrame.Angles(0,math.pi/2,0)
local coin,p=root("Coin",V(.12,.58,.58),V(0,1.9,2.7),brass,Enum.PartType.Cylinder,Enum.Material.Metal);p.CFrame*=CFrame.Angles(0,math.pi/2,0);local center=part(coin,"Inset",V(.09,.47,.47),V(0,1.9,2.62),C(250,219,115),Enum.PartType.Cylinder,Enum.Material.Metal);center.CFrame*=CFrame.Angles(0,math.pi/2,0)
local bakery=model("Bakery")
local bx=35;local function B(n,sz,x,y,z,col,mat)return part(bakery,n,sz,V(bx+x,y,z),col,nil,mat)end
B("Floor",V(15,.32,12),0,.62,4,pale,Enum.Material.WoodPlanks);B("BackWall",V(15,7.5,.35),0,4.45,10,C(239,220,187),Enum.Material.Brick);B("LeftWall",V(.35,7.5,12),-7.4,4.45,4,cream,Enum.Material.Brick);B("RightWall",V(.35,7.5,12),7.4,4.45,4,cream,Enum.Material.Brick)
B("WallTrim",V(15,.35,.12),0,1.25,9.7,walnut,Enum.Material.Wood);B("TopBeam",V(15,.35,.38),0,7.92,9.65,walnut,Enum.Material.Wood)
for _,x in {-4.6,4.6} do B("WindowFrame",V(3.2,3.1,.13),x,5.0,9.62,walnut);B("Window",V(2.85,2.77,.12),x,5.0,9.54,C(129,178,205),Enum.Material.Glass);B("MullionV",V(.10,2.8,.08),x,5,9.46,cream);B("MullionH",V(2.9,.10,.08),x,5,9.46,cream)end
local sign=B("BakerySign",V(5,1.05,.08),0,6.85,9.54,navy);text(sign,"Sign","THE MOONRISE BAKERY",navy,cream)
for i=1,3 do B("Shelf",V(4,.18,.7),-4.7,1.55+i*1.08,9.15,walnut,Enum.Material.Wood);for j=1,4 do B("FlourBin",V(.68,.75,.54),-6.1+j*.65,2.03+i*1.08,9.07,({cream,pale,C(176,126,70)})[(i+j)%3+1])end end
B("Oven",V(3.2,3.72,1.5),4.8,2.65,8.85,brick,Enum.Material.Brick);B("OvenTrim",V(2.7,2.15,.10),4.8,2.64,8.02,black);local fire=B("OvenGlass",V(2.33,1.8,.11),4.8,2.64,7.95,C(255,158,59),Enum.Material.Neon);fire.Transparency=.19
B("OvenDoorHandle",V(1.1,.10,.17),4.8,3.76,7.81,brass,Enum.Material.Metal)
for _,x in {-3.3,3.3}do local l=B("CeilingLamp",V(1.3,.35,1.4),x,7.4,4.1,walnut);local s=Instance.new("PointLight",l);s.Brightness=2.3;s.Range=19;s.Color=C(255,220,169);s.Shadows=true end
local counter=B("Worktop",V(7.9,.31,1.8),0,2.25,4.1,C(194,146,85),Enum.Material.Wood);B("IslandBase",V(7.65,1.67,1.58),0,1.3,4.1,C(116,79,49),Enum.Material.Wood)
for _,x in {-2.5,0,2.5} do B("Panel",V(2.1,1.27,.06),x,1.3,3.26,C(153,106,61));B("Handle",V(.36,.085,.11),x,1.9,3.2,brass,Enum.Material.Metal)end
local flour,pf=root("FlourBag",V(.85,1.15,.57),V(35,2.95,4.1),cream);text(pf,"Label","FLOUR",cream,navy)
local bowl,pb=root("TokenBowl",V(1.15,.57,1.15),V(35,2.69,4.1),C(78,132,141),Enum.PartType.Ball)
for i=1,15 do local a=i*2.4;local d=part(bowl,"Token"..i,V(.065,.22,.22),V(35+.35*math.cos(a),2.83+(i%3)*.05,4.1+.35*math.sin(a)),brass,Enum.PartType.Cylinder,Enum.Material.Metal);d.CFrame*=CFrame.Angles(0,0,math.pi/2+a) end
local tray,pt=root("Tray",V(1.4,.08,1.05),V(37,2.45,4.02),C(101,107,119),nil,Enum.Material.Metal)
for i=1,6 do part(tray,"DoughBall",V(.28,.17,.28),V(36.5+(i%3)*.46,2.61,3.76+math.floor((i-1)/3)*.45),sugar,Enum.PartType.Ball)end
local pin,pp=root("RollingPin",V(1.24,.20,.20),V(33,2.55,4.1),walnut,Enum.PartType.Cylinder,Enum.Material.Wood)
for _,x in {32.28,33.72}do part(pin,"Handle",V(.25,.11,.11),V(x,2.55,4.1),pale,Enum.PartType.Cylinder)end
local icing,ic=root("PipingBag",V(.47,.83,.47),V(35,2.81,3.9),cream,Enum.PartType.Ball)
local cake,pc=root("Cake",V(.13,1.55,1.55),V(35,2.49,4.1),C(241,222,180),Enum.PartType.Cylinder);pc.CFrame*=CFrame.Angles(0,0,math.pi/2)
local layer=part(cake,"Layer",V(.49,1.35,1.35),V(35,2.73,4.1),C(216,147,83),Enum.PartType.Cylinder);layer.CFrame*=CFrame.Angles(0,0,math.pi/2)
local icing1=part(cake,"MiddleIcing",V(.13,1.38,1.38),V(35,3.02,4.1),cream,Enum.PartType.Cylinder);icing1.CFrame*=CFrame.Angles(0,0,math.pi/2)
local layer2=part(cake,"TopLayer",V(.48,1.28,1.28),V(35,3.22,4.1),pink,Enum.PartType.Cylinder);layer2.CFrame*=CFrame.Angles(0,0,math.pi/2)
local top=part(cake,"TopIcing",V(.14,1.3,1.3),V(35,3.52,4.1),cream,Enum.PartType.Cylinder);top.CFrame*=CFrame.Angles(0,0,math.pi/2)
for i=1,6 do local a=i*math.pi/3;local x,z=.45*math.cos(a),.45*math.sin(a);part(cake,"Strawberry"..i,V(.20,.23,.20),V(35+x,3.65,4.1+z),C(208,54,57),Enum.PartType.Ball);local candle=part(cake,"Candle"..i,V(.07,.28,.07),V(35+x*.8,3.80,4.1+z*.8),({C(85,153,184),C(247,178,73)})[i%2+1]);local flame=part(cake,"Flame"..i,V(.12,.18,.12),V(35+x*.8,3.99,4.1+z*.8),C(255,204,80),Enum.PartType.Ball,Enum.Material.Neon)end
local berry,br=root("Berry",V(.29,.33,.29),V(36.3,2.6,4.1),C(206,53,55),Enum.PartType.Ball)
local fruitbox,fb=root("BerryBox",V(1.05,.45,.80),V(36.3,2.46,4.1),walnut,nil,Enum.Material.Wood);for i=1,6 do part(fruitbox,"Berry",V(.19,.22,.19),V(35.98+(i%3)*.30,2.75,3.87+math.floor((i-1)/3)*.30),C(206,53,55),Enum.PartType.Ball)end
local transport=model("TownTransport")
part(transport,"Road",V(18,.12,7),V(15,.56,-.3),C(74,78,82),nil,Enum.Material.Asphalt)
for i=1,7 do part(transport,"Crossing",V(.55,.04,4.9),V(9+i*.85,.65,-.3),cream)end
local bus,busRoot=root("Bus",V(7.5,2.65,2.65),V(14,2.1,1.4),C(232,174,55));part(bus,"WindowStrip",V(6.65,1.15,.055),V(14,2.75,-.02),C(56,99,130),nil,Enum.Material.Glass);for i=1,4 do part(bus,"WindowDivider",V(.08,1.17,.09),V(10.7+i*1.32,2.75,-.07),cream)end
for _,x in {11.75,16.25}do for _,z in {.0,2.8}do local w=part(bus,"Wheel",V(.34,1.37,1.37),V(x,1.0,z),black,Enum.PartType.Cylinder);w.CFrame*=CFrame.Angles(0,math.pi/2,0);local hub=part(bus,"Hubcap",V(.37,.69,.69),V(x,1,z),C(147,151,158),Enum.PartType.Cylinder);hub.CFrame*=CFrame.Angles(0,math.pi/2,0)end end
local bell,bellRoot=root("SchoolBell",V(1.32,1.28,1.32),V(21,4.75,3.6),brass,Enum.PartType.Ball,Enum.Material.Metal);part(transport,"BellStand",V(.34,5.5,.30),V(21,3.3,4),walnut);local lip=part(bell,"Lip",V(.19,1.40,1.40),V(21,4.25,3.6),brass,Enum.PartType.Cylinder,Enum.Material.Metal);lip.CFrame*=CFrame.Angles(0,0,math.pi/2)
local school=part(transport,"SchoolSign",V(3,.82,.12),V(21,2.4,3.8),navy);text(school,"Sign","SCHOOL",navy,cream)
local fountain,fr=root("ClockFountain",V(.25,3.4,3.4),V(-7,.77,2.0),C(170,174,174),Enum.PartType.Cylinder,Enum.Material.Slate);fr.CFrame*=CFrame.Angles(0,0,math.pi/2)
local water=part(fountain,"Pool",V(.08,3.0,3.0),V(-7,.92,2.0),C(72,157,197),Enum.PartType.Cylinder,Enum.Material.Glass);water.CFrame*=CFrame.Angles(0,0,math.pi/2);part(fountain,"Spout",V(.36,.73,.36),V(-7,1.27,2.0),pale)
baker.Parent=E;baker:PivotTo(CF(35,3.1,5.75));local dress=part(baker,"Apron",V(1.48,1.30,.06),V(35,3.3,5.2),cream);dress.Name="Apron"
local helper=S.Friend:Clone();helper.Name="Helper";for _,p in helper:GetDescendants()do if p:IsA("Script")or p:IsA("LocalScript")then p:Destroy()elseif p:IsA("BasePart")then p.Anchored=true;p.CanCollide=false end end;helper.Parent=E;helper:PivotTo(CF(31.8,2.85,5.55));helper:ScaleTo(.79)
local box,bb=root("BirthdayGift",V(.85,.72,.85),V(35,2.83,6.8),C(82,153,150));part(box,"RibbonA",V(.16,.75,.87),V(35,2.83,6.8),brass);part(box,"RibbonB",V(.88,.075,.16),V(35,3.21,6.8),brass)
S:SetAttribute("Episode","The Borrowed Minute");return {parts=#E:GetDescendants(),baker=baker.Name,helper=helper.Name,lead=S.LeadDummy:GetAttribute("LookID")}
