--!strict
-- Build-E08-V3-RealAssets.luau
-- Uses REAL sanitized Creator Store assets + real sculpted Workspace.Terrain (ZERO flat studio plain!)

local ws = game:GetService("Workspace")
local ss = game:GetService("ServerStorage")
local rs = game:GetService("ReplicatedStorage")
local Lighting = game:GetService("Lighting")
local lib = ss:WaitForChild("E08Assets")

-- Hide flat Baseplate completely so only natural Terrain shows!
local bp = ws:FindFirstChild("Baseplate")
if bp and bp:IsA("BasePart") then bp.Transparency = 1; bp.CanCollide = false; bp.Position = Vector3.new(0, -40, 0) end

-- Remove any previous V3 world
local oldV3 = ws:FindFirstChild("V3RealWorld")
if oldV3 then oldV3:Destroy() end
local oldActive = ws:FindFirstChild("ActiveEpisode08Set")
if oldActive then oldActive:Destroy() end

local world = Instance.new("Folder")
world.Name = "V3RealWorld"
world.Parent = ws

-- 1) Sculpt natural rolling Roblox Terrain!
local tr = ws.Terrain
tr:Clear()
-- Wide lush green grassy valley base
tr:FillBlock(CFrame.new(0, -4, 0), Vector3.new(260, 8, 260), Enum.Material.Grass)
-- Cobblestone town square plaza
tr:FillBlock(CFrame.new(0, -0.4, 0), Vector3.new(54, 1.2, 54), Enum.Material.Cobblestone)
-- Leafy grass border edging
tr:FillBlock(CFrame.new(-36, -0.8, -10), Vector3.new(18, 1.6, 56), Enum.Material.LeafyGrass)
tr:FillBlock(CFrame.new(36, -0.8, -10), Vector3.new(18, 1.6, 56), Enum.Material.LeafyGrass)
-- Soft rolling hills around the town perimeter
local hills = {
	{Vector3.new(-68, 2, -62), 34},
	{Vector3.new(64, 4, -70), 38},
	{Vector3.new(-82, 1, 18), 30},
	{Vector3.new(78, 2, 22), 32},
	{Vector3.new(0, 6, -98), 44},
}
for _, h in ipairs(hills) do
	tr:FillBall(h[1], h[2], Enum.Material.Grass)
end

-- Helper: clone & ground real Creator Store asset cleanly
local function placeAsset(srcName: string, targetName: string, pos: Vector3, yaw: number, targetHeight: number?): Model?
	local tpl = lib:FindFirstChild(srcName)
	if not tpl then return nil end
	local m = tpl:Clone()
	m.Name = targetName
	m.Parent = world
	if targetHeight then
		local _, sz = m:GetBoundingBox()
		if sz.Y > 0.01 then
			m:ScaleTo(m:GetScale() * (targetHeight / sz.Y))
		end
	end
	local cf, sz = m:GetBoundingBox()
	local bottomOffset = m:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
	m:PivotTo(CFrame.new(pos.X, pos.Y + bottomOffset, pos.Z) * CFrame.Angles(0, yaw, 0))
	return m
end

-- 2) Place REAL Medieval Clock Tower (focal landmark straight behind the plaza!)
placeAsset("Medieval clock tower", "RealClockTower", Vector3.new(0, 0, -48), 0, 74)

-- 3) Place REAL Bakery & REAL Corner Buildings framing the cobblestone square
placeAsset("Bakery", "RealBakery", Vector3.new(-24, 0, -14), math.rad(28), 22)
placeAsset("Corner Building", "RealCornerLeft", Vector3.new(-28, 0, -34), math.rad(15), 26)
placeAsset("Corner Building", "RealCornerRight", Vector3.new(26, 0, -24), math.rad(-24), 26)
placeAsset("Bakery", "RealBakeryEast", Vector3.new(24, 0, -4), math.rad(-68), 20)

