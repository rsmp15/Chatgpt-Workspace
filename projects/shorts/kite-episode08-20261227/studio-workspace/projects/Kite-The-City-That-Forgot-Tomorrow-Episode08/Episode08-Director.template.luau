--!strict
-- Episode08-Director.template.luau
-- Install into StarterPlayer.StarterPlayerScripts.UmbrellaDirector in the NEW Episode 08 .rbxl
-- Preserves exact E06 attribute contract & 12-bit color frame clock for native portrait capture + Harvest.py!

local RunService = game:GetService("RunService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")
local Workspace = game:GetService("Workspace")

local player = Players.LocalPlayer
local cam = Workspace.CurrentCamera
cam.CameraType = Enum.CameraType.Scriptable

-- Standard E06 Director Attributes
local function ensureAttr(name: string, val: any)
	if script:GetAttribute(name) == nil then
		script:SetAttribute(name, val)
	end
end

ensureAttr("DirectorReady", false)
ensureAttr("Start", false)
ensureAttr("StartOffset", 0)
ensureAttr("EndOffset", 105.0)
ensureAttr("PreviewTime", 0)
ensureAttr("StoryTime", 0)
ensureAttr("Recording", false)
ensureAttr("Finished", false)

-- 12-bit RGB frame clock strip (top-left, cropped out during FFmpeg assembly)
local gui = Instance.new("ScreenGui")
gui.Name = "FrameClockGui"
gui.IgnoreGuiInset = true
gui.Parent = player:WaitForChild("PlayerGui")

local clockCells = {}
for i = 0, 11 do
	local f = Instance.new("Frame")
	f.Size = UDim2.fromOffset(8, 8)
	f.Position = UDim2.fromOffset(i * 8, 0)
	f.BorderSizePixel = 0
	f.BackgroundColor3 = Color3.new(0, 0, 0)
	f.Parent = gui
	clockCells[i] = f
end

local function writeFrameClock(frameNum: number)
	local n = math.max(0, math.floor(frameNum))
	for i = 0, 11 do
		local bit = bit32.band(bit32.rshift(n, i), 1)
		clockCells[i].BackgroundColor3 = bit == 1 and Color3.new(1, 1, 1) or Color3.new(0, 0, 0)
	end
end

-- Active set switcher (keeps inactive sets parked in ReplicatedStorage)
local setsFolder = ReplicatedStorage:FindFirstChild("Episode08Sets")
local currentSetName = ""
local function setActiveSet(name: string)
	if not setsFolder or currentSetName == name then return end
	local old = Workspace:FindFirstChild("ActiveEpisode08Set")
	if old then old:Destroy() end
	local tpl = setsFolder:FindFirstChild(name)
	if tpl then
		local clone = tpl:Clone()
		clone.Name = "ActiveEpisode08Set"
		clone.Parent = Workspace
		currentSetName = name
	end
end

-- Placeholder shot schedule (populated after Whisper alignment -> Generate-Episode08-Director.py)
local SHOTS = {
	{ t0 = 0.0,  set = "Set01_BlankSquare",   pos = Vector3.new(0, 4.5, 16),   look = Vector3.new(0, 5.2, -13.5), fov = 52 },
	{ t0 = 10.0, set = "Set02_BakeryAlley",   pos = Vector3.new(4, 3.8, 6),    look = Vector3.new(0, 2.2, -5.2),  fov = 48 },
	{ t0 = 16.0, set = "Set03_CourierPost",   pos = Vector3.new(3.2, 3.6, 5),  look = Vector3.new(0, 2.8, -2.8),  fov = 45 },
	{ t0 = 32.0, set = "Set04_ClockBridge",   pos = Vector3.new(-4, 15, 18),   look = Vector3.new(0, 13, -10),    fov = 52 },
	{ t0 = 48.0, set = "Set05_GearVault",     pos = Vector3.new(5, 6.5, 12),   look = Vector3.new(0, 9.5, -8),    fov = 50 },
	{ t0 = 64.0, set = "Set06_BellPlatform",  pos = Vector3.new(0, 43.5, 14),  look = Vector3.new(0, 45.5, -3),   fov = 54 },
	{ t0 = 92.0, set = "Set07_TomorrowPlaza", pos = Vector3.new(0, 4.2, 14),   look = Vector3.new(0, 5.0, -13.5), fov = 52 },
}

local function applyAt(t: number)
	local active = SHOTS[1]
	for _, s in ipairs(SHOTS) do
		if t >= s.t0 then active = s end
	end
	setActiveSet(active.set)
	cam.FieldOfView = active.fov
	cam.CFrame = CFrame.lookAt(active.pos, active.look)
	script:SetAttribute("StoryTime", t)
	writeFrameClock(math.floor(t * 30 + 0.5))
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
		local tEnd = tonumber(script:GetAttribute("EndOffset")) or 105.0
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
