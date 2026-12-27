--!strict
-- v6_master/build_v6_world.luau
-- Complete multi-set Roblox Studio world for Episode 08 V6 ("The City That Forgot Tomorrow"):
--   * Set 1 (X=0,   Z=0):   Town Square, Blank/Picnic Calendar w/ hinged page BELOW header, TODAY sign,
--                           11:59->12:00 Clock w/ real hands, Bakery + FlourSacks + BreadShelf, MarketStall,
--                           Crates, Bench, Lanterns, Cobblestone Apron (NO tall grass at door!), Sparrow
--   * Set 2 (X=+75, Z=0):   Enclosed 3-wall Courier Office Interior (wood floor, plaster walls, shelf,
--                           lamp, CourierDesk, BrassCompass, GoldenGearTooth, side door)
--   * Set 3 (X=0,   Z=-31): Properly oriented StoneBridge (along Z!), Tower Doorway Iron Bar, Satchel prop,
--                           6 Flying Calendar Pages
--   * Set 4A (X=-80,Z=0):   Enclosed 3-wall Gear Vault Interior + 3 giant interlocking BrassGears + real
--                           stepped stone staircase for Orin walking down!
--   * Set 4B (X=0,  Y=24, Z=-50): High Open Belfry Platform overlooking the entire lantern-lit town below!
--                           Real BronzeBell + thick BellRope!
--   * Distinct Cast: Kite (99366607079990 untouched baked smile!), Mina (R15 + face card), CaretakerOrin
--                    (NO TailoredWeatherUniform! olive coat, cap, face card), Baker (toque + apron + face card),
--                    Kid1 (teal hoodie + face card), Kid2 (yellow hoodie + face card).

local Lighting = game:GetService("Lighting")
local Workspace = game:GetService("Workspace")
local ServerStorage = game:GetService("ServerStorage")
local HttpService = game:GetService("HttpService")

settings().Rendering.EditQualityLevel = Enum.QualityLevel.Level21

-- Clean Lighting: NO DepthOfField/Blur, single Atmosphere, single CC, single Bloom
local OURS = { E08V6CC = true, E08V6Bloom = true }
for _, root in ipairs({ Lighting, Workspace.CurrentCamera }) do
	for _, e in ipairs(root:GetDescendants()) do
		if e:IsA("PostEffect") and (not OURS[e.Name] or e:IsA("DepthOfFieldEffect") or e:IsA("BlurEffect")) then
			e.Enabled = false
		end
	end
end
local cc = Lighting:FindFirstChild("E08V6CC") :: ColorCorrectionEffect?
if not cc then cc = Instance.new("ColorCorrectionEffect"); cc.Name = "E08V6CC"; cc.Parent = Lighting end
cc.Enabled = true; cc.Brightness = 0.03; cc.Contrast = 0.10; cc.Saturation = 0.12; cc.TintColor = Color3.fromRGB(255, 250, 240)
local bl = Lighting:FindFirstChild("E08V6Bloom") :: BloomEffect?
if not bl then bl = Instance.new("BloomEffect"); bl.Name = "E08V6Bloom"; bl.Parent = Lighting end
bl.Enabled = true; bl.Intensity = 0.20; bl.Size = 22; bl.Threshold = 1.6

-- Archive previous worlds safely (never delete)
local arch = ServerStorage:FindFirstChild("E08Archived") or Instance.new("Folder")
arch.Name = "E08Archived"; arch.Parent = ServerStorage
for _, nm in ipairs({ "V4FullWorld", "V4Place1", "V3RealWorld" }) do
	local old = Workspace:FindFirstChild(nm)
	if old then old.Name = nm .. "_Arch6"; old.Parent = arch end
end
local prev = Workspace:FindFirstChild("V6World")
if prev then prev:Destroy() end

local W = Instance.new("Folder"); W.Name = "V6World"; W.Parent = Workspace
local B = Instance.new("Folder"); B.Name = "Buildings"; B.Parent = W
local P = Instance.new("Folder"); P.Name = "Props"; P.Parent = W
local D = Instance.new("Folder"); D.Name = "Dynamic"; D.Parent = W

-- Paint clean flat Cobblestone apron right under the Tower Door & Plaza so ZERO tall grass clips legs!
Workspace.Terrain:FillBlock(CFrame.new(0, 1.0, -32), Vector3.new(38, 2.4, 52), Enum.Material.Cobblestone)

local rayG = RaycastParams.new()
rayG.FilterType = Enum.RaycastFilterType.Include
rayG.FilterDescendantsInstances = { Workspace.Terrain }
local function groundY(x: number, z: number): number
	local r = Workspace:Raycast(Vector3.new(x, 80, z), Vector3.new(0, -140, 0), rayG)
	return r and r.Position.Y or 2.20
end

local function part(name: string, parent: Instance, sz: Vector3, cf: CFrame, col: Color3, mat: Enum.Material, tr: number?): Part
	local p = Instance.new("Part")
	p.Name = name; p.Anchored = true; p.Size = sz; p.CFrame = cf
	p.Color = col; p.Material = mat; p.Transparency = tr or 0
	p.CastShadow = (tr or 0) < 0.5
	p.Parent = parent
	return p
