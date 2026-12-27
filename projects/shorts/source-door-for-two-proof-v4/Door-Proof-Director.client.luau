-- Deliberate 14.4-second director. Cut list driven by action/contact and measured narration.
local Run=game:GetService("RunService");local Lighting=game:GetService("Lighting");local player=game.Players.LocalPlayer
local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB
local S=workspace:WaitForChild("GravityUmbrella");local E=S:WaitForChild("TransitProof")
local L=S:WaitForChild("LeadDummy");local R=S:WaitForChild("Friend")
local H=L:WaitForChild("Head");local RH=R:WaitForChild("PerformanceHead");task.wait(.45)
local face=RH:WaitForChild("FaceControls");local torso=L:WaitForChild("Torso");local root=L:WaitForChild("HumanoidRootPart");local upper=R:WaitForChild("UpperTorso")
assert(L:GetAttribute("AssetID")=="99366607079990");assert(H:FindFirstChildWhichIsA("SpecialMesh").MeshId=="rbxassetid://14785607003")
local function hide(m)for _,p in m:GetDescendants()do if p:IsA("BasePart")then p.LocalTransparencyModifier=1 end end end;if player.Character then hide(player.Character)end;player.CharacterAdded:Connect(hide)
local function ease(x)x=math.clamp(x,0,1);return x*x*(3-2*x)end
local function phase(t,a,b)return ease((t-a)/(b-a))end
local function pulse(t,a,b,c,d)return phase(t,a,b)*(1-phase(t,c,d))end
local function mix(a,b,u)return a+(b-a)*u end
local floor=.53
local D=13.2
local gate=E:WaitForChild("GateArchitecture");local left=E:WaitForChild("LeftDoor");local right=E:WaitForChild("RightDoor")
local lp=E.LeftPad;local rp=E.RightPad;local lg=left:GetPivot();local rg=right:GetPivot()
local rule=gate.RuleSign.Display.Text;local status=gate.RouteBadge.Display.Text;local strip=gate.StateStrip;local backRule=gate.RuleSign.RearDisplay.Text;local backStatus=gate.RouteBadge.RearDisplay.Text;local backStrip=gate.RearStateStrip
local cam=workspace.CurrentCamera
local function motor(m,n)return m:FindFirstChild(n,true)end
local LJ={root=motor(L,"RootJoint"),neck=motor(L,"Neck"),ra=motor(L,"Right Shoulder"),la=motor(L,"Left Shoulder"),rl=motor(L,"Right Hip"),ll=motor(L,"Left Hip")}
local RJ={waist=motor(R,"Waist"),neck=motor(R,"Neck")}
local B={};for _,m in LJ do B[m]=m.C0 end;for _,m in RJ do B[m]=m.C0 end
local function bodyRot(m,pitch,yaw,roll) local b=B[m];m.C0=CF(b.Position)*CFrame.Angles(pitch or 0,yaw or 0,roll or 0)*b.Rotation end
local function animator(m,ids)
 local h=m:WaitForChild("Humanoid");local a=h:FindFirstChildOfClass("Animator")or Instance.new("Animator",h);local t={}
 for name,id in pairs(ids)do local anim=Instance.new("Animation");anim.AnimationId="rbxassetid://"..id;local ok,tr=pcall(function()return a:LoadAnimation(anim)end);if ok then tr.Priority=Enum.AnimationPriority.Action;tr.Looped=true;t[name]=tr end end
 local last=nil;return function(n,speed)
 if n~=last then if last and t[last]then t[last]:Stop(.16)end;if t[n]then t[n]:Play(.15,1,speed or 1)end;last=n
 elseif t[n] then t[n]:AdjustSpeed(speed or 1)end end
end
-- The lead uses measured rigid-limb poses at contact; partner uses native R15 animation and IK.
local runR=animator(R,{idle=507766666,walk=507777826})
local function attachment(name,parent,pos)local at=Instance.new("Attachment",parent);at.Name=name;at.Position=pos or V(0,0,0);return at end
local function target(n)
 local p=Instance.new("Part",E);p.Name=n;p.Transparency=1;p.Anchored=true;p.CanCollide=false;p.CanQuery=false;p.Size=V(.06,.06,.06)
 return p,attachment(n.."Attachment",p)
