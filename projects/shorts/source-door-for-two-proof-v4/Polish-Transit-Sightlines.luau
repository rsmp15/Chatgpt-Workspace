local e=workspace.GravityUmbrella.TransitProof;for _,g in e:GetDescendants()do if g:IsA("SurfaceGui")then g.SizingMode=Enum.SurfaceGuiSizingMode.FixedSize;local t=g:FindFirstChild("Text");if t then t.TextScaled=false;local n=g.Parent.Name;if n=="RuleSign"then t.TextSize=75 elseif n=="RouteBadge"then t.TextSize=30 elseif n=="Choice2"then t.TextSize=90 elseif n=="DepartureBoard"then t.TextSize=43 else t.TextSize=38 end end elseif g:IsA("BasePart")and(g.Name=="SafetyGlass"or g.Name=="GateSideGlass")then g.Reflectance=0;g.Transparency=.72 end end
local light=game:GetService("Lighting");light.EnvironmentSpecularScale=.30;light.EnvironmentDiffuseScale=.70
e.TerminalArchitecture.GateKey:FindFirstChildOfClass("PointLight").Brightness=1.25
for _,q in e.Train:GetChildren()do if q.Name=="TrainInteriorWarm"then q.Material=Enum.Material.SmoothPlastic;q.Color=Color3.fromRGB(179,188,174)end end
return true
