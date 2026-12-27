--!strict
-- Build-Episode08-Worlds.luau
-- Run inside the NEW Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl (Edit datamodel) ONLY after E07 completes.
-- Creates 7 distinct native environments parked in ReplicatedStorage.Episode08Sets.
-- Leaves existing approved lead (Battlegrounds Dummy 99366607079990) untouched.

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Lighting = game:GetService("Lighting")

local old = ReplicatedStorage:FindFirstChild("Episode08Sets")
if old then old:Destroy() end
local setsRoot = Instance.new("Folder")
setsRoot.Name = "Episode08Sets"
setsRoot.Parent = ReplicatedStorage

local function part(parent: Instance, name: string, size: Vector3, cf: CFrame, color: Color3, mat: Enum.Material?): Part
	local p = Instance.new("Part")
	p.Name = name
	p.Size = size
	p.CFrame = cf
	p.Color = color
	p.Material = mat or Enum.Material.SmoothPlastic
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.Parent = parent
	return p
end

local function makeSet(name: string): Folder
	local f = Instance.new("Folder")
	f.Name = name
	f.Parent = setsRoot
	return f
end

-- Set 01: Blank Town Square
do
	local s = makeSet("Set01_BlankSquare")
	part(s, "PlazaFloor", Vector3.new(80, 1, 80), CFrame.new(0, -0.5, 0), Color3.fromRGB(190, 185, 174), Enum.Material.Cobblestone)
	local boardFrame = part(s, "CalendarFrame", Vector3.new(14, 9, 0.8), CFrame.new(0, 5.5, -14), Color3.fromRGB(68, 50, 38), Enum.Material.Wood)
	local board = part(s, "BlankCalendar", Vector3.new(12.6, 7.6, 0.25), CFrame.new(0, 5.5, -13.5), Color3.fromRGB(36, 46, 42), Enum.Material.Slate)
	part(s, "SignPost", Vector3.new(0.45, 7, 0.45), CFrame.new(-9, 3.5, -6), Color3.fromRGB(45, 48, 54), Enum.Material.Metal)
	local sign = part(s, "TodaySign", Vector3.new(4.2, 1.4, 0.25), CFrame.new(-9, 6.2, -5.8), Color3.fromRGB(242, 238, 224))
	local sg = Instance.new("SurfaceGui", sign)
	sg.Face = Enum.NormalId.Front
	local lbl = Instance.new("TextLabel", sg)
	lbl.Size = UDim2.fromScale(1, 1)
	lbl.BackgroundTransparency = 1
	lbl.Text = "TODAY"
	lbl.TextScaled = true
	lbl.Font = Enum.Font.GothamBlack
	lbl.TextColor3 = Color3.fromRGB(28, 32, 38)
	boardFrame.Name = "CalendarFrame"
	board.Name = "BlankCalendar"
end

-- Set 02: Bakery Alley
do
	local s = makeSet("Set02_BakeryAlley")
	part(s, "AlleyFloor", Vector3.new(50, 1, 50), CFrame.new(0, -0.5, 0), Color3.fromRGB(165, 152, 138), Enum.Material.Brick)
	part(s, "BakeryWall", Vector3.new(24, 14, 1), CFrame.new(0, 7, -8), Color3.fromRGB(182, 108, 76), Enum.Material.Brick)
	part(s, "Counter", Vector3.new(12, 3.2, 2.4), CFrame.new(0, 1.6, -5.2), Color3.fromRGB(132, 88, 54), Enum.Material.Wood)
	for i = 1, 3 do
		part(s, "FlourSack" .. i, Vector3.new(1.5, 1.1, 1.2), CFrame.new(-4 + i * 2, 0.55, -2.5), Color3.fromRGB(224, 212, 188), Enum.Material.Fabric)
	end
end

-- Set 03: Courier Post Office
do
	local s = makeSet("Set03_CourierPost")
	part(s, "OfficeFloor", Vector3.new(28, 1, 24), CFrame.new(0, -0.5, 0), Color3.fromRGB(122, 88, 58), Enum.Material.WoodPlanks)
	part(s, "BackWall", Vector3.new(28, 12, 0.8), CFrame.new(0, 6, -10), Color3.fromRGB(82, 104, 118))
	part(s, "Desk", Vector3.new(8, 2.8, 3.2), CFrame.new(0, 1.4, -3), Color3.fromRGB(98, 66, 42), Enum.Material.Wood)
	local compass = part(s, "PaperPlaneCompass", Vector3.new(0.85, 0.28, 0.85), CFrame.new(0.6, 2.95, -2.8), Color3.fromRGB(228, 178, 66), Enum.Material.Metal)
	compass.Shape = Enum.PartType.Cylinder
	local tooth = part(s, "GoldenGearTooth", Vector3.new(0.95, 0.35, 0.55), CFrame.new(-0.8, 2.98, -2.8), Color3.fromRGB(255, 206, 72), Enum.Material.Neon)
	tooth.Name = "GoldenGearTooth"
