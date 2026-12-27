import json, pathlib

P = pathlib.Path(__file__).parent
vt = json.loads((P / "voice-timeline.json").read_text(encoding="utf-8"))
D = float(vt["duration"])
lines = {l["key"]: l for l in vt["lines"]}

def L(k):
    return lines[k]["start"], lines[k]["end"]

shots = []
def add(t0, t1, set_name, p0, p1, l0, l1, fov, clock, bright, amb, out, kpos, fpos, kry=0, fry=0, desc=""):
    shots.append(dict(
        t0=round(t0, 3), t1=round(t1, 3), set=set_name,
        p0=p0, p1=p1, l0=l0, l1=l1, fov=fov, clock=clock, bright=bright,
        amb=amb, out=out, kpos=kpos, fpos=fpos, kry=kry, fry=fry, desc=desc
    ))

def split_beat(key, n_parts, fn):
    s, e = L(key)
    end = e + 0.52
    step = (end - s) / n_parts
    for i in range(n_parts):
        fn(i, s + i * step, s + (i + 1) * step)

# Bright, safe palettes (ZERO blackdetect frames!)
DAY_AMB, DAY_OUT = [150, 156, 168], [168, 174, 186]
BAK_AMB, BAK_OUT = [165, 138, 114], [182, 155, 130]
OFF_AMB, OFF_OUT = [156, 136, 118], [148, 130, 114]
BRG_AMB, BRG_OUT = [118, 138, 176], [132, 152, 190]  # Bright moonlit blue-hour!
VLT_AMB, VLT_OUT = [158, 130, 88],  [148, 122, 84]   # Bright warm amber vault!
BLF_AMB, BLF_OUT = [128, 142, 178], [138, 154, 192]  # Bright twilight belfry!
SUN_AMB, SUN_OUT = [196, 170, 136], [216, 190, 154]  # Golden sunrise finale!

# Beat 0: blank_hook (3 cuts)
split_beat("blank_hook", 3, lambda i, a, b: add(a if i>0 else 0.0, b, "Set01_BlankSquare",
    [[0, 6.2, 15.5], [-4.2, 5.2, 5.5], [0.8, 14.2, -1.5]][i],
    [[0, 5.6, 12.2], [-3.0, 5.0, 3.8], [1.4, 13.8, -3.5]][i],
    [[0, 5.2, -13.5], [-2.0, 4.4, -2.5], [0, 13.0, -10.5]][i],
    [[0, 5.5, -13.5], [-2.0, 4.5, -2.5], [0.5, 13.2, -10.5]][i],
    [54, 44, 52][i], 9.4, 2.5, DAY_AMB, DAY_OUT, [-2.2, 3.0, -2.5], [2.2, 3.0, -2.5], 0.15, -0.15, f"hook_{i}"))

# Beat 1: street_signs (3 cuts)
split_beat("street_signs", 3, lambda i, a, b: add(a, b, "Set01_BlankSquare",
    [[-8.5, 6.6, 1.8], [5.8, 5.2, 6.2], [0, 6.8, 11.5]][i],
    [[-8.5, 6.6, -0.2], [4.2, 4.8, 4.2], [0, 5.8, 8.8]][i],
    [[-8.5, 6.5, -5.5], [2.2, 4.3, -2.5], [0, 5.8, -13.5]][i],
    [[-8.5, 6.5, -5.5], [2.2, 4.4, -2.5], [0, 6.0, -13.5]][i],
    [40, 44, 52][i], 9.6, 2.5, DAY_AMB, DAY_OUT, [-2.2, 3.0, -2.5], [2.2, 3.0, -2.5], 0.1, -0.1, f"signs_{i}"))