end

local function sanitize(m: Instance)
	for _, d in ipairs(m:GetDescendants()) do
		if d:IsA("LuaSourceContainer") or d:IsA("ClickDetector") or d:IsA("ProximityPrompt")
			or d:IsA("Sound") or d:IsA("RemoteEvent") or d:IsA("RemoteFunction")
			or d:IsA("BindableEvent") or d:IsA("BindableFunction") or d:IsA("Tool") then
			d:Destroy()
		elseif d:IsA("BasePart") then
			d.Anchored = true; d.CastShadow = true
		end
	end
end

local function stripRedPack(m: Instance)
	local kill = {}
	for _, d in ipairs(m:GetDescendants()) do
		if d:IsA("BasePart") and d.Color.R > 0.72 and d.Color.G < 0.28 and d.Color.B < 0.28 then
			table.insert(kill, d)
		elseif d:IsA("TextLabel") or d:IsA("BillboardGui") then
			table.insert(kill, d)
		end
	end
	for _, d in ipairs(kill) do if d.Parent then d:Destroy() end end
end

local assets = ServerStorage:WaitForChild("E08Assets")
local function placeAsset(assetName: string, newName: string, parent: Instance, x: number, z: number, yawDeg: number, targetH: number?, yOverride: number?): Model?
	local src = assets:FindFirstChild(assetName)
	if not src then return nil end
	local clone = src:Clone(); clone.Name = newName
	sanitize(clone)
	if assetName:lower():find("oak") then stripRedPack(clone) end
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

local function makeSign(name: string, parent: Instance, x: number, z: number, yawDeg: number, w: number, h: number, yOff: number, bg: Color3, text: string, textColor: Color3, subText: string?, hdrColor: Color3?)
	local m = Instance.new("Model"); m.Name = name
	local gy = groundY(x, z)
	local base = CFrame.new(x, gy, z) * CFrame.Angles(0, math.rad(yawDeg), 0)
	part("PostL", m, Vector3.new(0.55, yOff + h, 0.55), base * CFrame.new(-w * 0.42, (yOff + h) * 0.5, -0.55), Color3.fromRGB(92, 62, 38), Enum.Material.WoodPlanks)
	part("PostR", m, Vector3.new(0.55, yOff + h, 0.55), base * CFrame.new(w * 0.42, (yOff + h) * 0.5, -0.55), Color3.fromRGB(92, 62, 38), Enum.Material.WoodPlanks)
	local board = part("Board", m, Vector3.new(w, h, 0.42), base * CFrame.new(0, yOff + h * 0.5, 0), bg, Enum.Material.SmoothPlastic)
	part("Frame", m, Vector3.new(w + 0.5, h + 0.5, 0.30), base * CFrame.new(0, yOff + h * 0.5, -0.26), Color3.fromRGB(76, 48, 28), Enum.Material.WoodPlanks)

	local sg = Instance.new("SurfaceGui"); sg.Name = "FaceGui"
	sg.Face = Enum.NormalId.Back; sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	sg.PixelsPerStud = 30; sg.LightInfluence = 0; sg.Parent = board

	local lbl = Instance.new("TextLabel"); lbl.Name = "MainText"
	lbl.Size = UDim2.new(0.88, 0, subText and 0.56 or 0.78, 0)
	lbl.Position = UDim2.new(0.06, 0, subText and 0.30 or 0.11, 0)
	lbl.BackgroundTransparency = 1; lbl.Font = Enum.Font.GothamBlack
	lbl.TextScaled = true; lbl.Text = text; lbl.TextColor3 = textColor; lbl.Parent = sg

	if subText then
		local hdr = Instance.new("TextLabel"); hdr.Name = "SubText"
		hdr.Size = UDim2.new(0.94, 0, 0.24, 0)
		hdr.Position = UDim2.new(0.03, 0, 0.03, 0)
		hdr.BackgroundColor3 = hdrColor or Color3.fromRGB(185, 42, 42)
		hdr.BorderSizePixel = 0; hdr.Font = Enum.Font.GothamBlack
		hdr.TextScaled = true; hdr.Text = subText; hdr.TextColor3 = Color3.new(1, 1, 1); hdr.Parent = sg
	end
	m.Parent = parent
	return m
end

-- =========================================================================
-- SET 1: TOWN SQUARE & BAKERY (X = 0, Z = 0)
-- =========================================================================
placeAsset("Medieval clock tower", "RealClockTower", B, 0, -58, 0, 74)
placeAsset("CountryCottage", "RealBakery", B, -24, -15, 78, 24)
placeAsset("CountryCottage", "RealHouseNW", B, -29, -42, 60, 22)
placeAsset("CountryCottage", "RealHouseNE", B, 29, -42, -108, 22)
placeAsset("CountryCottage", "RealHouseE", B, 28, -14, -85, 22)

placeAsset("Low-Poly Oak Trees Asset Pack", "PerimeterTrees_W", P, -54, -22, 25, 32)
placeAsset("Low-Poly Oak Trees Asset Pack", "PerimeterTrees_E", P, 54, -22, -35, 32)
placeAsset("Low-Poly Oak Trees Asset Pack", "PerimeterTrees_N", P, -32, -78, 10, 34)

