import json, pathlib

P = pathlib.Path(__file__).parent
vt = json.loads((P / "voice-timeline.json").read_text(encoding="utf-8"))
D = float(vt["duration"])
lines = {l["key"]: l for l in vt["lines"]}

def L(k):
    return lines[k]["start"], lines[k]["end"]

# All exterior/hero shots live in the REAL sculpted Terrain town with the REAL Medieval clock tower (z=-48),
# REAL Bakery (-24,-14), REAL Corner Buildings, REAL Oak Trees, REAL Lantern Posts, and ONE REAL Sparrow!
# Ground top is measured exact via raycast = 2.20
G = 2.20

shots = []
def add(key, t0, t1, p0, p1, l0, l1, fov, clock, bright, amb, out, kpos, fpos, kry, fry, kact="idle", fact="idle", desc=""):
    shots.append(dict(
        key=key, t0=round(t0, 3), t1=round(t1, 3),
        p0=p0, p1=p1, l0=l0, l1=l1, fov=fov, clock=clock, bright=bright,
        amb=amb, out=out, kpos=kpos, fpos=fpos, kry=kry, fry=fry,
        kact=kact, fact=fact, desc=desc
    ))

def beat(key, n, fn):
    s, e = L(key)
    end = e + 0.52
    step = (end - s) / n
    for i in range(n):
        fn(i, s + i * step, s + (i + 1) * step)

DAY_A, DAY_O = [148,154,166], [166,172,184]
GLD_A, GLD_O = [174,148,120], [192,164,132]
DSK_A, DSK_O = [142,130,136], [154,138,142]
NIT_A, NIT_O = [118,136,172], [134,152,188] # Bright moonlit blue-hour (ZERO blackdetect!)
SUN_A, SUN_O = [198,170,134], [218,188,150]

# Beat 0: blank_hook — wide square + front-facing Kite & Friend
beat("blank_hook", 2, lambda i,a,b: add("blank_hook", a if i>0 else 0.0, b,
    [[0, G+6.2, 18.0], [-4.5, G+4.8, 7.5]][i],
    [[0, G+5.5, 13.5], [-3.2, G+4.5, 5.2]][i],
    [[0, G+11.0, -40.0], [-2.2, G+4.0, -4.0]][i],
    [[0, G+12.0, -42.0], [-2.2, G+4.2, -4.0]][i],
    [56, 44][i], 10.2, 2.5, DAY_A, DAY_O, [-2.5, G, -4.0], [2.5, G, -4.0], 170, -170, "wave" if i==0 else "look", "look", f"hook_{i}"))

# Beat 1: street_signs — town square + lantern post + Sparrow gliding
beat("street_signs", 2, lambda i,a,b: add("street_signs", a, b,
    [[8.0, G+6.5, 6.0], [-2.0, G+5.2, 14.0]][i],
    [[5.0, G+5.8, 3.0], [-0.5, G+4.8, 10.0]][i],
    [[5.5, G+13.0, -18.0], [0, G+9.0, -40.0]][i],
    [[2.5, G+13.5, -20.0], [0, G+10.0, -42.0]][i],
    [52, 54][i], 10.5, 2.5, DAY_A, DAY_O, [-2.5, G, -4.0], [2.5, G, -4.0], 165, -165, "look", "point", f"signs_{i}"))

# Beat 2: bakery_problem — REAL Bakery asset at (-24, 0, -14)
beat("bakery_problem", 2, lambda i,a,b: add("bakery_problem", a, b,
    [[-10.5, G+5.2, -2.5], [-16.0, G+4.6, -5.0]][i],
    [[-13.0, G+4.8, -5.5], [-18.0, G+4.4, -7.5]][i],
    [[-24.0, G+6.5, -14.0], [-20.0, G+4.0, -11.0]][i],
    [[-24.0, G+6.8, -14.0], [-20.0, G+4.0, -11.0]][i],
    [54, 46][i], 11.4, 2.5, GLD_A, GLD_O, [-17.5, G, -8.5], [-14.0, G, -8.5], 125, -140, "shrug", "look", f"bakery_{i}"))

# Beat 3: courier_office — Kite close-up hero + Friend turning
beat("courier_office", 2, lambda i,a,b: add("courier_office", a, b,
    [[-5.2, G+4.6, 3.2], [0.0, G+4.4, 6.2]][i],
    [[-3.6, G+4.4, 1.4], [0.0, G+4.2, 4.0]][i],
    [[-2.2, G+4.2, -4.0], [0.0, G+4.0, -4.0]][i],
    [[-2.2, G+4.2, -4.0], [0.0, G+4.0, -4.0]][i],
    [42, 48][i], 16.2, 2.4, GLD_A, GLD_O, [-2.4, G, -4.0], [2.4, G, -4.0], 172, -162, "point", "look", f"office_{i}"))

