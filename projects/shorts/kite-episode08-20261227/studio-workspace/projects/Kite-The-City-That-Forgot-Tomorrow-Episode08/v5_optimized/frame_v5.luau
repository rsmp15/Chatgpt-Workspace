--!strict
-- AUTO-GENERATED V5 Director (60 wide/multi-angle cuts, R15 Mina arm fix, Calendar Flip Page, Flying Pages, 3rd Gear!)
local Workspace = game:GetService("Workspace")
local Lighting = game:GetService("Lighting")

local world = Workspace:WaitForChild("V4FullWorld")
local dyn = world:WaitForChild("Dynamic")
local v5f = world:WaitForChild("V5Details")
local gu = Workspace:WaitForChild("GravityUmbrella")
local kite = gu:WaitForChild("LeadDummy") :: Model
local friend = gu:WaitForChild("Friend") :: Model
local orin = gu:WaitForChild("CaretakerOrin") :: Model

local sparrow = dyn:FindFirstChild("RealSparrow") :: Model?
local calBoard = dyn:FindFirstChild("BlankCalendarBoard")
local clockSign = dyn:FindFirstChild("ClockDialSign")
local g1 = dyn:FindFirstChild("MainBrassGear") :: Model?
local g2 = dyn:FindFirstChild("SideBrassGear") :: Model?
local g3 = v5f:FindFirstChild("ThirdBrassGear") :: Model?
local bell = dyn:FindFirstChild("RealBronzeBell") :: Model?
local ironBar = dyn:FindFirstChild("TowerIronBar") :: BasePart?
local compass = dyn:FindFirstChild("BrassCompass")
local needle = compass and compass:FindFirstChild("Needle") :: BasePart?
local tooth = dyn:FindFirstChild("GoldenGearTooth") :: Model?
local lantern = dyn:FindFirstChild("OrinLantern") :: BasePart?
local flipPage = v5f:FindFirstChild("CalendarFlipPage") :: BasePart?

local flyingPages = {}
for i = 1, 6 do
	local pg = v5f:FindFirstChild("FlyingPage_" .. tostring(i)) :: BasePart?
	if pg then table.insert(flyingPages, pg) end
end

local rayGround = RaycastParams.new()
rayGround.FilterType = Enum.RaycastFilterType.Include
rayGround.FilterDescendantsInstances = { Workspace.Terrain }
local function groundY(x: number, z: number): number
	local r = Workspace:Raycast(Vector3.new(x, 80, z), Vector3.new(0, -140, 0), rayGround)
	return r and r.Position.Y or 2.20
end

if not _G.E08V5_REST then
	local function cap(rig: Model)
		local t = {}
		for _, d in ipairs(rig:GetDescendants()) do
			if d:IsA("Motor6D") then t[d.Name] = { m = d, c0 = d.C0 } end
		end
		return t
	end
	local function off(rig: Model): number
		local cf, sz = rig:GetBoundingBox()
		return rig:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
	end
	_G.E08V5_REST = {
		k = cap(kite), f = cap(friend), o = cap(orin),
		kOff = off(kite), fOff = off(friend), oOff = off(orin),
		g1Base = g1 and g1:GetPivot() or CFrame.new(),
		g2Base = g2 and g2:GetPivot() or CFrame.new(),
		g3Base = g3 and g3:GetPivot() or CFrame.new(),
		bellBase = bell and bell:GetPivot() or CFrame.new(),
		ironBase = ironBar and ironBar.CFrame or CFrame.new(),
		needleBase = needle and needle.CFrame or CFrame.new(),
		calTopY = groundY(0, -14.5) + 9.2,
	}
end
local R = _G.E08V5_REST

local function ease(u: number): number
	u = math.clamp(u, 0, 1)
	return u * u * (3 - 2 * u)
end

local function dirAngles(d: Vector3): (number, number)
	local m = d.Magnitude
	if m < 1e-4 then return 0, 0 end
	return math.atan2(-d.X, -d.Z), math.asin(math.clamp(d.Y / m, -1, 1))
end

local function blendDir(d1: Vector3, d2: Vector3, u: number): Vector3
	local y1, p1 = dirAngles(d1); local y2, p2 = dirAngles(d2)
	local dy = ((y2 - y1 + math.pi) % (2 * math.pi)) - math.pi
	local yaw = y1 + dy * u; local pitch = p1 + (p2 - p1) * u
	return Vector3.new(-math.sin(yaw) * math.cos(pitch), math.sin(pitch), -math.cos(yaw) * math.cos(pitch))
end