# Beat 2: bakery_problem (3 cuts)
split_beat("bakery_problem", 3, lambda i, a, b: add(a, b, "Set02_BakeryAlley",
    [[5.5, 4.8, 9.2], [-2.6, 3.2, 3.8], [0, 4.6, 7.6]][i],
    [[3.8, 4.4, 7.0], [-1.8, 2.8, 2.4], [0, 4.2, 5.4]][i],
    [[0, 2.8, -4.2], [-0.5, 1.2, -1.6], [0, 3.8, -4.2]][i],
    [[0, 2.9, -4.2], [0.0, 1.0, -1.6], [0, 4.0, -4.2]][i],
    [52, 42, 48][i], 10.6, 2.4, BAK_AMB, BAK_OUT, [-2.2, 3.0, -0.8], [2.2, 3.0, -0.8], 0.2, -0.2, f"bakery_{i}"))

# Beat 3: courier_office (3 cuts)
split_beat("courier_office", 3, lambda i, a, b: add(a, b, "Set03_CourierPost",
    [[4.8, 4.6, 7.8], [2.2, 4.4, 0.8], [-2.4, 4.4, 3.4]][i],
    [[3.4, 4.2, 5.8], [1.4, 4.0, -0.4], [-1.6, 4.2, 2.0]][i],
    [[0, 3.2, -3.0], [0.75, 2.95, -2.9], [0, 5.6, -9.0]][i],
    [[0, 3.2, -3.0], [0.75, 2.95, -2.9], [0, 5.8, -9.0]][i],
    [50, 38, 48][i], 15.8, 2.3, OFF_AMB, OFF_OUT, [-2.6, 3.0, -0.6], [2.8, 3.0, -0.6], 0.25, -0.25, f"office_{i}"))

# Beat 4: mina_clue (3 cuts)
split_beat("mina_clue", 3, lambda i, a, b: add(a, b, "Set03_CourierPost",
    [[5.2, 4.2, 5.2], [-1.8, 4.0, 0.8], [-4.2, 4.0, 4.8]][i],
    [[3.8, 4.0, 3.8], [-1.2, 3.8, -0.4], [-3.0, 3.8, 3.2]][i],
    [[2.4, 4.0, -0.6], [-0.75, 2.98, -2.9], [0, 3.4, -1.8]][i],
    [[2.4, 4.0, -0.6], [-0.75, 2.98, -2.9], [0, 3.4, -1.8]][i],
    [44, 36, 48][i], 15.8, 2.3, OFF_AMB, OFF_OUT, [-2.6, 3.0, -0.6], [2.4, 3.0, -0.6], 0.3, -0.3, f"mina_{i}"))

# Beat 5: compare_compass (2 cuts)
split_beat("compare_compass", 2, lambda i, a, b: add(a, b, "Set03_CourierPost",
    [[0, 5.2, 1.8], [0, 4.4, 6.2]][i],
    [[0, 4.4, 0.4], [0, 4.2, 4.4]][i],
    [[0, 2.95, -2.9], [0, 3.8, -1.5]][i],
    [[0, 2.95, -2.9], [0, 3.8, -1.5]][i],
    [40, 48][i], 16.0, 2.4, OFF_AMB, OFF_OUT, [-2.6, 3.0, -0.6], [2.6, 3.0, -0.6], 0.35, -0.35, f"compass_{i}"))

# Beat 6: clock_bridge (3 cuts — OPEN sky/bridge, ZERO wall clip!)
split_beat("clock_bridge", 3, lambda i, a, b: add(a, b, "Set04_ClockBridge",
    [[-4.2, 16.2, 20.0], [3.8, 15.6, 6.0], [0, 24.5, 4.0]][i],
    [[-3.0, 15.4, 13.0], [2.8, 15.2, -2.0], [0, 23.0, -4.0]][i],
    [[0, 15.5, -28.0], [0, 14.5, -18.0], [0, 24.0, -30.0]][i],
    [[0, 16.5, -32.0], [0, 14.5, -24.0], [0, 25.5, -32.0]][i],
    [54, 50, 52][i], 20.2, 2.1, BRG_AMB, BRG_OUT, [-1.8, 13.6, -6.0], [1.8, 13.6, -6.0], 0.0, 0.0, f"bridge_{i}"))

