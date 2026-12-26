local S=workspace.GravityUmbrella;local V=Vector3.new;local C=Color3.fromRGB;local CF=CFrame.new
local old=S.TimeProduction;local girl=old.Helper:Clone();girl.Name="YoungKiteMaker";local gardener=old.Baker:Clone();gardener.Name="Gardener";old:Destroy()
local E=Instance.new("Folder",S);E.Name="PromiseProduction"
for _,m in S.CinematicMarketAssets:GetChildren()do if m.Name=="CreatorStoreFruitStand"then m:Destroy()elseif m.Name=="CreatorStoreOakForeground"then m:PivotTo(m:GetPivot()+V(0,0,-8))end end
local function model(n,parent)local m=Instance.new("Model",parent or E);m.Name=n;return m end
local function part(parent,n,sz,pos,col,mat,shape,class)
 local p=Instance.new(class or "Part",parent);p.Name=n;p.Size=sz;p.Position=pos;p.Color=col;p.Material=mat or Enum.Material.SmoothPlastic;p.Anchored=true;p.CanCollide=false;p.CanQuery=false;p.CastShadow=true;if p:IsA("Part")and shape then p.Shape=shape end;return p
end
local function root(n,sz,pos,col,mat,shape)local m=model(n);local p=part(m,"Root",sz,pos,col,mat,shape);m.PrimaryPart=p;return m,p end
local function label(p,txt,bg,fg)local sg=Instance.new("SurfaceGui",p);sg.Face=Enum.NormalId.Front;sg.CanvasSize=Vector2.new(480,240);sg.LightInfluence=.55;local t=Instance.new("TextLabel",sg);t.Name="Text";t.Size=UDim2.fromScale(1,1);t.BackgroundColor3=bg;t.BackgroundTransparency=.1;t.Font=Enum.Font.GothamBold;t.TextColor3=fg;t.TextScaled=true;t.Text=txt;return t end
local oak=C(137,94,52);local walnut=C(92,63,46);local cream=C(235,218,180);local navy=C(30,47,79);local grass=C(71,134,82);local stone=C(153,161,156);local gold=C(234,184,66)
local canal=model("Canal");local water=part(canal,"Water",V(35,.08,7.7),V(0,.65,4.2),C(70,141,162),Enum.Material.Glass);water.Transparency=.17
for _,z in {.15,8.25}do part(canal,"StoneBank",V(35,.42,.35),V(0,.83,z),stone,Enum.Material.Slate)end
local bridge=model("Bridge");for i=0,15 do local z=-.75+i*.64;local y=1.02+.82*math.sin(math.pi*i/15);local p=part(bridge,"Deck",V(4.8,.21,.60),V(0,y,z),i%2==0 and oak or C(151,106,62),Enum.Material.WoodPlanks);for _,x in {-2.35,2.35}do if i%3==0 then part(bridge,"Post",V(.18,1.0,.18),V(x,y+.5,z),walnut,Enum.Material.Wood)end;if i<15 then local yn=1.02+.82*math.sin(math.pi*(i+1)/15);local q=part(bridge,"Rail",V(.14,.13,.66),V(x,y+.88,z+.32),walnut,Enum.Material.Wood);q.CFrame=CFrame.lookAt(q.Position,V(x,yn+.88,z+.64))end end end
for _,z in {-1.4,9.45}do for _,x in {-2.25,2.25}do local p=part(bridge,"Lantern",V(.32,.48,.32),V(x,1.94,z),gold,Enum.Material.Glass);local l=Instance.new("PointLight",p);l.Color=C(255,226,152);l.Brightness=.45;l.Range=6 end end
local garden=model("Garden");part(garden,"GrassPatch",V(15,.15,11),V(18,.72,-2),grass,Enum.Material.Grass);for i=0,6 do for _,z in {-6.9,3.0}do part(garden,"FencePost",V(.13,.67,.15),V(11+i*2.1,1.1,z),cream,Enum.Material.Wood);if i<6 then part(garden,"RailA",V(2.1,.12,.10),V(12.05+i*2.1,1.15,z),cream,Enum.Material.Wood);part(garden,"RailB",V(2.1,.12,.1),V(12.05+i*2.1,1.45,z),cream,Enum.Material.Wood)end end end
local bed=part(garden,"FlowerBed",V(7.8,.28,3.45),V(19,.88,.1),C(91,72,45),Enum.Material.Ground)
local flowers=model("Flowers")
for i=1,18 do local x=15.6+(i%6)*1.16;local z=-.95+math.floor((i-1)/6)*.83;local col=({C(240,172,55),C(214,103,152),C(235,232,198)})[(i-1)%3+1];local stalk=part(flowers,"Stem"..i,V(.075,.68,.075),V(x,1.25,z),C(46,105,57));stalk.CFrame*=CFrame.Angles(0,0,.45)
 local bloom=part(flowers,"Bloom"..i,V(.36,.19,.36),V(x+.15,1.57,z),col,nil,Enum.PartType.Ball);local center=part(flowers,"Center"..i,V(.13,.08,.13),V(x+.15,1.66,z),gold,nil,Enum.PartType.Ball);part(flowers,"Leaf"..i,V(.22,.065,.13),V(x-.10,1.24,z),grass,nil,Enum.PartType.Ball)
