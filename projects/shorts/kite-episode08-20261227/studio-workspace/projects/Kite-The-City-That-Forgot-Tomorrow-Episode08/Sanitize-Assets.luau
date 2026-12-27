--!strict
local ws = game:GetService("Workspace")
local ss = game:GetService("ServerStorage")
local old = ss:FindFirstChild("E08Assets")
if old then old:Destroy() end
local lib = Instance.new("Folder")
lib.Name = "E08Assets"
lib.Parent = ss

local names = {
	"Medieval clock tower",
	"Bakery",
	"Corner Building",
	"Low-Poly Oak Trees Asset Pack",
	"Medieval Lantern Post",
	"Sparrow",
}
local info = {}
for _, n in ipairs(names) do
	local m = ws:FindFirstChild(n)
	if m then
		local removed = 0
		for _, d in ipairs(m:GetDescendants()) do
			if d:IsA("Script") or d:IsA("LocalScript") or d:IsA("ModuleScript") or d:IsA("Sound") then
				d:Destroy()
				removed += 1
			elseif d:IsA("BasePart") then
				d.Anchored = true
			end
		end
		local ok, _, sz = pcall(function() return m:GetBoundingBox() end)
		table.insert(info, n .. ": size=" .. (ok and tostring(sz) or "?") .. " stripped=" .. removed)
		m.Parent = lib
	else
		table.insert(info, n .. ": NOT FOUND")
	end
end
return table.concat(info, "\n")
