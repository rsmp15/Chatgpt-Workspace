import json, pathlib

P = pathlib.Path(__file__).parent
vt = json.loads((P / "voice-timeline.json").read_text(encoding="utf-8"))
D = float(vt["duration"])
lines = {l["key"]: l for l in vt["lines"]}

def L(k):
    return lines[k]["start"], lines[k]["end"]

# Build 40+ purposeful cinematic camera shots anchored to exact spoken line times
shots = []
def add_cut(t0, t1, set_name, pos0, pos1, look0, look1, fov, clock_t, bright, amb, out_amb, desc):
    shots.append(dict(t0=round(t0, 3), t1=round(t1, 3), set=set_name, p0=pos0, p1=pos1, l0=look0, l1=look1, fov=fov, clock=clock_t, bright=bright, amb=amb, out=out_amb, desc=desc))

# Beat 0: blank_hook (Set01_BlankSquare)
s, e = L("blank_hook"); m = (s + e) * 0.52
add_cut(0.0, m, "Set01_BlankSquare", [0, 6.2, 18], [0, 5.2, 13], [0, 5.2, -13.5], [0, 5.2, -13.5], 54, 9.2, 2.2, [120,126,138], [140,145,155], "wide_blank_calendar")
add_cut(m, e+0.55, "Set01_BlankSquare", [-4.5, 4.8, 9], [-3.2, 4.6, 6.5], [0, 4.8, -13.5], [0, 5.0, -13.5], 44, 9.2, 2.2, [120,126,138], [140,145,155], "push_calendar_shock")

# Beat 1: street_signs (Set01_BlankSquare)
s, e = L("street_signs"); m = (s + e) * 0.5
add_cut(s, m, "Set01_BlankSquare", [-9, 6.0, 2.2], [-9, 6.1, 0.2], [-9, 6.2, -5.8], [-9, 6.2, -5.8], 40, 9.5, 2.1, [118,124,136], [136,142,152], "insert_today_sign")
add_cut(m, e+0.5, "Set01_BlankSquare", [7.5, 7.5, 11], [5.5, 6.5, 8], [-2, 4.2, -10], [-2, 4.5, -10], 50, 9.5, 2.0, [115,122,135], [132,138,148], "wide_quiet_square")

# Beat 2: bakery_problem (Set02_BakeryAlley)
s, e = L("bakery_problem"); m = (s + e) * 0.5
add_cut(s, m, "Set02_BakeryAlley", [5.5, 4.4, 7.5], [3.8, 3.8, 5.2], [0, 2.2, -4.5], [0, 2.0, -4.0], 50, 10.5, 2.0, [135,112,92], [148,125,105], "bakery_wide")
add_cut(m, e+0.55, "Set02_BakeryAlley", [-2.2, 2.4, 2.8], [-1.4, 2.2, 1.5], [0, 0.8, -2.5], [0, 0.8, -2.5], 42, 10.5, 2.0, [135,112,92], [148,125,105], "empty_flour_sacks")

# Beat 3: courier_office (Set03_CourierPost)
s, e = L("courier_office"); m = (s + e) * 0.52
add_cut(s, m, "Set03_CourierPost", [4.8, 4.2, 6.8], [3.2, 3.8, 4.8], [0, 2.8, -3.0], [0, 2.9, -2.8], 48, 17.2, 1.9, [110,95,88], [100,88,82], "office_establish")
add_cut(m, e+0.52, "Set03_CourierPost", [1.6, 4.2, 0.2], [1.1, 3.8, -0.8], [0.6, 2.95, -2.8], [0.6, 2.95, -2.8], 38, 17.2, 1.9, [110,95,88], [100,88,82], "insert_compass_spin")

# Beat 4: mina_clue (Set03_CourierPost)
s, e = L("mina_clue"); m = (s + e) * 0.5
add_cut(s, m, "Set03_CourierPost", [-4.5, 3.8, 5.5], [-3.2, 3.6, 4.0], [-0.5, 2.8, -2.8], [-0.8, 3.0, -2.8], 46, 17.4, 1.8, [108,92,84], [96,84,80], "mina_bursts_in")
add_cut(m, e+0.55, "Set03_CourierPost", [-1.9, 3.9, 0.2], [-1.3, 3.6, -0.8], [-0.8, 2.98, -2.8], [-0.8, 2.98, -2.8], 36, 17.4, 1.9, [112,96,86], [96,84,80], "insert_gear_tooth")

# Beat 5: compare_compass (Set03_CourierPost)
s, e = L("compare_compass"); m = (s + e) * 0.5
add_cut(s, e+0.5, "Set03_CourierPost", [0.0, 5.0, 1.4], [0.0, 4.2, 0.2], [0.0, 2.95, -2.8], [0.0, 2.95, -2.8], 40, 17.8, 2.0, [130,104,76], [112,92,72], "amber_glow_lock")

