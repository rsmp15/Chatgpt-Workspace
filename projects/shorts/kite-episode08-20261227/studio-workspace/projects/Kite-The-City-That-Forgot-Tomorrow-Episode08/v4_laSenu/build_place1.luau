--!strict
-- v4_laSenu/build_place1.luau
-- Strictly follows laSenu/roblox-in-this-town:
--   1. Disable ALL DepthOfField / Blur / stray PostEffects; keep 1 Atmosphere, 1 CC, 1 Bloom
--   2. EditQualityLevel = Level21
--   3. Archive old V3RealWorld (never delete) so V4Place1 has a 100% open plaza & real assets
--   4. Ground EVERY building, prop, and character via downward raycast
--   5. Make the story rule visible in the world (Blank Calendar Board + TODAY Street Sign, SurfaceGui LightInfluence=0)
--   6. Preserve Kite (99366607079990) baked smile + Friend + ONE locked RealSparrow

local Lighting = game:GetService("Lighting")
local Workspace = game:GetService("Workspace")
local ServerStorage = game:GetService("ServerStorage")
local HttpService = game:GetService("HttpService")

-- 1. Lighting cleanup (pipeline.md §5 & world_and_light.md §4)
settings().Rendering.EditQualityLevel = Enum.QualityLevel.Level21

local OURS = { E08V4CC = true, E08V4Bloom = true }
for _, root in ipairs({ Lighting, Workspace.CurrentCamera }) do
	for _, e in ipairs(root:GetDescendants()) do
		if e:IsA("PostEffect") then
			if not OURS[e.Name] or e:IsA("DepthOfFieldEffect") or e:IsA("BlurEffect") then
				e.Enabled = false
			end
		end
	end
end

local atmList = {}
for _, e in ipairs(Lighting:GetChildren()) do
	if e:IsA("Atmosphere") then table.insert(atmList, e) end
end
local atm = atmList[1] or Instance.new("Atmosphere")
atm.Name = "E08V4Atmosphere"
atm.Density = 0.16
atm.Offset = 0.25
atm.Haze = 0.8
atm.Color = Color3.fromRGB(220, 232, 248)
atm.Decay = Color3.fromRGB(168, 186, 212)
atm.Parent = Lighting
for i = 2, #atmList do atmList[i].Parent = ServerStorage end

local cc = Lighting:FindFirstChild("E08V4CC") :: ColorCorrectionEffect?
if not cc then
	cc = Instance.new("ColorCorrectionEffect")
	cc.Name = "E08V4CC"
	cc.Parent = Lighting
end
cc.Enabled = true
cc.Brightness = 0.03
cc.Contrast = 0.10
cc.Saturation = 0.14
cc.TintColor = Color3.fromRGB(255, 250, 240)

local bloom = Lighting:FindFirstChild("E08V4Bloom") :: BloomEffect?
if not bloom then
	bloom = Instance.new("BloomEffect")
	bloom.Name = "E08V4Bloom"
	bloom.Parent = Lighting
end
bloom.Enabled = true
bloom.Intensity = 0.22
bloom.Size = 24
bloom.Threshold = 1.6

Lighting.ClockTime = 14.3
Lighting.Brightness = 3.0
Lighting.ShadowSoftness = 0.30
Lighting.Ambient = Color3.fromRGB(142, 148, 162)
Lighting.OutdoorAmbient = Color3.fromRGB(164, 172, 186)

-- 2. Archive previous V3RealWorld cleanly (never delete)
local arch = ServerStorage:FindFirstChild("E08Archived") or Instance.new("Folder")
arch.Name = "E08Archived"
arch.Parent = ServerStorage

local oldV3 = Workspace:FindFirstChild("V3RealWorld")
if oldV3 then
	oldV3.Name = "V3RealWorld_Archived"
	oldV3.Parent = arch
end
local oldV4 = Workspace:FindFirstChild("V4Place1")
if oldV4 then oldV4:Destroy() end

local world = Instance.new("Folder")
world.Name = "V4Place1"
world.Parent = Workspace

local buildings = Instance.new("Folder")
buildings.Name = "Buildings"
buildings.Parent = world

local props = Instance.new("Folder")
props.Name = "Props"
props.Parent = world

-- Helper: downward raycast to terrain surface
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
		if d:IsA("BasePart") then
			local c = d.Color
			if c.R > 0.72 and c.G < 0.28 and c.B < 0.28 then
				table.insert(toDel, d)
			end
		elseif d:IsA("TextLabel") or d:IsA("BillboardGui") then
			table.insert(toDel, d)
		end
	end
	for _, d in ipairs(toDel) do
		if d.Parent then d:Destroy() end
	end
