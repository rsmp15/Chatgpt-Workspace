local W=game.ReplicatedStorage.Episode06Worlds;local b=W.Museum.BrokenTrophy;local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB
for _,q in b:GetDescendants()do if q:IsA("BasePart")and (q.Name=="Cup" or q.Name=="Rim"or q.Name=="CupBottom"or q.Name=="Handle")then q.CFrame=(q.CFrame+V(-.62,-.62,.17))*CFrame.Angles(.24,0,.65)end end
b.Crack.Color=C(31,36,43);b.Crack.Size=V(.105,.63,.055)
W.Museum.FutureLabel.Display.Text.Text="BROKEN TOMORROW"
return b.Name

