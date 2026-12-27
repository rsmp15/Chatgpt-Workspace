local Run=game:GetService("RunService");local Lighting=game:GetService("Lighting");local player=game.Players.LocalPlayer
local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB
local S=workspace:WaitForChild("GravityUmbrella");local E=S:WaitForChild("IKTargets")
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
local D=__DURATION__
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
 local endpoint=(m==LJ.ra or m==LJ.la) and (joint+direction*part.Size.Y) or target;local center=endpoint-direction*(part.Size.Y*.5);local cf=CFrame.fromMatrix(center,x,up,back)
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

local BEATS=__BEATS__
local SHOTS=__SHOTS__
local function wave(u,a,b,c,d)return pulse(u,a,b,c,d)end
local function towards(a,b)local v=V(b.X-a.X,0,b.Z-a.Z);return v.Magnitude>.03 and v.Unit or V(0,0,1)end
local function rootAt(localp,h,off,dir)return CFrame.lookAt(off+V(localp.X,h,localp.Z),off+V(localp.X,h,localp.Z)+dir)end
-- Native scene blocking: seven distinct sets, one cart and one shared prize.
local W=game:GetService("ReplicatedStorage"):WaitForChild("Episode06Worlds");local A=S.Episode06Props
local stage={};local O={};for _,f in W:GetChildren()do stage[f.Name]=f;O[f.Name]=f:GetAttribute("Offset")end
local Cart=A.Cart;local Wheel=A.RedWheel;local Star=A.GoldenStar;local Cover=A.BlueCover;local Note=A.ForecastNote;local Prize=A.Trophy
local Museum,School,Garden,Weather,Square,Stage=stage.Museum,stage.School,stage.Greenhouse,stage.Weather,stage.Square,stage.Stage
local base={Ribbon=School.Ribbon:GetPivot(),Pot=Garden.GiantPot:GetPivot(),Wind=Weather.WindIndicator:GetPivot(),Planter=Square.Planter:GetPivot(),Broken=Museum.BrokenTrophy:GetPivot()}
local hidden=CF(0,-70,0);local nbase=Note.CFrame;local prizeName=Prize:WaitForChild("Nameplate"):WaitForChild("Display"):WaitForChild("Text")
local cartParts={};for _,q in Cart:GetDescendants()do if q:IsA("BasePart") and (q.Name=="Wheel"or q.Name=="Hub"or q.Name=="Spoke"or q.Name:sub(1,3)=="Bad")then cartParts[#cartParts+1]={q=q,localCF=Cart:GetPivot():ToObjectSpace(q.CFrame),bad=q.Name:sub(1,3)=="Bad"} end end
local rigExtra={};for st,f in pairs(stage)do for i,m in ipairs(f.Extras:GetChildren())do rigExtra[#rigExtra+1]={stage=st,m=m,base=m:GetPivot().Position,run=animator(m,{walk=507777826,idle=507766666}),idx=i}end end
local grades={Museum={15.8,1.6,C(217,241,255)},Workshop={15.1,2.1,C(255,232,200)},School={13.8,2.3,C(250,253,255)},Greenhouse={14.2,2.3,C(224,255,222)},Weather={17.2,1.65,C(219,232,255)},Square={17.8,1.40,C(222,238,255)},Stage={17.0,2.2,C(255,211,235)}}
local lastStage
local function dress(st,t)
 if st~=lastStage then
  for name,f in pairs(stage)do f.Parent=name==st and workspace or W end
  local g=grades[st];Lighting.ClockTime=g[1];Lighting.Brightness=g[2]*.83;Lighting.ExposureCompensation=-.17;Lighting.Ambient=C(110,115,130);Lighting.OutdoorAmbient=C(123,131,151);Lighting.GlobalShadows=true;local grade=Lighting:FindFirstChild("TransitGrade");if grade then grade.TintColor=g[3];grade.Saturation=-.06;grade.Contrast=.08;grade.Brightness=-.04 end
  lastStage=st
 end
 for _,x in rigExtra do if x.stage==st then local b=x.base;local p=b+V(math.sin(t*.54+x.idx)*2.15,0,math.cos(t*.28+x.idx)*.55);x.m:PivotTo(CFrame.lookAt(p,p+V(math.cos(t*.54+x.idx),0,.30)));x.run("walk",.75)else x.run("none",1)end end
end
local function pos2(x,z)return V(x,floor,z)end
local function place(m,off,p,rot)m:PivotTo(CF(off+p)*(rot or CFrame.identity))end
local function moveCart(off,p,angle,attached,roll,lit)
 local cf=CF(off+p)*CFrame.Angles(0,angle or 0,0);Cart:PivotTo(cf)
 for _,x in cartParts do x.q.Transparency=(x.bad and not attached)and 1 or 0;x.q.CFrame=cf*x.localCF*CFrame.Angles(roll or 0,0,0)end
 for _,q in Cart:GetDescendants()do if q.Name=="CartLamp"then q.Material=lit and Enum.Material.Neon or Enum.Material.SmoothPlastic;q.Color=lit and C(251,210,86)or C(83,94,100)end end
 return cf
end
local function markName(s)if prizeName.Parent then prizeName.Text=s end end

local function nativeExpression(emotion,gaze,t)
 local f=emotion=="fear"and 1 or emotion=="strain"and .75 or 0;local clue=emotion=="clue"and 1 or emotion=="surprise"and .7 or 0;local happy=emotion=="relief"and 1 or 0
 face.LeftBrowLowerer=.8*f;face.RightBrowLowerer=.66*f;face.Corrugator=.45*f
 face.LeftInnerBrowRaiser=.66*clue+.30*f;face.RightInnerBrowRaiser=.55*clue+.25*f
 face.LeftOuterBrowRaiser=.22*clue;face.RightOuterBrowRaiser=.25*clue;face.LipPresser=.57*f
 face.LeftLipCornerDown=.45*f;face.RightLipCornerDown=.45*f;face.LeftLipCornerPuller=.66*happy;face.RightLipCornerPuller=.7*happy
 face.JawDrop=.20*clue+.10*f+.18*happy;face.LeftCheekRaiser=.35*happy;face.RightCheekRaiser=.35*happy
 face.EyesLookUp=math.clamp(gaze.Y*.32,-1,1);face.EyesLookLeft=math.clamp(-gaze.X*.33,0,1);face.EyesLookRight=math.clamp(gaze.X*.33,0,1)
 local q=t%3.05;local blink=q<.15 and math.sin(q/.15*math.pi)or 0;face.LeftEyeClosed=blink;face.RightEyeClosed=blink
end
local function feetFor(p,dir,clock,speed,which,h,off)
 local right=dir:Cross(V(0,1,0));local q=clock*math.max(.8,speed/1.85)+(which==1 and 0 or .5);local f=q-math.floor(q)
 local stride=math.min(.68,speed*.34);local step=0;local lift=0
 if speed>.25 then if f<.56 then step=stride*(1-2*f/.56)else local a=(f-.56)/.44;step=stride*(-1+2*ease(a));lift=.26*math.sin(math.pi*a)end end
 return off+V(p.X,floor+lift,p.Z)+right*(which==1 and -.51 or .51)+dir*(step+.04)
end
local activeStage="Terminal"
local function perform(Lp,Rp,Ld,Rd,Lh,Rh,ls,rs,clock,Lt,Lt2,Rt,Rt2,lw,rw,lean,emotion,gaze,beat)
 L:PivotTo(rootAt(Lp,Lh,O[activeStage],Ld));R:PivotTo(rootAt(Rp,Rh,O[activeStage],Rd))
 runR(rs>.30 and "walk"or "none",math.clamp(rs/2.6,.7,1.5))
 bodyRot(LJ.root,lean or 0,0,.025*math.sin(clock*3));bodyRot(LJ.neck,math.clamp(gaze.Y*.06,-.25,.25),math.clamp(gaze.X*.06,-.27,.27),0)
 bodyRot(RJ.waist,(lean or 0)*.7,0,0);bodyRot(RJ.neck,math.clamp(gaze.Y*.06,-.25,.25),math.clamp(gaze.X*.07,-.3,.3),0)
 if Lt and lw and lw>.48 and beat~=20 then
  local joint=(LJ.ra.Part0.CFrame*B[LJ.ra]).Position;local d=Lt-joint;local reach=L["Right Arm"].Size.Y;local w=phase(lw,.48,.96)
  if math.abs(d.Y)>reach-.06 then local dy=math.clamp(d.Y-math.sign(d.Y)*(reach-.06),-.38,.38)*w;Lh+=dy;L:PivotTo(rootAt(Lp,Lh,O[activeStage],Ld));joint=(LJ.ra.Part0.CFrame*B[LJ.ra]).Position;d=Lt-joint end
  local flat=V(d.X,0,d.Z);local dir=flat.Magnitude>.05 and flat.Unit or Ld
  local desired=math.sqrt(math.max(.04,reach*reach-math.min(reach-.02,math.abs(d.Y))^2));local diff=math.clamp(flat.Magnitude-desired,-1.10,1.10)*w
  Lp+=dir*diff;L:PivotTo(rootAt(Lp,Lh,O[activeStage],Ld))
 end
 local er=0
 if Lt then er=leadLimb(LJ.ra,L["Right Arm"],Lt,lw or 1)else armRest(LJ.ra,ls>.25 and .27*math.sin(clock*6.8)or 0)end
 if Lt2 then local e2=leadLimb(LJ.la,L["Left Arm"],Lt2,lw or 1);er=math.max(er,e2)else armRest(LJ.la,ls>.25 and -.27*math.sin(clock*6.8)or 0)end
 local lf=feetFor(Lp,Ld,clock,ls,1,Lh,O[activeStage]);local rf=feetFor(Lp,Ld,clock,ls,2,Lh,O[activeStage]);leadLimb(LJ.ll,L["Left Leg"],lf,1);leadLimb(LJ.rl,L["Right Leg"],rf,1)
 if Rt then pullT.CFrame=CF(Rt);pullIK.Weight=rw or 1 else pullIK.Weight=0 end
 if Rt2 then padT.CFrame=CF(Rt2);padIK.Weight=rw or 1 else padIK.Weight=0 end
 rFootT.CFrame=CF(feetFor(Rp,Rd,clock,rs,2,Rh,O[activeStage])+V(0,.4,0));lFootT.CFrame=CF(feetFor(Rp,Rd,clock,rs,1,Rh,O[activeStage])+V(0,.4,0));rFootIK.Weight=1;lFootIK.Weight=1
 nativeExpression(emotion,gaze,clock)
 S:SetAttribute("LeadShoulderCorrection",er);S:SetAttribute("LeadPalmError",Lt and (L["Right Arm"].CFrame:PointToWorldSpace(V(0,-1,0))-Lt).Magnitude or -1)
 local function boxDist(part,p)local a=part.CFrame:PointToObjectSpace(p);local h=part.Size*.5;return (a-V(math.clamp(a.X,-h.X,h.X),math.clamp(a.Y,-h.Y,h.Y),math.clamp(a.Z,-h.Z,h.Z))).Magnitude end
 S:SetAttribute("RivalGripSurfaceError",Rt and boxDist(R.RightHand,Rt)or -1)
end
local ctx={}

local function block(i,u,t)
 local st=i<=3 and "Museum"or i<=6 and "Workshop"or i<=8 and "School"or i<=10 and "Greenhouse"or i<=12 and "Weather"or i<=15 and "Square"or i<=17 and "Stage"or "Museum"
 activeStage=st;local off=O[st];dress(st,t)
 local function world(p)return off+p end
 local p,r=pos2(-1.7,-1),pos2(1.7,-1);local ld,rd=V(0,0,1),V(0,0,1);local hL,hR=3.54,3.54;local ls,rs=0,0;local Lt,Lt2,Rt,Rt2;local lw,rw=0,0;local lean=0;local emotion="clue";local prop=world(V(0,2.8,1));local focus="prop"
 local cp,wp,sp,cv,np,tp;local cartAngle=0;local attached=i>=6;local roll=0;local lit=i>=17
 local function walk(pl,pr,ql,qr,a,b)
  local x=phase(u,a or 0,b or 1);p=pl:Lerp(ql,x);r=pr:Lerp(qr,x);ld=towards(pl,ql);rd=towards(pr,qr);ls=(x>.015 and x<.985)and 2.6 or 0;rs=ls
 end
 local function dual(a,b,weight)
  Lt=world(a);Rt=world(b);lw=weight;rw=weight;ld=towards(p,a);rd=towards(r,b);prop=(Lt+Rt)*.5
 end
 local function cartGrip(q,w)
  p=pos2(-1.3,q.Z-3.25);r=pos2(1.3,q.Z-3.25);dual(q+V(-1.27,2.20,-2.12),q+V(1.27,2.20,-2.12),w);lean=-.10*w
 end
 local function look(q)ld=towards(p,q);rd=towards(r,q);prop=world(q)end
 Museum.BrokenTrophy:PivotTo(i>=18 and hidden or base.Broken);Museum.FutureLabel.Display.Text.Text=i>=18 and "TOMORROW CHANGED" or "BROKEN TOMORROW"
 School.Ribbon:PivotTo(base.Ribbon)
 Garden.GiantPot:PivotTo(base.Pot)
 Weather.WindIndicator:PivotTo(base.Wind*CFrame.Angles(0,t*2.0,0))
 Square.Planter:PivotTo(base.Planter)
 -- 20 individually blocked and timed story beats.
 if i==1 then p=pos2(-1.8,-.4);r=pos2(1.8,-.4);look(V(0,3.3,1.7));Lt=world(V(-.40,3.28,.55));lw=wave(u,.1,.34,.70,.9);emotion="surprise"
 elseif i==2 then p=pos2(-1.8,-.4);r=pos2(1.8,-.4);look(V(0,3.15,1.7));Rt=world(V(.75,2.9,.6));rw=wave(u,.26,.44,.71,.88);emotion="clue"
 elseif i==3 then p=pos2(-1.8,-.4);r=pos2(1.55,-.2);wp=V(1.72,2.97,1.0):Lerp(V(2.53,1.0,-.45),phase(u,.15,.75));wp+=V(0,.3*math.sin(math.pi*phase(u,.15,.75)),0);look(wp);Rt=world(wp);rw=wave(u,.53,.73,.88,1);emotion="surprise"
 elseif i==4 then cp=V(0,.26,1.4);wp=V(2.2,.98,1.2);walk(pos2(-3.6,-5),pos2(3.6,-5),pos2(-1.8,-1.8),pos2(2.2,-.8),0,.48);look(cp+V(1.3,.8,1));prop=world(wp);emotion="clue"
 elseif i==5 then cp=V(0,.26,1.4);wp=V(2.2,.98,1.2):Lerp(cp+V(1.52,.73,1.02),phase(u,.29,.72));p=pos2(-1.55,-.6);r=pos2(2.25,1.28);Lt=world(cp+V(-1.22,1.16,-1.12));Rt=world(wp);lw=wave(u,.08,.24,.85,1);rw=wave(u,.15,.33,.76,1);ld=towards(p,cp);rd=towards(r,wp);lean=.15;prop=world(wp);attached=u>.72;emotion="strain"
 elseif i==6 then local slide=phase(u,.12,.68);cp=V(0,.26,1.4+3.0*slide);cartGrip(cp,wave(u,.12,.28,.82,1));roll=slide*5;ls=2.1*(1-slide);rs=ls;emotion="fear"
 elseif i==7 then cp=V(0,.26,1.35);cartGrip(cp,wave(u,0,.18,.65,.85));look(V(0,3.4,1));prop=world(V(0,3.4,1));emotion="strain"
 elseif i==8 then cp=V(0,.26,1.35);p=pos2(-1.7,-.8);r=pos2(2.3,-.35);local a=phase(u,.2,.76);School.Ribbon:PivotTo(base.Ribbon+V(0,1.8*a,0));dual(V(-1.3,3.35+1.8*a,1),V(3,3.3,1),wave(u,.10,.28,.72,.92));prop=world(V(0,3.6+1.8*a,1));emotion="relief"
 elseif i==9 then cp=V(-3,.26,-.5);sp=V(-2.7,2.0,.7):Lerp(V(.15,.76,1.2),phase(u,.13,.74));sp+=V(0,.55*math.sin(math.pi*phase(u,.13,.74)),0);walk(pos2(-3,-3),pos2(0,-3),pos2(-1.7,-.75),pos2(1.58,-.5),.08,.60);look(sp);emotion="surprise"
 elseif i==10 then cp=V(-3,.26,-.5);local a=phase(u,.16,.63);Garden.GiantPot:PivotTo(base.Pot+V(0,1.05*a,0));p=pos2(-1.45,-.25);r=pos2(1.45,-.25);dual(V(-.72,1.87+1.05*a,1),V(.72,1.87+1.05*a,1),wave(u,.07,.22,.80,1));sp=V(.12,.76,1.4);np=V(.1,.98,.2):Lerp(V(.1,2.6,.2),phase(u,.67,.91));prop=world(u>.66 and np or V(0,2.12+1.05*a,1));emotion="clue"
 elseif i==11 then cp=V(-3,.26,-.6);p=pos2(-1.7,-.8);r=pos2(1.8,-.75);look(V(0,4.4,2));Lt=world(V(-.4,3.18,1.3));lw=wave(u,.18,.36,.65,.95);prop=world(V(0,4.4,2));emotion="fear";sp=V(-2.9,1.55,.8)
 elseif i==12 then cp=V(0,.26,1.3);local a=phase(u,.10,.66);cv=V(.1,4.8,1.8):Lerp(cp+V(0,2.15,0),a);p=pos2(-1.9,-.9);r=pos2(1.9,-.9);dual(cv+V(-1.32,0,-.75),cv+V(1.32,0,-.75),wave(u,.15,.30,.79,1));prop=world(cv);emotion="strain";sp=cp+V(0,1.4,1.5)
 elseif i==13 then cp=V(-3,.26,-1.);cv=cp+V(0,2.15,0);tp=V(.2,1.08,2.0):Lerp(V(.2,.62,.4),phase(u,.3,.86));walk(pos2(-2.8,-4),pos2(2.5,-4),pos2(-1.7,-.7),pos2(1.3,-.4),0,.4);look(tp+V(0,.9,0));emotion="fear"
 elseif i==14 then cp=V(-3,.26,-1);cv=cp+V(0,2.15,0);tp=V(.2,.62,.4):Lerp(V(.2,2.04,.25),phase(u,.31,.7));p=pos2(-1.05,-1.05);r=pos2(1.22,-1.0);Lt=world(tp+V(-.46,.64,0));Rt=world(tp+V(.46,.64,0));lw=wave(u,.14,.33,.84,1);rw=lw;ld=towards(p,tp);rd=towards(r,tp);prop=world(tp+V(0,.75,0));emotion="strain"
 elseif i==15 then cp=V(-3,.26,-1);cv=cp+V(0,2.15,0);tp=V(-2.8,1.43,0);local a=phase(u,.22,.78);Square.Planter:PivotTo(base.Planter+V(2.6*a,0,0));p=pos2(.42+a*2.6,.1);r=pos2(2.8+a*2.6,-.6);dual(V(1.0+a*2.6,1.77,1),V(2.9+a*2.6,1.76,1),wave(u,.08,.23,.83,1));lean=.12;prop=world(V(2+2.6*a,1.5,1));emotion="strain"
 elseif i==16 then cp=V(0,.38,-.4+2.3*phase(u,0,.48));cartGrip(cp,wave(u,0,.14,.42,.57));local a=phase(u,.56,.89);sp=V(-1.35,3.08,-.4):Lerp(cp+V(0,1.75,1.63),a);if u>.50 then p=pos2(-1.05,cp.Z+2.75);r=pos2(1.65,cp.Z+2.5);look(sp);Lt=world(sp);Rt=nil;rw=0;lw=wave(u,.50,.62,.92,1)end;prop=world(sp);lit=u>.89;emotion="relief"
 elseif i==17 then cp=V(0,.38,1.9);sp=cp+V(0,1.75,1.63);tp=V(0,1.38,-1.0):Lerp(V(0,2.3,-1.0),phase(u,.32,.70));p=pos2(-1.3,-2.35);r=pos2(1.35,-2.35);dual(tp+V(-.49,.67,0),tp+V(.49,.67,0),wave(u,.21,.38,.90,1));prop=world(tp+V(0,.9,0));emotion="relief"
 elseif i==18 then tp=V(0,2.48,1.65);p=pos2(-1.7,-.4);r=pos2(1.7,-.4);look(tp+V(0,.8,0));Rt=world(tp+V(.45,.75,0));rw=wave(u,.30,.42,.83,1);prop=world(tp+V(0,.8,0));emotion="surprise";markName("RIVAL")
 elseif i==19 then tp=V(0,2.48,1.65);p=pos2(-1.45,.15);r=pos2(1.45,.15);dual(tp+V(-.49,.68,0),tp+V(.49,.68,0),wave(u,.15,.32,.86,1));prop=world(tp+V(0,.83,0));emotion="relief";markName(u>.61 and "KITE"or"RIVAL")
 elseif i==20 then tp=V(0,2.48,1.65);cp=V(0,.26,5.75);sp=cp+V(0,1.75,1.63);p=pos2(-1.46,.12);r=pos2(1.46,.12);dual(tp+V(-.49,.68,0),tp+V(.49,.68,0),wave(u,0,.15,.88,1));prop=world(tp+V(0,.83,0));emotion="relief";markName("KITE + RIVAL")
 end
 -- Move hidden objects outside the camera, preserve identity and actual connected shapes.
 for _,part in Cart.TwoSeats:GetDescendants()do if part:IsA("BasePart") then part.Transparency=i==20 and 0 or 1 end end
 if cp then moveCart(off,cp,cartAngle,attached,roll,lit)else Cart:PivotTo(hidden)end
 if wp and not attached then place(Wheel,off,wp,CFrame.Angles(t*3,0,0))else Wheel:PivotTo(hidden)end
 if sp then place(Star,off,sp,CFrame.Angles(0,0,u*math.pi*(i==9 and 2 or 0)))else Star:PivotTo(hidden)end
 if cv then place(Cover,off,cv,CFrame.Angles(0,0,i==12 and .12*(1-phase(u,.1,.66))or 0))else Cover:PivotTo(hidden)end
 Note.CFrame=np and (CF(world(np))*CFrame.Angles(-.14,0,0))or hidden
 if tp then place(Prize,off,tp,CFrame.Angles(0,i==19 and phase(u,.48,.73)*math.pi*2 or 0,0));if i<18 then markName("FIRST PLACE")end else Prize:PivotTo(hidden)end
 local q=Square.Puddle;local dry=(i==15 and phase(u,.35,.90)or i>=16 and 1 or 0);q.Size=V(math.max(.15,9*(1-dry)),.065,math.max(.15,7*(1-dry)));q.Transparency=.38+dry*.6
 for j,d in ipairs(Square.Rain:GetChildren())do d.Position=O.Square+V((j*2.37)%13-6,1+(6.5-(t*12+j*.43)%6.5),(j*3.17)%13-6);d.Transparency=(i==13 or i==14) and .22 or 1 end
 local gaze=(prop-world(p+V(0,2.95,0)));perform(p,r,ld,rd,hL,hR,ls,rs,t,Lt,Lt2,Rt,Rt2,lw,rw,lean,emotion,gaze, i)
 ctx.st=st;ctx.off=off;ctx.L=L.Head.Position;ctx.R=RH.Position;ctx.prop=prop;ctx.i=i;ctx.u=u;ctx.t=t;ctx.p=p;ctx.r=r;ctx.ld=ld;ctx.rd=rd;ctx.cp=cp and world(cp)or nil
 S:SetAttribute("Stage",st);S:SetAttribute("Beat",i)
end
local cam=workspace.CurrentCamera
local function cameraShot(t)
 local s=SHOTS[1];for _,q in ipairs(SHOTS)do if t>=q.a then s=q else break end end
 local u=phase(t,s.a,s.b);local m=s.mode;local a,b=ctx.L,ctx.R;local center=(a+b)*.5-V(0,.45,0);local p=ctx.prop;local at,eye,fov
 if m=="establish" then at=center:Lerp(p,.30)+V(0,.40,0);eye=at+V(-7.8,5.8,-10.4):Lerp(V(-7.2,5.4,-9.6),u);fov=61
 elseif m=="widefront"then at=center:Lerp(p,.24)-V(0,.33,0);eye=at+V(-5.2,2.5,8.4):Lerp(V(-4.8,2.2,8.0),u);fov=60
 elseif m=="lead"then at=a+V(0,.06,0);eye=at+H.CFrame.LookVector*(3.25-.30*u)+H.CFrame.RightVector*.3+V(0,.12,0);fov=54
 elseif m=="rival"then at=b+V(0,.06,0);eye=at+RH.CFrame.LookVector*(3.3-.30*u)+RH.CFrame.RightVector*.24+V(0,.15,0);fov=54
 elseif m=="front"then at=center:Lerp(p,.22);eye=at+V(-3.4,1.7,8.0):Lerp(V(-3.1,1.6,7.5),u);fov=60
 elseif m=="reverse"then at=center:Lerp(p,.35);eye=at+V(5.6,2.25,5.6):Lerp(V(5.2,2.1,5.2),u);fov=61
 elseif m=="side"then at=center:Lerp(p,.32)-V(0,.45,0);eye=at+V(-9.0,2.25,3.2):Lerp(V(-8.4,2.05,3.0),u);fov=60
 elseif m=="contact"then at=p:Lerp(center,.36);eye=at+V(7.2,3.1,4.6):Lerp(V(6.6,2.85,4.3),u);fov=59
 elseif m=="hands"then at=p:Lerp(center,.14);eye=at+V(5.8,3.4,4.0):Lerp(V(5.3,3.1,3.7),u);fov=55
 elseif m=="prop"then at=p;eye=at+V(3.8,2.85,4.3):Lerp(V(3.35,2.55,3.85),u);fov=55
 elseif m=="low"then at=p:Lerp(center,.20)-V(0,.30,0);eye=at+V(6.3,-.72,5.5);eye=V(eye.X,math.max(1.12,eye.Y),eye.Z);fov=60
 elseif m=="high"then at=center:Lerp(p,.40)-V(0,.55,0);eye=at+V(4.8,6.5,-4.1);fov=61
 elseif m=="cart" and ctx.cp then at=ctx.cp+V(0,1.45,0);eye=at+V(3.7,3.8,4.9):Lerp(V(3.2,3.3,4.2),u);fov=55
 elseif m=="sign"then at=ctx.off+V(0,6.1,8.4);eye=at+V(.3,.1,-7.0):Lerp(V(.22,.1,-6.2),u);fov=57
 elseif m=="track"then at=center:Lerp(p,.20)-V(0,.40,0);eye=at+V(-6.8,2.8,7.0):Lerp(V(-6.3,2.5,6.5),u);fov=60
 else at=center:Lerp(p,.30);eye=at+V(5.7,2.7,-5.2);fov=61 end
 if (m=="hands"or m=="contact"or m=="prop") and ctx.i==14 then eye=at+V(-.75,2.35,6.0)end
 if (m=="hands"or m=="contact"or m=="prop") and ctx.i==16 then eye=at+V(-6.4,4.1,3.1)end
 if (m=="hands"or m=="contact"or m=="prop") and ctx.i==3 then eye=at+V(4.1,2.9,-3.7)end
 if (m=="hands"or m=="contact") and ctx.i==8 then eye=at+V(-5.6,2.8,5.3)end
 -- Release-only shot coverage. Native review identified nine narrow motion collisions.
 if s.name=="04-04-low" then at=p+V(0,.50,0);eye=at+V(4.5,2.55,-4.6);fov=57
 elseif s.name=="06-06-front" then at=center:Lerp(p,.32)-V(0,.35,0);eye=at+V(-6.8,4.15,-7.4);fov=60
 elseif s.name=="09-04-track" then at=p:Lerp(center,.25);eye=at+V(5.8,6.15,4.7):Lerp(V(5.3,5.75,4.3),u);fov=59
 elseif s.name=="10-02-contact" then at=p:Lerp(center,.18);eye=at+V(-1.4,6.3,6.5);fov=58
 elseif s.name=="10-03-low" then at=p:Lerp(center,.18);eye=at+V(6.5,2.5,-5.8);fov=59
 elseif s.name=="15-05-prop" then at=ctx.off+V(2.0,.95,1.0);eye=at+V(-2.0,7.2,-4.7);fov=59
 elseif s.name=="16-03-widefront" then at=center:Lerp(p,.32)-V(0,.40,0);eye=at+V(-7.0,4.5,-8.1);fov=60
 elseif s.name=="16-04-hands" then at=p:Lerp(center,.18);eye=at+V(-6.7,4.0,-4.5);fov=60
 elseif s.name=="16-05-prop" then at=p;eye=at+V(5.6,3.4,-4.6);fov=57
 elseif s.name=="16-06-rival" then at=center:Lerp(p,.15);eye=at+V(5.7,2.8,-6.4);fov=58 end
 cam.CameraType=Enum.CameraType.Scriptable;cam.CFrame=CF(eye,at);cam.FieldOfView=fov;S:SetAttribute("Shot",s.name)
end


local function scene(t)
 local i=1;for n,b in ipairs(BEATS)do if t>=b.a then i=n else break end end;local b=BEATS[i];local u=math.clamp((t-b.a)/(b.b-b.a),0,1);block(i,u,t);cameraShot(t)
end
local gui=Instance.new("ScreenGui",player.PlayerGui);gui.Name="UmbrellaPreview";gui.IgnoreGuiInset=true;gui.ResetOnSpawn=false
local button=Instance.new("TextButton",gui);button.Name="PlayStory";button.Size=UDim2.fromOffset(230,44);button.Position=UDim2.fromScale(.5,.94);button.AnchorPoint=Vector2.new(.5,1);button.BackgroundColor3=C(22,32,50);button.TextColor3=C(244,244,235);button.Font=Enum.Font.GothamBold;button.TextSize=17;button.Text="Play Museum of Tomorrow"
local start,ended;local perf={n=0,sum=0,max=0,bad=0};button.Activated:Connect(function()start=nil;ended=false;S:SetAttribute("Start",true);S:SetAttribute("Finished",false);button.Visible=false end)
S:SetAttribute("DirectorReady",true)
Run:BindToRenderStep("Episode06Director",Enum.RenderPriority.Camera.Value+1,function(dt)
 if S:GetAttribute("Start")and not start then start=os.clock();button.Visible=false end
 local finish=tonumber(S:GetAttribute("EndOffset"))or D;local t=start and math.min(finish,os.clock()-start+(tonumber(S:GetAttribute("StartOffset"))or 0))or tonumber(S:GetAttribute("PreviewTime"))or 0
 S:SetAttribute("StoryTime",t);if start and not ended then perf.n+=1;perf.sum+=dt;perf.max=math.max(dt,perf.max);if dt>.05 then perf.bad+=1 end end
 scene(t)
 if start and t>=finish and not ended then ended=true;S:SetAttribute("Finished",true);S:SetAttribute("Stats",string.format("frames=%d avgFPS=%.2f maxFrame=%.3f lag=%d",perf.n,perf.n/math.max(perf.sum,.1),perf.max,perf.bad));button.Visible=not S:GetAttribute("Recording");print(S:GetAttribute("Stats"))end
end)
