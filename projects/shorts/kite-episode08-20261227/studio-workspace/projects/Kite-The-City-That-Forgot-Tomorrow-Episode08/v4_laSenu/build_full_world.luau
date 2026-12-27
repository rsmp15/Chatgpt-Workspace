--!strict
-- v4_laSenu/build_full_world.luau
-- Builds ALL narration-matched zones cleanly in Workspace.V4FullWorld using real Creator Store assets:
--   Zone 1 (z=-5..-18):  Town Square + Blank/Picnic Calendar + TODAY Sign + 11:59/12:00 Clock + Bakery + FlourSacks + BreadBasket
--   Zone 2 (x=+26, z=-8): Courier Office Set + CourierDesk + BrassCompass + GoldenGearTooth
--   Zone 3 (x=0, z=-34):  Real Arched StoneBridge (61 parts!)
--   Zone 4 (x=0, z=-52):  Real Medieval ClockTower + Doorway Iron Bar + Giant Rotating BrassGears + Real BronzeBell & Rope
--   Cast: LeadDummy (Kite 99366607079990, baked smile), Friend (Mina R15), CaretakerOrin (distinct dark-coat elder)
--   Bird: ONE locked RealSparrow (NO swapping/mixing!)

local Lighting = game:GetService("Lighting")
local Workspace = game:GetService("Workspace")
local ServerStorage = game:GetService("ServerStorage")
local HttpService = game:GetService("HttpService")

settings().Rendering.EditQualityLevel = Enum.QualityLevel.Level21

-- Clean Lighting (pipeline.md §5)
local OURS = { E08V4CC = true, E08V4Bloom = true }
for _, root in ipairs({ Lighting, Workspace.CurrentCamera }) do
	for _, e in ipairs(root:GetDescendants()) do
		if e:IsA("PostEffect") and (not OURS[e.Name] or e:IsA("DepthOfFieldEffect") or e:IsA("BlurEffect")) then
			e.Enabled = false
		end
	end
end

-- Archive previous Place 1 cleanly
local arch = ServerStorage:FindFirstChild("E08Archived") or Instance.new("Folder")
arch.Name = "E08Archived"; arch.Parent = ServerStorage
for _, nm in ipairs({ "V4Place1", "V3RealWorld" }) do
	local old = Workspace:FindFirstChild(nm)
	if old then old.Name = nm .. "_Arch"; old.Parent = arch end
end
local existing = Workspace:FindFirstChild("V4FullWorld")
if existing then existing:Destroy() end

local world = Instance.new("Folder"); world.Name = "V4FullWorld"; world.Parent = Workspace
local buildings = Instance.new("Folder"); buildings.Name = "Buildings"; buildings.Parent = world
local props = Instance.new("Folder"); props.Name = "Props"; props.Parent = world
local dyn = Instance.new("Folder"); dyn.Name = "Dynamic"; dyn.Parent = world

local rayParams = RaycastParams.new()
rayParams.FilterType = Enum.RaycastFilterType.Include
rayParams.FilterDescendantsInstances = { Workspace.Terrain }
local function groundY(x: number, z: number): number
	local r = Workspace:Raycast(Vector3.new(x, 80, z), Vector3.new(0, -140, 0), rayParams)
	return r and r.Position.Y or 2.20
end

local function sanitize(m: Instance)
	for _, d in ipairs(m:GetDescendants()) do
		if d:IsA("LuaSourceContainer") or d:IsA("ClickDetector") or d:IsA("ProximityPrompt")
			or d:IsA("Sound") or d:IsA("RemoteEvent") or d:IsA("RemoteFunction")
			or d:IsA("BindableEvent") or d:IsA("BindableFunction") or d:IsA("Tool") then
			d:Destroy()
		elseif d:IsA("BasePart") then
			d.Anchored = true
			d.CastShadow = true
		end
	end
end

