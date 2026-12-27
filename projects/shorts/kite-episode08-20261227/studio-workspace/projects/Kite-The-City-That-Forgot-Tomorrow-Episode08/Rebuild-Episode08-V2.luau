--!strict
-- Rebuild-Episode08-V2.luau
-- 1) Deletes leftover Episode06Props (no blue cart anywhere!)
-- 2) Rebuilds 7 richly dressed, brightly-lit multi-part native environments (zero black frames!)
-- 3) Creates locked articulated birds (SkyBird_Amber, SkyBird_Slate) — consistent identity across every exterior shot!

local ws = game:GetService("Workspace")
local rs = game:GetService("ReplicatedStorage")
local Lighting = game:GetService("Lighting")

-- Remove leftover E06 props
local gu = ws:FindFirstChild("GravityUmbrella")
if gu then
	local e06p = gu:FindFirstChild("Episode06Props")
	if e06p then e06p:Destroy() end
end

-- Rebuild Episode08Sets cleanly
local old = rs:FindFirstChild("Episode08Sets")
if old then old:Destroy() end
local setsRoot = Instance.new("Folder")
setsRoot.Name = "Episode08Sets"
setsRoot.Parent = rs

local function part(parent: Instance, name: string, size: Vector3, cf: CFrame, color: Color3, mat: Enum.Material?, shape: Enum.PartType?): Part
	local p = Instance.new("Part")
	p.Name = name
	p.Size = size
	p.CFrame = cf
	p.Color = color
	p.Material = mat or Enum.Material.SmoothPlastic
	if shape then p.Shape = shape end
	p.Anchored = true
	p.CanCollide = false
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.Parent = parent
	return p
end

local function addText(p: Part, text: string, color: Color3, faces: {Enum.NormalId})
	for _, f in ipairs(faces) do
		local sg = Instance.new("SurfaceGui", p)
		sg.Face = f
		sg.AlwaysOnTop = false
		local lbl = Instance.new("TextLabel", sg)
		lbl.Size = UDim2.fromScale(0.92, 0.86)
		lbl.Position = UDim2.fromScale(0.04, 0.07)
		lbl.BackgroundTransparency = 1
		lbl.Text = text
		lbl.TextScaled = true
		lbl.Font = Enum.Font.GothamBlack
		lbl.TextColor3 = color
	end
end

local function addLamp(parent: Instance, x: number, y: number, z: number, color: Color3, bright: number, range: number)
	part(parent, "LampBase", Vector3.new(0.8, 0.5, 0.8), CFrame.new(x, y + 0.25, z), Color3.fromRGB(48, 52, 60), Enum.Material.Metal)
	part(parent, "LampPost", Vector3.new(0.32, 8.2, 0.32), CFrame.new(x, y + 4.4, z), Color3.fromRGB(42, 46, 54), Enum.Material.Metal)
	part(parent, "LampCap", Vector3.new(1.5, 0.35, 1.5), CFrame.new(x, y + 9.25, z), Color3.fromRGB(38, 42, 50), Enum.Material.Metal)
	local bulb = part(parent, "LampBulb", Vector3.new(1.05, 0.85, 1.05), CFrame.new(x, y + 8.65, z), color, Enum.Material.Neon)
	local pl = Instance.new("PointLight", bulb)
	pl.Color = color
	pl.Brightness = bright
	pl.Range = range
end

local function addHouse(parent: Instance, x: number, y: number, z: number, wallCol: Color3, roofCol: Color3)
	part(parent, "HouseBody", Vector3.new(14, 12, 10), CFrame.new(x, y + 6, z), wallCol, Enum.Material.Brick)
	part(parent, "HouseTrim", Vector3.new(14.5, 0.7, 10.5), CFrame.new(x, y + 12.1, z), Color3.fromRGB(238, 234, 224))
	part(parent, "HouseRoof", Vector3.new(15.2, 2.8, 11.2), CFrame.new(x, y + 13.7, z), roofCol, Enum.Material.Slate)
	part(parent, "Door", Vector3.new(2.6, 5.2, 0.35), CFrame.new(x, y + 2.6, z + 5.05), Color3.fromRGB(118, 72, 42), Enum.Material.Wood)
	for _, wx in ipairs({-3.8, 3.8}) do
		part(parent, "WinFrame", Vector3.new(2.6, 3.0, 0.3), CFrame.new(x + wx, y + 7.2, z + 5.02), Color3.fromRGB(240, 236, 226))
		local w = part(parent, "WinGlass", Vector3.new(2.1, 2.4, 0.36), CFrame.new(x + wx, y + 7.2, z + 5.05), Color3.fromRGB(255, 222, 146), Enum.Material.Neon)
		w.Transparency = 0.15
	end