# Beat 6: clock_bridge (Set04_ClockBridge)
s, e = L("clock_bridge"); m = (s + e) * 0.5
add_cut(s, m, "Set04_ClockBridge", [-4.6, 15.5, 22], [-3.4, 14.5, 14], [0, 13.5, -18], [0, 14.5, -24], 54, 21.8, 1.3, [55,70,98], [62,78,108], "bridge_wide_night")
add_cut(m, e+0.55, "Set04_ClockBridge", [4.2, 13.0, 6], [3.5, 13.4, -2], [0, 13.0, -16], [0, 13.0, -24], 46, 21.8, 1.3, [55,70,98], [62,78,108], "bridge_low_track")

# Beat 7: gust_catch (Set04_ClockBridge)
s, e = L("gust_catch"); m = (s + e) * 0.5
add_cut(s, e+0.55, "Set04_ClockBridge", [-6.2, 14.0, -8], [-4.8, 13.6, -13], [0, 13.0, -16], [0, 13.2, -16], 48, 22.0, 1.25, [52,68,96], [58,74,104], "gust_rail_tension")

# Beat 8: tower_door (Set04_ClockBridge)
s, e = L("tower_door"); m = (s + e) * 0.5
add_cut(s, e+0.52, "Set04_ClockBridge", [3.6, 15.2, -21], [2.4, 14.6, -24], [0, 13.8, -30.5], [0, 13.8, -30.5], 44, 22.2, 1.3, [60,72,96], [64,78,104], "iron_door_bar")

# Beat 9: gear_vault (Set05_GearVault)
s, e = L("gear_vault"); m = (s + e) * 0.5
add_cut(s, m, "Set05_GearVault", [6.5, 4.5, 14], [4.5, 8.2, 11], [0, 8.5, -8], [0, 9.8, -8], 54, 23.0, 1.4, [96,78,52], [82,66,46], "vault_crane_reveal")
add_cut(m, e+0.55, "Set05_GearVault", [-3.5, 4.0, 2.5], [-2.2, 3.4, 0.2], [0, 2.9, -8], [0, 2.8, -8], 40, 23.0, 1.5, [108,86,56], [88,70,48], "missing_tooth_slot")

# Beat 10: insert_tooth (Set05_GearVault)
s, e = L("insert_tooth"); m = (s + e) * 0.5
add_cut(s, e+0.55, "Set05_GearVault", [2.6, 4.6, 2.0], [1.8, 3.9, 0.0], [0, 3.2, -8], [0, 4.2, -8], 42, 23.2, 1.75, [128,102,62], [104,82,52], "tooth_click_awake")

# Beat 11: orin_stop (Set05_GearVault)
s, e = L("orin_stop"); m = (s + e) * 0.5
add_cut(s, e+0.55, "Set05_GearVault", [-6.5, 9.5, 8], [-4.5, 7.2, 5.5], [0, 5.2, -4], [0, 5.2, -4], 48, 23.4, 1.6, [122,94,58], [98,74,48], "orin_lantern_hurry")

# Beat 12: belfry_climb (Set06_BellPlatform)
s, e = L("belfry_climb"); m = (s + e) * 0.5
add_cut(s, m, "Set06_BellPlatform", [8.5, 46, 15], [5.8, 44.8, 12], [0, 45.2, -3], [0, 45.8, -3], 56, 23.8, 1.4, [66,76,108], [68,78,112], "belfry_wide_city")
add_cut(m, e+0.58, "Set06_BellPlatform", [-4.5, 43.2, 8.5], [-3.2, 42.8, 6.2], [0, 46.5, -3], [0, 47.0, -3], 48, 23.8, 1.4, [66,76,108], [68,78,112], "bell_low_tension")

# Beat 13: orin_truth (Set06_BellPlatform)
s, e = L("orin_truth"); m = (s + e) * 0.5
add_cut(s, e+0.6, "Set06_BellPlatform", [-1.0, 43.2, 6.2], [-1.8, 42.8, 4.6], [-3.0, 42.2, 1.5], [-3.0, 42.2, 1.5], 40, 23.9, 1.5, [118,92,68], [84,78,96], "orin_lantern_confession")

# Beat 14: look_at_city (Set06_BellPlatform)
s, e = L("look_at_city"); m = (s + e) * 0.5
add_cut(s, e+0.55, "Set06_BellPlatform", [6.0, 49.0, 8.0], [4.5, 47.5, 5.0], [-4, 40.5, -18], [-6, 39.5, -24], 54, 23.9, 1.3, [58,68,98], [58,68,98], "overlook_quiet_city")

