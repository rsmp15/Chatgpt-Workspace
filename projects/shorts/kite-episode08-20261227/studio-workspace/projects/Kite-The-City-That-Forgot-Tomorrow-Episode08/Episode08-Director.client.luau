--!strict
-- Episode08-Director.client.luau (auto-generated from actual Whisper/Kokoro voice-timeline.json)
-- Duration: 111.067s (29 purposeful shots across 7 distinct native sets)

local RunService = game:GetService("RunService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")
local Workspace = game:GetService("Workspace")
local Lighting = game:GetService("Lighting")

local player = Players.LocalPlayer
local cam = Workspace.CurrentCamera
cam.CameraType = Enum.CameraType.Scriptable

local function ensureAttr(name: string, val: any)
	if script:GetAttribute(name) == nil then script:SetAttribute(name, val) end
end
ensureAttr("DirectorReady", false)
ensureAttr("Start", false)
ensureAttr("StartOffset", 0)
ensureAttr("EndOffset", 111.067)
ensureAttr("PreviewTime", 0)
ensureAttr("StoryTime", 0)
ensureAttr("Recording", false)
ensureAttr("Finished", false)

-- 12-bit binary frame clock (top-left, cropped during FFmpeg assembly)
local gui = player:WaitForChild("PlayerGui"):FindFirstChild("FrameClockGui")
if gui then gui:Destroy() end
gui = Instance.new("ScreenGui")
gui.Name = "FrameClockGui"
gui.IgnoreGuiInset = true
gui.ResetOnSpawn = false
gui.Parent = player.PlayerGui

local cells = {}
for i = 0, 11 do
	local f = Instance.new("Frame")
	f.Size = UDim2.fromOffset(8, 8)
	f.Position = UDim2.fromOffset(i * 8, 0)
	f.BorderSizePixel = 0
	f.BackgroundColor3 = Color3.new(0, 0, 0)
	f.Parent = gui
	cells[i] = f
end

local function writeClock(frameNum: number)
	local n = math.max(0, math.floor(frameNum))
	for i = 0, 11 do
		local b = bit32.band(bit32.rshift(n, i), 1)
		cells[i].BackgroundColor3 = b == 1 and Color3.new(1, 1, 1) or Color3.new(0, 0, 0)
	end
end

local setsFolder = ReplicatedStorage:FindFirstChild("Episode08Sets")
local curSet = ""
local function setActive(name: string)
	if not setsFolder or curSet == name then return end
	local old = Workspace:FindFirstChild("ActiveEpisode08Set")
	if old then old:Destroy() end
	local tpl = setsFolder:FindFirstChild(name)
	if tpl then
		local c = tpl:Clone()
		c.Name = "ActiveEpisode08Set"
		c.Parent = Workspace
		curSet = name
	end
end

