from pathlib import Path
p=Path('Episode05-Director.template.luau');s=p.read_text(encoding='utf-8-sig')
def r(a,b):
 global s
 assert a in s,a[:120]
 s=s.replace(a,b)
# R6 rigid arm must not detach at an impossible target: keep joint anchored,
# and adjust actor stance horizontally during an actual braced contact.
r('local center=target-direction*(part.Size.Y*.5);local cf=CFrame.fromMatrix(center,x,up,back)','local endpoint=(m==LJ.ra or m==LJ.la) and (joint+direction*part.Size.Y) or target;local center=endpoint-direction*(part.Size.Y*.5);local cf=CFrame.fromMatrix(center,x,up,back)')
r('local function perform(Lp,Rp,Ld,Rd,Lh,Rh,ls,rs,clock,Lt,Lt2,Rt,Rt2,lw,rw,lean,emotion,gaze)','local function perform(Lp,Rp,Ld,Rd,Lh,Rh,ls,rs,clock,Lt,Lt2,Rt,Rt2,lw,rw,lean,emotion,gaze,beat)')
r('bodyRot(RJ.waist,(lean or 0)*.7,0,0);bodyRot(RJ.neck,math.clamp(gaze.Y*.06,-.25,.25),math.clamp(gaze.X*.07,-.3,.3),0)\n local er=0','''bodyRot(RJ.waist,(lean or 0)*.7,0,0);bodyRot(RJ.neck,math.clamp(gaze.Y*.06,-.25,.25),math.clamp(gaze.X*.07,-.3,.3),0)
 if Lt and lw and lw>.48 and beat~=20 then
  local joint=(LJ.ra.Part0.CFrame*B[LJ.ra]).Position;local d=Lt-joint;local reach=L["Right Arm"].Size.Y;local w=phase(lw,.48,.96)
  if math.abs(d.Y)>reach-.06 then local dy=math.clamp(d.Y-math.sign(d.Y)*(reach-.06),-.38,.38)*w;Lh+=dy;L:PivotTo(rootAt(Lp,Lh,O[activeStage],Ld));joint=(LJ.ra.Part0.CFrame*B[LJ.ra]).Position;d=Lt-joint end
  local flat=V(d.X,0,d.Z);local dir=flat.Magnitude>.05 and flat.Unit or Ld
  local desired=math.sqrt(math.max(.04,reach*reach-math.min(reach-.02,math.abs(d.Y))^2));local diff=math.clamp(flat.Magnitude-desired,-1.10,1.10)*w
  Lp+=dir*diff;L:PivotTo(rootAt(Lp,Lh,O[activeStage],Ld))
 end
 local er=0''')
r('perform(Lp,Rp,Ld,Rd,hL,hR,ls,rs,t,Lt,Lt2,Rt,Rt2,lw,rw,lean,emotion,gaze)','perform(Lp,Rp,Ld,Rd,hL,hR,ls,rs,t,Lt,Lt2,Rt,Rt2,lw,rw,lean,emotion,gaze,i)\n if i==15 then local palm=L["Right Arm"].CFrame:PointToWorldSpace(V(0,-.99,0));rod(Rope,Crate:GetPivot().Position+V(-.65,1.08,0),palm)end')
# Raised rescue board matches stone ledge and island height; no awkward reach down into water.
r('hL=3.12;hR=3.25;lean=-.18','hL=3.03;hR=3.12;lean=-.18')
r('moveModel(Plank,V(bx,0,1.90),off','moveModel(Plank,V(bx,.56,1.90),off')
r('Lt=world(V(bx-2.05,1.18,1.9));Rt=world(V(bx-1.90,1.18,2.14));lw=wave(u,.16,.35,.90,1);rw=wave(u,.2,.38,.90,1)','Lt=world(V(bx-2.05,1.74,1.9));Rt=world(V(bx-1.90,1.74,2.14));lw=wave(u,.52,.76,.94,1);rw=wave(u,.47,.72,.94,1)')
r('prop=world(V(bx,1.15,1.9));focus="plank"','prop=world(V(bx,1.74,1.9));focus="plank"')
r('moveModel(Plank,V(-2.17,0,1.90),off);Lt=world(V(-4.22,1.18,1.9));lw=wave(u,0,.05,.52,.66);hL=3.12;cat(V(.10,1.20,1.90),V(-4.3,1.20,1.90),.04,.58)','moveModel(Plank,V(-2.17,.56,1.90),off);Lt=world(V(-4.22,1.74,1.9));lw=wave(u,0,.05,.52,.66);hL=3.03;cat(V(.10,1.72,1.90),V(-4.3,1.72,1.90),.04,.58)')
# Actor gaze and stance point toward actual trolley handle during the stopping phase.
r('local cz=1.4+.20*phase(u,0,.30);moveModel(Cart,V(0,0,cz),off);Lt=world','local cz=1.4+.20*phase(u,0,.30);moveModel(Cart,V(0,0,cz),off);Ld=towards(Lp,V(-.67,0,cz-1.28));Rd=towards(Rp,V(.67,0,cz-1.28));Lt=world')
p.write_text(s,encoding='utf-8')

