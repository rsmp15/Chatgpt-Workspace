-- Next-part director guard. Require this ModuleScript from the shot director.
-- Construct each rig from its unposed rest state. Never cache a rendered pose.
local G = {}
local rad = math.rad
local function horizontal(v)
    return Vector3.new(v.X, 0, v.Z)
end
local function torso(rig)
    return assert(rig:FindFirstChild("UpperTorso") or rig:FindFirstChild("Torso"), "Missing torso: "..rig.Name)
end
local function motor(rig,names)
    for _,x in ipairs(rig:GetDescendants()) do
        if x:IsA("Motor6D") and table.find(names,x.Name) then return x end
    end
    error("Missing joint "..table.concat(names,"/").." on "..rig.Name)
end
function G.captureNeutral(rig)
    local t=torso(rig)
    local neutral={}
    for _,j in ipairs(rig:GetDescendants()) do
        if j:IsA("Motor6D") then neutral[j]=j.C0 end
    end
    return {rig=rig,torso=t,rest=neutral,
        right=motor(rig,{"Right Shoulder","RightShoulder"}),
        left=motor(rig,{"Left Shoulder","LeftShoulder"}),
        front=rig:GetPivot():VectorToObjectSpace(t.CFrame.LookVector)}
end
function G.reset(state)
    for j,c in pairs(state.rest) do j.C0=c;j.Transform=CFrame.identity end
end
-- Positive pitch rotates a lowered arm toward the torso's front (-Z).
-- Keep both arms in the forward half of the shoulder plane; never swing over
-- the back. Use elbows for waves on R15 rather than flipping the shoulder.
function G.shoulder(state,side,pitch,outward)
    local j=side=="right" and state.right or state.left
    local rest=assert(state.rest[j])
    local sign=side=="right" and 1 or -1
    pitch=math.clamp(pitch,0,85)
    outward=math.clamp(outward,4,55)
    j.C0=CFrame.new(rest.Position)*CFrame.Angles(rad(pitch),0,0)*
        CFrame.Angles(0,0,rad(sign*outward))*rest.Rotation
end
function G.poseArms(state,action,t,phase)
    local p=math.sin(t*11+phase)
    if action=="run" or action=="walk" then
        local amp=action=="run" and 24 or 14
        G.shoulder(state,"right",28+amp*p,9)
        G.shoulder(state,"left",28-amp*p,9)
    elseif action=="wave" then
        G.shoulder(state,"right",48+5*p,52)
        G.shoulder(state,"left",8,10)
    elseif action=="reach" or action=="push" or action=="pull" or action=="point" then
        G.shoulder(state,"right",65+6*p,15)
        G.shoulder(state,"left",50-5*p,15)
    elseif action=="cheer" or action=="shrug" then
        G.shoulder(state,"right",45+5*p,48)
        G.shoulder(state,"left",45-5*p,48)
    else
        G.shoulder(state,"right",8,10)
        G.shoulder(state,"left",8,10)
    end
end
-- Pass collision-resolved positions immediately before and after the current
-- frame on the SAME continuous path (no cut). Never infer motion from camera.
function G.placeFacing(state,pos,previous,nextPosition,fallbackYaw)
    local d=horizontal(nextPosition-previous)
    if d.Magnitude<1e-4 then
        state.rig:PivotTo(CFrame.new(pos)*CFrame.Angles(0,fallbackYaw,0))
        return nil
    end
    local localFront=horizontal(state.front)
    assert(localFront.Magnitude>0.5,"Invalid rig forward axis")
    local correction=math.atan2(-localFront.X,-localFront.Z)
    local desired=math.atan2(-d.X,-d.Z)
    state.rig:PivotTo(CFrame.new(pos)*CFrame.Angles(0,desired-correction,0))
    return d.Unit
end
-- After pose settles, validate actual geometry. Infer the shoulder plane from
-- the native joint, and inspect every upper/lower/hand part belonging to it.
function G.auditPose(state,travel)
    local issues={}
    local t=state.torso
    local function inspect(side,j)
        if not j.Part1 then table.insert(issues,side.." missing arm"); return end
        local anchor=(j.Part0.CFrame*j.C0).Position
        local f=t.CFrame.LookVector
        local armNames=side=="right" and {"Right Arm","RightUpperArm","RightLowerArm","RightHand"} or
            {"Left Arm","LeftUpperArm","LeftLowerArm","LeftHand"}
        for _,name in ipairs(armNames) do
            local part=state.rig:FindFirstChild(name,true)
            if part and part:IsA("BasePart") then
                -- The center must stay forward of the joint; corners may extend
                -- behind by the limb's natural thickness, but not swing backward.
                if (part.Position-anchor):Dot(f)<-0.035 then
                    table.insert(issues,side.." "..name.." behind shoulder")
                end
                local localCenter=t.CFrame:PointToObjectSpace(part.Position)
                local sign=side=="right" and 1 or -1
                if sign*localCenter.X<t.Size.X*0.5-0.04 then
                    table.insert(issues,side.." "..name.." crosses torso")
                end
            end
        end
    end
    inspect("right",state.right);inspect("left",state.left)
    if travel then
        local f=horizontal(t.CFrame.LookVector)
        if f.Magnitude<1e-4 or f.Unit:Dot(travel)<0.97 then table.insert(issues,"facing away from travel") end
    end
    for j,_ in pairs(state.rest) do
        if j.Part0 and j.Part1 then
            local p0=(j.Part0.CFrame*j.C0*j.Transform).Position
            local p1=(j.Part1.CFrame*j.C1).Position
            if (p0-p1).Magnitude>0.045 then table.insert(issues,j.Name.." detached joint") end
        end
    end
    return issues
end
-- Portrait composition: explicit head/body subject points per shot, safe margins
-- for captions, line of sight to faces and leading room in travel direction.
function G.cameraCheck(camera,points,occluders,travel,expectedScreenSign)
    local issues={}
    local rp=RaycastParams.new()
    rp.FilterType=Enum.RaycastFilterType.Include
    rp.FilterDescendantsInstances=occluders
    local cf=camera.CFrame
    local tanHalf=math.tan(rad(camera.FieldOfView/2))
    local aspect=9/16
    for _,point in ipairs(points) do
        local v=cf:PointToObjectSpace(point.position)
        local depth=-v.Z
        if depth<=0 then table.insert(issues,point.name.." behind camera")
        else
            local x=v.X/(depth*tanHalf*aspect)
            local y=v.Y/(depth*tanHalf)
            if math.abs(x)>0.86 or y>0.88 or y< -0.70 then table.insert(issues,point.name.." outside safe frame") end
            local ray=workspace:Raycast(cf.Position,point.position-cf.Position,rp)
            if ray and ray.Distance<(point.position-cf.Position).Magnitude-0.08 and
                (not point.owner or not ray.Instance:IsDescendantOf(point.owner)) then
                table.insert(issues,point.name.." occluded by "..ray.Instance.Name)
            end
        end
    end
    if travel and expectedScreenSign then
        local projected=cf.RightVector:Dot(travel)
        if projected*expectedScreenSign<0.12 then table.insert(issues,"reversed or unreadable screen direction") end
    end
    return issues
end
return G