# Beat 4: mina_clue — Friend runs in & holds up clue!
beat("mina_clue", 2, lambda i,a,b: add("mina_clue", a, b,
    [[5.8, G+4.4, 3.5], [1.2, G+4.5, 4.8]][i],
    [[3.8, G+4.2, 1.5], [0.4, G+4.3, 3.0]][i],
    [[2.4, G+4.2, -4.0], [0.0, G+4.0, -4.0]][i],
    [[2.4, G+4.2, -4.0], [0.0, G+4.0, -4.0]][i],
    [44, 46][i], 16.4, 2.4, GLD_A, GLD_O, [-2.4, G, -4.0], [2.6, G, -4.0], 150, -145, "look", "reach", f"mina_{i}"))

# Beat 5: compare_compass — tight two-shot Kite & Friend facing camera
beat("compare_compass", 2, lambda i,a,b: add("compare_compass", a, b,
    [[0.0, G+4.6, 5.2], [0.0, G+5.0, 8.2]][i],
    [[0.0, G+4.3, 3.4], [0.0, G+4.6, 5.8]][i],
    [[0.0, G+3.9, -4.0], [0.0, G+5.2, -12.0]][i],
    [[0.0, G+4.0, -4.0], [0.0, G+5.8, -14.0]][i],
    [44, 50][i], 16.8, 2.4, DSK_A, DSK_O, [-1.8, G, -4.0], [1.8, G, -4.0], 145, -145, "reach", "reach", f"compass_{i}"))

# Beat 6: clock_bridge — both walk dynamically toward the REAL Clock Tower!
beat("clock_bridge", 2, lambda i,a,b: add("clock_bridge", a, b,
    [[-6.0, G+5.8, -6.0], [6.0, G+6.2, -16.0]][i],
    [[-4.0, G+5.4, -14.0], [4.0, G+5.8, -22.0]][i],
    [[0, G+18.0, -48.0], [0, G+14.0, -48.0]][i],
    [[0, G+22.0, -48.0], [0, G+18.0, -48.0]][i],
    [56, 54][i], 19.6, 2.2, NIT_A, NIT_O, [-2.0, G, -16.0 - i*8.0], [2.0, G, -16.0 - i*8.0], 0, 0, "walk", "walk", f"bridge_{i}"))

# Beat 7: gust_catch — Kite reaches & catches Friend near Lantern Post!
beat("gust_catch", 2, lambda i,a,b: add("gust_catch", a, b,
    [[-6.5, G+4.6, -20.0], [6.0, G+4.6, -21.0]][i],
    [[-4.5, G+4.4, -22.5], [4.2, G+4.4, -23.0]][i],
    [[0, G+4.2, -26.0], [0, G+4.2, -26.0]][i],
    [[0, G+4.2, -26.0], [0, G+4.2, -26.0]][i],
    [48, 46][i], 19.8, 2.2, NIT_A, NIT_O, [-1.5, G, -26.0], [1.6, G, -26.0], 110, -110, "reach", "wave", f"gust_{i}"))

# Beat 8: tower_door — AT THE REAL MEDIEVAL CLOCK TOWER DOORWAY! (Clear front-facing corridor shot)
beat("tower_door", 2, lambda i,a,b: add("tower_door", a, b,
    [[5.2, G+5.5, -24.0], [-4.8, G+5.8, -24.5]][i],
    [[3.6, G+5.0, -26.5], [-3.4, G+5.2, -27.0]][i],
    [[0, G+7.0, -42.0], [0, G+11.0, -46.0]][i],
    [[0, G+7.5, -42.0], [0, G+12.0, -46.0]][i],
    [52, 54][i], 20.0, 2.3, NIT_A, NIT_O, [-2.0, G, -33.5], [2.0, G, -33.5], 160, -160, "push", "push", f"door_{i}"))

# Beat 9: gear_vault — clear plaza corridor looking cleanly up at the REAL Clock Tower (no tree canopy!)
beat("gear_vault", 2, lambda i,a,b: add("gear_vault", a, b,
    [[4.5, G+7.5, -18.0], [-4.5, G+9.0, -20.0]][i],
    [[3.0, G+8.5, -21.0], [-3.0, G+10.5, -23.0]][i],
    [[0, G+22.0, -48.0], [0, G+26.0, -48.0]][i],
    [[0, G+26.0, -48.0], [0, G+30.0, -48.0]][i],
    [56, 56][i], 20.2, 2.3, NIT_A, NIT_O, [-2.0, G, -33.5], [2.0, G, -33.5], 170, -170, "look", "look", f"vault_{i}"))

