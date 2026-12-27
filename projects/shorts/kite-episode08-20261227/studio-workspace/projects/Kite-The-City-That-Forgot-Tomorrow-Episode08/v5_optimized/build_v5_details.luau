--!strict
-- v5_optimized/build_v5_details.luau
-- Adds minute storytelling props onto V4FullWorld:
--   * Real owned MarketStall (86311252190175)
--   * Hinged CalendarFlipPage on BlankCalendarBoard (physically flips on "wakes up completely blank!")
--   * 6 FlyingPage sheets whipping across StoneBridge ("blank calendar pages whipped past our boots")
--   * 3rd interlocking BrassGear + extra crates, barrels & wooden bench in the square
local Workspace = game:GetService("Workspace")
local ServerStorage = game:GetService("ServerStorage")
local HttpService = game:GetService("HttpService")

local world = Workspace:WaitForChild("V4FullWorld")
local props = world:WaitForChild("Props")
local dyn = world:WaitForChild("Dynamic")
local assets = ServerStorage:WaitForChild("E08Assets")

local oldV5 = world:FindFirstChild("V5Details")
if oldV5 then oldV5:Destroy() end
local v5f = Instance.new("Folder"); v5f.Name = "V5Details"; v5f.Parent = world

local rayParams = RaycastParams.new()
rayParams.FilterType = Enum.RaycastFilterType.Include
rayParams.FilterDescendantsInstances = { Workspace.Terrain }
local function groundY(x: number, z: number): number
	local r = Workspace:Raycast(Vector3.new(x, 80, z), Vector3.new(0, -140, 0), rayParams)
	return r and r.Position.Y or 2.20
end

local function placeExtra(assetName: string, newName: string, parent: Instance, x: number, z: number, yawDeg: number, targetH: number?, yOverride: number?): Model?
	local src = assets:FindFirstChild(assetName)
	if not src then return nil end
	local clone = src:Clone()
	clone.Name = newName
	for _, d in ipairs(clone:GetDescendants()) do
		if d:IsA("LuaSourceContainer") or d:IsA("Sound") or d:IsA("ClickDetector") or d:IsA("ProximityPrompt") then
			d:Destroy()
		elseif d:IsA("BasePart") then
			d.Anchored = true
		end
	end
	clone.Parent = parent
	if targetH then
		local _, sz = clone:GetBoundingBox()
		if sz.Y > 0.01 then clone:ScaleTo(clone:GetScale() * (targetH / sz.Y)) end
	end
	local cf, sz = clone:GetBoundingBox()
	local bottomOff = clone:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
	local gy = yOverride or groundY(x, z)
	clone:PivotTo(CFrame.new(x, gy + bottomOff - 0.06, z) * CFrame.Angles(0, math.rad(yawDeg), 0))
	return clone :: Model
end

-- 1. Real Market Stall in the Town Square (adds lived-in depth on wide shots!)
local stall = placeExtra("MarketStall", "TownMarketStall", v5f, 11.2, -14.2, -28, 9.5)
-- Extra wooden crates & barrels near Bakery & Market Stall
local function makeCrate(nm: string, x: number, z: number, sz: number, yaw: number)
	local c = Instance.new("Part"); c.Name = nm; c.Anchored = true
	c.Material = Enum.Material.WoodPlanks; c.Color = Color3.fromRGB(132, 92, 54)
	c.Size = Vector3.new(sz, sz, sz)
	c.CFrame = CFrame.new(x, groundY(x, z) + sz * 0.5, z) * CFrame.Angles(0, math.rad(yaw), 0)
	c.Parent = v5f
end
makeCrate("BakeryCrate_1", -11.5, -11.2, 1.9, 14)
makeCrate("BakeryCrate_2", -10.8, -12.6, 1.5, -22)
makeCrate("SquareCrate_1", 8.8, -11.4, 1.8, 8)
makeCrate("SquareCrate_2", 9.6, -12.8, 1.4, 34)

-- Wooden plaza bench (gives town foreground depth!)
local bench = Instance.new("Model"); bench.Name = "PlazaBench"
local gyB = groundY(-7.6, -4.6)
local seat = Instance.new("Part"); seat.Anchored = true; seat.Material = Enum.Material.WoodPlanks
seat.Color = Color3.fromRGB(118, 78, 44); seat.Size = Vector3.new(4.8, 0.35, 1.5)
seat.CFrame = CFrame.new(-7.6, gyB + 1.35, -4.6) * CFrame.Angles(0, math.rad(28), 0); seat.Parent = bench
local legL = Instance.new("Part"); legL.Anchored = true; legL.Material = Enum.Material.Metal
legL.Color = Color3.fromRGB(48, 50, 56); legL.Size = Vector3.new(0.28, 1.35, 1.25)
legL.CFrame = seat.CFrame * CFrame.new(-1.9, -0.75, 0); legL.Parent = bench
local legR = legL:Clone(); legR.CFrame = seat.CFrame * CFrame.new(1.9, -0.75, 0); legR.Parent = bench
bench.Parent = v5f

-- 2. Hinged BLANK Calendar Flip Page (turns on "wakes up completely blank!")
local flip = Instance.new("Part"); flip.Name = "CalendarFlipPage"; flip.Anchored = true
flip.Material = Enum.Material.SmoothPlastic; flip.Color = Color3.fromRGB(252, 250, 244)
flip.Size = Vector3.new(10.6, 5.2, 0.14)
flip.CFrame = CFrame.new(0, groundY(0, -14.5) + 6.8, -14.12)
flip.Parent = v5f

-- 3. 6 Flying Blank Calendar Pages whipping across StoneBridge!
for i = 1, 6 do
	local pg = Instance.new("Part"); pg.Name = "FlyingPage_" .. tostring(i)
	pg.Anchored = true; pg.Material = Enum.Material.SmoothPlastic
	pg.Color = Color3.fromRGB(250, 248, 240); pg.Size = Vector3.new(1.15, 1.45, 0.06)
	pg.CFrame = CFrame.new(0, -120, 0)
	pg.Parent = v5f
end

-- 4. 3rd Giant Interlocking BrassGear in Clock Vault
local g3 = placeExtra("BrassGear", "ThirdBrassGear", v5f, 0.6, -47.1, 0, 7.2, groundY(0, -45) + 12.2)
if g3 then
	for _, d in ipairs(g3:GetDescendants()) do
		if d:IsA("BasePart") then
			d.Material = Enum.Material.Metal; d.Color = Color3.fromRGB(232, 184, 72)
		end
	end
end

-- 5. Subtle warm window glow PointLights near Bakery & Market Stall
for _, pos in ipairs({ Vector3.new(-15, groundY(-15,-11)+5, -11), Vector3.new(11, groundY(11,-14)+6, -14) }) do
	local anchor = Instance.new("Part"); anchor.Anchored = true; anchor.Transparency = 1
	anchor.CanCollide = false; anchor.Size = Vector3.new(0.2, 0.2, 0.2); anchor.Position = pos
	local pl = Instance.new("PointLight"); pl.Color = Color3.fromRGB(255, 206, 128); pl.Brightness = 1.2; pl.Range = 18; pl.Shadows = false
	pl.Parent = anchor; anchor.Parent = v5f
end

return HttpService:JSONEncode({
	status = "OK_V5_DETAILS",
	hasStall = stall ~= nil,
	hasFlipPage = v5f:FindFirstChild("CalendarFlipPage") ~= nil,
	hasThirdGear = g3 ~= nil,
	totalNewItems = #v5f:GetChildren(),
})
