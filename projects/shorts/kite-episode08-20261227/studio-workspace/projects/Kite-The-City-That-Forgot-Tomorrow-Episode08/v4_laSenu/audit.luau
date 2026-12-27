local Lighting = game:GetService("Lighting")
local Workspace = game:GetService("Workspace")
local StarterPlayer = game:GetService("StarterPlayer")
local HttpService = game:GetService("HttpService")

local info = {
  lighting = {
    clockTime = Lighting.ClockTime,
    brightness = Lighting.Brightness,
    shadowSoftness = Lighting.ShadowSoftness,
    ambient = {Lighting.Ambient.R, Lighting.Ambient.G, Lighting.Ambient.B},
    outdoorAmbient = {Lighting.OutdoorAmbient.R, Lighting.OutdoorAmbient.G, Lighting.OutdoorAmbient.B},
  },
  postEffects = {},
  atmospheres = 0,
  worldItems = {},
  cast = {},
  camType = tostring(Workspace.CurrentCamera.CameraType),
  viewport = {Workspace.CurrentCamera.ViewportSize.X, Workspace.CurrentCamera.ViewportSize.Y},
}

for _, root in ipairs({Lighting, Workspace.CurrentCamera}) do
  for _, e in ipairs(root:GetDescendants()) do
    if e:IsA("PostEffect") then
      table.insert(info.postEffects, {name = e.Name, class = e.ClassName, enabled = e.Enabled, parent = e.Parent.Name})
    elseif e:IsA("Atmosphere") then
      info.atmospheres += 1
    end
  end
end

local world = Workspace:FindFirstChild("V3RealWorld")
if world then
  for _, ch in ipairs(world:GetChildren()) do
    local p = ch:IsA("Model") and ch:GetPivot().Position or (ch:IsA("BasePart") and ch.Position or Vector3.zero)
    local sz = Vector3.zero
    if ch:IsA("Model") then
      local _, s = ch:GetBoundingBox()
      sz = s
    elseif ch:IsA("BasePart") then
      sz = ch.Size
    end
    table.insert(info.worldItems, {
      name = ch.Name,
      class = ch.ClassName,
      pos = {math.floor(p.X*10)/10, math.floor(p.Y*10)/10, math.floor(p.Z*10)/10},
      size = {math.floor(sz.X*10)/10, math.floor(sz.Y*10)/10, math.floor(sz.Z*10)/10},
    })
  end
end

local gu = Workspace:FindFirstChild("GravityUmbrella")
if gu then
  for _, ch in ipairs(gu:GetChildren()) do
    if ch:IsA("Model") then
      local cf, s = ch:GetBoundingBox()
      table.insert(info.cast, {
        name = ch.Name,
        pos = {math.floor(ch:GetPivot().Position.X*10)/10, math.floor(ch:GetPivot().Position.Y*10)/10, math.floor(ch:GetPivot().Position.Z*10)/10},
        size = {math.floor(s.X*10)/10, math.floor(s.Y*10)/10, math.floor(s.Z*10)/10},
        hasHumanoid = ch:FindFirstChildOfClass("Humanoid") ~= nil,
        rigType = ch:FindFirstChildOfClass("Humanoid") and tostring(ch:FindFirstChildOfClass("Humanoid").RigType) or "none",
      })
    end
  end
end

return HttpService:JSONEncode(info)
