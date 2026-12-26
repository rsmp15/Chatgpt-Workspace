local Run=game:GetService("RunService");local Lighting=game:GetService("Lighting");local player=game.Players.LocalPlayer
local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB
local S=workspace:WaitForChild("GravityUmbrella");local E=S:WaitForChild("TimeProduction")
local lead=S:WaitForChild("LeadDummy");local friend=S:WaitForChild("Friend");local head=lead:WaitForChild("Head");local fhead=friend:WaitForChild("Head");task.wait(.8)
local function hide(m)for _,d in m:GetDescendants() do if d:IsA("BasePart")then d.LocalTransparencyModifier=1 end end end;if player.Character then hide(player.Character)end;player.CharacterAdded:Connect(hide)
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

local T={{start=0.18,finish=3.7853,key="hook"},{start=3.9953,finish=8.5607,key="world"},{start=8.7707,finish=14.6373,key="work"},{start=14.8473,finish=20.1807,key="token"},{start=20.3907,finish=26.0227,key="bakery"},{start=26.2327,finish=30.6487,key="why"},{start=30.8587,finish=35.552,key="borrow"},{start=35.762,finish=41.5647,key="freeze"},{start=41.7747,finish=47.172,key="escape"},{start=47.382,finish=51.3287,key="rule"},{start=51.5387,finish=57.5333,key="offer"},{start=57.7433,finish=63.5247,key="helper"},{start=63.7347,finish=70.3053,key="teams"},{start=70.5153,finish=75.1233,key="spill"},{start=75.3333,finish=81.4987,key="finish"},{start=81.7087,finish=86.9353,key="return"},{start=87.1453,finish=91.796,key="restart"},{start=92.006,finish=98.2353,key="reveal"},{start=98.4453,finish=103.5867,key="meaning"},{start=103.7967,finish=111.0073,key="end"}};local D=111.66666666666667
local camera=workspace.CurrentCamera;local baker=E:WaitForChild("Baker");local helper=E:WaitForChild("Helper")
local F=friend:WaitForChild("PerformanceHead"):WaitForChild("FaceControls");local neck=torso:WaitForChild("Neck");local n0=neck.C0
local orig={};for _,m in E:GetChildren()do if m:IsA("Model")then orig[m]=m:GetPivot()end end
local function ease(x)x=math.clamp(x,0,1);return x*x*(3-2*x)end
local function mix(a,b,u)return a+(b-a)*u end
local function vis(m,v)if m:GetAttribute("LocalVisibility")==v then return end;m:SetAttribute("LocalVisibility",v);for _,p in m:GetDescendants()do if p:IsA("BasePart")then p.LocalTransparencyModifier=v and 0 or 1 elseif p:IsA("SurfaceGui")or p:IsA("BillboardGui")then p.Enabled=v end end end
local function put(m,p,spin,show)m:PivotTo(CF(p)* (spin or CFrame.identity)*orig[m].Rotation);if show~=nil then vis(m,show)end end
local c=E.Clock;local coin=E.Coin;local bowl=E.TokenBowl;local cake=E.Cake;local flour=E.FlourBag;local pin=E.RollingPin;local tray=E.Tray;local icing=E.PipingBag;local bus=E.Bus;local bell=E.SchoolBell;local berry=E.Berry;local box=E.BerryBox
local fgoal=Instance.new("Part",E);fgoal.Anchored=true;fgoal.CanCollide=false;fgoal.Transparency=1;fgoal.Size=V(.1,.1,.1)
local trg=attach("Target",fgoal);local ik=Instance.new("IKControl",friend.Humanoid);ik.Name="BakeryRight";ik.Type=Enum.IKControlType.Position;ik.ChainRoot=friend:WaitForChild("RightUpperArm");ik.EndEffector=friend:WaitForChild("RightHand");ik.Target=trg;ik.SmoothTime=.06;ik.Weight=0
local decor=E:WaitForChild('BirthdayDecor');local slice=E:WaitForChild('CakeSlice');local confetti={};for i=1,24 do local p=Instance.new('Part',E);p.Name='PartyConfetti';p.Anchored=true;p.CanCollide=false;p.Size=V(.12,.14,.035);p.Color=({C(223,92,118),C(255,189,62),C(84,178,172)})[i%3+1];confetti[i]=p end
local drops={};for i=1,30 do local d=Instance.new("Part",E);d.Name="FountainDroplet";d.Size=V(.075,.14,.075);d.Shape=Enum.PartType.Ball;d.Material=Enum.Material.Glass;d.Color=C(100,194,234);d.Anchored=true;d.CanCollide=false;drops[i]=d end
local tokens={};for i=1,24 do local d=coin.Root:Clone();d.Name="TimeToken"..i;d.Parent=E;d.Anchored=true;d.CanCollide=false;tokens[i]=d end
local function positions(k,u)
 local a,f=V(0,3,1.0),V(-2.9,3.15,.8);local walking=false
 if k==1 then a=V(0,3,1);f=V(-2.9,3.15,.8)
 elseif k==2 then a=V(3.7,3,2.4);f=V(-3.7,3.15,2.1)
 elseif k==3 then a=V(1.9,3,2.4);f=V(-2.6,3.15,2.1)
 elseif k==4 then a=V(mix(.25,8,ease(u)),3,1.0);f=V(mix(-2.7,5,ease(u)),3.15,1);walking=true
 elseif k>=5 and k<=7 then a=V(83.45,3.22,5.12);f=V(86.7,3.37,5.14)
 elseif k==8 then a=V(13,3,-2.1);f=V(10,3.15,-2.1)
 elseif k==9 then a=V(mix(7,1.9,ease(u)),3,2.4);f=V(mix(4,-2.6,ease(u)),3.15,2.1);walking=true
 elseif k==10 then a=V(3.3,3,2.4);f=V(-3.3,3.15,2.1)
 elseif k>=11 and k<=15 then a=V(83.7,3.22,5.12);f=V(86.3,3.37,5.12)
 elseif k==16 then a=V(1.75,3,2.4);f=V(-1.85,3.15,2.2);walking=u<.34
 elseif k==17 then a=V(-11.0,3,-5.9);f=V(-13.5,3.15,-5.9)
 elseif k==20 then a=V(81.65,3.22,5.25);f=V(88,3.37,5.25)
 else a=V(83.7,3.22,5.12);f=V(86.3,3.37,5.12)end
 return a,f,walking
