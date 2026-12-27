--!strict
-- v4_laSenu/frame_place1.luau
-- Installs a pure-function _G.E08V4.frame(t) + _G.E08V4.measure(t) for Place 1 (0.00 - 16.51s)
-- Follows laSenu/roblox-in-this-town strictly:
--   * Base player camera (FOV 58-66, height 7-11 studs, 9-16 studs away, 2+ characters in frame)
--   * Angle-based yaw/pitch camera direction blending (no vector cancellation)
--   * Line-of-sight raycast check against Buildings (ignores tree crowns/lamps)
--   * Pure Motor6D.C0 acting poses (rest C0s cached ONCE, never read back mid-pose)

local Workspace = game:GetService("Workspace")
local HttpService = game:GetService("HttpService")

local world = Workspace:WaitForChild("V4Place1")
local buildings = world:WaitForChild("Buildings")
local props = world:WaitForChild("Props")
local sparrow = props:FindFirstChild("RealSparrow") :: Model?
local gu = Workspace:WaitForChild("GravityUmbrella")
local kite = gu:WaitForChild("LeadDummy") :: Model
local friend = gu:WaitForChild("Friend") :: Model

local rayGround = RaycastParams.new()
rayGround.FilterType = Enum.RaycastFilterType.Include
rayGround.FilterDescendantsInstances = { Workspace.Terrain }

local function groundY(x: number, z: number): number
	local r = Workspace:Raycast(Vector3.new(x, 80, z), Vector3.new(0, -140, 0), rayGround)
	return r and r.Position.Y or 2.20
end

local rayLOS = RaycastParams.new()
rayLOS.FilterType = Enum.RaycastFilterType.Include
rayLOS.FilterDescendantsInstances = { buildings }

-- Cache rest C0s ONCE inside _G so re-running never compounds offsets
if not _G.E08V4_REST then
	local function cap(rig: Model)
		local t = {}
		for _, d in ipairs(rig:GetDescendants()) do
			if d:IsA("Motor6D") then
				t[d.Name] = { m = d, c0 = d.C0 }
			end
		end
		return t
	end
	local function off(rig: Model): number
		local cf, sz = rig:GetBoundingBox()
		return rig:GetPivot().Position.Y - (cf.Position.Y - sz.Y / 2)
	end
	_G.E08V4_REST = { k = cap(kite), f = cap(friend), kOff = off(kite), fOff = off(friend) }
end

local REST = _G.E08V4_REST

local function easeInOut(u: number): number
	u = math.clamp(u, 0, 1)
	return u * u * (3 - 2 * u)
end

-- Exact angle-based direction blending (pipeline.md §3)
local function dirAngles(d: Vector3): (number, number)
	local m = d.Magnitude
	if m < 1e-4 then return 0, 0 end
	return math.atan2(-d.X, -d.Z), math.asin(math.clamp(d.Y / m, -1, 1))
end

local function blendDir(d1: Vector3, d2: Vector3, u: number): Vector3
	local y1, p1 = dirAngles(d1)
	local y2, p2 = dirAngles(d2)
	local dy = ((y2 - y1 + math.pi) % (2 * math.pi)) - math.pi
	local yaw = y1 + dy * u
	local pitch = p1 + (p2 - p1) * u
	return Vector3.new(-math.sin(yaw) * math.cos(pitch), math.sin(pitch), -math.cos(yaw) * math.cos(pitch))
end

local function applyPose(motors: any, action: string, t: number)
	for _, entry in pairs(motors) do
		if entry.m and entry.m.Parent then
			entry.m.C0 = entry.c0
			entry.m.Transform = CFrame.identity
		end
	end
	local rs = motors["Right Shoulder"] or motors["RightShoulder"]
	local ls = motors["Left Shoulder"] or motors["LeftShoulder"]
	local neck = motors["Neck"]
	local r6 = motors["Right Shoulder"] ~= nil
	local bob = math.sin(t * 2.6) * 0.06
	local sgn = r6 and 1 or -1

	if action == "wave" and rs then
		local sw = math.sin(t * 6.0) * 0.35
		rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * (2.35 + sw))
	elseif action == "point" and rs then
		rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * (1.45 + bob))
		if neck then neck.m.C0 = neck.c0 * CFrame.Angles(0, -0.18, 0) end
	elseif action == "shrug" and rs and ls then
		rs.m.C0 = rs.c0 * CFrame.Angles(0.35, 0, sgn * (0.95 + bob))
		ls.m.C0 = ls.c0 * CFrame.Angles(0.35, 0, -sgn * (0.95 + bob))
	elseif action == "look" and neck then
		neck.m.C0 = neck.c0 * CFrame.Angles(-0.12 + bob * 0.5, math.sin(t * 1.4) * 0.22, 0)
	elseif action == "walk" then
		local swing = math.sin(t * 8.0) * 0.55
		local rh = motors["Right Hip"] or motors["RightHip"]
		local lh = motors["Left Hip"] or motors["LeftHip"]
		if rs then rs.m.C0 = rs.c0 * CFrame.Angles(0, 0, sgn * -swing * 0.65) end
		if ls then ls.m.C0 = ls.c0 * CFrame.Angles(0, 0, -sgn * -swing * 0.65) end
		if rh then rh.m.C0 = rh.c0 * CFrame.Angles(0, 0, sgn * swing) end
		if lh then lh.m.C0 = lh.c0 * CFrame.Angles(0, 0, -sgn * swing) end
	end
