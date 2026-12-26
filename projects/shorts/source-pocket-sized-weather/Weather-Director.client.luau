local Run=game:GetService("RunService")
local Lighting=game:GetService("Lighting")
local player=game.Players.LocalPlayer
local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB
local S=workspace:WaitForChild("GravityUmbrella");local P=S:WaitForChild("Props");local E=S:WaitForChild("WeatherProduction")
local lead=S:WaitForChild("LeadDummy");local friend=S:WaitForChild("Friend");local head=lead:WaitForChild('Head');local fhead=friend:WaitForChild('Head');task.wait(.65)
pcall(function()game:GetService("GuiService").TouchControlsEnabled=false end)
local function hide(m)for _,d in m:GetDescendants() do if d:IsA("BasePart")then d.LocalTransparencyModifier=1 end end end; if player.Character then hide(player.Character)end;player.CharacterAdded:Connect(hide)
local function animator(model,ids)
 local h=model:WaitForChild("Humanoid");local a=h:FindFirstChildOfClass("Animator")or Instance.new("Animator",h);local t={}
 for n,id in pairs(ids)do local clip=Instance.new("Animation");clip.AnimationId="rbxassetid://"..id;local ok,tr=pcall(function()return a:LoadAnimation(clip)end);if ok then tr.Priority=Enum.AnimationPriority.Action;tr.Looped=n=="idle"or n=="walk"or n=="fall"or n=="sit";t[n]=tr end end
 local last
 return function(n,speed)
  if last~=n then if last and t[last]then t[last]:Stop(.12)end; if t[n]then t[n]:Play(.10,1,speed or 1)end;last=n
  elseif t[n] then t[n]:AdjustSpeed(speed or 1)end
 end,t
end
local leadMotion,leadTracks=animator(lead,{idle=180435571,walk=180426354,jump=125750702,fall=180436148,wave=128777973,sit=178130996})
local friendMotion,friendTracks=animator(friend,{idle=507766666,walk=507777826,jump=507765000,fall=507767968,wave=507770239,sit=2506281703})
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