end

-- Locked articulated bird builder (never swapped!)
local function addArticulatedBird(parent: Instance, name: string, pos: Vector3, bodyCol: Color3, wingCol: Color3)
	local m = Instance.new("Model")
	m.Name = name
	local body = part(m, "Body", Vector3.new(0.6, 0.45, 1.05), CFrame.new(pos), bodyCol, Enum.Material.SmoothPlastic)
	local head = part(m, "Head", Vector3.new(0.45, 0.42, 0.48), CFrame.new(pos + Vector3.new(0, 0.22, -0.58)), bodyCol)
	part(m, "Beak", Vector3.new(0.18, 0.14, 0.32), CFrame.new(pos + Vector3.new(0, 0.2, -0.88)), Color3.fromRGB(255, 188, 52))
	part(m, "Tail", Vector3.new(0.45, 0.08, 0.55), CFrame.new(pos + Vector3.new(0, 0.06, 0.72)), wingCol)
	local lw = part(m, "LeftWing", Vector3.new(1.35, 0.09, 0.58), CFrame.new(pos + Vector3.new(-0.92, 0.12, 0)), wingCol)
	local rw = part(m, "RightWing", Vector3.new(1.35, 0.09, 0.58), CFrame.new(pos + Vector3.new(0.92, 0.12, 0)), wingCol)
	m.PrimaryPart = body
	m.Parent = parent
	head.Name = "Head"
	lw.Name = "LeftWing"
	rw.Name = "RightWing"
end

-- Multi-spoke toothed brass gear builder
local function buildGear(parent: Instance, name: string, center: Vector3, radius: number, teeth: number, color: Color3)
	local m = Instance.new("Model")
	m.Name = name
	local hub = part(m, "Hub", Vector3.new(1.8, radius * 0.45, radius * 0.45), CFrame.new(center), color, Enum.Material.Metal, Enum.PartType.Cylinder)
	local rim = part(m, "Rim", Vector3.new(1.2, radius * 2, radius * 2), CFrame.new(center), Color3.fromRGB(162, 118, 42), Enum.Material.Metal, Enum.PartType.Cylinder)
	rim.Transparency = 0.0
	for i = 1, teeth do
		if i == 1 then continue end -- intentional missing golden tooth slot!
		local a = (i / teeth) * math.pi * 2
		local tx = center.X
		local ty = center.Y + math.cos(a) * (radius + 0.65)
		local tz = center.Z + math.sin(a) * (radius + 0.65)
		part(m, "Tooth" .. i, Vector3.new(1.35, 1.3, 1.05), CFrame.new(tx, ty, tz) * CFrame.Angles(a, 0, 0), color, Enum.Material.Metal)
	end
	-- Highlighted missing slot at top-bottom
	local slot = part(m, "MissingToothSlot", Vector3.new(1.4, 1.35, 1.1), CFrame.new(center.X, center.Y - (radius + 0.65), center.Z), Color3.fromRGB(255, 214, 86), Enum.Material.Neon)
	slot.Transparency = 0.45
	local pl = Instance.new("PointLight", slot)
	pl.Color = Color3.fromRGB(255, 200, 72)
	pl.Brightness = 3.2
	pl.Range = 22
	m.PrimaryPart = hub
	m.Parent = parent
end

-- Flared multi-part bronze bell
local function buildBell(parent: Instance, center: Vector3)
	local m = Instance.new("Model")
	m.Name = "BronzeBell"
	local crown = part(m, "BellCrown", Vector3.new(1.8, 1.4, 1.8), CFrame.new(center + Vector3.new(0, 2.2, 0)), Color3.fromRGB(168, 122, 54), Enum.Material.Metal)
	part(m, "BellWaist", Vector3.new(3.2, 2.4, 3.2), CFrame.new(center + Vector3.new(0, 0.5, 0)), Color3.fromRGB(186, 138, 62), Enum.Material.Metal)
	part(m, "BellFlare", Vector3.new(4.6, 1.2, 4.6), CFrame.new(center + Vector3.new(0, -1.1, 0)), Color3.fromRGB(204, 154, 72), Enum.Material.Metal)
	part(m, "BellLip", Vector3.new(5.2, 0.55, 5.2), CFrame.new(center + Vector3.new(0, -1.9, 0)), Color3.fromRGB(142, 102, 44), Enum.Material.Metal)
	part(m, "Clapper", Vector3.new(0.85, 1.4, 0.85), CFrame.new(center + Vector3.new(0, -2.5, 0)), Color3.fromRGB(82, 62, 34), Enum.Material.Metal)
	m.PrimaryPart = crown
	m.Parent = parent
