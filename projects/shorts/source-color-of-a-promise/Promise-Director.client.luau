local Run=game:GetService("RunService");local Lighting=game:GetService("Lighting");local player=game.Players.LocalPlayer
local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB;local S=workspace:WaitForChild("GravityUmbrella");local E=S:WaitForChild("PromiseProduction");local lead=S:WaitForChild("LeadDummy");local friend=S:WaitForChild("Friend");local head=lead:WaitForChild("Head");local fhead=friend:WaitForChild("Head");task.wait(.75)
local function hide(m)for _,p in m:GetDescendants()do if p:IsA("BasePart")then p.LocalTransparencyModifier=1 end end end;if player.Character then hide(player.Character)end;player.CharacterAdded:Connect(hide)
local function animator(model,ids)
 local h=model:WaitForChild("Humanoid");local a=h:FindFirstChildOfClass("Animator")or Instance.new("Animator",h);local t={}
 for n,id in pairs(ids)do local clip=Instance.new("Animation");clip.AnimationId="rbxassetid://"..id;local ok,tr=pcall(function()return a:LoadAnimation(clip)end);if ok then tr.Priority=Enum.AnimationPriority.Action;tr.Looped=n=="idle"or n=="walk"or n=="fall";t[n]=tr end end
 local last
 return function(n,speed)
  if last~=n then if last and t[last]then t[last]:Stop(.12)end; if t[n]then t[n]:Play(.10,1,speed or 1)end;last=n
  elseif t[n] then t[n]:AdjustSpeed(speed or 1)end
 end,t
end
local leadMotion,leadTracks=animator(lead,{idle=180435571,walk=180426354,jump=125750702,fall=180436148,wave=128777973})
local friendMotion,friendTracks=animator(friend,{idle=507766666,walk=507777826,jump=507765000,fall=507767968,wave=507770239})
local torso=lead:WaitForChild("Torso");local leftArm=lead:WaitForChild("Left Arm");local rightArm=lead:WaitForChild("Right Arm")
local leftMotor=torso:WaitForChild("Left Shoulder");local rightMotor=torso:WaitForChild("Right Shoulder")
local leftBase=leftMotor.C0;local rightBase=rightMotor.C0
local function reach(motor,base,arm,target)
 if not target then motor.C0=base;return (arm.CFrame*CFrame.new(0,-arm.Size.Y*.5,0)).Position end
 local j=(torso.CFrame*base).Position;local delta=target-j;if delta.Magnitude<.05 then delta=V(0,-1,0)end
 local dir=delta.Unit;local up=-dir;local z=V(0,0,1);local back=z-up*z:Dot(up)
 if back.Magnitude<.05 then back=V(0,1,0)-up*V(0,1,0):Dot(up)end;back=back.Unit
 local right=up:Cross(back).Unit;local center=j+dir*(arm.Size.Y*.5)
 local cf=CFrame.fromMatrix(center,right,up,back)
 motor.C0=torso.CFrame:ToObjectSpace(cf*motor.C1*motor.Transform:Inverse())
 return j+dir*arm.Size.Y
end
local function attach(n,parent,pos)local a=Instance.new("Attachment");a.Name=n;a.Position=pos or V(0,0,0);a.Parent=parent;return a end

