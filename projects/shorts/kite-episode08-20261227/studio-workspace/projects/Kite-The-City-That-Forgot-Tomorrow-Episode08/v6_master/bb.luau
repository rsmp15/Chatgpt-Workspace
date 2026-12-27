local b = game:GetService("Workspace").V6World.Buildings:FindFirstChild("RealStoneBridge")
local minV, maxV = Vector3.new(1e9,1e9,1e9), Vector3.new(-1e9,-1e9,-1e9)
for _, p in ipairs(b:GetDescendants()) do
  if p:IsA("BasePart") then
    local c, s = p.Position, p.Size
    minV = Vector3.new(math.min(minV.X, c.X-s.X/2), math.min(minV.Y, c.Y-s.Y/2), math.min(minV.Z, c.Z-s.Z/2))
    maxV = Vector3.new(math.max(maxV.X, c.X+s.X/2), math.max(maxV.Y, c.Y+s.Y/2), math.max(maxV.Z, c.Z+s.Z/2))
  end
end
return string.format("WORLD_BB min=(%.1f,%.1f,%.1f) max=(%.1f,%.1f,%.1f)", minV.X,minV.Y,minV.Z, maxV.X,maxV.Y,maxV.Z)