end
local function face(k,u,t)
 local surprised=(k==1 or k==7 or k==8 or k==9 or k==14 or k==17 or k==18)and .73 or .08
 local worry=(k==10 or k==11 or k==14)and .60 or 0
 local happy=k>=15 and .69 or k==12 and .4 or .12
 local blink=math.max(0,1-math.abs(t%3.6-.08)/.08);F.LeftEyeClosed=blink;F.RightEyeClosed=blink
 F.LeftOuterBrowRaiser=surprised;F.RightOuterBrowRaiser=surprised;F.LeftInnerBrowRaiser=worry;F.RightInnerBrowRaiser=worry;F.JawDrop=surprised*.38;F.EyesLookUp=surprised*.55;F.EyesLookDown=(k==12 or k==13 or k==15)and .44 or 0;F.LeftLipCornerPuller=happy;F.RightLipCornerPuller=happy;F.LeftLipCornerDown=.4*worry;F.RightLipCornerDown=.4*worry
 neck.C0=CF(n0.Position)*CFrame.Angles(math.rad(surprised*10-worry*8),math.rad(math.sin(math.pi*u)*7),math.rad(2*math.sin(t*1.8)))*n0.Rotation
end
local function poseActor(actor,p,arm,target)
 actor:PivotTo(CFrame.lookAt(p,p+V(0,0,-1)));local limb=actor:FindFirstChild(arm,true)
 if limb and limb:IsA("BasePart") and target then local anchor=limb.Position+V(0,limb.Size.Y*.45,0);local dir=target-anchor;if dir.Magnitude>.1 then local y=-dir.Unit;local z=V(0,0,1);local x=y:Cross(z);if x.Magnitude>.1 then x=x.Unit;z=x:Cross(y).Unit;limb.CFrame=CFrame.fromMatrix(anchor+dir.Unit*limb.Size.Y*.5,x,y,z)end end end