local SHOTS = {
	{ t0=0.0, t1=2.539, set="Set01_BlankSquare", p0=Vector3.new(0,6.2,18), p1=Vector3.new(0,5.2,13), l0=Vector3.new(0,5.2,-13.5), l1=Vector3.new(0,5.2,-13.5), fov=54, clock=9.2, bright=2.2, amb=Color3.fromRGB(120,126,138), out=Color3.fromRGB(140,145,155) }, -- wide_blank_calendar
	{ t0=2.539, t1=5.312, set="Set01_BlankSquare", p0=Vector3.new(-4.5,4.8,9), p1=Vector3.new(-3.2,4.6,6.5), l0=Vector3.new(0,4.8,-13.5), l1=Vector3.new(0,5.0,-13.5), fov=44, clock=9.2, bright=2.2, amb=Color3.fromRGB(120,126,138), out=Color3.fromRGB(140,145,155) }, -- push_calendar_shock
	{ t0=5.338, t1=7.907, set="Set01_BlankSquare", p0=Vector3.new(-9,6.0,2.2), p1=Vector3.new(-9,6.1,0.2), l0=Vector3.new(-9,6.2,-5.8), l1=Vector3.new(-9,6.2,-5.8), fov=40, clock=9.5, bright=2.1, amb=Color3.fromRGB(118,124,136), out=Color3.fromRGB(136,142,152) }, -- insert_today_sign
	{ t0=7.907, t1=10.975, set="Set01_BlankSquare", p0=Vector3.new(7.5,7.5,11), p1=Vector3.new(5.5,6.5,8), l0=Vector3.new(-2,4.2,-10), l1=Vector3.new(-2,4.5,-10), fov=50, clock=9.5, bright=2.0, amb=Color3.fromRGB(115,122,135), out=Color3.fromRGB(132,138,148) }, -- wide_quiet_square
	{ t0=11.019, t1=13.477, set="Set02_BakeryAlley", p0=Vector3.new(5.5,4.4,7.5), p1=Vector3.new(3.8,3.8,5.2), l0=Vector3.new(0,2.2,-4.5), l1=Vector3.new(0,2.0,-4.0), fov=50, clock=10.5, bright=2.0, amb=Color3.fromRGB(135,112,92), out=Color3.fromRGB(148,125,105) }, -- bakery_wide
	{ t0=13.477, t1=16.484, set="Set02_BakeryAlley", p0=Vector3.new(-2.2,2.4,2.8), p1=Vector3.new(-1.4,2.2,1.5), l0=Vector3.new(0,0.8,-2.5), l1=Vector3.new(0,0.8,-2.5), fov=42, clock=10.5, bright=2.0, amb=Color3.fromRGB(135,112,92), out=Color3.fromRGB(148,125,105) }, -- empty_flour_sacks
	{ t0=16.51, t1=20.046, set="Set03_CourierPost", p0=Vector3.new(4.8,4.2,6.8), p1=Vector3.new(3.2,3.8,4.8), l0=Vector3.new(0,2.8,-3.0), l1=Vector3.new(0,2.9,-2.8), fov=48, clock=17.2, bright=1.9, amb=Color3.fromRGB(110,95,88), out=Color3.fromRGB(100,88,82) }, -- office_establish
	{ t0=20.046, t1=22.56, set="Set03_CourierPost", p0=Vector3.new(1.6,4.2,0.2), p1=Vector3.new(1.1,3.8,-0.8), l0=Vector3.new(0.6,2.95,-2.8), l1=Vector3.new(0.6,2.95,-2.8), fov=38, clock=17.2, bright=1.9, amb=Color3.fromRGB(110,95,88), out=Color3.fromRGB(100,88,82) }, -- insert_compass_spin
	{ t0=22.6, t1=25.015, set="Set03_CourierPost", p0=Vector3.new(-4.5,3.8,5.5), p1=Vector3.new(-3.2,3.6,4.0), l0=Vector3.new(-0.5,2.8,-2.8), l1=Vector3.new(-0.8,3.0,-2.8), fov=46, clock=17.4, bright=1.8, amb=Color3.fromRGB(108,92,84), out=Color3.fromRGB(96,84,80) }, -- mina_bursts_in
	{ t0=25.015, t1=27.98, set="Set03_CourierPost", p0=Vector3.new(-1.9,3.9,0.2), p1=Vector3.new(-1.3,3.6,-0.8), l0=Vector3.new(-0.8,2.98,-2.8), l1=Vector3.new(-0.8,2.98,-2.8), fov=36, clock=17.4, bright=1.9, amb=Color3.fromRGB(112,96,86), out=Color3.fromRGB(96,84,80) }, -- insert_gear_tooth
	{ t0=28.006, t1=32.807, set="Set03_CourierPost", p0=Vector3.new(0.0,5.0,1.4), p1=Vector3.new(0.0,4.2,0.2), l0=Vector3.new(0.0,2.95,-2.8), l1=Vector3.new(0.0,2.95,-2.8), fov=40, clock=17.8, bright=2.0, amb=Color3.fromRGB(130,104,76), out=Color3.fromRGB(112,92,72) }, -- amber_glow_lock
	{ t0=32.851, t1=35.095, set="Set04_ClockBridge", p0=Vector3.new(-4.6,15.5,22), p1=Vector3.new(-3.4,14.5,14), l0=Vector3.new(0,13.5,-18), l1=Vector3.new(0,14.5,-24), fov=54, clock=21.8, bright=1.3, amb=Color3.fromRGB(55,70,98), out=Color3.fromRGB(62,78,108) }, -- bridge_wide_night
	{ t0=35.095, t1=37.889, set="Set04_ClockBridge", p0=Vector3.new(4.2,13.0,6), p1=Vector3.new(3.5,13.4,-2), l0=Vector3.new(0,13.0,-16), l1=Vector3.new(0,13.0,-24), fov=46, clock=21.8, bright=1.3, amb=Color3.fromRGB(55,70,98), out=Color3.fromRGB(62,78,108) }, -- bridge_low_track
	{ t0=37.931, t1=43.14, set="Set04_ClockBridge", p0=Vector3.new(-6.2,14.0,-8), p1=Vector3.new(-4.8,13.6,-13), l0=Vector3.new(0,13.0,-16), l1=Vector3.new(0,13.2,-16), fov=48, clock=22.0, bright=1.25, amb=Color3.fromRGB(52,68,96), out=Color3.fromRGB(58,74,104) }, -- gust_rail_tension
	{ t0=43.166, t1=48.192, set="Set04_ClockBridge", p0=Vector3.new(3.6,15.2,-21), p1=Vector3.new(2.4,14.6,-24), l0=Vector3.new(0,13.8,-30.5), l1=Vector3.new(0,13.8,-30.5), fov=44, clock=22.2, bright=1.3, amb=Color3.fromRGB(60,72,96), out=Color3.fromRGB(64,78,104) }, -- iron_door_bar
	{ t0=48.232, t1=50.784, set="Set05_GearVault", p0=Vector3.new(6.5,4.5,14), p1=Vector3.new(4.5,8.2,11), l0=Vector3.new(0,8.5,-8), l1=Vector3.new(0,9.8,-8), fov=54, clock=23.0, bright=1.4, amb=Color3.fromRGB(96,78,52), out=Color3.fromRGB(82,66,46) }, -- vault_crane_reveal
	{ t0=50.784, t1=53.885, set="Set05_GearVault", p0=Vector3.new(-3.5,4.0,2.5), p1=Vector3.new(-2.2,3.4,0.2), l0=Vector3.new(0,2.9,-8), l1=Vector3.new(0,2.8,-8), fov=40, clock=23.0, bright=1.5, amb=Color3.fromRGB(108,86,56), out=Color3.fromRGB(88,70,48) }, -- missing_tooth_slot
	{ t0=53.943, t1=58.743, set="Set05_GearVault", p0=Vector3.new(2.6,4.6,2.0), p1=Vector3.new(1.8,3.9,0.0), l0=Vector3.new(0,3.2,-8), l1=Vector3.new(0,4.2,-8), fov=42, clock=23.2, bright=1.75, amb=Color3.fromRGB(128,102,62), out=Color3.fromRGB(104,82,52) }, -- tooth_click_awake
	{ t0=58.769, t1=64.2, set="Set05_GearVault", p0=Vector3.new(-6.5,9.5,8), p1=Vector3.new(-4.5,7.2,5.5), l0=Vector3.new(0,5.2,-4), l1=Vector3.new(0,5.2,-4), fov=48, clock=23.4, bright=1.6, amb=Color3.fromRGB(122,94,58), out=Color3.fromRGB(98,74,48) }, -- orin_lantern_hurry
	{ t0=64.242, t1=66.776, set="Set06_BellPlatform", p0=Vector3.new(8.5,46,15), p1=Vector3.new(5.8,44.8,12), l0=Vector3.new(0,45.2,-3), l1=Vector3.new(0,45.8,-3), fov=56, clock=23.8, bright=1.4, amb=Color3.fromRGB(66,76,108), out=Color3.fromRGB(68,78,112) }, -- belfry_wide_city
	{ t0=66.776, t1=69.89, set="Set06_BellPlatform", p0=Vector3.new(-4.5,43.2,8.5), p1=Vector3.new(-3.2,42.8,6.2), l0=Vector3.new(0,46.5,-3), l1=Vector3.new(0,47.0,-3), fov=48, clock=23.8, bright=1.4, amb=Color3.fromRGB(66,76,108), out=Color3.fromRGB(68,78,112) }, -- bell_low_tension
	{ t0=69.918, t1=76.594, set="Set06_BellPlatform", p0=Vector3.new(-1.0,43.2,6.2), p1=Vector3.new(-1.8,42.8,4.6), l0=Vector3.new(-3.0,42.2,1.5), l1=Vector3.new(-3.0,42.2,1.5), fov=40, clock=23.9, bright=1.5, amb=Color3.fromRGB(118,92,68), out=Color3.fromRGB(84,78,96) }, -- orin_lantern_confession
	{ t0=76.634, t1=81.724, set="Set06_BellPlatform", p0=Vector3.new(6.0,49.0,8.0), p1=Vector3.new(4.5,47.5,5.0), l0=Vector3.new(-4,40.5,-18), l1=Vector3.new(-6,39.5,-24), fov=54, clock=23.9, bright=1.3, amb=Color3.fromRGB(58,68,98), out=Color3.fromRGB(58,68,98) }, -- overlook_quiet_city
	{ t0=81.766, t1=87.5, set="Set06_BellPlatform", p0=Vector3.new(4.2,44.0,8.8), p1=Vector3.new(2.8,43.8,6.6), l0=Vector3.new(0,44.2,0.5), l1=Vector3.new(0,44.4,0.5), fov=46, clock=23.95, bright=1.55, amb=Color3.fromRGB(108,88,68), out=Color3.fromRGB(82,78,98) }, -- choice_by_rope
	{ t0=87.544, t1=93.267, set="Set06_BellPlatform", p0=Vector3.new(0.0,41.8,9.2), p1=Vector3.new(0.0,42.5,6.8), l0=Vector3.new(0,46.5,-2.5), l1=Vector3.new(0,47.5,-3.0), fov=54, clock=23.98, bright=1.7, amb=Color3.fromRGB(132,104,70), out=Color3.fromRGB(92,86,104) }, -- heroic_rope_pull
	{ t0=93.287, t1=99.297, set="Set06_BellPlatform", p0=Vector3.new(-7.0,45.5,10.5), p1=Vector3.new(-4.2,46.0,12.5), l0=Vector3.new(0,46.8,-3), l1=Vector3.new(0,46.5,-3), fov=56, clock=6.2, bright=2.4, amb=Color3.fromRGB(186,148,96), out=Color3.fromRGB(198,162,110) }, -- golden_chime_flood
	{ t0=99.321, t1=101.992, set="Set07_TomorrowPlaza", p0=Vector3.new(0,5.2,16), p1=Vector3.new(0,5.0,10.5), l0=Vector3.new(0,5.4,-13.5), l1=Vector3.new(0,5.5,-13.5), fov=52, clock=7.2, bright=2.6, amb=Color3.fromRGB(180,156,126), out=Color3.fromRGB(202,178,142) }, -- sunrise_tomorrow_board
	{ t0=101.992, t1=105.213, set="Set07_TomorrowPlaza", p0=Vector3.new(4.8,4.4,6.5), p1=Vector3.new(3.2,4.2,4.2), l0=Vector3.new(0,5.2,-13.5), l1=Vector3.new(0,5.4,-13.5), fov=44, clock=7.2, bright=2.6, amb=Color3.fromRGB(180,156,126), out=Color3.fromRGB(202,178,142) }, -- picnic_chalk_closeup
	{ t0=105.239, t1=111.067, set="Set07_TomorrowPlaza", p0=Vector3.new(4.8,3.0,2.2), p1=Vector3.new(3.4,2.8,0.2), l0=Vector3.new(2.5,0.8,-4.0), l1=Vector3.new(2.5,1.0,-4.0), fov=44, clock=7.5, bright=2.6, amb=Color3.fromRGB(186,162,130), out=Color3.fromRGB(208,184,148) }, -- bread_basket_payoff
}

