local s=workspace.GravityUmbrella;local e=s.WeatherProduction
for _,o in s.CinematicMarketAssets:GetChildren() do if o.Name=="CreatorStoreOakForeground" then o:PivotTo(o:GetPivot()+Vector3.new(o:GetPivot().Position.X>0 and 4 or -4,0,-12)) end end
e.ParkGrass:PivotTo(e.ParkGrass:GetPivot()+Vector3.new(0,.21,0))
local c=e.Cloud;for _,p in c:GetChildren()do if p.Name~="Root"and p:IsA("BasePart") then p.Size*=Vector3.new(1.12,.89,1.15);p.Material=Enum.Material.SmoothPlastic end end
return "polished"