-- EXACT SEPARATED R6 vs R15 JOINT AXES!
-- On R15 (Mina/Friend), Z-rotation swings arms INTO the torso!
-- So R15 rotates forward/up on X-axis WITH outward +-0.32 rad Z-abduction -> ZERO arm/torso clipping!
local function applyPose(motors: any, action: string, t: number, phase: number)
	for _, e in pairs(motors) do
		if e.m and e.m.Parent then e.m.C0 = e.c0; e.m.Transform = CFrame.identity end
	end
	local isR6 = motors["Right Shoulder"] ~= nil
	local rs = motors["Right Shoulder"] or motors["RightShoulder"]
	local ls = motors["Left Shoulder"] or motors["LeftShoulder"]
	local rh = motors["Right Hip"] or motors["RightHip"]
	local lh = motors["Left Hip"] or motors["LeftHip"]
	local neck = motors["Neck"]
	local breathe = math.sin(t * 3.1 + phase) * 0.08
	local headSw = math.sin(t * 2.1 + phase) * 0.16

	if neck then neck.m.C0 = neck.c0 * CFrame.Angles(breathe * 0.5, headSw, 0) end

	-- Helper: raise arm forward/up cleanly in BOTH R6 and R15 without merging into torso!
	local function setArmR(ang: number, flare: number)
		if not rs then return end
		if isR6 then
			rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, ang)
		else
			rs.m.C0 = rs.c0 * CFrame.Angles(ang * 0.72, 0, -flare)
		end
	end
	local function setArmL(ang: number, flare: number)
		if not ls then return end
		if isR6 then
			ls.m.C0 = ls.c0 * CFrame.Angles(0, 0, -ang)
		else
			ls.m.C0 = ls.c0 * CFrame.Angles(ang * 0.72, 0, flare)
		end
	end

	local outF = 0.34 -- guaranteed outward clearance for R15 hands!
	if action == "wave" then
		setArmR(2.25 + math.sin(t * 7.5 + phase) * 0.38, outF + 0.25)
		setArmL(0.18 + breathe, outF)
	elseif action == "point" then
		setArmR(1.48 + math.sin(t * 3.8 + phase) * 0.14, outF)
		setArmL(0.22 + breathe, outF)
	elseif action == "shrug" then
		setArmR(0.95 + breathe * 1.3, outF + 0.42)
		setArmL(0.95 + breathe * 1.3, outF + 0.42)
	elseif action == "reach" then
		setArmR(1.62 + math.sin(t * 4.2 + phase) * 0.20, outF + 0.08)
		setArmL(1.25 + math.sin(t * 4.2 + phase) * 0.16, outF + 0.08)
	elseif action == "click" then
		local sn = math.sin(t * 9.0) * 0.22
		setArmR(1.80 + sn, outF)
		setArmL(1.45 - sn * 0.5, outF)
	elseif action == "push" then
		local sh = math.sin(t * 6.5 + phase) * 0.22
		setArmR(1.55 + sh, outF)
		setArmL(1.55 + sh, outF)
	elseif action == "pull" then
		local yk = math.sin(t * 8.0 + phase) * 0.38
		setArmR(2.15 + yk, outF + 0.12)
		setArmL(2.15 + yk, outF + 0.12)
	elseif action == "cheer" then
		local bc = math.sin(t * 7.8 + phase) * 0.26
		setArmR(2.62 + bc, outF + 0.28)
		setArmL(2.62 - bc, outF + 0.28)
	elseif action == "walk" or action == "run" then
		local spd = (action == "run") and 12.0 or 8.2
		local amp = (action == "run") and 0.72 or 0.50
		local sw = math.sin(t * spd + phase) * amp
		setArmR(-sw * 0.70, outF)
		setArmL(sw * 0.70, outF)
		if rh then
			rh.m.C0 = rh.c0 * (isR6 and CFrame.Angles(0, 0, sw) or CFrame.Angles(sw, 0, 0))
		end
		if lh then
			lh.m.C0 = lh.c0 * (isR6 and CFrame.Angles(0, 0, -sw) or CFrame.Angles(-sw, 0, 0))
		end
	else
		setArmR(0.16 + breathe * 1.1, outF)
		setArmL(0.16 + breathe * 1.1, outF)
	end
end

local MOODS = {
	day = { Color3.fromRGB(142,148,162), Color3.fromRGB(164,172,186) },
	gold = { Color3.fromRGB(178,150,118), Color3.fromRGB(198,168,132) },
	dusk = { Color3.fromRGB(146,132,138), Color3.fromRGB(160,142,146) },
	bluehour = { Color3.fromRGB(122,140,176), Color3.fromRGB(140,158,194) },
	sunrise = { Color3.fromRGB(204,176,136), Color3.fromRGB(224,196,154) },
}

