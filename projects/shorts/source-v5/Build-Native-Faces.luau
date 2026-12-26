local s=workspace.GravityUmbrella;local a=game.ServerStorage.AssetCandidates
local function native(m,source,sz,off)
 local base=m.Head
 for _,k in base:GetChildren() do if k:IsA("SurfaceGui") or k:IsA("Decal")or k:IsA("DataModelMesh") or k.Name=="HeadContour"then k:Destroy()end end
 for _,k in m:GetDescendants()do if k:IsA("BasePart") and (k.Name=="Ear" or k.Name=="Curl" or k.Name=="CheekRound")then k:Destroy() end end
 base.Transparency=1;base.CastShadow=false
 local vis=source:Clone();vis.Name="PerformanceHead"
 for _,d in vis:GetDescendants()do if d:IsA("Constraint")or d:IsA("JointInstance")or d:IsA("Script")or d:IsA("LocalScript")or d:IsA("WrapTarget")then d:Destroy()end end
 vis.Anchored=false; vis.CanCollide=false;vis.CanTouch=false;vis.CanQuery=false;vis.Massless=true;vis.Transparency=0;vis.Size=sz;vis.CFrame=base.CFrame*off;vis.Parent=m
 local w=Instance.new("Weld");w.Name="HeadMount";w.Part0=base;w.Part1=vis;w.C0=off;w.Parent=vis
 return vis
end
local lead=s.LeadDummy;local src=a.Candidate_99366607079990.Dummy;local h=lead.Head;local raw=src.Head
for _,d in h:GetChildren()do if d:IsA("DataModelMesh")or d:IsA("Decal")or d:IsA("SurfaceGui") or d.Name=="HeadContour" then d:Destroy()end end
local remove={StormCap=true,CrownPanel=true,SaffronPeak=true,DarkUnderPeak=true,PilotFin=true,CapButton=true,Ear=true,Curl=true,CheekRound=true}
for _,d in lead:GetDescendants()do if remove[d.Name]then d:Destroy()end end
for _,d in raw:GetChildren()do if d:IsA("DataModelMesh")or d:IsA("Decal")then d:Clone().Parent=h end end
h.Transparency=0;h.Color=raw.Color;h.Size=raw.Size
local hair=src:FindFirstChildWhichIsA("Accessory"):Clone();hair.Name="OriginalDummyHair";local handle=hair.Handle
for _,d in handle:GetChildren()do if d:IsA("JointInstance")or d:IsA("Constraint")then d:Destroy()end end
hair.Parent=lead;handle.Massless=true;handle.CanCollide=false;handle.CanTouch=false;handle.CanQuery=false
local relative=raw.CFrame:ToObjectSpace(src:FindFirstChildWhichIsA("Accessory").Handle.CFrame);handle.CFrame=h.CFrame*relative
local w=Instance.new("Weld");w.Name="OriginalAttachment";w.Part0=h;w.Part1=handle;w.C0=relative;w.Parent=handle
local bc=lead:FindFirstChildOfClass("BodyColors"); if bc then bc.HeadColor3=raw.Color;bc.LeftArmColor3=src["Left Arm"].Color;bc.RightArmColor3=src["Right Arm"].Color end
lead:SetAttribute("LookID","battlegrounds-dummy-weather-courier-02")
local f=native(s.Friend,a.Backup_V1_Milo.Head,Vector3.new(1.40,1.23,1.15),CFrame.new(0,-.03,-.04));f.Color=s.Friend.Head.Color
s:SetAttribute("NarrationType","Voiceover only; no phoneme animation")
return {heroHeadMesh=h.Mesh.MeshId,heroFace=h.Mesh.TextureId,heroHair=handle:FindFirstChildWhichIsA("SpecialMesh").MeshId,friendMesh=f.MeshId,friendHasFacs=f:FindFirstChildWhichIsA("FaceControls")~=nil}
