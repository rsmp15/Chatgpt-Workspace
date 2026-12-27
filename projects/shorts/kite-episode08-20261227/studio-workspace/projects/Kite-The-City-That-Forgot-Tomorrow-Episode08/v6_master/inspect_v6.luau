local ws = game:GetService("Workspace")
local ss = game:GetService("ServerStorage")
local hs = game:GetService("HttpService")

local gu = ws:FindFirstChild("GravityUmbrella")
local out = { cast = {}, assets = {}, hasTerrain = ws.Terrain ~= nil }

if gu then
	for _, m in ipairs(gu:GetChildren()) do
		if m:IsA("Model") then
			local children = {}
			for _, d in ipairs(m:GetChildren()) do
				table.insert(children, d.Name .. ":" .. d.ClassName)
			end
			local head = m:FindFirstChild("Head")
			local hKids = {}
			if head then
				for _, hd in ipairs(head:GetChildren()) do
					table.insert(hKids, hd.Name .. ":" .. hd.ClassName)
				end
			end
			local torso = m:FindFirstChild("Torso") or m:FindFirstChild("UpperTorso")
			local tKids = {}
			if torso then
				for _, td in ipairs(torso:GetChildren()) do
					table.insert(tKids, td.Name .. ":" .. td.ClassName)
				end
			end
			local tTex = (torso and torso:IsA("MeshPart")) and torso.TextureID or ""
			table.insert(out.cast, { name = m.Name, kids = children, headKids = hKids, torsoKids = tKids, torsoTex = tTex })
		end
	end
end

local ea = ss:FindFirstChild("E08Assets")
if ea then
	for _, c in ipairs(ea:GetChildren()) do
		local p = 0
		for _, d in ipairs(c:GetDescendants()) do if d:IsA("BasePart") then p += 1 end end
		local sz = Vector3.zero
		if c:IsA("Model") and p > 0 then local _, s = c:GetBoundingBox(); sz = s end
		table.insert(out.assets, { name = c.Name, parts = p, sz = { math.floor(sz.X*10)/10, math.floor(sz.Y*10)/10, math.floor(sz.Z*10)/10 } })
	end
end

-- Check stone bridge bounding box & position in V4FullWorld
local v4 = ws:FindFirstChild("V4FullWorld")
if v4 then
	local b = v4:FindFirstChild("Buildings") and v4.Buildings:FindFirstChild("RealStoneBridge")
	if b and b:IsA("Model") then
		local cf, sz = b:GetBoundingBox()
		out.bridgeBB = { pos = { math.floor(cf.Position.X*10)/10, math.floor(cf.Position.Y*10)/10, math.floor(cf.Position.Z*10)/10 }, sz = { math.floor(sz.X*10)/10, math.floor(sz.Y*10)/10, math.floor(sz.Z*10)/10 } }
	end
end

return hs:JSONEncode(out)
