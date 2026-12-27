local S=workspace.GravityUmbrella;local E=S.TransitProof;local W=S.Episode05Worlds;local V=Vector3.new;local C=Color3.fromRGB;local Lighting=game:GetService("Lighting")
local base=workspace:FindFirstChild("Baseplate");if base and base:IsA("BasePart")then base.Transparency=1;for _,d in base:GetDescendants()do if d:IsA("Texture")or d:IsA("Decal")then d.Transparency=1 end end end
local atmos=Lighting:FindFirstChild("Episode05Atmosphere")or Instance.new("Atmosphere",Lighting);atmos.Name="Episode05Atmosphere";atmos.Density=.21;atmos.Offset=.19;atmos.Haze=1.7;atmos.Color=C(207,219,226);atmos.Decay=C(114,140,157);atmos.Glare=.04
E.TicketCounter.CounterSign.Position+=V(0,1.16,-.55)
local function part(parent,n,size,pos,color,mat,shape)local q=Instance.new("Part",parent);q.Name=n;q.Size=size;q.Position=pos;q.Color=color;q.Material=mat or Enum.Material.SmoothPlastic;q.Shape=shape or Enum.PartType.Block;q.Anchored=true;q.CanCollide=false;q.CanQuery=false;q.CanTouch=false;q.CastShadow=size.Y>1;return q end
local function addBackdrop(f,typ)
 local off=f:GetAttribute("Offset");local b=Instance.new("Folder",f);b.Name="ExteriorBackdrop";local color=typ=="Park"and C(86,127,67)or typ=="Canal"and C(126,136,127)or C(154,146,132)
 part(b,"SurroundGround",V(82,.4,82),off+V(0,-.30,0),color,typ=="Park"and Enum.Material.Grass or Enum.Material.Ground)
 if typ=="Park"then
  for i=0,9 do local a=i*math.pi/5;local x,z=math.sin(a)*27,math.cos(a)*27;part(b,"Hill",V(16,10,14),off+V(x,-1.8,z),C(93+(i%3)*9,139,91),Enum.Material.Grass,Enum.PartType.Ball)
   for j=-1,1 do local p=off+V(x+j*3,2.6,z+((i%2)*2));part(b,"TreeTrunk",V(.45,4,.45),p,C(103,79,53),Enum.Material.Wood);part(b,"TreeCanopy",V(5.2,5.4,5.0),p+V(0,3.2,0),C(71,119+(i%3)*9,71),Enum.Material.Grass,Enum.PartType.Ball)end end
 else
  for side=1,4 do for j=0,4 do local x,z=(j-2)*8.8,22+((j%2)*1.5);if side==2 then x,z=z,x elseif side==3 then x,z=x,-z elseif side==4 then x,z=-z,x end
   local h=typ=="Roof"and 6.5+(j%3)*3.4 or typ=="Canal"and 6.2+(j%3)*1.3 or 5.6+(j%3)*1.25;local col=typ=="Roof"and ({C(92,116,140),C(126,142,156),C(148,155,164)})[j%3+1]or({C(187,155,124),C(147,169,159),C(190,144,116)})[j%3+1]
   local pos=off+V(x,h*.5-.1,z);local house=part(b,"SkylineBuilding",V(6.4,h,6.1),pos,col,Enum.Material.Concrete);part(b,"RoofTrim",V(6.6,.25,6.3),pos+V(0,h*.5+.08,0),C(87,100,107),Enum.Material.Metal)
   for row=1,math.floor((h-1)/1.9)do for k=-1,1 do local y=-.1+row*1.8;local face= side==1 and V(k*1.7,y,z-3.07)or side==3 and V(k*1.7,y,z+3.07)or side==2 and V(x-3.22,y,z+k*1.7)or V(x+3.22,y,z+k*1.7)
    local sz=(side==1 or side==3)and V(1.04,.72,.06)or V(.06,.72,1.04);local w=part(b,"Window",sz,off+face,C(126,158,175),Enum.Material.Glass);w.Transparency=.12
   end end
  end end
 end
end
for _,n in {"Market","Park","Roof","Canal"}do addBackdrop(W[n],n)end
local canal=W.Canal;local o=canal:GetAttribute("Offset");local boat=Instance.new("Model",canal);boat.Name="CanalServiceBoat";part(boat,"Hull",V(2.10,.65,4.7),o+V(0,.60,-10),C(82,113,119),Enum.Material.Metal);part(boat,"Deck",V(1.78,.17,4.4),o+V(0,1.02,-10),C(156,114,71),Enum.Material.WoodPlanks);part(boat,"Cabin",V(1.55,1.6,1.6),o+V(0,1.82,-10.9),C(219,218,199),Enum.Material.Metal);part(boat,"CabinGlass",V(1.3,.65,.08),o+V(0,2.06,-10.07),C(90,146,166),Enum.Material.Glass)
-- Add market overhead strings/flags and visible handles to flower basket.
local m=W.Market;local mo=m:GetAttribute("Offset");for x=-9,9,3 do local q=part(m,"Pennant",V(.7,.50,.06),mo+V(x,5.75,-2.0),({C(235,163,64),C(200,75,69),C(71,144,145)})[(x+9)%3+1],Enum.Material.Fabric)end
for _,side in {-1,1}do part(m.FlowerBasket,"Grip",V(.28,.13,.37),mo+V(3.7+side*.78,1.35,4.3),C(106,75,46),Enum.Material.Wood)end
return {newDressing=#W:GetDescendants(),baseHidden=base and base.Transparency or -1}