end
local function shot(k,u,a,f,loc,t)
 local sub=math.min(2,math.floor(u*3));local mid=(a+f)/2;local trg,off,fov
 if k==1 then
  if sub==0 then trg=V(0,5.9,3.2);off=V(.5,1,-8.7);fov=40
  elseif sub==1 then trg=E.Bakery.Oven.Position+V(0,.38,-.3);off=V(-2.5,1.1,-8.4);fov=43
  else trg=head.Position;off=V(-.45,.3,-6.2);fov=39 end
 elseif k==17 and sub==2 then trg=head.Position;off=V(-.4,.5,-6.1);fov=41
 elseif k==8 or k==17 then
  if sub==0 then trg=bell:GetPivot().Position;off=V(-.5,.25,-5.9);fov=37
  elseif sub==1 then trg=bus:GetPivot().Position;off=V(5.5,3.0,-8.4);fov=47
  else trg=V(-12,1.9,-6.0);off=V(3.7,3.2,-5.1);fov=43 end
 elseif k==4 then trg=mid+V(0,.6,0);off=sub==0 and V(-1.2,3.4,-13) or sub==1 and V(-2,1,-10)or V(.3,.45,-6.8);fov=46
 elseif sub==0 then
  if k==2 or k==3 or k==9 or k==10 or k==16 then trg=V(0,4.2,2.0);off=V(-2.2,2.1,-12.3);fov=45
  elseif k>=5 and k<=7 or k>=11 and k<=15 or k>=18 then trg=V(85,4.0,4.35);off=V(-.5,1.35,-11.2);fov=48
  else trg=mid+V(0,.4,0);off=V(1,2.1,-11);fov=47 end
 elseif sub==1 then
  if k==2 then trg=V(0,3.12,3.28);off=V(-.9,.75,-5.8)
  elseif k==3 or k==9 then trg=coin:GetPivot().Position;off=V(1.1,.8,-4.6)
  elseif k==10 then trg=V(0,3.14,3.2);off=V(0,.65,-10.4)
  elseif k==5 or k==7 or k==16 then trg=bowl:GetPivot().Position+V(0,.3,0);off=V(.3,.8,-4.8)
  elseif k==6 then trg=baker.Head.Position;off=V(.0,.7,-4.0)
  elseif k==11 then trg=baker.Head.Position;off=V(.0,.7,-4.0)
  elseif k==12 then trg=pin:GetPivot().Position;off=V(-.6,1.8,-5.1)
  elseif k==13 then trg=box:GetPivot().Position+V(0,.3,0);off=V(-1,1.0,-5)
  elseif k==14 or k==15 then trg=cake:GetPivot().Position+V(0,.60,0);off=V(-.5,.8,-5.3)
  elseif k==18 then trg=baker.Head.Position;off=V(.0,.7,-4.0)
  elseif k==19 then trg=helper.Head.Position;off=V(-2.5,.7,-6.8)
  elseif k==20 then trg=slice:GetPivot().Position+V(0,.35,0);off=V(-1.45,.85,-4.1)
  else trg=head.Position;off=V(.35,.6,-6.5)end
  fov=(k==2 or k==10)and 48 or 38
 else
  if k==20 then trg=baker.Head.Position;off=V(.6,.50,-5.4);fov=43
  elseif k==5 or k==6 or k==11 or k==18 or k==19 then trg=baker.Head.Position;off=V(.0,.55,-3.7);fov=49
  elseif k==7 or k==12 or k==14 or k==15 then trg=V(85,3.5,4.4);off=V(4.7,4,-12);fov=48
  elseif k==13 or k==16 then trg=fhead.Position;off=V(.35,.25,-6.5);fov=40
  else trg=head.Position;off=V(-.4,.3,-6.45);fov=40 end
 end
 off*=1-.032*((u*3)%1);camera.CameraType=Enum.CameraType.Scriptable;camera.CFrame=CFrame.lookAt(trg+off,trg);camera.FieldOfView=fov
 local d=Lighting:FindFirstChild("DirectorDOF");if d then d.FocusDistance=off.Magnitude;d.InFocusRadius=fov<42 and 3.0 or 13;d.FarIntensity=.09 end