local T={{start=0.18,finish=4.4253,key="hook"},{start=4.6053,finish=10.088,key="rule"},{start=10.268,finish=15.324,key="first"},{start=15.504,finish=20.3253,key="second"},{start=20.5053,finish=25.0707,key="third"},{start=25.2507,finish=30.4987,key="stack"},{start=30.6787,finish=35.5213,key="trouble"},{start=35.7013,finish=40.7787,key="fall"},{start=40.9587,finish=45.78,key="block"},{start=45.96,finish=50.568,key="run"},{start=50.748,finish=54.6093,key="fail"},{start=54.7893,finish=59.5467,key="choice"},{start=59.7267,finish=65.2733,key="book"},{start=65.4533,finish=71.2773,key="flower"},{start=71.4573,finish=76.492,key="kites"},{start=76.672,finish=80.64,key="fly"},{start=80.82,finish=85.5987,key="last"},{start=85.7787,finish=91.9867,key="honest"},{start=92.1667,finish=97.0733,key="calendar"},{start=97.2533,finish=103.4827,key="end"}};local D=104.1
local cam=workspace.CurrentCamera;local F=friend:WaitForChild("PerformanceHead"):WaitForChild("FaceControls");local neck=torso:WaitForChild("Neck");local n0=neck.C0
local girl=E:WaitForChild("YoungKiteMaker");local G=girl:FindFirstChildWhichIsA("FaceControls",true);local gardener=E:WaitForChild("Gardener")
local orig={};for _,m in E:GetChildren()do if m:IsA("Model")then orig[m]=m:GetPivot()end end
local function ease(x)x=math.clamp(x,0,1);return x*x*(3-2*x)end
local function mix(a,b,u)return a+(b-a)*u end
local function visible(m,v)if m:GetAttribute("LocalVisibility")==v then return end;m:SetAttribute("LocalVisibility",v)
 for _,p in m:GetDescendants()do if p:IsA("BasePart")then p.LocalTransparencyModifier=v and 0 or 1 elseif p:IsA("SurfaceGui")or p:IsA("BillboardGui")then p.Enabled=v end end
end
local function put(m,p,spin,v)m:PivotTo(CF(p)*(spin or CFrame.identity)*orig[m].Rotation);if v~=nil then visible(m,v)end end
local book=E.Book;local can=E.Can;local leaf=E.Leaf;local drop=E.PaperRaindrop;local star=E.PaperStar;local cal=E.MiniCalendar
local birds={};local wings={}
for i=1,18 do local m=E["PaperBird"..i];birds[i]=m;local w={};for _,n in {"LWing","LFold","RWing","RFold"}do local p=m:WaitForChild(n);w[n]=m:GetPivot():ToObjectSpace(p.CFrame)end;wings[i]=w end
local kites={};for i=1,4 do kites[i]=E["Kite"..i]end
local flowers=E.Flowers;local flbase={};for _,p in flowers:GetChildren()do if p:IsA("BasePart")then flbase[p]=p.CFrame end end
local stream={};local rng=Random.new(1241);for i=1,34 do local p=Instance.new("Part",E);p.Name="WaterDrop";p.Anchored=true;p.CanCollide=false;p.CastShadow=false;p.Size=V(.062,.14,.062);p.Color=C(99,179,225);p.Shape=Enum.PartType.Ball;p.Material=Enum.Material.Glass;stream[i]={p,rng:NextNumber(),rng:NextNumber(-.12,.12)}end
local ripples={};for i=1,18 do local p=Instance.new("Part",E);p.Name="CanalRipple";p.Anchored=true;p.CanCollide=false;p.CastShadow=false;p.Size=V(.74,.022,.09);p.Color=C(136,205,211);p.Transparency=.40;ripples[i]={p,rng:NextNumber(-16,16),rng:NextNumber(.7,7.9)}end
local strings={};for i=1,4 do local p=Instance.new('Part',E);p.Name='KiteString';p.Anchored=true;p.CanCollide=false;p.CastShadow=false;p.Color=C(242,232,204);p.Size=V(.028,.028,.5);p.Material=Enum.Material.Fabric;strings[i]=p end
local ribbons={};for i=1,18 do local p=Instance.new("Part",E);p.Name="PromiseRibbon";p.Anchored=true;p.CanCollide=false;p.CastShadow=false;p.Size=V(.055,.07,.42);p.Color=({C(224,77,90),C(239,155,65),C(237,196,98)})[i%3+1];ribbons[i]=p end
local goal=Instance.new("Part",E);goal.Name="FriendGrip";goal.Anchored=true;goal.CanCollide=false;goal.Transparency=1;goal.Size=V(.1,.1,.1);local att=attach("Grip",goal)
local ik=Instance.new("IKControl",friend.Humanoid);ik.Name="PaperPropReach";ik.Type=Enum.IKControlType.Position;ik.ChainRoot=friend:WaitForChild("RightUpperArm");ik.EndEffector=friend:WaitForChild("RightHand");ik.Target=att;ik.Weight=0;ik.SmoothTime=.06
local function height(z)return .50+.83*math.sin(math.pi*math.clamp((z+.75)/9.65,0,1))end
local function positions(k,u)
 local a,f=V(.8,3.1,-1),V(-2.2,3.24,-1);local moving=false;local fall=0
 if k==1 then a=V(.85,3+height(3.8),3.8);f=V(-1.7,3.15+height(3.8),3.8)
 elseif k==2 or k==3 then a=V(1.1,3,-2.1);f=V(-1.9,3.15,-2.1)
 elseif k==4 then a=V(17.0,3.2,-1.6);f=V(14.0,3.35,-1.6)
 elseif k==5 or k==6 then a=V(36.0,3.2,-.65);f=V(33.0,3.35,-.65)
 elseif k==7 then local z=mix(7.7,3.9,ease(u));a=V(.75,3+height(z),z);f=V(-1.9,3.15+height(z),z+.25);moving=true
 elseif k==8 then local z=mix(3.9,2.6,ease(u));fall=math.sin(math.pi*u)*.65;a=V(.7,3+height(z)-fall,z);f=V(-1.8,3.15+height(z),z+.25);moving=true
 elseif k==9 then a=V(.85,3+height(2.6),2.6);f=V(-1.7,3.15+height(2.6),2.7)
 elseif k==10 then a=V(.7+1.05*math.sin(u*math.pi*2),3+height(2.6),2.6-u*1.1);f=V(-1.75,3.15+height(2.6),2.7);moving=true
 elseif k==11 then a=V(.8,3+height(2.4),2.4);f=V(-1.8,3.15+height(2.4),2.5)
 elseif k==12 or k==13 then a=V(74,3.2,5.00);f=V(76.55,3.35,5.0)
 elseif k==14 then a=V(17.2,3.2,-1.72);f=V(14.0,3.35,-1.7)
 elseif k==15 then a=V(35.2,3.2,-.9);f=V(32.25,3.35,-.9);moving=u>.55
 elseif k>=17 then a=V(36.65,3.2,-.9);f=V(33.4,3.35,-.9)
 else a=V(36.0,3.2,-.9);f=V(33.0,3.35,-.9)end
 return a,f,moving,fall
