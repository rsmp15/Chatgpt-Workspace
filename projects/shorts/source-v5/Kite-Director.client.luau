-- Native Studio R6 lead / R15 friend. Voice-clocked, fixed cast and props.
local Run=game:GetService("RunService")
local Lighting=game:GetService("Lighting")
local Players=game:GetService("Players")
local player=Players.LocalPlayer
local V=Vector3.new
local S=workspace:WaitForChild("GravityUmbrella")
local lead=S:WaitForChild("LeadDummy");local friend=S:WaitForChild("Friend")
local P=S:WaitForChild("Props");local umbrella=P:WaitForChild("Umbrella");local bird=P:WaitForChild("Bird");local blue=S:WaitForChild("FriendUmbrella")
local bike=P:WaitForChild("Bicycle")
local head=lead:WaitForChild("Head")
local fhead=friend:WaitForChild("Head")
assert(lead:GetAttribute("AssetID")=="99366607079990")
assert(friend:GetAttribute("AssetID")=="7732869964")
assert(bird:GetAttribute("AssetID")=="13656715867")
assert(umbrella:GetAttribute("AssetID")=="6998909237")
assert(bike:GetAttribute("AssetID")=="5575217438")
pcall(function()game:GetService("GuiService").TouchControlsEnabled=false end)
local function hide(char)for _,d in ipairs(char:GetDescendants())do if d:IsA("BasePart")then d.LocalTransparencyModifier=1 end end end
if player.Character then hide(player.Character)end;player.CharacterAdded:Connect(hide)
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
local blackHandle=umbrella:WaitForChild("Handle")
local switch=umbrella:WaitForChild("GravitySwitch")
local blueHandle=blue:WaitForChild("Handle")
local friendHum=friend:WaitForChild("Humanoid")
local grabTarget=attach("LeadLeftHandContact",leftArm,V(0,-leftArm.Size.Y*.5,0))
local blueGrip=attach("FriendBlueGrip",blueHandle,V(0,-1.28,0))
local function ik(n,root,hand,target)
 local q=Instance.new("IKControl");q.Name=n;q.Type=Enum.IKControlType.Position;q.ChainRoot=friend:WaitForChild(root);q.EndEffector=friend:WaitForChild(hand);q.Target=target;q.SmoothTime=.07;q.Weight=0;q.Parent=friendHum;return q
end
local fLeft=ik("BlueUmbrellaGrip","LeftUpperArm","LeftHand",blueGrip)
local fRight=ik("FriendGrabsLead","RightUpperArm","RightHand",grabTarget)
local wingBody=bird:WaitForChild('Body');local wingRig=bird:WaitForChild('FlightRig');for _,tag in ipairs({'R','L'})do wingBody:WaitForChild(tag..'Shoulder');wingRig:WaitForChild(tag..'Humerus'):WaitForChild(tag..'Elbow')end;local orig={}
for _,m in ipairs(P:GetChildren())do if m:IsA("Model")then orig[m]=m:GetPivot()end end
local baseLead=V(0,3,0);local baseFriend=V(-3.0,3.15,.25)
local function clamp(x)return math.clamp(x,0,1)end
local function ease(x)x=clamp(x);return x*x*(3-2*x)end
local function bt(t,a,b)return ease((t-a)/(b-a))end
local function lerp(a,b,t)return a+(b-a)*t end
local function sec(t,a,b)return t>=a and t<b end
-- Native, skinned dynamic-head controls. Expressions follow the action, never audio.
local neck=lead.Torso:WaitForChild("Neck");local origNeck=neck.C0
local F=friend:WaitForChild("PerformanceHead"):WaitForChild("FaceControls")
local function beat(t,a,b,holdOut)
 return math.clamp((t-a)/.21,0,1)*math.clamp((b-t)/(holdOut or .30),0,1)
