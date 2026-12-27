--!strict
-- AUTO-GENERATED V8 Director (60 shots, 4 clean sets, animated faces, stair walk, satchel catch!)
local Workspace = game:GetService("Workspace")
local Lighting = game:GetService("Lighting")

local W = Workspace:WaitForChild("V6World")
local B = W:WaitForChild("Buildings")
local D = W:WaitForChild("Dynamic")
local P = W:WaitForChild("Props")
local westTrees=P:FindFirstChild("PerimeterTrees_W")
local treeParts={}
if westTrees then
    for _, part in ipairs(westTrees:GetDescendants()) do
        if part:IsA("BasePart") then table.insert(treeParts,{part=part,transparency=part.LocalTransparencyModifier}) end
    end
end
local gu = Workspace:WaitForChild("GravityUmbrella")
-- Physical set surfaces remain anchored; visible set pieces have collision,
-- query and native material physics. No wholesale unanchoring of the scenery.
local materialStats={solid=0,decorative=0,properties=0}
local solidTree={}
for _, part in ipairs(W:GetDescendants()) do
    if part:IsA("BasePart") then
        local special = part.Name=="V6FaceCard" or part.Name=="FlyingPage" or string.match(part.Name,"^FlyingPage_")
        local solid=(part.Transparency<0.95 or part.CanCollide) and not special
        part.Anchored=true
        part.CanCollide=solid
        part.CanQuery=solid
        part.CanTouch=solid
        if solid then materialStats.solid+=1 else materialStats.decorative+=1 end
        local ok=pcall(function() part.CustomPhysicalProperties=PhysicalProperties.new(part.Material) end)
        if ok then materialStats.properties+=1 end
        if westTrees and part:IsDescendantOf(westTrees) then solidTree[part]=solid end
    end
end
-- Exact-shape overlap probe sits outside the included world folders.
local probe=Workspace:FindFirstChild("KiteV8CollisionProbe") :: Part?
if not probe then
    probe=Instance.new("Part");probe.Name="KiteV8CollisionProbe";probe.Parent=Workspace
end
probe.Anchored=true;probe.Transparency=1;probe.CanCollide=false;probe.CanTouch=false;probe.CanQuery=false
probe.CFrame=CFrame.new(0,-500,0)
local overlap=OverlapParams.new()
overlap.FilterType=Enum.RaycastFilterType.Include
overlap.FilterDescendantsInstances={B,P}
overlap.RespectCanCollide=true
overlap.MaxParts=24
local sweep=RaycastParams.new()
sweep.FilterType=Enum.RaycastFilterType.Include
sweep.FilterDescendantsInstances={B,P,Workspace.Terrain}
sweep.RespectCanCollide=true
local physicsFrame={}


local kite = gu:WaitForChild("LeadDummy") :: Model
local friend = gu:WaitForChild("Friend") :: Model
local orin = gu:WaitForChild("CaretakerOrin") :: Model
local baker = gu:WaitForChild("TownBaker") :: Model
local kid1 = gu:WaitForChild("Kid1") :: Model
local kid2 = gu:WaitForChild("Kid2") :: Model

local sparrow = D:FindFirstChild("RealSparrow") :: Model?
local calBoard = D:FindFirstChild("BlankCalendarBoard")
local calBoardPart = calBoard and calBoard:FindFirstChild("Board")
local chalkGui = calBoardPart and calBoardPart:FindFirstChild("ChalkArt") :: SurfaceGui?
local flipPage = D:FindFirstChild("CalendarFlipPage") :: BasePart?
local clockSign = D:FindFirstChild("ClockDialSign")
local g1 = D:FindFirstChild("MainBrassGear") :: Model?
local g2 = D:FindFirstChild("SideBrassGear") :: Model?
local g3 = D:FindFirstChild("ThirdBrassGear") :: Model?
local bell = D:FindFirstChild("RealBronzeBell") :: Model?
local ironBar = D:FindFirstChild("TowerIronBar") :: BasePart?
local compass = D:FindFirstChild("BrassCompass")
local needle = compass and compass:FindFirstChild("Needle") :: BasePart?
local tooth = D:FindFirstChild("GoldenGearTooth") :: Model?
local lantern = D:FindFirstChild("OrinLantern") :: BasePart?
local satchel = D:FindFirstChild("MinaSatchel") :: BasePart?

local flyingPages = {}
for i = 1, 6 do
	local pg = D:FindFirstChild("FlyingPage_" .. tostring(i)) :: BasePart?
	if pg then table.insert(flyingPages, pg) end
end

local function cacheRest(rig: Model)
	local m = {}
	for _, x in ipairs(rig:GetDescendants()) do
		if x:IsA("Motor6D") then
            local rest=x.C0
            if x.Name=="Neck" and x.Part0 and x.Part1 then
                -- Saved Edit-mode place contains an already posed neck. Correct
                -- the baseline to a neutral head relative to its parent torso.
                rest=CFrame.new(x.C0.Position)*x.C1.Rotation
                x.C0=rest; x.Transform=CFrame.identity
            end
            m[x.Name] = {m=x, c0=rest}
        end
	end
	local cf, sz = rig:GetBoundingBox()
	local torso=rig:FindFirstChild("UpperTorso") or rig:FindFirstChild("Torso")
    local width=torso and torso:IsA("BasePart") and torso.Size.X or 2
    local radius=math.max(0.65,width*0.52+0.16)
    return {m=m,off=rig:GetPivot().Position.Y-(cf.Position.Y-sz.Y/2),radius=radius,height=math.clamp(sz.Y*0.55,1.6,3.2)}
end

if not _G.E08V8_REST then
	_G.E08V8_REST = {
		k = cacheRest(kite), f = cacheRest(friend), o = cacheRest(orin),
		b = cacheRest(baker), k1 = cacheRest(kid1), k2 = cacheRest(kid2),
		g1Base = g1 and g1:GetPivot() or CFrame.new(),
		g2Base = g2 and g2:GetPivot() or CFrame.new(),
		g3Base = g3 and g3:GetPivot() or CFrame.new(),
		bellBase = bell and bell:GetPivot() or CFrame.new(),
		ironBase = ironBar and ironBar.CFrame or CFrame.new(),
		needleBase = needle and needle.CFrame or CFrame.new(),
		calFlipTopY = 2.20 + 8.55,
	}
end
local R = _G.E08V8_REST

