--!strict
-- Episode08-Director-V2.client.luau (52 purposeful cuts, 7 rich sets, locked Kite + Friend + 2 articulated birds!)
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

-- Locate locked cast rigs inside GravityUmbrella
local gu = Workspace:FindFirstChild("GravityUmbrella")
local kite = gu and gu:FindFirstChild("LeadDummy")
local friend = gu and gu:FindFirstChild("Friend")

local function placeRig(rig: Instance?, pos: Vector3, yaw: number)
	if not rig or not rig:IsA("Model") then return end
	local cf = CFrame.new(pos) * CFrame.Angles(0, yaw, 0)
	rig:PivotTo(cf)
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
	{ t0=0.0, t1=1.841, set="Set01_BlankSquare", p0=Vector3.new(0,6.2,15.5), p1=Vector3.new(0,5.6,12.2), l0=Vector3.new(0,5.2,-13.5), l1=Vector3.new(0,5.5,-13.5), kp=Vector3.new(-2.2,3.0,-2.5), fp=Vector3.new(2.2,3.0,-2.5), kry=0.15, fry=-0.15, fov=54, clock=9.4, bright=2.5, amb=Color3.fromRGB(150,156,168), out=Color3.fromRGB(168,174,186) },
	{ t0=1.841, t1=3.561, set="Set01_BlankSquare", p0=Vector3.new(-4.2,5.2,5.5), p1=Vector3.new(-3.0,5.0,3.8), l0=Vector3.new(-2.0,4.4,-2.5), l1=Vector3.new(-2.0,4.5,-2.5), kp=Vector3.new(-2.2,3.0,-2.5), fp=Vector3.new(2.2,3.0,-2.5), kry=0.15, fry=-0.15, fov=44, clock=9.4, bright=2.5, amb=Color3.fromRGB(150,156,168), out=Color3.fromRGB(168,174,186) },
	{ t0=3.561, t1=5.282, set="Set01_BlankSquare", p0=Vector3.new(0.8,14.2,-1.5), p1=Vector3.new(1.4,13.8,-3.5), l0=Vector3.new(0,13.0,-10.5), l1=Vector3.new(0.5,13.2,-10.5), kp=Vector3.new(-2.2,3.0,-2.5), fp=Vector3.new(2.2,3.0,-2.5), kry=0.15, fry=-0.15, fov=52, clock=9.4, bright=2.5, amb=Color3.fromRGB(150,156,168), out=Color3.fromRGB(168,174,186) },
	{ t0=5.338, t1=7.224, set="Set01_BlankSquare", p0=Vector3.new(-8.5,6.6,1.8), p1=Vector3.new(-8.5,6.6,-0.2), l0=Vector3.new(-8.5,6.5,-5.5), l1=Vector3.new(-8.5,6.5,-5.5), kp=Vector3.new(-2.2,3.0,-2.5), fp=Vector3.new(2.2,3.0,-2.5), kry=0.1, fry=-0.1, fov=40, clock=9.6, bright=2.5, amb=Color3.fromRGB(150,156,168), out=Color3.fromRGB(168,174,186) },
	{ t0=7.224, t1=9.11, set="Set01_BlankSquare", p0=Vector3.new(5.8,5.2,6.2), p1=Vector3.new(4.2,4.8,4.2), l0=Vector3.new(2.2,4.3,-2.5), l1=Vector3.new(2.2,4.4,-2.5), kp=Vector3.new(-2.2,3.0,-2.5), fp=Vector3.new(2.2,3.0,-2.5), kry=0.1, fry=-0.1, fov=44, clock=9.6, bright=2.5, amb=Color3.fromRGB(150,156,168), out=Color3.fromRGB(168,174,186) },
	{ t0=9.11, t1=10.995, set="Set01_BlankSquare", p0=Vector3.new(0,6.8,11.5), p1=Vector3.new(0,5.8,8.8), l0=Vector3.new(0,5.8,-13.5), l1=Vector3.new(0,6.0,-13.5), kp=Vector3.new(-2.2,3.0,-2.5), fp=Vector3.new(2.2,3.0,-2.5), kry=0.1, fry=-0.1, fov=52, clock=9.6, bright=2.5, amb=Color3.fromRGB(150,156,168), out=Color3.fromRGB(168,174,186) },
	{ t0=11.019, t1=12.831, set="Set02_BakeryAlley", p0=Vector3.new(5.5,4.8,9.2), p1=Vector3.new(3.8,4.4,7.0), l0=Vector3.new(0,2.8,-4.2), l1=Vector3.new(0,2.9,-4.2), kp=Vector3.new(-2.2,3.0,-0.8), fp=Vector3.new(2.2,3.0,-0.8), kry=0.2, fry=-0.2, fov=52, clock=10.6, bright=2.4, amb=Color3.fromRGB(165,138,114), out=Color3.fromRGB(182,155,130) },
	{ t0=12.831, t1=14.643, set="Set02_BakeryAlley", p0=Vector3.new(-2.6,3.2,3.8), p1=Vector3.new(-1.8,2.8,2.4), l0=Vector3.new(-0.5,1.2,-1.6), l1=Vector3.new(0.0,1.0,-1.6), kp=Vector3.new(-2.2,3.0,-0.8), fp=Vector3.new(2.2,3.0,-0.8), kry=0.2, fry=-0.2, fov=42, clock=10.6, bright=2.4, amb=Color3.fromRGB(165,138,114), out=Color3.fromRGB(182,155,130) },
	{ t0=14.643, t1=16.454, set="Set02_BakeryAlley", p0=Vector3.new(0,4.6,7.6), p1=Vector3.new(0,4.2,5.4), l0=Vector3.new(0,3.8,-4.2), l1=Vector3.new(0,4.0,-4.2), kp=Vector3.new(-2.2,3.0,-0.8), fp=Vector3.new(2.2,3.0,-0.8), kry=0.2, fry=-0.2, fov=48, clock=10.6, bright=2.4, amb=Color3.fromRGB(165,138,114), out=Color3.fromRGB(182,155,130) },
	{ t0=16.51, t1=18.527, set="Set03_CourierPost", p0=Vector3.new(4.8,4.6,7.8), p1=Vector3.new(3.4,4.2,5.8), l0=Vector3.new(0,3.2,-3.0), l1=Vector3.new(0,3.2,-3.0), kp=Vector3.new(-2.6,3.0,-0.6), fp=Vector3.new(2.8,3.0,-0.6), kry=0.25, fry=-0.25, fov=50, clock=15.8, bright=2.3, amb=Color3.fromRGB(156,136,118), out=Color3.fromRGB(148,130,114) },
	{ t0=18.527, t1=20.543, set="Set03_CourierPost", p0=Vector3.new(2.2,4.4,0.8), p1=Vector3.new(1.4,4.0,-0.4), l0=Vector3.new(0.75,2.95,-2.9), l1=Vector3.new(0.75,2.95,-2.9), kp=Vector3.new(-2.6,3.0,-0.6), fp=Vector3.new(2.8,3.0,-0.6), kry=0.25, fry=-0.25, fov=38, clock=15.8, bright=2.3, amb=Color3.fromRGB(156,136,118), out=Color3.fromRGB(148,130,114) },
	{ t0=20.543, t1=22.56, set="Set03_CourierPost", p0=Vector3.new(-2.4,4.4,3.4), p1=Vector3.new(-1.6,4.2,2.0), l0=Vector3.new(0,5.6,-9.0), l1=Vector3.new(0,5.8,-9.0), kp=Vector3.new(-2.6,3.0,-0.6), fp=Vector3.new(2.8,3.0,-0.6), kry=0.25, fry=-0.25, fov=48, clock=15.8, bright=2.3, amb=Color3.fromRGB(156,136,118), out=Color3.fromRGB(148,130,114) },
	{ t0=22.6, t1=24.383, set="Set03_CourierPost", p0=Vector3.new(5.2,4.2,5.2), p1=Vector3.new(3.8,4.0,3.8), l0=Vector3.new(2.4,4.0,-0.6), l1=Vector3.new(2.4,4.0,-0.6), kp=Vector3.new(-2.6,3.0,-0.6), fp=Vector3.new(2.4,3.0,-0.6), kry=0.3, fry=-0.3, fov=44, clock=15.8, bright=2.3, amb=Color3.fromRGB(156,136,118), out=Color3.fromRGB(148,130,114) },
	{ t0=24.383, t1=26.167, set="Set03_CourierPost", p0=Vector3.new(-1.8,4.0,0.8), p1=Vector3.new(-1.2,3.8,-0.4), l0=Vector3.new(-0.75,2.98,-2.9), l1=Vector3.new(-0.75,2.98,-2.9), kp=Vector3.new(-2.6,3.0,-0.6), fp=Vector3.new(2.4,3.0,-0.6), kry=0.3, fry=-0.3, fov=36, clock=15.8, bright=2.3, amb=Color3.fromRGB(156,136,118), out=Color3.fromRGB(148,130,114) },
	{ t0=26.167, t1=27.95, set="Set03_CourierPost", p0=Vector3.new(-4.2,4.0,4.8), p1=Vector3.new(-3.0,3.8,3.2), l0=Vector3.new(0,3.4,-1.8), l1=Vector3.new(0,3.4,-1.8), kp=Vector3.new(-2.6,3.0,-0.6), fp=Vector3.new(2.4,3.0,-0.6), kry=0.3, fry=-0.3, fov=48, clock=15.8, bright=2.3, amb=Color3.fromRGB(156,136,118), out=Color3.fromRGB(148,130,114) },
	{ t0=28.006, t1=30.416, set="Set03_CourierPost", p0=Vector3.new(0,5.2,1.8), p1=Vector3.new(0,4.4,0.4), l0=Vector3.new(0,2.95,-2.9), l1=Vector3.new(0,2.95,-2.9), kp=Vector3.new(-2.6,3.0,-0.6), fp=Vector3.new(2.6,3.0,-0.6), kry=0.35, fry=-0.35, fov=40, clock=16.0, bright=2.4, amb=Color3.fromRGB(156,136,118), out=Color3.fromRGB(148,130,114) },
	{ t0=30.416, t1=32.827, set="Set03_CourierPost", p0=Vector3.new(0,4.4,6.2), p1=Vector3.new(0,4.2,4.4), l0=Vector3.new(0,3.8,-1.5), l1=Vector3.new(0,3.8,-1.5), kp=Vector3.new(-2.6,3.0,-0.6), fp=Vector3.new(2.6,3.0,-0.6), kry=0.35, fry=-0.35, fov=48, clock=16.0, bright=2.4, amb=Color3.fromRGB(156,136,118), out=Color3.fromRGB(148,130,114) },
	{ t0=32.851, t1=34.52, set="Set04_ClockBridge", p0=Vector3.new(-4.2,16.2,20.0), p1=Vector3.new(-3.0,15.4,13.0), l0=Vector3.new(0,15.5,-28.0), l1=Vector3.new(0,16.5,-32.0), kp=Vector3.new(-1.8,13.6,-6.0), fp=Vector3.new(1.8,13.6,-6.0), kry=0.0, fry=0.0, fov=54, clock=20.2, bright=2.1, amb=Color3.fromRGB(118,138,176), out=Color3.fromRGB(132,152,190) },
	{ t0=34.52, t1=36.19, set="Set04_ClockBridge", p0=Vector3.new(3.8,15.6,6.0), p1=Vector3.new(2.8,15.2,-2.0), l0=Vector3.new(0,14.5,-18.0), l1=Vector3.new(0,14.5,-24.0), kp=Vector3.new(-1.8,13.6,-6.0), fp=Vector3.new(1.8,13.6,-6.0), kry=0.0, fry=0.0, fov=50, clock=20.2, bright=2.1, amb=Color3.fromRGB(118,138,176), out=Color3.fromRGB(132,152,190) },
	{ t0=36.19, t1=37.859, set="Set04_ClockBridge", p0=Vector3.new(0,24.5,4.0), p1=Vector3.new(0,23.0,-4.0), l0=Vector3.new(0,24.0,-30.0), l1=Vector3.new(0,25.5,-32.0), kp=Vector3.new(-1.8,13.6,-6.0), fp=Vector3.new(1.8,13.6,-6.0), kry=0.0, fry=0.0, fov=52, clock=20.2, bright=2.1, amb=Color3.fromRGB(118,138,176), out=Color3.fromRGB(132,152,190) },
	{ t0=37.931, t1=40.521, set="Set04_ClockBridge", p0=Vector3.new(-4.8,15.6,-4.0), p1=Vector3.new(-3.6,15.2,-7.0), l0=Vector3.new(0,14.0,-14.0), l1=Vector3.new(0,14.2,-14.0), kp=Vector3.new(-1.6,13.6,-14.0), fp=Vector3.new(1.6,13.6,-14.0), kry=0.4, fry=-0.4, fov=48, clock=20.2, bright=2.1, amb=Color3.fromRGB(118,138,176), out=Color3.fromRGB(132,152,190) },
	{ t0=40.521, t1=43.11, set="Set04_ClockBridge", p0=Vector3.new(4.2,15.2,-6.0), p1=Vector3.new(3.2,15.0,-9.0), l0=Vector3.new(0,14.2,-14.0), l1=Vector3.new(0,14.2,-14.0), kp=Vector3.new(-1.6,13.6,-14.0), fp=Vector3.new(1.6,13.6,-14.0), kry=0.4, fry=-0.4, fov=46, clock=20.2, bright=2.1, amb=Color3.fromRGB(118,138,176), out=Color3.fromRGB(132,152,190) },
	{ t0=43.166, t1=45.679, set="Set04_ClockBridge", p0=Vector3.new(3.6,16.5,-20.0), p1=Vector3.new(2.4,15.8,-23.5), l0=Vector3.new(0,14.2,-32.5), l1=Vector3.new(0,14.2,-32.5), kp=Vector3.new(-1.8,13.6,-28.0), fp=Vector3.new(1.8,13.6,-28.0), kry=0.1, fry=-0.1, fov=48, clock=20.2, bright=2.2, amb=Color3.fromRGB(118,138,176), out=Color3.fromRGB(132,152,190) },
	{ t0=45.679, t1=48.192, set="Set04_ClockBridge", p0=Vector3.new(0,27.5,-12.0), p1=Vector3.new(0,27.8,-16.5), l0=Vector3.new(0,28.0,-32.7), l1=Vector3.new(0,28.0,-32.7), kp=Vector3.new(-1.8,13.6,-28.0), fp=Vector3.new(1.8,13.6,-28.0), kry=0.1, fry=-0.1, fov=42, clock=20.2, bright=2.2, amb=Color3.fromRGB(118,138,176), out=Color3.fromRGB(132,152,190) },
	{ t0=48.232, t1=50.106, set="Set05_GearVault", p0=Vector3.new(6.8,6.2,16.0), p1=Vector3.new(4.8,8.2,13.0), l0=Vector3.new(0,9.5,-8.0), l1=Vector3.new(0,10.2,-8.0), kp=Vector3.new(-2.4,3.0,0.0), fp=Vector3.new(2.4,3.0,0.0), kry=0.2, fry=-0.2, fov=54, clock=14.0, bright=2.6, amb=Color3.fromRGB(158,130,88), out=Color3.fromRGB(148,122,84) },
	{ t0=50.106, t1=51.981, set="Set05_GearVault", p0=Vector3.new(-4.2,4.8,4.5), p1=Vector3.new(-2.8,4.0,2.0), l0=Vector3.new(0,3.0,-8.0), l1=Vector3.new(0,3.0,-8.0), kp=Vector3.new(-2.4,3.0,0.0), fp=Vector3.new(2.4,3.0,0.0), kry=0.2, fry=-0.2, fov=42, clock=14.0, bright=2.6, amb=Color3.fromRGB(158,130,88), out=Color3.fromRGB(148,122,84) },
	{ t0=51.981, t1=53.855, set="Set05_GearVault", p0=Vector3.new(0,5.2,12.0), p1=Vector3.new(0,6.2,9.5), l0=Vector3.new(0,8.5,-8.0), l1=Vector3.new(0,9.2,-8.0), kp=Vector3.new(-2.4,3.0,0.0), fp=Vector3.new(2.4,3.0,0.0), kry=0.2, fry=-0.2, fov=52, clock=14.0, bright=2.6, amb=Color3.fromRGB(158,130,88), out=Color3.fromRGB(148,122,84) },
	{ t0=53.943, t1=56.328, set="Set05_GearVault", p0=Vector3.new(3.8,4.6,3.2), p1=Vector3.new(2.4,4.2,1.4), l0=Vector3.new(0,3.2,-8.0), l1=Vector3.new(0,3.5,-8.0), kp=Vector3.new(-2.4,3.0,-2.0), fp=Vector3.new(2.4,3.0,-2.0), kry=0.15, fry=-0.15, fov=44, clock=14.0, bright=2.8, amb=Color3.fromRGB(158,130,88), out=Color3.fromRGB(148,122,84) },
	{ t0=56.328, t1=58.713, set="Set05_GearVault", p0=Vector3.new(0,7.2,14.0), p1=Vector3.new(0,8.0,11.2), l0=Vector3.new(0,9.8,-8.0), l1=Vector3.new(0,9.8,-8.0), kp=Vector3.new(-2.4,3.0,-2.0), fp=Vector3.new(2.4,3.0,-2.0), kry=0.15, fry=-0.15, fov=54, clock=14.0, bright=2.8, amb=Color3.fromRGB(158,130,88), out=Color3.fromRGB(148,122,84) },
	{ t0=58.769, t1=61.469, set="Set05_GearVault", p0=Vector3.new(-6.8,6.5,9.5), p1=Vector3.new(-5.0,5.8,7.0), l0=Vector3.new(-4.0,3.8,1.5), l1=Vector3.new(-4.5,3.8,1.5), kp=Vector3.new(-1.2,3.0,1.5), fp=Vector3.new(2.2,3.0,1.5), kry=0.6, fry=-0.5, fov=50, clock=14.0, bright=2.6, amb=Color3.fromRGB(158,130,88), out=Color3.fromRGB(148,122,84) },
	{ t0=61.469, t1=64.17, set="Set05_GearVault", p0=Vector3.new(-4.5,4.8,5.8), p1=Vector3.new(-3.8,4.6,4.2), l0=Vector3.new(-5.5,3.6,1.5), l1=Vector3.new(-5.5,3.6,1.5), kp=Vector3.new(-1.2,3.0,1.5), fp=Vector3.new(2.2,3.0,1.5), kry=0.6, fry=-0.5, fov=42, clock=14.0, bright=2.6, amb=Color3.fromRGB(158,130,88), out=Color3.fromRGB(148,122,84) },
	{ t0=64.242, t1=66.105, set="Set06_BellPlatform", p0=Vector3.new(9.2,46.8,15.5), p1=Vector3.new(6.8,45.8,12.8), l0=Vector3.new(0,45.8,-3.0), l1=Vector3.new(0,46.2,-3.0), kp=Vector3.new(-2.0,43.6,3.2), fp=Vector3.new(2.0,43.6,3.2), kry=0.15, fry=-0.15, fov=56, clock=20.5, bright=2.3, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=66.105, t1=67.967, set="Set06_BellPlatform", p0=Vector3.new(-5.2,44.2,9.5), p1=Vector3.new(-3.8,44.0,7.2), l0=Vector3.new(0,47.0,-3.0), l1=Vector3.new(0,47.4,-3.0), kp=Vector3.new(-2.0,43.6,3.2), fp=Vector3.new(2.0,43.6,3.2), kry=0.15, fry=-0.15, fov=48, clock=20.5, bright=2.3, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=67.967, t1=69.83, set="Set06_BellPlatform", p0=Vector3.new(0,51.0,6.0), p1=Vector3.new(0,50.2,2.5), l0=Vector3.new(0,49.5,-10.5), l1=Vector3.new(1.0,49.8,-10.5), kp=Vector3.new(-2.0,43.6,3.2), fp=Vector3.new(2.0,43.6,3.2), kry=0.15, fry=-0.15, fov=52, clock=20.5, bright=2.3, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=69.918, t1=72.117, set="Set06_BellPlatform", p0=Vector3.new(-0.6,43.8,7.2), p1=Vector3.new(-1.6,43.4,5.4), l0=Vector3.new(-3.2,42.2,1.4), l1=Vector3.new(-3.2,42.2,1.4), kp=Vector3.new(-2.0,43.6,3.2), fp=Vector3.new(2.0,43.6,3.2), kry=0.25, fry=-0.25, fov=40, clock=20.5, bright=2.3, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=72.117, t1=74.316, set="Set06_BellPlatform", p0=Vector3.new(4.4,44.8,7.8), p1=Vector3.new(3.2,44.6,6.0), l0=Vector3.new(-2.0,44.0,3.2), l1=Vector3.new(-2.0,44.0,3.2), kp=Vector3.new(-2.0,43.6,3.2), fp=Vector3.new(2.0,43.6,3.2), kry=0.25, fry=-0.25, fov=46, clock=20.5, bright=2.3, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=74.316, t1=76.514, set="Set06_BellPlatform", p0=Vector3.new(-5.8,44.0,6.5), p1=Vector3.new(-4.4,43.6,4.8), l0=Vector3.new(2.0,44.0,3.2), l1=Vector3.new(2.0,44.0,3.2), kp=Vector3.new(-2.0,43.6,3.2), fp=Vector3.new(2.0,43.6,3.2), kry=0.25, fry=-0.25, fov=44, clock=20.5, bright=2.3, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=76.634, t1=79.164, set="Set06_BellPlatform", p0=Vector3.new(7.5,48.0,12.0), p1=Vector3.new(5.8,47.0,9.5), l0=Vector3.new(0,44.2,1.0), l1=Vector3.new(0,44.0,1.0), kp=Vector3.new(-2.0,43.6,3.2), fp=Vector3.new(2.0,43.6,3.2), kry=0.2, fry=-0.2, fov=54, clock=20.5, bright=2.2, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=79.164, t1=81.694, set="Set06_BellPlatform", p0=Vector3.new(-6.5,47.0,11.0), p1=Vector3.new(-4.8,46.2,8.8), l0=Vector3.new(0,45.8,-3.0), l1=Vector3.new(0,46.2,-3.0), kp=Vector3.new(-2.0,43.6,3.2), fp=Vector3.new(2.0,43.6,3.2), kry=0.2, fry=-0.2, fov=50, clock=20.5, bright=2.2, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=81.766, t1=84.603, set="Set06_BellPlatform", p0=Vector3.new(4.8,44.6,9.2), p1=Vector3.new(3.4,44.4,7.2), l0=Vector3.new(0,44.6,0.8), l1=Vector3.new(0,44.8,0.8), kp=Vector3.new(-1.8,43.6,2.4), fp=Vector3.new(1.8,43.6,2.4), kry=0.35, fry=-0.35, fov=48, clock=20.5, bright=2.3, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=84.603, t1=87.44, set="Set06_BellPlatform", p0=Vector3.new(-3.8,44.4,8.4), p1=Vector3.new(-2.6,44.2,6.4), l0=Vector3.new(2.0,44.6,3.2), l1=Vector3.new(2.0,44.6,3.2), kp=Vector3.new(-1.8,43.6,2.4), fp=Vector3.new(1.8,43.6,2.4), kry=0.35, fry=-0.35, fov=44, clock=20.5, bright=2.3, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=87.544, t1=89.418, set="Set06_BellPlatform", p0=Vector3.new(0.0,42.2,9.8), p1=Vector3.new(0.0,42.8,7.6), l0=Vector3.new(0,47.2,-3.0), l1=Vector3.new(0,48.0,-3.0), kp=Vector3.new(-1.4,43.6,1.4), fp=Vector3.new(1.4,43.6,1.4), kry=0.45, fry=-0.45, fov=54, clock=20.8, bright=2.5, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=89.418, t1=91.293, set="Set06_BellPlatform", p0=Vector3.new(5.8,44.0,7.5), p1=Vector3.new(4.2,44.2,5.5), l0=Vector3.new(0,45.2,0.8), l1=Vector3.new(0,45.6,0.8), kp=Vector3.new(-1.4,43.6,1.4), fp=Vector3.new(1.4,43.6,1.4), kry=0.45, fry=-0.45, fov=48, clock=20.8, bright=2.5, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=91.293, t1=93.167, set="Set06_BellPlatform", p0=Vector3.new(-5.8,46.8,8.0), p1=Vector3.new(-4.4,47.4,6.0), l0=Vector3.new(0,47.6,-3.0), l1=Vector3.new(0,48.0,-3.0), kp=Vector3.new(-1.4,43.6,1.4), fp=Vector3.new(1.4,43.6,1.4), kry=0.45, fry=-0.45, fov=50, clock=20.8, bright=2.5, amb=Color3.fromRGB(128,142,178), out=Color3.fromRGB(138,154,192) },
	{ t0=93.287, t1=95.264, set="Set06_BellPlatform", p0=Vector3.new(-7.8,46.2,11.2), p1=Vector3.new(-5.2,46.8,12.8), l0=Vector3.new(0,47.6,-3.0), l1=Vector3.new(0,47.2,-3.0), kp=Vector3.new(-2.0,43.6,3.2), fp=Vector3.new(2.0,43.6,3.2), kry=0.15, fry=-0.15, fov=56, clock=6.4, bright=2.7, amb=Color3.fromRGB(196,170,136), out=Color3.fromRGB(216,190,154) },
	{ t0=95.264, t1=97.24, set="Set06_BellPlatform", p0=Vector3.new(7.8,46.2,11.2), p1=Vector3.new(5.2,46.8,12.8), l0=Vector3.new(0,47.6,-3.0), l1=Vector3.new(0,47.2,-3.0), kp=Vector3.new(-2.0,43.6,3.2), fp=Vector3.new(2.0,43.6,3.2), kry=0.15, fry=-0.15, fov=56, clock=6.4, bright=2.7, amb=Color3.fromRGB(196,170,136), out=Color3.fromRGB(216,190,154) },
	{ t0=97.24, t1=99.217, set="Set06_BellPlatform", p0=Vector3.new(0,48.0,14.5), p1=Vector3.new(0,47.0,12.0), l0=Vector3.new(0,46.8,-3.0), l1=Vector3.new(0,46.6,-3.0), kp=Vector3.new(-2.0,43.6,3.2), fp=Vector3.new(2.0,43.6,3.2), kry=0.15, fry=-0.15, fov=58, clock=6.4, bright=2.7, amb=Color3.fromRGB(196,170,136), out=Color3.fromRGB(216,190,154) },
	{ t0=99.321, t1=101.275, set="Set07_TomorrowPlaza", p0=Vector3.new(0,5.8,16.5), p1=Vector3.new(0,5.4,12.0), l0=Vector3.new(0,6.2,-13.5), l1=Vector3.new(0,6.2,-13.5), kp=Vector3.new(-2.4,3.0,-2.0), fp=Vector3.new(2.4,3.0,-2.0), kry=0.15, fry=-0.15, fov=54, clock=7.4, bright=2.7, amb=Color3.fromRGB(196,170,136), out=Color3.fromRGB(216,190,154) },
	{ t0=101.275, t1=103.229, set="Set07_TomorrowPlaza", p0=Vector3.new(4.8,4.8,6.2), p1=Vector3.new(3.4,4.6,4.2), l0=Vector3.new(0,6.2,-13.5), l1=Vector3.new(0,6.2,-13.5), kp=Vector3.new(-2.4,3.0,-2.0), fp=Vector3.new(2.4,3.0,-2.0), kry=0.15, fry=-0.15, fov=44, clock=7.4, bright=2.7, amb=Color3.fromRGB(196,170,136), out=Color3.fromRGB(216,190,154) },
	{ t0=103.229, t1=105.183, set="Set07_TomorrowPlaza", p0=Vector3.new(-1.0,13.8,-0.5), p1=Vector3.new(1.2,13.4,-2.5), l0=Vector3.new(0,12.6,-9.5), l1=Vector3.new(0.5,12.8,-9.8), kp=Vector3.new(-2.4,3.0,-2.0), fp=Vector3.new(2.4,3.0,-2.0), kry=0.15, fry=-0.15, fov=52, clock=7.4, bright=2.7, amb=Color3.fromRGB(196,170,136), out=Color3.fromRGB(216,190,154) },
	{ t0=105.239, t1=112.479, set="Set07_TomorrowPlaza", p0=Vector3.new(5.2,3.4,2.4), p1=Vector3.new(3.6,3.0,0.2), l0=Vector3.new(2.4,1.0,-3.8), l1=Vector3.new(2.4,1.1,-3.8), kp=Vector3.new(-2.4,3.0,-2.0), fp=Vector3.new(2.4,3.0,-2.0), kry=0.2, fry=-0.2, fov=44, clock=7.6, bright=2.7, amb=Color3.fromRGB(196,170,136), out=Color3.fromRGB(216,190,154) },
	{ t0=112.479, t1=111.067, set="Set07_TomorrowPlaza", p0=Vector3.new(-2.2,4.4,6.4), p1=Vector3.new(-1.6,4.2,4.6), l0=Vector3.new(-2.4,3.8,-2.0), l1=Vector3.new(-2.4,3.9,-2.0), kp=Vector3.new(-2.4,3.0,-2.0), fp=Vector3.new(2.4,3.0,-2.0), kry=0.1, fry=-0.1, fov=42, clock=7.6, bright=2.7, amb=Color3.fromRGB(196,170,136), out=Color3.fromRGB(216,190,154) },
}