end
local function facial(ctrl,t,fr)
 local u=t-(fr and .18 or 0)
 local curiosity=math.max(beat(u,2.75,4.85),beat(u,6.25,8.05))
 local surprise=math.max(beat(u,.2,2.2),beat(u,9.2,11.4),beat(u,12.2,14.7),beat(u,27.7,31.2))
 local worry=math.max(beat(u,15.1,17.95),beat(u,18.15,19.8))
 local relief=math.max(beat(u,4.35,6.22)*(fr and 1 or .25),beat(u,21.7,25.7),beat(u,25.15,26.5))
 local gaze=math.max(beat(u,.15,2.2),beat(u,10.25,14.8),beat(u,17.75,21.6),beat(u,27.35,31.6))
 local blink=0;for _,b in {2.67,5.7,8.11,13.88,16.59,22.55,25.85,29.86} do local dt=u-b;blink=math.max(blink,math.clamp(math.min(dt/.065,(.155-dt)/.09),0,1))end
 ctrl.LeftEyeClosed=blink;ctrl.RightEyeClosed=blink
 ctrl.EyesLookUp=.72*gaze;ctrl.EyesLookDown=.47*curiosity;ctrl.EyesLookLeft=(fr and .46 or .10)*(1-gaze);ctrl.EyesLookRight=(fr and .06 or .37)*beat(u,17.9,22)
 ctrl.LeftOuterBrowRaiser=.61*surprise+.35*curiosity;ctrl.RightOuterBrowRaiser=.64*surprise+.09*curiosity
 ctrl.LeftInnerBrowRaiser=.28*surprise+.63*worry;ctrl.RightInnerBrowRaiser=.26*surprise+.61*worry
 ctrl.LeftEyeUpperLidRaiser=.68*surprise+.28*worry;ctrl.RightEyeUpperLidRaiser=.7*surprise+.28*worry
 ctrl.LeftBrowLowerer=.16*curiosity;ctrl.RightBrowLowerer=.3*curiosity
 ctrl.JawDrop=.44*surprise+.17*worry
 ctrl.Funneler=.33*surprise;ctrl.LeftLipCornerPuller=.08+.55*relief;ctrl.RightLipCornerPuller=.10+.61*relief
 ctrl.LeftLipCornerDown=.46*worry;ctrl.RightLipCornerDown=.40*worry;ctrl.LeftCheekRaiser=.38*relief;ctrl.RightCheekRaiser=.41*relief
end
local function face(t)
 facial(F,t,true)
 local up=math.max(beat(t,.2,2.25),beat(t,9.3,14.5),beat(t,17.9,21.95),beat(t,27.55,31.3))
 local curious=math.max(beat(t,2.8,4.85),beat(t,6.3,8.2))
 local friendLook=beat(t,4.5,6.2)+beat(t,14.6,16.4)
 local relief=beat(t,22.1,25.75);local peck=beat(t,25.95,27.3)
 -- Retain the exact source's printed eyes/mouth, and do not draw new features over them.
 -- Original R6 neck basis: multiply in body space to keep eyelines anatomical.
 local pitch=11*up-8*curious-4*peck+2*math.sin(t*5)*relief
 local yaw=12*friendLook-9*beat(t,18.1,22.2)
 local roll=4*curious-3.2*beat(t,15.1,17.8)
 neck.C0=CFrame.new(origNeck.Position)*CFrame.Angles(math.rad(pitch),math.rad(yaw),math.rad(roll))*origNeck.Rotation
end


local function positions(t)
 local a=baseLead;local f=baseFriend
 if t<2.35 then a=V(0,3,0);f=V(-2.8,3.15,.25)
 elseif t<4.6 then a=V(.9*(1-bt(t,2.35,4.6)),3,0);f=V(-4+.8*bt(t,2.35,4.6),3.15,.3)
 elseif t<12.3 then a=baseLead;f=baseFriend
 elseif t<14.8 then local k=bt(t,12.4,14.4);a=V(.2,3+4.3*k,0);f=V(-3+1.12*bt(t,12.3,13.05),3.15+4.3*k,.25)
 elseif t<23.18 then local k=math.sin(t*2.0)*.12;a=V(.2,7.3+k,0);f=V(-1.88,7.45+k,.25)
 elseif t<25.7 then local k=bt(t,23.55,25.35);a=V(.2,lerp(7.3,3,k),0);f=V(-1.88,lerp(7.45,3.15,k),.25)
 else a=V(.2,3,0);f=V(-2.0,3.15,.25)end
 return a,f