# Beat 7: gust_catch (2 cuts)
split_beat("gust_catch", 2, lambda i, a, b: add(a, b, "Set04_ClockBridge",
    [[-4.8, 15.6, -4.0], [4.2, 15.2, -6.0]][i],
    [[-3.6, 15.2, -7.0], [3.2, 15.0, -9.0]][i],
    [[0, 14.0, -14.0], [0, 14.2, -14.0]][i],
    [[0, 14.2, -14.0], [0, 14.2, -14.0]][i],
    [48, 46][i], 20.2, 2.1, BRG_AMB, BRG_OUT, [-1.6, 13.6, -14.0], [1.6, 13.6, -14.0], 0.4, -0.4, f"gust_{i}"))

# Beat 8: tower_door (2 cuts)
split_beat("tower_door", 2, lambda i, a, b: add(a, b, "Set04_ClockBridge",
    [[3.6, 16.5, -20.0], [0, 27.5, -12.0]][i],
    [[2.4, 15.8, -23.5], [0, 27.8, -16.5]][i],
    [[0, 14.2, -32.5], [0, 28.0, -32.7]][i],
    [[0, 14.2, -32.5], [0, 28.0, -32.7]][i],
    [48, 42][i], 20.2, 2.2, BRG_AMB, BRG_OUT, [-1.8, 13.6, -28.0], [1.8, 13.6, -28.0], 0.1, -0.1, f"door_{i}"))

# Beat 9: gear_vault (3 cuts — BRIGHT warm amber chamber!)
split_beat("gear_vault", 3, lambda i, a, b: add(a, b, "Set05_GearVault",
    [[6.8, 6.2, 16.0], [-4.2, 4.8, 4.5], [0, 5.2, 12.0]][i],
    [[4.8, 8.2, 13.0], [-2.8, 4.0, 2.0], [0, 6.2, 9.5]][i],
    [[0, 9.5, -8.0], [0, 3.0, -8.0], [0, 8.5, -8.0]][i],
    [[0, 10.2, -8.0], [0, 3.0, -8.0], [0, 9.2, -8.0]][i],
    [54, 42, 52][i], 14.0, 2.6, VLT_AMB, VLT_OUT, [-2.4, 3.0, 0.0], [2.4, 3.0, 0.0], 0.2, -0.2, f"vault_{i}"))

# Beat 10: insert_tooth (2 cuts)
split_beat("insert_tooth", 2, lambda i, a, b: add(a, b, "Set05_GearVault",
    [[3.8, 4.6, 3.2], [0, 7.2, 14.0]][i],
    [[2.4, 4.2, 1.4], [0, 8.0, 11.2]][i],
    [[0, 3.2, -8.0], [0, 9.8, -8.0]][i],
    [[0, 3.5, -8.0], [0, 9.8, -8.0]][i],
    [44, 54][i], 14.0, 2.8, VLT_AMB, VLT_OUT, [-2.4, 3.0, -2.0], [2.4, 3.0, -2.0], 0.15, -0.15, f"tooth_{i}"))

# Beat 11: orin_stop (2 cuts)
split_beat("orin_stop", 2, lambda i, a, b: add(a, b, "Set05_GearVault",
    [[-6.8, 6.5, 9.5], [-4.5, 4.8, 5.8]][i],
    [[-5.0, 5.8, 7.0], [-3.8, 4.6, 4.2]][i],
    [[-4.0, 3.8, 1.5], [-5.5, 3.6, 1.5]][i],
    [[-4.5, 3.8, 1.5], [-5.5, 3.6, 1.5]][i],
    [50, 42][i], 14.0, 2.6, VLT_AMB, VLT_OUT, [-1.2, 3.0, 1.5], [2.2, 3.0, 1.5], 0.6, -0.5, f"orin_{i}"))

# Beat 12: belfry_climb (3 cuts)
split_beat("belfry_climb", 3, lambda i, a, b: add(a, b, "Set06_BellPlatform",
    [[9.2, 46.8, 15.5], [-5.2, 44.2, 9.5], [0, 51.0, 6.0]][i],
    [[6.8, 45.8, 12.8], [-3.8, 44.0, 7.2], [0, 50.2, 2.5]][i],
    [[0, 45.8, -3.0], [0, 47.0, -3.0], [0, 49.5, -10.5]][i],
    [[0, 46.2, -3.0], [0, 47.4, -3.0], [1.0, 49.8, -10.5]][i],
    [56, 48, 52][i], 20.5, 2.3, BLF_AMB, BLF_OUT, [-2.0, 43.6, 3.2], [2.0, 43.6, 3.2], 0.15, -0.15, f"belfry_{i}"))

