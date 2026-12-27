local ss = game:GetService("ServerStorage")
local hs = game:GetService("HttpService")
local out = {}
local f = ss:FindFirstChild("E08Assets")
if f then
  for _, c in ipairs(f:GetChildren()) do
    local pcount = 0
    for _, d in ipairs(c:GetDescendants()) do if d:IsA("BasePart") then pcount += 1 end end
    local sz = Vector3.zero
    if c:IsA("Model") and pcount > 0 then local _, s = c:GetBoundingBox(); sz = s end
    local sub = {}
    if c.Name:lower():find("tree") or c.Name:lower():find("oak") then
      for _, sc in ipairs(c:GetChildren()) do
        table.insert(sub, sc.Name .. "(" .. sc.ClassName .. ")")
      end
    end
    table.insert(out, {
      name=c.Name, class=c.ClassName, parts=pcount, children=#c:GetChildren(),
      size={math.floor(sz.X*10)/10, math.floor(sz.Y*10)/10, math.floor(sz.Z*10)/10},
      sub=sub
    })
  end
end
return hs:JSONEncode(out)