end
local function face(k,u,t)
 local panic=(k==1 or k>=6 and k<=11)and .65 or .10;local doubt=(k==8 or k==11 or k==17)and .55 or .04;local relief=(k>=13 and k<=16 or k>=18)and .70 or .12;local blink=math.max(0,1-math.abs((t+.4)%3.7-.08)/.075)
 F.LeftEyeClosed=blink;F.RightEyeClosed=blink;F.LeftOuterBrowRaiser=panic;F.RightOuterBrowRaiser=panic;F.LeftInnerBrowRaiser=doubt;F.RightInnerBrowRaiser=doubt;F.JawDrop=panic*.43;F.LeftLipCornerPuller=relief;F.RightLipCornerPuller=relief;F.EyesLookUp=panic*.6;F.EyesLookDown=(k==12 or k==13 or k==14)and .35 or 0
 if G then local stress=k==9 and .7 or 0;local joy=k>=18 and .76 or .14;G.LeftEyeClosed=blink;G.RightEyeClosed=blink;G.LeftOuterBrowRaiser=stress;G.RightOuterBrowRaiser=stress;G.JawDrop=.24*stress;G.LeftLipCornerPuller=joy;G.RightLipCornerPuller=joy;G.EyesLookUp=k>=16 and .38 or 0 end
 neck.C0=CF(n0.Position)*CFrame.Angles(math.rad(panic*14-doubt*7),math.rad(math.sin(math.pi*u)*((k==17 or k==18)and 15 or -7)),math.rad(2*math.sin(t*2.4)))*n0.Rotation
end
local function flap(i,pos,t,amount,dir,show,fold)
 local m=birds[i];local base=CFrame.lookAt(pos,pos+(dir or V(0,0,-1)));m:PivotTo(base);visible(m,show)
 if not show then return end
 local a=amount*math.sin(t*15+i*.65);local w=wings[i]
 for _,side in {{"L",-1},{"R",1}}do local n,sg=side[1],side[2];local hinge=CF(sg*.055,.035,0);local turn=CFrame.Angles(0,0,sg*(a+(fold or 0)))
  for _,k in {n.."Wing",n.."Fold"}do m[k].CFrame=base*hinge*turn*hinge:Inverse()*w[k]end
 end
