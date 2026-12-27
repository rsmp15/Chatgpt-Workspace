from pathlib import Path
p=Path("Episode05-Director.template.luau");s=p.read_text(encoding="utf-8-sig")
a=s.index("local function catPose(");b=s.index("local function ticketPose",a)
s=s[:a]+'''local function catPose(p,dir,clock,run,crouch,jump,carry)
 local sc=catScale;local ys=crouch and .66 or 1.0;local cf=CFrame.lookAt(p,p-dir);Cat:PivotTo(cf)
 local swing=run and math.sin(clock*17)or 0;local wag=.45*math.sin(clock*4.8);local headBase=V(0,1.07*sc*ys,.62*sc);local headTilt=CFrame.Angles((run and .055*math.sin(clock*10)or carry and -.12 or 0),.12*math.sin(clock*2.4),0)
 for n,o in pairs(catParts)do
  if not n:match("^Leg")and not n:match("^Paw")and not n:match("^Tail")then
   local q=o.cf.Position;local loc=V(q.X*sc,q.Y*sc*ys,q.Z*sc);local rot=o.cf.Rotation
   if n=="EarL"or n=="EarR"then local sign=n=="EarL"and -1 or 1;loc=V(sign*.252*sc,1.36*sc*ys,.61*sc);o.p.Size=V(.30,.30*ys,.27)*sc;rot=CFrame.Angles(0,0,-sign*.18)
   else o.p.Size=V(o.size.X*sc,o.size.Y*sc*ys,o.size.Z*sc)end
   if catHeadNames[n]then loc=headBase+headTilt:VectorToWorldSpace(loc-headBase);rot=headTilt*rot end
   o.p.CFrame=cf*CF(loc)*rot
  end
 end
 -- Four contiguous hip-to-paw chains, never separated feet/beads.
 for _,side in {-1,1}do for _,front in {-1,1}do
  local leg=catParts["Leg"..side.."_"..front];local paw=catParts["Paw"..side.."_"..front];local stride=run and swing*side*front or 0
  local hip=V(side*.27*sc,.64*sc*ys,front*.40*sc)
  local foot=V(side*.29*sc,(.13+math.max(0,stride)*.16+(carry and .13 or 0))*sc*ys,(front*.43+stride*.18)*sc)
  local vector=hip-foot;local up=vector.Unit;local back=V(0,0,1)-up*V(0,0,1):Dot(up);if back.Magnitude<.01 then back=V(1,0,0)-up*V(1,0,0):Dot(up)end;back=back.Unit
  leg.p.Size=V(.23*sc,vector.Magnitude+.15*sc,.24*sc);leg.p.CFrame=cf*CFrame.fromMatrix((hip+foot)*.5,up:Cross(back).Unit,up,back)
  paw.p.Size=V(.27*sc,.19*sc*ys,.34*sc);paw.p.CFrame=cf*CF(foot+V(0,.025*sc,.035*sc))
 end end
 -- Tail is three overlapping cylindrical bone sections, connected at endpoints.
 local start=V(0,.80*sc*ys,-.50*sc)
 for i=1,3 do local o=catParts["Tail"..i];local d=V(wag*i*.27,.18+i*.055,-.97).Unit;local length=.29*sc;local finish=start+d*length;local up=V(0,1,0)-d*V(0,1,0):Dot(d);up=up.Unit;local back=d:Cross(up).Unit
  o.p.Shape=Enum.PartType.Cylinder;o.p.Size=V(length+.10*sc,.17*sc,.17*sc);o.p.CFrame=cf*CFrame.fromMatrix((start+finish)*.5,d,up,back);start=finish
 end
 return cf
end
'''+s[b:]
# Continuous physical step and landing on crate, no floating chain pieces.
s=s.replace('cat(V(-.45,1.67,2.2),V(x,1.0,4.4),0,.22);if u>.22 then catp=V(x,.89,4.4);catRun=false end','cat(V(-.45,1.67,2.2),V(x,.83,4.4),0,.22);catp+=V(0,.48*math.sin(math.pi*phase(u,0,.22)),0);if u>.22 then catp=V(x,.83,4.4);catRun=false end')
s=s.replace('local w=wave(u,begin,begin+.07,.97,1.0)','local w=wave(u,begin,begin+.045,.97,1.0)').replace('showGate(g,phase(u,begin+.085,1),nil,u>=begin+.075)','showGate(g,phase(u,begin+.045,math.min(1,begin+.16)),nil,u>=begin+.035)')
s=s.replace('Roof={17.6,1.7,C(255,229,222)}','Roof={16.8,2.15,C(255,239,230)}')
# Keep camera in station aisle, not above/inside roof or through train shell.
needle='if k<=4 then\n  if m=="front"then'
s=s.replace(needle,'if k<=4 then\n  if m=="establish"then at=V(0,4.25,1.05);eye=V(-5.3,6.10,-8.1):Lerp(V(-4.8,5.80,-7.8),u);fov=62\n  elseif m=="front"then')
s=s.replace('if ctx.st=="Roof" and m=="prop"then','if ctx.st=="Roof"and(m=="cat"or m=="catwide")then at=kitten;eye=at+V(-2.75,1.10,-.82);fov=60 end\n if ctx.st=="Roof"and(m=="hands"or m=="contact")then at=prop;eye=at+V(-3.0,1.15,-3.3);fov=61 end\n if ctx.st=="Roof"and m=="ticket"then at=ctx.ticket;eye=at+V(-2.30,1.15,-.65);fov=60 end\n if ctx.st=="Roof" and m=="prop"then')
s=s.replace('if ctx.st=="Cabin" and (m=="cat"or m=="catwide")then at=kitten;eye=at+V(2.4,1.25,1.3);fov=60 end','if ctx.st=="Cabin" and (m=="cat"or m=="catwide")then at=kitten;eye=at+((k==20 or ctx.u>.65)and V(.9,1.10,-2.75)or V(2.4,1.25,1.3));fov=60 end')
s=s.replace('if ctx.st=="Cabin" then local q=eye-ctx.off;','''if ctx.st=="Terminal"and k>=17 then
 if m=="establish" or m=="train"then at=V(1.5,4.20,8.45);eye=V(-8.2,5.8,6.45);fov=66
 elseif m=="front"or m=="reverse"then at=center+V(0,.5,0);eye=at+V(-4.8,2.0,2.5);fov=63
 end
 if eye.Z>10.10 then eye=V(eye.X,eye.Y,10.10)end
end
if ctx.st=="Cabin"and m=="rival"then at=RH.Position+V(0,.05,0);eye=at+V(1.35,.28,2.55);fov=59 end
if ctx.st=="Cabin" then local q=eye-ctx.off;''')
# Report actual torso/shoulder continuity, not hypothetical unreachable target correction.
p.write_text(s,encoding="utf-8")