end
local function scene(k,u,t)
 local a,f,moving=positions(k,u);lead:PivotTo(CFrame.lookAt(a,a+V(0,0,-1)));friend:PivotTo(CFrame.lookAt(f,f+V(0,0,-1)))
 leadMotion(moving and "walk" or (k==18 and "wave"or "idle"),moving and 1.5 or .75);friendMotion(moving and "walk"or(k==18 and "wave"or "idle"),moving and 1.5 or .75);face(k,u,t)
 Lighting.ClockTime=14.3;local indoor=k==1 and u>.333 and u<.666 or k>=5 and k<=7 or k>=11 and k<=15 or k>=18;Lighting.Brightness=indoor and 1.10 or 1.95;Lighting.Ambient=indoor and C(92,83,82) or C(130,127,138);Lighting.OutdoorAmbient=indoor and C(106,91,87) or C(162,164,174)
 local stopped=k==1 or k>=8 and k<=16;local tick=stopped and .15 or ((t*.15)%1)
 local clockpos=V(0,6.4,3.17);local ma=math.rad(-54+tick*33);local ha=math.rad(90-10*tick)
 c.Minute.CFrame=CF(clockpos)*CFrame.Angles(0,0,ma)*CF(0,.72,0);c.Hour.CFrame=CF(clockpos+V(0,0,-.045))*CFrame.Angles(0,0,ha)*CF(0,.49,0)
 local rules=c.ClockSign.Rules.Text;rules.Text=k==10 and "RETURN ALL MINUTES" or "BORROW A MINUTE"
 local cp=V(.3,2.12,2.7);if k==3 then cp=cp:Lerp(a+V(1.14,-.04,-1.45),ease(u));elseif k==4 or k==9 then cp=a+V(1.14,-.04,-1.45)end
 if k==9 and u>.52 then cp=cp:Lerp(V(0,2.0,2.93),math.sin(math.pi*(u-.52)/.48))end
 put(coin,cp,nil,k==3 or k==4 or k==9);local bp=V(84.7,2.67,3.3)
 if k==16 then bp=(f+V(.72,-.4,-.93)):Lerp(V(0,2.2,2.65),ease(u))end
 put(bowl,bp,nil,k>=5 and k<=7 or k==11 or k==16)
 for i,p in ipairs(tokens)do local show=k==7 and i<=math.floor(u*24)or k==16 and i<=math.floor((1-u)*24)
 p.LocalTransparencyModifier=show and 0 or 1
 local x=i%5*.18;local ang=i*2.4;if k==16 then local z=(i/24+u)%1;p.CFrame=CF(bp+V(math.cos(ang)*.23,.35+z*.8,math.sin(ang)*.2+z*.42))*CFrame.Angles(0,t*3,ang)else p.CFrame=CF(bp+V(math.cos(ang)*.40,.18+(i%3)*.10,math.sin(ang)*.40))*CFrame.Angles(0,i,math.pi/2)end
 end
 local flourpos=V(83.7,2.65,3.68);if k==4 then flourpos=a+V(.76,-.25,-1.0)end
 put(flour,flourpos,nil,k==4 or k==5 or k==6 or k==12)
 local cakePos=V(85,2.49,4.1)
 if k==14 then local f1=math.sin(math.pi*ease(u));cakePos=V(85,2.49,4.1):Lerp(a+V(.62,-.35,-.9),f1);end
 put(cake,cakePos,k==14 and CFrame.Angles(0,0,math.sin(math.pi*u)*.19)or nil,k>=5 and k<=7 or k>=11 and k<=15 or k>=18)
 for _,p in cake:GetChildren()do if p:IsA("BasePart") then if p.Name=="TopLayer"or p.Name=="TopIcing"or p.Name:find("Strawberry")or p.Name:find("Flame")or p.Name:find("Candle")then p.LocalTransparencyModifier=(k>=15 and (k~=15 or u>.25))and 0 or 1 end end end
 local ppos=V(86,2.57,3.15);if k==12 then ppos+=V(.3*math.sin(t*5),0,.16*math.sin(t*4))end;put(pin,ppos,CFrame.Angles(t*.7,0,0),k==12)
 local ipos=V(84,3.25,3.18);if k==15 then ipos=V(85+.4*math.sin(t*4),3.75,4.0+.42*math.cos(t*4))end;put(icing,ipos,CFrame.Angles(0,0,.42),k==12 or k==15)
 local tpos=V(88,2.48,4.1);if k==13 then tpos=tpos:Lerp(V(89.5,2.6,6.5),ease(u))end;put(tray,tpos,nil,k==12 or k==13)
 local boxpos=V(82,2.52,3.4);if k==13 then boxpos=V(80.9,2.4,5.3):Lerp(V(84,2.51,4.1),ease(u))end;put(box,boxpos,nil,k==13 or k==15)
 local berrypos=k==15 and V(84,2.7,3.4):Lerp(V(85,3.77,4.1),ease(u))or V(84,2.65,3.3);put(berry,berrypos,nil,k==15 and u<.84)
 local gift=E.BirthdayGift;put(gift,V(82.1,2.67,4.1),nil,k==18 or k==19 or k==20);vis(decor,k>=18);put(slice,V(83.9,2.53,3.78),nil,k==20);for i,p in ipairs(confetti)do local z=(i/24+u*.7)%1;p.LocalTransparencyModifier=(k==18 and u>.12 and u<.75)and 0 or 1;p.CFrame=CF(85+2.8*math.sin(i*2.3),6.4-z*3.5,6.2+1.0*math.cos(i*1.9))*CFrame.Angles(i+u*8,t*2,i*.3)end
 local buspos=orig[bus].Position+(k==17 and V(11*ease(u),0,0)or V(0,0,0));put(bus,buspos,nil,true)
 put(bell,orig[bell].Position,CFrame.Angles(0,0,stopped and .32 or .32*math.sin(t*5)),true)
 for i,p in ipairs(drops)do local phase=stopped and i/31 or (t*1.25+i/31)%1;local ang=i*2.4
  if k==17 and u>.62 and i<=12 then local r=(u-.62)/.38; p.CFrame=CF(V(-12,2.0,-6.0):Lerp(head.Position+V(.12*math.sin(ang),.15*math.cos(ang),-.6),r))else p.CFrame=CF(-12+math.cos(ang)*phase*.85,1.75+math.sin(math.pi*phase)*.8,-6+math.sin(ang)*phase*.85)end
 end
 local bpActor=V(85,3.17,6.7);if k==18 then bpActor+=V(0,.25*math.sin(math.pi*u),-.25*ease(u))elseif k==20 then bpActor=V(84.12,3.17,5.08)end
 poseActor(baker,bpActor,"Right Arm",(k>=5 and k<=7 or k==11)and V(85.2,3.1,4.3)or(k==15 or k==18 or k==19)and V(85.5,3.5,4.5)or k==20 and V(84.0,3.1,3.78)or nil)
 local helperpos=V(81.4,2.9,5.6);if k==13 then helperpos=helperpos:Lerp(V(82.6,2.9,5.2),ease(u))end
 poseActor(helper,helperpos,"RightHand",k==13 and boxpos+V(0,.25,0)or k==18 and helperpos+V(.7,1.25,-.5)or nil)
 local right=nil;local left=nil;ik.Weight=0
 if k==3 or k==9 then right=cp+V(.0,0,.38)
 elseif k==4 then right=flourpos+V(.05,.1,.15)
 elseif k==10 then right=V(.85,2.18,3.12)
 elseif k==12 then right=ipos+V(0,.2,.15);ik.Weight=1;fgoal.CFrame=CF(ppos+V(0,.1,0))
 elseif k==13 then right=boxpos+V(.1,.2,.1);ik.Weight=1;fgoal.CFrame=CF(tpos+V(0,.1,0))
 elseif k==14 then right=cakePos+V(.55,.1,-.05);left=cakePos+V(-.35,.12,-.05)
 elseif k==15 then right=berrypos;left=ipos
 elseif k==16 then right=bp+V(.30,.16,.15);ik.Weight=1;fgoal.CFrame=CF(bp+V(-.3,.16,.05))end
 reach(rightMotor,rightBase,rightArm,right);reach(leftMotor,leftBase,leftArm,left);shot(k,u,a,f,nil,t)