end
local function propElevation(t,m)
 if t<2.35 then return m==bike and 7.3+math.sin(t*2)*.25 or 0 end
 local height=0
 if m.Name=="Fruit1" then height=3.1*bt(t,8.5,9.7)+4.9*bt(t,9.7,12.5) elseif string.match(m.Name,"Fruit") then height=8*bt(t,10.05,12.5)
 elseif string.match(m.Name,"Crate") then height=5.9*bt(t,10.05,11.6)
 elseif m==bike then height=7.3*bt(t,10.8,12.45)end
 if t>23.5 then height*=1-bt(t,23.5,25.4)end
 if t>26.6 then height+=((m==bike and 7.3)or 5.5)*bt(t,26.6,30.9)end
 return height
end
local function floatProps(t)
 for m,cf in pairs(orig)do if m~=umbrella and m~=bird then
  local h=propElevation(t,m);local phase=cf.Position.X*1.3+cf.Position.Z
  m:PivotTo(cf*CFrame.new(math.sin(t*2.1+phase)*math.min(.45,h*.10),h,math.cos(t*1.7+phase)*math.min(.25,h*.07))*CFrame.Angles(0,0,math.sin(t*1.3+phase)*math.min(.30,h*.04)))
 end end
end
local birdHome=V(3.1,6.15,-1.25)
local function playAction(t,a,f)
 local inAir=sec(t,13.0,25.3)
 local leadState=(sec(t,2.35,4.6)and "walk")or(sec(t,12.4,13.4)and "jump")or(inAir and "fall")or(sec(t,27.6,29.5)and "wave")or"idle"
 local fState=(sec(t,2.35,4.6)and "walk")or(sec(t,12.35,13.4)and "jump")or(inAir and "fall")or"idle"
 leadMotion(leadState,leadState=="walk"and .62 or 1);friendMotion(fState,fState=="walk"and .65 or 1)
 -- Right arm grips black prop. Solve the R6 rigid arm from its actual shoulder joint.
 local targetR=a+V(1.25,.8,-.8)
 if sec(t,14.95,22.65)then targetR=a+V(.9,1.2,-.9)end
 local tip=reach(rightMotor,rightBase,rightArm,targetR)
 local held=not sec(t,15.7,22.65)
 local anchor=tip+V(0,1.28,0)
 local up
 if t<15.7 then up=anchor
 elseif t<18.8 then local k=bt(t,15.7,18.8);up=V(lerp(1.6,3.8,k),lerp(9.5,12.6,k),lerp(-.8,1.4,k))
 elseif t<21.0 then up=V(3.8,12.6+math.sin(t*3)*.15,1.4)
 elseif t<22.65 then up=V(3.8,12.6,1.4):Lerp(anchor,bt(t,21.0,22.65))
 else up=anchor end
 local tilt=(not held)and math.sin(t*2.6)*.22 or -.04
 umbrella:PivotTo(CFrame.new(up)*CFrame.Angles(0,0,tilt))
 -- Left arm either reaches button or holds friend's hand. Blue prop remains separate throughout.
 local press=sec(t,7.95,8.75)or sec(t,23.1,23.65)
 local handGrab=sec(t,12.2,23.0)
 if press then reach(leftMotor,leftBase,leftArm,switch.Position)
 elseif handGrab then reach(leftMotor,leftBase,leftArm,f+V(1.10,.65,-.48))
 elseif t<2.35 then reach(leftMotor,leftBase,leftArm,a+V(-1.2,1.2,-.6))
 else reach(leftMotor,leftBase,leftArm,nil)end
 blue:PivotTo(CFrame.new(f+V(-1.65,2.6,-.08))*CFrame.Angles(0,0,.03))
 fLeft.Weight=.86;fRight.Weight=handGrab and .94 or 0
 -- V4: use the same original robin throughout. The mesh faces -X in this model's bind frame.
 -- Old neck/tail transforms displaced its eyes: leave imported bones at rest; rotate complete bird to look.
 local flap=bt(t,17.80,18.10)*(1-bt(t,25.04,25.60))
 local hover=bt(t,25.91,26.3)*(1-bt(t,27.02,27.51))
 local flight=math.max(flap,hover)
 local theta=(t-17.8)*math.pi*2*3.7
 local glide=bt(t,19.37,19.62)*(1-bt(t,19.85,20.05))
 local flapA=flight*(1-.81*glide)
 local yaw=-.09;local pitch=.043*math.sin(t*3)+.08*flapA*math.sin(theta-.6)
 if sec(t,25.9,27.52)then pitch+=.30*math.sin(math.pi*bt(t,26.12,26.68))end
 local rot=CFrame.Angles(.045*flapA*math.cos(theta),yaw,pitch)
 local perch=birdHome
 local beak=V(-.75,.455,0)
 local grip=up+V(.02,-1.16,-.03)
 local contact=grip-rot:VectorToWorldSpace(beak)
 local perch2=switch.Position+V(.92,-.05,.06)
 local bp=perch
 if t<17.8 then bp=perch+V(0,.016*math.sin(t*4),0)
 elseif t<20.72 then local k=bt(t,17.8,20.72);bp=perch:Lerp(contact,k)+V(.58*math.sin(math.pi*k),1.10*math.sin(math.pi*k),-1.45*math.sin(math.pi*k))
 elseif t<23.14 then bp=contact
 elseif t<25.54 then local k=bt(t,23.14,25.54);bp=contact:Lerp(perch2,k)+V(.85*math.sin(math.pi*k),.54*math.sin(math.pi*k),0)
 elseif t<26.7 then bp=perch2:Lerp(switch.Position-rot:VectorToWorldSpace(beak),bt(t,25.91,26.60))
 else bp=(switch.Position-rot:VectorToWorldSpace(beak)):Lerp(perch2,bt(t,26.76,27.5))end
 bird:PivotTo(CFrame.new(bp)*rot)
 local body=wingBody;local rig=wingRig
 for j,tag in ipairs({"R","L"})do local side=j==1 and -1 or 1
  local shoulder=body[tag.."Shoulder"];local elbow=rig[tag.."Humerus"][tag.."Elbow"]
  -- Rotate about the flight direction rather than translating loose feather sprites. Wrist lags shoulder.
  local sweep=math.rad(63)*(1-flight)+math.rad(6)*flight
  local stroke=math.rad(-36)*(1-flight)+flight*math.rad(9)+flapA*math.rad(55)*math.sin(theta)
  shoulder.C0=CFrame.new(-.11,.17,.22*side)*CFrame.Angles(-side*stroke,side*sweep,0)
  elbow.C0=CFrame.new(.045,.015,.52*side)*CFrame.Angles(-side*flapA*.40*math.sin(theta-.74),side*(.65*(1-flight)+.065+.22*flapA*(.5+.5*math.cos(theta))),0)
 end
 return up,bp