local function stripRedPackJunk(m: Instance)
	local toDel = {}
	for _, d in ipairs(m:GetDescendants()) do
		if d:IsA("BasePart") and d.Color.R > 0.72 and d.Color.G < 0.28 and d.Color.B < 0.28 then
			table.insert(toDel, d)
		elseif d:IsA("TextLabel") or d:IsA("BillboardGui") then
			table.insert(toDel, d)
		end
	end
	for _, d in ipairs(toDel) do if d.Parent then d:Destroy() end end
end

local assets = ServerStorage:WaitForChild("E08Assets")
local function placeAsset(assetName: string, newName: string, parent: Instance, x: number, z: number, yawDeg: number, targetH: number?, yOverride: number?): Model?
	local src = assets:FindFirstChild(assetName)
	if not src then return nil end
	local clone = src:Clone()
	clone.Name = newName
	sanitize(clone)
	if assetName:lower():find("oak") then stripRedPackJunk(clone) end
	clone.Parent = parent
	if targetH then
		local _, sz = clone:GetBoundingBox()
		if sz.Y > 0.01 then clone:ScaleTo(clone:GetScale() * (targetH / sz.Y)) end
	end
	local cf, sz = clone:GetBoundingBox()
	local bottomOff = clone:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
	local gy = yOverride or groundY(x, z)
	clone:PivotTo(CFrame.new(x, gy + bottomOff - 0.08, z) * CFrame.Angles(0, math.rad(yawDeg), 0))
	return clone :: Model
end

local function makeSign(name: string, x: number, z: number, yawDeg: number, w: number, h: number, yOff: number, bg: Color3, text: string, textColor: Color3, subText: string?, hdrColor: Color3?)
	local m = Instance.new("Model"); m.Name = name
	local gy = groundY(x, z)
	local base = CFrame.new(x, gy, z) * CFrame.Angles(0, math.rad(yawDeg), 0)

	local postL = Instance.new("Part"); postL.Name = "PostL"; postL.Anchored = true
	postL.Material = Enum.Material.WoodPlanks; postL.Color = Color3.fromRGB(92, 62, 38)
	postL.Size = Vector3.new(0.55, yOff + h, 0.55)
	postL.CFrame = base * CFrame.new(-w * 0.42, (yOff + h) * 0.5, -0.55); postL.Parent = m
	local postR = postL:Clone(); postR.Name = "PostR"
	postR.CFrame = base * CFrame.new(w * 0.42, (yOff + h) * 0.5, -0.55); postR.Parent = m

	local board = Instance.new("Part"); board.Name = "Board"; board.Anchored = true
	board.Material = Enum.Material.SmoothPlastic; board.Color = bg; board.Size = Vector3.new(w, h, 0.42)
	board.CFrame = base * CFrame.new(0, yOff + h * 0.5, 0); board.Parent = m

	local frame = Instance.new("Part"); frame.Name = "Frame"; frame.Anchored = true
	frame.Material = Enum.Material.WoodPlanks; frame.Color = Color3.fromRGB(76, 48, 28)
	frame.Size = Vector3.new(w + 0.5, h + 0.5, 0.32)
	frame.CFrame = base * CFrame.new(0, yOff + h * 0.5, -0.26); frame.Parent = m

	local sg = Instance.new("SurfaceGui"); sg.Name = "FaceGui"
	sg.Face = Enum.NormalId.Back
	sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	sg.PixelsPerStud = 30
	sg.LightInfluence = 0
	sg.Parent = board

	local lbl = Instance.new("TextLabel"); lbl.Name = "MainText"
	lbl.Size = UDim2.new(0.86, 0, subText and 0.54 or 0.78, 0)
	lbl.Position = UDim2.new(0.07, 0, subText and 0.30 or 0.11, 0)
	lbl.BackgroundTransparency = 1; lbl.Font = Enum.Font.GothamBlack
	lbl.TextScaled = true; lbl.Text = text; lbl.TextColor3 = textColor; lbl.Parent = sg

	if subText then
		local hdr = Instance.new("TextLabel"); hdr.Name = "SubText"
		hdr.Size = UDim2.new(0.92, 0, 0.22, 0)
		hdr.Position = UDim2.new(0.04, 0, 0.04, 0)
		hdr.BackgroundColor3 = hdrColor or Color3.fromRGB(185, 42, 42)
		hdr.BorderSizePixel = 0; hdr.Font = Enum.Font.GothamBlack
		hdr.TextScaled = true; hdr.Text = subText; hdr.TextColor3 = Color3.new(1, 1, 1); hdr.Parent = sg
	end
	m.Parent = props
	return m
