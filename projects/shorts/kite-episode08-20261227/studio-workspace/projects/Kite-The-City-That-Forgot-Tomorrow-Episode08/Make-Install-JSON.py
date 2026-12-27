import json, pathlib

P = pathlib.Path(__file__).parent
worlds = (P / "Build-Episode08-Worlds.luau").read_text(encoding="utf-8")
director = (P / "Episode08-Director.client.luau").read_text(encoding="utf-8")

install_lua = f"""
local sps = game:GetService("StarterPlayer"):WaitForChild("StarterPlayerScripts")
local old = sps:FindFirstChild("UmbrellaDirector")
if old then old:Destroy() end
local s = Instance.new("LocalScript")
s.Name = "UmbrellaDirector"
s.Source = [===[{director}]===]
s:SetAttribute("DirectorReady", false)
s:SetAttribute("Start", false)
s:SetAttribute("StartOffset", 0)
s:SetAttribute("EndOffset", 111.067)
s:SetAttribute("PreviewTime", 0)
s:SetAttribute("StoryTime", 0)
s:SetAttribute("Recording", false)
s:SetAttribute("Finished", false)
s.Parent = sps
print("Installed Episode08 UmbrellaDirector!")
return "OK"
"""

cmds = [
    {"name": "execute_luau", "arguments": {"code": worlds, "datamodel_type": "Edit"}, "timeout": 90},
    {"name": "execute_luau", "arguments": {"code": install_lua, "datamodel_type": "Edit"}, "timeout": 90},
    {"name": "save_place", "arguments": {}, "timeout": 90},
]
(P / "install-e08.json").write_text(json.dumps(cmds, indent=2), encoding="utf-8")
print("Wrote install-e08.json")