end
local function onBridge(k)return k==1 or k>=7 and k<=11 end
local function shot(k,u,a,f,focus,t)
 local sub=math.min(2,math.floor(u*3));local mid=(a+f)/2;local pos,target,fov
 if k==1 and sub==0 then target=V(0,4.0,3.4);pos=target+V(4.6,4.5,-12.6);fov=52
 elseif k==1 and sub==1 then target=mid+V(.1,1,0);pos=target+V(-3.5,1.65,-10.6);fov=45
 elseif k==2 and sub==1 then target=focus;pos=target+V(-.55,.30,-4.8);fov=40
 elseif k==8 and sub==1 then target=book:GetPivot().Position;pos=target+V(2.5,2.25,-5.4);fov=43
 elseif k==10 and sub==1 then target=a+V(.05,.4,-.4);pos=target+V(-.8,.8,-8.3);fov=44
 elseif k==9 and sub==0 then target=V(.2,3.0,3.3);pos=target+V(.5,5.4,-16);fov=51
 elseif k==13 and sub==1 then target=book:GetPivot().Position;pos=target+V(-.6,.8,-4.7);fov=40
 elseif k==13 and sub==2 then target=leaf:GetPivot().Position;pos=target+V(.5,.5,-4.9);fov=40
 elseif k==14 and sub==1 then target=V(19.0,1.1,.2);pos=target+V(4.2,2.5,-6.5);fov=47
 elseif k==14 and sub==2 then target=drop:GetPivot().Position;pos=target+V(.5,.5,-5.5);fov=40
 elseif k==15 and sub==1 then target=kites[1]:GetPivot().Position;pos=target+V(.5,1.5,-6);fov=42
 elseif k==16 and sub~=2 then target=V(37,5.35,.6);pos=target+V(3.6,2.7,-14.5);fov=51
 elseif k==17 and sub==1 then target=girl.Head.Position;pos=target+V(2.05,.50,-6.05);fov=41
 elseif k==18 and sub==2 then target=star:GetPivot().Position;pos=target+V(.9,.6,-5.5);fov=40
 elseif k==19 and sub>=1 then target=cal:GetPivot().Position;pos=target+V(.35,.55,-4.9);fov=39
 elseif k==20 and sub==1 then target=kites[4]:GetPivot().Position;pos=target+V(-2.5,1.5,-11);fov=46
 elseif k==20 and sub==2 then target=(head.Position+girl.Head.Position)/2;pos=target+V(.3,.68,-9.1);fov=42
 elseif k>=17 and sub==0 then target=(a+girl:GetPivot().Position)/2+V(0,.5,0);pos=target+V(.1,1.8,-12.5);fov=48
 elseif sub==0 then
  if k==12 or k==13 then target=V(75.2,3.9,4.1);pos=target+V(.7,1.7,-12.2);fov=48
  elseif onBridge(k)then target=mid+V(.1,.7,.25);pos=target+V((k%2==0 and 3.7 or -3.8),3.6,-14.2);fov=48
  else target=mid+V(.65,.7,0);pos=target+V(.15,2.9,-12.2);fov=47 end
 elseif sub==1 then target=focus;pos=target+V(k%2==0 and .7 or -.7,.65,-6.2);fov=42
 else
  if k==9 then target=girl.Head.Position;pos=target+V(2.8,.55,-5.5);fov=43
  elseif k==3 or k==12 then target=fhead.Position;pos=target+V(-.35,.35,-6.5);fov=40
  elseif k==6 or k==7 or k==10 then target=mid+V(0,.70,0);pos=target+V(.55,1.05,-10.9);fov=45
  elseif k==4 then target=gardener.Head.Position;pos=target+V(.6,.5,-6.5);fov=41
  else target=head.Position+V(0,.05,0);pos=target+V(-.40,.20,-6.4);fov=40 end
 end
 pos=target+(pos-target)*(1-.035*((u*3)%1));cam.CameraType=Enum.CameraType.Scriptable;cam.CFrame=CFrame.lookAt(pos,target);cam.FieldOfView=fov
 local dof=Lighting:FindFirstChild("DirectorDOF");if dof then dof.FocusDistance=(pos-target).Magnitude;dof.InFocusRadius=fov<43 and 3.5 or 13;dof.FarIntensity=fov<43 and .16 or .07 end
