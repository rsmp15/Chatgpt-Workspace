from pathlib import Path
p=Path('Episode06-Action.luau');s=p.read_text(encoding='utf-8-sig')
s=s.replace('if cp then moveCart(off,cp,cartAngle,attached,roll,lit)else Cart:PivotTo(hidden)end','for _,part in Cart.TwoSeats:GetDescendants()do if part:IsA("BasePart") then part.Transparency=i==20 and 0 or 1 end end\n if cp then moveCart(off,cp,cartAngle,attached,roll,lit)else Cart:PivotTo(hidden)end')
s=s.replace('elseif m=="sign"then','elseif m=="cart" and ctx.cp then at=ctx.cp+V(0,1.45,0);eye=at+V(3.2,3.5,-3.9):Lerp(V(2.7,2.9,-3.2),u);fov=55\n elseif m=="sign"then')
p.write_text(s,encoding='utf-8')
p=Path('Build-Episode06-Timeline.py');s=p.read_text();s=s.replace("('widefront', 'two drivers')","('cart', 'two drivers')");p.write_text(s)