end

-- === ZONE 1: TOWN SQUARE & BAKERY ===
placeAsset("Medieval clock tower", "RealClockTower", buildings, 0, -56, 0, 74)
placeAsset("CountryCottage", "RealBakery", buildings, -24, -15, 78, 24)
placeAsset("CountryCottage", "RealHouseNW", buildings, -28, -40, 58, 22)
placeAsset("CountryCottage", "RealHouseNE", buildings, 28, -42, -108, 22)

-- Perimeter oak trees (NEVER blocking camera sightlines!)
placeAsset("Low-Poly Oak Trees Asset Pack", "PerimeterTrees_W", props, -50, -24, 25, 32)
placeAsset("Low-Poly Oak Trees Asset Pack", "PerimeterTrees_E", props, 50, -24, -35, 32)
placeAsset("Low-Poly Oak Trees Asset Pack", "PerimeterTrees_N", props, -32, -74, 10, 34)

-- Warm lantern posts
placeAsset("Medieval Lantern Post", "Lantern_SW", props, -14.5, -3.5, 20, 12.5)
placeAsset("Medieval Lantern Post", "Lantern_SE", props, 13.5, -6.5, -20, 12.5)
placeAsset("Medieval Lantern Post", "Lantern_NW", props, -11.5, -32, 15, 12.5)
placeAsset("Medieval Lantern Post", "Lantern_NE", props, 11.5, -32, -15, 12.5)

-- Signs (readable with sound OFF; BlankCalendar swaps to picnic text at t>=99.3s!)
local calBoard = makeSign("BlankCalendarBoard", 0, -14.5, 0, 11.5, 7.6, 3.2, Color3.fromRGB(248, 246, 238), " ", Color3.fromRGB(40, 120, 62), "TOMORROW:  ______")
calBoard.Parent = dyn
local todaySign = makeSign("TodayStreetSign", 6.2, -5.5, -18, 4.6, 2.3, 4.4, Color3.fromRGB(28, 78, 52), "TODAY", Color3.fromRGB(255, 248, 220), "STREET")
local clockSign = makeSign("ClockDialSign", -6.2, -12.0, 16, 4.8, 3.2, 4.8, Color3.fromRGB(26, 28, 38), "11:59", Color3.fromRGB(255, 210, 88), "TOWN CLOCK", Color3.fromRGB(168, 124, 38))
clockSign.Parent = dyn
makeSign("BakerySign", -14.2, -10.8, 70, 5.4, 2.3, 4.8, Color3.fromRGB(245, 224, 182), "0 LOAVES?", Color3.fromRGB(92, 46, 20), "BAKERY")

-- Real FlourSacks x3 & BreadBasket at the Bakery!
placeAsset("FlourSack", "FlourSack_1", props, -12.8, -8.8, 15, 2.2)
placeAsset("FlourSack", "FlourSack_2", props, -13.9, -9.8, -25, 2.0)
placeAsset("FlourSack", "FlourSack_3", props, -11.9, -10.0, 40, 1.9)
local bread = placeAsset("BreadBasket", "BreadBasket_Hero", dyn, -0.2, -4.6, 15, 1.8)