for _, lp in ipairs({ {-14.5,-3.5,20}, {14.5,-4.5,-20}, {-12.0,-32,15}, {12.0,-32,-15}, {-14.0,-19,35}, {14.0,-19,-35} }) do
	placeAsset("Medieval Lantern Post", "Lantern", P, lp[1], lp[2], lp[3], 12.0)
end

placeAsset("MarketStall", "TownMarketStall", P, 14.2, -9.8, -28, 9.5)
-- Extra warm lantern lights on plaza for night/overlook shots!
for _, pos in ipairs({ Vector3.new(-14,12,-4), Vector3.new(14,12,-5), Vector3.new(-12,12,-32), Vector3.new(12,12,-32), Vector3.new(0,14,-15), Vector3.new(-15,8,-11), Vector3.new(11,8,-14) }) do
	local a = part("PlazaGlow", P, Vector3.new(0.2,0.2,0.2), CFrame.new(pos), Color3.new(1,1,1), Enum.Material.SmoothPlastic, 1)
	local pl = Instance.new("PointLight"); pl.Color = Color3.fromRGB(255, 210, 125); pl.Brightness = 1.6; pl.Range = 28; pl.Shadows = false; pl.Parent = a
end

-- Crates & Bench
part("BakeryCrate_1", P, Vector3.new(1.9,1.9,1.9), CFrame.new(-11.5, groundY(-11.5,-11.2)+0.95, -11.2)*CFrame.Angles(0,0.25,0), Color3.fromRGB(132,92,54), Enum.Material.WoodPlanks)
part("BakeryCrate_2", P, Vector3.new(1.5,1.5,1.5), CFrame.new(-10.8, groundY(-10.8,-12.6)+0.75, -12.6)*CFrame.Angles(0,-0.38,0), Color3.fromRGB(122,82,48), Enum.Material.WoodPlanks)
part("SquareCrate_1", P, Vector3.new(1.8,1.8,1.8), CFrame.new(8.8, groundY(8.8,-11.4)+0.9, -11.4)*CFrame.Angles(0,0.14,0), Color3.fromRGB(132,92,54), Enum.Material.WoodPlanks)
part("PlazaBenchSeat", P, Vector3.new(4.8,0.35,1.5), CFrame.new(-7.6, groundY(-7.6,-4.6)+1.35, -4.6)*CFrame.Angles(0,0.48,0), Color3.fromRGB(118,78,44), Enum.Material.WoodPlanks)
part("PlazaBenchLegL", P, Vector3.new(0.28,1.35,1.25), CFrame.new(-7.6, groundY(-7.6,-4.6)+1.35, -4.6)*CFrame.Angles(0,0.48,0)*CFrame.new(-1.9,-0.75,0), Color3.fromRGB(48,50,56), Enum.Material.Metal)
part("PlazaBenchLegR", P, Vector3.new(0.28,1.35,1.25), CFrame.new(-7.6, groundY(-7.6,-4.6)+1.35, -4.6)*CFrame.Angles(0,0.48,0)*CFrame.new(1.9,-0.75,0), Color3.fromRGB(48,50,56), Enum.Material.Metal)

-- Empty Wooden Bread Shelf outside Bakery (Beat 2)
local gySh = groundY(-15.0, -8.5)
part("BreadShelfBack", P, Vector3.new(4.2, 4.4, 0.3), CFrame.new(-15.0, gySh + 2.2, -8.5) * CFrame.Angles(0, math.rad(72), 0), Color3.fromRGB(110, 74, 42), Enum.Material.WoodPlanks)
for _, sy in ipairs({ 1.1, 2.3, 3.5 }) do
	part("ShelfRow", P, Vector3.new(4.0, 0.22, 1.3), CFrame.new(-15.0, gySh + sy, -8.5) * CFrame.Angles(0, math.rad(72), 0) * CFrame.new(0, 0, 0.6), Color3.fromRGB(142, 98, 58), Enum.Material.WoodPlanks)
end

-- Real Flour Sacks x4
for idx, fp in ipairs({ {-12.8,-8.8,15,2.2}, {-13.9,-9.8,-25,2.0}, {-11.9,-10.0,40,1.9}, {-14.6,-7.6,5,1.8} }) do
	placeAsset("FlourSack", "FlourSack_"..idx, P, fp[1], fp[2], fp[3], fp[4])
end

-- Giant Calendar Board with hinged flip page STRICTLY BELOW red TOMORROW header!
local calBoard = makeSign("BlankCalendarBoard", D, 0, -14.5, 0, 11.8, 7.8, 3.2, Color3.fromRGB(248, 246, 238), " ", Color3.fromRGB(36, 128, 62), "TOMORROW:  ______")
-- Colorful chalk drawings overlay (shown ONLY from Beat 18 onward!)
local calBoardPart = calBoard:FindFirstChild("Board") :: BasePart
local chalkGui = Instance.new("SurfaceGui"); chalkGui.Name = "ChalkArt"; chalkGui.Enabled = false
chalkGui.Face = Enum.NormalId.Back; chalkGui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
chalkGui.PixelsPerStud = 30; chalkGui.LightInfluence = 0; chalkGui.Parent = calBoardPart
local function chalkBadge(txt: string, pos: UDim2, sz: UDim2, col: Color3, bg: Color3)
	local l = Instance.new("TextLabel"); l.Text = txt; l.Position = pos; l.Size = sz
	l.BackgroundColor3 = bg; l.BackgroundTransparency = 0.15; l.BorderSizePixel = 0
	l.Font = Enum.Font.GothamBlack; l.TextScaled = true; l.TextColor3 = col
	local c = Instance.new("UICorner"); c.CornerRadius = UDim.new(0, 12); c.Parent = l
	l.Parent = chalkGui
