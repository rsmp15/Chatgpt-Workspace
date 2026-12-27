import json, pathlib

P = pathlib.Path(__file__).parent
D = 111.067
SEGMENTS = [
    ("a", 0.0, 20.0),
    ("b", 19.8, 40.0),
    ("c", 39.8, 60.0),
    ("d", 59.8, 80.0),
    ("e", 79.8, 100.0),
    ("f", 99.8, D),
]

for label, t0, t1 in SEGMENTS:
    wait_s = int((t1 - t0) + 12)
    cmds = [
        {"name": "start_stop_play", "arguments": {"is_start": False}},
        {"name": "start_stop_play", "arguments": {"is_start": True}},
        {
            "name": "execute_luau",
            "arguments": {
                "datamodel_type": "Client",
                "code": (
                    'local s=game:GetService("StudioDeviceSimulatorService");'
                    's:SetDeviceAsync("iphone_13");'
                    'game:GetService("Players").LocalPlayer.PlayerGui.ScreenOrientation=Enum.ScreenOrientation.Portrait;'
                    's:SetResolutionAsync(1024,576);'
                    's:SetOrientationAsync(Enum.ScreenOrientation.Portrait);'
                    's:SetScalingModeAsync(Enum.DeviceSimulatorScalingMode.ActualResolution);'
                    'pcall(function()game:GetService("GuiService").TouchControlsEnabled=false end);'
                    'local ps=game:GetService("Players").LocalPlayer:WaitForChild("PlayerScripts");'
                    'local sc=ps:WaitForChild("UmbrellaDirector",10);'
                    'sc:SetAttribute("Recording",true);'
                    'task.wait(0.4);'
                    'return {ready=sc:GetAttribute("DirectorReady"),viewport=tostring(workspace.CurrentCamera.ViewportSize)}'
                ),
            },
        },
        {
            "name": "execute_luau",
            "arguments": {
                "datamodel_type": "Client",
                "code": (
                    'local ps=game:GetService("Players").LocalPlayer:WaitForChild("PlayerScripts");'
                    'local sc=ps:WaitForChild("UmbrellaDirector",10);'
                    'local old=game.Players.LocalPlayer.PlayerGui:FindFirstChild("LocalCaptureTimecode");'
                    'if old then old:Destroy() end;'
                    'local g=Instance.new("ScreenGui");g.Name="LocalCaptureTimecode";'
                    'g.DisplayOrder=218;g.IgnoreGuiInset=true;g.ScreenInsets=Enum.ScreenInsets.None;g.ResetOnSpawn=false;'
                    'g.Parent=game.Players.LocalPlayer.PlayerGui;'
                    'local bits={};for i=0,13 do local r=Instance.new("Frame");'
                    'r.Size=UDim2.fromOffset(8,6);r.Position=UDim2.fromOffset(3+i*8,2);r.BorderSizePixel=0;'
                    'r.Parent=g;bits[i+1]=r end;'
                    'game:GetService("RunService"):BindToRenderStep("CaptureCode",Enum.RenderPriority.Last.Value,function()'
                    'local t=sc:GetAttribute("StoryTime")or 0;'
                    'local frame=sc:GetAttribute("Start")and math.clamp(math.floor(t*30+.5),0,3332)or 4095;'
                    'for i,r in ipairs(bits)do local on=(i==1)or(i~=14 and bit32.extract(frame,math.max(0,i-2))==1);'
                    'r.BackgroundColor3=on and Color3.fromRGB(255,0,255)or Color3.fromRGB(0,255,255)end end);'
                    'return "frame code armed"'
                ),
            },
        },
        {
            "name": "execute_luau",
            "arguments": {
                "datamodel_type": "Client",
                "code": (
                    'local ps=game:GetService("Players").LocalPlayer:WaitForChild("PlayerScripts");'
                    'local s=ps:WaitForChild("UmbrellaDirector",10);'
                    f's:SetAttribute("StartOffset",{t0});'
                    f's:SetAttribute("EndOffset",{t1});'
                    f's:SetAttribute("PreviewTime",{t0});'
                    'task.wait(0.5);'
                    'assert(s:GetAttribute("DirectorReady"),"Director not ready");'
                    'return {ready=true}'
                ),
            },
        },
        {"name": "video_capture", "arguments": {"datamodel_type": "Client", "is_start": True}},
        {
            "name": "execute_luau",
            "arguments": {
                "datamodel_type": "Client",
                "code": (
                    'local ps=game:GetService("Players").LocalPlayer:WaitForChild("PlayerScripts");'
                    'local s=ps:WaitForChild("UmbrellaDirector",10);'
                    's:SetAttribute("Start",true);'
                    f'local deadline=os.clock()+{wait_s};'
                    'while not s:GetAttribute("Finished") and os.clock()<deadline do task.wait(0.1) end;'
                    'task.wait(0.2);'
                    'return {finished=s:GetAttribute("Finished"),t=s:GetAttribute("StoryTime")}'
                ),
                "timeout": wait_s + 8,
            },
            "timeout": wait_s + 15,
        },
        {"name": "video_capture", "arguments": {"datamodel_type": "Client", "is_start": False}, "timeout": 95},
        {"name": "get_console_output", "arguments": {"datamodel_type": "Client"}},
    ]
    (P / f"capture-{label}.json").write_text(json.dumps(cmds, indent=2), encoding="utf-8")
print(f"Wrote {len(SEGMENTS)} capture JSONs (a-f)")