-- 4) Place REAL Medieval Lantern Posts with warm glowing PointLights
for _, lp in ipairs({
	Vector3.new(-12, 0, -10),
	Vector3.new(12, 0, -10),
	Vector3.new(-10, 0, -28),
	Vector3.new(10, 0, -28),
}) do
	local lm = placeAsset("Medieval Lantern Post", "RealLantern", lp, 0, 13)
	if lm then
		local glow = Instance.new("Part", lm)
		glow.Name = "LanternGlow"
		glow.Anchored = true; glow.CanCollide = false
		glow.Size = Vector3.new(0.8, 0.8, 0.8)
		glow.Transparency = 1
		glow.Position = lp + Vector3.new(0, 9.5, 0)
		local pl = Instance.new("PointLight", glow)
		pl.Color = Color3.fromRGB(255, 214, 132)
		pl.Brightness = 3.0
		pl.Range = 28
	end
end

-- 5) Scatter REAL Low-Poly Oak Trees from the imported pack along natural hills
local treePack = lib:FindFirstChild("Low-Poly Oak Trees Asset Pack")
if treePack then
	local trees = {}
	for _, ch in ipairs(treePack:GetChildren()) do
		if ch:IsA("Model") or ch:IsA("BasePart") then table.insert(trees, ch) end
	end
	local spots = {
		Vector3.new(-42, 1.5, -24), Vector3.new(-46, 2.5, -4), Vector3.new(-38, 1.0, 14),
		Vector3.new(42, 1.5, -18), Vector3.new(44, 2.0, 8), Vector3.new(36, 1.0, -42),
		Vector3.new(-22, 1.0, -56), Vector3.new(22, 1.0, -56),
	}
	if #trees > 0 then
		for i, sp in ipairs(spots) do
			local tClone = trees[((i - 1) % #trees) + 1]:Clone()
			tClone.Name = "RealOakTree_" .. i
			tClone.Parent = world
			if tClone:IsA("Model") then
				local cf, sz = tClone:GetBoundingBox()
				local bo = tClone:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
				tClone:PivotTo(CFrame.new(sp.X, sp.Y + bo, sp.Z) * CFrame.Angles(0, i * 0.9, 0))
			end
		end
	end
end

-- 6) Place ONE locked real Sparrow (scaled cleanly, never swapped!)
placeAsset("Sparrow", "RealSparrow", Vector3.new(5.5, 13.5, -18), math.rad(-35), 2.8)

-- 7) Golden-hour atmosphere + natural clouds
Lighting.ClockTime = 16.4
Lighting.Brightness = 2.6
Lighting.Ambient = Color3.fromRGB(132, 136, 148)
Lighting.OutdoorAmbient = Color3.fromRGB(148, 152, 166)
local atm = Lighting:FindFirstChildOfClass("Atmosphere") or Instance.new("Atmosphere", Lighting)
atm.Density = 0.24; atm.Offset = 0.15; atm.Color = Color3.fromRGB(224, 206, 182)

-- Stage LeadDummy (Kite 99366607079990) & Friend facing the camera in front of the real Clock Tower!
local gu = ws:FindFirstChild("GravityUmbrella")
if gu then
	local k = gu:FindFirstChild("LeadDummy")
	local f = gu:FindFirstChild("Friend")
	if k and k:IsA("Model") then k:PivotTo(CFrame.new(-2.4, 3.0, -4.0) * CFrame.Angles(0, math.rad(14), 0)) end
	if f and f:IsA("Model") then f:PivotTo(CFrame.new(2.4, 3.0, -4.0) * CFrame.Angles(0, math.rad(-16), 0)) end
end

-- Aim Studio camera at the hero shot for live screen_capture preview
ws.CurrentCamera.FieldOfView = 52
ws.CurrentCamera.CFrame = CFrame.lookAt(Vector3.new(0, 5.8, 12.5), Vector3.new(0, 9.5, -24))
return "V3 REAL WORLD BUILT"