local T={{start=0.18,finish=3.3373,key="hook"},{start=3.5673,finish=9.4767,key="rule"},{start=9.7067,finish=15.424,key="market"},{start=15.654,finish=20.3047,key="mistake"},{start=20.5347,finish=25.8467,key="release"},{start=26.0767,finish=31.602,key="attempt"},{start=31.832,finish=36.888,key="run"},{start=37.118,finish=41.8967,key="wind"},{start=42.1267,finish=47.14,key="rescue"},{start=47.37,finish=53.5567,key="snow"},{start=53.7867,finish=58.6507,key="frozen"},{start=58.8807,finish=64.406,key="idea"},{start=64.636,finish=70.7373,key="failure"},{start=70.9673,finish=76.7913,key="quiet"},{start=77.0213,finish=80.8827,key="trust"},{start=81.1127,finish=86.446,key="drop"},{start=86.676,finish=91.5187,key="garden"},{start=91.7487,finish=98.2127,key="home"},{start=98.4427,finish=103.4133,key="twist"},{start=103.6433,finish=109.702,key="ending"}}
local D=110.36666666666666
local g=E:WaitForChild('Gardener')
local cam=workspace.CurrentCamera
local F=friend:WaitForChild("PerformanceHead"):WaitForChild("FaceControls");local neck=torso:WaitForChild("Neck");local neck0=neck.C0
local function ease(x)x=math.clamp(x,0,1);return x*x*(3-2*x)end
local function mix(a,b,u)return a+(b-a)*u end
local function loc(i,u)local a=T[i];return a.start+(a.finish-a.start)*u end
local function visible(m,v)for _,d in m:GetDescendants() do if d:IsA("BasePart")then if d:GetAttribute("OriginalAlpha")==nil then d:SetAttribute("OriginalAlpha",d.Transparency)end;d.LocalTransparencyModifier=v and 0 or 1 end end end
local function put(m,p,rot,show)m:PivotTo(CF(p)*(rot or CFrame.identity));if show~=nil then visible(m,show)end end
local function grow(m,scale)if math.abs(m:GetScale()-scale)>.018 then m:ScaleTo(scale)end end
local jar=E:WaitForChild('RainJar');local sun=E:WaitForChild('SunJar');local day=E:WaitForChild('DayJar');local cloud=E:WaitForChild('Cloud');local lid=jar:WaitForChild('Lid');local inner=jar:WaitForChild('Contents');local lidLocal=jar:GetPivot():ToObjectSpace(lid.CFrame)
local jarbase=jar:GetPivot():ToObjectSpace(jar.Root.CFrame)
local rain={};local rng=Random.new(225)
for i=1,94 do local p=Instance.new("Part",E);p.Name="WeatherRain";p.Anchored=true;p.CanCollide=false;p.CastShadow=false;p.Material=Enum.Material.Neon;p.Color=C(157,195,234);p.Shape=Enum.PartType.Block;p.Transparency=.35;p.Size=V(.025,.39,.025);rain[i]={p,rng:NextNumber(-1,1),rng:NextNumber(-1,1),rng:NextNumber(0,1)}end
local snow={};for i=1,42 do local p=Instance.new("Part",E);p.Name="SnowFlake";p.Anchored=true;p.CanCollide=false;p.CastShadow=false;p.Material=Enum.Material.Snow;p.Color=C(245,249,252);p.Shape=Enum.PartType.Ball;p.Size=V(.10,.10,.10);snow[i]={p,rng:NextNumber(-1,1),rng:NextNumber(-1,1),rng:NextNumber(0,1)}end
local apples={};local crate=P.Crate2;local orig={}
for i=1,8 do local m=P["Fruit"..i];apples[i]=m;orig[m]=m:GetPivot()end;orig[crate]=crate:GetPivot()
local label=jar.Label:FindFirstChildWhichIsA("SurfaceGui"):FindFirstChildWhichIsA("TextLabel")
local lightning={};for i=1,4 do local z=Instance.new("Part",E);z.Name="LightningArc";z.Anchored=true;z.CanCollide=false;z.CastShadow=false;z.Material=Enum.Material.Neon;z.Color=C(255,229,136);z.Size=V(.12,1,.12);z.Transparency=1;lightning[i]=z end
local hm={lead.Torso:WaitForChild("Left Hip"),lead.Torso:WaitForChild("Right Hip")};local hb={hm[1].C0,hm[2].C0}
local fgoal=Instance.new("Part",E);fgoal.Name="FriendContact";fgoal.Anchored=true;fgoal.CanCollide=false;fgoal.Transparency=1;fgoal.Size=V(.1,.1,.1)
local goal=attach("Target",fgoal);local fh=friend.Humanoid;local ik=Instance.new("IKControl",fh);ik.Name="WeatherReach";ik.Type=Enum.IKControlType.Position;ik.ChainRoot=friend:WaitForChild("RightUpperArm");ik.EndEffector=friend:WaitForChild("RightHand");ik.Target=goal;ik.SmoothTime=.04;ik.Weight=0
local function locs(k,u,t)
 local a=V(0,3,0);local f=V(-3,3.15,.1);local moving=false;local jumping=0
 if k==1 then a=V(mix(1,7,u),3,0);f=V(-3,3.15,1);moving=true
 elseif k==2 or k==3 then a=V(0,3,0);f=V(-3,3.15,.1)
 elseif k==4 or k==5 or k==6 then a=V(0,3,0);f=V(-3,3.15,.10)
 elseif k==7 then a=V(mix(0,12,ease(u)),3,0);f=V(mix(-3,9,ease(u)),3.15,.55);moving=true
 elseif k==8 then a=V(12,3,0);f=V(9,3.15,.55)
 elseif k==9 then a=V(mix(12,18,ease(u)),3,0);f=V(9,3.15,.6);jumping=math.sin(math.pi*math.clamp((u-.21)/.45,0,1))*2.5;moving=true
 elseif k==10 then a=V(mix(18,23,ease(u)),3,0);f=V(mix(15,20,ease(u)),3.15,.2);moving=true
 elseif k==11 then a=V(mix(23,25.2,ease(u)),3+1.15*ease(u),-1.55);f=V(mix(20,28,ease(u)),3.15+1.15*ease(u),-1.55);moving=true
 elseif k==12 then a=V(25.2,4.15,-1.55);f=V(28,4.3,-1.55)
 elseif k==13 then a=V(25.2,4.15,-1.55);f=V(28,4.3,-1.55)
 elseif k==14 then a=V(mix(25.2,25.6,ease(u)),mix(4.15,3,ease(u)),mix(-1.55,-.65,ease(u)));f=V(28,3.15+.9*(1-ease(u)),-.5)
 else a=V(25.0,3,-4.1);f=V(27.6,3.15,-4.1)
  if k==15 then a-=V(0,1.05*ease(u),0);f-=V(0,1.08*ease(u),0)elseif k<=17 then a-=V(0,1.05,0);f-=V(0,1.08,0)elseif k==18 then a-=V(0,1.05*(1-ease(u)),0);f-=V(0,1.08*(1-ease(u)),0)end
 end
 return a+V(0,jumping,0),f,moving,jumping