end
chalkBadge("TOWN PICNIC!", UDim2.new(0.08,0,0.34,0), UDim2.new(0.84,0,0.26,0), Color3.fromRGB(255,255,255), Color3.fromRGB(38,148,72))
chalkBadge("SUN", UDim2.new(0.08,0,0.66,0), UDim2.new(0.24,0,0.24,0), Color3.fromRGB(80,50,0), Color3.fromRGB(255,220,64))
chalkBadge("BREAD", UDim2.new(0.36,0,0.66,0), UDim2.new(0.28,0,0.24,0), Color3.fromRGB(255,255,255), Color3.fromRGB(218,128,48))
chalkBadge("MUSIC", UDim2.new(0.68,0,0.66,0), UDim2.new(0.24,0,0.24,0), Color3.fromRGB(255,255,255), Color3.fromRGB(72,132,232))

-- Hinged blank calendar page strictly BELOW the red header!
local flipPage = part("CalendarFlipPage", D, Vector3.new(10.8, 4.9, 0.12), CFrame.new(0, groundY(0,-14.5)+6.1, -14.18), Color3.fromRGB(252, 250, 244), Enum.Material.SmoothPlastic)
local fg = Instance.new("SurfaceGui"); fg.Face = Enum.NormalId.Back; fg.LightInfluence = 0; fg.Parent = flipPage
for row = 1, 3 do
	local line = Instance.new("Frame"); line.BackgroundColor3 = Color3.fromRGB(215, 212, 205); line.BorderSizePixel = 0
	line.Position = UDim2.new(0.05, 0, row * 0.25, 0); line.Size = UDim2.new(0.90, 0, 0.02, 0); line.Parent = fg
end

-- TODAY sign & Clock Dial Sign with REAL rotating Hour/Minute hands!
makeSign("TodayStreetSign", P, 6.4, -5.5, -18, 4.6, 2.3, 4.4, Color3.fromRGB(28, 78, 52), "TODAY", Color3.fromRGB(255, 248, 220), "STREET")
local clockSign = makeSign("ClockDialSign", D, -6.4, -12.0, 16, 4.8, 3.2, 4.8, Color3.fromRGB(26, 28, 38), "11:59", Color3.fromRGB(255, 210, 88), "TOWN CLOCK", Color3.fromRGB(168, 124, 38))
makeSign("BakerySign", P, -14.2, -10.8, 70, 5.4, 2.3, 4.8, Color3.fromRGB(245, 224, 182), "0 LOAVES?", Color3.fromRGB(92, 46, 20), "BAKERY")

-- Real Bread Basket
placeAsset("BreadBasket", "BreadBasket_Hero", D, 0.0, -4.6, 15, 1.8)
-- One locked RealSparrow
placeAsset("Sparrow", "RealSparrow", D, 5.5, -16, -60, 2.8, groundY(5.5,-16) + 13.5)

-- =========================================================================
-- SET 2: ENCLOSED 3-WALL COURIER OFFICE INTERIOR FILM SET (X = +75, Z = 0)
-- =========================================================================
local OX, OZ, OY = 75, 0, 2.0
part("OfficeFloor", B, Vector3.new(26, 1.0, 24), CFrame.new(OX, OY - 0.5, OZ + 2), Color3.fromRGB(108, 76, 48), Enum.Material.WoodPlanks)
part("OfficeBackWall", B, Vector3.new(24, 14, 1.0), CFrame.new(OX, OY + 7, OZ - 7.5), Color3.fromRGB(204, 186, 154), Enum.Material.Plaster)
part("OfficeLeftWall", B, Vector3.new(1.0, 14, 20), CFrame.new(OX - 11.5, OY + 7, OZ + 2), Color3.fromRGB(192, 174, 142), Enum.Material.Plaster)
part("OfficeRightWall", B, Vector3.new(1.0, 14, 20), CFrame.new(OX + 11.5, OY + 7, OZ + 2), Color3.fromRGB(192, 174, 142), Enum.Material.Plaster)
part("OfficeCeiling", B, Vector3.new(24, 0.8, 20), CFrame.new(OX, OY + 14.2, OZ + 2), Color3.fromRGB(88, 62, 42), Enum.Material.WoodPlanks)
-- Side wooden door where Mina bursts in!
part("OfficeDoor", P, Vector3.new(0.4, 8.0, 4.2), CFrame.new(OX + 10.9, OY + 4.0, OZ - 3.2), Color3.fromRGB(96, 58, 34), Enum.Material.WoodPlanks)
part("OfficeKnob", P, Vector3.new(0.35, 0.35, 0.35), CFrame.new(OX + 10.65, OY + 3.8, OZ - 4.7), Color3.fromRGB(224, 178, 64), Enum.Material.Metal)
-- Bookshelf & framed map poster on back wall
part("OfficeShelf", P, Vector3.new(6.5, 8.0, 1.8), CFrame.new(OX - 6.8, OY + 4.0, OZ - 6.1), Color3.fromRGB(88, 56, 34), Enum.Material.WoodPlanks)
for _, r in ipairs({ 1.6, 3.4, 5.2, 7.0 }) do
	part("ShelfBook", P, Vector3.new(5.4, 1.1, 1.2), CFrame.new(OX - 6.8, OY + r, OZ - 5.9), Color3.fromRGB(70 + r*18, 92, 128 - r*10), Enum.Material.Fabric)
