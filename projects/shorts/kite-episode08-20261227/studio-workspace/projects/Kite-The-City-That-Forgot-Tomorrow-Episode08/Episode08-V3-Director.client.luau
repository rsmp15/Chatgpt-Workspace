--!strict
-- Episode08-V3-Director.client.luau
-- Drives REAL Creator Store assets + natural Terrain + Motor6D narration-synced motions + ONE locked real Sparrow!
local RunService = game:GetService("RunService")
local Players = game:GetService("Players")
local Workspace = game:GetService("Workspace")
local Lighting = game:GetService("Lighting")

local cam = Workspace.CurrentCamera
cam.CameraType = Enum.CameraType.Scriptable

local function ensureAttr(n: string, v: any)
	if script:GetAttribute(n) == nil then script:SetAttribute(n, v) end
end
ensureAttr("DirectorReady", false)
ensureAttr("Start", false)
ensureAttr("StartOffset", 0)
ensureAttr("EndOffset", 111.067)
ensureAttr("PreviewTime", 0)
ensureAttr("StoryTime", 0)
ensureAttr("Recording", false)
ensureAttr("Finished", false)

local gu = Workspace:FindFirstChild("GravityUmbrella")
local kite = gu and gu:FindFirstChild("LeadDummy")
local friend = gu and gu:FindFirstChild("Friend")
local world = Workspace:FindFirstChild("V3RealWorld")
local sparrow = world and world:FindFirstChild("RealSparrow")

-- Cache Motor6D rest C0s for real smooth limb animation (works on BOTH R6 and R15!)
local function cacheMotors(rig: Instance?)
	local map = {}
	if not rig then return map end
	for _, d in ipairs(rig:GetDescendants()) do
		if d:IsA("Motor6D") then
			map[d.Name] = {m = d, c0 = d.C0}
		end
	end
	return map
end

local kMotors = cacheMotors(kite)
local fMotors = cacheMotors(friend)

local function getBottomOffset(rig: Model): number
	local cf, sz = rig:GetBoundingBox()
	return rig:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
end
local kOff = (kite and kite:IsA("Model")) and getBottomOffset(kite) or 3.0
local fOff = (friend and friend:IsA("Model")) and getBottomOffset(friend) or 3.0

-- Apply real narration-synced physical poses (walk, wave, reach, click, push, pull, cheer, shrug, point, look)
local function applyPose(motors: any, action: string, t: number)
	local rs = motors["Right Shoulder"] or motors["RightShoulder"]
	local ls = motors["Left Shoulder"] or motors["LeftShoulder"]
	local rh = motors["Right Hip"] or motors["RightHip"]
	local lh = motors["Left Hip"] or motors["LeftHip"]
	local nk = motors["Neck"]

	local function rot(rec, rx, ry, rz)
		if rec and rec.m and rec.m.Parent then
			rec.m.C0 = rec.c0 * CFrame.Angles(rx, ry, rz)
		end
	end

	-- Reset smoothly first
	for _, rec in pairs(motors) do
		if rec.m and rec.m.Parent then rec.m.C0 = rec.c0 end
	end

	if action == "walk" then
		local sw = math.sin(t * 7.2) * 0.55
		rot(rs, sw, 0, 0); rot(ls, -sw, 0, 0)
		rot(rh, -sw, 0, 0); rot(lh, sw, 0, 0)
	elseif action == "wave" then
		rot(rs, math.rad(-145), 0, math.sin(t * 9.0) * 0.32)
		rot(nk, 0, math.sin(t * 2.0) * 0.12, 0)
	elseif action == "reach" then
		rot(rs, math.rad(-105), 0, math.rad(-12))
		rot(ls, math.rad(-80), 0, math.rad(12))
		rot(nk, math.rad(-10), 0, 0)
	elseif action == "click" then
		-- "IT CLICKED!" — crisp punch forward + spring back
		local pulse = math.sin(t * 6.5) * 0.25
		rot(rs, math.rad(-118) + pulse, 0, 0)
		rot(nk, math.rad(-14), 0, 0)
	elseif action == "push" then
		local p = math.sin(t * 5.0) * 0.12
		rot(rs, math.rad(-92) + p, 0, 0)
		rot(ls, math.rad(-92) + p, 0, 0)
	elseif action == "pull" then
		local p = math.sin(t * 6.0) * 0.22
		rot(rs, math.rad(-140) + p, 0, 0)
		rot(ls, math.rad(-140) + p, 0, 0)
	elseif action == "cheer" then
		local b = math.sin(t * 8.0) * 0.18
		rot(rs, math.rad(-155) + b, 0, math.rad(-15))
		rot(ls, math.rad(-155) - b, 0, math.rad(15))
	elseif action == "shrug" then
		rot(rs, math.rad(-35), 0, math.rad(28))
		rot(ls, math.rad(-35), 0, math.rad(-28))
		rot(nk, 0, math.sin(t * 2.4) * 0.2, 0)
	elseif action == "point" then
		rot(rs, math.rad(-95), 0, math.rad(-8))
	elseif action == "look" then
		rot(nk, math.rad(-12), math.sin(t * 1.8) * 0.25, 0)
	end
