local S=workspace.GravityUmbrella;local W=game.ReplicatedStorage.Episode06Worlds;local A=S.Episode06Props
local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB
local function p(parent,name,size,pos,color,mat,shape)local q=Instance.new("Part",parent);q.Name=name;q.Size=size;q.Position=pos;q.Color=color;q.Material=mat or Enum.Material.SmoothPlastic;q.Shape=shape or Enum.PartType.Block;q.Anchored=true;q.CanCollide=false;q.CanQuery=false;q.CanTouch=false;return q end
-- Last shot promises two seats: actual mounted two-seat model, hidden before final reveal.
local cart=A.Cart;local seats=Instance.new("Model",cart);seats.Name="TwoSeats";for _,s in {-1,1}do p(seats,"SeatBase",V(.83,.18,.83),V(s*.61,1.30,.52),C(48,95,137),Enum.Material.Fabric);p(seats,"SeatBack",V(.84,.97,.17),V(s*.61,1.76,.9),C(48,95,137),Enum.Material.Fabric);p(seats,"SeatFoot",V(.72,.15,.73),V(s*.61,1.12,.52),C(46,57,66),Enum.Material.Metal)end
for _,q in seats:GetDescendants()do q.Transparency=1 end
-- The storm front reads clearly behind the weather-tower indicator.
local weather=W.Weather;local o=weather:GetAttribute("Offset");for i=0,9 do local x=-15+i*3.2;local z=12+(i%3)*2.1;local y=11+(i%2)*.8;local q=p(weather,"StormCloud",V(8,3.1,5.8),o+V(x,y,z),C(93,105,131),Enum.Material.SmoothPlastic,Enum.PartType.Ball);q.Transparency=.12;q.CastShadow=false end
-- Place the final label on both faces of the trophy for a readable original two-name reveal.
local t=A.Trophy;local face=t.Nameplate;local back=face:Clone();back.Name="NameplateBack";back.Parent=t;back.CFrame=face.CFrame*CFrame.new(0,0,.77)*CFrame.Angles(0,math.pi,0);back.Display.Text.Text="KITE"
-- Native foreground plants and set depth; not extra cast replacements.
return {seats=#seats:GetChildren(),weatherClouds=10,dualNameplate=back.Name}