local function smooth(x: number): number
	local t = math.clamp(x, 0, 1)
	return t * t * (3 - 2 * t)
end

local function applyAt(t: number)
	local s = SHOTS[1]
	for _, item in ipairs(SHOTS) do
		if t >= item.t0 then s = item end
	end
	setActive(s.set)
	local k = smooth((t - s.t0) / math.max(0.1, s.t1 - s.t0))
	local pos = s.p0:Lerp(s.p1, k)
	local look = s.l0:Lerp(s.l1, k)
	cam.FieldOfView = s.fov
	cam.CFrame = CFrame.lookAt(pos, look)
	Lighting.ClockTime = s.clock
	Lighting.Brightness = s.bright
	Lighting.Ambient = s.amb
	Lighting.OutdoorAmbient = s.out
	-- Subtle prop life: spin MainGear when active in GearVault
	local active = Workspace:FindFirstChild("ActiveEpisode08Set")
	if active then
		local gear = active:FindFirstChild("MainGear")
		if gear and gear:IsA("BasePart") and t > 54.0 then
			gear.CFrame = gear.CFrame * CFrame.Angles(0.015, 0, 0)
		end
		local bell = active:FindFirstChild("BronzeBell")
		if bell and bell:IsA("BasePart") and t > 89.0 then
			local sw = math.sin((t - 89.0) * 3.8) * 0.35
			bell.CFrame = CFrame.new(0, 47.5, -3) * CFrame.Angles(0, 0, sw)
		end
	end
	script:SetAttribute("StoryTime", t)
	writeClock(math.floor(t * 30 + 0.5))
end

script:SetAttribute("DirectorReady", true)
applyAt(tonumber(script:GetAttribute("PreviewTime")) or 0)

local running = false
local startWall = 0
RunService.RenderStepped:Connect(function()
	if script:GetAttribute("Start") and not running then
		running = true
		startWall = os.clock()
		script:SetAttribute("Finished", false)
	end
	if running then
		local t0 = tonumber(script:GetAttribute("StartOffset")) or 0
		local tEnd = tonumber(script:GetAttribute("EndOffset")) or 111.067
		local cur = t0 + (os.clock() - startWall)
		if cur >= tEnd then
			applyAt(tEnd)
			running = false
			script:SetAttribute("Finished", true)
			script:SetAttribute("Start", false)
		else
			applyAt(cur)
		end
	end
end)