end
local oPoster = part("OfficeMap", P, Vector3.new(5.8, 3.8, 0.2), CFrame.new(OX + 2.5, OY + 7.2, OZ - 6.9), Color3.fromRGB(238, 224, 188), Enum.Material.SmoothPlastic)
local opGui = Instance.new("SurfaceGui"); opGui.Face = Enum.NormalId.Back; opGui.LightInfluence = 0; opGui.Parent = oPoster
local opTxt = Instance.new("TextLabel"); opTxt.Size = UDim2.new(0.92,0,0.88,0); opTxt.Position = UDim2.new(0.04,0,0.06,0)
opTxt.BackgroundTransparency = 1; opTxt.Font = Enum.Font.GothamBlack; opTxt.TextScaled = true
opTxt.Text = "CLOCK TOWER\nROUTE MAP"; opTxt.TextColor3 = Color3.fromRGB(72, 48, 28); opTxt.Parent = opGui
-- Warm hanging office lamp
local oLamp = part("OfficeLamp", P, Vector3.new(1.8, 1.2, 1.8), CFrame.new(OX, OY + 11.4, OZ - 2.0), Color3.fromRGB(255, 226, 152), Enum.Material.Neon)
local ol = Instance.new("PointLight"); ol.Color = Color3.fromRGB(255, 214, 140); ol.Brightness = 2.0; ol.Range = 28; ol.Shadows = false; ol.Parent = oLamp

-- Real CourierDesk + Brass Compass inside Office!
placeAsset("CourierDesk", "CourierDesk_Hero", P, OX, OZ - 2.2, 90, 3.2, OY)
local compass = Instance.new("Model"); compass.Name = "BrassCompass"
local cBase = part("Ring", compass, Vector3.new(0.25, 1.75, 1.75), CFrame.new(OX, OY + 3.3, OZ - 2.2) * CFrame.Angles(0, 0, math.rad(90)), Color3.fromRGB(218,174,62), Enum.Material.Metal)
cBase.Shape = Enum.PartType.Cylinder
local cDial = part("Dial", compass, Vector3.new(0.28, 1.42, 1.42), cBase.CFrame, Color3.fromRGB(246,238,212), Enum.Material.SmoothPlastic)
cDial.Shape = Enum.PartType.Cylinder
part("Needle", compass, Vector3.new(0.16, 0.16, 1.25), CFrame.new(OX, OY + 3.52, OZ - 2.2), Color3.fromRGB(255,168,42), Enum.Material.Neon)
compass.Parent = D

-- Golden Gear Tooth (shared animated prop between Office & Vault!)
local tooth = placeAsset("BrassGear", "GoldenGearTooth", D, OX + 2.0, OZ - 2.2, 0, 2.2, OY + 3.6)
if tooth then
	for _, d in ipairs(tooth:GetDescendants()) do
		if d:IsA("BasePart") then d.Material = Enum.Material.Metal; d.Color = Color3.fromRGB(255, 212, 64) end
	end
end

-- =========================================================================
-- SET 3: STONE BRIDGE (PROPERLY ORIENTED ALONG Z!), SATCHEL, FLYING PAGES & TOWER DOOR
-- =========================================================================
-- yaw=90 aligns the 24.7-stud bridge span properly along Z (-19.7..-44.3, clear of calendar & tower door!)
local bridge = placeAsset("StoneBridge", "RealStoneBridge", B, 0, -32, 90, 8.2, groundY(0, -32) - 1.2)
local bParts = {}
if bridge then
	for _, d in ipairs(bridge:GetDescendants()) do if d:IsA("BasePart") then table.insert(bParts, d) end end
end
-- Ensure bridge deck bounding box aligns cleanly along Z
if bridge then
	local _, sz = bridge:GetBoundingBox()
	if sz.X > sz.Z then
		bridge:PivotTo(bridge:GetPivot() * CFrame.Angles(0, math.rad(90), 0))
	end
end
-- Visible Mina Satchel prop for gust_catch lunge!
local satchel = part("MinaSatchel", D, Vector3.new(1.5, 1.3, 0.65), CFrame.new(0, -120, 0), Color3.fromRGB(168, 102, 46), Enum.Material.Fabric)
-- 6 Flying Blank Calendar Pages (kept offset cleanly outside camera lens center!)
for i = 1, 6 do
	part("FlyingPage_" .. tostring(i), D, Vector3.new(1.1, 1.4, 0.06), CFrame.new(0, -120, 0), Color3.fromRGB(250, 248, 240), Enum.Material.SmoothPlastic)