end

local assets = ServerStorage:WaitForChild("E08Assets")
local function placeAsset(assetName: string, newName: string, parent: Instance, x: number, z: number, yawDeg: number, targetHeight: number?): Model?
	local src = assets:FindFirstChild(assetName)
	if not src then return nil end
	local clone = src:Clone()
	clone.Name = newName
	sanitize(clone)
	if assetName:lower():find("oak") then
		stripRedPackJunk(clone)
	end
	clone.Parent = parent
	if targetHeight then
		local _, sz = clone:GetBoundingBox()
		if sz.Y > 0.01 then
			clone:ScaleTo(clone:GetScale() * (targetHeight / sz.Y))
		end
	end
	local cf, sz = clone:GetBoundingBox()
	local bottomOffset = clone:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
	local gy = groundY(x, z)
	clone:PivotTo(CFrame.new(x, gy + bottomOffset - 0.1, z) * CFrame.Angles(0, math.rad(yawDeg), 0))
	return clone :: Model
end

-- 3. Place REAL Creator Store buildings around an OPEN cobblestone plaza (z = -2 .. -40, x = -18 .. +18)
local tower = placeAsset("Medieval clock tower", "RealClockTower", buildings, 0, -48, 0, 74)
local bakery = placeAsset("CountryCottage", "RealBakery", buildings, -24, -15, 78, 24)
local cornerL = placeAsset("CountryCottage", "RealCornerLeft", buildings, -28, -38, 60, 22)
local cornerR = placeAsset("CountryCottage", "RealCornerRight", buildings, 26, -18, -82, 24)
local bakeryE = placeAsset("CountryCottage", "RealBakeryEast", buildings, 27, -40, -110, 22)

-- Warm medieval lantern posts flanking the plaza corridor (NEVER blocking center or bakery sightlines!)
placeAsset("Medieval Lantern Post", "Lantern_SW", props, -14.0, -3.5, 20, 12.5)
placeAsset("Medieval Lantern Post", "Lantern_SE", props, 12.0, -8, -20, 12.5)
placeAsset("Medieval Lantern Post", "Lantern_NW", props, -9.5, -28, 15, 12.5)
placeAsset("Medieval Lantern Post", "Lantern_NE", props, 9.5, -28, -15, 12.5)

-- Perimeter oak trees (kept WELL OUTSIDE central plaza & camera corridor!)
placeAsset("Low-Poly Oak Trees Asset Pack", "PerimeterTrees_W", props, -48, -26, 25, 32)
placeAsset("Low-Poly Oak Trees Asset Pack", "PerimeterTrees_E", props, 48, -26, -35, 32)
placeAsset("Low-Poly Oak Trees Asset Pack", "PerimeterTrees_N", props, -30, -68, 10, 34)

-- ONE locked RealSparrow (NO swapping/mixing!)
local sparrow = placeAsset("Sparrow", "RealSparrow", props, 6, -16, -60, 2.8)
if sparrow then
	local gy = groundY(6, -16)
	sparrow:PivotTo(CFrame.new(6, gy + 13.5, -16) * CFrame.Angles(0, math.rad(-60), 0))
end