-- === ZONE 2: COURIER OFFICE DESK SET (x = +19, z = -10, open outdoors corner!) ===
local gyOff = groundY(19, -10)
local desk = placeAsset("CourierDesk", "CourierDesk_Hero", props, 19, -10, 90, 3.2)
-- Gleaming brass compass with rotating amber needle on desk!
local compass = Instance.new("Model"); compass.Name = "BrassCompass"
local cBase = Instance.new("Part"); cBase.Name = "Ring"; cBase.Anchored = true; cBase.Shape = Enum.PartType.Cylinder
cBase.Material = Enum.Material.Metal; cBase.Color = Color3.fromRGB(218, 174, 62); cBase.Size = Vector3.new(0.25, 1.65, 1.65)
cBase.CFrame = CFrame.new(19.0, gyOff + 3.25, -10.0) * CFrame.Angles(0, 0, math.rad(90)); cBase.Parent = compass
local cDial = Instance.new("Part"); cDial.Name = "Dial"; cDial.Anchored = true; cDial.Shape = Enum.PartType.Cylinder
cDial.Material = Enum.Material.SmoothPlastic; cDial.Color = Color3.fromRGB(246, 238, 212); cDial.Size = Vector3.new(0.28, 1.35, 1.35)
cDial.CFrame = cBase.CFrame; cDial.Parent = compass
local cNeedle = Instance.new("Part"); cNeedle.Name = "Needle"; cNeedle.Anchored = true
cNeedle.Material = Enum.Material.Neon; cNeedle.Color = Color3.fromRGB(255, 168, 42); cNeedle.Size = Vector3.new(0.14, 0.14, 1.15)
cNeedle.CFrame = CFrame.new(19.0, gyOff + 3.45, -10.0); cNeedle.Parent = compass
compass.Parent = dyn

-- Glowing Golden Gear Tooth (floating/hand prop synced to Mina & Kite!)
local tooth = placeAsset("BrassGear", "GoldenGearTooth", dyn, 21.0, -9.8, 0, 2.2)
if tooth then
	for _, d in ipairs(tooth:GetDescendants()) do
		if d:IsA("BasePart") then
			d.Material = Enum.Material.Metal
			d.Color = Color3.fromRGB(255, 208, 64)
		end
	end
end

-- === ZONE 3: REAL ARCHED STONE BRIDGE (61 parts!) ===
local bridge = placeAsset("StoneBridge", "RealStoneBridge", buildings, 0, -25.5, 90, 7.6, groundY(0, -25.5) - 1.5)

-- === ZONE 4: CLOCK TOWER DOOR IRON BAR, GIANT BRASS GEARS & REAL BRONZE BELL ===
local gyT = groundY(0, -45)
local ironBar = Instance.new("Part"); ironBar.Name = "TowerIronBar"; ironBar.Anchored = true
ironBar.Material = Enum.Material.Metal; ironBar.Color = Color3.fromRGB(64, 68, 76); ironBar.Size = Vector3.new(7.4, 0.75, 0.75)
ironBar.CFrame = CFrame.new(0, gyT + 4.4, -44.2); ironBar.Parent = dyn

local g1 = placeAsset("BrassGear", "MainBrassGear", dyn, -3.2, -46.8, 0, 8.8, gyT + 6.0)
local g2 = placeAsset("BrassGear", "SideBrassGear", dyn, 4.2, -46.6, 0, 6.4, gyT + 9.0)
for _, gm in ipairs({ g1, g2 }) do
	if gm then
		for _, d in ipairs(gm:GetDescendants()) do
			if d:IsA("BasePart") then
				d.Material = Enum.Material.Metal
				d.Color = Color3.fromRGB(218, 172, 68)
			end
		end
	end
end

local bell = placeAsset("BronzeBell", "RealBronzeBell", dyn, 0, -43.5, 0, 5.2, gyT + 14.2)
if bell then
	for _, d in ipairs(bell:GetDescendants()) do
		if d:IsA("BasePart") then
			d.Material = Enum.Material.Metal
			d.Color = Color3.fromRGB(196, 146, 72)
		end
	end
end