end

-- Place 1 Stations anchored strictly to voice-timeline.json (0.00 - 16.51s)
-- Station 0: 0.00-2.60  blank_hook A  (Player camera wide-medium: Kite + Friend + Blank Calendar + Clock Tower!)
-- Station 1: 2.60-5.34  blank_hook B  (Gentle glide closer, still showing BOTH characters + Blank Calendar!)
-- Station 2: 5.34-8.20  street_signs A (Player camera glides slightly right -> reveals TODAY sign + Sparrow!)
-- Station 3: 8.20-11.02 street_signs B (Slightly wider pulling up to show Clock Tower + Square!)
-- Station 4: 11.02-13.80 bakery_problem A (Move toward REAL Bakery + 0 LOAVES? sign, both characters visible!)
-- Station 5: 13.80-16.51 bakery_problem B (Medium two-shot outside Bakery, Kite shrugs, Friend looks!)
local G = groundY(0, -5)
local STATIONS = {
	{ t0 = 0.00, t1 = 2.60, p0 = Vector3.new(0.0, G+7.2, 7.5), p1 = Vector3.new(-1.0, G+6.6, 5.2), l0 = Vector3.new(0.0, G+4.6, -12.0), l1 = Vector3.new(-0.3, G+4.4, -12.0), fov0 = 64, fov1 = 62,
	  kp = Vector3.new(-2.1, 0, -5.0), fp = Vector3.new(2.1, 0, -5.0), ky = 165, fy = -165, ka = "wave", fa = "look", label = "hook_wide" },
	{ t0 = 2.60, t1 = 5.34, p0 = Vector3.new(-1.0, G+6.6, 5.2), p1 = Vector3.new(1.2, G+6.0, 4.4), l0 = Vector3.new(-0.3, G+4.4, -12.0), l1 = Vector3.new(0.2, G+4.6, -13.0), fov0 = 62, fov1 = 58,
	  kp = Vector3.new(-2.1, 0, -5.0), fp = Vector3.new(2.1, 0, -5.0), ky = 160, fy = -158, ka = "shrug", fa = "point", label = "hook_calendar" },
	{ t0 = 5.34, t1 = 8.20, p0 = Vector3.new(1.2, G+6.2, 6.2), p1 = Vector3.new(2.2, G+6.8, 9.0), l0 = Vector3.new(0.4, G+4.6, -11.5), l1 = Vector3.new(1.6, G+4.9, -9.0), fov0 = 60, fov1 = 64,
	  kp = Vector3.new(-1.8, 0, -5.0), fp = Vector3.new(2.0, 0, -5.0), ky = 152, fy = -148, ka = "point", fa = "look", label = "today_sign" },
	{ t0 = 8.20, t1 = 11.02, p0 = Vector3.new(2.2, G+6.8, 9.0), p1 = Vector3.new(0.0, G+8.4, 13.0), l0 = Vector3.new(1.6, G+4.9, -9.0), l1 = Vector3.new(0.0, G+8.2, -24.0), fov0 = 64, fov1 = 66,
	  kp = Vector3.new(-1.8, 0, -5.0), fp = Vector3.new(2.0, 0, -5.0), ky = 162, fy = -162, ka = "look", fa = "look", label = "square_tower" },
	{ t0 = 11.02, t1 = 13.80, p0 = Vector3.new(-2.2, G+6.8, 2.0), p1 = Vector3.new(-3.8, G+6.2, 0.2), l0 = Vector3.new(-12.5, G+5.0, -11.5), l1 = Vector3.new(-12.2, G+4.8, -11.0), fov0 = 64, fov1 = 62,
	  kp = Vector3.new(-10.5, 0, -8.5), fp = Vector3.new(-8.6, 0, -10.8), ky = 138, fy = 122, ka = "walk", fa = "walk", label = "bakery_approach" },
	{ t0 = 13.80, t1 = 16.51, p0 = Vector3.new(-3.8, G+6.2, 0.2), p1 = Vector3.new(-4.8, G+5.6, -1.2), l0 = Vector3.new(-11.8, G+4.8, -10.5), l1 = Vector3.new(-11.2, G+4.6, -10.2), fov0 = 62, fov1 = 58,
	  kp = Vector3.new(-10.5, 0, -8.5), fp = Vector3.new(-8.6, 0, -10.8), ky = 142, fy = 126, ka = "shrug", fa = "look", label = "bakery_reaction" },
}