end
gardener.Parent=E;gardener:PivotTo(CF(21.5,3.1,2.7))
local library=model("Library");local lx=75;local function lib(n,sz,x,y,z,c,mat)return part(library,n,sz,V(lx+x,y,z),c,mat)end
lib("Floor",V(14,.32,11),0,.64,3.8,C(155,115,77),Enum.Material.WoodPlanks);lib("BackWall",V(14,7.2,.25),0,4.2,9.15,C(176,195,185),Enum.Material.Brick);lib("LeftWall",V(.25,7.2,11),-6.9,4.2,3.8,C(203,213,199),Enum.Material.Brick);lib("RightWall",V(.25,7.2,11),6.9,4.2,3.8,C(203,213,199),Enum.Material.Brick)
local sign=lib("Sign",V(5.6,.88,.1),0,6.7,8.95,navy);label(sign,"WILLOW LIBRARY",navy,cream)
for _,x in {-4.7,4.7}do local shell=lib("Cabinet",V(3.0,5.2,.70),x,3.42,8.45,walnut,Enum.Material.Wood);for row=0,5 do lib("Shelf",V(2.85,.13,.84),x,1+row*.84,7.97,oak,Enum.Material.Wood);for j=0,6 do local cols={C(45,89,112),C(177,73,72),C(216,175,66),C(87,127,101),C(159,126,96)};lib("BookSpine",V(.32,.57+(j%3)*.07,.44),x-1.22+j*.37,1.38+row*.84,7.89,cols[(row+j)%#cols+1])end end end
lib("ReturnCounter",V(5.1,1.60,1.4),0,1.54,3.95,walnut,Enum.Material.Wood);lib("Worktop",V(5.35,.20,1.58),0,2.39,3.95,oak,Enum.Material.Wood)
local ret=lib("ReturnLabel",V(2.4,.62,.10),0,1.68,3.18,navy);label(ret,"BOOK RETURN",navy,cream)
for _,x in {-3.3,3.3}do local p=lib("WarmLamp",V(.5,.32,.5),x,6.7,3.8,gold,Enum.Material.Glass);local l=Instance.new("PointLight",p);l.Brightness=1.3;l.Range=14;l.Color=C(255,229,194)end
local festival=model("KiteHill");part(festival,"HillBase",V(21,.29,16),V(37,.65,-3),grass,Enum.Material.Grass)
for i=1,4 do local x=28+i*3.6;part(festival,"HillTuft",V(3.6,.25,3.2),V(x,.83,-5.1),C(92,151,82),Enum.Material.Grass,Enum.PartType.Ball)end
local fest=part(festival,"FestivalSign",V(6.1,.85,.11),V(37,4.2,2.8),navy);label(fest,"SUNSET KITE FESTIVAL",navy,cream)
for _,x in {33.8,40.2}do part(festival,"BannerPole",V(.15,4.1,.15),V(x,2.8,2.9),walnut,Enum.Material.Wood)end
for i=1,13 do local x=30+i*1.06;local flag=part(festival,"Pennant",V(.48,.65,.055),V(x,4.9+.12*math.sin(i),3.8),({C(218,96,116),C(73,165,179),gold})[i%3+1],Enum.Material.Fabric,nil,"WedgePart");flag.CFrame*=CFrame.Angles(math.pi/2,0,math.pi/2)end
for i=1,4 do local x=29+i*4;part(festival,"Bench",V(2.7,.20,.75),V(x,1.20,1.8),oak,Enum.Material.Wood);for _,k in {-1,1}do part(festival,"BenchLeg",V(.14,.65,.55),V(x+k*.95,.84,1.8),walnut)end end
girl.Parent=E;girl:PivotTo(CF(38.4,2.95,1.10))
local book,pb=root("Book",V(.86,.14,1.12),V(-1.1,1.3,-1.5),C(73,123,86));part(book,"Pages",V(.79,.19,1.01),V(-1.1,1.46,-1.5),cream);local cover=part(book,"Cover",V(.89,.08,1.15),V(-1.1,1.55,-1.5),C(66,119,87));local title=part(book,"Title",V(.60,.012,.30),V(-1.1,1.60,-1.50),gold)
local can,pc=root("Can",V(.75,.84,.7),V(18,1.36,-1),C(67,123,164),Enum.Material.Metal,Enum.PartType.Ball);part(can,"Spout",V(.18,.18,.68),V(18,1.43,-1.49),C(67,123,164),Enum.Material.Metal);part(can,"Handle",V(.12,.56,.45),V(18.48,1.43,-1),C(51,104,148),Enum.Material.Metal)
local kites={};for i,col in ipairs({C(217,78,91),C(242,177,63),C(72,160,180),C(145,99,190)})do local m,r=root("Kite"..i,V(1.05,1.05,.045),V(36.2+i*.4,1.25,-.9),col,Enum.Material.Fabric);r.CFrame*=CFrame.Angles(0,0,math.pi/4);part(m,"FrameA",V(.052,1.45,.045),r.Position+V(0,0,.04),walnut);part(m,"FrameB",V(1.45,.052,.045),r.Position+V(0,0,.04),walnut);for j=1,7 do local t=part(m,"Tail"..j,V(.07,.17,.045),r.Position+V(math.sin(j*.6)*.08,-.78-j*.13,0),cream,Enum.Material.Fabric);if j%2==0 then part(m,"Bow"..j,V(.28,.07,.05),t.Position,col,Enum.Material.Fabric)end end;kites[i]=m end
local birds={};local bc={C(85,175,114),C(73,150,219),C(220,84,92),C(244,188,67)}
for i=1,18 do local m=model("PaperBird"..i);local col=bc[(i==1 and 1 or i==2 and 2 or i>=3 and i<=15 and 3 or 4)];local r=part(m,"Body",V(.18,.20,.56),V(0,0,0),col,nil,nil,"WedgePart");m.PrimaryPart=r
 local h=part(m,"Head",V(.13,.18,.19),V(0,.10,-.20),col,nil,nil,"WedgePart");h.CFrame*=CFrame.Angles(0,math.pi,0)
 local tail=part(m,"Tail",V(.22,.07,.40),V(0,.04,.40),col,nil,nil,"WedgePart")
 for _,g in ipairs({{"L",-1},{"R",1}})do local n,sg=g[1],g[2];local p=part(m,n.."Wing",V(.51,.055,.40),V(sg*.31,.02,-.01),col,nil,nil,"WedgePart");p.CFrame*=CFrame.Angles(0,sg*math.pi/2,0);local crease=part(m,n.."Fold",V(.39,.017,.12),V(sg*.33,.05,.045),C(math.min(255,col.R*255+22),math.min(255,col.G*255+22),math.min(255,col.B*255+22)));end
 birds[i]=m end
local leaf,lf=root("Leaf",V(.34,.055,.18),V(75,4,3),C(103,184,98),nil,Enum.PartType.Ball)
local drop,dp=root("PaperRaindrop",V(.22,.36,.20),V(18,3,1),C(94,176,232),nil,Enum.PartType.Ball)
local star,st=root("PaperStar",V(.29,.29,.07),V(38,3,0),gold);st.CFrame*=CFrame.Angles(0,0,math.pi/4);part(star,"Cross",V(.30,.075,.075),st.Position,gold)
local calendar,cl=root("MiniCalendar",V(.50,.62,.065),V(38,2.7,0),cream);local top=part(calendar,"Header",V(.51,.15,.07),cl.Position+V(0,.24,-.005),C(217,83,98));local face=part(calendar,"Day",V(.43,.38,.016),cl.Position+V(0,-.04,-.039),cream);label(face,"TOMORROW",cream,navy)
S:SetAttribute("Episode","The Color of a Promise");return {paperBirds=#birds,kites=#kites,objects=#E:GetChildren()}