end
local function sky(k,u)
 local storm=k==1 or(k>=5 and k<=16)
 Lighting.ClockTime=storm and 15.8 or 13.0;Lighting.Brightness=storm and 1.50 or 2.7
 Lighting.Ambient=storm and C(85,98,129) or C(151,151,132);Lighting.OutdoorAmbient=storm and C(108,115,140) or C(175,171,150)
end
local function actorFace(k,u,t)
 local surprise=(k==1 or(k>=5 and k<=10)or k==13 or k==20)and .62 or .05
 local worry=(k==6 or k==11 or k==13 or k==14)and .64 or 0
 local joy=(k==3 or k>=17)and .75 or .12
 local blink=math.max(0,1-math.abs((t+.43)%3.87-.085)/.07)
 F.LeftEyeClosed=blink;F.RightEyeClosed=blink;F.EyesLookUp=surprise*.6;F.EyesLookDown=(k==12 or k==18)and .55 or 0
 F.LeftInnerBrowRaiser=worry;F.RightInnerBrowRaiser=worry;F.LeftOuterBrowRaiser=surprise;F.RightOuterBrowRaiser=surprise;F.JawDrop=surprise*.56;F.LeftLipCornerPuller=joy;F.RightLipCornerPuller=joy;F.LeftLipCornerDown=worry*.66;F.RightLipCornerDown=worry*.6
 local pitch=surprise*16-worry*8;neck.C0=CF(neck0.Position)*CFrame.Angles(math.rad(pitch),math.rad(math.sin(math.pi*u)*((k==12 or k==18)and 15 or -5)),math.rad(2*math.sin(t)))*neck0.Rotation