# Beat 10: insert_tooth — "IT CLICKED!" — Kite physically reaches & clicks!
beat("insert_tooth", 2, lambda i,a,b: add("insert_tooth", a, b,
    [[-5.2, G+4.6, -29.5], [4.2, G+4.8, -30.0]][i],
    [[-3.4, G+4.4, -31.8], [2.8, G+4.6, -32.2]][i],
    [[-1.8, G+4.2, -37.0], [0, G+4.8, -38.0]][i],
    [[-1.8, G+4.4, -37.0], [0, G+5.0, -38.0]][i],
    [44, 46][i], 20.2, 2.4, GLD_A, GLD_O, [-1.8, G, -37.0], [1.8, G, -37.0], 165, -165, "click", "cheer", f"click_{i}"))

# Beat 11: orin_stop — glowing medieval lantern post shot
beat("orin_stop", 2, lambda i,a,b: add("orin_stop", a, b,
    [[-16.0, G+6.2, -20.0], [0.0, G+5.5, -24.0]][i],
    [[-13.5, G+5.8, -23.0], [0.0, G+5.0, -28.0]][i],
    [[-10.0, G+7.5, -28.0], [0, G+18.0, -48.0]][i],
    [[-10.0, G+8.0, -28.0], [0, G+22.0, -48.0]][i],
    [50, 56][i], 20.2, 2.4, NIT_A, NIT_O, [-2.0, G, -36.0], [2.0, G, -36.0], 160, -160, "wave", "look", f"orin_{i}"))

# Beat 12-16: Clock Tower climax & pulling the rope!
beat("belfry_climb", 2, lambda i,a,b: add("belfry_climb", a, b,
    [[14.0, G+16.0, -18.0], [-10.0, G+22.0, -22.0]][i],
    [[10.0, G+20.0, -22.0], [-7.0, G+26.0, -26.0]][i],
    [[0, G+42.0, -48.0], [0, G+46.0, -48.0]][i],
    [[0, G+46.0, -48.0], [0, G+48.0, -48.0]][i],
    [58, 56][i], 20.5, 2.3, NIT_A, NIT_O, [-2.0, G, -36.0], [2.0, G, -36.0], 170, -170, "look", "look", f"climb_{i}"))

beat("orin_truth", 2, lambda i,a,b: add("orin_truth", a, b,
    [[-4.8, G+4.6, -29.0], [4.8, G+4.6, -29.0]][i],
    [[-3.2, G+4.4, -31.0], [3.2, G+4.4, -31.0]][i],
    [[-1.8, G+4.2, -36.0], [1.8, G+4.2, -36.0]][i],
    [[-1.8, G+4.2, -36.0], [1.8, G+4.2, -36.0]][i],
    [44, 44][i], 20.5, 2.3, DSK_A, DSK_O, [-2.0, G, -36.0], [2.0, G, -36.0], 170, -170, "shrug", "look", f"truth_{i}"))

beat("look_at_city", 2, lambda i,a,b: add("look_at_city", a, b,
    [[0.0, G+10.5, 16.0], [5.8, G+8.8, 10.0]][i],
    [[0.0, G+8.5, 10.0], [3.0, G+7.2, 5.0]][i],
    [[0, G+5.5, -18.0], [0, G+5.0, -16.0]][i],
    [[0, G+6.5, -24.0], [0, G+6.0, -22.0]][i],
    [56, 54][i], 20.6, 2.3, NIT_A, NIT_O, [-2.2, G, -4.0], [2.2, G, -4.0], 170, -170, "look", "look", f"city_{i}"))

beat("choice_moment", 2, lambda i,a,b: add("choice_moment", a, b,
    [[0.0, G+4.8, -22.5], [0.0, G+4.6, -24.5]][i],
    [[0.0, G+4.5, -25.0], [0.0, G+4.4, -26.5]][i],
    [[0.0, G+4.6, -34.0], [0.0, G+5.0, -35.0]][i],
    [[0.0, G+4.8, -34.0], [0.0, G+5.2, -35.0]][i],
    [48, 46][i], 20.8, 2.3, DSK_A, DSK_O, [-2.2, G, -34.0], [2.2, G, -34.0], 165, -165, "point", "cheer", f"choice_{i}"))

beat("pull_rope", 2, lambda i,a,b: add("pull_rope", a, b,
    [[0.0, G+4.0, -25.0], [6.5, G+5.2, -26.5]][i],
    [[0.0, G+4.5, -27.5], [4.5, G+5.5, -29.0]][i],
    [[0.0, G+14.0, -44.0], [0.0, G+5.2, -36.0]][i],
    [[0.0, G+18.0, -46.0], [0.0, G+5.6, -36.0]][i],
    [56, 48][i], 21.0, 2.4, GLD_A, GLD_O, [-2.0, G, -36.0], [2.0, G, -36.0], 170, -170, "pull", "pull", f"pull_{i}"))

