from pathlib import Path
p=Path("Episode05-Director.template.luau");s=p.read_text(encoding='utf-8-sig')
s=s.replace('leg.p.Size=V(.23*sc,vector.Magnitude+.15*sc,.24*sc);leg.p.CFrame=cf*CFrame.fromMatrix((hip+foot)*.5,up:Cross(back).Unit,up,back)','leg.p.Shape=Enum.PartType.Cylinder;leg.p.Size=V(vector.Magnitude+.22*sc,.23*sc,.24*sc);leg.p.CFrame=cf*CFrame.fromMatrix((hip+foot)*.5,up,back:Cross(up).Unit,back)')
s=s.replace('cat(V(1.6,2.6,2.15),V(0,2.65,4.00),.14,.65)','cat(V(1.6,2.6,2.15),V(0,2.65,3.55),.14,.65)')
s=s.replace('carried=u>.65;ticketMode="hand"','carried=u>.65;if carried then catDir=V(0,0,-1)end;ticketMode="hand"')
s=s.replace('catp=V(0,2.65,4.00);carried=true;Conductor','catp=V(0,2.65,3.55);catDir=V(0,0,-1);carried=true;Conductor')
s=s.replace('catp=V(Rp.X,2.69,Rp.Z+.57)','catp=V(Rp.X,2.69,Rp.Z+.80)')
s=s.replace('catp=V(Rp.X,2.68,Rp.Z+.54)','catp=V(Rp.X,2.68,Rp.Z+.76)')
s=s.replace('if ctx.st=="Roof"and(m=="cat"or m=="catwide")then','if ctx.st=="Roof"and m=="rival"then at=RH.Position+V(0,.05,0);eye=at+V(2.95,.35,.52);fov=60 end\n if ctx.st=="Roof"and m=="lead"then at=H.Position+V(0,.05,0);eye=at+V(-2.95,.35,.52);fov=60 end\n if ctx.st=="Roof"and(m=="cat"or m=="catwide")then')
p.write_text(s,encoding='utf-8')