local rope = Instance.new("Part"); rope.Name = "BellRope"; rope.Anchored = true
rope.Material = Enum.Material.Fabric; rope.Color = Color3.fromRGB(186, 146, 92); rope.Size = Vector3.new(0.32, 12.0, 0.32)
rope.CFrame = CFrame.new(0, gyT + 7.2, -42.5); rope.Parent = dyn

-- === CAST: Kite (99366607079990), Friend (Mina), AND CaretakerOrin (3rd distinct character!) ===
local gu = Workspace:WaitForChild("GravityUmbrella")
local kite = gu:WaitForChild("LeadDummy") :: Model
local orin = gu:FindFirstChild("CaretakerOrin") :: Model?
if orin then orin:Destroy() end
orin = kite:Clone() :: Model
orin.Name = "CaretakerOrin"
-- Distinct elder caretaker look (remove Kite's tie/satchel accessories so Orin reads clearly distinct!)
for _, d in ipairs(orin:GetDescendants()) do
	if d:IsA("Shirt") or d:IsA("Pants") or d:IsA("ShirtGraphic") then d:Destroy() end
	if d:IsA("BasePart") then
		if d.Name == "Torso" then d.Color = Color3.fromRGB(58, 72, 62)
		elseif d.Name == "Left Arm" or d.Name == "Right Arm" then d.Color = Color3.fromRGB(72, 88, 74)
		elseif d.Name == "Left Leg" or d.Name == "Right Leg" then d.Color = Color3.fromRGB(40, 44, 52)
		elseif d.Name == "Head" then d.Color = Color3.fromRGB(224, 188, 156)
		end
	elseif d:IsA("Accessory") then
		local nm = d.Name:lower()
		if nm:find("satchel") or nm:find("badge") or nm:find("tie") or nm:find("hair") then
			d:Destroy()
		end
	end
end
-- Give Orin a distinct dark caretaker flat cap!
local cap = Instance.new("Part"); cap.Name = "OrinCap"; cap.Anchored = false; cap.CanCollide = false; cap.Massless = true
cap.Material = Enum.Material.Fabric; cap.Color = Color3.fromRGB(48, 42, 36); cap.Size = Vector3.new(1.5, 0.5, 1.5)
local ohead = orin:FindFirstChild("Head") :: BasePart?
if ohead then
	cap.CFrame = ohead.CFrame * CFrame.new(0, 0.65, 0)
	local w = Instance.new("Weld"); w.Part0 = ohead; w.Part1 = cap; w.C0 = CFrame.new(0, 0.65, 0); w.Parent = cap
	cap.Parent = orin
end
orin.Parent = gu

-- Warm glowing hand lantern held by Caretaker Orin
local lantern = Instance.new("Part"); lantern.Name = "OrinLantern"; lantern.Anchored = true
lantern.Material = Enum.Material.Neon; lantern.Color = Color3.fromRGB(255, 214, 112); lantern.Size = Vector3.new(0.75, 1.0, 0.75)
local ll = Instance.new("PointLight"); ll.Color = Color3.fromRGB(255, 200, 100); ll.Brightness = 1.6; ll.Range = 14; ll.Shadows = false; ll.Parent = lantern
lantern.Parent = dyn

-- ONE locked RealSparrow
local sparrow = placeAsset("Sparrow", "RealSparrow", dyn, 5.5, -16, -60, 2.8, groundY(5.5, -16) + 13.5)

return HttpService:JSONEncode({
	status = "OK_V4_FULL_WORLD",
	hasBridge = buildings:FindFirstChild("RealStoneBridge") ~= nil,
	hasDesk = props:FindFirstChild("CourierDesk_Hero") ~= nil,
	hasBell = dyn:FindFirstChild("RealBronzeBell") ~= nil,
	hasGears = dyn:FindFirstChild("MainBrassGear") ~= nil,
	hasBread = dyn:FindFirstChild("BreadBasket_Hero") ~= nil,
	hasOrin = gu:FindFirstChild("CaretakerOrin") ~= nil,
	hasSparrow = sparrow ~= nil,
	groundCenter = groundY(0, -5),
})
