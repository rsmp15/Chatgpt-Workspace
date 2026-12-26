local s=workspace.GravityUmbrella;local e=s.TimeProduction;local h=e.Helper
local palette=Color3.fromRGB(115,86,151)
for _,d in h:GetChildren()do if d:IsA("Shirt")or d:IsA("Pants")or d:IsA("ShirtGraphic")then d:Destroy()end end
for _,d in h:GetDescendants()do if d:IsA("MeshPart")and(d.Name:find("Torso")or d.Name:find("UpperArm")or d.Name:find("LowerArm"))then d.TextureID="";d.Color=palette elseif d:IsA("BodyColors") then d.TorsoColor3=palette;d.LeftArmColor3=palette;d.RightArmColor3=palette;d.LeftLegColor3=Color3.fromRGB(65,61,98);d.RightLegColor3=Color3.fromRGB(65,61,98)end end
local head=h:FindFirstChild("Head");if head then local accessory=Instance.new("Part",h);accessory.Name="HairRibbon";accessory.Anchored=true;accessory.Size=Vector3.new(.25,.28,.30);accessory.Shape=Enum.PartType.Ball;accessory.Color=Color3.fromRGB(244,132,158);accessory.CFrame=head.CFrame*CFrame.new(-.58,.28,-.02);accessory.CanCollide=false end
return true