end
local gui=Instance.new("ScreenGui",player.PlayerGui);gui.Name="UmbrellaPreview";gui.IgnoreGuiInset=true;gui.ResetOnSpawn=false
local button=Instance.new("TextButton",gui);button.Name="PlayStory";button.Size=UDim2.fromOffset(200,44);button.Position=UDim2.fromScale(.5,.91);button.AnchorPoint=Vector2.new(.5,1);button.BackgroundColor3=C(29,43,62);button.TextColor3=C(255,255,255);button.Text="Play story";button.Font=Enum.Font.GothamBold;button.TextSize=17
local start,ended;local perf={n=0,sum=0,max=0,bad=0};button.Activated:Connect(function()start=nil;ended=false;S:SetAttribute("Start",true);S:SetAttribute("Finished",false);button.Visible=false end);S:SetAttribute("DirectorReady",true)
Run:BindToRenderStep("TimeDirector",Enum.RenderPriority.Camera.Value+1,function(dt)
 if S:GetAttribute("Start")and not start then start=os.clock();button.Visible=false end
 local endTime=tonumber(S:GetAttribute("EndOffset"))or D;local t=start and math.min(endTime,os.clock()-start+(tonumber(S:GetAttribute("StartOffset"))or 0))or tonumber(S:GetAttribute("PreviewTime"))or 0
 S:SetAttribute("StoryTime",t);if start and not ended then perf.n+=1;perf.sum+=dt;perf.max=math.max(dt,perf.max);if dt>.05 then perf.bad+=1 end end
 local k=1;for i=1,#T do if t>=T[i].start then k=i end end;local stop=T[k+1]and T[k+1].start or D;local u=math.clamp((t-T[k].start)/math.max(.15,stop-T[k].start),0,.999)
 scene(k,u,t)
 if start and t>=endTime and not ended then ended=true;S:SetAttribute("Finished",true);S:SetAttribute("Stats",string.format("frames=%d avgFPS=%.2f maxFrame=%.3f lag=%d",perf.n,perf.n/math.max(perf.sum,.1),perf.max,perf.bad));button.Visible=not S:GetAttribute("Recording");print(S:GetAttribute("Stats"))end
end)
