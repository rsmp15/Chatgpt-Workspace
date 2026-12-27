local e=workspace.GravityUmbrella.TransitProof;for _,m in {e.LeftPad,e.RightPad}do local h=m.DestinationHeader;local support=m.Mount:Clone();support.Name="DestinationHeaderMount";support.Size=Vector3.new(.94,1.03,.19);support.Position=Vector3.new(m:GetPivot().Position.X,4.40,1.91);support.Parent=m;h.Position=Vector3.new(m:GetPivot().Position.X,4.54,1.73)end
for _,q in e:GetDescendants()do if q:IsA("BasePart")and q.Name=="SafetyStripe"then q.Material=Enum.Material.SmoothPlastic;q.Transparency=.36 end end
return true