end
-- Tower Doorway Iron Bar right at Clock Tower entrance (cobblestone ground — NO grass!)
local gyDoor = groundY(0, -49)
part("TowerIronBar", D, Vector3.new(7.4, 0.78, 0.78), CFrame.new(0, gyDoor + 4.4, -49.2), Color3.fromRGB(64, 68, 76), Enum.Material.Metal)

-- =========================================================================
-- SET 4A: ENCLOSED GEAR VAULT INTERIOR + REAL STEPPED STAIRS (X = -80, Z = 0)
-- =========================================================================
local VX, VZ, VY = -80, 0, 2.0
part("VaultFloor", B, Vector3.new(30, 1.0, 26), CFrame.new(VX, VY - 0.5, VZ + 2), Color3.fromRGB(68, 66, 72), Enum.Material.Cobblestone)
part("VaultBackWall", B, Vector3.new(28, 20, 1.2), CFrame.new(VX, VY + 10, VZ - 8.5), Color3.fromRGB(56, 58, 68), Enum.Material.Slate)
part("VaultLeftWall", B, Vector3.new(1.2, 20, 22), CFrame.new(VX - 13.5, VY + 10, VZ + 2), Color3.fromRGB(50, 52, 62), Enum.Material.Slate)
part("VaultRightWall", B, Vector3.new(1.2, 20, 22), CFrame.new(VX + 13.5, VY + 10, VZ + 2), Color3.fromRGB(50, 52, 62), Enum.Material.Slate)
part("VaultCeiling", B, Vector3.new(28, 1.0, 22), CFrame.new(VX, VY + 20.2, VZ + 2), Color3.fromRGB(44, 46, 54), Enum.Material.Slate)
-- Warm brass sconces so the vault feels cinematic & faces stay bright!
for _, sx in ipairs({ -9, 9 }) do
	local sc = part("VaultSconce", P, Vector3.new(0.9, 1.3, 0.9), CFrame.new(VX + sx, VY + 7.5, VZ - 7.2), Color3.fromRGB(255, 204, 108), Enum.Material.Neon)
	local pl = Instance.new("PointLight"); pl.Color = Color3.fromRGB(255, 198, 100); pl.Brightness = 2.0; pl.Range = 28; pl.Shadows = false; pl.Parent = sc
end
-- 3 Giant Interlocking BrassGears inside the Vault!
local g1 = placeAsset("BrassGear", "MainBrassGear", D, VX - 2.6, VZ - 5.8, 0, 9.8, VY + 3.2)
local g2 = placeAsset("BrassGear", "SideBrassGear", D, VX + 4.4, VZ - 6.0, 0, 7.2, VY + 6.4)
local g3 = placeAsset("BrassGear", "ThirdBrassGear", D, VX + 0.4, VZ - 6.4, 0, 7.6, VY + 10.6)
for _, gm in ipairs({ g1, g2, g3 }) do
	if gm then
		for _, d in ipairs(gm:GetDescendants()) do
			if d:IsA("BasePart") then d.Material = Enum.Material.Metal; d.Color = Color3.fromRGB(224, 178, 68) end
		end
	end
end
-- Real Stepped Stone Staircase (descends from X=VX+10.5, Y=VY+9.6 -> X=VX+4.0, Y=VY+0.0 for Caretaker Orin!)
for step = 0, 8 do
	local sx = VX + 10.5 - step * 0.85
	local sy = VY + (8 - step) * 1.15
	part("Stair_"..step, B, Vector3.new(1.4, sy, 3.6), CFrame.new(sx, sy * 0.5 + VY * 0.5, VZ - 2.2), Color3.fromRGB(92, 86, 80), Enum.Material.Cobblestone)
end

-- =========================================================================
-- SET 4B: HIGH OPEN BELFRY PLATFORM (X = 0, Y = 24.0, Z = -50 — OVERLOOKING TOWN!)
-- =========================================================================
local BY, BZ = 24.0, -50.0
part("BelfryDeck", B, Vector3.new(16.0, 1.0, 11.0), CFrame.new(0, BY - 0.5, BZ), Color3.fromRGB(96, 68, 42), Enum.Material.WoodPlanks)
part("BelfryRailW", B, Vector3.new(0.8, 3.0, 11.0), CFrame.new(-7.6, BY + 1.5, BZ), Color3.fromRGB(78, 76, 80), Enum.Material.Cobblestone)
part("BelfryRailE", B, Vector3.new(0.8, 3.0, 11.0), CFrame.new(7.6, BY + 1.5, BZ), Color3.fromRGB(78, 76, 80), Enum.Material.Cobblestone)
part("BelfryRailFront", B, Vector3.new(16.0, 1.6, 0.8), CFrame.new(0, BY + 0.8, BZ + 5.1), Color3.fromRGB(78, 76, 80), Enum.Material.Cobblestone)
part("BelfryPillarL", B, Vector3.new(1.4, 15.0, 1.4), CFrame.new(-7.2, BY + 7.5, BZ - 4.8), Color3.fromRGB(74, 72, 78), Enum.Material.Cobblestone)
part("BelfryPillarR", B, Vector3.new(1.4, 15.0, 1.4), CFrame.new(7.2, BY + 7.5, BZ - 4.8), Color3.fromRGB(74, 72, 78), Enum.Material.Cobblestone)
part("BelfryBeam", B, Vector3.new(16.4, 1.2, 1.4), CFrame.new(0, BY + 14.5, BZ - 4.8), Color3.fromRGB(82, 56, 36), Enum.Material.WoodPlanks)
-- Real BronzeBell hanging high inside the open belfry!
local bell = placeAsset("BronzeBell", "RealBronzeBell", D, 0, BZ - 1.5, 0, 5.4, BY + 8.0)
if bell then
	for _, d in ipairs(bell:GetDescendants()) do
		if d:IsA("BasePart") then d.Material = Enum.Material.Metal; d.Color = Color3.fromRGB(204, 154, 74) end
	end