end

local SHOTS = {
	{ t0=0.0, t1=2.701, p0=Vector3.new(0,8.4,18.0), p1=Vector3.new(0,7.7,13.5), l0=Vector3.new(0,13.2,-40.0), l1=Vector3.new(0,14.2,-42.0), kp=Vector3.new(-2.5,2.2,-4.0), fp=Vector3.new(2.5,2.2,-4.0), kry=170, fry=-170, ka="wave", fa="look", fov=56, clock=10.2, bright=2.5, amb=Color3.fromRGB(148,154,166), out=Color3.fromRGB(166,172,184) },
	{ t0=2.701, t1=5.282, p0=Vector3.new(-4.5,7.0,7.5), p1=Vector3.new(-3.2,6.7,5.2), l0=Vector3.new(-2.2,6.2,-4.0), l1=Vector3.new(-2.2,6.4,-4.0), kp=Vector3.new(-2.5,2.2,-4.0), fp=Vector3.new(2.5,2.2,-4.0), kry=170, fry=-170, ka="look", fa="look", fov=44, clock=10.2, bright=2.5, amb=Color3.fromRGB(148,154,166), out=Color3.fromRGB(166,172,184) },
	{ t0=5.338, t1=8.167, p0=Vector3.new(8.0,8.7,6.0), p1=Vector3.new(5.0,8.0,3.0), l0=Vector3.new(5.5,15.2,-18.0), l1=Vector3.new(2.5,15.7,-20.0), kp=Vector3.new(-2.5,2.2,-4.0), fp=Vector3.new(2.5,2.2,-4.0), kry=165, fry=-165, ka="look", fa="point", fov=52, clock=10.5, bright=2.5, amb=Color3.fromRGB(148,154,166), out=Color3.fromRGB(166,172,184) },
	{ t0=8.167, t1=10.995, p0=Vector3.new(-2.0,7.4,14.0), p1=Vector3.new(-0.5,7.0,10.0), l0=Vector3.new(0,11.2,-40.0), l1=Vector3.new(0,12.2,-42.0), kp=Vector3.new(-2.5,2.2,-4.0), fp=Vector3.new(2.5,2.2,-4.0), kry=165, fry=-165, ka="look", fa="point", fov=54, clock=10.5, bright=2.5, amb=Color3.fromRGB(148,154,166), out=Color3.fromRGB(166,172,184) },
	{ t0=11.019, t1=13.737, p0=Vector3.new(-10.5,7.4,-2.5), p1=Vector3.new(-13.0,7.0,-5.5), l0=Vector3.new(-24.0,8.7,-14.0), l1=Vector3.new(-24.0,9.0,-14.0), kp=Vector3.new(-17.5,2.2,-8.5), fp=Vector3.new(-14.0,2.2,-8.5), kry=125, fry=-140, ka="shrug", fa="look", fov=54, clock=11.4, bright=2.5, amb=Color3.fromRGB(174,148,120), out=Color3.fromRGB(192,164,132) },
	{ t0=13.737, t1=16.454, p0=Vector3.new(-16.0,6.8,-5.0), p1=Vector3.new(-18.0,6.6000000000000005,-7.5), l0=Vector3.new(-20.0,6.2,-11.0), l1=Vector3.new(-20.0,6.2,-11.0), kp=Vector3.new(-17.5,2.2,-8.5), fp=Vector3.new(-14.0,2.2,-8.5), kry=125, fry=-140, ka="shrug", fa="look", fov=46, clock=11.4, bright=2.5, amb=Color3.fromRGB(174,148,120), out=Color3.fromRGB(192,164,132) },
	{ t0=16.51, t1=19.535, p0=Vector3.new(-5.2,6.8,3.2), p1=Vector3.new(-3.6,6.6000000000000005,1.4), l0=Vector3.new(-2.2,6.4,-4.0), l1=Vector3.new(-2.2,6.4,-4.0), kp=Vector3.new(-2.4,2.2,-4.0), fp=Vector3.new(2.4,2.2,-4.0), kry=172, fry=-162, ka="point", fa="look", fov=42, clock=16.2, bright=2.4, amb=Color3.fromRGB(174,148,120), out=Color3.fromRGB(192,164,132) },
	{ t0=19.535, t1=22.56, p0=Vector3.new(0.0,6.6000000000000005,6.2), p1=Vector3.new(0.0,6.4,4.0), l0=Vector3.new(0.0,6.2,-4.0), l1=Vector3.new(0.0,6.2,-4.0), kp=Vector3.new(-2.4,2.2,-4.0), fp=Vector3.new(2.4,2.2,-4.0), kry=172, fry=-162, ka="point", fa="look", fov=48, clock=16.2, bright=2.4, amb=Color3.fromRGB(174,148,120), out=Color3.fromRGB(192,164,132) },
	{ t0=22.6, t1=25.275, p0=Vector3.new(5.8,6.6000000000000005,3.5), p1=Vector3.new(3.8,6.4,1.5), l0=Vector3.new(2.4,6.4,-4.0), l1=Vector3.new(2.4,6.4,-4.0), kp=Vector3.new(-2.4,2.2,-4.0), fp=Vector3.new(2.6,2.2,-4.0), kry=150, fry=-145, ka="look", fa="reach", fov=44, clock=16.4, bright=2.4, amb=Color3.fromRGB(174,148,120), out=Color3.fromRGB(192,164,132) },
	{ t0=25.275, t1=27.95, p0=Vector3.new(1.2,6.7,4.8), p1=Vector3.new(0.4,6.5,3.0), l0=Vector3.new(0.0,6.2,-4.0), l1=Vector3.new(0.0,6.2,-4.0), kp=Vector3.new(-2.4,2.2,-4.0), fp=Vector3.new(2.6,2.2,-4.0), kry=150, fry=-145, ka="look", fa="reach", fov=46, clock=16.4, bright=2.4, amb=Color3.fromRGB(174,148,120), out=Color3.fromRGB(192,164,132) },
	{ t0=28.006, t1=30.416, p0=Vector3.new(0.0,6.8,5.2), p1=Vector3.new(0.0,6.5,3.4), l0=Vector3.new(0.0,6.1,-4.0), l1=Vector3.new(0.0,6.2,-4.0), kp=Vector3.new(-1.8,2.2,-4.0), fp=Vector3.new(1.8,2.2,-4.0), kry=145, fry=-145, ka="reach", fa="reach", fov=44, clock=16.8, bright=2.4, amb=Color3.fromRGB(142,130,136), out=Color3.fromRGB(154,138,142) },
	{ t0=30.416, t1=32.827, p0=Vector3.new(0.0,7.2,8.2), p1=Vector3.new(0.0,6.8,5.8), l0=Vector3.new(0.0,7.4,-12.0), l1=Vector3.new(0.0,8.0,-14.0), kp=Vector3.new(-1.8,2.2,-4.0), fp=Vector3.new(1.8,2.2,-4.0), kry=145, fry=-145, ka="reach", fa="reach", fov=50, clock=16.8, bright=2.4, amb=Color3.fromRGB(142,130,136), out=Color3.fromRGB(154,138,142) },
	{ t0=32.851, t1=35.355, p0=Vector3.new(-6.0,8.0,-6.0), p1=Vector3.new(-4.0,7.6000000000000005,-14.0), l0=Vector3.new(0,20.2,-48.0), l1=Vector3.new(0,24.2,-48.0), kp=Vector3.new(-2.0,2.2,-16.0), fp=Vector3.new(2.0,2.2,-16.0), kry=0, fry=0, ka="walk", fa="walk", fov=56, clock=19.6, bright=2.2, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=35.355, t1=37.859, p0=Vector3.new(6.0,8.4,-16.0), p1=Vector3.new(4.0,8.0,-22.0), l0=Vector3.new(0,16.2,-48.0), l1=Vector3.new(0,20.2,-48.0), kp=Vector3.new(-2.0,2.2,-24.0), fp=Vector3.new(2.0,2.2,-24.0), kry=0, fry=0, ka="walk", fa="walk", fov=54, clock=19.6, bright=2.2, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=37.931, t1=40.521, p0=Vector3.new(-6.5,6.8,-20.0), p1=Vector3.new(-4.5,6.6000000000000005,-22.5), l0=Vector3.new(0,6.4,-26.0), l1=Vector3.new(0,6.4,-26.0), kp=Vector3.new(-1.5,2.2,-26.0), fp=Vector3.new(1.6,2.2,-26.0), kry=110, fry=-110, ka="reach", fa="wave", fov=48, clock=19.8, bright=2.2, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=40.521, t1=43.11, p0=Vector3.new(6.0,6.8,-21.0), p1=Vector3.new(4.2,6.6000000000000005,-23.0), l0=Vector3.new(0,6.4,-26.0), l1=Vector3.new(0,6.4,-26.0), kp=Vector3.new(-1.5,2.2,-26.0), fp=Vector3.new(1.6,2.2,-26.0), kry=110, fry=-110, ka="reach", fa="wave", fov=46, clock=19.8, bright=2.2, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=43.166, t1=45.679, p0=Vector3.new(5.2,7.7,-24.0), p1=Vector3.new(3.6,7.2,-26.5), l0=Vector3.new(0,9.2,-42.0), l1=Vector3.new(0,9.7,-42.0), kp=Vector3.new(-2.0,2.2,-33.5), fp=Vector3.new(2.0,2.2,-33.5), kry=160, fry=-160, ka="push", fa="push", fov=52, clock=20.0, bright=2.3, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=45.679, t1=48.192, p0=Vector3.new(-4.8,8.0,-24.5), p1=Vector3.new(-3.4,7.4,-27.0), l0=Vector3.new(0,13.2,-46.0), l1=Vector3.new(0,14.2,-46.0), kp=Vector3.new(-2.0,2.2,-33.5), fp=Vector3.new(2.0,2.2,-33.5), kry=160, fry=-160, ka="push", fa="push", fov=54, clock=20.0, bright=2.3, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=48.232, t1=51.044, p0=Vector3.new(4.5,9.7,-18.0), p1=Vector3.new(3.0,10.7,-21.0), l0=Vector3.new(0,24.2,-48.0), l1=Vector3.new(0,28.2,-48.0), kp=Vector3.new(-2.0,2.2,-33.5), fp=Vector3.new(2.0,2.2,-33.5), kry=170, fry=-170, ka="look", fa="look", fov=56, clock=20.2, bright=2.3, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=51.044, t1=53.855, p0=Vector3.new(-4.5,11.2,-20.0), p1=Vector3.new(-3.0,12.7,-23.0), l0=Vector3.new(0,28.2,-48.0), l1=Vector3.new(0,32.2,-48.0), kp=Vector3.new(-2.0,2.2,-33.5), fp=Vector3.new(2.0,2.2,-33.5), kry=170, fry=-170, ka="look", fa="look", fov=56, clock=20.2, bright=2.3, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=53.943, t1=56.328, p0=Vector3.new(-5.2,6.8,-29.5), p1=Vector3.new(-3.4,6.6000000000000005,-31.8), l0=Vector3.new(-1.8,6.4,-37.0), l1=Vector3.new(-1.8,6.6000000000000005,-37.0), kp=Vector3.new(-1.8,2.2,-37.0), fp=Vector3.new(1.8,2.2,-37.0), kry=165, fry=-165, ka="click", fa="cheer", fov=44, clock=20.2, bright=2.4, amb=Color3.fromRGB(174,148,120), out=Color3.fromRGB(192,164,132) },
	{ t0=56.328, t1=58.713, p0=Vector3.new(4.2,7.0,-30.0), p1=Vector3.new(2.8,6.8,-32.2), l0=Vector3.new(0,7.0,-38.0), l1=Vector3.new(0,7.2,-38.0), kp=Vector3.new(-1.8,2.2,-37.0), fp=Vector3.new(1.8,2.2,-37.0), kry=165, fry=-165, ka="click", fa="cheer", fov=46, clock=20.2, bright=2.4, amb=Color3.fromRGB(174,148,120), out=Color3.fromRGB(192,164,132) },
	{ t0=58.769, t1=61.469, p0=Vector3.new(-16.0,8.4,-20.0), p1=Vector3.new(-13.5,8.0,-23.0), l0=Vector3.new(-10.0,9.7,-28.0), l1=Vector3.new(-10.0,10.2,-28.0), kp=Vector3.new(-2.0,2.2,-36.0), fp=Vector3.new(2.0,2.2,-36.0), kry=160, fry=-160, ka="wave", fa="look", fov=50, clock=20.2, bright=2.4, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=61.469, t1=64.17, p0=Vector3.new(0.0,7.7,-24.0), p1=Vector3.new(0.0,7.2,-28.0), l0=Vector3.new(0,20.2,-48.0), l1=Vector3.new(0,24.2,-48.0), kp=Vector3.new(-2.0,2.2,-36.0), fp=Vector3.new(2.0,2.2,-36.0), kry=160, fry=-160, ka="wave", fa="look", fov=56, clock=20.2, bright=2.4, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=64.242, t1=67.036, p0=Vector3.new(14.0,18.2,-18.0), p1=Vector3.new(10.0,22.2,-22.0), l0=Vector3.new(0,44.2,-48.0), l1=Vector3.new(0,48.2,-48.0), kp=Vector3.new(-2.0,2.2,-36.0), fp=Vector3.new(2.0,2.2,-36.0), kry=170, fry=-170, ka="look", fa="look", fov=58, clock=20.5, bright=2.3, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=67.036, t1=69.83, p0=Vector3.new(-10.0,24.2,-22.0), p1=Vector3.new(-7.0,28.2,-26.0), l0=Vector3.new(0,48.2,-48.0), l1=Vector3.new(0,50.2,-48.0), kp=Vector3.new(-2.0,2.2,-36.0), fp=Vector3.new(2.0,2.2,-36.0), kry=170, fry=-170, ka="look", fa="look", fov=56, clock=20.5, bright=2.3, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=69.918, t1=73.216, p0=Vector3.new(-4.8,6.8,-29.0), p1=Vector3.new(-3.2,6.6000000000000005,-31.0), l0=Vector3.new(-1.8,6.4,-36.0), l1=Vector3.new(-1.8,6.4,-36.0), kp=Vector3.new(-2.0,2.2,-36.0), fp=Vector3.new(2.0,2.2,-36.0), kry=170, fry=-170, ka="shrug", fa="look", fov=44, clock=20.5, bright=2.3, amb=Color3.fromRGB(142,130,136), out=Color3.fromRGB(154,138,142) },
	{ t0=73.216, t1=76.514, p0=Vector3.new(4.8,6.8,-29.0), p1=Vector3.new(3.2,6.6000000000000005,-31.0), l0=Vector3.new(1.8,6.4,-36.0), l1=Vector3.new(1.8,6.4,-36.0), kp=Vector3.new(-2.0,2.2,-36.0), fp=Vector3.new(2.0,2.2,-36.0), kry=170, fry=-170, ka="shrug", fa="look", fov=44, clock=20.5, bright=2.3, amb=Color3.fromRGB(142,130,136), out=Color3.fromRGB(154,138,142) },
	{ t0=76.634, t1=79.164, p0=Vector3.new(0.0,12.7,16.0), p1=Vector3.new(0.0,10.7,10.0), l0=Vector3.new(0,7.7,-18.0), l1=Vector3.new(0,8.7,-24.0), kp=Vector3.new(-2.2,2.2,-4.0), fp=Vector3.new(2.2,2.2,-4.0), kry=170, fry=-170, ka="look", fa="look", fov=56, clock=20.6, bright=2.3, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=79.164, t1=81.694, p0=Vector3.new(5.8,11.0,10.0), p1=Vector3.new(3.0,9.4,5.0), l0=Vector3.new(0,7.2,-16.0), l1=Vector3.new(0,8.2,-22.0), kp=Vector3.new(-2.2,2.2,-4.0), fp=Vector3.new(2.2,2.2,-4.0), kry=170, fry=-170, ka="look", fa="look", fov=54, clock=20.6, bright=2.3, amb=Color3.fromRGB(118,136,172), out=Color3.fromRGB(134,152,188) },
	{ t0=81.766, t1=84.603, p0=Vector3.new(0.0,7.0,-22.5), p1=Vector3.new(0.0,6.7,-25.0), l0=Vector3.new(0.0,6.8,-34.0), l1=Vector3.new(0.0,7.0,-34.0), kp=Vector3.new(-2.2,2.2,-34.0), fp=Vector3.new(2.2,2.2,-34.0), kry=165, fry=-165, ka="point", fa="cheer", fov=48, clock=20.8, bright=2.3, amb=Color3.fromRGB(142,130,136), out=Color3.fromRGB(154,138,142) },
	{ t0=84.603, t1=87.44, p0=Vector3.new(0.0,6.8,-24.5), p1=Vector3.new(0.0,6.6000000000000005,-26.5), l0=Vector3.new(0.0,7.2,-35.0), l1=Vector3.new(0.0,7.4,-35.0), kp=Vector3.new(-2.2,2.2,-34.0), fp=Vector3.new(2.2,2.2,-34.0), kry=165, fry=-165, ka="point", fa="cheer", fov=46, clock=20.8, bright=2.3, amb=Color3.fromRGB(142,130,136), out=Color3.fromRGB(154,138,142) },
	{ t0=87.544, t1=90.356, p0=Vector3.new(0.0,6.2,-25.0), p1=Vector3.new(0.0,6.7,-27.5), l0=Vector3.new(0.0,16.2,-44.0), l1=Vector3.new(0.0,20.2,-46.0), kp=Vector3.new(-2.0,2.2,-36.0), fp=Vector3.new(2.0,2.2,-36.0), kry=170, fry=-170, ka="pull", fa="pull", fov=56, clock=21.0, bright=2.4, amb=Color3.fromRGB(174,148,120), out=Color3.fromRGB(192,164,132) },
	{ t0=90.356, t1=93.167, p0=Vector3.new(6.5,7.4,-26.5), p1=Vector3.new(4.5,7.7,-29.0), l0=Vector3.new(0.0,7.4,-36.0), l1=Vector3.new(0.0,7.8,-36.0), kp=Vector3.new(-2.0,2.2,-36.0), fp=Vector3.new(2.0,2.2,-36.0), kry=170, fry=-170, ka="pull", fa="pull", fov=48, clock=21.0, bright=2.4, amb=Color3.fromRGB(174,148,120), out=Color3.fromRGB(192,164,132) },
	{ t0=93.287, t1=96.252, p0=Vector3.new(-12.0,10.2,8.0), p1=Vector3.new(-8.0,11.7,4.0), l0=Vector3.new(0,26.2,-48.0), l1=Vector3.new(0,30.2,-48.0), kp=Vector3.new(-2.4,2.2,-4.0), fp=Vector3.new(2.4,2.2,-4.0), kry=170, fry=-170, ka="cheer", fa="cheer", fov=58, clock=6.4, bright=2.8, amb=Color3.fromRGB(198,170,134), out=Color3.fromRGB(218,188,150) },
	{ t0=96.252, t1=99.217, p0=Vector3.new(12.0,10.2,8.0), p1=Vector3.new(8.0,11.7,4.0), l0=Vector3.new(0,26.2,-48.0), l1=Vector3.new(0,30.2,-48.0), kp=Vector3.new(-2.4,2.2,-4.0), fp=Vector3.new(2.4,2.2,-4.0), kry=170, fry=-170, ka="cheer", fa="cheer", fov=58, clock=6.4, bright=2.8, amb=Color3.fromRGB(198,170,134), out=Color3.fromRGB(218,188,150) },
	{ t0=99.321, t1=102.252, p0=Vector3.new(0.0,8.4,17.5), p1=Vector3.new(0.0,7.8,13.0), l0=Vector3.new(0,13.2,-40.0), l1=Vector3.new(0,14.2,-42.0), kp=Vector3.new(-2.4,2.2,-4.0), fp=Vector3.new(2.4,2.2,-4.0), kry=170, fry=-170, ka="cheer", fa="wave", fov=56, clock=7.4, bright=2.7, amb=Color3.fromRGB(198,170,134), out=Color3.fromRGB(218,188,150) },
	{ t0=102.252, t1=105.183, p0=Vector3.new(3.5,8.0,10.5), p1=Vector3.new(1.8,7.6000000000000005,7.5), l0=Vector3.new(0,6.8,-4.0), l1=Vector3.new(0,6.8,-4.0), kp=Vector3.new(-2.4,2.2,-4.0), fp=Vector3.new(2.4,2.2,-4.0), kry=170, fry=-170, ka="cheer", fa="wave", fov=48, clock=7.4, bright=2.7, amb=Color3.fromRGB(198,170,134), out=Color3.fromRGB(218,188,150) },
	{ t0=105.239, t1=108.153, p0=Vector3.new(-4.8,6.8,4.8), p1=Vector3.new(-3.4,6.5,2.8), l0=Vector3.new(-2.4,6.3,-4.0), l1=Vector3.new(-2.4,6.4,-4.0), kp=Vector3.new(-2.4,2.2,-4.0), fp=Vector3.new(2.4,2.2,-4.0), kry=170, fry=-170, ka="wave", fa="cheer", fov=42, clock=7.6, bright=2.7, amb=Color3.fromRGB(198,170,134), out=Color3.fromRGB(218,188,150) },
	{ t0=108.153, t1=111.067, p0=Vector3.new(0.0,8.7,16.0), p1=Vector3.new(0.0,10.2,22.0), l0=Vector3.new(0,16.2,-42.0), l1=Vector3.new(0,20.2,-48.0), kp=Vector3.new(-2.4,2.2,-4.0), fp=Vector3.new(2.4,2.2,-4.0), kry=170, fry=-170, ka="cheer", fa="cheer", fov=56, clock=7.6, bright=2.7, amb=Color3.fromRGB(198,170,134), out=Color3.fromRGB(218,188,150) },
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
	local k = smooth((t - s.t0) / math.max(0.1, s.t1 - s.t0))
	cam.FieldOfView = s.fov
	cam.CFrame = CFrame.lookAt(s.p0:Lerp(s.p1, k), s.l0:Lerp(s.l1, k))
	Lighting.ClockTime = s.clock
	Lighting.Brightness = s.bright
	Lighting.Ambient = s.amb
	Lighting.OutdoorAmbient = s.out

	-- Grounded cast placement with subtle walk bob
	if kite and kite:IsA("Model") then
		local bob = (s.ka == "walk") and math.abs(math.sin(t * 7.2)) * 0.18 or 0
		kite:PivotTo(CFrame.new(s.kp.X, s.kp.Y + kOff + bob, s.kp.Z) * CFrame.Angles(0, math.rad(s.kry), 0))
		applyPose(kMotors, s.ka, t)
	end
	if friend and friend:IsA("Model") then
		local bob = (s.fa == "walk") and math.abs(math.sin(t * 7.2 + 0.7)) * 0.18 or 0
		friend:PivotTo(CFrame.new(s.fp.X, s.fp.Y + fOff + bob, s.fp.Z) * CFrame.Angles(0, math.rad(s.fry), 0))
		applyPose(fMotors, s.fa, t)
	end

	-- ONE consistent real Sparrow gliding gently above the square/Clock Tower
	if sparrow and sparrow:IsA("Model") then
		local bx = math.sin(t * 0.45) * 9.5
		local by = 14.5 + math.cos(t * 0.9) * 1.4
		local bz = -18.0 + math.cos(t * 0.35) * 5.0
		local byaw = math.atan2(math.cos(t * 0.45) * 9.5, -math.sin(t * 0.35) * 5.0)
		sparrow:PivotTo(CFrame.new(bx, by, bz) * CFrame.Angles(0, byaw, math.sin(t * 1.1) * 0.12))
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