# Beat 17: midnight_chime — golden sunrise floods the REAL Clock Tower!
beat("midnight_chime", 2, lambda i,a,b: add("midnight_chime", a, b,
    [[-12.0, G+8.0, 8.0], [12.0, G+8.0, 8.0]][i],
    [[-8.0, G+9.5, 4.0], [8.0, G+9.5, 4.0]][i],
    [[0, G+24.0, -48.0], [0, G+24.0, -48.0]][i],
    [[0, G+28.0, -48.0], [0, G+28.0, -48.0]][i],
    [58, 58][i], 6.4, 2.8, SUN_A, SUN_O, [-2.4, G, -4.0], [2.4, G, -4.0], 170, -170, "cheer", "cheer", f"chime_{i}"))

# Beat 18-19: Golden sunrise finale + waving + real Sparrow overhead!
beat("tomorrow_plaza", 2, lambda i,a,b: add("tomorrow_plaza", a, b,
    [[0.0, G+6.2, 17.5], [3.5, G+5.8, 10.5]][i],
    [[0.0, G+5.6, 13.0], [1.8, G+5.4, 7.5]][i],
    [[0, G+11.0, -40.0], [0, G+4.6, -4.0]][i],
    [[0, G+12.0, -42.0], [0, G+4.6, -4.0]][i],
    [56, 48][i], 7.4, 2.7, SUN_A, SUN_O, [-2.4, G, -4.0], [2.4, G, -4.0], 170, -170, "cheer", "wave", f"sunrise_{i}"))

s, e = L("payoff_end"); m = (s + D) * 0.5
add("payoff_end", s, m, [-4.8, G+4.6, 4.8], [-3.4, G+4.3, 2.8], [-2.4, G+4.1, -4.0], [-2.4, G+4.2, -4.0], 42, 7.6, 2.7, SUN_A, SUN_O, [-2.4, G, -4.0], [2.4, G, -4.0], 170, -170, "wave", "cheer", "end_kite")
add("payoff_end", m, D, [0.0, G+6.5, 16.0], [0.0, G+8.0, 22.0], [0, G+14.0, -42.0], [0, G+18.0, -48.0], 56, 7.6, 2.7, SUN_A, SUN_O, [-2.4, G, -4.0], [2.4, G, -4.0], 170, -170, "cheer", "cheer", "end_pullback")

lua_shots = []
for sh in shots:
    p0, p1, l0, l1 = sh["p0"], sh["p1"], sh["l0"], sh["l1"]
    am, oa, kp, fp = sh["amb"], sh["out"], sh["kpos"], sh["fpos"]
    lua_shots.append(
        f'\t{{ t0={sh["t0"]}, t1={sh["t1"]}, '
        f'p0=Vector3.new({p0[0]},{p0[1]},{p0[2]}), p1=Vector3.new({p1[0]},{p1[1]},{p1[2]}), '
        f'l0=Vector3.new({l0[0]},{l0[1]},{l0[2]}), l1=Vector3.new({l1[0]},{l1[1]},{l1[2]}), '
        f'kp=Vector3.new({kp[0]},{kp[1]},{kp[2]}), fp=Vector3.new({fp[0]},{fp[1]},{fp[2]}), '
        f'kry={sh["kry"]}, fry={sh["fry"]}, ka="{sh["kact"]}", fa="{sh["fact"]}", '
        f'fov={sh["fov"]}, clock={sh["clock"]}, bright={sh["bright"]}, '
        f'amb=Color3.fromRGB({am[0]},{am[1]},{am[2]}), out=Color3.fromRGB({oa[0]},{oa[1]},{oa[2]}) }},'
    )

luau = f"""--!strict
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
ensureAttr("EndOffset", {D:.3f})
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
	local map = {{}}
	if not rig then return map end
	for _, d in ipairs(rig:GetDescendants()) do
		if d:IsA("Motor6D") then
			map[d.Name] = {{m = d, c0 = d.C0}}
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

local SHOTS = {{
{chr(10).join(lua_shots)}
}}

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
		local tEnd = tonumber(script:GetAttribute("EndOffset")) or {D:.3f}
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
"""

(P / "Episode08-V3-Director.client.luau").write_text(luau, encoding="utf-8")
print(f"DONE Episode08-V3-Director.client.luau: {len(shots)} shots covering 0..{D:.2f}s")