# Beat 13: orin_truth (3 cuts)
split_beat("orin_truth", 3, lambda i, a, b: add(a, b, "Set06_BellPlatform",
    [[-0.6, 43.8, 7.2], [4.4, 44.8, 7.8], [-5.8, 44.0, 6.5]][i],
    [[-1.6, 43.4, 5.4], [3.2, 44.6, 6.0], [-4.4, 43.6, 4.8]][i],
    [[-3.2, 42.2, 1.4], [-2.0, 44.0, 3.2], [2.0, 44.0, 3.2]][i],
    [[-3.2, 42.2, 1.4], [-2.0, 44.0, 3.2], [2.0, 44.0, 3.2]][i],
    [40, 46, 44][i], 20.5, 2.3, BLF_AMB, BLF_OUT, [-2.0, 43.6, 3.2], [2.0, 43.6, 3.2], 0.25, -0.25, f"truth_{i}"))

# Beat 14: look_at_city (2 cuts)
split_beat("look_at_city", 2, lambda i, a, b: add(a, b, "Set06_BellPlatform",
    [[7.5, 48.0, 12.0], [-6.5, 47.0, 11.0]][i],
    [[5.8, 47.0, 9.5], [-4.8, 46.2, 8.8]][i],
    [[0, 44.2, 1.0], [0, 45.8, -3.0]][i],
    [[0, 44.0, 1.0], [0, 46.2, -3.0]][i],
    [54, 50][i], 20.5, 2.2, BLF_AMB, BLF_OUT, [-2.0, 43.6, 3.2], [2.0, 43.6, 3.2], 0.2, -0.2, f"city_{i}"))

# Beat 15: choice_moment (2 cuts)
split_beat("choice_moment", 2, lambda i, a, b: add(a, b, "Set06_BellPlatform",
    [[4.8, 44.6, 9.2], [-3.8, 44.4, 8.4]][i],
    [[3.4, 44.4, 7.2], [-2.6, 44.2, 6.4]][i],
    [[0, 44.6, 0.8], [2.0, 44.6, 3.2]][i],
    [[0, 44.8, 0.8], [2.0, 44.6, 3.2]][i],
    [48, 44][i], 20.5, 2.3, BLF_AMB, BLF_OUT, [-1.8, 43.6, 2.4], [1.8, 43.6, 2.4], 0.35, -0.35, f"choice_{i}"))

# Beat 16: pull_rope (3 cuts — heroic low angle!)
split_beat("pull_rope", 3, lambda i, a, b: add(a, b, "Set06_BellPlatform",
    [[0.0, 42.2, 9.8], [5.8, 44.0, 7.5], [-5.8, 46.8, 8.0]][i],
    [[0.0, 42.8, 7.6], [4.2, 44.2, 5.5], [-4.4, 47.4, 6.0]][i],
    [[0, 47.2, -3.0], [0, 45.2, 0.8], [0, 47.6, -3.0]][i],
    [[0, 48.0, -3.0], [0, 45.6, 0.8], [0, 48.0, -3.0]][i],
    [54, 48, 50][i], 20.8, 2.5, BLF_AMB, BLF_OUT, [-1.4, 43.6, 1.4], [1.4, 43.6, 1.4], 0.45, -0.45, f"pull_{i}"))

# Beat 17: midnight_chime (3 cuts — warm golden flood!)
split_beat("midnight_chime", 3, lambda i, a, b: add(a, b, "Set06_BellPlatform",
    [[-7.8, 46.2, 11.2], [7.8, 46.2, 11.2], [0, 48.0, 14.5]][i],
    [[-5.2, 46.8, 12.8], [5.2, 46.8, 12.8], [0, 47.0, 12.0]][i],
    [[0, 47.6, -3.0], [0, 47.6, -3.0], [0, 46.8, -3.0]][i],
    [[0, 47.2, -3.0], [0, 47.2, -3.0], [0, 46.6, -3.0]][i],
    [56, 56, 58][i], 6.4, 2.7, SUN_AMB, SUN_OUT, [-2.0, 43.6, 3.2], [2.0, 43.6, 3.2], 0.15, -0.15, f"chime_{i}"))