end

-- Ornate caged brass lantern
local function buildLantern(parent: Instance, pos: Vector3)
	local m = Instance.new("Model")
	m.Name = "OrinLantern"
	local core = part(m, "GlowCore", Vector3.new(0.7, 0.9, 0.7), CFrame.new(pos), Color3.fromRGB(255, 214, 126), Enum.Material.Neon)
	part(m, "TopCap", Vector3.new(1.15, 0.25, 1.15), CFrame.new(pos + Vector3.new(0, 0.58, 0)), Color3.fromRGB(68, 56, 36), Enum.Material.Metal)
	part(m, "BotCap", Vector3.new(1.05, 0.22, 1.05), CFrame.new(pos + Vector3.new(0, -0.56, 0)), Color3.fromRGB(68, 56, 36), Enum.Material.Metal)
	for _, ox in ipairs({-0.42, 0.42}) do
		for _, oz in ipairs({-0.42, 0.42}) do
			part(m, "CageBar", Vector3.new(0.08, 1.15, 0.08), CFrame.new(pos + Vector3.new(ox, 0, oz)), Color3.fromRGB(58, 48, 32), Enum.Material.Metal)
		end
	end
	local pl = Instance.new("PointLight", core)
	pl.Color = Color3.fromRGB(255, 206, 118)
	pl.Brightness = 3.8
	pl.Range = 28
	m.PrimaryPart = core
	m.Parent = parent
end

-- ==========================================================
-- SET 01: BLANK TOWN SQUARE (bright crisp morning)
-- ==========================================================
do
	local s = Instance.new("Folder"); s.Name = "Set01_BlankSquare"; s.Parent = setsRoot
	part(s, "PlazaFloor", Vector3.new(96, 1, 96), CFrame.new(0, -0.5, 0), Color3.fromRGB(198, 192, 180), Enum.Material.Cobblestone)
	addHouse(s, -19, 0, -24, Color3.fromRGB(132, 174, 212), Color3.fromRGB(142, 62, 54))
	addHouse(s, 19, 0, -24, Color3.fromRGB(224, 178, 148), Color3.fromRGB(68, 102, 118))
	-- Framed Chalk Calendar Board
	part(s, "PostL", Vector3.new(0.8, 11, 0.8), CFrame.new(-6.6, 5.5, -13.5), Color3.fromRGB(78, 54, 36), Enum.Material.Wood)
	part(s, "PostR", Vector3.new(0.8, 11, 0.8), CFrame.new(6.6, 5.5, -13.5), Color3.fromRGB(78, 54, 36), Enum.Material.Wood)
	part(s, "TopBeam", Vector3.new(14.8, 1.0, 1.1), CFrame.new(0, 10.6, -13.5), Color3.fromRGB(88, 62, 42), Enum.Material.Wood)
	local board = part(s, "BlankCalendar", Vector3.new(12.6, 7.6, 0.4), CFrame.new(0, 6.2, -13.5), Color3.fromRGB(48, 64, 58), Enum.Material.Slate)
	addText(board, "TOMORROW:\n?", Color3.fromRGB(242, 246, 236), {Enum.NormalId.Front, Enum.NormalId.Back})
	-- TODAY Signpost
	part(s, "SignPost", Vector3.new(0.45, 7.5, 0.45), CFrame.new(-8.5, 3.75, -5.5), Color3.fromRGB(45, 48, 56), Enum.Material.Metal)
	local sign = part(s, "TodaySign", Vector3.new(4.6, 1.6, 0.28), CFrame.new(-8.5, 6.5, -5.5), Color3.fromRGB(245, 240, 224))
	addText(sign, "TODAY", Color3.fromRGB(28, 32, 38), {Enum.NormalId.Front, Enum.NormalId.Back})
	-- Lamps & green hedges
	addLamp(s, -11, 0, -9, Color3.fromRGB(255, 228, 168), 2.2, 22)
	addLamp(s, 11, 0, -9, Color3.fromRGB(255, 228, 168), 2.2, 22)
	part(s, "HedgeL", Vector3.new(7, 1.8, 2.2), CFrame.new(-10, 0.9, -15), Color3.fromRGB(78, 134, 68), Enum.Material.Grass)
	part(s, "HedgeR", Vector3.new(7, 1.8, 2.2), CFrame.new(10, 0.9, -15), Color3.fromRGB(78, 134, 68), Enum.Material.Grass)
	-- Locked birds gliding overhead
	addArticulatedBird(s, "SkyBird_Amber", Vector3.new(-4, 12.5, -10), Color3.fromRGB(242, 164, 52), Color3.fromRGB(255, 208, 96))
	addArticulatedBird(s, "SkyBird_Slate", Vector3.new(5, 13.8, -11), Color3.fromRGB(92, 148, 206), Color3.fromRGB(164, 204, 240))
