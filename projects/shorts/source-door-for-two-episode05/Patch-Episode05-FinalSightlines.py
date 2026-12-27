from pathlib import Path
p=Path('Episode05-Director.template.luau');s=p.read_text(encoding='utf-8-sig')
def r(a,b):
 global s
 assert a in s,a[:80]
 s=s.replace(a,b)
r('local Conductor=Cabin.Conductor;local CH=Conductor:FindFirstChild("Head")','local Conductor=Cabin.Conductor;local CH=Conductor:FindFirstChild("Head");Conductor.Parent=W;local inactive=Instance.new("Folder",game:GetService("ReplicatedStorage"));inactive.Name="Episode05InactiveSets"')
r('if st~=lastStage then local g=grades[st];Lighting.ClockTime=g[1];Lighting.Brightness=g[2];Lighting.TransitGrade.TintColor=g[3];lastStage=st end','if st~=lastStage then local g=grades[st];Lighting.ClockTime=g[1];Lighting.Brightness=g[2];Lighting.TransitGrade.TintColor=g[3];for name,f in pairs(stage)do if name~="Terminal"then f.Parent=name==st and W or inactive end end;lastStage=st end')
r('local b=x.base;local motion=x.idx==2','local b=x.base;local localX=b.X-O[st].X;if st~="Terminal"and math.abs(localX)>5 then b+=V(math.sign(localX)*3.2,0,0)end;local motion=x.idx==2')
# Keep the floating crate beyond the bridge rather than underneath the raised rail.
r('moveModel(Crate,V(1.10,0,2.3),off)','moveModel(Crate,V(1.10,0,4.4),off)')
r('rod(Rope,world(V(-4.3,1.15,2.3)),world(V(.45,1.1,2.3)))','rod(Rope,world(V(-4.3,1.15,4.4)),world(V(.45,1.1,4.4)))')
r('Lp=pos2(-5.0,2.0);Rp=pos2(-6.5,2.8);Ld=towards(Lp,V(0,0,2.3));Rd=Ld;local x=1.1-4.82','Lp=pos2(-5.0,4.05);Rp=pos2(-6.5,4.83);Ld=towards(Lp,V(0,0,4.4));Rd=Ld;local x=1.1-4.82')
r('moveModel(Crate,V(x,.035*math.sin(t*2.4),2.3),off);cat(V(-.45,1.67,2.2),V(x,1.0,2.3),0,.22);if u>.22 then catp=V(x,.89,2.3)','moveModel(Crate,V(x,.035*math.sin(t*2.4),4.4),off);cat(V(-.45,1.67,2.2),V(x,1.0,4.4),0,.22);if u>.22 then catp=V(x,.89,4.4)')
r('Lt=world(V(-3.90,2.60,2.26));Rt=world(V(-5.10,2.58,2.42))','Lt=world(V(-3.90,2.60,4.36));Rt=world(V(-5.10,2.58,4.52))')
r('rod(Rope,world(V(x-.65,1.08,2.3)),Lt)','rod(Rope,world(V(x-.65,1.08,4.4)),Lt)')
r('prop=world(V(x,.94,2.3));focus="crate"','prop=world(V(x,.94,4.4));focus="crate"')
r('Lp=pos2(-5.0,2.0);Rp=pos2(-6.5,2.8);moveModel(Crate,V(-3.72,0,2.3),off);rod(Rope,world(V(-4.37,1.08,2.3)),world(V(-4.45,1.1,2.3)));cat(V(-3.72,.89,2.3),V(-6.35,2.70,3.38)','Lp=pos2(-5.0,4.05);Rp=pos2(-6.5,4.83);moveModel(Crate,V(-3.72,0,4.4),off);rod(Rope,world(V(-4.37,1.08,4.4)),world(V(-4.45,1.1,4.4)));cat(V(-3.72,.89,4.4),V(-6.35,2.70,5.43)')
r('Rt=world(V(-6.60,2.90,3.43));Rt2=world(V(-6.05,2.68,3.37))','Rt=world(V(-6.60,3.12,5.43));Rt2=world(V(-6.05,3.12,5.42))')
r('walk(pos2(-5,2),pos2(-8.50,6.24),pos2(-6.5,2.8),pos2(-5.4,6.85)','walk(pos2(-5,4.05),pos2(-8.50,6.24),pos2(-6.5,4.83),pos2(-5.4,6.85)')
r('eye=ctx.off+V(-8.0,5.7,-10.5);fov=64','eye=ctx.off+V(-8.0,5.7,7.6);fov=64')
r('eye=ctx.off+V(-9.0,5.6,-7.5);fov=65','eye=ctx.off+V(8.5,6.0,-7.5);fov=65')
r('eye=ctx.off+V(-8.0,5.7,-9.5);fov=64','eye=ctx.off+V(8.0,6.4,-8.0);fov=64')
r('if ctx.st=="Canal" and (m=="contact"or m=="hands"or m=="prop")then at=prop+V(0,.25,0);eye=at+V(-3.65,4.20,-3.65);fov=65 end','if ctx.st=="Canal" and (m=="contact"or m=="hands"or m=="prop")then at=prop:Lerp(center,.20)+V(0,.38,0);eye=at+V(-2.95,5.10,3.75);fov=65 end')
r('if ctx.st=="Cabin" and m=="cat"then at=kitten;eye=at+V(-1.40,.80,-2.6);fov=58 end','if ctx.st=="Cabin" and (m=="cat"or m=="catwide")then at=kitten;eye=at+V(2.4,1.25,1.3);fov=60 end')
# Ticket close faces paper at a downward angle; no obstruction from own palm.
r('elseif m=="ticket"then at=ctx.ticket;eye=at+V(-.80,.85,2.2):Lerp(V(-.60,.75,1.75),u);fov=53','elseif m=="ticket"then at=ctx.ticket;eye=at+V(1.30,.78,2.40):Lerp(V(1.15,.68,2.15),u);fov=56')
p.write_text(s,encoding='utf-8')