end
part("BellRope", D, Vector3.new(0.32, 10.5, 0.32), CFrame.new(0, BY + 5.5, BZ - 0.5), Color3.fromRGB(192, 150, 96), Enum.Material.Fabric)
-- Warm belfry light
local blp = part("BelfryGlow", P, Vector3.new(0.2,0.2,0.2), CFrame.new(0, BY + 8.5, BZ + 2.5), Color3.new(1,1,1), Enum.Material.SmoothPlastic, 1)
local bpl = Instance.new("PointLight"); bpl.Color = Color3.fromRGB(255, 206, 128); bpl.Brightness = 1.8; bpl.Range = 28; bpl.Shadows = false; bpl.Parent = blp

-- =========================================================================
-- CAST: Kite (99366607079990 untouched!), Mina, Orin (CLEAN!), Baker, Kid1, Kid2
-- Zero-upload expressive SurfaceGui Face Cards via classic Weld (NO WeldConstraint!)
-- =========================================================================
local gu = Workspace:WaitForChild("GravityUmbrella")
local kite = gu:WaitForChild("LeadDummy") :: Model
local friend = gu:WaitForChild("Friend") :: Model

local function attachFaceCard(rig: Model, name: string)
	local head = rig:FindFirstChild("Head") :: BasePart?
	if not head then return end
	local old = head:FindFirstChild("V6FaceCard")
	if old then old:Destroy() end
	local card = Instance.new("Part"); card.Name = "V6FaceCard"
	local zOff = (name == "Friend") and -0.76 or -0.64
	card.Size = Vector3.new(1.22, 1.12, 0.05); card.Transparency = 1
	card.CanCollide = false; card.Massless = true
	card.CFrame = head.CFrame * CFrame.new(0, 0, zOff)
	local w = Instance.new("Weld"); w.Part0 = head; w.Part1 = card; w.C0 = CFrame.new(0, 0, zOff); w.Parent = card
	card.Parent = head

	local sg = Instance.new("SurfaceGui"); sg.Name = "FaceGui"
	sg.Face = Enum.NormalId.Front; sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	sg.PixelsPerStud = 180; sg.LightInfluence = 0; sg.Parent = card

	local function box(nm: string, pos: UDim2, sz: UDim2, col: Color3, round: number?)
		local f = Instance.new("Frame"); f.Name = nm; f.Position = pos; f.Size = sz
		f.BackgroundColor3 = col; f.BorderSizePixel = 0
		if round then local c = Instance.new("UICorner"); c.CornerRadius = UDim.new(round, 0); c.Parent = f end
		f.Parent = sg
		return f
	end
	box("EyeL", UDim2.new(0.24,0,0.34,0), UDim2.new(0.14,0,0.20,0), Color3.fromRGB(22,20,24), 1)
	box("EyeR", UDim2.new(0.62,0,0.34,0), UDim2.new(0.14,0,0.20,0), Color3.fromRGB(22,20,24), 1)
	box("BrowL", UDim2.new(0.18,0,0.22,0), UDim2.new(0.26,0,0.07,0), Color3.fromRGB(48,34,26), 1)
	box("BrowR", UDim2.new(0.56,0,0.22,0), UDim2.new(0.26,0,0.07,0), Color3.fromRGB(48,34,26), 1)
	box("Mouth", UDim2.new(0.32,0,0.68,0), UDim2.new(0.36,0,0.10,0), Color3.fromRGB(38,24,22), 1)
	return card
end