-- 4. Story-rule world props (SurfaceGui, LightInfluence = 0, readable with sound OFF!)
local function makeSignBoard(name: string, x: number, z: number, yawDeg: number, w: number, h: number, yOff: number, bg: Color3, text: string, textColor: Color3, subText: string?)
	local m = Instance.new("Model")
	m.Name = name
	local gy = groundY(x, z)
	local base = CFrame.new(x, gy, z) * CFrame.Angles(0, math.rad(yawDeg), 0)

	local postL = Instance.new("Part")
	postL.Name = "PostL"; postL.Anchored = true; postL.Material = Enum.Material.WoodPlanks
	postL.Color = Color3.fromRGB(92, 62, 38); postL.Size = Vector3.new(0.6, yOff + h, 0.6)
	postL.CFrame = base * CFrame.new(-w * 0.42, (yOff + h) * 0.5, -0.55)
	postL.Parent = m

	local postR = postL:Clone(); postR.Name = "PostR"
	postR.CFrame = base * CFrame.new(w * 0.42, (yOff + h) * 0.5, -0.55)
	postR.Parent = m

	local board = Instance.new("Part")
	board.Name = "Board"; board.Anchored = true; board.Material = Enum.Material.SmoothPlastic
	board.Color = bg; board.Size = Vector3.new(w, h, 0.45)
	board.CFrame = base * CFrame.new(0, yOff + h * 0.5, 0)
	board.Parent = m

	local frame = Instance.new("Part")
	frame.Name = "Frame"; frame.Anchored = true; frame.Material = Enum.Material.WoodPlanks
	frame.Color = Color3.fromRGB(76, 48, 28); frame.Size = Vector3.new(w + 0.55, h + 0.55, 0.35)
	frame.CFrame = base * CFrame.new(0, yOff + h * 0.5, -0.28)
	frame.Parent = m

	local sg = Instance.new("SurfaceGui")
	sg.Face = Enum.NormalId.Back
	sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	sg.PixelsPerStud = 30
	sg.LightInfluence = 0
	sg.Parent = board

	local lbl = Instance.new("TextLabel")
	lbl.Size = UDim2.new(0.86, 0, subText and 0.52 or 0.78, 0)
	lbl.Position = UDim2.new(0.07, 0, subText and 0.30 or 0.11, 0)
	lbl.BackgroundTransparency = 1
	lbl.Font = Enum.Font.GothamBlack
	lbl.TextScaled = true
	lbl.Text = text
	lbl.TextColor3 = textColor
	lbl.Parent = sg

	if subText then
		local hdr = Instance.new("TextLabel")
		hdr.Size = UDim2.new(0.92, 0, 0.22, 0)
		hdr.Position = UDim2.new(0.04, 0, 0.04, 0)
		hdr.BackgroundColor3 = Color3.fromRGB(185, 42, 42)
		hdr.BorderSizePixel = 0
		hdr.Font = Enum.Font.GothamBlack
		hdr.TextScaled = true
		hdr.Text = subText
		hdr.TextColor3 = Color3.fromRGB(255, 255, 255)
		hdr.Parent = sg
	end

	m.Parent = props
	return m
end

-- Giant BLANK Calendar Board behind Kite & Friend (readable from frame 0!)
makeSignBoard("BlankCalendarBoard", 0, -14.5, 0, 11.5, 7.6, 3.2, Color3.fromRGB(248, 246, 238), "   ", Color3.fromRGB(40, 40, 40), "TOMORROW:  ______")
-- Street sign saying ONLY "TODAY"
makeSignBoard("TodayStreetSign", 7.8, -5.5, -18, 4.6, 2.2, 5.2, Color3.fromRGB(28, 78, 52), "TODAY", Color3.fromRGB(255, 248, 220), "STREET")
-- Bakery empty flour sign
makeSignBoard("BakerySign", -14.2, -10.8, 70, 5.4, 2.3, 4.8, Color3.fromRGB(245, 224, 182), "0 LOAVES?", Color3.fromRGB(92, 46, 20), "BAKERY")

-- Verify build counts
local function reportModel(m: Model?)
	if not m then return "MISSING" end
	local _, sz = m:GetBoundingBox()
	return string.format("%.1fx%.1fx%.1f", sz.X, sz.Y, sz.Z)
end

-- Ground Kite & Friend right in front of the Blank Calendar Board
local gu = Workspace:FindFirstChild("GravityUmbrella")
local kite = gu and gu:FindFirstChild("LeadDummy") :: Model?
local friend = gu and gu:FindFirstChild("Friend") :: Model?

local function groundRig(rig: Model?, x: number, z: number, yawDeg: number)
	if not rig then return end
	local cf, sz = rig:GetBoundingBox()
	local off = rig:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
	local gy = groundY(x, z)
	rig:PivotTo(CFrame.new(x, gy + off, z) * CFrame.Angles(0, math.rad(yawDeg), 0))
end

groundRig(kite, -2.1, -5.0, 165)
groundRig(friend, 2.1, -5.0, -165)

return HttpService:JSONEncode({
	status = "OK_V4_PLACE1",
	clockTower = reportModel(tower),
	bakery = reportModel(bakery),
	cornerLeft = reportModel(cornerL),
	cornerRight = reportModel(cornerR),
	bakeryEast = reportModel(bakeryE),
	sparrow = reportModel(sparrow),
	dofEnabled = (Lighting:FindFirstChild("TransitLens") :: DepthOfFieldEffect?) and (Lighting:FindFirstChild("TransitLens") :: DepthOfFieldEffect).Enabled or false,
	groundCenter = groundY(0, -5),
})