end
local function shot(k,u,a,f,c,j,sn,t)
 local sub=math.min(2,math.floor(u*3));local mid=(a+f)/2
 local TGT,offset,fov
 local focus=(k==2 or k==3 or k==4 or k==12 or k==18 or k==19)and (k==3 and sn or j) or (k==5 or k==13 or k==16 or k==17)and c or (k==8 or k==9)and apples[1]:GetPivot().Position or (k==10 or k==11)and V(25,1.65,0) or (k==20)and E.Rainbow:GetPivot().Position or c
 if k==1 and sub==1 then TGT=a+V(.2,1.25,0);offset=V(-.7,.9,-10);fov=44
 elseif k==9 and sub==1 then TGT=a+V(.0,.15,-.4);offset=V(-1.7,1.55,-11.5);fov=45
 elseif k==9 and sub==2 then TGT=apples[1]:GetPivot().Position+V(0,.3,0);offset=V(-.5,.62,-5.8);fov=37
 elseif k==10 and sub==1 then TGT=V(21.3,1.65,2.6);offset=V(-4.6,3,-8.5);fov=50
 elseif k==11 and sub==1 then TGT=(a+f)/2+V(0,-.2,0);offset=V(-.8,1.6,-10.6);fov=44
 elseif (k==13 or k==14) and sub==1 then TGT=c+V(0,-1.15,0);offset=V(-2.3,2.6,-math.max(11.5,(k==13 and 10+u*12 or 18)));fov=52
 elseif k==16 and sub==1 then TGT=V(27.4,3.7,2.4);offset=V(-1.3,1.8,-7.7);fov=40
 elseif k==16 and sub==2 then TGT=V(27.4,3.7,2.2);offset=V(-2.1,1.6,-8.7);fov=44
 elseif k==17 and sub==1 then TGT=V(29.5,2.15,4.5);offset=V(7.5,3.1,-6.8);fov=45
 elseif k==17 and sub==2 then TGT=V(31.8,1.55,3.5);offset=V(3.3,2.2,-5.8);fov=44
 elseif k==19 and sub==0 then TGT=V(28,3.4,2.6);offset=V(4.4,1.4,-7.8);fov=43
 elseif k==1 and sub==0 then TGT=a+V(1,1,0);offset=V(4.2,1.8,-12);fov=50
 elseif sub==0 then TGT=mid+V(0,.65,0);offset=V((k%2==0 and 3 or -4),3.8,-14.8);fov=49
 elseif k==2 and sub==1 then TGT=V(.6,2,-2.1);offset=V(.2,.8,-5.4);fov=43
 elseif k==3 and sub==1 then TGT=sn+V(0,.75,0);offset=V(-.25,.7,-4.6);fov=38
 elseif sub==1 then
  if k==7 or k==15 then TGT=mid+V(0,.65,0);offset=V(-2.6,.8,-10.8);fov=43
  else TGT=focus;offset=V((k%2==0 and -1.65 or 1.15),.7,-6.8);fov=(k==5 or k==13 or k==17)and 44 or 38 end
 else
  if k==19 then TGT=j+V(0,.65,0);offset=V(-.3,.6,-4.8);fov=34
  elseif k==20 then TGT=E.Rainbow:GetPivot().Position;offset=V(.65,.5,-5);fov=36
  elseif k==3 or k==8 or k==11 or k==16 then TGT=fhead.Position;offset=V(.5,.23,-6.5);fov=40
  elseif k==9 or k==10 or k==13 or k==17 then TGT=mid+V(1,1,0);offset=V(4.3,5.3,-18.7);fov=54
  else TGT=head.Position+V(0,.05,0);offset=V(-.45,.32,-6.8);fov=40 end
 end
 local zoom=1-.042*((u*3)%1);offset*=zoom
 cam.CameraType=Enum.CameraType.Scriptable;cam.CFrame=CFrame.lookAt(TGT+offset,TGT);cam.FieldOfView=fov
 local d=Lighting:FindFirstChild("DirectorDOF");if d then d.FocusDistance=offset.Magnitude;d.InFocusRadius=fov<43 and 3.0 or 13;d.FarIntensity=fov<43 and .14 or .05 end
