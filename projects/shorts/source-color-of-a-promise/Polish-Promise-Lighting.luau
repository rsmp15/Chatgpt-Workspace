local e=workspace.GravityUmbrella.PromiseProduction;local V=Vector3.new;local C=Color3.fromRGB
local function key(n,pos,col,power)local p=Instance.new("Part",e);p.Name=n;p.Anchored=true;p.Transparency=1;p.CanCollide=false;p.Position=pos;local l=Instance.new("PointLight",p);l.Color=col;l.Brightness=power;l.Range=23;l.Shadows=false end
key("FestivalFaceFill",V(36,6.7,-5.3),C(255,220,181),1.6);key("FestivalRim",V(39,5,3),C(255,184,121),1.0);key("GardenFaceFill",V(17,6.3,-5.1),C(255,232,200),1.2)
e.PaperStar:ScaleTo(1.55);e.MiniCalendar:ScaleTo(1.35)
return "lights and paper tokens refined"
