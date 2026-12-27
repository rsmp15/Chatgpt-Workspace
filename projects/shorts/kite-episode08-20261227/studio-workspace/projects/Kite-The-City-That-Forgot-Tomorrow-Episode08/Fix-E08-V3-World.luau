--!strict
-- Fix-E08-V3-World.luau
-- 1) Removes bright red display-stand pillars/blocks from Low-Poly Oak Trees Asset Pack
-- 2) Grounds LeadDummy (Kite 99366607079990) & Friend cleanly on top of cobblestone Terrain (y = 0.2)
-- 3) Adds clean front-facing camera preview aimed at Kite, Friend, Bakery, Lanterns & REAL Clock Tower!

local ws = game:GetService("Workspace")
local world = ws:WaitForChild("V3RealWorld")

-- Remove any red stand/frame/sign parts imported inside tree pack
local removed = 0
for _, d in ipairs(world:GetDescendants()) do
	if d:IsA("BasePart") and (d.Name:find("OakTree") or (d.Parent and d.Parent.Name:find("OakTree"))) then
		if d.Color.R > 0.72 and d.Color.G < 0.28 and d.Color.B < 0.28 then
			d:Destroy()
			removed += 1
		end
	end
end
-- Also check nested children inside RealOakTree_*
for _, ch in ipairs(world:GetChildren()) do
	if ch.Name:find("RealOakTree") then
		for _, d in ipairs(ch:GetDescendants()) do
			if d:IsA("BasePart") and d.Color.R > 0.72 and d.Color.G < 0.28 and d.Color.B < 0.28 then
				d:Destroy()
				removed += 1
			end
		end
	end
end

-- Exact bounding-box grounding helper (feet sit flush on floorY!)
local function groundRig(rig: Model, x: number, floorY: number, z: number, yaw: number)
	local cf, sz = rig:GetBoundingBox()
	local bottomOffset = rig:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
	rig:PivotTo(CFrame.new(x, floorY + bottomOffset, z) * CFrame.Angles(0, yaw, 0))
end

local gu = ws:FindFirstChild("GravityUmbrella")
if gu then
	local k = gu:FindFirstChild("LeadDummy")
	local f = gu:FindFirstChild("Friend")
	if k and k:IsA("Model") then groundRig(k, -2.6, 0.25, -4.0, math.rad(165)) end
	if f and f:IsA("Model") then groundRig(f, 2.6, 0.25, -4.0, math.rad(-165)) end
end

-- Aim Studio camera squarely at Kite, Friend, Bakery, Lanterns & REAL Clock Tower behind them!
ws.CurrentCamera.FieldOfView = 52
ws.CurrentCamera.CFrame = CFrame.lookAt(Vector3.new(0, 5.2, 11.5), Vector3.new(0, 7.2, -26))
return "Fixed red pillars=" .. removed .. " | cast grounded cleanly!"