end
local function scene(k,u,t)
 local a,f,moving,jump=locs(k,u,t);lead:PivotTo(CFrame.lookAt(a,a+V(0,0,-1)));friend:PivotTo(CFrame.lookAt(f,f+V(0,0,-1)))
 local seated=(k>=15 and k<=17);leadMotion(seated and "sit" or jump>.2 and "jump" or moving and "walk" or "idle",moving and 1.55 or .70);friendMotion(seated and "sit" or moving and "walk" or "idle",moving and 1.5 or .7)
 sky(k,u);actorFace(k,u,t)
 local j=a+V(.89,-.35,-1.10);if k<=3 then j=V(1.55,1.32,-2.1)end;if seated then j=a+V(.65,-.30,-1)end;if k==20 then j=a+V(.65,-.85,-.65)end
 local sunpos=f+V(-.8,-.28,-1.03);if k<=3 then sunpos=V(-2.25,1.32,-2.1)end
 put(jar,j,nil,k~=20 or u<.28);put(sun,sunpos,nil,k>=2 and k<=13);put(day,V(.15,1.32,-2.1),nil,k==2 or k==3)
 label.Text=k>=19 and "CARRY GENTLY" or "UNLIMITED"
 local open=(k>=5 and k<=10)or(k>=12 and k<=18);local lift=open and .46 or 0;if k==18 then lift=.46*(1-ease(u))end
 lid.CFrame=jar:GetPivot()*lidLocal*CF(.03,lift*.38,-lift);inner.LocalTransparencyModifier=(k>=5 and k<=17)and .9 or 0
 local cloudPos=a+V(.20,3.0,0);local size=.64
 if k==1 then cloudPos=a+V(-1.1,2.4,1.1);size=.72
 elseif k<=4 then cloudPos=j+V(0,.7,0);size=.19
 elseif k==5 then cloudPos=j:Lerp(a+V(0,2.83,0),ease(u));size=mix(.26,.67,ease(u))
 elseif k==6 then cloudPos=a+V(.7,2.8,.65);size=1.1
 elseif k==7 or k==8 or k==9 then cloudPos=a+V(-.7,3.0,1.2);size=.83
 elseif k==10 or k==11 then cloudPos=a+V(.5,3.3,0);size=1.2
 elseif k==12 then cloudPos=(a+f)/2+V(0,3.5,1);size=1.1
 elseif k==13 then cloudPos=(a+f)/2+V(0,3.6+1.1*u,1);size=1.1+u*2.5
 elseif k==14 then cloudPos=(a+f)/2+V(0,4.4,1);size=3.6-1.9*u
 elseif k==15 then cloudPos=(a+f)/2+V(0,3.4,1);size=1.38
 elseif k==16 then cloudPos=((a+f)/2+V(0,3.4,1)):Lerp(V(27.5,5.4,3.7),ease(u));size=1.30
 elseif k==17 then cloudPos=V(28.5+2*math.sin(math.pi*u),5.0,4.2);size=1.3-.82*u
 elseif k==18 then cloudPos=V(28.5,5.0,4.2):Lerp(j+V(0,.65,0),ease(u));size=.5-.31*ease(u)
 else cloudPos=j+V(0,.7,0);size=.18 end
 cloudPos+=V(0,.11*math.sin(t*5),0)
 local flash=(k==8 and u>.15 and u<.28)or(k==14 and (u<.16 or u>.43 and u<.56))or(k==6 and u>.32 and u<.43)
 for i,z in ipairs(lightning)do local top=cloudPos+V((i%2==0 and .25 or -.25)*size,(-.4-i*.50)*size,-.45*size);local bot=top+V((i%2==0 and -.5 or .5)*size,-.55*size,0);z.Transparency=flash and .04 or 1;z.Size=V(.12,(top-bot).Magnitude,.12);z.CFrame=CFrame.lookAt((top+bot)/2,bot)*CFrame.Angles(math.pi/2,0,0)end
 grow(cloud,size);put(cloud,cloudPos,nil,k==1 or k>=5 and k<=18)
 local rainOn=(k==1 or k>=5 and k<=9 or k>=13 and k<=17);local wide=k==13 or k==14;local rscale=wide and 8 or math.max(1.05,size*1.65)
 for i,z in ipairs(rain)do local p=z[1];p.LocalTransparencyModifier=rainOn and (i<=math.min(#rain,wide and 94 or (k==5 and 22 or 60))and 0 or 1)or 1;p.CFrame=CF(cloudPos.X+z[2]*rscale,cloudPos.Y-((z[4]+t*2.7)%1)*math.max(cloudPos.Y-.55,1),cloudPos.Z+z[3]*rscale)*CFrame.Angles(0,0,k==8 and -.4 or -.07)end
 for i,z in ipairs(snow)do local p=z[1];p.LocalTransparencyModifier=(k==10 or k==11)and 0 or 1;p.CFrame=CF(cloudPos.X+z[2]*5+.35*math.sin(t*2+i),cloudPos.Y-((z[4]+t*.65)%1)*5,cloudPos.Z+z[3]*4)end
 for _,p in E.Snow:GetChildren()do if p:IsA("BasePart")then p.Transparency= p.Name=="Root"and 1 or (k==10 and 1-ease(u)or k==11 and 0 or k==12 and ease(u)or 1)end end
 E.Flood.Root.Transparency=k==6 and (.98-.59*ease(u))or k==7 and (.39+.6*ease(u))or 1
 E.IceShell.Root.Transparency=k==11 and .35 or k==12 and (.35+.65*ease(u))or 1;put(E.IceShell,j+V(0,.62,0))
 E.Fountain.Water.Transparency=k==17 and (.98-.59*u) or k>=18 and .39 or .98
 put(E.Rainbow,a+V(.65,-.08+ease(u)*.95,-.77),nil,k==20)
 for i,m in ipairs(apples)do local p=orig[m].Position
  if k==8 then p=p:Lerp(V(10-i*.34,.78,-.1+i*.17),u)+V(0,math.sin(math.pi*u)*(.4+(i%3)*.3),0)
  elseif k>=9 then p=V(10-i*.34,.78,-.1+i*.17);if i==1 and k==9 then p=p:Lerp(a+V(1,.25,-.85),ease(u))end
  end
  put(m,p,CFrame.Angles(k==8 and u*6 or 0,0,k==8 and u*7 or 0),true)
 end
 local cp=orig[crate].Position;if k==8 then cp=cp:Lerp(f+V(.6,-1.15,-.82),ease(u))+V(0,math.sin(math.pi*u)*1.1,0)elseif k==9 then cp=f+V(.6,-1.15,-.82)elseif k>9 then cp=V(9,.9,.7)end
 put(crate,cp,nil,true)
 if k==9 then put(E.Barrel,V(15.6,1.12,mix(-1,1,u)),CFrame.Angles(u*math.pi*3,0,0),true)end
 local grab=j+V(.02,.17,.21);local other=nil
 if k==4 or k==5 or k==12 or k==18 then other=j+V(.03,1.33,0)elseif k==6 then other=cloudPos+V(-.6,-.65,0)elseif k==9 then other=apples[1]:GetPivot().Position elseif k==13 then other=cloudPos+V(0,-1.4,0)elseif k==14 then other=a+V(-1.4,.85,-.6)end
 if k<=3 or (k==20 and u>.30) then grab=nil end
 reach(rightMotor,rightBase,rightArm,grab);reach(leftMotor,leftBase,leftArm,other)
 ik.Weight=(k==3 or k==8 or k==9 or k==12 or k==18)and 1 or 0;fgoal.CFrame=CF((k==8 or k==9) and cp+V(-.35,.18,0) or k==18 and j+V(0,1.23,0) or sunpos+V(0,.7,0))
 if g then
  local gp=V(28,3,3.8);if k==16 then gp+=V(0,0,-1.2*ease(u))elseif k>=17 then gp+=V(0,0,-1.2)end
  g:PivotTo(CFrame.lookAt(gp,gp+V(0,0,-1)));local canpos=k>=16 and gp+V(.7,-.2,-.65)or V(27,1.15,2.5);put(E.WateringCan,canpos,nil,true)
 end
 shot(k,u,a,f,cloudPos,j,sunpos,t)
end
local gui=Instance.new("ScreenGui",player.PlayerGui);gui.Name="UmbrellaPreview";gui.IgnoreGuiInset=true;gui.ResetOnSpawn=false
local button=Instance.new("TextButton",gui);button.Name="PlayStory";button.Size=UDim2.fromOffset(210,45);button.Position=UDim2.fromScale(.5,.91);button.AnchorPoint=Vector2.new(.5,1);button.BackgroundColor3=C(25,41,63);button.TextColor3=C(255,255,255);button.Text="Play story";button.Font=Enum.Font.GothamBold;button.TextSize=17
local start,ended;local perf={n=0,sum=0,max=0,bad=0}
button.Activated:Connect(function()start=nil;ended=false;S:SetAttribute("Start",true);S:SetAttribute("Finished",false);button.Visible=false end)
S:SetAttribute("DirectorReady",true)
Run:BindToRenderStep("WeatherDirector",Enum.RenderPriority.Camera.Value+1,function(dt)
 if S:GetAttribute("Start")and not start then start=os.clock();button.Visible=false end
 local endTime=tonumber(S:GetAttribute("EndOffset"))or D
 local t=start and math.min(endTime,os.clock()-start+(tonumber(S:GetAttribute("StartOffset"))or 0))or tonumber(S:GetAttribute("PreviewTime"))or 0
 S:SetAttribute("StoryTime",t);if start and not ended then perf.n+=1;perf.sum+=dt;perf.max=math.max(dt,perf.max);if dt>.05 then perf.bad+=1 end end
 local k=1;for i=1,#T do if t>=T[i].start then k=i end end
 local stop=T[k+1] and T[k+1].start or D;local u=math.clamp((t-T[k].start)/math.max(.15,stop-T[k].start),0,.999)
 scene(k,u,t)
 if start and t>=endTime and not ended then ended=true;S:SetAttribute("Finished",true);S:SetAttribute("Stats",string.format("frames=%d avgFPS=%.2f maxFrame=%.3f lag=%d",perf.n,perf.n/math.max(perf.sum,.1),perf.max,perf.bad));button.Visible=not S:GetAttribute("Recording");print(S:GetAttribute("Stats"))end
end)

