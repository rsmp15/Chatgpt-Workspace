local e=workspace.GravityUmbrella.PromiseProduction;for _,p in e.Bridge:GetChildren()do if p:IsA("BasePart") then if p.Name=="Deck"then p.Size=Vector3.new(6.9,p.Size.Y,p.Size.Z)elseif p.Name=="Post"or p.Name=="Rail"or p.Name=="Lantern"then p.Position+=Vector3.new(p.Position.X<0 and -1.0 or 1.0,0,0)end end end
for _,i in {17,18} do for _,p in e["PaperBird"..i]:GetChildren()do if p:IsA("BasePart")then p.Color=Color3.fromRGB(224,85,91)end end end
return true
