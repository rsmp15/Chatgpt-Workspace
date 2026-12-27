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
 for j,d in ipairs(Square.Rain:GetChildren())do d.Position=O.Square+V((j*2.37)%13-6,1+(6.5-(t*12+j*.43)%6.5),(j*3.17)%13-6);d.Transparency=i==13 or i==14 and .22 or 1;if i==13 then d.Transparency=.22 end end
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

