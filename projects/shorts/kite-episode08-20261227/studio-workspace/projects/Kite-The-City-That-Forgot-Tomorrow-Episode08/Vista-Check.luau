--!strict
local ws = game:GetService("Workspace")
local world = ws:WaitForChild("V3RealWorld")

-- Find exact cobblestone Terrain height via raycast
local params = RaycastParams.new()
params.FilterType = Enum.RaycastFilterType.Include
params.FilterDescendantsInstances = {ws.Terrain}
local hit = ws:Raycast(Vector3.new(0, 20, -4), Vector3.new(0, -40, 0), params)
local groundY = hit and hit.Position.Y or 0.5

-- Remove giant red pillars in RealBakery / RealCornerRight if any
local redKilled = 0
for _, d in ipairs(world:GetDescendants()) do
	if d:IsA("BasePart") and d.Color.R > 0.78 and d.Color.G < 0.25 and d.Color.B < 0.25 and d.Size.Y > 8 then
		d:Destroy()
		redKilled += 1
	end
end

-- Exact raycast grounding for Kite & Friend
local function standOnGround(rig: Model, x: number, z: number, yaw: number)
	local h = ws:Raycast(Vector3.new(x, 25, z), Vector3.new(0, -50, 0), params)
	local gy = h and h.Position.Y or groundY
	local cf, sz = rig:GetBoundingBox()
	local bottomOffset = rig:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
	rig:PivotTo(CFrame.new(x, gy + bottomOffset, z) * CFrame.Angles(0, yaw, 0))
	return gy
end

local gu = ws:FindFirstChild("GravityUmbrella")
local gyK, gyF = 0, 0
if gu then
	local k = gu:FindFirstChild("LeadDummy")
	local f = gu:FindFirstChild("Friend")
	if k and k:IsA("Model") then gyK = standOnGround(k, -2.5, -4.0, math.rad(168)) end
	if f and f:IsA("Model") then gyF = standOnGround(f, 2.5, -4.0, math.rad(-168)) end
end

-- Dramatic wide vista framing Kite, Friend, Terrain, Bakery, Oak Trees, Lanterns & REAL Clock Tower!
ws.CurrentCamera.FieldOfView = 58
ws.CurrentCamera.CFrame = CFrame.lookAt(Vector3.new(0, groundY + 6.5, 18.0), Vector3.new(0, groundY + 12.0, -40.0))
return string.format("groundY=%.2f gyK=%.2f gyF=%.2f redKilled=%d", groundY, gyK, gyF, redKilled)
