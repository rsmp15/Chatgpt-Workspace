local e=workspace.GravityUmbrella.TransitProof;local g=e.GateArchitecture
for _,n in {"RuleSign","RouteBadge"}do local a=g[n].Display:Clone();a.Name="RearDisplay";a.Face=Enum.NormalId.Back;a.Parent=g[n]end
local r=g.StateStrip:Clone();r.Name="RearStateStrip";r.Position=Vector3.new(0,7.12,2.76);r.Parent=g
for _,q in e:GetDescendants()do if q:IsA("BasePart")and q.Name=="SafetyGlass"then q.Transparency=.91 end end
return true