end
local function ik(n,chain,hand)
 local p,at=target(n.."Target");local q=Instance.new("IKControl",R.Humanoid);q.Name=n;q.Type=Enum.IKControlType.Position;q.ChainRoot=R:WaitForChild(chain);q.EndEffector=R:WaitForChild(hand);q.Target=at;q.SmoothTime=.035;q.Weight=0;return q,p
end
local pullIK,pullT=ik("NativeGrip","RightUpperArm","RightHand")
local padIK,padT=ik("NativeSelect","LeftUpperArm","LeftHand")
local rFootIK,rFootT=ik("RightFootPlant","RightUpperLeg","RightFoot")
local lFootIK,lFootT=ik("LeftFootPlant","LeftUpperLeg","LeftFoot")
-- Lead rigid-arm solve: endpoint equals intended palm center; measured shoulder correction remains available for QA.
local function leadLimb(m,part,target,weight)
 local base=B[m];local parent=m.Part0;local joint=(parent.CFrame*base).Position
 if not target then m.C0=base;return 0,0 end
 local delta=target-joint;if delta.Magnitude<.01 then delta=V(0,-1,0)end
 local direction=delta.Unit;local up=-direction;local back=V(0,0,1)-up*V(0,0,1):Dot(up)
 if back.Magnitude<.06 then back=V(0,1,0)-up*V(0,1,0):Dot(up)end;back=back.Unit;local x=up:Cross(back).Unit
 local center=target-direction*(part.Size.Y*.5);local cf=CFrame.fromMatrix(center,x,up,back)
 local desired=parent.CFrame:ToObjectSpace(cf*m.C1*m.Transform:Inverse());m.C0=base:Lerp(desired,weight or 1)
 return math.abs(delta.Magnitude-part.Size.Y),delta.Magnitude
end
local function footAt(t,begin,z0,x,side,speed)
 local tt=math.max(0,t-begin);local cyc=.92;local offset=side==1 and 0 or .5;local q=tt/cyc+offset;local n=math.floor(q);local f=q-n
 local ground=z0+speed*cyc*(n-offset)+.36
 local lift=0;if f>.5 then local u=(f-.5)*2;ground+=speed*cyc*ease(u);lift=.37*math.sin(math.pi*u)end
 return V(x+(side==1 and .48 or -.48),floor+lift,ground)
end
local function armRest(m,angle)
 local b=B[m];m.C0=CF(b.Position)*CFrame.Angles(angle,0,0)*b.Rotation
end
local function poseFrustration(t,look)
 local p=pulse(t,.65,.96,2.45,3.03);local comprehension=pulse(t,3.40,4.23,5.27,5.9);local choice=pulse(t,5.86,6.49,8.42,8.62);local relief=phase(t,8.5,9.05)
 face.LeftBrowLowerer=.7*p;face.RightBrowLowerer=.57*p;face.Corrugator=.50*p
 face.LeftInnerBrowRaiser=.38*p+.52*comprehension;face.RightInnerBrowRaiser=.29*p+.65*comprehension
 face.LeftOuterBrowRaiser=.30*comprehension;face.RightOuterBrowRaiser=.29*comprehension
 face.LeftLipCornerDown=.53*p;face.RightLipCornerDown=.44*p;face.LipPresser=.65*p
 face.JawDrop=.04*p+.17*comprehension+.18*relief
 face.LeftLipCornerPuller=.58*relief;face.RightLipCornerPuller=.65*relief
 face.LeftCheekRaiser=.36*relief;face.RightCheekRaiser=.35*relief
 face.EyesLookUp=.72*comprehension;face.EyesLookLeft=.45*look;face.EyesLookRight=.22*choice
 local blink=0;for _,b in {.66,2.73,5.29,8.47,11.72,13.48}do local k=t-b;blink=math.max(blink,math.clamp(math.min(k/.055,(.135-k)/.08),0,1))end
 face.LeftEyeClosed=blink;face.RightEyeClosed=blink
