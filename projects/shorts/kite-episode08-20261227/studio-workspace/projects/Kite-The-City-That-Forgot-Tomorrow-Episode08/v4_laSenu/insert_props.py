import json, os, pathlib, subprocess, sys

V4 = pathlib.Path(__file__).parent
PROJ = V4.parent

TO_INSERT = [
    ("5295911429", "Sack", "FlourSack"),
    ("11686154113", "Basket of Bread", "BreadBasket"),
    ("169615604", "Gear 1", "BrassGear"),
    ("466438261", "Arched Stone Bridge", "StoneBridge"),
    ("344077907", "EMD Bronze Bell", "BronzeBell"),
    ("18224914749", "Wooden Desk", "CourierDesk"),
    ("51569014", "Legendary compass", "BrassCompass"),
]

cmds = []
for aid, aname, clean_name in TO_INSERT:
    cmds.append({
        "name": "insert_asset",
        "arguments": {"assetId": aid, "assetType": "Model", "assetName": aname},
    })
    code = f"""
local ws = game:GetService("Workspace")
local ss = game:GetService("ServerStorage")
local f = ss:WaitForChild("E08Assets")
local found = ws:FindFirstChild("{aname}")
if not found then
  local children = ws:GetChildren()
  for i = #children, 1, -1 do
    local c = children[i]
    if c.Name ~= "Terrain" and c.Name ~= "Camera" and c.Name ~= "Baseplate"
      and c.Name ~= "V4Place1" and c.Name ~= "GravityUmbrella" and c.Name ~= "SpawnLocation" then
      found = c
      break
    end
  end
end
if not found then return "MISSING:{clean_name}" end
for _, d in ipairs(found:GetDescendants()) do
  if d:IsA("LuaSourceContainer") or d:IsA("ClickDetector") or d:IsA("ProximityPrompt")
    or d:IsA("Sound") or d:IsA("RemoteEvent") or d:IsA("RemoteFunction")
    or d:IsA("BindableEvent") or d:IsA("BindableFunction") or d:IsA("Tool") then
    d:Destroy()
  elseif d:IsA("BasePart") then
    d.Anchored = true
  end
end
if found:IsA("BasePart") then
  local m = Instance.new("Model")
  found.Parent = m
  found = m
end
local old = f:FindFirstChild("{clean_name}")
if old then old:Destroy() end
found.Name = "{clean_name}"
found.Parent = f
local parts = 0
for _, d in ipairs(found:GetDescendants()) do if d:IsA("BasePart") then parts += 1 end end
if parts == 0 then return "EMPTY:{clean_name}" end
local _, s = found:GetBoundingBox()
return string.format("OK:{clean_name} parts=%d size=%.1fx%.1fx%.1f", parts, s.X, s.Y, s.Z)
"""
    cmds.append({"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": code}})

cmds.append({"name": "save_place", "arguments": {}})
cmd_file = V4 / "insert_props.json"
cmd_file.write_text(json.dumps(cmds), encoding="utf-8")

env = dict(os.environ)
env["STUDIO_TARGET"] = "Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl"
res = subprocess.run([sys.executable, str(PROJ / "StudioMCP-Curated.py"), str(cmd_file)], cwd=str(PROJ), env=env, capture_output=True, text=True)
(V4 / "insert_props.log").write_text(res.stdout + "\n" + res.stderr, encoding="utf-8")
for line in res.stdout.splitlines():
    if '"OK:' in line or '"MISSING:' in line or '"EMPTY:' in line or '"Saved:' in line:
        print(line)
print("EXIT:", res.returncode)
