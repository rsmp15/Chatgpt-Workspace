import json, pathlib

P = pathlib.Path(__file__).parent
src = (P / "Episode08-V3-Director.client.luau").read_text(encoding="utf-8")
code = f"""local sp = game:GetService("StarterPlayer"):WaitForChild("StarterPlayerScripts")
local old = sp:FindFirstChild("UmbrellaDirector")
if old then old:Destroy() end
local s = Instance.new("LocalScript")
s.Name = "UmbrellaDirector"
s.Source = [=====[{src}]=====]
s.Parent = sp
return "INSTALLED_V3_FIX:" .. tostring(#s.Source)
"""
calls = [
    {"name": "execute_luau", "arguments": {"datamodel_type": "Edit", "code": code}},
    {"name": "save_place", "arguments": {}},
]
(P / "install-dir-v3-fix.json").write_text(json.dumps(calls, ensure_ascii=False), encoding="utf-8")
print("Wrote install-dir-v3-fix.json")