end
local function scene(k,u,t)
 local a,f,moving,fall=positions(k,u);lead:PivotTo(CFrame.lookAt(a,a+V(0,0,-1))*CFrame.Angles(0,0,-fall*.36));friend:PivotTo(CFrame.lookAt(f,f+V(0,0,-1)))
 leadMotion(moving and "walk" or "idle",moving and 1.45 or .74);friendMotion(moving and "walk" or "idle",moving and 1.35 or .75);face(k,u,t)
 local sun=(k>=15 and k<=19);local inside=(k==12 or k==13);Lighting.ClockTime=sun and mix(17.2,18.5,u) or 14.0;Lighting.Brightness=inside and 1.15 or sun and 1.65 or 1.85;Lighting.Ambient=inside and C(99,100,102) or sun and C(143,109,111) or C(128,141,146);Lighting.OutdoorAmbient=inside and C(110,109,102) or sun and C(168,139,145) or C(166,173,173)
 local bpos=a+V(.95,-.35,-.85);if k==3 then bpos=(f+V(.85,-.4,-.8)):Lerp(bpos,ease(u))elseif k==8 then bpos=bpos:Lerp(V(1.60,1.73,.73),ease(u))elseif k>=9 and k<=11 then bpos=V(.95,1.72,1.18)elseif k==12 then bpos=f+V(.8,-.35,-.95)elseif k==13 then bpos=(f+V(.80,-.35,-.95)):Lerp(V(75.2,2.54,3.7),ease(u))end
 put(book,bpos,CFrame.Angles(math.rad((k==3 or k==7)and 12 or 0),0,math.rad(k==8 and -30*u or 0)),k==3 or k>=7 and k<=13)
 local canpos=a+V(-.95,-.42,-.83);if k==4 then canpos=V(18.0,1.45,-1.1):Lerp(canpos,ease(u))elseif k==8 then canpos=V(-.85,1.75,2.0)elseif k>=9 and k<=11 then canpos=V(-.85,1.75,2.0)elseif k==14 then canpos=a+V(.9,.0,-.75)end
 put(can,canpos,k==14 and CFrame.Angles(-.5*math.sin(math.pi*u),0,-.62*math.sin(math.pi*u))or nil,k==4 or k>=7 and k<=11 or k==14)
 for _,p in ripples do p[1].Position=V(p[2]+.3*math.sin(t*1.0+p[3]),.704,p[3]+.075*math.sin(t*2+p[2]))end
 for i,v in ipairs(stream)do local x=v[2];v[1].LocalTransparencyModifier=(k==14 and u>.19 and u<.86)and 0 or 1;local q=(x+t*1.6)%1;v[1].Position=canpos+V(.45+q*.9+v[3],.1-q*q*1.9,-.55+q*2.7)end
 for _,p in flowers:GetChildren()do if p:IsA("BasePart")then local cf=flbase[p];local rise=k<14 and 0 or k==14 and ease(u)or 1;local delta=rise*.15; p.CFrame=cf+V(-.06*rise,delta,0)end end
 local active=0;if k==1 then active=18 elseif k==2 then active=0 elseif k==3 then active=1 elseif k==4 then active=2 elseif k==5 then active=4 elseif k==6 then active=math.floor(mix(4,14,ease(u))) elseif k==7 then active=14 elseif k==8 then active=math.floor(mix(14,18,ease(u))) elseif k>=9 and k<=11 then active=18 elseif k>=12 and k<=16 then active=18 elseif k==17 or k==18 then active=1 end
 local p0=nil;local focus=a+V(.6,.8,-.7)
 for i=1,#birds do local show=i<=active;local pos=a+V(1.02,.87,-.08);local angle=t*1.7+i*2.399;local radius=.55+i*.12;local h=.90+(i%4)*.41
  if active>3 then
   local far=k==1 or (k>=8 and k<=10);radius=far and mix(1.4,3.85,(i%7)/6)or (.55+i*.08);h=far and mix(.75,3.1,(i%6)/5)or (.8+(i%4)*.35)
   pos=a+V(math.cos(angle)*radius,h+math.sin(t*4+i)*.19,math.sin(angle)*radius*.77)
  elseif i==2 then pos=a+V(-1.02,.87,.04)elseif k==17 or k==18 then pos=a+V(1.02,.88,-.15)end
  if i==1 and k>=13 then show=k==13 and u<.35;pos=a+V(.7,1.45,0)+V(0,u*.8,0)end
  if i==2 and k>=14 then show=k==14 and u<.38;pos=a+V(-.7,1.4,0)+V(u*.3,u*.65,0)end
  if k==16 and i>=3 and i~=16 then pos=V(34.0+(i%7)*1.15,3.7+u*3.8,.4+math.sin(t+i));show=u<.70 end
  for _,h in {head,fhead} do local q=h.Position;if math.abs(pos.X-q.X)<1.0 and math.abs(pos.Y-q.Y)<.60 then pos=V(pos.X,q.Y+.95+(.12*i%3),pos.Z)end end
 local amount=active>3 and .92 or .31;flap(i,pos,t,amount,V(math.cos(angle)*.30,0,-1),show,0)
  if i==1 then p0=pos end
 end
 if k>=17 and k<=18 then flap(16,a+V(1.02,.90,-.10),t,.25,V(0,0,-1),true,0);visible(birds[1],false);p0=birds[16]:GetPivot().Position elseif k>18 or(k>1 and k<8) then visible(birds[16],false)end
 if k==19 then flap(16,a+V(.75,1.2*(1-u),-.7),t,.22,V(0,0,-1),u<.38,u*.8);p0=birds[16]:GetPivot().Position end
 local lpos=V(74.8,3.45,2.75)+V(u*1.5,u*.88,-u*.70);put(leaf,lpos,CFrame.Angles(0,t*1.4,t*.8),k==13 and u>.32)
 local dpos=V(18.7,3.0,-2.75)+V(u*.35,-u*.85,0);put(drop,dpos,CFrame.Angles(0,0,.11*math.sin(t*7)),k==14 and u>.39)
 local spos=V(39.15,3.17,-.75):Lerp(a+V(-.46,.15,-1.65),ease(u));put(star,spos,nil,k==18 or k>=19)
 local calendarPos=a+V(.65,-.35,-1.30);put(cal,calendarPos,nil,k>=19)
 for i,m in ipairs(kites)do local pos=V(36+(i-2)*1.1,1.55,-.15);local rot=CFrame.identity;local show=k==5 or k==6 or(k>=7 and k<=11)or k>=15
  if k==7 then pos=a+V(-.9+(i-2)*.38,-.22+(i%2)*.30,-1.15);rot=CFrame.Angles(.05,0,(i-2)*.21)
  elseif k==8 then pos=(a+V((i-2)*.4,.41,-1.15)):Lerp(V(-1.35+(i-2)*1.3,2.0+i*.35,2.30-i*.42),ease(u));rot=CFrame.Angles(0,t*.7+i,-u*2)
  elseif k>=9 and k<=11 then pos=V(-1.55+(i-2.5)*1.02,1.25,2.15-i*.32)
  elseif k==15 then pos=V(34.2+i*.94,1.45,-2.65);if u>.58 then pos=pos:Lerp(V(35.8+i*.85,2.5+(i%2)*.35,-1.85),ease((u-.58)/.42))end
  elseif k>=16 and k<=19 then pos=V(34.0+i*1.65,5.0+i*.48+math.sin(t*1.8+i)*.33,.55+math.cos(t+i)*.34);rot=CFrame.Angles(0,.15*math.sin(t*2+i),.14*math.sin(t*2+i))
  elseif k==20 then pos=V(34.0+i*1.65,5.3+i*.50+math.sin(t*2+i)*.3,.55);if i==4 then pos=V(39.4,3.2+u*4.15,-.15+u*.8)end end
  put(m,pos,rot,show)
 local p=strings[i];local origin=i==4 and girl:GetPivot().Position+V(.6,.28,-.55)or a+V((i-2)*.42,.25,-.63);local tip=pos+V(0,-.18,0);p.LocalTransparencyModifier=(k>=16)and 0 or 1;local delta=tip-origin;p.Size=V(.026,.026,delta.Magnitude);p.CFrame=CFrame.lookAt((tip+origin)/2,tip)
 end
 for i,p in ipairs(ribbons)do p.LocalTransparencyModifier=(k==16 and u>.4)and 0 or 1;local a=t*3+i*.6;p.CFrame=CF(35+(i%8)*.7+math.sin(a)*.4,4.7+(i%6)*.36+u*.8,.2+math.cos(a)*.45)*CFrame.Angles(math.sin(a)*1.2,0,a)end
 local right,left=nil,nil
 if k==3 then right=bpos+V(.0,0,.30) elseif k==4 then right=canpos+V(.0,.1,.25) elseif k==7 then right=bpos+V(0,0,.25);left=canpos+V(0,.1,.25)elseif k==8 then right=bpos+V(0,.1,.1);left=canpos+V(0,.2,.1)elseif k==10 then right=a+V(1.24,.87,-.8);left=a+V(-.95,.65,-.65)elseif k==12 or k==13 then right=bpos+V(.16,.13,.1)elseif k==14 then right=canpos+V(.1,.10,.20)elseif k==15 then right=kites[1]:GetPivot().Position+V(0,0,.1)elseif k==18 then right=nil;left=nil elseif k==19 then right=nil;left=nil elseif k==20 then right=nil;left=nil end
 reach(rightMotor,rightBase,rightArm,right);reach(leftMotor,leftBase,leftArm,left);ik.Weight=(k==12 or k==13 or k==15)and 1 or 0;goal.CFrame=CF((k==15 and kites[2]:GetPivot().Position or bpos)+V(.05,.13,.22))
 if k==9 then girl:PivotTo(CFrame.lookAt(V(2.75,2.85+height(5.4),5.4),V(2.75,2.85+height(5.4),3.6)))else girl:PivotTo(CF(39.15,2.95,-.28))end
 if k<=11 then focus=p0 or (k==3 and bpos or a+V(.2,1.2,0));if k==3 then focus=bpos+V(0,.05,0)elseif k==4 then focus=canpos elseif k==5 or k==6 then focus=p0 or kites[1]:GetPivot().Position elseif k==7 then focus=bpos end
 elseif k==12 then focus=bpos elseif k==13 then focus=bpos elseif k==17 then focus=p0 or girl.Head.Position elseif k==18 then focus=spos elseif k==19 then focus=calendarPos end
 shot(k,u,a,f,focus,t)