local function makeCleanR6(name: string, shirtCol: Color3, sleeveCol: Color3, legCol: Color3, skinCol: Color3, hatKind: string, scaleFactor: number?): Model
	local old = gu:FindFirstChild(name)
	if old then old:Destroy() end
	local m = kite:Clone(); m.Name = name
	-- REMOVE Kite's uniform & hair completely so ZERO red-tie decal remains!
	for _, nm in ipairs({ "TailoredWeatherUniform", "OriginalDummyHair", "OrinCap" }) do
		local c = m:FindFirstChild(nm); if c then c:Destroy() end
	end
	for _, d in ipairs(m:GetDescendants()) do
		if d:IsA("Shirt") or d:IsA("Pants") or d:IsA("ShirtGraphic") or d:IsA("Decal") or d:IsA("Accessory") then
			d:Destroy()
		elseif d:IsA("SpecialMesh") and d.Parent and d.Parent.Name == "Head" then
			d.TextureId = ""
		elseif d:IsA("BasePart") then
			if d.Name == "Torso" then d.Color = shirtCol
			elseif d.Name == "Left Arm" or d.Name == "Right Arm" then d.Color = sleeveCol
			elseif d.Name == "Left Leg" or d.Name == "Right Leg" then d.Color = legCol
			elseif d.Name == "Head" then d.Color = skinCol
			end
		end
	end
	local head = m:FindFirstChild("Head") :: BasePart?
	if head then
		if hatKind == "orin_cap" then
			local cap = part("Cap", m, Vector3.new(1.5, 0.45, 1.5), head.CFrame * CFrame.new(0, 0.65, 0), Color3.fromRGB(52, 46, 38), Enum.Material.Fabric)
			cap.Anchored = false; cap.CanCollide = false; cap.Massless = true
			local w = Instance.new("Weld"); w.Part0 = head; w.Part1 = cap; w.C0 = CFrame.new(0, 0.65, 0); w.Parent = cap
		elseif hatKind == "baker_toque" then
			local hat = part("Toque", m, Vector3.new(1.65, 1.15, 1.65), head.CFrame * CFrame.new(0, 0.95, 0), Color3.fromRGB(250, 248, 244), Enum.Material.Fabric)
			hat.Anchored = false; hat.CanCollide = false; hat.Massless = true
			local w = Instance.new("Weld"); w.Part0 = head; w.Part1 = hat; w.C0 = CFrame.new(0, 0.95, 0); w.Parent = hat
		elseif hatKind == "hair_dark" or hatKind == "hair_brown" then
			local col = (hatKind == "hair_dark") and Color3.fromRGB(48, 38, 32) or Color3.fromRGB(118, 76, 44)
			local h = part("Hair", m, Vector3.new(1.42, 0.48, 1.42), head.CFrame * CFrame.new(0, 0.56, 0.08), col, Enum.Material.SmoothPlastic)
			h.Anchored = false; h.CanCollide = false; h.Massless = true
			local w = Instance.new("Weld"); w.Part0 = head; w.Part1 = h; w.C0 = CFrame.new(0, 0.56, 0.08); w.Parent = h
		end
	end
	if scaleFactor then m:ScaleTo(scaleFactor) end
	m.Parent = gu
	attachFaceCard(m, name)
	return m
end

-- Attach expressive animated face card to Mina (Friend), KEEP Kite's baked approved face untouched!
attachFaceCard(friend, "Friend")
local orin = makeCleanR6("CaretakerOrin", Color3.fromRGB(58, 74, 60), Color3.fromRGB(72, 92, 74), Color3.fromRGB(42, 44, 52), Color3.fromRGB(224, 188, 156), "orin_cap")
local baker = makeCleanR6("TownBaker", Color3.fromRGB(246, 244, 240), Color3.fromRGB(238, 232, 224), Color3.fromRGB(78, 56, 42), Color3.fromRGB(232, 194, 162), "baker_toque")
local kid1 = makeCleanR6("Kid1", Color3.fromRGB(46, 168, 178), Color3.fromRGB(46, 168, 178), Color3.fromRGB(48, 58, 78), Color3.fromRGB(236, 198, 166), "hair_dark", 0.78)
local kid2 = makeCleanR6("Kid2", Color3.fromRGB(242, 196, 56), Color3.fromRGB(242, 196, 56), Color3.fromRGB(58, 62, 76), Color3.fromRGB(214, 168, 134), "hair_brown", 0.76)

-- Orin's warm glowing hand lantern
local lantern = part("OrinLantern", D, Vector3.new(0.75, 1.0, 0.75), CFrame.new(0,-120,0), Color3.fromRGB(255, 214, 112), Enum.Material.Neon)
local ll = Instance.new("PointLight"); ll.Color = Color3.fromRGB(255, 200, 100); ll.Brightness = 1.9; ll.Range = 18; ll.Shadows = false; ll.Parent = lantern

return HttpService:JSONEncode({
	status = "OK_V6_WORLD",
	hasBridge = bridge ~= nil,
	bridgeSize = bridge and (function() local _,s=bridge:GetBoundingBox(); return {math.floor(s.X*10)/10, math.floor(s.Y*10)/10, math.floor(s.Z*10)/10} end)() or {},
	castCount = #gu:GetChildren(),
	hasOrinFace = (orin:FindFirstChild("Head") :: BasePart):FindFirstChild("V6FaceCard") ~= nil,
	hasBakerFace = (baker:FindFirstChild("Head") :: BasePart):FindFirstChild("V6FaceCard") ~= nil,
	hasMinaFace = (friend:FindFirstChild("Head") :: BasePart):FindFirstChild("V6FaceCard") ~= nil,
	orinTieRemoved = orin:FindFirstChild("TailoredWeatherUniform") == nil,
})