end

-- ==========================================================
-- SET 02: BAKERY ALLEY (warm golden brick)
-- ==========================================================
do
	local s = Instance.new("Folder"); s.Name = "Set02_BakeryAlley"; s.Parent = setsRoot
	part(s, "AlleyFloor", Vector3.new(60, 1, 60), CFrame.new(0, -0.5, 0), Color3.fromRGB(178, 164, 148), Enum.Material.Cobblestone)
	addHouse(s, 0, 0, -11, Color3.fromRGB(196, 116, 82), Color3.fromRGB(118, 56, 44))
	-- Striped awning
	for i = -3, 3 do
		part(s, "Awning", Vector3.new(1.8, 0.25, 3.6), CFrame.new(i * 1.8, 6.2, -4.6) * CFrame.Angles(0.32, 0, 0), i % 2 == 0 and Color3.fromRGB(224, 68, 64) or Color3.fromRGB(248, 242, 228))
	end
	part(s, "Counter", Vector3.new(12, 3.0, 2.2), CFrame.new(0, 1.5, -4.2), Color3.fromRGB(138, 90, 52), Enum.Material.Wood)
	for i = 1, 3 do
		part(s, "FlourSack" .. i, Vector3.new(1.6, 1.25, 1.3), CFrame.new(-4 + i * 2, 0.62, -1.6), Color3.fromRGB(232, 220, 194), Enum.Material.Fabric)
	end
	addLamp(s, -8, 0, -3, Color3.fromRGB(255, 218, 148), 2.8, 24)
end

-- ==========================================================
-- SET 03: COURIER POST OFFICE (cozy dusk interior)
-- ==========================================================
do
	local s = Instance.new("Folder"); s.Name = "Set03_CourierPost"; s.Parent = setsRoot
	part(s, "Floor", Vector3.new(34, 1, 28), CFrame.new(0, -0.5, 0), Color3.fromRGB(132, 92, 60), Enum.Material.WoodPlanks)
	part(s, "BackWall", Vector3.new(34, 14, 0.8), CFrame.new(0, 7, -10), Color3.fromRGB(88, 114, 132), Enum.Material.Concrete)
	part(s, "Desk", Vector3.new(8.6, 2.8, 3.4), CFrame.new(0, 1.4, -3.2), Color3.fromRGB(108, 72, 44), Enum.Material.Wood)
	local deskLamp = part(s, "DeskLamp", Vector3.new(0.85, 0.65, 0.85), CFrame.new(-3.0, 3.1, -3.4), Color3.fromRGB(255, 222, 132), Enum.Material.Neon)
	local dl = Instance.new("PointLight", deskLamp); dl.Color = Color3.fromRGB(255, 212, 128); dl.Brightness = 3.2; dl.Range = 20
	-- Glowing brass compass & golden gear tooth on desk
	local compass = part(s, "PaperPlaneCompass", Vector3.new(0.95, 0.28, 0.95), CFrame.new(0.75, 2.95, -2.9), Color3.fromRGB(238, 188, 68), Enum.Material.Metal, Enum.PartType.Cylinder)
	compass.CFrame = CFrame.new(0.75, 2.95, -2.9) * CFrame.Angles(0, 0, math.pi / 2)
	local tooth = part(s, "GoldenGearTooth", Vector3.new(1.1, 0.36, 0.68), CFrame.new(-0.75, 2.98, -2.9), Color3.fromRGB(255, 212, 76), Enum.Material.Neon)
	local tl = Instance.new("PointLight", tooth); tl.Color = Color3.fromRGB(255, 200, 68); tl.Brightness = 2.4; tl.Range = 12
	local cork = part(s, "CorkBoard", Vector3.new(9, 4.5, 0.35), CFrame.new(0, 6.2, -9.4), Color3.fromRGB(168, 126, 78), Enum.Material.Wood)
	addText(cork, "ROUTE: CLOCKTOWER", Color3.fromRGB(255, 248, 220), {Enum.NormalId.Front})
