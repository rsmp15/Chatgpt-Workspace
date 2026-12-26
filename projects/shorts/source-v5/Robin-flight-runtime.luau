 -- V4: use the same original robin throughout. The mesh faces -X in this model's bind frame.
 -- Old neck/tail transforms displaced its eyes: leave imported bones at rest; rotate complete bird to look.
 local flap=bt(t,17.80,18.10)*(1-bt(t,25.04,25.60))
 local hover=bt(t,25.91,26.3)*(1-bt(t,27.02,27.51))
 local flight=math.max(flap,hover)
 local theta=(t-17.8)*math.pi*2*3.7
 local glide=bt(t,19.37,19.62)*(1-bt(t,19.85,20.05))
 local flapA=flight*(1-.81*glide)
 local yaw=-.09;local pitch=.043*math.sin(t*3)+.08*flapA*math.sin(theta-.6)
 if sec(t,25.9,27.52)then pitch+=.30*math.sin(math.pi*bt(t,26.12,26.68))end
 local rot=CFrame.Angles(.045*flapA*math.cos(theta),yaw,pitch)
 local perch=birdHome
 local beak=V(-.73,.22,0)
 local grip=up+V(.04,-.84,-.03)
 local contact=grip-rot:VectorToWorldSpace(beak)
 local perch2=switch.Position+V(.92,-.05,.06)
 local bp=perch
 if t<17.8 then bp=perch+V(0,.016*math.sin(t*4),0)
 elseif t<20.72 then local k=bt(t,17.8,20.72);bp=perch:Lerp(contact,k)+V(.58*math.sin(math.pi*k),1.10*math.sin(math.pi*k),-.52*math.sin(math.pi*k))
 elseif t<23.14 then bp=contact
 elseif t<25.54 then local k=bt(t,23.14,25.54);bp=contact:Lerp(perch2,k)+V(.85*math.sin(math.pi*k),.54*math.sin(math.pi*k),0)
 elseif t<26.7 then bp=perch2:Lerp(switch.Position-rot:VectorToWorldSpace(beak),bt(t,25.91,26.60))
 else bp=(switch.Position-rot:VectorToWorldSpace(beak)):Lerp(perch2,bt(t,26.76,27.5))end
 bird:PivotTo(CFrame.new(bp)*rot)
 local body=bird.PrimaryPart;local rig=bird.FlightRig
 for j,tag in ipairs({"R","L"})do local side=j==1 and -1 or 1
  local shoulder=body[tag.."Shoulder"];local elbow=rig[tag.."Humerus"][tag.."Elbow"]
  -- Rotate about the flight direction rather than translating loose feather sprites. Wrist lags shoulder.
  local sweep=math.rad(63)*(1-flight)+math.rad(6)*flight
  local stroke=math.rad(-36)*(1-flight)+flight*math.rad(9)+flapA*math.rad(55)*math.sin(theta)
  shoulder.C0=CFrame.new(-.11,.17,.22*side)*CFrame.Angles(-side*stroke,side*sweep,0)
  elbow.C0=CFrame.new(.045,.015,.52*side)*CFrame.Angles(-side*flapA*.40*math.sin(theta-.74),side*(.65*(1-flight)+.065+.22*flapA*(.5+.5*math.cos(theta))),0)
 end
 return up,bp
end