local SHOTS = {
	{ t0=0.0, t1=1.754, p0=Vector3.new(0.0,11.2,16.5), p1=Vector3.new(0.8,10.2,13.5), l0=Vector3.new(0.0,6.5,-16.0), l1=Vector3.new(0.0,6.8,-18.0), fov0=72, fov1=70, kp=Vector2.new(-3.6,-5.0), fp=Vector2.new(2.6,-5.0), op=Vector2.new(0,-140), ky=152, fy=-155, oy=180, ka="point", fa="wave", oa="idle", clock=14.3, bright=3.0, mood="day", label="hook_0" },
	{ t0=1.754, t1=3.508, p0=Vector3.new(0.0,7.6,-1.8), p1=Vector3.new(0.0,7.2,-3.2), l0=Vector3.new(0.0,7.6,-14.5), l1=Vector3.new(0.0,7.6,-14.5), fov0=56, fov1=52, kp=Vector2.new(-3.6,-5.0), fp=Vector2.new(2.6,-5.0), op=Vector2.new(0,-140), ky=152, fy=-155, oy=180, ka="look", fa="point", oa="idle", clock=14.3, bright=3.0, mood="day", label="hook_1" },
	{ t0=3.508, t1=5.262, p0=Vector3.new(3.4,6.2,6.2), p1=Vector3.new(2.2,5.8,4.8), l0=Vector3.new(0.0,5.2,-13.5), l1=Vector3.new(-0.4,5.4,-13.5), fov0=62, fov1=58, kp=Vector2.new(-3.6,-5.0), fp=Vector2.new(2.6,-5.0), op=Vector2.new(0,-140), ky=152, fy=-155, oy=180, ka="shrug", fa="shrug", oa="idle", clock=14.3, bright=3.0, mood="day", label="hook_2" },
	{ t0=5.338, t1=7.217, p0=Vector3.new(5.2,6.6,2.8), p1=Vector3.new(5.5,6.5,1.8), l0=Vector3.new(6.2,5.8,-5.5), l1=Vector3.new(6.2,5.9,-5.5), fov0=58, fov1=54, kp=Vector2.new(-3.2,-5.0), fp=Vector2.new(2.8,-5.0), op=Vector2.new(0,-140), ky=145, fy=-150, oy=180, ka="look", fa="point", oa="idle", clock=14.3, bright=3.0, mood="day", label="signs_0" },
	{ t0=7.217, t1=9.096, p0=Vector3.new(-5.2,6.8,-3.6), p1=Vector3.new(-5.4,7.0,-4.6), l0=Vector3.new(-6.2,6.6,-12.0), l1=Vector3.new(-6.2,6.8,-12.0), fov0=56, fov1=52, kp=Vector2.new(-3.2,-5.0), fp=Vector2.new(2.8,-5.0), op=Vector2.new(0,-140), ky=145, fy=-150, oy=180, ka="look", fa="look", oa="idle", clock=14.3, bright=3.0, mood="day", label="signs_1" },
	{ t0=9.096, t1=10.975, p0=Vector3.new(-4.5,11.8,17.5), p1=Vector3.new(4.5,11.0,16.0), l0=Vector3.new(0.0,6.8,-18.0), l1=Vector3.new(0.0,7.2,-20.0), fov0=74, fov1=72, kp=Vector2.new(-3.2,-5.0), fp=Vector2.new(2.8,-5.0), op=Vector2.new(0,-140), ky=145, fy=-150, oy=180, ka="shrug", fa="wave", oa="idle", clock=14.3, bright=3.0, mood="day", label="signs_2" },
	{ t0=11.019, t1=12.824, p0=Vector3.new(-1.5,8.8,5.5), p1=Vector3.new(-2.8,8.0,3.8), l0=Vector3.new(-14.5,6.2,-12.0), l1=Vector3.new(-14.0,6.0,-11.8), fov0=70, fov1=68, kp=Vector2.new(-10.4,-8.2), fp=Vector2.new(-8.4,-10.4), op=Vector2.new(0,-140), ky=138, fy=122, oy=180, ka="walk", fa="walk", oa="idle", clock=16.8, bright=2.7, mood="gold", label="bakery_0" },
	{ t0=12.824, t1=14.629, p0=Vector3.new(-8.8,4.4,-4.8), p1=Vector3.new(-9.8,4.0,-5.6), l0=Vector3.new(-12.8,2.4,-9.8), l1=Vector3.new(-13.0,2.3,-9.9), fov0=56, fov1=52, kp=Vector2.new(-10.4,-8.2), fp=Vector2.new(-8.4,-10.4), op=Vector2.new(0,-140), ky=138, fy=122, oy=180, ka="point", fa="look", oa="idle", clock=16.8, bright=2.7, mood="gold", label="bakery_1" },
	{ t0=14.629, t1=16.434, p0=Vector3.new(-3.8,6.4,0.2), p1=Vector3.new(-4.8,6.0,-0.8), l0=Vector3.new(-11.8,5.0,-10.8), l1=Vector3.new(-11.5,4.8,-10.6), fov0=62, fov1=58, kp=Vector2.new(-10.4,-8.2), fp=Vector2.new(-8.4,-10.4), op=Vector2.new(0,-140), ky=138, fy=122, oy=180, ka="shrug", fa="shrug", oa="idle", clock=16.8, bright=2.7, mood="gold", label="bakery_2" },
	{ t0=16.51, t1=18.52, p0=Vector3.new(13.5,9.2,-1.8), p1=Vector3.new(14.5,8.6,-3.0), l0=Vector3.new(19.0,5.2,-10.0), l1=Vector3.new(19.0,5.4,-10.0), fov0=68, fov1=66, kp=Vector2.new(17.2,-12.8), fp=Vector2.new(22.4,-12.2), op=Vector2.new(0,-140), ky=28, fy=-32, oy=180, ka="point", fa="look", oa="idle", clock=16.8, bright=2.7, mood="gold", label="office_0" },
	{ t0=18.52, t1=20.53, p0=Vector3.new(18.8,8.4,-7.8), p1=Vector3.new(18.9,8.0,-8.4), l0=Vector3.new(19.0,5.4,-10.0), l1=Vector3.new(19.0,5.5,-10.0), fov0=48, fov1=44, kp=Vector2.new(17.2,-12.8), fp=Vector2.new(22.4,-12.2), op=Vector2.new(0,-140), ky=28, fy=-32, oy=180, ka="look", fa="look", oa="idle", clock=16.8, bright=2.7, mood="gold", label="office_1" },
	{ t0=20.53, t1=22.54, p0=Vector3.new(15.4,7.6,-4.2), p1=Vector3.new(16.2,7.2,-5.0), l0=Vector3.new(18.6,5.6,-10.4), l1=Vector3.new(18.8,5.7,-10.6), fov0=58, fov1=54, kp=Vector2.new(17.2,-12.8), fp=Vector2.new(22.4,-12.2), op=Vector2.new(0,-140), ky=28, fy=-32, oy=180, ka="reach", fa="wave", oa="idle", clock=16.8, bright=2.7, mood="gold", label="office_2" },
	{ t0=22.6, t1=24.377, p0=Vector3.new(24.8,7.4,-4.2), p1=Vector3.new(23.4,7.0,-5.2), l0=Vector3.new(21.2,5.2,-11.4), l1=Vector3.new(21.0,5.3,-11.6), fov0=62, fov1=58, kp=Vector2.new(17.2,-12.0), fp=Vector2.new(21.2,-11.6), op=Vector2.new(0,-140), ky=160, fy=-150, oy=180, ka="look", fa="wave", oa="idle", clock=16.8, bright=2.7, mood="gold", label="mina_0" },
	{ t0=24.377, t1=26.153, p0=Vector3.new(22.8,7.8,-5.6), p1=Vector3.new(22.0,7.4,-6.4), l0=Vector3.new(21.0,5.6,-9.8), l1=Vector3.new(21.0,5.7,-9.8), fov0=50, fov1=46, kp=Vector2.new(17.2,-12.0), fp=Vector2.new(21.2,-11.6), op=Vector2.new(0,-140), ky=160, fy=-150, oy=180, ka="reach", fa="reach", oa="idle", clock=16.8, bright=2.7, mood="gold", label="mina_1" },
	{ t0=26.153, t1=27.93, p0=Vector3.new(19.2,8.2,-2.4), p1=Vector3.new(19.0,7.6,-3.6), l0=Vector3.new(19.6,5.6,-11.2), l1=Vector3.new(19.6,5.8,-11.4), fov0=64, fov1=60, kp=Vector2.new(17.2,-12.0), fp=Vector2.new(21.2,-11.6), op=Vector2.new(0,-140), ky=160, fy=-150, oy=180, ka="wave", fa="point", oa="idle", clock=16.8, bright=2.7, mood="gold", label="mina_2" },
	{ t0=28.006, t1=29.606, p0=Vector3.new(19.2,8.0,-7.0), p1=Vector3.new(19.4,7.6,-7.6), l0=Vector3.new(19.4,5.4,-9.9), l1=Vector3.new(19.4,5.5,-9.9), fov0=48, fov1=44, kp=Vector2.new(17.6,-11.6), fp=Vector2.new(21.0,-11.6), op=Vector2.new(0,-140), ky=155, fy=-150, oy=180, ka="reach", fa="reach", oa="idle", clock=18.2, bright=2.5, mood="dusk", label="compare_0" },
	{ t0=29.606, t1=31.206, p0=Vector3.new(22.2,7.8,-5.6), p1=Vector3.new(21.4,7.4,-6.4), l0=Vector3.new(19.0,5.4,-10.0), l1=Vector3.new(19.0,5.5,-10.0), fov0=56, fov1=52, kp=Vector2.new(17.6,-11.6), fp=Vector2.new(21.0,-11.6), op=Vector2.new(0,-140), ky=155, fy=-150, oy=180, ka="click", fa="point", oa="idle", clock=18.2, bright=2.5, mood="dusk", label="compare_1" },
	{ t0=31.206, t1=32.807, p0=Vector3.new(19.0,8.4,-1.8), p1=Vector3.new(19.0,7.8,-3.0), l0=Vector3.new(19.2,5.6,-10.6), l1=Vector3.new(19.2,5.7,-10.8), fov0=64, fov1=60, kp=Vector2.new(17.6,-11.6), fp=Vector2.new(21.0,-11.6), op=Vector2.new(0,-140), ky=155, fy=-150, oy=180, ka="cheer", fa="cheer", oa="idle", clock=18.2, bright=2.5, mood="dusk", label="compare_2" },
	{ t0=32.851, t1=34.513, p0=Vector3.new(-16.0,11.2,-12.0), p1=Vector3.new(-11.0,10.2,-16.0), l0=Vector3.new(0.0,6.8,-26.0), l1=Vector3.new(0.0,7.2,-28.0), fov0=72, fov1=70, kp=Vector2.new(-2.0,-21.0), fp=Vector2.new(2.0,-21.0), op=Vector2.new(0,-140), ky=0, fy=0, oy=180, ka="run", fa="run", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="bridge_0" },
	{ t0=34.513, t1=36.176, p0=Vector3.new(13.5,9.5,-16.0), p1=Vector3.new(8.5,8.8,-20.5), l0=Vector3.new(0.0,6.4,-26.0), l1=Vector3.new(0.0,6.8,-28.0), fov0=66, fov1=62, kp=Vector2.new(-2.0,-24.5), fp=Vector2.new(2.0,-24.5), op=Vector2.new(0,-140), ky=0, fy=0, oy=180, ka="run", fa="run", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="bridge_1" },
	{ t0=36.176, t1=37.839, p0=Vector3.new(0.0,10.6,-12.0), p1=Vector3.new(0.0,9.6,-17.0), l0=Vector3.new(0.0,13.0,-48.0), l1=Vector3.new(0.0,15.0,-52.0), fov0=68, fov1=64, kp=Vector2.new(-2.0,-28.0), fp=Vector2.new(2.0,-28.0), op=Vector2.new(0,-140), ky=0, fy=0, oy=180, ka="run", fa="run", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="bridge_2" },
	{ t0=37.931, t1=39.651, p0=Vector3.new(-9.5,7.6,-22.5), p1=Vector3.new(-7.2,7.0,-24.5), l0=Vector3.new(0.0,5.6,-28.0), l1=Vector3.new(0.0,5.8,-28.0), fov0=66, fov1=62, kp=Vector2.new(-1.4,-28.0), fp=Vector2.new(1.6,-28.0), op=Vector2.new(0,-140), ky=115, fy=-115, oy=180, ka="reach", fa="wave", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="gust_0" },
	{ t0=39.651, t1=41.371, p0=Vector3.new(6.4,6.2,-24.0), p1=Vector3.new(4.8,5.8,-25.2), l0=Vector3.new(1.4,5.2,-28.0), l1=Vector3.new(1.4,5.4,-28.0), fov0=54, fov1=50, kp=Vector2.new(-1.4,-28.0), fp=Vector2.new(1.6,-28.0), op=Vector2.new(0,-140), ky=115, fy=-115, oy=180, ka="pull", fa="wave", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="gust_1" },
	{ t0=41.371, t1=43.09, p0=Vector3.new(0.0,7.4,-19.0), p1=Vector3.new(0.0,6.8,-21.0), l0=Vector3.new(0.0,5.6,-28.0), l1=Vector3.new(0.0,5.8,-28.0), fov0=64, fov1=60, kp=Vector2.new(-1.4,-28.0), fp=Vector2.new(1.6,-28.0), op=Vector2.new(0,-140), ky=115, fy=-115, oy=180, ka="cheer", fa="shrug", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="gust_2" },
	{ t0=43.166, t1=44.835, p0=Vector3.new(0.0,8.2,-31.5), p1=Vector3.new(0.0,7.6,-33.5), l0=Vector3.new(0.0,6.6,-44.2), l1=Vector3.new(0.0,6.8,-44.2), fov0=68, fov1=64, kp=Vector2.new(-2.0,-43.2), fp=Vector2.new(2.0,-43.2), op=Vector2.new(0,-140), ky=158, fy=-158, oy=180, ka="push", fa="pull", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="door_0" },
	{ t0=44.835, t1=46.503, p0=Vector3.new(5.4,6.6,-34.5), p1=Vector3.new(4.0,6.2,-36.0), l0=Vector3.new(2.2,5.6,-43.5), l1=Vector3.new(2.0,5.8,-43.5), fov0=56, fov1=52, kp=Vector2.new(-2.0,-43.2), fp=Vector2.new(2.0,-43.2), op=Vector2.new(0,-140), ky=158, fy=-158, oy=180, ka="pull", fa="pull", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="door_1" },
	{ t0=46.503, t1=48.172, p0=Vector3.new(-5.4,6.6,-34.5), p1=Vector3.new(-4.0,6.2,-36.0), l0=Vector3.new(-2.2,5.6,-43.5), l1=Vector3.new(-2.0,5.8,-43.5), fov0=56, fov1=52, kp=Vector2.new(-2.0,-43.2), fp=Vector2.new(2.0,-43.2), op=Vector2.new(0,-140), ky=158, fy=-158, oy=180, ka="push", fa="look", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="door_2" },
	{ t0=48.232, t1=50.1, p0=Vector3.new(0.0,10.8,-32.5), p1=Vector3.new(0.0,11.4,-34.2), l0=Vector3.new(0.0,10.8,-46.8), l1=Vector3.new(0.0,11.6,-46.8), fov0=70, fov1=66, kp=Vector2.new(-2.6,-43.2), fp=Vector2.new(2.6,-43.2), op=Vector2.new(0,-140), ky=165, fy=-165, oy=180, ka="look", fa="look", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="vault_0" },
	{ t0=50.1, t1=51.967, p0=Vector3.new(-4.2,11.4,-36.2), p1=Vector3.new(-3.2,11.8,-37.5), l0=Vector3.new(-0.8,10.2,-46.5), l1=Vector3.new(-0.4,10.8,-46.5), fov0=66, fov1=62, kp=Vector2.new(-2.6,-43.2), fp=Vector2.new(2.6,-43.2), op=Vector2.new(0,-140), ky=165, fy=-165, oy=180, ka="point", fa="look", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="vault_1" },
	{ t0=51.967, t1=53.835, p0=Vector3.new(4.2,10.6,-36.2), p1=Vector3.new(3.2,11.0,-37.5), l0=Vector3.new(-1.8,9.8,-46.8), l1=Vector3.new(-2.2,10.2,-46.8), fov0=60, fov1=56, kp=Vector2.new(-2.6,-43.2), fp=Vector2.new(2.6,-43.2), op=Vector2.new(0,-140), ky=165, fy=-165, oy=180, ka="reach", fa="point", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="vault_2" },
	{ t0=53.943, t1=55.526, p0=Vector3.new(5.2,6.8,-33.0), p1=Vector3.new(3.8,6.4,-34.8), l0=Vector3.new(0.0,7.4,-44.0), l1=Vector3.new(0.0,7.8,-44.0), fov0=60, fov1=56, kp=Vector2.new(-2.2,-43.2), fp=Vector2.new(2.2,-43.2), op=Vector2.new(0,-140), ky=162, fy=-162, oy=180, ka="reach", fa="reach", oa="idle", clock=16.8, bright=2.7, mood="gold", label="click_0" },
	{ t0=55.526, t1=57.109, p0=Vector3.new(-4.0,6.2,-34.6), p1=Vector3.new(-3.0,5.8,-36.0), l0=Vector3.new(-2.0,6.6,-44.5), l1=Vector3.new(-2.0,6.8,-44.5), fov0=52, fov1=48, kp=Vector2.new(-2.2,-43.2), fp=Vector2.new(2.2,-43.2), op=Vector2.new(0,-140), ky=162, fy=-162, oy=180, ka="click", fa="cheer", oa="idle", clock=16.8, bright=2.7, mood="gold", label="click_1" },
	{ t0=57.109, t1=58.693, p0=Vector3.new(0.0,9.6,-29.8), p1=Vector3.new(0.0,10.4,-32.0), l0=Vector3.new(0.0,10.5,-46.8), l1=Vector3.new(0.0,11.2,-46.8), fov0=70, fov1=66, kp=Vector2.new(-2.2,-43.2), fp=Vector2.new(2.2,-43.2), op=Vector2.new(0,-140), ky=162, fy=-162, oy=180, ka="cheer", fa="cheer", oa="idle", clock=16.8, bright=2.7, mood="gold", label="click_2" },
	{ t0=58.769, t1=60.562, p0=Vector3.new(7.8,6.8,-31.8), p1=Vector3.new(6.4,6.4,-33.4), l0=Vector3.new(3.6,5.2,-40.8), l1=Vector3.new(3.4,5.2,-40.8), fov0=60, fov1=56, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(3.2,-41.2), ky=158, fy=175, oy=-142, ka="look", fa="look", oa="wave", clock=20.2, bright=2.3, mood="bluehour", label="orin_0" },
	{ t0=60.562, t1=62.356, p0=Vector3.new(0.0,8.8,-28.2), p1=Vector3.new(0.0,8.2,-30.2), l0=Vector3.new(0.0,5.6,-41.5), l1=Vector3.new(0.0,5.8,-41.5), fov0=68, fov1=64, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(3.2,-41.2), ky=158, fy=175, oy=-142, ka="shrug", fa="wave", oa="point", clock=20.2, bright=2.3, mood="bluehour", label="orin_1" },
	{ t0=62.356, t1=64.15, p0=Vector3.new(6.0,6.0,-33.0), p1=Vector3.new(4.8,5.8,-34.4), l0=Vector3.new(3.2,5.2,-41.0), l1=Vector3.new(3.2,5.4,-41.0), fov0=52, fov1=48, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(3.2,-41.2), ky=158, fy=175, oy=-142, ka="look", fa="look", oa="wave", clock=20.2, bright=2.3, mood="bluehour", label="orin_2" },
	{ t0=64.242, t1=66.098, p0=Vector3.new(0.0,10.6,-26.5), p1=Vector3.new(0.0,11.4,-29.0), l0=Vector3.new(0.0,16.0,-43.5), l1=Vector3.new(0.0,17.2,-43.5), fov0=68, fov1=64, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.8,-42.5), ky=165, fy=175, oy=-165, ka="look", fa="look", oa="look", clock=20.2, bright=2.3, mood="bluehour", label="belfry_0" },
	{ t0=66.098, t1=67.954, p0=Vector3.new(8.0,9.6,-28.5), p1=Vector3.new(6.0,10.0,-30.5), l0=Vector3.new(0.0,14.5,-43.5), l1=Vector3.new(0.0,15.2,-43.5), fov0=64, fov1=60, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.8,-42.5), ky=165, fy=175, oy=-165, ka="look", fa="point", oa="look", clock=20.2, bright=2.3, mood="bluehour", label="belfry_1" },
	{ t0=67.954, t1=69.81, p0=Vector3.new(-5.2,6.8,-3.6), p1=Vector3.new(-5.4,7.0,-4.6), l0=Vector3.new(-6.2,6.6,-12.0), l1=Vector3.new(-6.2,6.8,-12.0), fov0=54, fov1=50, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.8,-42.5), ky=165, fy=175, oy=-165, ka="look", fa="look", oa="shrug", clock=20.2, bright=2.3, mood="bluehour", label="belfry_2" },
	{ t0=69.918, t1=72.11, p0=Vector3.new(6.4,5.8,-32.8), p1=Vector3.new(5.0,5.6,-34.2), l0=Vector3.new(2.8,5.0,-42.0), l1=Vector3.new(2.8,5.0,-42.0), fov0=54, fov1=50, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.8,-42.5), ky=158, fy=172, oy=-155, ka="look", fa="look", oa="shrug", clock=18.2, bright=2.5, mood="dusk", label="truth_0" },
	{ t0=72.11, t1=74.302, p0=Vector3.new(-5.2,5.8,-33.2), p1=Vector3.new(-4.0,5.6,-34.6), l0=Vector3.new(0.0,5.0,-42.0), l1=Vector3.new(0.0,5.0,-42.0), fov0=54, fov1=50, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.8,-42.5), ky=158, fy=172, oy=-155, ka="look", fa="shrug", oa="look", clock=18.2, bright=2.5, mood="dusk", label="truth_1" },
	{ t0=74.302, t1=76.494, p0=Vector3.new(0.0,8.8,-28.0), p1=Vector3.new(0.0,8.2,-30.2), l0=Vector3.new(0.0,5.8,-42.0), l1=Vector3.new(0.0,6.0,-42.0), fov0=68, fov1=64, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.8,-42.5), ky=158, fy=172, oy=-155, ka="look", fa="look", oa="shrug", clock=18.2, bright=2.5, mood="dusk", label="truth_2" },
	{ t0=76.634, t1=78.314, p0=Vector3.new(0.0,14.5,19.0), p1=Vector3.new(2.0,12.2,14.0), l0=Vector3.new(0.0,6.2,-16.0), l1=Vector3.new(0.0,6.6,-20.0), fov0=74, fov1=70, kp=Vector2.new(-3.2,-5.0), fp=Vector2.new(2.6,-5.0), op=Vector2.new(0,-140), ky=165, fy=-165, oy=180, ka="look", fa="look", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="city_0" },
	{ t0=78.314, t1=79.994, p0=Vector3.new(-4.8,6.8,1.5), p1=Vector3.new(-6.0,6.2,-0.5), l0=Vector3.new(-14.0,5.2,-11.0), l1=Vector3.new(-13.5,5.0,-10.8), fov0=64, fov1=60, kp=Vector2.new(-3.2,-5.0), fp=Vector2.new(2.6,-5.0), op=Vector2.new(0,-140), ky=165, fy=-165, oy=180, ka="shrug", fa="look", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="city_1" },
	{ t0=79.994, t1=81.674, p0=Vector3.new(0.0,8.2,9.5), p1=Vector3.new(0.0,7.6,7.0), l0=Vector3.new(0.0,5.2,-14.0), l1=Vector3.new(0.0,5.4,-14.0), fov0=66, fov1=62, kp=Vector2.new(-3.2,-5.0), fp=Vector2.new(2.6,-5.0), op=Vector2.new(0,-140), ky=165, fy=-165, oy=180, ka="look", fa="point", oa="idle", clock=20.2, bright=2.3, mood="bluehour", label="city_2" },
	{ t0=81.766, t1=83.651, p0=Vector3.new(0.0,8.0,-29.0), p1=Vector3.new(0.0,7.4,-31.0), l0=Vector3.new(0.0,6.0,-42.5), l1=Vector3.new(0.0,6.2,-42.5), fov0=68, fov1=64, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.8,-42.5), ky=158, fy=178, oy=-158, ka="look", fa="point", oa="shrug", clock=18.2, bright=2.5, mood="dusk", label="choice_0" },
	{ t0=83.651, t1=85.535, p0=Vector3.new(-4.6,5.8,-33.2), p1=Vector3.new(-3.4,5.6,-34.6), l0=Vector3.new(0.0,5.2,-42.0), l1=Vector3.new(0.0,5.3,-42.0), fov0=54, fov1=50, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.8,-42.5), ky=158, fy=178, oy=-158, ka="look", fa="cheer", oa="look", clock=18.2, bright=2.5, mood="dusk", label="choice_1" },
	{ t0=85.535, t1=87.42, p0=Vector3.new(4.8,5.8,-33.2), p1=Vector3.new(3.6,5.6,-34.6), l0=Vector3.new(2.6,5.2,-42.0), l1=Vector3.new(2.6,5.3,-42.0), fov0=54, fov1=50, kp=Vector2.new(-2.8,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.8,-42.5), ky=158, fy=178, oy=-158, ka="point", fa="reach", oa="reach", clock=18.2, bright=2.5, mood="dusk", label="choice_2" },
	{ t0=87.544, t1=89.412, p0=Vector3.new(0.0,7.2,-29.5), p1=Vector3.new(0.0,6.8,-31.2), l0=Vector3.new(0.0,6.4,-42.5), l1=Vector3.new(0.0,7.2,-42.5), fov0=66, fov1=62, kp=Vector2.new(-2.4,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.4,-42.5), ky=155, fy=178, oy=-155, ka="pull", fa="pull", oa="pull", clock=16.8, bright=2.7, mood="gold", label="pull_0" },
	{ t0=89.412, t1=91.279, p0=Vector3.new(6.8,11.2,-26.5), p1=Vector3.new(4.8,12.2,-29.0), l0=Vector3.new(0.0,15.8,-43.5), l1=Vector3.new(0.0,17.0,-43.5), fov0=62, fov1=58, kp=Vector2.new(-2.4,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.4,-42.5), ky=155, fy=178, oy=-155, ka="pull", fa="pull", oa="pull", clock=16.8, bright=2.7, mood="gold", label="pull_1" },
	{ t0=91.279, t1=93.147, p0=Vector3.new(-5.8,7.2,-31.0), p1=Vector3.new(-4.2,6.8,-32.8), l0=Vector3.new(0.0,11.0,-43.0), l1=Vector3.new(0.0,12.5,-43.0), fov0=66, fov1=62, kp=Vector2.new(-2.4,-42.5), fp=Vector2.new(0.0,-42.0), op=Vector2.new(2.4,-42.5), ky=155, fy=178, oy=-155, ka="pull", fa="pull", oa="pull", clock=16.8, bright=2.7, mood="gold", label="pull_2" },
	{ t0=93.287, t1=95.257, p0=Vector3.new(-5.2,6.8,-3.6), p1=Vector3.new(-5.4,7.0,-4.6), l0=Vector3.new(-6.2,6.6,-12.0), l1=Vector3.new(-6.2,6.8,-12.0), fov0=56, fov1=52, kp=Vector2.new(-2.8,-5.0), fp=Vector2.new(0.0,-5.0), op=Vector2.new(2.8,-5.0), ky=162, fy=178, oy=-162, ka="cheer", fa="cheer", oa="cheer", clock=7.2, bright=3.1, mood="sunrise", label="chime_0" },
	{ t0=95.257, t1=97.227, p0=Vector3.new(0.0,10.6,12.5), p1=Vector3.new(0.0,11.2,15.0), l0=Vector3.new(0.0,18.0,-48.0), l1=Vector3.new(0.0,22.0,-52.0), fov0=70, fov1=72, kp=Vector2.new(-2.8,-5.0), fp=Vector2.new(0.0,-5.0), op=Vector2.new(2.8,-5.0), ky=162, fy=178, oy=-162, ka="cheer", fa="cheer", oa="cheer", clock=7.2, bright=3.1, mood="sunrise", label="chime_1" },
	{ t0=97.227, t1=99.197, p0=Vector3.new(-8.8,9.6,8.5), p1=Vector3.new(-6.2,10.0,6.0), l0=Vector3.new(0.0,8.2,-18.0), l1=Vector3.new(0.0,9.5,-22.0), fov0=70, fov1=68, kp=Vector2.new(-2.8,-5.0), fp=Vector2.new(0.0,-5.0), op=Vector2.new(2.8,-5.0), ky=162, fy=178, oy=-162, ka="cheer", fa="cheer", oa="cheer", clock=7.2, bright=3.1, mood="sunrise", label="chime_2" },
	{ t0=99.321, t1=101.268, p0=Vector3.new(0.0,8.2,10.5), p1=Vector3.new(-0.8,7.6,8.2), l0=Vector3.new(0.0,5.6,-13.5), l1=Vector3.new(0.0,5.8,-14.0), fov0=68, fov1=64, kp=Vector2.new(-3.0,-5.0), fp=Vector2.new(0.0,-5.0), op=Vector2.new(3.0,-5.0), ky=165, fy=178, oy=-165, ka="wave", fa="cheer", oa="cheer", clock=7.2, bright=3.1, mood="sunrise", label="plaza_0" },
	{ t0=101.268, t1=103.216, p0=Vector3.new(4.6,6.8,5.8), p1=Vector3.new(3.2,6.4,4.4), l0=Vector3.new(0.0,5.2,-5.0), l1=Vector3.new(0.0,5.4,-5.0), fov0=62, fov1=58, kp=Vector2.new(-3.0,-5.0), fp=Vector2.new(0.0,-5.0), op=Vector2.new(3.0,-5.0), ky=165, fy=178, oy=-165, ka="cheer", fa="wave", oa="cheer", clock=7.2, bright=3.1, mood="sunrise", label="plaza_1" },
	{ t0=103.216, t1=105.163, p0=Vector3.new(0.0,11.2,16.5), p1=Vector3.new(0.0,11.8,19.0), l0=Vector3.new(0.0,8.2,-22.0), l1=Vector3.new(0.0,9.2,-26.0), fov0=74, fov1=72, kp=Vector2.new(-3.0,-5.0), fp=Vector2.new(0.0,-5.0), op=Vector2.new(3.0,-5.0), ky=165, fy=178, oy=-165, ka="cheer", fa="cheer", oa="wave", clock=7.2, bright=3.1, mood="sunrise", label="plaza_2" },
	{ t0=105.239, t1=107.182, p0=Vector3.new(1.8,4.8,0.2), p1=Vector3.new(0.9,4.5,-0.6), l0=Vector3.new(-0.2,2.8,-4.6), l1=Vector3.new(-0.2,3.0,-4.6), fov0=52, fov1=48, kp=Vector2.new(-3.0,-5.2), fp=Vector2.new(0.0,-5.0), op=Vector2.new(3.0,-5.2), ky=160, fy=178, oy=-160, ka="cheer", fa="wave", oa="shrug", clock=7.2, bright=3.1, mood="sunrise", label="end_0" },
	{ t0=107.182, t1=109.124, p0=Vector3.new(-4.2,6.4,4.8), p1=Vector3.new(-2.6,6.0,3.8), l0=Vector3.new(0.0,5.2,-5.0), l1=Vector3.new(0.0,5.4,-5.0), fov0=62, fov1=58, kp=Vector2.new(-3.0,-5.2), fp=Vector2.new(0.0,-5.0), op=Vector2.new(3.0,-5.2), ky=160, fy=178, oy=-160, ka="wave", fa="cheer", oa="cheer", clock=7.2, bright=3.1, mood="sunrise", label="end_1" },
	{ t0=109.124, t1=111.067, p0=Vector3.new(0.0,9.6,12.5), p1=Vector3.new(0.0,12.2,21.0), l0=Vector3.new(0.0,8.8,-24.0), l1=Vector3.new(0.0,11.0,-28.0), fov0=70, fov1=74, kp=Vector2.new(-3.0,-5.2), fp=Vector2.new(0.0,-5.0), op=Vector2.new(3.0,-5.2), ky=160, fy=178, oy=-160, ka="cheer", fa="cheer", oa="wave", clock=7.2, bright=3.1, mood="sunrise", label="end_2" },
}