end

local vendors={}
for _,h in ipairs(S.CinematicMarketAssets:GetDescendants())do if h:IsA("Humanoid")and h.Parent:IsA("Model")then
 local m=h.Parent;local cf=m:GetPivot();local arms={}
 for _,q in ipairs(m:GetChildren())do if q:IsA("BasePart")and q.Name:lower():find("arm")then table.insert(arms,{q=q,cf=cf:ToObjectSpace(q.CFrame),side=q.Name:find("Left")and -1 or 1})end end
 table.insert(vendors,{m=m,cf=cf,arms=arms})
end end
local function vendorAct(t)
 local k=sec(t,8.5,25.3)and .67+.18*math.sin(t*4)or sec(t,26.6,32)and .6 or 0
 for _,v in ipairs(vendors)do local cf=v.cf*CFrame.Angles(-.12*k,0,math.sin(t*3)*.09*k);v.m:PivotTo(cf);for _,r in ipairs(v.arms)do r.q.CFrame=cf*r.cf*CFrame.Angles(-.8*k,0,.3*k*r.side)end end
end
local cam=workspace.CurrentCamera
local function shot(t,a,f,u,b)
 local pos,target,fov
 local ah=head.Position;local fh=fhead.Position
 local mid=(a+f)*.5+V(0,.65,0)
 if t<1.05 then target=bike:GetPivot().Position;pos=target+V(-5.25,1.28,-8.7);fov=39
 elseif t<2.35 then target=ah+V(0,.03,0);pos=target+V(.35,.33,-6.5);fov=42
 elseif t<3.45 then target=V(-.6,3.6,1.1);pos=target+V(-.6,3.4,-15.5);fov=53
 elseif t<4.60 then target=mid+V(0,.55,0);pos=target+V(-.1,1.1,-10.4);fov=50
 elseif t<6.25 then target=fh+V(-.05,.27,0);local look=fhead.CFrame.LookVector;local flat=V(look.X,0,look.Z).Unit;pos=target+flat*8.5+V(.12,.37,0);fov=43
 elseif t<7.95 then target=(ah+switch.Position)*.5;pos=target+V(1.0,.1,-7.2);fov=42
 elseif t<8.72 then target=switch.Position;pos=target+V(-1.3,-.35,-4.5);fov=37
 elseif t<10.05 then target=P.Fruit1:GetPivot().Position+V(0,-.50,0);pos=target+V(5.9,2.3,2.6);fov=43
 elseif t<10.95 then target=P.Crate2:GetPivot().Position+V(0,-.35,0);pos=target+V(-6.2,2.8,2.5);fov=47
 elseif t<12.30 then target=bike:GetPivot().Position;pos=target+V(2.1,.85,-7.6);fov=42
 elseif t<13.22 then target=mid+V(0,.45,0);pos=target+V(-.3,.70,-12.2);fov=50
 elseif t<14.85 then target=mid+V(0,.9,0);pos=target+V(.6,3.3,-16.8);fov=51
 elseif t<15.70 then target=mid+V(.55,.65,0);pos=target+V(-2.35,1.55,-11.5);fov=45
 elseif t<16.90 then target=(u+ah)*.5;pos=target+V(1.4,.45,-9.2);fov=46
 elseif t<17.82 then target=u;pos=target+V(.5,1.25,-8.5);fov=42
 elseif t<19.55 then target=b;pos=target+V(-2.8,2.12,-7.0);fov=37
 elseif t<20.95 then target=b;pos=target+V(-1.7,1.5,-6.5);fov=40
 elseif t<22.0 then target=b+V(-.1,-.03,0);pos=target+V(1.15,-.75,-6.2);fov=40
 elseif t<23.18 then target=mid+V(.6,1.0,0);pos=target+V(.1,1.1,-11.8);fov=44
 elseif t<24.0 then target=switch.Position;pos=target+V(.9,-.3,-4.6);fov=37
 elseif t<25.0 then target=mid+V(.5,1.0,1);pos=target+V(-.25,4,-17.4);fov=54
 elseif t<25.95 then target=ah+V(0,.1,0);pos=target+V(.14,.28,-6.4);fov=42
 elseif t<27.65 then target=(b+switch.Position)*.5;pos=target+V(-1.4,-.8,-6.0);fov=41
 elseif t<29.6 then target=ah+V(0,.1,0);pos=target+V(-.55,.23,-6.6);fov=42
 elseif t<30.8 then target=mid+V(.4,1,1);pos=target+V(.3,3.2,-16.3);fov=53
 else target=bike:GetPivot().Position;pos=target+V(-5.25,1.28,-8.7);fov=39 end
 cam.CameraType=Enum.CameraType.Scriptable;cam.CFrame=CFrame.lookAt(pos,target);cam.FieldOfView=fov
 local d=Lighting:FindFirstChild("DirectorDOF");if d then d.FocusDistance=(pos-target).Magnitude;d.InFocusRadius=fov<42 and 2.7 or 12;d.FarIntensity=fov<42 and .30 or .10;d.NearIntensity=.04 end