end

-- ==========================================================
-- SET 04: CLOCK BRIDGE (BRIGHT moonlit blue-hour — ZERO black frames!)
-- ==========================================================
do
	local s = Instance.new("Folder"); s.Name = "Set04_ClockBridge"; s.Parent = setsRoot
	part(s, "BridgeDeck", Vector3.new(14, 1.4, 72), CFrame.new(0, 10, 0), Color3.fromRGB(148, 152, 162), Enum.Material.Cobblestone)
	part(s, "RailL", Vector3.new(0.65, 3.0, 72), CFrame.new(-6.6, 12.1, 0), Color3.fromRGB(68, 76, 88), Enum.Material.Metal)
	part(s, "RailR", Vector3.new(0.65, 3.0, 72), CFrame.new(6.6, 12.1, 0), Color3.fromRGB(68, 76, 88), Enum.Material.Metal)
	for _, z in ipairs({14, 0, -14, -26}) do
		addLamp(s, -6.5, 10.6, z, Color3.fromRGB(255, 218, 138), 3.6, 26)
		addLamp(s, 6.5, 10.6, z, Color3.fromRGB(255, 218, 138), 3.6, 26)
	end
	part(s, "TowerFacade", Vector3.new(22, 42, 14), CFrame.new(0, 22, -40), Color3.fromRGB(122, 118, 112), Enum.Material.Brick)
	local dial = part(s, "ClockDial", Vector3.new(8.5, 8.5, 0.5), CFrame.new(0, 28, -32.7), Color3.fromRGB(255, 238, 186), Enum.Material.Neon)
	addText(dial, "11:59", Color3.fromRGB(36, 30, 24), {Enum.NormalId.Front})
	part(s, "IronDoorBar", Vector3.new(7.4, 0.75, 0.65), CFrame.new(0, 13.6, -32.5), Color3.fromRGB(62, 66, 76), Enum.Material.Metal)
	addArticulatedBird(s, "SkyBird_Amber", Vector3.new(-3, 21, -22), Color3.fromRGB(242, 164, 52), Color3.fromRGB(255, 208, 96))
	addArticulatedBird(s, "SkyBird_Slate", Vector3.new(4, 23, -24), Color3.fromRGB(92, 148, 206), Color3.fromRGB(164, 204, 240))
end

-- ==========================================================
-- SET 05: BRASS GEAR VAULT (warm bright amber — ZERO black frames!)
-- ==========================================================
do
	local s = Instance.new("Folder"); s.Name = "Set05_GearVault"; s.Parent = setsRoot
	part(s, "VaultFloor", Vector3.new(44, 1, 44), CFrame.new(0, -0.5, 0), Color3.fromRGB(108, 98, 86), Enum.Material.Cobblestone)
	part(s, "BackWall", Vector3.new(44, 28, 1), CFrame.new(0, 14, -14), Color3.fromRGB(92, 78, 66), Enum.Material.Brick)
	buildGear(s, "MainGear", Vector3.new(0, 9.8, -8), 6.2, 12, Color3.fromRGB(224, 174, 68))
	addLamp(s, -9, 0, -4, Color3.fromRGB(255, 214, 126), 4.0, 28)
	addLamp(s, 9, 0, -4, Color3.fromRGB(255, 214, 126), 4.0, 28)
	buildLantern(s, Vector3.new(-5.5, 3.6, 1.5))
end

