from pathlib import Path
p=Path('Episode05-Director.template.luau');s=p.read_text(encoding='utf-8-sig')
def r(a,b):
 global s
 assert a in s,a[:160]
 s=s.replace(a,b)
r('local conductorRun=animator(Conductor,{idle=507766666,walk=507777826});conductorRun("idle",.50)','''local conductorRun=animator(Conductor,{idle=507766666,walk=507777826});conductorRun("idle",.50)
local function conductorIK(n,chain,hand)local p,at=target(n.."Target");local q=Instance.new("IKControl",Conductor:FindFirstChildOfClass("Humanoid"));q.Name=n;q.Type=Enum.IKControlType.Position;q.ChainRoot=Conductor:FindFirstChild(chain);q.EndEffector=Conductor:FindFirstChild(hand);q.Target=at;q.SmoothTime=.035;q.Weight=0;return q,p end
local cRight,cRT=conductorIK("ConductorRightHold","RightUpperArm","RightHand");local cLeft,cLT=conductorIK("ConductorLeftHold","LeftUpperArm","LeftHand")''')
r('local catCF=catPose(world(catp),catDir,t,catRun,crouch,false,carried)','''local catCF=catPose(world(catp),catDir,t,catRun,crouch,false,carried)
 if i>=19 then local wt=i==20 and 1 or phase(u,.32,.66);cRT.CFrame=CF(catCF.Position+V(-.20,.46,.05));cLT.CFrame=CF(catCF.Position+V(.20,.46,.05));cRight.Weight=wt;cLeft.Weight=wt else cRight.Weight=0;cLeft.Weight=0 end
 if i==3 and u>.52 then local a=E.Commuters:FindFirstChild("Passenger1");local b=E.Commuters:FindFirstChild("Passenger2");if a then a:PivotTo(CFrame.lookAt(V(-4.10,3.25,2.9),V(-4.10,3.25,4.5)))end;if b then b:PivotTo(CFrame.lookAt(V(3.75,3.25,2.90),V(3.75,3.25,4.5)))end end''')
r('else local hp=Lt or world(V(Lp.X+.39,3.55,Lp.Z+.48));ticketPose(CF(hp+V(0,.02,.12))*CFrame.Angles(math.pi/2,0,0))end','else local hp=L["Right Arm"].CFrame:PointToWorldSpace(V(0,-.98,0));ticketPose(CF(hp+V(0,.02,.12))*CFrame.Angles(math.pi/2,0,0))end')
r('Rt=world(catp+V(-.23,.12,0));Rt2=world(catp+V(.23,.12,0))','Rt=world(catp+V(-.23,.46,0));Rt2=world(catp+V(.23,.46,0))')
r('Rt=world(catp+V(-.22,.18,.02));Rt2=world(catp+V(.22,.18,.02))','Rt=world(catp+V(-.22,.46,.02));Rt2=world(catp+V(.22,.46,.02))')
r('Rt=world(catp+V(-.22,.14,.015))','Rt=world(catp+V(-.22,.46,.015))')
r('face.EyesLookLeft=math.max(0,-gaze.X*.33);face.EyesLookRight=math.max(0,gaze.X*.33)','face.EyesLookLeft=math.clamp(-gaze.X*.33,0,1);face.EyesLookRight=math.clamp(gaze.X*.33,0,1)')
r('if ctx.st=="Cabin" then local q=eye-ctx.off;','''-- Set-specific landmarks and contact sightlines, never default horizon-only frame.
 if m=="establish"then
  if ctx.st=="Market"then at=ctx.off+V(0,3.3,.4);eye=ctx.off+V(-8.0,5.7,-10.5);fov=64
  elseif ctx.st=="Park"then at=ctx.off+V(-1.0,2.6,1.6);eye=ctx.off+V(-9.0,5.6,-7.5);fov=65
  elseif ctx.st=="Roof"then at=ctx.off+V(0,3.7,2.7);eye=ctx.off+V(-8.0,5.7,-9.5);fov=64
  elseif ctx.st=="Canal"then at=ctx.off+V(-1.7,2.4,2.2);eye=ctx.off+V(-10.5,6.4,-7.6);fov=64 end
 end
 if k==1 and m=="sign"then at=E.TerminalArchitecture.DepartureCountdown.Position;eye=at+V(0,.12,-4.8);fov=62 end
 if k==3 and (m=="cat"or m=="ticket")then at=m=="cat"and kitten or ctx.ticket;eye=at+V(-1.65,.55,2.7);fov=60 end
 if k==6 and (m=="contact"or m=="hands")then at=prop+V(0,.30,0);eye=at+V(-2.95,3.15,4.30);fov=66 end
 if k==7 and m=="prop"then at=prop;eye=at+V(1.5,1.45,3.6);fov=58 end
 if k==9 and (m=="contact"or m=="hands")then at=prop+V(0,.42,0);eye=at+V(2.4,3.60,-3.3);fov=68 end
 if ctx.st=="Roof" and m=="prop"then at=Rotor:GetPivot().Position-V(0,.45,0);eye=at+V(-3.5,1.6,-5.7);fov=63 end
 if ctx.st=="Canal" and (m=="contact"or m=="hands"or m=="prop")then at=prop+V(0,.25,0);eye=at+V(-3.65,4.20,-3.65);fov=65 end
 if ctx.st=="Cabin" and m=="cat"then at=kitten;eye=at+V(-1.40,.80,-2.6);fov=58 end
 if m=="conductor"then at=CH.Position+V(0,.02,0);eye=at+CH.CFrame.LookVector*3.95+V(.32,.10,0);fov=57 end
 if ctx.st=="Cabin" then local q=eye-ctx.off;''')
p.write_text(s,encoding='utf-8')