end
local gui=Instance.new("ScreenGui",player.PlayerGui);gui.Name="UmbrellaPreview";gui.IgnoreGuiInset=true;gui.ResetOnSpawn=false
local button=Instance.new("TextButton",gui);button.Name="PlayStory";button.Size=UDim2.fromOffset(200,44);button.Position=UDim2.fromScale(.5,.91);button.AnchorPoint=Vector2.new(.5,1);button.BackgroundColor3=C(29,43,62);button.TextColor3=C(255,255,255);button.Text="Play story";button.Font=Enum.Font.GothamBold;button.TextSize=17
local start,ended;local perf={n=0,sum=0,max=0,bad=0};button.Activated:Connect(function()start=nil;ended=false;S:SetAttribute("Start",true);S:SetAttribute("Finished",false);button.Visible=false end);S:SetAttribute("DirectorReady",true)
Run:BindToRenderStep("PromiseDirector",Enum.RenderPriority.Camera.Value+1,function(dt)
 if S:GetAttribute("Start")and not start then start=os.clock();button.Visible=false end;local endTime=tonumber(S:GetAttribute("EndOffset"))or D;local t=start and math.min(endTime,os.clock()-start+(tonumber(S:GetAttribute("StartOffset"))or 0))or tonumber(S:GetAttribute("PreviewTime"))or 0
 S:SetAttribute("StoryTime",t);if start and not ended then perf.n+=1;perf.sum+=dt;perf.max=math.max(dt,perf.max);if dt>.05 then perf.bad+=1 end end
 local k=1;for i=1,#T do if t>=T[i].start then k=i end end;local stop=T[k+1]and T[k+1].start or D;local u=math.clamp((t-T[k].start)/math.max(.15,stop-T[k].start),0,.999);scene(k,u,t)
 if start and t>=endTime and not ended then ended=true;S:SetAttribute("Finished",true);S:SetAttribute("Stats",string.format("frames=%d avgFPS=%.2f maxFrame=%.3f lag=%d",perf.n,perf.n/math.max(perf.sum,.1),perf.max,perf.bad));button.Visible=not S:GetAttribute("Recording");print(S:GetAttribute("Stats"))end
end)
