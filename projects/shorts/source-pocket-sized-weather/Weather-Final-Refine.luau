local s=workspace.GravityUmbrella;local e=s.WeatherProduction
local p=Instance.new("Part",e);p.Name="MarketDisplayTable";p.Anchored=true;p.CanCollide=false;p.Material=Enum.Material.Wood;p.Color=Color3.fromRGB(143,94,49);p.Size=Vector3.new(5.3,.20,1.5);p.Position=Vector3.new(-.4,1.10,-2.1)
for _,x in {-2.85,2.05}do for _,z in {-2.7,-1.48}do local q=p:Clone();q.Name="TableLeg";q.Size=Vector3.new(.19,1.05,.19);q.Position=Vector3.new(x,.66,z);q.Parent=e end end;return "market display table installed"