-- ==========================================================
-- SET 06: MIDNIGHT BELL PLATFORM (open twilight overlooking city)
-- ==========================================================
do
	local s = Instance.new("Folder"); s.Name = "Set06_BellPlatform"; s.Parent = setsRoot
	part(s, "BelfryFloor", Vector3.new(28, 1.2, 28), CFrame.new(0, 40, 0), Color3.fromRGB(122, 118, 110), Enum.Material.Cobblestone)
	-- Heavy timber A-frame yoke supporting flared bronze bell
	part(s, "YokeL", Vector3.new(1.1, 11.5, 1.1), CFrame.new(-4.8, 46, -3), Color3.fromRGB(96, 64, 42), Enum.Material.Wood)
	part(s, "YokeR", Vector3.new(1.1, 11.5, 1.1), CFrame.new(4.8, 46, -3), Color3.fromRGB(96, 64, 42), Enum.Material.Wood)
	part(s, "YokeTop", Vector3.new(11.6, 1.2, 1.4), CFrame.new(0, 51.4, -3), Color3.fromRGB(108, 72, 46), Enum.Material.Wood)
	buildBell(s, Vector3.new(0, 48.2, -3))
	part(s, "BellRope", Vector3.new(0.36, 9.8, 0.36), CFrame.new(0, 44.5, 0.8), Color3.fromRGB(204, 162, 102), Enum.Material.Fabric)
	buildLantern(s, Vector3.new(-3.2, 42.2, 1.4))
	addLamp(s, 8.5, 40.5, 4, Color3.fromRGB(255, 218, 146), 3.4, 24)
	addArticulatedBird(s, "SkyBird_Amber", Vector3.new(-5.5, 49, -10), Color3.fromRGB(242, 164, 52), Color3.fromRGB(255, 208, 96))
	addArticulatedBird(s, "SkyBird_Slate", Vector3.new(6.0, 50.5, -11), Color3.fromRGB(92, 148, 206), Color3.fromRGB(164, 204, 240))
end

-- ==========================================================
-- SET 07: TOMORROW SUNRISE PLAZA (warm golden finale!)
-- ==========================================================
do
	local s = Instance.new("Folder"); s.Name = "Set07_TomorrowPlaza"; s.Parent = setsRoot
	part(s, "PlazaFloor", Vector3.new(96, 1, 96), CFrame.new(0, -0.5, 0), Color3.fromRGB(218, 204, 182), Enum.Material.Cobblestone)
	addHouse(s, -19, 0, -24, Color3.fromRGB(132, 174, 212), Color3.fromRGB(142, 62, 54))
	addHouse(s, 19, 0, -24, Color3.fromRGB(224, 178, 148), Color3.fromRGB(68, 102, 118))
	part(s, "PostL", Vector3.new(0.8, 11, 0.8), CFrame.new(-6.6, 5.5, -13.5), Color3.fromRGB(78, 54, 36), Enum.Material.Wood)
	part(s, "PostR", Vector3.new(0.8, 11, 0.8), CFrame.new(6.6, 5.5, -13.5), Color3.fromRGB(78, 54, 36), Enum.Material.Wood)
	local board = part(s, "TomorrowCalendar", Vector3.new(12.6, 7.6, 0.4), CFrame.new(0, 6.2, -13.5), Color3.fromRGB(46, 68, 58), Enum.Material.Slate)
	addText(board, "TOMORROW:\nTOWN PICNIC!", Color3.fromRGB(255, 224, 92), {Enum.NormalId.Front, Enum.NormalId.Back})
	-- Festive bunting flags across top
	for i = -5, 5 do
		local cols = {Color3.fromRGB(242, 86, 98), Color3.fromRGB(255, 214, 72), Color3.fromRGB(76, 186, 232), Color3.fromRGB(112, 212, 126)}
		part(s, "Flag", Vector3.new(0.9, 1.1, 0.15), CFrame.new(i * 1.4, 11.4, -13.0), cols[(math.abs(i) % 4) + 1])
	end
	-- Woven bread basket with golden loaves
	part(s, "BasketBase", Vector3.new(2.4, 0.9, 1.8), CFrame.new(2.8, 0.45, -3.8), Color3.fromRGB(186, 134, 72), Enum.Material.Wood)
	part(s, "Loaf1", Vector3.new(1.0, 0.55, 0.65), CFrame.new(2.3, 1.05, -3.8), Color3.fromRGB(224, 168, 86))
	part(s, "Loaf2", Vector3.new(1.0, 0.55, 0.65), CFrame.new(3.3, 1.05, -3.8), Color3.fromRGB(218, 158, 76))
	buildLantern(s, Vector3.new(1.2, 0.72, -3.8))
	addArticulatedBird(s, "SkyBird_Amber", Vector3.new(-4, 12.2, -9), Color3.fromRGB(242, 164, 52), Color3.fromRGB(255, 208, 96))
	addArticulatedBird(s, "SkyBird_Slate", Vector3.new(4.5, 13.0, -10), Color3.fromRGB(92, 148, 206), Color3.fromRGB(164, 204, 240))
end

Lighting.ClockTime = 9.2
Lighting.Brightness = 2.4
print("Episode 08 v2: E06 props cleared, 7 rich sets + locked articulated birds built!")
