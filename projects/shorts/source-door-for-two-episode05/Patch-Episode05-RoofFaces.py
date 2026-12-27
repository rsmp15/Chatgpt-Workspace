from pathlib import Path
p=Path('Episode05-Director.template.luau');s=p.read_text(encoding='utf-8-sig')
s=s.replace('if ctx.st=="Roof"and m=="rival"then at=RH.Position+V(0,.05,0);eye=at+V(2.95,.35,.52);fov=60 end','if ctx.st=="Roof"and m=="rival"then at=RH.Position+V(0,.05,0);local dir=RH.CFrame.LookVector;local side=dir.X>=0 and 1 or -1;eye=at+V(side*2.85,.26,math.min(.95,math.max(-.70,dir.Z*1.20)));fov=59 end')
s=s.replace('if ctx.st=="Roof"and m=="lead"then at=H.Position+V(0,.05,0);eye=at+V(-2.95,.35,.52);fov=60 end','if ctx.st=="Roof"and m=="lead"then at=H.Position+V(0,.05,0);local dir=H.CFrame.LookVector;local side=dir.X>=0 and 1 or -1;eye=at+V(side*2.85,.26,math.min(.95,math.max(-.70,dir.Z*1.20)));fov=59 end')
p.write_text(s,encoding='utf-8')