local function smooth(x: number): number
	local t = math.clamp(x, 0, 1)
	return t * t * (3 - 2 * t)
end

-- Consistent articulated bird flight (NEVER swapped!)
local function animateBird(parent: Instance, name: string, t: number, basePos: Vector3, phase: number)
	local b = parent:FindFirstChild(name)
	if not b or not b:IsA("Model") or not b.PrimaryPart then return end
	local x = basePos.X + math.sin(t * 0.7 + phase) * 3.8
	local y = basePos.Y + math.cos(t * 1.4 + phase) * 0.65
	local z = basePos.Z + math.cos(t * 0.55 + phase) * 1.8
	local yaw = math.atan2(math.cos(t * 0.7 + phase) * 3.8, -math.sin(t * 0.55 + phase) * 1.8)
	local cf = CFrame.new(x, y, z) * CFrame.Angles(0, yaw, math.sin(t * 1.2 + phase) * 0.14)
	b:PivotTo(cf)
	local flap = math.sin(t * 8.5 + phase) * 0.55
	local lw = b:FindFirstChild("LeftWing")
	local rw = b:FindFirstChild("RightWing")
	if lw and lw:IsA("BasePart") then lw.CFrame = cf * CFrame.new(-0.9, 0.1, 0) * CFrame.Angles(0, 0, flap) end
	if rw and rw:IsA("BasePart") then rw.CFrame = cf * CFrame.new(0.9, 0.1, 0) * CFrame.Angles(0, 0, -flap) end