local function getStation(t: number)
	t = math.clamp(t, 0, 16.51)
	for _, s in ipairs(STATIONS) do
		if t >= s.t0 and t <= s.t1 then return s end
	end
	return STATIONS[#STATIONS]
end

local function frame(t: number)
	local s = getStation(t)
	local u = easeInOut((t - s.t0) / math.max(0.01, s.t1 - s.t0))

	local kgy = groundY(s.kp.X, s.kp.Z)
	local fgy = groundY(s.fp.X, s.fp.Z)
	kite:PivotTo(CFrame.new(s.kp.X, kgy + REST.kOff, s.kp.Z) * CFrame.Angles(0, math.rad(s.ky), 0))
	friend:PivotTo(CFrame.new(s.fp.X, fgy + REST.fOff, s.fp.Z) * CFrame.Angles(0, math.rad(s.fy), 0))
	applyPose(REST.k, s.ka, t)
	applyPose(REST.f, s.fa, t)

	if sparrow then
		local bx = math.sin(t * 0.45) * 9.0 + 1.5
		local by = G + 13.8 + math.cos(t * 0.9) * 1.1
		local bz = -17.5 + math.cos(t * 0.35) * 4.5
		local yaw = math.atan2(math.cos(t * 0.45) * 9.0, -math.sin(t * 0.35) * 4.5)
		sparrow:PivotTo(CFrame.new(bx, by, bz) * CFrame.Angles(0, yaw, math.sin(t * 1.2) * 0.1))
	end

	local pos = s.p0:Lerp(s.p1, u)
	local d0 = (s.l0 - s.p0)
	local d1 = (s.l1 - s.p1)
	local dir = blendDir(d0, d1, u)
	local look = pos + dir * ((d0.Magnitude + d1.Magnitude) * 0.5)
	local fov = s.fov0 + (s.fov1 - s.fov0) * u

	local cam = Workspace.CurrentCamera
	cam.CameraType = Enum.CameraType.Scriptable
	cam.FieldOfView = fov
	cam.CFrame = CFrame.lookAt(pos, look)

	return { label = s.label, pos = pos, look = look, fov = fov }
end

local function measure(t: number)
	local info = frame(t)
	local cam = Workspace.CurrentCamera
	local vp = cam.ViewportSize
	-- Exact centered 9:16 crop inside measured viewport (pipeline.md §2)
	local cropW = math.floor(vp.Y * 9 / 16 + 0.5)
	local left = (vp.X - cropW) * 0.5
	local right = left + cropW

	local heads = {}
	local inFrame = 0
	local maxHeadShare = 0
	local blockedAny = false

	for _, pair in ipairs({ { "Kite", kite }, { "Friend", friend } }) do
		local name, rig = pair[1], pair[2]
		local head = rig:FindFirstChild("Head") :: BasePart?
		if head then
			local hp = head.Position
			local screenPt, onScreen = cam:WorldToViewportPoint(hp)
			local topPt = cam:WorldToViewportPoint(hp + Vector3.new(0, head.Size.Y * 0.5, 0))
			local botPt = cam:WorldToViewportPoint(hp - Vector3.new(0, head.Size.Y * 0.5, 0))
			local headShare = math.abs(botPt.Y - topPt.Y) / math.max(1, vp.Y)
			local inside916 = onScreen and screenPt.Z > 0 and screenPt.X >= left and screenPt.X <= right and screenPt.Y >= 0 and screenPt.Y <= vp.Y
			local r = Workspace:Raycast(info.pos, hp - info.pos, rayLOS)
			local blocked = r ~= nil
			if blocked then blockedAny = true end
			if inside916 and not blocked then
				inFrame += 1
				if headShare > maxHeadShare then maxHeadShare = headShare end
			end
			table.insert(heads, { name = name, inside916 = inside916, blocked = blocked, headPct = math.floor(headShare * 1000) / 10 })
		end
	end

	return {
		t = math.floor(t * 100) / 100,
		label = info.label,
		fov = math.floor(info.fov * 10) / 10,
		camY = math.floor((info.pos.Y - G) * 10) / 10,
		inFrame = inFrame,
		maxHeadPct = math.floor(maxHeadShare * 1000) / 10,
		blocked = blockedAny,
		heads = heads,
	}
end

_G.E08V4 = { frame = frame, measure = measure }

local samples = {}
for t = 0.0, 16.5, 1.0 do
	table.insert(samples, measure(t))
end
Workspace.CurrentCamera.CameraType = Enum.CameraType.Fixed
return HttpService:JSONEncode({ vp = { Workspace.CurrentCamera.ViewportSize.X, Workspace.CurrentCamera.ViewportSize.Y }, samples = samples })