local function getShot(t: number)
	t = math.clamp(t, 0, 111.067)
	for _, s in ipairs(SHOTS) do
		if t >= s.t0 and t <= s.t1 then return s end
	end
	return SHOTS[#SHOTS]
end

local function setSignText(m: Instance?, main: string, sub: string?, mainColor: Color3?)
	if not m then return end
	local b = m:FindFirstChild("Board")
	local gui = b and b:FindFirstChild("FaceGui")
	if not gui then return end
	local ml = gui:FindFirstChild("MainText") :: TextLabel?
	if ml then ml.Text = main; if mainColor then ml.TextColor3 = mainColor end end
	local sl = gui:FindFirstChild("SubText") :: TextLabel?
	if sl and sub then sl.Text = sub end
end

local function frame(t: number)
	local s = getShot(t)
	local u = ease((t - s.t0) / math.max(0.01, s.t1 - s.t0))

	Lighting.ClockTime = s.clock
	Lighting.Brightness = s.bright
	local mc = MOODS[s.mood] or MOODS.day
	Lighting.Ambient = mc[1]; Lighting.OutdoorAmbient = mc[2]

	local kb = (s.ka == "run" or s.ka == "cheer") and math.abs(math.sin(t * 9.0)) * 0.22 or math.sin(t * 3.1) * 0.04
	local fb = (s.fa == "run" or s.fa == "cheer") and math.abs(math.sin(t * 9.0 + 1.1)) * 0.22 or math.sin(t * 3.1 + 1.1) * 0.04
	local ob = (s.oa == "cheer") and math.abs(math.sin(t * 8.5 + 2.0)) * 0.20 or math.sin(t * 3.1 + 2.0) * 0.04

	kite:PivotTo(CFrame.new(s.kp.X, groundY(s.kp.X, s.kp.Y) + R.kOff + kb, s.kp.Y) * CFrame.Angles(0, math.rad(s.ky), 0))
	friend:PivotTo(CFrame.new(s.fp.X, groundY(s.fp.X, s.fp.Y) + R.fOff + fb, s.fp.Y) * CFrame.Angles(0, math.rad(s.fy), 0))
	orin:PivotTo(CFrame.new(s.op.X, groundY(s.op.X, s.op.Y) + R.oOff + ob, s.op.Y) * CFrame.Angles(0, math.rad(s.oy), 0))

	applyPose(R.k, s.ka, t, 0.0)
	applyPose(R.f, s.fa, t, 1.3)
	applyPose(R.o, s.oa, t, 2.6)

	-- MINUTE DETAIL #1: Physical blank calendar PAGE FLIP on "wakes up completely blank!" (t=1.2..3.6s)
	if flipPage then
		if t >= 0.8 and t <= 4.2 then
			local fu = math.clamp((t - 1.2) / 1.8, 0, 1)
			local ang = math.rad(-160 + fu * 160)
			-- Hinge cleanly at top edge of calendar board!
			flipPage.CFrame = CFrame.new(0, R.calTopY, -14.12) * CFrame.Angles(ang, 0, 0) * CFrame.new(0, -2.5, 0)
		elseif t >= 99.32 then
			flipPage.CFrame = CFrame.new(0, -120, 0)
		else
			flipPage.CFrame = CFrame.new(0, R.calTopY - 2.5, -14.12)
		end
	end

	-- MINUTE DETAIL #2: 6 Flying Blank Calendar Pages whipping across StoneBridge!
	for i, pg in ipairs(flyingPages) do
		if t >= 32.85 - 0.5 and t <= 43.09 then
			local dt = t - 32.85
			local x = -10.0 + ((dt * 6.5 + i * 3.7) % 20.0)
			local y = groundY(0, -25.5) + 2.8 + math.sin(dt * 4.2 + i * 1.4) * 1.8 + (i % 3) * 0.8
			local z = -22.5 - (i * 1.1) + math.cos(dt * 3.0 + i) * 1.2
			pg.CFrame = CFrame.new(x, y, z) * CFrame.Angles(dt * 3.2 + i, dt * 2.1, dt * 4.0)
		else
			pg.CFrame = CFrame.new(0, -120, 0)
		end
	end

	-- Dynamic signs
	if t >= 99.32 then
		setSignText(calBoard, "PICNIC DAY!", "TOMORROW: OPEN!", Color3.fromRGB(28, 128, 62))
	else
		setSignText(calBoard, " ", "TOMORROW:  ______", Color3.fromRGB(40, 40, 40))
	end
	if t >= 93.29 then
		setSignText(clockSign, "12:00", "MIDNIGHT!", Color3.fromRGB(255, 232, 92))
	else
		setSignText(clockSign, "11:59", "TOWN CLOCK", Color3.fromRGB(255, 198, 72))
	end

	if needle then
		local spin = (t < 28.0) and (t * 4.5) or math.sin(t * 2.0) * 0.08
		needle.CFrame = R.needleBase * CFrame.Angles(0, spin, 0)
	end

	if tooth then
		if t >= 22.0 and t < 33.0 then
			tooth:PivotTo(CFrame.new(20.9, groundY(20.9, -9.8) + 3.6 + math.sin(t * 3.0) * 0.15, -9.8) * CFrame.Angles(0, t * 2.0, 0))
		elseif t >= 52.0 and t < 59.0 then
			tooth:PivotTo(CFrame.new(-1.8, groundY(-1.8, -44.2) + 5.6 + math.sin(t * 4.0) * 0.18, -44.2) * CFrame.Angles(0, t * 2.4, 0))
		else
			tooth:PivotTo(CFrame.new(0, -120, 0))
		end
	end

	if ironBar then
		local lift = (t > 43.17 + 2.5) and math.min(4.0, (t - (43.17 + 2.5)) * 1.4) or 0
		ironBar.CFrame = R.ironBase * CFrame.new(0, lift, 0)
	end

	-- ALL 3 giant interlocking BrassGears spin awake after insert_tooth!
	local gearSpin = (t >= 53.94 + 1.8) and ((t - 53.94) * 0.95) or 0
	if g1 then g1:PivotTo(R.g1Base * CFrame.Angles(0, 0, gearSpin)) end
	if g2 then g2:PivotTo(R.g2Base * CFrame.Angles(0, 0, -gearSpin * 1.35)) end
	if g3 then g3:PivotTo(R.g3Base * CFrame.Angles(0, 0, gearSpin * 1.15)) end

	if bell then
		local sw = (t >= 87.54 and t <= 93.29 + 6.0) and math.sin((t - 87.54) * 4.8) * 0.52 or 0
		bell:PivotTo(R.bellBase * CFrame.Angles(sw, 0, 0))
	end

	if lantern then
		if s.op.Y > -80 then
			lantern.CFrame = CFrame.new(s.op.X + 1.35, groundY(s.op.X, s.op.Y) + 4.4 + math.sin(t * 4.0) * 0.15, s.op.Y + 0.6)
		else
			lantern.CFrame = CFrame.new(0, -120, 0)
		end
	end

	if sparrow then
		local bx = math.sin(t * 0.48) * 9.5 + 1.2
		local by = 15.8 + math.cos(t * 0.95) * 1.2
		local bz = -16.5 + math.cos(t * 0.36) * 5.0
		local byaw = math.atan2(math.cos(t * 0.48) * 9.5, -math.sin(t * 0.36) * 5.0)
		sparrow:PivotTo(CFrame.new(bx, by, bz) * CFrame.Angles(0, byaw, math.sin(t * 1.3) * 0.12))
	end

	local pos = s.p0:Lerp(s.p1, u)
	local d0 = (s.l0 - s.p0); local d1 = (s.l1 - s.p1)
	local dir = blendDir(d0, d1, u)
	local look = pos + dir * ((d0.Magnitude + d1.Magnitude) * 0.5)
	local fov = s.fov0 + (s.fov1 - s.fov0) * u

	local cam = Workspace.CurrentCamera
	cam.CameraType = Enum.CameraType.Scriptable
	cam.FieldOfView = fov
	cam.CFrame = CFrame.lookAt(pos, look)
	return s.label
end

_G.E08V5 = { frame = frame, count = #SHOTS, dur = 111.067 }
return "LOADED_V5:" .. tostring(#SHOTS)
