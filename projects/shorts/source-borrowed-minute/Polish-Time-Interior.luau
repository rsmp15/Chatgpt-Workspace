local E=workspace.GravityUmbrella.TimeProduction;local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB
for _,n in {"Bakery","FlourBag","TokenBowl","Tray","RollingPin","PipingBag","Cake","Berry","BerryBox","Baker","Helper","BirthdayGift"}do local m=E[n];m:PivotTo(m:GetPivot()+V(50,0,0))end
E.ClockFountain:PivotTo(E.ClockFountain:GetPivot()+V(-5,0,-8))
local floor=Instance.new("Part",E.Bakery);floor.Name="EntrancePath";floor.Anchored=true;floor.Size=V(18,.23,7);floor.Position=V(85,.53,-4.3);floor.Material=Enum.Material.WoodPlanks;floor.Color=C(148,114,79)
local light=Instance.new("Part",E.Bakery);light.Anchored=true;light.Transparency=1;light.CanCollide=false;light.Position=V(85,6.5,-1.6);local l=Instance.new("PointLight",light);l.Color=C(255,228,188);l.Range=20;l.Brightness=2.1
local m=Instance.new("Model",E);m.Name="BirthdayDecor"
local function p(parent,n,sz,pos,col,shape) local q=Instance.new("Part",parent);q.Name=n;q.Anchored=true;q.CanCollide=false;q.Size=sz;q.Position=pos;q.Color=col;q.Shape=shape or Enum.PartType.Block;return q end
local anchor=p(m,"Root",V(.1,.1,.1),V(85,4.5,7),C(255,255,255));anchor.Transparency=1;m.PrimaryPart=anchor
for i=1,9 do local pos=V(79.3+i*1.25,6.7+.3*math.sin(i),8);p(m,"Balloon",V(.55,.74,.55),pos,({C(207,89,124),C(91,161,172),C(244,186,69)})[(i-1)%3+1],Enum.PartType.Ball);p(m,"String",V(.025,.75,.025),pos-V(0,.70,0),C(226,211,177))end
local banner=p(m,"Banner",V(5.5,.85,.1),V(85,6.0,8.8),C(54,84,121));local sg=Instance.new("SurfaceGui",banner);sg.Face=Enum.NormalId.Front;sg.CanvasSize=Vector2.new(720,180);local txt=Instance.new("TextLabel",sg);txt.Size=UDim2.fromScale(1,1);txt.BackgroundTransparency=1;txt.Font=Enum.Font.GothamBold;txt.TextColor3=C(255,240,202);txt.TextScaled=true;txt.Text="HAPPY BIRTHDAY!"
local slice=Instance.new("Model",E);slice.Name="CakeSlice";local pl=p(slice,"Root",V(.08,.78,.78),V(85.5,2.48,5.1),C(239,232,218),Enum.PartType.Cylinder);pl.CFrame*=CFrame.Angles(0,0,math.pi/2);slice.PrimaryPart=pl
local body=p(slice,"Slice",V(.62,.52,.54),V(85.5,2.82,5.1),C(223,145,139));p(slice,"Cream",V(.64,.11,.56),V(85.5,3.10,5.1),C(247,235,204));p(slice,"Berry",V(.15,.18,.15),V(85.5,3.25,5.1),C(207,52,52),Enum.PartType.Ball)
return "interior and birthday dressing done"
