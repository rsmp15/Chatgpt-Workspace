local e=workspace.GravityUmbrella.TransitProof
for _,q in e:GetDescendants()do if q:IsA("BasePart")and q.Name=="SafetyGlass"then q.Transparency=.82 end end
game:GetService("Lighting").EnvironmentSpecularScale=.15
e.TerminalArchitecture.GateRim:FindFirstChildOfClass("PointLight").Brightness=.85
return true