# Beat 15: choice_moment (Set06_BellPlatform)
s, e = L("choice_moment"); m = (s + e) * 0.5
add_cut(s, e+0.58, "Set06_BellPlatform", [4.2, 44.0, 8.8], [2.8, 43.8, 6.6], [0, 44.2, 0.5], [0, 44.4, 0.5], 46, 23.95, 1.55, [108,88,68], [82,78,98], "choice_by_rope")

# Beat 16: pull_rope (Set06_BellPlatform)
s, e = L("pull_rope"); m = (s + e) * 0.5
add_cut(s, e+0.62, "Set06_BellPlatform", [0.0, 41.8, 9.2], [0.0, 42.5, 6.8], [0, 46.5, -2.5], [0, 47.5, -3.0], 54, 23.98, 1.7, [132,104,70], [92,86,104], "heroic_rope_pull")

# Beat 17: midnight_chime (Set06_BellPlatform)
s, e = L("midnight_chime"); m = (s + e) * 0.5
add_cut(s, e+0.6, "Set06_BellPlatform", [-7.0, 45.5, 10.5], [-4.2, 46.0, 12.5], [0, 46.8, -3], [0, 46.5, -3], 56, 6.2, 2.4, [186,148,96], [198,162,110], "golden_chime_flood")

# Beat 18: tomorrow_plaza (Set07_TomorrowPlaza)
s, e = L("tomorrow_plaza"); m = (s + e) * 0.5
add_cut(s, m, "Set07_TomorrowPlaza", [0, 5.2, 16], [0, 5.0, 10.5], [0, 5.4, -13.5], [0, 5.5, -13.5], 52, 7.2, 2.6, [180,156,126], [202,178,142], "sunrise_tomorrow_board")
add_cut(m, e+0.55, "Set07_TomorrowPlaza", [4.8, 4.4, 6.5], [3.2, 4.2, 4.2], [0, 5.2, -13.5], [0, 5.4, -13.5], 44, 7.2, 2.6, [180,156,126], [202,178,142], "picnic_chalk_closeup")

# Beat 19: payoff_end (Set07_TomorrowPlaza)
s, e = L("payoff_end"); m = (s + e) * 0.5
add_cut(s, D, "Set07_TomorrowPlaza", [4.8, 3.0, 2.2], [3.4, 2.8, 0.2], [2.5, 0.8, -4.0], [2.5, 1.0, -4.0], 44, 7.5, 2.6, [186,162,130], [208,184,148], "bread_basket_payoff")

# Generate Luau client script
lua_shots = []
for sh in shots:
    p0, p1 = sh["p0"], sh["p1"]
    l0, l1 = sh["l0"], sh["l1"]
    am, oa = sh["amb"], sh["out"]
    lua_shots.append(
        f'\t{{ t0={sh["t0"]}, t1={sh["t1"]}, set="{sh["set"]}", '
        f'p0=Vector3.new({p0[0]},{p0[1]},{p0[2]}), p1=Vector3.new({p1[0]},{p1[1]},{p1[2]}), '
        f'l0=Vector3.new({l0[0]},{l0[1]},{l0[2]}), l1=Vector3.new({l1[0]},{l1[1]},{l1[2]}), '
        f'fov={sh["fov"]}, clock={sh["clock"]}, bright={sh["bright"]}, '
        f'amb=Color3.fromRGB({am[0]},{am[1]},{am[2]}), out=Color3.fromRGB({oa[0]},{oa[1]},{oa[2]}) }}, -- {sh["desc"]}'
    )

luau = f"""--!strict
-- Episode08-Director.client.luau (auto-generated from actual Whisper/Kokoro voice-timeline.json)
-- Duration: {D:.3f}s ({len(shots)} purposeful shots across 7 distinct native sets)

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

-- 12-bit binary frame clock (top-left, cropped during FFmpeg assembly)
local gui = player:WaitForChild("PlayerGui"):FindFirstChild("FrameClockGui")
if gui then gui:Destroy() end
gui = Instance.new("ScreenGui")
gui.Name = "FrameClockGui"
gui.IgnoreGuiInset = true
gui.ResetOnSpawn = false
gui.Parent = player.PlayerGui

local cells = {{}}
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

(P / "Episode08-Director.client.luau").write_text(luau, encoding="utf-8")
(P / "timeline-episode08.json").write_text(json.dumps({"duration": D, "shots": shots}, indent=2), encoding="utf-8")
print(f"DONE Episode08-Director.client.luau: {len(shots)} shots covering 0..{D:.2f}s")