-- Animated zero-upload SurfaceGui expressions (ONLY on Mina/Orin/Baker/Kids — Kite's baked face untouched!)
local function setFace(rig: Model, expr: string, t: number, phase: number)
	local head = rig:FindFirstChild("Head")
	local card = head and head:FindFirstChild("V6FaceCard")
	local gui = card and card:FindFirstChild("FaceGui")
	if not gui then return end
	local el = gui:FindFirstChild("EyeL") :: Frame?
	local er = gui:FindFirstChild("EyeR") :: Frame?
	local bl = gui:FindFirstChild("BrowL") :: Frame?
	local br = gui:FindFirstChild("BrowR") :: Frame?
	local mo = gui:FindFirstChild("Mouth") :: Frame?
	if not (el and er and bl and br and mo) then return end

	if expr == "shout" or expr == "urgent" then
		el.Size = UDim2.new(0.16,0,0.24,0); er.Size = UDim2.new(0.16,0,0.24,0)
		bl.Position = UDim2.new(0.18,0,0.14,0); bl.Rotation = -14
		br.Position = UDim2.new(0.56,0,0.14,0); br.Rotation = 14
		mo.Position = UDim2.new(0.36,0,0.66,0); mo.Size = UDim2.new(0.28,0,0.22,0)
	elseif expr == "sad" then
		el.Size = UDim2.new(0.14,0,0.12,0); er.Size = UDim2.new(0.14,0,0.12,0)
		bl.Position = UDim2.new(0.18,0,0.26,0); bl.Rotation = -20
		br.Position = UDim2.new(0.56,0,0.26,0); br.Rotation = 20
		mo.Position = UDim2.new(0.34,0,0.74,0); mo.Size = UDim2.new(0.32,0,0.06,0)
	elseif expr == "worried" then
		el.Size = UDim2.new(0.15,0,0.19,0); er.Size = UDim2.new(0.15,0,0.19,0)
		bl.Position = UDim2.new(0.18,0,0.20,0); bl.Rotation = -16
		br.Position = UDim2.new(0.56,0,0.20,0); br.Rotation = 16
		mo.Position = UDim2.new(0.38,0,0.70,0); mo.Size = UDim2.new(0.24,0,0.12,0)
	elseif expr == "determined" then
		el.Size = UDim2.new(0.14,0,0.16,0); er.Size = UDim2.new(0.14,0,0.16,0)
		bl.Position = UDim2.new(0.18,0,0.24,0); bl.Rotation = 16
		br.Position = UDim2.new(0.56,0,0.24,0); br.Rotation = -16
		mo.Position = UDim2.new(0.32,0,0.70,0); mo.Size = UDim2.new(0.36,0,0.07,0)
	elseif expr == "happy" or expr == "cheer" then
		el.Size = UDim2.new(0.15,0,0.17,0); er.Size = UDim2.new(0.15,0,0.17,0)
		bl.Position = UDim2.new(0.18,0,0.16,0); bl.Rotation = -6
		br.Position = UDim2.new(0.56,0,0.16,0); br.Rotation = 6
		mo.Position = UDim2.new(0.26,0,0.65,0); mo.Size = UDim2.new(0.48,0,0.15,0)
	else
		el.Size = UDim2.new(0.14,0,0.18,0); er.Size = UDim2.new(0.14,0,0.18,0)
		bl.Position = UDim2.new(0.18,0,0.22,0); bl.Rotation = 0
		br.Position = UDim2.new(0.56,0,0.22,0); br.Rotation = 0
		mo.Position = UDim2.new(0.34,0,0.70,0); mo.Size = UDim2.new(0.32,0,0.07,0)
	end
    -- Deterministic, staggered blinks: safe for out-of-order frame rendering.
    local cycle = (t + phase * 0.7) % (3.8 + phase * 0.19)
    local blink = math.max(0, 1 - math.abs(cycle - 0.16) / 0.12)
    for _, eye in ipairs({el, er}) do
        local h = eye.Size.Y.Scale
        eye.Size = UDim2.new(eye.Size.X.Scale,0,h * (1 - blink * 0.92),0)
        eye.Position = UDim2.new(eye.Position.X.Scale,0,0.34 + h*blink*0.46,0)
    end
end

local function applyPose(entry: any, action: string, t: number, phase: number)
	local motors = entry.m
	for _, e in pairs(motors) do
		if e.m and e.m.Parent then e.m.C0 = e.c0; e.m.Transform = CFrame.identity end
	end
	local isR6 = motors["Right Shoulder"] ~= nil
	local rs = motors["Right Shoulder"] or motors["RightShoulder"]
	local ls = motors["Left Shoulder"] or motors["LeftShoulder"]
	local rh = motors["Right Hip"] or motors["RightHip"]
	local lh = motors["Left Hip"] or motors["LeftHip"]
	local neck = motors["Neck"]
	local br = math.sin(t * 2.6 + phase) * 0.045 + math.sin(t * 0.9 + phase) * 0.025
	if neck then
        -- Rotate in torso coordinates, before the rig-specific attachment basis.
        -- Keep the original joint anchor; subtle head motion never stacks on
        -- the prior saved pose or rotates the neck through its own pivot.
        neck.m.C0=CFrame.new(neck.c0.Position)*CFrame.Angles(br*0.55,math.sin(t*1.7+phase)*0.10,br*0.18)*neck.c0.Rotation
    end

	local function armR(a: number, fl: number)
		if not rs then return end
		rs.m.C0 = rs.c0 * (isR6 and CFrame.Angles(0, 0, a) or CFrame.Angles(a * 0.72, 0, -fl))
	end
	local function armL(a: number, fl: number)
		if not ls then return end
		ls.m.C0 = ls.c0 * (isR6 and CFrame.Angles(0, 0, -a) or CFrame.Angles(a * 0.72, 0, fl))
	end
	local fl = 0.36
	if action == "wave" then armR(2.25 + math.sin(t*7.5+phase)*0.38, fl+0.28); armL(0.18+br, fl)
	elseif action == "point" then armR(1.48 + math.sin(t*3.8+phase)*0.14, fl); armL(0.22+br, fl)
	elseif action == "shrug" then armR(0.95+br*1.3, fl+0.42); armL(0.95+br*1.3, fl+0.42)
	elseif action == "reach" then armR(1.62+math.sin(t*4.2+phase)*0.2, fl+0.1); armL(1.25+math.sin(t*4.2+phase)*0.16, fl+0.1)
	elseif action == "click" then local s=math.sin(t*9)*0.22; armR(1.8+s, fl); armL(1.45-s*0.5, fl)
	elseif action == "push" then local s=math.sin(t*6.5+phase)*0.22; armR(1.55+s, fl); armL(1.55+s, fl)
	elseif action == "pull" then local s=math.sin(t*8+phase)*0.38; armR(2.15+s, fl+0.12); armL(2.15+s, fl+0.12)
	elseif action == "cheer" then local s=math.sin(t*7.8+phase)*0.26; armR(2.62+s, fl+0.3); armL(2.62-s, fl+0.3)
	elseif action == "walk" or action == "run" then
		local theta = t * ((action=="run") and 12 or 8.2) + phase
        local sw = (math.sin(theta) + 0.14 * math.sin(theta*2)) * ((action=="run") and 0.72 or 0.42)
		armR(-sw*0.7, fl); armL(sw*0.7, fl)
		if rh then rh.m.C0 = rh.c0 * (isR6 and CFrame.Angles(0,0,sw) or CFrame.Angles(sw,0,0)) end
		if lh then lh.m.C0 = lh.c0 * (isR6 and CFrame.Angles(0,0,-sw) or CFrame.Angles(-sw,0,0)) end
	else
		armR(0.16+br, fl); armL(0.16+br, fl)
	end
end

local function ease(u: number): number u=math.clamp(u,0,1); return u*u*(3-2*u) end
local function dirAngles(d: Vector3): (number,number)
	local m=d.Magnitude; if m<1e-4 then return 0,0 end
	return math.atan2(-d.X,-d.Z), math.asin(math.clamp(d.Y/m,-1,1))
end
local function blendDir(d1: Vector3, d2: Vector3, u: number): Vector3
	local y1,p1=dirAngles(d1); local y2,p2=dirAngles(d2)
	local dy=((y2-y1+math.pi)%(2*math.pi))-math.pi
	local yaw=y1+dy*u; local pit=p1+(p2-p1)*u
	return Vector3.new(-math.sin(yaw)*math.cos(pit), math.sin(pit), -math.cos(yaw)*math.cos(pit))
end

local MOODS = {
	day = { Color3.fromRGB(142,148,162), Color3.fromRGB(164,172,186) },
	gold = { Color3.fromRGB(178,150,118), Color3.fromRGB(198,168,132) },
	dusk = { Color3.fromRGB(146,132,138), Color3.fromRGB(160,142,146) },
	bluehour = { Color3.fromRGB(122,140,176), Color3.fromRGB(140,158,194) },
	sunrise = { Color3.fromRGB(204,176,136), Color3.fromRGB(224,196,154) },
	interior = { Color3.fromRGB(186,168,144), Color3.fromRGB(198,180,156) },
	vault = { Color3.fromRGB(132,138,158), Color3.fromRGB(148,154,176) },
}

local SHOTS = {
	{ t0=0.0, t1=1.754, p0=Vector3.new(0.00,11.40,16.50), p1=Vector3.new(0.80,10.40,13.50), l0=Vector3.new(0.00,6.50,-16.00), l1=Vector3.new(0.00,6.80,-18.00), fov0=72, fov1=68, kp=Vector3.new(-3.40,2.20,-5.00), fp=Vector3.new(2.60,2.20,-5.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(-11.80,2.20,-8.20), k1p=Vector3.new(-6.00,2.20,-7.50), k2p=Vector3.new(5.00,2.20,-7.50), ky=152, fy=-155, oy=180, by=100, k1y=150, k2y=-150, ka="point", fa="wave", oa="idle", ba="worried", k1a="look", k2a="look", fe="worried", oe="neutral", be="worried", k1e="worried", k2e="worried", clock=14.3, bright=3.0, mood="day", label="hook_0", st=false, me=false },
	{ t0=1.754, t1=3.508, p0=Vector3.new(0.00,7.60,3.60), p1=Vector3.new(0.00,7.20,1.80), l0=Vector3.new(0.00,8.85,-14.50), l1=Vector3.new(0.00,8.90,-14.50), fov0=69, fov1=65, kp=Vector3.new(-3.40,2.20,-5.00), fp=Vector3.new(2.60,2.20,-5.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(-11.80,2.20,-8.20), k1p=Vector3.new(-6.00,2.20,-7.50), k2p=Vector3.new(5.00,2.20,-7.50), ky=152, fy=-155, oy=180, by=100, k1y=150, k2y=-150, ka="look", fa="point", oa="idle", ba="worried", k1a="look", k2a="look", fe="shout", oe="neutral", be="worried", k1e="worried", k2e="worried", clock=14.3, bright=3.0, mood="day", label="hook_1", st=false, me=false },
	{ t0=3.508, t1=5.338, p0=Vector3.new(3.60,6.40,5.80), p1=Vector3.new(2.40,6.00,4.40), l0=Vector3.new(0.00,5.40,-13.50), l1=Vector3.new(-0.40,5.60,-13.50), fov0=70, fov1=66, kp=Vector3.new(-3.40,2.20,-5.00), fp=Vector3.new(2.60,2.20,-5.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(-11.80,2.20,-8.20), k1p=Vector3.new(-6.00,2.20,-7.50), k2p=Vector3.new(5.00,2.20,-7.50), ky=152, fy=-155, oy=180, by=100, k1y=150, k2y=-150, ka="shrug", fa="shrug", oa="idle", ba="worried", k1a="look", k2a="look", fe="worried", oe="neutral", be="worried", k1e="worried", k2e="worried", clock=14.3, bright=3.0, mood="day", label="hook_2", st=false, me=false },
	{ t0=5.338, t1=7.217, p0=Vector3.new(5.20,6.80,2.80), p1=Vector3.new(5.60,6.60,1.80), l0=Vector3.new(6.40,7.75,-5.50), l1=Vector3.new(6.40,7.75,-5.50), fov0=63, fov1=59, kp=Vector3.new(-3.20,2.20,-5.00), fp=Vector3.new(2.80,2.20,-5.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(-11.80,2.20,-8.20), k1p=Vector3.new(-5.80,2.20,-7.20), k2p=Vector3.new(4.80,2.20,-7.20), ky=145, fy=-150, oy=180, by=100, k1y=155, k2y=-155, ka="look", fa="point", oa="idle", ba="shrug", k1a="look", k2a="look", fe="neutral", oe="neutral", be="worried", k1e="neutral", k2e="neutral", clock=14.3, bright=3.0, mood="day", label="signs_0", st=false, me=false },
	{ t0=7.217, t1=9.096, p0=Vector3.new(-5.20,7.00,-3.40), p1=Vector3.new(-5.40,7.20,-4.40), l0=Vector3.new(-6.40,8.65,-12.00), l1=Vector3.new(-6.40,8.65,-12.00), fov0=61, fov1=57, kp=Vector3.new(-3.20,2.20,-5.00), fp=Vector3.new(2.80,2.20,-5.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(-11.80,2.20,-8.20), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(4.80,2.20,-7.20), ky=145, fy=-150, oy=180, by=100, k1y=155, k2y=-155, ka="look", fa="look", oa="idle", ba="shrug", k1a="look", k2a="look", fe="neutral", oe="neutral", be="worried", k1e="neutral", k2e="neutral", clock=14.3, bright=3.0, mood="day", label="signs_1", st=false, me=false },
	{ t0=9.096, t1=11.019, p0=Vector3.new(-4.80,12.20,17.50), p1=Vector3.new(4.60,11.40,15.80), l0=Vector3.new(0.00,6.80,-18.00), l1=Vector3.new(0.00,7.20,-20.00), fov0=74, fov1=72, kp=Vector3.new(-3.20,2.20,-5.00), fp=Vector3.new(2.80,2.20,-5.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(-11.80,2.20,-8.20), k1p=Vector3.new(-5.80,2.20,-7.20), k2p=Vector3.new(4.80,2.20,-7.20), ky=145, fy=-150, oy=180, by=100, k1y=155, k2y=-155, ka="shrug", fa="wave", oa="idle", ba="shrug", k1a="look", k2a="look", fe="neutral", oe="neutral", be="worried", k1e="neutral", k2e="neutral", clock=14.3, bright=3.0, mood="day", label="signs_2", st=false, me=false },
	{ t0=11.019, t1=12.824, p0=Vector3.new(-3.20,7.60,1.80), p1=Vector3.new(-4.20,7.00,0.40), l0=Vector3.new(-12.20,4.80,-8.20), l1=Vector3.new(-12.20,4.80,-8.20), fov0=74, fov1=70, kp=Vector3.new(-7.60,2.20,-1.80), fp=Vector3.new(-5.80,2.20,-2.20), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(-11.80,2.20,-7.60), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=130, fy=120, oy=180, by=-135, k1y=180, k2y=180, ka="look", fa="look", oa="idle", ba="shrug", k1a="idle", k2a="idle", fe="worried", oe="neutral", be="sad", k1e="neutral", k2e="neutral", clock=16.8, bright=2.7, mood="gold", label="bakery_0", st=false, me=false },
	{ t0=12.824, t1=14.629, p0=Vector3.new(-5.20,5.80,-1.80), p1=Vector3.new(-6.40,5.40,-3.00), l0=Vector3.new(-12.20,4.60,-8.00), l1=Vector3.new(-12.40,4.60,-8.00), fov0=56, fov1=52, kp=Vector3.new(0.00,-200.00,-200.00), fp=Vector3.new(0.00,-200.00,-200.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(-11.80,2.20,-7.60), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=130, fy=120, oy=180, by=-135, k1y=180, k2y=180, ka="look", fa="look", oa="idle", ba="look", k1a="idle", k2a="idle", fe="worried", oe="neutral", be="sad", k1e="neutral", k2e="neutral", clock=16.8, bright=2.7, mood="gold", label="bakery_1", st=false, me=false },
	{ t0=14.629, t1=16.51, p0=Vector3.new(-5.60,5.80,-2.40), p1=Vector3.new(-6.80,5.40,-3.40), l0=Vector3.new(-12.20,4.80,-8.20), l1=Vector3.new(-12.20,4.80,-8.20), fov0=58, fov1=54, kp=Vector3.new(0.00,-200.00,-200.00), fp=Vector3.new(0.00,-200.00,-200.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(-11.80,2.20,-7.60), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=130, fy=120, oy=180, by=-135, k1y=180, k2y=180, ka="shrug", fa="shrug", oa="idle", ba="shrug", k1a="idle", k2a="idle", fe="worried", oe="neutral", be="sad", k1e="neutral", k2e="neutral", clock=16.8, bright=2.7, mood="gold", label="bakery_2", st=false, me=false },
	{ t0=16.51, t1=18.52, p0=Vector3.new(72.50,9.20,9.50), p1=Vector3.new(73.80,8.80,7.80), l0=Vector3.new(75.00,6.80,-2.80), l1=Vector3.new(75.00,7.00,-3.00), fov0=64, fov1=60, kp=Vector3.new(73.20,2.00,-4.20), fp=Vector3.new(0.00,-200.00,-200.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=165, fy=180, oy=180, by=180, k1y=180, k2y=180, ka="point", fa="idle", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="neutral", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=13.0, bright=2.6, mood="interior", label="office_0", st=false, me=false },
	{ t0=18.52, t1=20.53, p0=Vector3.new(75.20,9.40,1.80), p1=Vector3.new(75.40,9.00,1.20), l0=Vector3.new(75.00,5.60,-2.20), l1=Vector3.new(75.00,5.70,-2.20), fov0=48, fov1=44, kp=Vector3.new(73.20,2.00,-4.20), fp=Vector3.new(0.00,-200.00,-200.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=165, fy=180, oy=180, by=180, k1y=180, k2y=180, ka="look", fa="idle", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="neutral", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=13.0, bright=2.6, mood="interior", label="office_1", st=false, me=false },
	{ t0=20.53, t1=22.6, p0=Vector3.new(71.20,7.80,5.20), p1=Vector3.new(72.20,7.50,4.20), l0=Vector3.new(74.20,6.60,-3.40), l1=Vector3.new(74.40,6.80,-3.60), fov0=64, fov1=60, kp=Vector3.new(73.20,2.00,-4.20), fp=Vector3.new(0.00,-200.00,-200.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=165, fy=180, oy=180, by=180, k1y=180, k2y=180, ka="reach", fa="idle", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="neutral", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=13.0, bright=2.6, mood="interior", label="office_2", st=false, me=false },
	{ t0=22.6, t1=24.377, p0=Vector3.new(76.00,8.80,8.80), p1=Vector3.new(75.60,8.40,7.20), l0=Vector3.new(79.20,7.00,-2.80), l1=Vector3.new(78.20,7.00,-2.80), fov0=72, fov1=68, kp=Vector3.new(73.00,2.00,-3.80), fp=Vector3.new(79.80,2.00,-2.80), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=132, fy=-135, oy=180, by=180, k1y=180, k2y=180, ka="look", fa="run", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="shout", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=13.0, bright=2.6, mood="interior", label="mina_0", st=false, me=true },
	{ t0=24.377, t1=26.153, p0=Vector3.new(77.20,8.20,5.40), p1=Vector3.new(76.60,7.80,4.40), l0=Vector3.new(77.00,6.80,-2.20), l1=Vector3.new(76.80,6.90,-2.20), fov0=52, fov1=48, kp=Vector3.new(73.00,2.00,-3.80), fp=Vector3.new(79.80,2.00,-2.80), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=132, fy=-135, oy=180, by=180, k1y=180, k2y=180, ka="reach", fa="reach", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="urgent", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=13.0, bright=2.6, mood="interior", label="mina_1", st=false, me=false },
	{ t0=26.153, t1=28.006, p0=Vector3.new(74.20,8.40,7.60), p1=Vector3.new(74.60,8.00,6.20), l0=Vector3.new(75.20,6.80,-3.40), l1=Vector3.new(75.20,6.90,-3.50), fov0=60, fov1=56, kp=Vector3.new(73.00,2.00,-3.80), fp=Vector3.new(79.80,2.00,-2.80), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=132, fy=-135, oy=180, by=180, k1y=180, k2y=180, ka="look", fa="point", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="worried", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=13.0, bright=2.6, mood="interior", label="mina_2", st=false, me=false },
	{ t0=28.006, t1=29.606, p0=Vector3.new(74.50,9.00,1.80), p1=Vector3.new(74.80,8.60,1.20), l0=Vector3.new(75.30,5.60,-2.20), l1=Vector3.new(75.40,5.70,-2.20), fov0=48, fov1=44, kp=Vector3.new(73.20,2.00,-3.80), fp=Vector3.new(77.00,2.00,-3.60), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=145, fy=-145, oy=180, by=180, k1y=180, k2y=180, ka="reach", fa="reach", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="determined", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=13.0, bright=2.6, mood="interior", label="compare_0", st=false, me=false },
	{ t0=29.606, t1=31.206, p0=Vector3.new(78.40,8.20,4.20), p1=Vector3.new(77.40,7.80,3.40), l0=Vector3.new(75.20,6.00,-2.40), l1=Vector3.new(75.20,6.20,-2.40), fov0=56, fov1=52, kp=Vector3.new(73.20,2.00,-3.80), fp=Vector3.new(77.00,2.00,-3.60), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=145, fy=-145, oy=180, by=180, k1y=180, k2y=180, ka="click", fa="point", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="determined", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=13.0, bright=2.6, mood="interior", label="compare_1", st=false, me=false },
	{ t0=31.206, t1=32.851, p0=Vector3.new(74.80,8.80,7.50), p1=Vector3.new(75.00,8.40,6.20), l0=Vector3.new(75.00,6.80,-3.40), l1=Vector3.new(75.00,7.00,-3.60), fov0=62, fov1=58, kp=Vector3.new(73.20,2.00,-3.80), fp=Vector3.new(77.00,2.00,-3.60), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=145, fy=-145, oy=180, by=180, k1y=180, k2y=180, ka="cheer", fa="cheer", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="happy", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=13.0, bright=2.6, mood="interior", label="compare_2", st=false, me=false },
	{ t0=32.851, t1=34.513, p0=Vector3.new(-1.50,13.00,-17.50), p1=Vector3.new(0.50,12.40,-19.00), l0=Vector3.new(-1.70,11.40,-32.00), l1=Vector3.new(-0.60,11.60,-32.00), fov0=78, fov1=74, kp=Vector3.new(-4.50,8.80,-31.80), fp=Vector3.new(-1.80,8.80,-32.20), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=90, fy=90, oy=180, by=180, k1y=180, k2y=180, ka="run", fa="run", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="urgent", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="bridge_0", st=false, me=false },
	{ t0=34.513, t1=36.176, p0=Vector3.new(1.80,12.80,-18.00), p1=Vector3.new(2.40,12.20,-19.50), l0=Vector3.new(0.80,11.60,-32.00), l1=Vector3.new(1.60,11.80,-32.00), fov0=74, fov1=70, kp=Vector3.new(-1.30,8.80,-31.80), fp=Vector3.new(1.40,8.80,-32.20), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=90, fy=90, oy=180, by=180, k1y=180, k2y=180, ka="run", fa="run", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="urgent", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="bridge_1", st=false, me=false },
	{ t0=36.176, t1=37.931, p0=Vector3.new(4.00,13.00,-18.50), p1=Vector3.new(2.00,12.40,-20.00), l0=Vector3.new(1.20,11.80,-32.00), l1=Vector3.new(0.40,12.00,-32.00), fov0=74, fov1=70, kp=Vector3.new(1.90,8.80,-31.80), fp=Vector3.new(4.60,8.80,-32.20), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=90, fy=90, oy=180, by=180, k1y=180, k2y=180, ka="run", fa="run", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="urgent", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="bridge_2", st=false, me=false },
	{ t0=37.931, t1=39.651, p0=Vector3.new(2.00,12.60,-18.50), p1=Vector3.new(3.00,12.00,-20.00), l0=Vector3.new(1.50,12.00,-32.00), l1=Vector3.new(2.00,12.20,-32.00), fov0=72, fov1=68, kp=Vector3.new(-0.40,8.80,-32.00), fp=Vector3.new(2.40,8.80,-32.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=105, fy=-105, oy=180, by=180, k1y=180, k2y=180, ka="reach", fa="wave", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="shout", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="gust_0", st=false, me=false },
	{ t0=39.651, t1=41.371, p0=Vector3.new(4.80,12.20,-20.50), p1=Vector3.new(3.80,11.80,-22.00), l0=Vector3.new(2.20,12.00,-32.00), l1=Vector3.new(2.40,12.20,-32.00), fov0=64, fov1=60, kp=Vector3.new(-0.40,8.80,-32.00), fp=Vector3.new(2.40,8.80,-32.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=105, fy=-105, oy=180, by=180, k1y=180, k2y=180, ka="pull", fa="wave", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="worried", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="gust_1", st=false, me=false },
	{ t0=41.371, t1=43.166, p0=Vector3.new(0.50,12.80,-19.00), p1=Vector3.new(1.50,12.20,-20.50), l0=Vector3.new(1.80,12.20,-32.00), l1=Vector3.new(2.00,12.30,-32.00), fov0=62, fov1=58, kp=Vector3.new(-0.40,8.80,-32.00), fp=Vector3.new(2.40,8.80,-32.00), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=105, fy=-105, oy=180, by=180, k1y=180, k2y=180, ka="cheer", fa="shrug", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="happy", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="gust_2", st=false, me=false },
	{ t0=43.166, t1=44.835, p0=Vector3.new(0.00,7.60,-38.50), p1=Vector3.new(0.00,7.20,-40.50), l0=Vector3.new(0.00,6.30,-49.20), l1=Vector3.new(0.00,6.50,-49.20), fov0=78, fov1=74, kp=Vector3.new(-2.00,2.20,-47.80), fp=Vector3.new(2.00,2.20,-47.80), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=158, fy=-158, oy=180, by=180, k1y=180, k2y=180, ka="push", fa="pull", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="determined", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="door_0", st=false, me=false },
	{ t0=44.835, t1=46.503, p0=Vector3.new(5.80,6.20,-41.50), p1=Vector3.new(4.40,5.80,-43.00), l0=Vector3.new(2.00,4.80,-48.50), l1=Vector3.new(1.80,5.00,-48.50), fov0=56, fov1=52, kp=Vector3.new(-2.00,2.20,-47.80), fp=Vector3.new(2.00,2.20,-47.80), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=158, fy=-158, oy=180, by=180, k1y=180, k2y=180, ka="pull", fa="pull", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="determined", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="door_1", st=false, me=false },
	{ t0=46.503, t1=48.232, p0=Vector3.new(-5.80,6.20,-41.50), p1=Vector3.new(-4.40,5.80,-43.00), l0=Vector3.new(-2.00,4.80,-48.50), l1=Vector3.new(-1.80,5.00,-48.50), fov0=56, fov1=52, kp=Vector3.new(-2.00,2.20,-47.80), fp=Vector3.new(2.00,2.20,-47.80), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=158, fy=-158, oy=180, by=180, k1y=180, k2y=180, ka="push", fa="look", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="happy", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="door_2", st=false, me=false },
	{ t0=48.232, t1=50.1, p0=Vector3.new(-80.00,10.20,11.50), p1=Vector3.new(-80.00,10.80,9.50), l0=Vector3.new(-80.00,8.60,-5.80), l1=Vector3.new(-80.00,9.20,-5.80), fov0=76, fov1=72, kp=Vector3.new(-82.40,2.00,-1.50), fp=Vector3.new(-78.20,2.00,-1.50), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=162, fy=-162, oy=180, by=180, k1y=180, k2y=180, ka="look", fa="look", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="worried", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=19.5, bright=2.4, mood="vault", label="vault_0", st=false, me=false },
	{ t0=50.1, t1=51.967, p0=Vector3.new(-86.20,9.40,8.50), p1=Vector3.new(-84.80,10.00,6.80), l0=Vector3.new(-82.40,9.20,-5.80), l1=Vector3.new(-82.40,9.80,-5.80), fov0=60, fov1=56, kp=Vector3.new(-82.40,2.00,-1.50), fp=Vector3.new(-78.20,2.00,-1.50), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=162, fy=-162, oy=180, by=180, k1y=180, k2y=180, ka="point", fa="look", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="determined", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=19.5, bright=2.4, mood="vault", label="vault_1", st=false, me=false },
	{ t0=51.967, t1=53.943, p0=Vector3.new(-75.20,8.80,8.20), p1=Vector3.new(-76.40,9.40,6.50), l0=Vector3.new(-82.40,8.80,-5.80), l1=Vector3.new(-82.40,9.40,-5.80), fov0=56, fov1=52, kp=Vector3.new(-82.40,2.00,-1.50), fp=Vector3.new(-78.20,2.00,-1.50), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=162, fy=-162, oy=180, by=180, k1y=180, k2y=180, ka="reach", fa="point", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="determined", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=19.5, bright=2.4, mood="vault", label="vault_2", st=false, me=false },
	{ t0=53.943, t1=55.526, p0=Vector3.new(-75.80,8.40,7.80), p1=Vector3.new(-77.20,8.00,6.20), l0=Vector3.new(-81.20,8.20,-5.20), l1=Vector3.new(-81.40,8.60,-5.20), fov0=58, fov1=54, kp=Vector3.new(-82.20,2.00,-1.50), fp=Vector3.new(-78.20,2.00,-1.50), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=160, fy=-160, oy=180, by=180, k1y=180, k2y=180, ka="reach", fa="reach", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="determined", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=19.5, bright=2.4, mood="vault", label="click_0", st=false, me=false },
	{ t0=55.526, t1=57.109, p0=Vector3.new(-83.80,8.00,6.20), p1=Vector3.new(-82.60,7.80,5.00), l0=Vector3.new(-82.40,8.40,-5.50), l1=Vector3.new(-82.40,8.80,-5.50), fov0=50, fov1=46, kp=Vector3.new(-82.20,2.00,-1.50), fp=Vector3.new(-78.20,2.00,-1.50), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=160, fy=-160, oy=180, by=180, k1y=180, k2y=180, ka="click", fa="cheer", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="happy", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=19.5, bright=2.4, mood="vault", label="click_1", st=false, me=false },
	{ t0=57.109, t1=58.769, p0=Vector3.new(-80.00,10.60,11.20), p1=Vector3.new(-80.00,11.20,9.40), l0=Vector3.new(-80.00,10.20,-5.80), l1=Vector3.new(-80.00,10.80,-5.80), fov0=76, fov1=72, kp=Vector3.new(-82.20,2.00,-1.50), fp=Vector3.new(-78.20,2.00,-1.50), op=Vector3.new(0.00,-200.00,-200.00), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=160, fy=-160, oy=180, by=180, k1y=180, k2y=180, ka="cheer", fa="cheer", oa="idle", ba="idle", k1a="idle", k2a="idle", fe="cheer", oe="neutral", be="neutral", k1e="neutral", k2e="neutral", clock=19.5, bright=2.4, mood="vault", label="click_2", st=false, me=false },
	{ t0=58.769, t1=60.562, p0=Vector3.new(-74.50,12.50,11.50), p1=Vector3.new(-75.30,11.40,9.60), l0=Vector3.new(-71.60,11.80,-2.20), l1=Vector3.new(-73.20,10.20,-2.20), fov0=72, fov1=68, kp=Vector3.new(-83.20,2.00,-1.20), fp=Vector3.new(-80.50,2.00,-1.00), op=Vector3.new(-75.80,2.00,-2.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=142, fy=155, oy=-168, by=180, k1y=180, k2y=180, ka="look", fa="look", oa="walk", ba="idle", k1a="idle", k2a="idle", fe="worried", oe="shout", be="neutral", k1e="neutral", k2e="neutral", clock=19.5, bright=2.4, mood="vault", label="orin_0", st=true, me=false },
	{ t0=60.562, t1=62.356, p0=Vector3.new(-77.20,10.60,12.50), p1=Vector3.new(-77.80,9.80,10.80), l0=Vector3.new(-75.80,8.80,-2.00), l1=Vector3.new(-76.50,7.80,-2.00), fov0=76, fov1=72, kp=Vector3.new(-83.20,2.00,-1.20), fp=Vector3.new(-80.50,2.00,-1.00), op=Vector3.new(-75.80,2.00,-2.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=142, fy=155, oy=-168, by=180, k1y=180, k2y=180, ka="shrug", fa="wave", oa="walk", ba="idle", k1a="idle", k2a="idle", fe="shout", oe="shout", be="neutral", k1e="neutral", k2e="neutral", clock=19.5, bright=2.4, mood="vault", label="orin_1", st=true, me=false },
	{ t0=62.356, t1=64.242, p0=Vector3.new(-75.40,8.00,6.60), p1=Vector3.new(-76.00,7.60,5.20), l0=Vector3.new(-77.15,7.20,-2.00), l1=Vector3.new(-77.15,7.00,-2.00), fov0=54, fov1=50, kp=Vector3.new(-83.20,2.00,-1.20), fp=Vector3.new(-80.50,2.00,-1.00), op=Vector3.new(-77.15,2.00,-2.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=142, fy=155, oy=-168, by=180, k1y=180, k2y=180, ka="look", fa="look", oa="wave", ba="idle", k1a="idle", k2a="idle", fe="worried", oe="shout", be="neutral", k1e="neutral", k2e="neutral", clock=19.5, bright=2.4, mood="vault", label="orin_2", st=false, me=false },
	{ t0=64.242, t1=66.098, p0=Vector3.new(0.00,32.80,-34.50), p1=Vector3.new(0.00,32.20,-36.80), l0=Vector3.new(0.00,28.50,-50.00), l1=Vector3.new(0.00,29.00,-50.00), fov0=68, fov1=64, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=162, fy=178, oy=-162, by=180, k1y=180, k2y=180, ka="look", fa="look", oa="look", ba="idle", k1a="idle", k2a="idle", fe="worried", oe="worried", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="belfry_0", st=false, me=false },
	{ t0=66.098, t1=67.954, p0=Vector3.new(7.80,31.60,-38.50), p1=Vector3.new(6.20,31.00,-40.40), l0=Vector3.new(0.00,9.00,-24.00), l1=Vector3.new(0.00,8.00,-20.00), fov0=66, fov1=62, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=162, fy=178, oy=-162, by=180, k1y=180, k2y=180, ka="look", fa="point", oa="look", ba="idle", k1a="idle", k2a="idle", fe="worried", oe="worried", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="belfry_1", st=false, me=false },
	{ t0=67.954, t1=69.918, p0=Vector3.new(-5.20,6.80,-3.60), p1=Vector3.new(-5.40,7.00,-4.60), l0=Vector3.new(-6.40,8.65,-12.00), l1=Vector3.new(-6.40,8.65,-12.00), fov0=59, fov1=55, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=162, fy=178, oy=-162, by=180, k1y=180, k2y=180, ka="look", fa="look", oa="shrug", ba="idle", k1a="idle", k2a="idle", fe="worried", oe="worried", be="neutral", k1e="neutral", k2e="neutral", clock=20.2, bright=2.3, mood="bluehour", label="belfry_2", st=false, me=false },
	{ t0=69.918, t1=72.11, p0=Vector3.new(6.40,29.60,-41.20), p1=Vector3.new(5.20,29.20,-42.60), l0=Vector3.new(2.80,28.60,-49.20), l1=Vector3.new(2.80,28.60,-49.20), fov0=52, fov1=48, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=158, fy=172, oy=-155, by=180, k1y=180, k2y=180, ka="look", fa="look", oa="shrug", ba="idle", k1a="idle", k2a="idle", fe="worried", oe="sad", be="neutral", k1e="neutral", k2e="neutral", clock=18.2, bright=2.5, mood="dusk", label="truth_0", st=false, me=false },
	{ t0=72.11, t1=74.302, p0=Vector3.new(-5.40,29.60,-41.40), p1=Vector3.new(-4.20,29.20,-42.80), l0=Vector3.new(0.00,28.60,-48.80), l1=Vector3.new(0.00,28.60,-48.80), fov0=52, fov1=48, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=158, fy=172, oy=-155, by=180, k1y=180, k2y=180, ka="look", fa="shrug", oa="look", ba="idle", k1a="idle", k2a="idle", fe="worried", oe="sad", be="neutral", k1e="neutral", k2e="neutral", clock=18.2, bright=2.5, mood="dusk", label="truth_1", st=false, me=false },
	{ t0=74.302, t1=76.634, p0=Vector3.new(0.00,31.60,-37.20), p1=Vector3.new(0.00,31.00,-39.20), l0=Vector3.new(0.00,29.00,-49.20), l1=Vector3.new(0.00,29.20,-49.20), fov0=74, fov1=70, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=158, fy=172, oy=-155, by=180, k1y=180, k2y=180, ka="look", fa="look", oa="shrug", ba="idle", k1a="idle", k2a="idle", fe="worried", oe="sad", be="neutral", k1e="neutral", k2e="neutral", clock=18.2, bright=2.5, mood="dusk", label="truth_2", st=false, me=false },
	{ t0=76.634, t1=78.314, p0=Vector3.new(13.00,25.00,12.00), p1=Vector3.new(9.00,24.00,10.00), l0=Vector3.new(0.00,8.00,-15.00), l1=Vector3.new(0.00,8.00,-17.00), fov0=72, fov1=68, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(-11.80,2.20,-7.60), k1p=Vector3.new(-5.20,2.20,-7.00), k2p=Vector3.new(4.60,2.20,-7.00), ky=165, fy=175, oy=-165, by=130, k1y=150, k2y=-150, ka="look", fa="look", oa="look", ba="shrug", k1a="look", k2a="look", fe="sad", oe="sad", be="sad", k1e="sad", k2e="sad", clock=20.2, bright=2.3, mood="bluehour", label="city_0", st=false, me=false },
	{ t0=78.314, t1=79.994, p0=Vector3.new(-4.50,8.20,4.50), p1=Vector3.new(-6.20,7.60,2.20), l0=Vector3.new(-14.00,5.20,-11.00), l1=Vector3.new(-13.50,5.00,-10.80), fov0=64, fov1=60, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(-11.80,2.20,-7.60), k1p=Vector3.new(-5.20,2.20,-7.00), k2p=Vector3.new(4.60,2.20,-7.00), ky=165, fy=175, oy=-165, by=130, k1y=150, k2y=-150, ka="look", fa="look", oa="look", ba="shrug", k1a="look", k2a="look", fe="sad", oe="sad", be="sad", k1e="sad", k2e="sad", clock=20.2, bright=2.3, mood="bluehour", label="city_1", st=false, me=false },
	{ t0=79.994, t1=81.766, p0=Vector3.new(0.00,8.40,9.20), p1=Vector3.new(0.00,7.80,6.80), l0=Vector3.new(0.00,5.40,-14.00), l1=Vector3.new(0.00,5.60,-14.00), fov0=66, fov1=62, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(-11.80,2.20,-7.60), k1p=Vector3.new(-5.20,2.20,-7.00), k2p=Vector3.new(4.60,2.20,-7.00), ky=165, fy=175, oy=-165, by=130, k1y=150, k2y=-150, ka="look", fa="look", oa="look", ba="shrug", k1a="look", k2a="look", fe="sad", oe="sad", be="sad", k1e="sad", k2e="sad", clock=20.2, bright=2.3, mood="bluehour", label="city_2", st=false, me=false },
	{ t0=81.766, t1=83.651, p0=Vector3.new(0.00,31.20,-37.80), p1=Vector3.new(0.00,30.60,-39.60), l0=Vector3.new(0.00,29.20,-49.20), l1=Vector3.new(0.00,29.40,-49.20), fov0=74, fov1=70, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=158, fy=178, oy=-158, by=180, k1y=180, k2y=180, ka="look", fa="point", oa="shrug", ba="idle", k1a="idle", k2a="idle", fe="determined", oe="worried", be="neutral", k1e="neutral", k2e="neutral", clock=18.2, bright=2.5, mood="dusk", label="choice_0", st=false, me=false },
	{ t0=83.651, t1=85.535, p0=Vector3.new(-4.80,29.60,-41.60), p1=Vector3.new(-3.60,29.20,-43.00), l0=Vector3.new(0.00,28.60,-48.80), l1=Vector3.new(0.00,28.80,-48.80), fov0=52, fov1=48, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=158, fy=178, oy=-158, by=180, k1y=180, k2y=180, ka="look", fa="cheer", oa="look", ba="idle", k1a="idle", k2a="idle", fe="happy", oe="determined", be="neutral", k1e="neutral", k2e="neutral", clock=18.2, bright=2.5, mood="dusk", label="choice_1", st=false, me=false },
	{ t0=85.535, t1=87.544, p0=Vector3.new(5.00,29.60,-41.60), p1=Vector3.new(3.80,29.20,-43.00), l0=Vector3.new(2.60,28.60,-49.20), l1=Vector3.new(2.60,28.80,-49.20), fov0=52, fov1=48, kp=Vector3.new(-2.80,24.00,-49.20), fp=Vector3.new(0.00,24.00,-48.60), op=Vector3.new(2.80,24.00,-49.20), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=158, fy=178, oy=-158, by=180, k1y=180, k2y=180, ka="point", fa="reach", oa="reach", ba="idle", k1a="idle", k2a="idle", fe="determined", oe="happy", be="neutral", k1e="neutral", k2e="neutral", clock=18.2, bright=2.5, mood="dusk", label="choice_2", st=false, me=false },
	{ t0=87.544, t1=89.412, p0=Vector3.new(0.00,30.80,-38.50), p1=Vector3.new(0.00,30.40,-40.20), l0=Vector3.new(0.00,29.40,-50.00), l1=Vector3.new(0.00,30.00,-50.00), fov0=74, fov1=70, kp=Vector3.new(-2.20,24.00,-49.40), fp=Vector3.new(0.00,24.00,-49.20), op=Vector3.new(2.20,24.00,-49.40), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=155, fy=178, oy=-155, by=180, k1y=180, k2y=180, ka="pull", fa="pull", oa="pull", ba="idle", k1a="idle", k2a="idle", fe="shout", oe="determined", be="neutral", k1e="neutral", k2e="neutral", clock=16.8, bright=2.7, mood="gold", label="pull_0", st=false, me=false },
	{ t0=89.412, t1=91.279, p0=Vector3.new(7.20,33.80,-37.50), p1=Vector3.new(5.20,34.60,-39.50), l0=Vector3.new(0.00,34.50,-51.50), l1=Vector3.new(0.00,35.50,-51.50), fov0=62, fov1=58, kp=Vector3.new(-2.20,24.00,-49.40), fp=Vector3.new(0.00,24.00,-49.20), op=Vector3.new(2.20,24.00,-49.40), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=155, fy=178, oy=-155, by=180, k1y=180, k2y=180, ka="pull", fa="pull", oa="pull", ba="idle", k1a="idle", k2a="idle", fe="shout", oe="determined", be="neutral", k1e="neutral", k2e="neutral", clock=16.8, bright=2.7, mood="gold", label="pull_1", st=false, me=false },
	{ t0=91.279, t1=93.287, p0=Vector3.new(-6.20,31.00,-39.00), p1=Vector3.new(-4.60,30.60,-40.60), l0=Vector3.new(0.00,32.00,-51.00), l1=Vector3.new(0.00,33.00,-51.00), fov0=66, fov1=62, kp=Vector3.new(-2.20,24.00,-49.40), fp=Vector3.new(0.00,24.00,-49.20), op=Vector3.new(2.20,24.00,-49.40), bp=Vector3.new(0.00,-200.00,-200.00), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(0.00,-200.00,-200.00), ky=155, fy=178, oy=-155, by=180, k1y=180, k2y=180, ka="pull", fa="pull", oa="pull", ba="idle", k1a="idle", k2a="idle", fe="shout", oe="determined", be="neutral", k1e="neutral", k2e="neutral", clock=16.8, bright=2.7, mood="gold", label="pull_2", st=false, me=false },
	{ t0=93.287, t1=95.257, p0=Vector3.new(-5.20,6.80,-3.40), p1=Vector3.new(-5.40,7.00,-4.40), l0=Vector3.new(-6.40,8.65,-12.00), l1=Vector3.new(-6.40,8.65,-12.00), fov0=61, fov1=57, kp=Vector3.new(-2.80,2.20,-5.00), fp=Vector3.new(0.00,2.20,-5.00), op=Vector3.new(2.80,2.20,-5.00), bp=Vector3.new(-11.80,2.20,-7.60), k1p=Vector3.new(0.00,-200.00,-200.00), k2p=Vector3.new(5.00,2.20,-7.20), ky=162, fy=178, oy=-162, by=130, k1y=160, k2y=-160, ka="cheer", fa="cheer", oa="cheer", ba="cheer", k1a="cheer", k2a="cheer", fe="cheer", oe="happy", be="happy", k1e="cheer", k2e="cheer", clock=7.2, bright=3.1, mood="sunrise", label="chime_0", st=false, me=false },
	{ t0=95.257, t1=97.227, p0=Vector3.new(0.00,16.50,10.50), p1=Vector3.new(0.00,17.50,13.00), l0=Vector3.new(0.00,22.00,-48.00), l1=Vector3.new(0.00,26.00,-52.00), fov0=70, fov1=72, kp=Vector3.new(-2.80,2.20,-5.00), fp=Vector3.new(0.00,2.20,-5.00), op=Vector3.new(2.80,2.20,-5.00), bp=Vector3.new(-11.80,2.20,-7.60), k1p=Vector3.new(-5.20,2.20,-7.20), k2p=Vector3.new(5.00,2.20,-7.20), ky=162, fy=178, oy=-162, by=130, k1y=160, k2y=-160, ka="cheer", fa="cheer", oa="cheer", ba="cheer", k1a="cheer", k2a="cheer", fe="cheer", oe="happy", be="happy", k1e="cheer", k2e="cheer", clock=7.2, bright=3.1, mood="sunrise", label="chime_1", st=false, me=false },
	{ t0=97.227, t1=99.321, p0=Vector3.new(-8.80,9.80,8.60), p1=Vector3.new(-6.20,10.20,6.20), l0=Vector3.new(0.00,8.20,-18.00), l1=Vector3.new(0.00,9.50,-22.00), fov0=70, fov1=68, kp=Vector3.new(-2.80,2.20,-5.00), fp=Vector3.new(0.00,2.20,-5.00), op=Vector3.new(2.80,2.20,-5.00), bp=Vector3.new(-11.80,2.20,-7.60), k1p=Vector3.new(-5.20,2.20,-7.20), k2p=Vector3.new(5.00,2.20,-7.20), ky=162, fy=178, oy=-162, by=130, k1y=160, k2y=-160, ka="cheer", fa="cheer", oa="cheer", ba="cheer", k1a="cheer", k2a="cheer", fe="cheer", oe="happy", be="happy", k1e="cheer", k2e="cheer", clock=7.2, bright=3.1, mood="sunrise", label="chime_2", st=false, me=false },
	{ t0=99.321, t1=101.268, p0=Vector3.new(0.00,8.20,10.50), p1=Vector3.new(-0.80,7.60,8.20), l0=Vector3.new(0.00,5.80,-13.50), l1=Vector3.new(0.00,6.00,-14.00), fov0=76, fov1=72, kp=Vector3.new(-3.20,2.20,-5.00), fp=Vector3.new(0.00,2.20,-5.00), op=Vector3.new(3.20,2.20,-5.00), bp=Vector3.new(-11.00,2.20,-6.80), k1p=Vector3.new(-3.80,2.20,-11.00), k2p=Vector3.new(3.80,2.20,-11.00), ky=165, fy=178, oy=-165, by=135, k1y=15, k2y=-15, ka="wave", fa="cheer", oa="cheer", ba="wave", k1a="point", k2a="point", fe="cheer", oe="happy", be="happy", k1e="happy", k2e="happy", clock=7.2, bright=3.1, mood="sunrise", label="plaza_0", st=false, me=false },
	{ t0=101.268, t1=103.216, p0=Vector3.new(4.60,6.80,5.80), p1=Vector3.new(3.20,6.40,4.40), l0=Vector3.new(0.00,5.20,-6.50), l1=Vector3.new(0.00,5.40,-6.50), fov0=70, fov1=66, kp=Vector3.new(-3.20,2.20,-5.00), fp=Vector3.new(0.00,2.20,-5.00), op=Vector3.new(3.20,2.20,-5.00), bp=Vector3.new(-11.00,2.20,-6.80), k1p=Vector3.new(-3.80,2.20,-11.00), k2p=Vector3.new(3.80,2.20,-11.00), ky=165, fy=178, oy=-165, by=135, k1y=15, k2y=-15, ka="cheer", fa="wave", oa="cheer", ba="wave", k1a="point", k2a="point", fe="cheer", oe="happy", be="happy", k1e="happy", k2e="happy", clock=7.2, bright=3.1, mood="sunrise", label="plaza_1", st=false, me=false },
	{ t0=103.216, t1=105.239, p0=Vector3.new(0.00,11.20,16.50), p1=Vector3.new(0.00,11.80,19.00), l0=Vector3.new(0.00,8.20,-22.00), l1=Vector3.new(0.00,9.20,-26.00), fov0=74, fov1=72, kp=Vector3.new(-3.20,2.20,-5.00), fp=Vector3.new(0.00,2.20,-5.00), op=Vector3.new(3.20,2.20,-5.00), bp=Vector3.new(-11.00,2.20,-6.80), k1p=Vector3.new(-3.80,2.20,-11.00), k2p=Vector3.new(3.80,2.20,-11.00), ky=165, fy=178, oy=-165, by=135, k1y=15, k2y=-15, ka="cheer", fa="cheer", oa="wave", ba="wave", k1a="point", k2a="point", fe="cheer", oe="happy", be="happy", k1e="happy", k2e="happy", clock=7.2, bright=3.1, mood="sunrise", label="plaza_2", st=false, me=false },
	{ t0=105.239, t1=107.182, p0=Vector3.new(2.40,5.40,1.00), p1=Vector3.new(1.40,5.00,0.00), l0=Vector3.new(0.20,3.00,-4.60), l1=Vector3.new(0.20,3.20,-4.60), fov0=54, fov1=50, kp=Vector3.new(-3.00,2.20,-5.20), fp=Vector3.new(0.00,2.20,-5.00), op=Vector3.new(3.00,2.20,-5.20), bp=Vector3.new(-6.20,2.20,-6.20), k1p=Vector3.new(-5.20,2.20,-7.80), k2p=Vector3.new(5.20,2.20,-7.80), ky=160, fy=178, oy=-160, by=140, k1y=155, k2y=-155, ka="cheer", fa="wave", oa="shrug", ba="wave", k1a="cheer", k2a="cheer", fe="happy", oe="happy", be="happy", k1e="cheer", k2e="cheer", clock=7.2, bright=3.1, mood="sunrise", label="end_0", st=false, me=false },
	{ t0=107.182, t1=109.124, p0=Vector3.new(-4.20,6.60,5.00), p1=Vector3.new(-2.60,6.20,4.00), l0=Vector3.new(0.00,5.20,-5.00), l1=Vector3.new(0.00,5.40,-5.00), fov0=72, fov1=68, kp=Vector3.new(-3.00,2.20,-5.20), fp=Vector3.new(0.00,2.20,-5.00), op=Vector3.new(3.00,2.20,-5.20), bp=Vector3.new(-6.20,2.20,-6.20), k1p=Vector3.new(-5.20,2.20,-7.80), k2p=Vector3.new(5.20,2.20,-7.80), ky=160, fy=178, oy=-160, by=140, k1y=155, k2y=-155, ka="wave", fa="cheer", oa="cheer", ba="wave", k1a="cheer", k2a="cheer", fe="happy", oe="happy", be="happy", k1e="cheer", k2e="cheer", clock=7.2, bright=3.1, mood="sunrise", label="end_1", st=false, me=false },
	{ t0=109.124, t1=111.067, p0=Vector3.new(0.00,9.80,13.00), p1=Vector3.new(0.00,12.60,21.50), l0=Vector3.new(0.00,8.80,-24.00), l1=Vector3.new(0.00,11.20,-28.00), fov0=70, fov1=74, kp=Vector3.new(-3.00,2.20,-5.20), fp=Vector3.new(0.00,2.20,-5.00), op=Vector3.new(3.00,2.20,-5.20), bp=Vector3.new(-6.20,2.20,-6.20), k1p=Vector3.new(-5.20,2.20,-7.80), k2p=Vector3.new(5.20,2.20,-7.80), ky=160, fy=178, oy=-160, by=140, k1y=155, k2y=-155, ka="cheer", fa="cheer", oa="wave", ba="wave", k1a="cheer", k2a="cheer", fe="happy", oe="happy", be="happy", k1e="cheer", k2e="cheer", clock=7.2, bright=3.1, mood="sunrise", label="end_2", st=false, me=false },
}

local function getShot(t: number)
	t = math.clamp(t, 0, 111.067)
	for i, s in ipairs(SHOTS) do
        if t >= s.t0 and (t < s.t1 or i == #SHOTS) then return s end
    end
    error("No shot at "..t)
end

local function setSign(m: Instance?, main: string, sub: string?, mc: Color3?)
	if not m then return end
	local b = m:FindFirstChild("Board"); local gui = b and b:FindFirstChild("FaceGui")
	if not gui then return end
	local ml = gui:FindFirstChild("MainText") :: TextLabel?
	if ml then ml.Text = main; if mc then ml.TextColor3 = mc end end
	local sl = gui:FindFirstChild("SubText") :: TextLabel?
	if sl and sub then sl.Text = sub end
end

local terrainRay=RaycastParams.new()
terrainRay.FilterType=Enum.RaycastFilterType.Include
terrainRay.FilterDescendantsInstances={Workspace.Terrain}
local bridgeRay=RaycastParams.new()
bridgeRay.FilterType=Enum.RaycastFilterType.Include
local bridgeModel=B:FindFirstChild("RealStoneBridge")
bridgeRay.FilterDescendantsInstances=bridgeModel and {bridgeModel} or {}
local function groundPos(p: Vector3): Vector3
    -- Follow the actual curved bridge deck. V7's 8.8-stud staging was
    -- 0.4–1.3 studs below the top of the physical arch.
    if bridgeModel and p.Y>=8.7 and p.Y<=11.0 and p.Z>=-34.7 and p.Z<=-29.3 and math.abs(p.X)<12 then
        local hit=Workspace:Raycast(Vector3.new(p.X,20,p.Z),Vector3.new(0,-18,0),bridgeRay)
        if hit then return Vector3.new(p.X,hit.Position.Y+0.04,p.Z) end
    end
    -- Correct plaza/door floor contact against the actual terrain. Vault,
    -- office, bridge and belfry use authored set floor heights.
    if math.abs(p.Y-2.2)<0.05 and math.abs(p.X)<35 and p.Z>-65 then
        local hit=Workspace:Raycast(Vector3.new(p.X,20,p.Z),Vector3.new(0,-40,0),terrainRay)
        if hit and math.abs(hit.Position.Y-p.Y)<5 then p=Vector3.new(p.X,hit.Position.Y,p.Z) end
    end
    return p
end
local function active(p: Vector3): boolean return p.Y > -50 end
local function bodyBox(p: Vector3, entry: any): (CFrame,Vector3)
    local h=entry.height
    return CFrame.new(p+Vector3.new(0,h/2+0.42,0)),Vector3.new(entry.radius*1.50,h,entry.radius*1.50)
end
local function blockers(p: Vector3, entry: any): {BasePart}
    local cf,size=bodyBox(p,entry)
    probe.Size=size;probe.CFrame=cf
    return Workspace:GetPartsInPart(probe,overlap)
end
local function separated(p: Vector3,entry: any,placed: any): boolean
    for _,other in ipairs(placed) do
        local d=p-other.p
        if math.abs(d.Y)<math.min(entry.height,other.entry.height) and
            Vector2.new(d.X,d.Z).Magnitude<entry.radius+other.entry.radius-0.05 then
            return false
        end
    end
    return true
end
local function sweepPath(start: Vector3,target: Vector3,entry: any): Vector3
    local delta=target-start
    if delta.Magnitude<0.001 then return target end
    local cf,size=bodyBox(start,entry)
    local hit=Workspace:Blockcast(cf,size,delta,sweep)
    if hit and hit.Distance < delta.Magnitude then
        return start+delta.Unit*math.max(0,hit.Distance-0.08)
    end
    return target
end
-- Absolute-time positioning means interrupted/out-of-order rendering is safe.
-- Resolve cast cores in stable story order using real geometry queries and
-- deterministic nearest-free alternatives. Never use previous-frame state.
local function resolve(rig: Model,entry: any,wanted: Vector3,placed: any,start: Vector3?): Vector3
    if not active(wanted) then return wanted end
    wanted=groundPos(wanted)
    local offsets={Vector3.zero}
    for _, r in ipairs({0.45,0.9,1.35,1.8,2.4,3.0}) do
        for i=0,7 do
            local a=i*math.pi/4
            table.insert(offsets,Vector3.new(math.cos(a)*r,0,math.sin(a)*r))
        end
    end
    -- Blockcast does not detect a shape that is already intersecting a
    -- collider. First find a clear starting position using the same actual
    -- geometry probe. Deterministic on seek/resume, independent of prior frames.
    if start then
        local anchor=groundPos(start)
        local safe=nil
        for _,offset in ipairs(offsets) do
            local q=groundPos(anchor+offset)
            if #blockers(q,entry)==0 then safe=q;break end
        end
        if not safe then
            local names={}
            for _,part in ipairs(blockers(anchor,entry)) do table.insert(names,part:GetFullName()) end
            table.insert(physicsFrame.unresolved,{rig=rig.Name,parts=names,actorOverlap=false,reason="occupied movement start"})
            start=nil
        else
            if (safe-anchor).Magnitude>0.01 then physicsFrame.adjusted+=1 end
            start=safe
            wanted=sweepPath(start,wanted,entry)
        end
    end
    for _,offset in ipairs(offsets) do
        local q=groundPos(wanted+offset)
        local hits=blockers(q,entry)
        local reachable = not start or (sweepPath(groundPos(start),q,entry)-q).Magnitude<0.1
        if reachable and #hits==0 and separated(q,entry,placed) then
            table.insert(placed,{p=q,entry=entry,name=rig.Name})
            if offset.Magnitude>0.01 then physicsFrame.adjusted+=1 end
            return q
        end
    end
    local h=blockers(wanted,entry)
    local names={}
    for _,part in ipairs(h) do table.insert(names,part:GetFullName()) end
    table.insert(physicsFrame.unresolved,{rig=rig.Name,parts=names,actorOverlap=not separated(wanted,entry,placed)})
    table.insert(placed,{p=wanted,entry=entry,name=rig.Name})
    return wanted
end
local function placeRig(rig: Model, entry: any, p: Vector3, yaw: number, act: string, t: number, ph: number)
	local bounce = (act=="run" or act=="cheer") and math.abs(math.sin(t*9+ph))*0.20 or math.sin(t*3+ph)*0.03
	rig:PivotTo(CFrame.new(p.X, p.Y + entry.off + bounce, p.Z) * CFrame.Angles(0, math.rad(yaw), 0))
	applyPose(entry, act, t, ph)
end

local function frame(t: number)
	local s = getShot(t)
    physicsFrame={adjusted=0,unresolved={}}
    -- The isolated vault lies near a town perimeter asset. Suppress that
    -- asset only in vault shots; restore it for all exterior shots.
    local vaultSet=string.match(s.label,"^vault_") or string.match(s.label,"^click_") or string.match(s.label,"^orin_")
    for _, item in ipairs(treeParts) do
        item.part.LocalTransparencyModifier=vaultSet and 1 or item.transparency
        local solid=not vaultSet and solidTree[item.part]==true
        item.part.CanCollide=solid;item.part.CanQuery=solid;item.part.CanTouch=solid
    end
	local u = ease((t - s.t0) / math.max(0.01, s.t1 - s.t0))

	Lighting.ClockTime = s.clock; Lighting.Brightness = s.bright * 0.77
    Lighting.ExposureCompensation = -0.12
    local cc = Lighting:FindFirstChild("E08V6CC")
    if cc and cc:IsA("ColorCorrectionEffect") then
        cc.Brightness = -0.015; cc.Contrast = 0.04; cc.Saturation = 0.05
        cc.TintColor = Color3.fromRGB(255,253,248)
    end
    local bloom = Lighting:FindFirstChild("E08V6Bloom")
    if bloom and bloom:IsA("BloomEffect") then bloom.Intensity = 0.07; bloom.Threshold = 2.1 end
	local mc = MOODS[s.mood] or MOODS.day
	Lighting.Ambient = mc[1]:Lerp(Color3.fromRGB(110,110,122),0.16); Lighting.OutdoorAmbient = mc[2]:Lerp(Color3.fromRGB(130,135,145),0.17)

	-- Mina bursts physically through the Office right door!
	local fp = s.fp
	if s.me then
		local mu = ease((t - s.t0) / math.max(0.01, s.t1 - s.t0))
        fp = Vector3.new(84.0 - mu * 4.2, 2.0, -2.8)
	end

	-- Caretaker Orin PHYSICALLY walks step-by-step down the Stone Stairs!
	local op = s.op
	if s.st then
		-- Eight physical treads. Descend one stair at a time with a short
        -- eased transfer, holding each landing height before the next step.
        local su = math.clamp((t - 58.77) / math.max(0.01, (64.15 - 58.77) * 2/3), 0, 1)
        local steps = su * 9
        local n = math.min(8, math.floor(steps))
        local f = ease(math.clamp((steps - n - 0.18)/0.72, 0, 1))
        local x = -69.5 - (n+f) * 0.85
        local y = math.max(2.0, 3.0 + (8-n-f) * 1.15)
        op = Vector3.new(x, y, -2.2)
	end

	local kp=s.kp
    if string.match(s.label,"^bridge_") then
        local uBridge=ease((t-32.85)/math.max(0.01, 37.84-32.85))
        kp=Vector3.new(-4.5+4.1*uBridge,8.8,-31.8)
        fp=Vector3.new(-1.8+4.2*uBridge,8.8,-32.2)
    end
    local placed={}
    local bridgeMotion=string.match(s.label,"^bridge_")
    kp=resolve(kite,R.k,kp,placed,bridgeMotion and Vector3.new(-4.5,8.8,-31.8) or nil)
    fp=resolve(friend,R.f,fp,placed,bridgeMotion and Vector3.new(-1.8,8.8,-32.2) or (s.me and Vector3.new(84.0,2.0,-2.8) or nil))
    op=resolve(orin,R.o,op,placed,nil)
    local bp=resolve(baker,R.b,s.bp,placed,nil)
    local k1p=resolve(kid1,R.k1,s.k1p,placed,nil)
    local k2p=resolve(kid2,R.k2,s.k2p,placed,nil)
    placeRig(kite,R.k,kp,s.ky,s.ka,t,0.0)
    placeRig(friend,R.f,fp,s.fy,s.fa,t,1.3); setFace(friend,s.fe,t,1.3)
    placeRig(orin,R.o,op,s.oy,s.oa,t,2.5); setFace(orin,s.oe,t,2.5)
    placeRig(baker,R.b,bp,s.by,s.ba,t,0.7); setFace(baker,s.be,t,0.7)
    placeRig(kid1,R.k1,k1p,s.k1y,s.k1a,t,1.9); setFace(kid1,s.k1e,t,1.9)
    placeRig(kid2,R.k2,k2p,s.k2y,s.k2a,t,3.1); setFace(kid2,s.k2e,t,3.1)
    probe.CFrame=CFrame.new(0,-500,0)

	-- CalendarFlipPage strictly BELOW red TOMORROW header!
	if flipPage then
		if t >= 0.8 and t <= 4.6 then
			local fu = math.clamp((t - 1.2) / 1.9, 0, 1)
			local ang = math.rad(-80 + fu * 80)
			flipPage.CFrame = CFrame.new(0, R.calFlipTopY, -14.18) * CFrame.Angles(ang, 0, 0) * CFrame.new(0, -2.4, 0)
		elseif t >= 99.32 then
			flipPage.CFrame = CFrame.new(0, -140, 0)
		else
			flipPage.CFrame = CFrame.new(0, R.calFlipTopY - 2.4, -14.18)
		end
	end
	if chalkGui then chalkGui.Enabled = (t >= 99.32) end
	if t >= 99.32 then
		setSign(calBoard, " ", "TOMORROW:  OPEN!", Color3.fromRGB(36, 128, 62))
	else
		setSign(calBoard, " ", "TOMORROW:  ______", Color3.fromRGB(40, 40, 40))
	end

	-- Clock snaps 11:59 -> 12:00!
	if t >= 93.29 then
		setSign(clockSign, "12:00", "MIDNIGHT!", Color3.fromRGB(255, 234, 96))
	else
		setSign(clockSign, "11:59", "TOWN CLOCK", Color3.fromRGB(255, 200, 74))
	end

	-- Spinning brass compass needle inside Courier Office!
	if needle then
		local sp = (t < 28.0) and (t * 4.8) or math.sin(t * 2.0) * 0.08
		needle.CFrame = R.needleBase * CFrame.Angles(0, sp, 0)
	end

	-- Golden gear tooth in Office then clicks into Main Gear inside Vault!
	if tooth then
		if t >= 22.60 and t < 33.0 then
			tooth:PivotTo(CFrame.new(76.8, 5.7 + math.sin(t*3)*0.12, -2.2) * CFrame.Angles(0, t*2.0, 0))
		elseif t >= 52.0 and t < 59.0 then
			local cu = math.clamp((t - 54.0) / 1.8, 0, 1)
			tooth:PivotTo(CFrame.new(-81.2 - cu*1.2, 7.8 + cu*0.8, -5.4) * CFrame.Angles(0, t*2.0*(1-cu), 0))
		else
			tooth:PivotTo(CFrame.new(0, -140, 0))
		end
	end

	-- Mina's satchel swings over bridge rail during gust_catch (visible at Z=-30.5, Y=11.0)!
	if satchel then
		if t >= 37.8 and t <= 43.2 then
			local gu2 = math.sin((t - 37.8) * 3.8) * 1.4
			satchel.CFrame = CFrame.new(1.2 + gu2 * 0.8, 10.8 + math.abs(gu2)*0.4, -30.5) * CFrame.Angles(0, 0, gu2 * 0.65)
		else
			satchel.CFrame = CFrame.new(0, -140, 0)
		end
	end

	-- 6 Flying Blank Calendar Pages across StoneBridge (X=-9..+9, Z=-28..-34, clear of camera!)
	for i, pg in ipairs(flyingPages) do
		if t >= 32.85 - 0.4 and t <= 43.09 then
			local dt = t - 32.85
			local x = -9.0 + ((dt * 6.5 + i * 3.1) % 18.0)
			local y = 10.5 + (i % 3) * 1.2 + math.cos(dt * 4.0 + i) * 0.6
			local z = -30.0 - (i % 3) * 1.4
			pg.CFrame = CFrame.new(x, y, z) * CFrame.Angles(dt*3+i, dt*2, dt*4)
		else
			pg.CFrame = CFrame.new(0, -140, 0)
		end
	end

	-- Iron bar lifts on tower_door
	if ironBar then
		local lift = (t > 43.17 + 2.4) and math.min(4.0, (t - (43.17+2.4)) * 1.5) or 0
		ironBar.CFrame = R.ironBase * CFrame.new(0, lift, 0)
	end

	-- All 3 giant interlocking BrassGears inside Vault wake spinning after insert_tooth!
	local gs = (t >= 53.94 + 1.8) and ((t - 53.94) * 0.95) or 0
	if g1 then g1:PivotTo(R.g1Base * CFrame.Angles(0, 0, gs)) end
	if g2 then g2:PivotTo(R.g2Base * CFrame.Angles(0, 0, -gs * 1.35)) end
	if g3 then g3:PivotTo(R.g3Base * CFrame.Angles(0, 0, gs * 1.15)) end

	-- Real BronzeBell swings inside High Belfry!
	if bell then
		local sw = (t >= 87.54 and t <= 93.29 + 6.0) and math.sin((t - 87.54) * 4.8) * 0.52 or 0
		bell:PivotTo(R.bellBase * CFrame.Angles(sw, 0, 0))
	end

	-- Orin's lantern follows Orin (and sets down neatly beside BreadBasket at finale!)
	if lantern then
		if t >= 105.2 then
			lantern.CFrame = CFrame.new(1.3, 2.20 + 0.5, -4.6)
		elseif op.Y > -50 then
			lantern.CFrame = CFrame.new(op.X + 1.35, op.Y + 4.4 + math.sin(t * 4.0) * 0.14, op.Z + 0.5)
		else
			lantern.CFrame = CFrame.new(0, -140, 0)
		end
	end

	if sparrow then
		local bx = math.sin(t * 0.48) * 9.5 + 1.2
		local by = 16.5 + math.cos(t * 0.95) * 1.2
		local bz = -16.5 + math.cos(t * 0.36) * 5.0
		local byaw = math.atan2(math.cos(t * 0.48) * 9.5, -math.sin(t * 0.36) * 5.0)
		sparrow:PivotTo(CFrame.new(bx, by, bz) * CFrame.Angles(0, byaw, math.sin(t * 1.3) * 0.12))
	end

	-- The bread is a payoff prop; do not reveal it while the bakery is empty.
    local bread = D:FindFirstChild("BreadBasket_Hero")
    if bread then
        for _, part in ipairs(bread:GetDescendants()) do
            if part:IsA("BasePart") then part.LocalTransparencyModifier = (t < 99.32) and 1 or 0 end
        end
    end
    local pos = s.p0:Lerp(s.p1, u)
	local d0 = (s.l0 - s.p0); local d1 = (s.l1 - s.p1)
	local dir = blendDir(d0, d1, u)
	local look = pos + dir * ((d0.Magnitude + d1.Magnitude) * 0.5)
	local fov = s.fov0 + (s.fov1 - s.fov0) * u

	-- Studio converts Scriptable to Fixed in Edit mode. Explicitly update
    -- Focus as well as CFrame so the actual viewport does not orbit a stale
    -- focus point after cross-set camera cuts.
    if string.match(s.label,"^orin_") then
        look = op + Vector3.new(0,3.4,0)
        fov = math.max(fov,64)
    end
    local function headPos(rig: Model): Vector3
        local h=rig:FindFirstChild("Head")
        return h and h:IsA("BasePart") and h.Position or rig:GetPivot().Position+Vector3.new(0,2,0)
    end
    if s.label=="door_0" then
        look=(headPos(kite)+headPos(friend))*0.5-Vector3.new(0,0.9,0)
        fov=math.max(fov,74)
    elseif s.label=="door_1" then
        look=headPos(friend)-Vector3.new(0,0.8,0); fov=math.max(fov,64)
    elseif s.label=="door_2" then
        look=headPos(kite)-Vector3.new(0,0.8,0); fov=math.max(fov,64)
    elseif s.label=="bakery_1" or s.label=="bakery_2" then
        look=headPos(baker)-Vector3.new(0,0.55,0); fov=math.max(fov,60)
    elseif s.label=="mina_0" then
        look=headPos(friend)-Vector3.new(0,0.8,0); fov=math.max(fov,66)
    end
    local cam = Workspace.CurrentCamera
    cam.CameraType = Enum.CameraType.Fixed
    cam.FieldOfView = fov
    cam.CFrame = CFrame.lookAt(pos, look)
    cam.Focus = CFrame.new(look)
	return s.label, pos, look, physicsFrame
end

-- Diagnostic only: sample every shot at 9 points. Multi-ray center-clearance
-- plus actual portrait-safe framing for the named lead subject.
local function auditAll()
    local hs = game:GetService("HttpService")
    local rp = RaycastParams.new()
    rp.FilterType = Enum.RaycastFilterType.Include
    rp.FilterDescendantsInstances = {W, Workspace.Terrain, gu}
    local warnings = {}
    local focus = {hook=calBoard, signs=clockSign, bakery=baker, office=kite, mina=friend, compare=compass,
        bridge=friend, gust=friend, door=kite, vault=g1, click=g1, orin=orin, belfry=orin,
        truth=orin, city=calBoard, choice=friend, pull=bell, chime=clockSign, plaza=calBoard, ["end"]=kite}
    for _, s in ipairs(SHOTS) do
        for _, frac in ipairs({0.03,0.15,0.27,0.39,0.5,0.61,0.73,0.85,0.97}) do
            local t = s.t0 + (s.t1-s.t0)*frac
            local lbl, pos, look = frame(t)
            local includes={B,D,Workspace.Terrain,gu}
            for _, child in ipairs(P:GetChildren()) do
                if child~=westTrees or not (string.match(lbl,"^vault_") or string.match(lbl,"^click_") or string.match(lbl,"^orin_")) then table.insert(includes,child) end
            end
            rp.FilterDescendantsInstances=includes
            local prefix = string.match(lbl,"^[^_]+")
            local overrides = {hook_2=friend, signs_0=W.Props:FindFirstChild("TodayStreetSign"), office_1=compass,
                mina_1=tooth, mina_2=kite, door_1=friend, belfry_1=calBoard,belfry_2=clockSign,
                choice_2=orin, city_1=baker, end_0=D:FindFirstChild("BreadBasket_Hero")}
            local obj = overrides[lbl] or focus[prefix]
            if obj and obj:IsA("Model") then
                local head = obj:FindFirstChild("Head")
                local cf, size = obj:GetBoundingBox()
                local board=obj:FindFirstChild("Board")
                local center = (head and head:IsA("BasePart")) and head.Position or ((board and board:IsA("BasePart")) and board.Position or cf.Position)
                if center.Y > -50 then
                    local cam=Workspace.CurrentCamera
                    local v=cam.CFrame:PointToObjectSpace(center)
                    local depth=-v.Z
                    local halfH=depth*math.tan(math.rad(cam.FieldOfView/2))
                    local halfW=halfH*9/16
                    if depth<=0 or math.abs(v.X)>halfW*0.94 or math.abs(v.Y)>halfH*0.94 then
                        table.insert(warnings,{shot=lbl,t=t,issue="focus outside portrait safe area",focus=obj.Name})
                    elseif depth>0 then
                        local hits=0
                        for _, pt in ipairs({center, center+cam.CFrame.RightVector*math.min(size.X*0.22,0.5), center-cam.CFrame.RightVector*math.min(size.X*0.22,0.5)}) do
                            local ray=Workspace:Raycast(pos, pt-pos, rp)
                            if ray and not ray.Instance:IsDescendantOf(obj) and not (obj==calBoard and ray.Instance==flipPage) and ray.Distance<(pt-pos).Magnitude-0.12 then hits+=1 end
                        end
                        if hits>=2 then table.insert(warnings,{shot=lbl,t=t,issue="focus obstructed",focus=obj.Name}) end
                    end
                end
            end
        end
    end
    return hs:JSONEncode({shots=#SHOTS,samples=#SHOTS*9,warningCount=#warnings,warnings=warnings})
end

local function auditPhysics()
    local hs=game:GetService("HttpService")
    local errors={};local count=0;local adjustments=0;local maxTilt=0;local maxGap=0
    for _,s in ipairs(SHOTS) do
        for _,f in ipairs({0.0,0.05,0.25,0.5,0.75,0.95,0.999}) do
            local t=s.t0+(s.t1-s.t0)*f;frame(t);count+=1
            adjustments+=physicsFrame.adjusted
            for _, rec in ipairs(physicsFrame.unresolved) do table.insert(errors,{shot=s.label,t=t,rig=rec.rig,parts=rec.parts,actorOverlap=rec.actorOverlap}) end
            for _,rig in ipairs({kite,friend,orin,baker,kid1,kid2}) do
                local head=rig:FindFirstChild("Head");local neck=rig:FindFirstChild("Neck",true)
                if head and head:IsA("BasePart") and neck and neck:IsA("Motor6D") and neck.Part0 and neck.Part1 then
                    local dot=math.clamp(head.CFrame.UpVector:Dot(neck.Part0.CFrame.UpVector),-1,1)
                    maxTilt=math.max(maxTilt,math.deg(math.acos(dot)))
                    maxGap=math.max(maxGap,((neck.Part0.CFrame*neck.C0).Position-(neck.Part1.CFrame*neck.C1).Position).Magnitude)
                end
            end
        end
    end
    return hs:JSONEncode({samples=count,adjustments=adjustments,unresolvedCount=#errors,unresolved=errors,maxHeadTilt=maxTilt,maxJointGap=maxGap,materials=materialStats})
end
_G.E08V8 = { frame=frame,auditAll=auditAll,auditPhysics=auditPhysics,count=#SHOTS,dur=111.067 }
return "LOADED_V8:" .. tostring(#SHOTS)