end

local function applyAt(t: number)
	local s = SHOTS[1]
	for _, item in ipairs(SHOTS) do
		if t >= item.t0 then s = item end
	end
	setActive(s.set)
	local k = smooth((t - s.t0) / math.max(0.1, s.t1 - s.t0))
	cam.FieldOfView = s.fov
	cam.CFrame = CFrame.lookAt(s.p0:Lerp(s.p1, k), s.l0:Lerp(s.l1, k))
	Lighting.ClockTime = s.clock
	Lighting.Brightness = s.bright
	Lighting.Ambient = s.amb
	Lighting.OutdoorAmbient = s.out
	-- Place locked cast cleanly inside active set
	placeRig(kite, s.kp, s.kry)
	placeRig(friend, s.fp, s.fry)
	-- Animate locked birds & mechanical props
	local active = Workspace:FindFirstChild("ActiveEpisode08Set")
	if active then
		local baseY = (s.set == "Set06_BellPlatform") and 49.5 or ((s.set == "Set04_ClockBridge") and 21.5 or 12.6)
		local baseZ = (s.set == "Set04_ClockBridge") and -22 or -10
		animateBird(active, "SkyBird_Amber", t, Vector3.new(-3.2, baseY, baseZ), 0.0)
		animateBird(active, "SkyBird_Slate", t, Vector3.new(3.8, baseY + 1.1, baseZ - 1.2), 2.1)
		local gear = active:FindFirstChild("MainGear")
		if gear and gear:IsA("Model") and t > 54.0 then
			gear:PivotTo(CFrame.new(0, 9.8, -8) * CFrame.Angles((t - 54.0) * 0.45, 0, 0))
		end
		local bell = active:FindFirstChild("BronzeBell")
		if bell and bell:IsA("Model") and t > 89.0 then
			bell:PivotTo(CFrame.new(0, 48.2, -3) * CFrame.Angles(0, 0, math.sin((t - 89.0) * 3.8) * 0.32))
		end
	end
	script:SetAttribute("StoryTime", t)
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