end

-- Set 04: Clock Bridge (Night Wind)
do
	local s = makeSet("Set04_ClockBridge")
	part(s, "BridgeDeck", Vector3.new(12, 1.2, 68), CFrame.new(0, 10, 0), Color3.fromRGB(132, 134, 140), Enum.Material.Cobblestone)
	part(s, "RailL", Vector3.new(0.6, 3.2, 68), CFrame.new(-5.7, 12.2, 0), Color3.fromRGB(48, 52, 60), Enum.Material.Metal)
	part(s, "RailR", Vector3.new(0.6, 3.2, 68), CFrame.new(5.7, 12.2, 0), Color3.fromRGB(48, 52, 60), Enum.Material.Metal)
	part(s, "TowerBase", Vector3.new(20, 38, 14), CFrame.new(0, 20, -38), Color3.fromRGB(98, 92, 86), Enum.Material.Slate)
	part(s, "IronDoorBar", Vector3.new(6.8, 0.65, 0.55), CFrame.new(0, 13.5, -30.5), Color3.fromRGB(42, 44, 52), Enum.Material.Metal)
end

-- Set 05: Brass Gear Vault
do
	local s = makeSet("Set05_GearVault")
	part(s, "VaultFloor", Vector3.new(36, 1, 36), CFrame.new(0, -0.5, 0), Color3.fromRGB(58, 54, 50), Enum.Material.Slate)
	part(s, "VaultWall", Vector3.new(36, 26, 1), CFrame.new(0, 13, -12), Color3.fromRGB(46, 40, 36), Enum.Material.Brick)
	local wheel = part(s, "MainGear", Vector3.new(1.4, 14, 14), CFrame.new(0, 9.5, -8), Color3.fromRGB(198, 148, 58), Enum.Material.Metal)
	wheel.Shape = Enum.PartType.Cylinder
	local slot = part(s, "MissingToothSlot", Vector3.new(1.5, 1.4, 1.2), CFrame.new(0, 2.8, -8), Color3.fromRGB(255, 198, 72), Enum.Material.Neon)
	slot.Transparency = 0.55
end

-- Set 06: Midnight Bell Platform
do
	local s = makeSet("Set06_BellPlatform")
	part(s, "BelfryFloor", Vector3.new(24, 1, 24), CFrame.new(0, 40, 0), Color3.fromRGB(92, 88, 82), Enum.Material.Concrete)
	local bell = part(s, "BronzeBell", Vector3.new(5.5, 5.2, 5.5), CFrame.new(0, 47.5, -3), Color3.fromRGB(172, 126, 58), Enum.Material.Metal)
	bell.Shape = Enum.PartType.Cylinder
	part(s, "BellRope", Vector3.new(0.32, 9.5, 0.32), CFrame.new(0, 44.5, 0.5), Color3.fromRGB(192, 152, 96), Enum.Material.Fabric)
	local lantern = part(s, "OrinLantern", Vector3.new(0.9, 1.2, 0.9), CFrame.new(-3, 42.2, 1.5), Color3.fromRGB(255, 206, 118), Enum.Material.Neon)
	local pl = Instance.new("PointLight", lantern)
	pl.Color = Color3.fromRGB(255, 198, 108)
	pl.Brightness = 3.2
	pl.Range = 28
end

-- Set 07: Tomorrow Sunrise Plaza
do
	local s = makeSet("Set07_TomorrowPlaza")
	part(s, "PlazaFloor", Vector3.new(80, 1, 80), CFrame.new(0, -0.5, 0), Color3.fromRGB(210, 198, 178), Enum.Material.Cobblestone)
	local board = part(s, "TomorrowCalendar", Vector3.new(12.6, 7.6, 0.3), CFrame.new(0, 5.5, -13.5), Color3.fromRGB(40, 54, 48), Enum.Material.Slate)
	local sg = Instance.new("SurfaceGui", board)
	sg.Face = Enum.NormalId.Front
	local lbl = Instance.new("TextLabel", sg)
	lbl.Size = UDim2.fromScale(1, 1)
	lbl.BackgroundTransparency = 1
	lbl.Text = "TOMORROW\nPICNIC!"
	lbl.TextScaled = true
	lbl.Font = Enum.Font.GothamBlack
	lbl.TextColor3 = Color3.fromRGB(255, 224, 92)
	part(s, "BreadBasket", Vector3.new(2.2, 1.0, 1.6), CFrame.new(2.5, 0.5, -4), Color3.fromRGB(186, 134, 72), Enum.Material.Wood)
end

Lighting.ClockTime = 16.5
print("Episode 08: 7 distinct sets built in ReplicatedStorage.Episode08Sets.")