# Beat 18: tomorrow_plaza (3 cuts — sunrise + bunting + chalk picnic + locked birds!)
split_beat("tomorrow_plaza", 3, lambda i, a, b: add(a, b, "Set07_TomorrowPlaza",
    [[0, 5.8, 16.5], [4.8, 4.8, 6.2], [-1.0, 13.8, -0.5]][i],
    [[0, 5.4, 12.0], [3.4, 4.6, 4.2], [1.2, 13.4, -2.5]][i],
    [[0, 6.2, -13.5], [0, 6.2, -13.5], [0, 12.6, -9.5]][i],
    [[0, 6.2, -13.5], [0, 6.2, -13.5], [0.5, 12.8, -9.8]][i],
    [54, 44, 52][i], 7.4, 2.7, SUN_AMB, SUN_OUT, [-2.4, 3.0, -2.0], [2.4, 3.0, -2.0], 0.15, -0.15, f"sunrise_{i}"))

# Beat 19: payoff_end (2 cuts)
s, e = L("payoff_end"); m = (s + D) * 0.52
add(s, m, "Set07_TomorrowPlaza", [5.2, 3.4, 2.4], [3.6, 3.0, 0.2], [2.4, 1.0, -3.8], [2.4, 1.1, -3.8], 44, 7.6, 2.7, SUN_AMB, SUN_OUT, [-2.4, 3.0, -2.0], [2.4, 3.0, -2.0], 0.2, -0.2, "payoff_basket")
add(m, D, "Set07_TomorrowPlaza", [-2.2, 4.4, 6.4], [-1.6, 4.2, 4.6], [-2.4, 3.8, -2.0], [-2.4, 3.9, -2.0], 42, 7.6, 2.7, SUN_AMB, SUN_OUT, [-2.4, 3.0, -2.0], [2.4, 3.0, -2.0], 0.1, -0.1, "payoff_kite")

lua_shots = []
for sh in shots:
    p0, p1, l0, l1 = sh["p0"], sh["p1"], sh["l0"], sh["l1"]
    am, oa, kp, fp = sh["amb"], sh["out"], sh["kpos"], sh["fpos"]
    lua_shots.append(
        f'\t{{ t0={sh["t0"]}, t1={sh["t1"]}, set="{sh["set"]}", '
        f'p0=Vector3.new({p0[0]},{p0[1]},{p0[2]}), p1=Vector3.new({p1[0]},{p1[1]},{p1[2]}), '
        f'l0=Vector3.new({l0[0]},{l0[1]},{l0[2]}), l1=Vector3.new({l1[0]},{l1[1]},{l1[2]}), '
        f'kp=Vector3.new({kp[0]},{kp[1]},{kp[2]}), fp=Vector3.new({fp[0]},{fp[1]},{fp[2]}), '
        f'kry={sh["kry"]}, fry={sh["fry"]}, fov={sh["fov"]}, clock={sh["clock"]}, bright={sh["bright"]}, '
        f'amb=Color3.fromRGB({am[0]},{am[1]},{am[2]}), out=Color3.fromRGB({oa[0]},{oa[1]},{oa[2]}) }},'
    )

luau = f"""--!strict
-- Episode08-Director-V2.client.luau ({len(shots)} purposeful cuts, 7 rich sets, locked Kite + Friend + 2 articulated birds!)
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
ensureAttr("EndOffset", {D:.3f})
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

local SHOTS = {{
{chr(10).join(lua_shots)}
}}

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

(P / "Episode08-Director-V2.client.luau").write_text(luau, encoding="utf-8")
print(f"DONE Episode08-Director-V2.client.luau: {len(shots)} shots covering 0..{D:.2f}s")