end
local extras=E.Commuters
local passengers={};for _,m in extras:GetChildren()do if m:IsA("Model")then passengers[#passengers+1]={m=m,p=m:GetPivot().Position}end end
local extraWalk=passengers[2] and animator(passengers[2].m,{walk=507777826,idle=507766666})or nil;if extraWalk then extraWalk('walk',.45)end
local suitcase=E.Suitcase;local suitcase0=suitcase:GetPivot()
local function extrasAction(t)
 for i,o in ipairs(passengers)do
  local x=o.p.X;local z=o.p.Z
  if i==2 then x+=math.min(t,14.4)*.34;z+=.24*math.sin(t*.45)end
  o.m:PivotTo(CFrame.lookAt(V(x,o.p.Y,z),V(x+(i==1 and -1 or .8),o.p.Y,z+(i==2 and .12 or .65))))
 end
 suitcase:PivotTo(suitcase0+V(math.min(t,14.4)*.34,0,.24*math.sin(t*.45)))
end
local timing={{0,0},{0.27,0.38},{0.66,0.97},{1.3,1.44},{1.62,1.8},{2.06,2.42},{2.2,2.54},{3,3.54},{3.64,4.36},{4.63,5.51},{5.12,5.94},{5.84,6.9},{5.98,7.04},{6.2,7.28},{7.04,8.5},{7.16,8.62},{7.64,8.87},{8.45,9.24},{9.04,9.35},{9.8,10.4},{9.9,10.52},{10.12,10.85},{13.2,14.4}}
local function stageClock(t)
 for i=2,#timing do local a,b=timing[i-1],timing[i];if t<=b[1] then return mix(a[2],b[2],math.clamp((t-a[1])/(b[1]-a[1]),0,1))end end;return timing[#timing][2]
end
local poses={
 {a=0,b=0.56,name="front-push"},
 {a=0.56,b=1.04,name="grip-pull"},
 {a=1.04,b=1.52,name="low-latch"},
 {a=1.52,b=2.3,name="failed-force"},
 {a=2.3,b=2.94,name="lock-denial"},
 {a=2.94,b=3.5,name="sign-flash"},
 {a=3.5,b=4.25,name="rule-reveal"},
 {a=4.25,b=5.12,name="partner-reaction"},
 {a=5.12,b=5.43,name="kite-understands"},
 {a=5.43,b=5.82,name="two-choose"},
 {a=5.82,b=6.38,name="left-ready"},
 {a=6.38,b=7.1,name="right-touch"},
 {a=7.1,b=7.7,name="matched-green"},
 {a=7.7,b=8.45,name="reaction-two"},
 {a=8.45,b=9.05,name="open-ready"},
 {a=9.05,b=9.62,name="low-slide"},
 {a=9.62,b=10.1,name="wide-gate"},
 {a=10.1,b=10.72,name="crossing-track"},
 {a=10.72,b=11.55,name="relief-front"},
 {a=11.55,b=13.21,name="train-payoff"}
}
local function shot(t,lpos,rpos,stageTime)
 local k=1;for i,q in ipairs(poses)do if t>=q.a then k=i end end;local q=poses[k];local u=phase(t,q.a,q.b);local at,eye,fov
 if k==1 then at=V(.03,3.95,1.14);eye=V(-2.95,5.35,7.65):Lerp(V(-2.34,5.14,6.54),u);fov=61
 elseif k==2 then at=V(.85,3.58,1.33);eye=V(4.20,5.65,1.38):Lerp(V(3.86,5.35,1.44),u);fov=62
 elseif k==3 then at=V(-.63,3.41,2.06);eye=V(-1.80,3.78,4.30):Lerp(V(-1.72,3.70,4.10),u);fov=66
 elseif k==4 then at=V(.14,4.20,1.06);eye=V(3.35,5.12,5.85):Lerp(V(3.55,5.00,5.40),u);fov=62
 elseif k==5 then at=V(0,7.52,1.99);eye=V(.05,7.56,-3.25):Lerp(V(.02,7.52,-3.05),u);fov=58
 elseif k==6 then at=V(0,8.27,2.07);eye=V(-.45,8.20,-6.05):Lerp(V(-.1,8.20,-5.60),u);fov=52
 elseif k==7 then at=V(0,7.15,2.0);eye=V(0,7.5,-10.35):Lerp(V(0,7.55,-9.85),u);fov=58
 elseif k==8 then at=RH.Position+V(0,.08,0);eye=at+RH.CFrame.LookVector*(3.2-.28*u)+RH.CFrame.RightVector*.15+V(0,.12,0);fov=55
 elseif k==9 then at=H.Position+V(0,.10,0);eye=at+V(-.56,.20,3.40):Lerp(V(-.50,.18,3.15),u);fov=55
 elseif k==10 then at=V(0,3.92,1.51);eye=V(0,7.35,6.82):Lerp(V(-.15,6.90,6.50),u);fov=64
 elseif k==11 then at=V(-2.53,4.32,1.74);eye=V(-3.31,5.31,.22):Lerp(V(-3.19,5.17,.38),u);fov=60
 elseif k==12 then at=V(2.53,3.98,1.73);eye=V(3.55,4.60,.11);fov=65
 elseif k==13 then at=V(2.53,4.44,1.74);eye=V(3.40,4.97,.23):Lerp(V(3.25,4.92,.44),u);fov=55
 elseif k==14 then at=V(.02,4.44,.87);eye=V(-.30,5.06,6.92):Lerp(V(-.22,4.94,6.35),u);fov=59
 elseif k==15 then at=V(0,5.30,2.20);eye=V(.1,5.84,-9.65):Lerp(V(0,5.54,-9.20),u);fov=60
 elseif k==16 then at=V(0,1.90,2.35);eye=V(.30,1.38,-4.30):Lerp(V(.16,1.44,-3.75),u);fov=62
 elseif k==17 then at=V(0,4.10,2.38);eye=V(.3,5.25,-10.75):Lerp(V(.2,5.05,-10.25),u);fov=51
 elseif k==18 then local z=(lpos.Z+rpos.Z)*.5;at=V(0,3.72,z+.8);eye=V(-7.15,4.58,z-2.7);fov=53
 elseif k==19 then local z=(lpos.Z+rpos.Z)*.5;at=V(0,3.90,z+.25);eye=V(6.55,4.94,z+4.75):Lerp(V(5.55,4.84,z+4.1),u);fov=58
 else at=V(0,4.15,8.5);eye=V(10.3,5.75,4.25):Lerp(V(10.75,6.05,4.05),u);fov=56 end
 if S:GetAttribute('ContactReview') and stageTime<3.1 then at=V(.85,3.58,1.33);eye=V(4.20,5.65,1.38);fov=62 end
 cam.CameraType=Enum.CameraType.Scriptable;cam.CFrame=CFrame.lookAt(eye,at);cam.FieldOfView=fov
 local dof=Lighting:FindFirstChild("TransitLens");dof.FocusDistance=(eye-at).Magnitude;local close=k==2 or k==3 or k==8 or k==9 or k==11 or k==12 or k==13;dof.InFocusRadius=close and 2.9 or 12;dof.FarIntensity=close and .20 or .10;dof.NearIntensity=.035
 S:SetAttribute("Shot",q.name)
end
local function scene(rt)
 local t=stageClock(rt)
 local opening=phase(t,9.35,10.40);left:PivotTo(lg+V(-3.05*opening,0,0));right:PivotTo(rg+V(3.05*opening,0,0))
 local green=phase(t,8.50,8.62);local flashed=t>=3.54
 rule.Text=flashed and (green>.5 and "PLATFORM 02    ACCESS GRANTED" or ("AGREE ON A"..string.char(10).."DESTINATION"))or "PLATFORM 02";rule.TextSize=green>.5 and 43 or flashed and 68 or 75
 rule.TextColor3=green>.5 and C(151,247,181)or C(239,241,228)
 status.Text=green>.5 and "OPEN" or flashed and "SELECT SAME" or "LOCKED";status.TextColor3=green>.5 and C(153,246,177)or flashed and C(247,204,107)or C(255,116,104)
 strip.Color=green>.5 and C(90,236,144)or flashed and C(245,180,67)or C(230,77,74)
 lp.LED.Color=t>=7.04 and C(108,235,157)or C(228,76,63);rp.LED.Color=t>=7.28 and C(108,235,157)or C(228,76,63)
 backRule.Text=rule.Text;backRule.TextSize=rule.TextSize;backRule.TextColor3=rule.TextColor3;backStatus.Text=status.Text;backStatus.TextColor3=status.TextColor3;backStrip.Color=strip.Color
 for i,p in {lp,rp} do local h=p.DestinationHeader;local sel=t>=(i==1 and 7.04 or 7.28);h.Color=green>.5 and C(102,226,145)or sel and C(34,128,111)or C(31,62,80);h.Display.Text.TextColor3=green>.5 and C(14,46,32)or C(241,248,239);h.Display.Text.Text=green>.5 and "02 MATCHED" or sel and "02 READY" or "PLATFORM 02" end
 local force=pulse(t,.04,.38,1.62,2.48);local pull=pulse(t,.60,.97,1.8,2.42);local look=pulse(t,3.52,4.36,5.51,5.95)
 local choose=pulse(t,5.94,6.90,8.87,9.24);local walkL=math.max(0,t-10.52);local walkR=math.max(0,t-10.85)
 local Lz=.08+.11*force-.27*choose+2.10*walkL;local Rz=.72-.07*pull+2.05*walkR
 local lx=-1.50+phase(t,9.45,10.52)*.18;local rx=1.61-phase(t,9.45,10.85)*.19
 local ly=3.54-.05*force-(walkL>0 and .09+.025*math.sin(walkL*13.66)or 0)
 local ry=3.54-.07*pull-(walkR>0 and .065+.020*math.sin(walkR*13.66)or 0)
 local lpos=V(lx,ly,Lz);local rpos=V(rx,ry,Rz)
 local lyaw=look*.12-choose*.03;local ryaw=-look*.20+choose*.05
 L:PivotTo(CFrame.lookAt(lpos,lpos+V(0,0,1))*CFrame.Angles(0,lyaw,0));R:PivotTo(CFrame.lookAt(rpos,rpos+V(0,0,1))*CFrame.Angles(0,ryaw,0))
 runR(walkR>0 and "walk"or (t>=4.30 and t<5.95) and "none" or "idle",walkR>0 and .88 or .40)
 bodyRot(LJ.root,-force*.13,0,force*.020);bodyRot(LJ.neck,look*.19-force*.07,look*.28,force*.035)
 bodyRot(RJ.waist,pull*.20,look*.08,-pull*.035);bodyRot(RJ.neck,look*.26,-look*.33,0);poseFrustration(t,look)
 local pr=V(-2.52,3.59,2.20);local pl=V(-.59,3.59,2.20);local lpress=V(-2.53,3.49,1.68)
 local ar=force>0 and pr or nil;local al=force>0 and pl or nil
 local armW=force
 if choose>0 then ar=lpress;al=nil;armW=choose end
 local er=0;local el=0
 if ar then er=leadLimb(LJ.ra,L["Right Arm"],ar,armW)else armRest(LJ.ra,walkL>0 and .26*math.sin(walkL*6.83)or 0)end
 if al then el=leadLimb(LJ.la,L["Left Arm"],al,force)else armRest(LJ.la,walkL>0 and -.26*math.sin(walkL*6.83)or 0)end
 local lf,rf
 if walkL>0 then lf=footAt(t,10.52,.08,lx,1,2.10);rf=footAt(t,10.52,.08,lx,2,2.10)
 else lf=V(-.97,floor,.31);rf=V(-2.03,floor,-.24)end
 leadLimb(LJ.ll,L["Left Leg"],lf,1);leadLimb(LJ.rl,L["Right Leg"],rf,1)
 pullT.CFrame=CF(.60,3.30,1.96);pullIK.Weight=pull
 padT.CFrame=CF(2.53,3.49,1.62);padIK.Weight=choose
 local rr,rl
 if walkR>0 then rr=footAt(t,10.85,.72,rx,2,2.05)+V(0,.40,0);rl=footAt(t,10.85,.05,rx,1,2.05)+V(0,.40,0)
 else rr=V(1.10,floor+.41,.43);rl=V(2.10,floor+.41,.87)end
 rFootT.CFrame=CF(rr);lFootT.CFrame=CF(rl);rFootIK.Weight=1;lFootIK.Weight=1
 extrasAction(t);shot(rt,lpos,rpos,t)
 S:SetAttribute("LeadShoulderCorrection",math.max(er,el))
 S:SetAttribute("LeadRightPalmError",(L["Right Arm"].CFrame:PointToWorldSpace(V(0,-1,0))-(choose>0 and lpress or pr)).Magnitude)
 local function boxDist(part,point)local q=part.CFrame:PointToObjectSpace(point);local h=part.Size*.5;local r=V(math.clamp(q.X,-h.X,h.X),math.clamp(q.Y,-h.Y,h.Y),math.clamp(q.Z,-h.Z,h.Z));return (q-r).Magnitude end
 S:SetAttribute("RivalGripError",(R.RightHand.Position-pullT.Position).Magnitude);S:SetAttribute("RivalGripSurfaceError",boxDist(R.RightHand,pullT.Position))
 S:SetAttribute("RivalPadError",(R.LeftHand.Position-padT.Position).Magnitude);S:SetAttribute("RivalPadSurfaceError",boxDist(R.LeftHand,padT.Position))
 S:SetAttribute("LeadFootYMin",math.min(L["Left Leg"].CFrame:PointToWorldSpace(V(0,-1,0)).Y,L["Right Leg"].CFrame:PointToWorldSpace(V(0,-1,0)).Y))
end
local gui=Instance.new("ScreenGui",player.PlayerGui);gui.Name="UmbrellaPreview";gui.IgnoreGuiInset=true;gui.ResetOnSpawn=false
local button=Instance.new("TextButton",gui);button.Name="PlayStory";button.Size=UDim2.fromOffset(210,44);button.Position=UDim2.fromScale(.5,.94);button.AnchorPoint=Vector2.new(.5,1);button.BackgroundColor3=C(22,32,50);button.TextColor3=C(244,244,235);button.Font=Enum.Font.GothamBold;button.TextSize=17;button.Text="Play door proof"
local start,ended;local perf={n=0,sum=0,max=0,bad=0};button.Activated:Connect(function()start=nil;ended=false;S:SetAttribute("Start",true);S:SetAttribute("Finished",false);button.Visible=false end)
S:SetAttribute("DirectorReady",true)
Run:BindToRenderStep("DoorProofDirector",Enum.RenderPriority.Camera.Value+1,function(dt)
 if S:GetAttribute("Start")and not start then start=os.clock();button.Visible=false end
 local endTime=tonumber(S:GetAttribute("EndOffset"))or D;local t=start and math.min(endTime,os.clock()-start+(tonumber(S:GetAttribute("StartOffset"))or 0))or tonumber(S:GetAttribute("PreviewTime"))or 0
 S:SetAttribute("StoryTime",t);if start and not ended then perf.n+=1;perf.sum+=dt;perf.max=math.max(dt,perf.max);if dt>.05 then perf.bad+=1 end end
 scene(t)
 if start and t>=endTime and not ended then ended=true;S:SetAttribute("Finished",true);S:SetAttribute("Stats",string.format("frames=%d avgFPS=%.2f maxFrame=%.3f lag=%d",perf.n,perf.n/math.max(perf.sum,.1),perf.max,perf.bad));button.Visible=not S:GetAttribute("Recording");print(S:GetAttribute("Stats"))end
end)
