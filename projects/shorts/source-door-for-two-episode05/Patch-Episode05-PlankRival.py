from pathlib import Path
p=Path('Episode05-Director.template.luau');s=p.read_text(encoding='utf-8-sig')
s=s.replace('Rp=pos2(-5.15,3.15);Ld=towards(Lp,V(0,0,2));Rd=towards(Rp,V(-2,0,2));hL=3.03;hR=3.12','Rp=pos2(-4.85,2.95);Ld=towards(Lp,V(0,0,2));Rd=towards(Rp,V(-2,0,2));hL=3.03;hR=2.75')
s=s.replace('Rt=world(V(bx-1.90,1.74,2.14))','Rt2=world(V(bx-1.85,1.74,2.24))')
s=s.replace('if ctx.st=="Roof" and m=="prop"then','if k==13 and m=="ticket" and ctx.u<.46 then at=ctx.ticket;eye=at+V(-2.5,1.05,3.0);fov=56 end\n if ctx.st=="Roof" and m=="prop"then')
p.write_text(s,encoding='utf-8')