end
local streaks={};local rng=Random.new(19)
for i=1,18 do local q=Instance.new("Part");q.Name="V3Rain";q.Size=V(.024,rng:NextNumber(.20,.54),.024);q.Anchored=true;q.CanCollide=false;q.CastShadow=false;q.Color=Color3.fromRGB(174,204,233);q.Transparency=.56;q.Parent=S;streaks[i]={q,rng:NextNumber(-9,9),rng:NextNumber(-6,8),rng:NextNumber(0,16)}end
local start,ended
local lastBurst=-1
local perf={n=0,sum=0,max=0,bad=0}
local gui=Instance.new("ScreenGui");gui.Name="UmbrellaPreview";gui.IgnoreGuiInset=true;gui.ResetOnSpawn=false;gui.Parent=player:WaitForChild("PlayerGui")
local button=Instance.new("TextButton");button.Name="PlayStory";button.AnchorPoint=Vector2.new(.5,1);button.Position=UDim2.fromScale(.5,.94);button.Size=UDim2.fromOffset(195,46);button.BackgroundColor3=Color3.fromRGB(29,35,56);button.TextColor3=Color3.fromRGB(255,255,255);button.Font=Enum.Font.GothamBold;button.TextSize=17;button.Text="Play 32-second story";button.Parent=gui
local corner=Instance.new("UICorner",button);corner.CornerRadius=UDim.new(0,12)
button.Activated:Connect(function()if ended then start=nil;ended=false;lastBurst=-1;perf={n=0,sum=0,max=0,bad=0};S:SetAttribute("Finished",false);S:SetAttribute("Start",false)end;if not start then S:SetAttribute("Start",true);button.Visible=false end end)
S:SetAttribute("DirectorReady",true)
Run:BindToRenderStep("KiteV4Director",Enum.RenderPriority.Camera.Value+1,function(dt)
 if S:GetAttribute("Start")and not start then start=os.clock();button.Visible=false end
 local endTime=tonumber(S:GetAttribute("EndOffset"))or 32;local t=start and math.min(endTime,os.clock()-start+(tonumber(S:GetAttribute("StartOffset"))or 0))or tonumber(S:GetAttribute("PreviewTime"))or 0
 S:SetAttribute("StoryTime",t);if start and not ended then perf.n+=1;perf.sum+=dt;perf.max=math.max(perf.max,dt);if dt>.05 then perf.bad+=1 end end
 local a,f=positions(t)
 lead:PivotTo(CFrame.lookAt(a,a+V(0,0,-1))*CFrame.Angles(0,0,sec(t,13,23)and math.sin(t*2)*.07 or 0))
 friend:PivotTo(CFrame.lookAt(f,f+V(0,0,-1))*CFrame.Angles(0,0,sec(t,13,23)and math.sin(t*1.8)*.06 or 0))
 floatProps(t)
 local u,b=playAction(t,a,f)
 local ex=(sec(t,8.2,23.2)or sec(t,26.6,32))and"shock"or"happy"
 face(t)
 vendorAct(t);shot(t,a,f,u,b)
 if start and not ended then for _,at in ipairs({.45,8.25,9.1,10.25,11.25,15.75,21.2,23.4,26.6})do if t>=at and t<at+.23 and at>lastBurst then lastBurst=at;switch.GravitySpark:Emit(10)end end end
 for _,q in ipairs(streaks)do q[1].CFrame=CFrame.new(q[2]+.12*math.sin(t+q[4]),16-(q[4]+t*17)%16,q[3])*CFrame.Angles(0,0,-.13)end
 if t>=endTime and not ended then ended=true;S:SetAttribute("Stats",string.format("frames=%d avgFPS=%.2f maxFrame=%.3f dropped50ms=%d",perf.n,perf.n/math.max(perf.sum,.001),perf.max,perf.bad));S:SetAttribute("Finished",true);button.Text="Replay story";button.Visible=not S:GetAttribute("Recording");print("V4 final "..S:GetAttribute("Stats"))end
end)


