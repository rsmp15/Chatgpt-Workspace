-- Deliberate 14.4-second director. Cut list driven by action/contact and measured narration.
local Run=game:GetService("RunService");local Lighting=game:GetService("Lighting");local player=game.Players.LocalPlayer
local V=Vector3.new;local CF=CFrame.new;local C=Color3.fromRGB
local S=workspace:WaitForChild("GravityUmbrella");local E=S:WaitForChild("TransitProof")
local L=S:WaitForChild("LeadDummy");local R=S:WaitForChild("Friend")
local H=L:WaitForChild("Head");local RH=R:WaitForChild("PerformanceHead");task.wait(.45)
local face=RH:WaitForChild("FaceControls");local torso=L:WaitForChild("Torso");local root=L:WaitForChild("HumanoidRootPart");local upper=R:WaitForChild("UpperTorso")
assert(L:GetAttribute("AssetID")=="99366607079990");assert(H:FindFirstChildWhichIsA("SpecialMesh").MeshId=="rbxassetid://14785607003")
local function hide(m)for _,p in m:GetDescendants()do if p:IsA("BasePart")then p.LocalTransparencyModifier=1 end end end;if player.Character then hide(player.Character)end;player.CharacterAdded:Connect(hide)
local function ease(x)x=math.clamp(x,0,1);return x*x*(3-2*x)end
local function phase(t,a,b)return ease((t-a)/(b-a))end
local function pulse(t,a,b,c,d)return phase(t,a,b)*(1-phase(t,c,d))end
local function mix(a,b,u)return a+(b-a)*u end
local floor=.53
local D=97.43333333333334
local gate=E:WaitForChild("GateArchitecture");local left=E:WaitForChild("LeftDoor");local right=E:WaitForChild("RightDoor")
local lp=E.LeftPad;local rp=E.RightPad;local lg=left:GetPivot();local rg=right:GetPivot()
local rule=gate.RuleSign.Display.Text;local status=gate.RouteBadge.Display.Text;local strip=gate.StateStrip;local backRule=gate.RuleSign.RearDisplay.Text;local backStatus=gate.RouteBadge.RearDisplay.Text;local backStrip=gate.RearStateStrip
local cam=workspace.CurrentCamera
local function motor(m,n)return m:FindFirstChild(n,true)end
local LJ={root=motor(L,"RootJoint"),neck=motor(L,"Neck"),ra=motor(L,"Right Shoulder"),la=motor(L,"Left Shoulder"),rl=motor(L,"Right Hip"),ll=motor(L,"Left Hip")}
local RJ={waist=motor(R,"Waist"),neck=motor(R,"Neck")}
local B={};for _,m in LJ do B[m]=m.C0 end;for _,m in RJ do B[m]=m.C0 end
local function bodyRot(m,pitch,yaw,roll) local b=B[m];m.C0=CF(b.Position)*CFrame.Angles(pitch or 0,yaw or 0,roll or 0)*b.Rotation end
local function animator(m,ids)
 local h=m:WaitForChild("Humanoid");local a=h:FindFirstChildOfClass("Animator")or Instance.new("Animator",h);local t={}
 for name,id in pairs(ids)do local anim=Instance.new("Animation");anim.AnimationId="rbxassetid://"..id;local ok,tr=pcall(function()return a:LoadAnimation(anim)end);if ok then tr.Priority=Enum.AnimationPriority.Action;tr.Looped=true;t[name]=tr end end
 local last=nil;return function(n,speed)
 if n~=last then if last and t[last]then t[last]:Stop(.16)end;if t[n]then t[n]:Play(.15,1,speed or 1)end;last=n
 elseif t[n] then t[n]:AdjustSpeed(speed or 1)end end
end
-- The lead uses measured rigid-limb poses at contact; partner uses native R15 animation and IK.
local runR=animator(R,{idle=507766666,walk=507777826})
local function attachment(name,parent,pos)local at=Instance.new("Attachment",parent);at.Name=name;at.Position=pos or V(0,0,0);return at end
local function target(n)
 local p=Instance.new("Part",E);p.Name=n;p.Transparency=1;p.Anchored=true;p.CanCollide=false;p.CanQuery=false;p.Size=V(.06,.06,.06)
 return p,attachment(n.."Attachment",p)
end
local function ik(n,chain,hand)
 local p,at=target(n.."Target");local q=Instance.new("IKControl",R.Humanoid);q.Name=n;q.Type=Enum.IKControlType.Position;q.ChainRoot=R:WaitForChild(chain);q.EndEffector=R:WaitForChild(hand);q.Target=at;q.SmoothTime=.035;q.Weight=0;return q,p
end
local pullIK,pullT=ik("NativeGrip","RightUpperArm","RightHand")
local padIK,padT=ik("NativeSelect","LeftUpperArm","LeftHand")
local rFootIK,rFootT=ik("RightFootPlant","RightUpperLeg","RightFoot")
local lFootIK,lFootT=ik("LeftFootPlant","LeftUpperLeg","LeftFoot")
-- Lead rigid-arm solve: endpoint equals intended palm center; measured shoulder correction remains available for QA.
local function leadLimb(m,part,target,weight)
 local base=B[m];local parent=m.Part0;local joint=(parent.CFrame*base).Position
 if not target then m.C0=base;return 0,0 end
 local delta=target-joint;if delta.Magnitude<.01 then delta=V(0,-1,0)end
 local direction=delta.Unit;local up=-direction;local back=V(0,0,1)-up*V(0,0,1):Dot(up)
 if back.Magnitude<.06 then back=V(0,1,0)-up*V(0,1,0):Dot(up)end;back=back.Unit;local x=up:Cross(back).Unit
 local endpoint=(m==LJ.ra or m==LJ.la) and (joint+direction*part.Size.Y) or target;local center=endpoint-direction*(part.Size.Y*.5);local cf=CFrame.fromMatrix(center,x,up,back)
 local desired=parent.CFrame:ToObjectSpace(cf*m.C1*m.Transform:Inverse());m.C0=base:Lerp(desired,weight or 1)
 return math.abs(delta.Magnitude-part.Size.Y),delta.Magnitude
end
local function footAt(t,begin,z0,x,side,speed)
 local tt=math.max(0,t-begin);local cyc=.92;local offset=side==1 and 0 or .5;local q=tt/cyc+offset;local n=math.floor(q);local f=q-n
 local ground=z0+speed*cyc*(n-offset)+.36
 local lift=0;if f>.5 then local u=(f-.5)*2;ground+=speed*cyc*ease(u);lift=.37*math.sin(math.pi*u)end
 return V(x+(side==1 and .48 or -.48),floor+lift,ground)
end
local function armRest(m,angle)
 local b=B[m];m.C0=CF(b.Position)*CFrame.Angles(angle,0,0)*b.Rotation
end

local BEATS={{a=0.000,b=4.284,key="terminal_countdown"},{a=4.284,b=9.265,key="two_destinations"},{a=9.265,b=13.920,key="kitten_ticket"},{a=13.920,b=18.912,key="agree_market"},{a=18.912,b=23.566,key="market_cart"},{a=23.566,b=28.376,key="stop_cart"},{a=28.376,b=33.217,key="flower_basket"},{a=33.217,b=38.061,key="park_fountain"},{a=38.061,b=42.614,key="plank_rescue"},{a=42.614,b=47.657,key="paws_cross"},{a=47.657,b=52.994,key="rooftop_vane"},{a=52.994,b=57.565,key="reach_vane"},{a=57.565,b=62.501,key="ticket_clue"},{a=62.501,b=67.668,key="canal_bridge"},{a=67.668,b=72.289,key="rescue_rope"},{a=72.289,b=77.600,key="choose_help"},{a=77.600,b=82.155,key="platform_return"},{a=82.155,b=86.912,key="conductor_stops"},{a=86.912,b=91.455,key="kitten_reunion"},{a=91.455,b=97.433,key="friends_payoff"}}
local SHOTS={{a=0.000,b=0.857,mode="front",name="01-01-front"},{a=0.857,b=1.500,mode="sign",name="01-02-sign"},{a=1.500,b=2.570,mode="contact",name="01-03-contact"},{a=2.570,b=3.220,mode="hands",name="01-04-hands"},{a=3.220,b=4.284,mode="reverse",name="01-05-reverse"},{a=4.284,b=5.080,mode="establish",name="02-01-establish"},{a=5.080,b=6.820,mode="sign",name="02-02-sign"},{a=6.820,b=7.800,mode="lead",name="02-03-lead"},{a=7.800,b=8.380,mode="rival",name="02-04-rival"},{a=8.380,b=9.265,mode="reverse",name="02-05-reverse"},{a=9.265,b=10.680,mode="cat",name="03-01-cat"},{a=10.680,b=11.127,mode="ticket",name="03-02-ticket"},{a=11.127,b=11.740,mode="catwide",name="03-03-catwide"},{a=11.740,b=13.040,mode="track",name="03-04-track"},{a=13.040,b=13.920,mode="reverse",name="03-05-reverse"},{a=13.920,b=15.260,mode="front",name="04-01-front"},{a=15.260,b=15.740,mode="rival",name="04-02-rival"},{a=15.740,b=16.260,mode="contact",name="04-03-contact"},{a=16.260,b=17.140,mode="hands",name="04-04-hands"},{a=17.140,b=18.912,mode="establish",name="04-05-establish"},{a=18.912,b=19.500,mode="establish",name="05-01-establish"},{a=19.500,b=21.080,mode="track",name="05-02-track"},{a=21.080,b=21.705,mode="cat",name="05-03-cat"},{a=21.705,b=22.540,mode="prop",name="05-04-prop"},{a=22.540,b=23.566,mode="catwide",name="05-05-catwide"},{a=23.566,b=24.020,mode="side",name="06-01-side"},{a=24.020,b=25.000,mode="contact",name="06-02-contact"},{a=25.000,b=25.960,mode="hands",name="06-03-hands"},{a=25.960,b=27.280,mode="prop",name="06-04-prop"},{a=27.280,b=28.376,mode="catwide",name="06-05-catwide"},{a=28.376,b=29.260,mode="cat",name="07-01-cat"},{a=29.260,b=30.080,mode="prop",name="07-02-prop"},{a=30.080,b=31.160,mode="hands",name="07-03-hands"},{a=31.160,b=31.860,mode="catwide",name="07-04-catwide"},{a=31.860,b=32.410,mode="track",name="07-05-track"},{a=32.410,b=33.217,mode="sign",name="07-06-sign"},{a=33.217,b=34.240,mode="establish",name="08-01-establish"},{a=34.240,b=35.920,mode="front",name="08-02-front"},{a=35.920,b=36.420,mode="catwide",name="08-03-catwide"},{a=36.420,b=37.120,mode="cat",name="08-04-cat"},{a=37.120,b=38.061,mode="rival",name="08-05-rival"},{a=38.061,b=39.020,mode="side",name="09-01-side"},{a=39.020,b=39.980,mode="low",name="09-02-low"},{a=39.980,b=40.660,mode="contact",name="09-03-contact"},{a=40.660,b=41.680,mode="hands",name="09-04-hands"},{a=41.680,b=42.614,mode="high",name="09-05-high"},{a=42.614,b=43.480,mode="cat",name="10-01-cat"},{a=43.480,b=44.520,mode="low",name="10-02-low"},{a=44.520,b=45.460,mode="front",name="10-03-front"},{a=45.460,b=46.160,mode="ticket",name="10-04-ticket"},{a=46.160,b=46.816,mode="track",name="10-05-track"},{a=46.816,b=47.657,mode="sign",name="10-06-sign"},{a=47.657,b=49.980,mode="establish",name="11-01-establish"},{a=49.980,b=50.410,mode="high",name="11-02-high"},{a=50.410,b=50.859,mode="prop",name="11-03-prop"},{a=50.859,b=51.640,mode="catwide",name="11-04-catwide"},{a=51.640,b=52.994,mode="ticket",name="11-05-ticket"},{a=52.994,b=53.460,mode="side",name="12-01-side"},{a=53.460,b=54.180,mode="hands",name="12-02-hands"},{a=54.180,b=55.360,mode="prop",name="12-03-prop"},{a=55.360,b=56.700,mode="rival",name="12-04-rival"},{a=56.700,b=57.565,mode="cat",name="12-05-cat"},{a=57.565,b=58.760,mode="prop",name="13-01-prop"},{a=58.760,b=59.320,mode="contact",name="13-02-contact"},{a=59.320,b=60.500,mode="ticket",name="13-03-ticket"},{a=60.500,b=61.220,mode="lead",name="13-04-lead"},{a=61.220,b=62.501,mode="sign",name="13-05-sign"},{a=62.501,b=64.200,mode="establish",name="14-01-establish"},{a=64.200,b=65.380,mode="sign",name="14-02-sign"},{a=65.380,b=65.810,mode="high",name="14-03-high"},{a=65.810,b=66.640,mode="prop",name="14-04-prop"},{a=66.640,b=67.668,mode="catwide",name="14-05-catwide"},{a=67.668,b=68.560,mode="cat",name="15-01-cat"},{a=68.560,b=69.500,mode="prop",name="15-02-prop"},{a=69.500,b=70.060,mode="contact",name="15-03-contact"},{a=70.060,b=70.749,mode="hands",name="15-04-hands"},{a=70.749,b=71.360,mode="side",name="15-05-side"},{a=71.360,b=72.289,mode="cat",name="15-06-cat"},{a=72.289,b=73.860,mode="cat",name="16-01-cat"},{a=73.860,b=75.580,mode="lead",name="16-02-lead"},{a=75.580,b=76.360,mode="rival",name="16-03-rival"},{a=76.360,b=76.780,mode="catwide",name="16-04-catwide"},{a=76.780,b=77.200,mode="track",name="16-05-track"},{a=77.200,b=77.600,mode="sign",name="16-06-sign"},{a=77.600,b=78.240,mode="establish",name="17-01-establish"},{a=78.240,b=79.860,mode="front",name="17-02-front"},{a=79.860,b=80.540,mode="track",name="17-03-track"},{a=80.540,b=81.260,mode="train",name="17-04-train"},{a=81.260,b=82.155,mode="catwide",name="17-05-catwide"},{a=82.155,b=83.440,mode="ticket",name="18-01-ticket"},{a=83.440,b=84.080,mode="conductor",name="18-02-conductor"},{a=84.080,b=85.060,mode="cat",name="18-03-cat"},{a=85.060,b=85.900,mode="train",name="18-04-train"},{a=85.900,b=86.912,mode="reverse",name="18-05-reverse"},{a=86.912,b=87.820,mode="payoff",name="19-01-payoff"},{a=87.820,b=88.480,mode="cat",name="19-02-cat"},{a=88.480,b=89.220,mode="conductor",name="19-03-conductor"},{a=89.220,b=90.580,mode="ticket",name="19-04-ticket"},{a=90.580,b=91.455,mode="rival",name="19-05-rival"},{a=91.455,b=92.420,mode="payoff",name="20-01-payoff"},{a=92.420,b=93.180,mode="front",name="20-02-front"},{a=93.180,b=94.200,mode="lead",name="20-03-lead"},{a=94.200,b=94.720,mode="rival",name="20-04-rival"},{a=94.720,b=96.437,mode="cat",name="20-05-cat"},{a=96.437,b=97.433,mode="payoff",name="20-06-payoff"}}
local W=S:WaitForChild("Episode05Worlds");local Cat=W.BlueCollarKitten;local Ticket=W.BlueTicket
local Market,Park,Roof,Canal,Cabin=W.Market,W.Park,W.Roof,W.Canal,W.Cabin
local Cart=Market.FruitCart;local Basket=Market.FlowerBasket;local Plank=Park.RescuePlank;local Rotor=Roof.VaneRotor
local Crate=Canal.RescueCrate;local Rope=Canal.RescueRope;local Conductor=Cabin.Conductor;local CH=Conductor:FindFirstChild("Head");Conductor.Parent=W;local inactive=Instance.new("Folder",game:GetService("ReplicatedStorage"));inactive.Name="Episode05InactiveSets"
local terminalTrain=E.Train;local train0=terminalTrain:GetPivot()
local portal=terminalTrain.CarriagePortal;local brake=E.ConductorBrake
local pL=portal:GetPivot():ToObjectSpace(portal.LeftPanel:GetPivot());local pR=portal:GetPivot():ToObjectSpace(portal.RightPanel:GetPivot())
local function showCarriage(show,open,stopped)
 for _,m in {portal,brake}do for _,q in m:GetDescendants()do if q:IsA("BasePart")then q.LocalTransparencyModifier=show and 0 or 1 elseif q:IsA("SurfaceGui")then q.Enabled=show end end end
 portal.LeftPanel:PivotTo(portal:GetPivot()*pL*CFrame.new(-.73*open,0,0));portal.RightPanel:PivotTo(portal:GetPivot()*pR*CFrame.new(.73*open,0,0));portal.DoorLamp.Color=open>.65 and C(110,236,160)or C(230,79,67);brake.Button.Color=stopped and C(105,230,142)or C(231,80,62)
end
local O={Terminal=V(0,0,0),Market=Market:GetAttribute("Offset"),Park=Park:GetAttribute("Offset"),Roof=Roof:GetAttribute("Offset"),Canal=Canal:GetAttribute("Offset"),Cabin=Cabin:GetAttribute("Offset")}
local stage={Terminal=E,Market=Market,Park=Park,Roof=Roof,Canal=Canal,Cabin=Cabin}
local basePivot={};for _,m in {Cart,Basket,Plank,Rotor,Crate,Roof.WindmillA,Roof.WindmillB}do basePivot[m]=m:GetPivot()end
local gateModels={};for _,g in {Market.ShortcutGate,Park.ShortcutGate,Roof.ShortcutGate,Canal.ShortcutGate}do gateModels[g]={l=g.LeftLeaf:GetPivot(),r=g.RightLeaf:GetPivot()}end
local fruit0={};for i=1,4 do local q=Market:FindFirstChild("LooseFruit"..i);fruit0[i]={q=q,cf=q.CFrame}end
local fountainDrops={};for _,q in Park.Fountain:GetDescendants()do if q.Name=="WaterDrop"then fountainDrops[#fountainDrops+1]={q=q,p=q.Position}end end
local rigExtra={};for st,f in pairs(stage)do local folder=st=="Terminal"and E.Commuters or f:FindFirstChild("Extras");if folder then for i,m in ipairs(folder:GetChildren())do if m:IsA("Model")then rigExtra[#rigExtra+1]={stage=st,m=m,base=m:GetPivot().Position,run=animator(m,{walk=507777826,idle=507766666}),idx=i}end end end end
local conductorRun=animator(Conductor,{idle=507766666,walk=507777826});conductorRun("idle",.50)
local function conductorIK(n,chain,hand)local p,at=target(n.."Target");local q=Instance.new("IKControl",Conductor:FindFirstChildOfClass("Humanoid"));q.Name=n;q.Type=Enum.IKControlType.Position;q.ChainRoot=Conductor:FindFirstChild(chain);q.EndEffector=Conductor:FindFirstChild(hand);q.Target=at;q.SmoothTime=.035;q.Weight=0;return q,p end
local cRight,cRT=conductorIK("ConductorRightHold","RightUpperArm","RightHand");local cLeft,cLT=conductorIK("ConductorLeftHold","LeftUpperArm","LeftHand")
local catParts={};local catBase=Cat:GetPivot();for _,p in Cat:GetChildren()do if p:IsA("BasePart") and p.Name~="Root"then catParts[p.Name]={p=p,cf=catBase:ToObjectSpace(p.CFrame),size=p.Size}end end
local catScale=.72;local catHeadNames={Head=true,EarL=true,EarR=true,EyeL=true,EyeR=true,EyeGlintL=true,EyeGlintR=true,MuzzleL=true,MuzzleR=true,Nose=true}
local function pos2(x,z,y)return V(x,y or floor,z)end
local function wave(u,a,b,c,d)return pulse(u,a,b,c,d)end
local function towards(a,b)local v=V(b.X-a.X,0,b.Z-a.Z);return v.Magnitude>.03 and v.Unit or V(0,0,1)end
local function rootAt(localp,h,off,dir)return CFrame.lookAt(off+V(localp.X,h,localp.Z),off+V(localp.X,h,localp.Z)+dir)end
local function rod(q,a,b)local v=b-a;local up=v.Magnitude>.01 and v.Unit or V(0,1,0);local back=V(0,0,1)-up*V(0,0,1):Dot(up);if back.Magnitude<.02 then back=V(1,0,0)-up*V(1,0,0):Dot(up)end;back=back.Unit;q.Size=V(.075,math.max(.02,v.Magnitude),.075);q.CFrame=CFrame.fromMatrix((a+b)*.5,up:Cross(back).Unit,up,back)end
local function moveModel(m,pos,off,rot)m:PivotTo(CF(off+pos)*(rot or CFrame.identity))end
local function showGate(g,amount,label,sel)
 local q=gateModels[g];g.LeftLeaf:PivotTo(q.l+V(-3.03*amount,0,0));g.RightLeaf:PivotTo(q.r+V(3.03*amount,0,0))
 g.State.Display.Text.Text=label or (sel and "ACCESS GRANTED"or "CHOOSE TOGETHER");g.State.Display.Text.TextColor3=sel and C(132,240,171)or C(235,221,174);g.GateLED.Color=sel and C(93,236,146)or C(232,158,72)
 g.LeftPad.Color=sel and C(43,166,119)or C(35,82,94);g.RightPad.Color=g.LeftPad.Color
end
local function terminalGate(open,label,state,select)
 left:PivotTo(lg+V(-3.05*open,0,0));right:PivotTo(rg+V(3.05*open,0,0))
 rule.Text=label;rule.TextSize=#label>15 and 48 or 75;status.Text=state;strip.Color=select and C(91,232,146)or C(228,74,75);status.TextColor3=select and C(147,245,164)or C(249,132,113)
 rule.TextColor3=C(237,241,231);backRule.Text=label;backRule.TextSize=rule.TextSize;backRule.TextColor3=rule.TextColor3;backStatus.Text=state;backStatus.TextColor3=status.TextColor3;backStrip.Color=strip.Color
 for i,p in {lp,rp}do local h=p.DestinationHeader;h.Color=select and C(98,221,140)or C(31,62,80);h.Display.Text.Text=select and "MATCHED"or i==1 and "STATION"or "MARKET";h.Display.Text.TextColor3=select and C(18,51,38)or C(237,244,236);p.LED.Color=strip.Color end
end
local function catPose(p,dir,clock,run,crouch,jump,carry)
 local sc=catScale;local ys=crouch and .66 or 1.0;local cf=CFrame.lookAt(p,p-dir);Cat:PivotTo(cf)
 local swing=run and math.sin(clock*17)or 0;local wag=.45*math.sin(clock*4.8);local headBase=V(0,1.07*sc*ys,.62*sc);local headTilt=CFrame.Angles((run and .055*math.sin(clock*10)or carry and -.12 or 0),.12*math.sin(clock*2.4),0)
 for n,o in pairs(catParts)do
  if not n:match("^Leg")and not n:match("^Paw")and not n:match("^Tail")then
   local q=o.cf.Position;local loc=V(q.X*sc,q.Y*sc*ys,q.Z*sc);local rot=o.cf.Rotation
   if n=="EarL"or n=="EarR"then local sign=n=="EarL"and -1 or 1;loc=V(sign*.252*sc,1.36*sc*ys,.61*sc);o.p.Size=V(.30,.30*ys,.27)*sc;rot=CFrame.Angles(0,0,-sign*.18)
   else o.p.Size=V(o.size.X*sc,o.size.Y*sc*ys,o.size.Z*sc)end
   if catHeadNames[n]then loc=headBase+headTilt:VectorToWorldSpace(loc-headBase);rot=headTilt*rot end
   o.p.CFrame=cf*CF(loc)*rot
  end
 end
 -- Four contiguous hip-to-paw chains, never separated feet/beads.
 for _,side in {-1,1}do for _,front in {-1,1}do
  local leg=catParts["Leg"..side.."_"..front];local paw=catParts["Paw"..side.."_"..front];local stride=run and swing*side*front or 0
  local hip=V(side*.27*sc,.64*sc*ys,front*.40*sc)
  local foot=V(side*.29*sc,(.13+math.max(0,stride)*.16+(carry and .13 or 0))*sc*ys,(front*.43+stride*.18)*sc)
  local vector=hip-foot;local up=vector.Unit;local back=V(0,0,1)-up*V(0,0,1):Dot(up);if back.Magnitude<.01 then back=V(1,0,0)-up*V(1,0,0):Dot(up)end;back=back.Unit
  leg.p.Shape=Enum.PartType.Cylinder;leg.p.Size=V(vector.Magnitude+.22*sc,.23*sc,.24*sc);leg.p.CFrame=cf*CFrame.fromMatrix((hip+foot)*.5,up,back:Cross(up).Unit,back)
  paw.p.Size=V(.27*sc,.19*sc*ys,.34*sc);paw.p.CFrame=cf*CF(foot+V(0,.025*sc,.035*sc))
 end end
 -- Tail is three overlapping cylindrical bone sections, connected at endpoints.
 local start=V(0,.80*sc*ys,-.50*sc)
 for i=1,3 do local o=catParts["Tail"..i];local d=V(wag*i*.27,.18+i*.055,-.97).Unit;local length=.29*sc;local finish=start+d*length;local up=V(0,1,0)-d*V(0,1,0):Dot(d);up=up.Unit;local back=d:Cross(up).Unit
  o.p.Shape=Enum.PartType.Cylinder;o.p.Size=V(length+.10*sc,.17*sc,.17*sc);o.p.CFrame=cf*CFrame.fromMatrix((start+finish)*.5,d,up,back);start=finish
 end
 return cf
end
local function ticketPose(cf)Ticket:PivotTo(cf)end
local function nativeExpression(emotion,gaze,t)
 local f=emotion=="fear"and 1 or emotion=="strain"and .75 or 0;local clue=emotion=="clue"and 1 or emotion=="surprise"and .7 or 0;local happy=emotion=="relief"and 1 or 0
 face.LeftBrowLowerer=.8*f;face.RightBrowLowerer=.66*f;face.Corrugator=.45*f
 face.LeftInnerBrowRaiser=.66*clue+.30*f;face.RightInnerBrowRaiser=.55*clue+.25*f
 face.LeftOuterBrowRaiser=.22*clue;face.RightOuterBrowRaiser=.25*clue;face.LipPresser=.57*f
 face.LeftLipCornerDown=.45*f;face.RightLipCornerDown=.45*f;face.LeftLipCornerPuller=.66*happy;face.RightLipCornerPuller=.7*happy
 face.JawDrop=.20*clue+.10*f+.18*happy;face.LeftCheekRaiser=.35*happy;face.RightCheekRaiser=.35*happy
 face.EyesLookUp=math.clamp(gaze.Y*.32,-1,1);face.EyesLookLeft=math.clamp(-gaze.X*.33,0,1);face.EyesLookRight=math.clamp(gaze.X*.33,0,1)
 local q=t%3.05;local blink=q<.15 and math.sin(q/.15*math.pi)or 0;face.LeftEyeClosed=blink;face.RightEyeClosed=blink
end
local function feetFor(p,dir,clock,speed,which,h,off)
 local right=dir:Cross(V(0,1,0));local q=clock*math.max(.8,speed/1.85)+(which==1 and 0 or .5);local f=q-math.floor(q)
 local stride=math.min(.68,speed*.34);local step=0;local lift=0
 if speed>.25 then if f<.56 then step=stride*(1-2*f/.56)else local a=(f-.56)/.44;step=stride*(-1+2*ease(a));lift=.26*math.sin(math.pi*a)end end
 return off+V(p.X,floor+lift,p.Z)+right*(which==1 and -.51 or .51)+dir*(step+.04)
end
local activeStage="Terminal"
local function perform(Lp,Rp,Ld,Rd,Lh,Rh,ls,rs,clock,Lt,Lt2,Rt,Rt2,lw,rw,lean,emotion,gaze,beat)
 L:PivotTo(rootAt(Lp,Lh,O[activeStage],Ld));R:PivotTo(rootAt(Rp,Rh,O[activeStage],Rd))
 runR(rs>.30 and "walk"or "none",math.clamp(rs/2.6,.7,1.5))
 bodyRot(LJ.root,lean or 0,0,.025*math.sin(clock*3));bodyRot(LJ.neck,math.clamp(gaze.Y*.06,-.25,.25),math.clamp(gaze.X*.06,-.27,.27),0)
 bodyRot(RJ.waist,(lean or 0)*.7,0,0);bodyRot(RJ.neck,math.clamp(gaze.Y*.06,-.25,.25),math.clamp(gaze.X*.07,-.3,.3),0)
 if Lt and lw and lw>.48 and beat~=20 then
  local joint=(LJ.ra.Part0.CFrame*B[LJ.ra]).Position;local d=Lt-joint;local reach=L["Right Arm"].Size.Y;local w=phase(lw,.48,.96)
  if math.abs(d.Y)>reach-.06 then local dy=math.clamp(d.Y-math.sign(d.Y)*(reach-.06),-.38,.38)*w;Lh+=dy;L:PivotTo(rootAt(Lp,Lh,O[activeStage],Ld));joint=(LJ.ra.Part0.CFrame*B[LJ.ra]).Position;d=Lt-joint end
  local flat=V(d.X,0,d.Z);local dir=flat.Magnitude>.05 and flat.Unit or Ld
  local desired=math.sqrt(math.max(.04,reach*reach-math.min(reach-.02,math.abs(d.Y))^2));local diff=math.clamp(flat.Magnitude-desired,-1.10,1.10)*w
  Lp+=dir*diff;L:PivotTo(rootAt(Lp,Lh,O[activeStage],Ld))
 end
 local er=0
 if Lt then er=leadLimb(LJ.ra,L["Right Arm"],Lt,lw or 1)else armRest(LJ.ra,ls>.25 and .27*math.sin(clock*6.8)or 0)end
 if Lt2 then local e2=leadLimb(LJ.la,L["Left Arm"],Lt2,lw or 1);er=math.max(er,e2)else armRest(LJ.la,ls>.25 and -.27*math.sin(clock*6.8)or 0)end
 local lf=feetFor(Lp,Ld,clock,ls,1,Lh,O[activeStage]);local rf=feetFor(Lp,Ld,clock,ls,2,Lh,O[activeStage]);leadLimb(LJ.ll,L["Left Leg"],lf,1);leadLimb(LJ.rl,L["Right Leg"],rf,1)
 if Rt then pullT.CFrame=CF(Rt);pullIK.Weight=rw or 1 else pullIK.Weight=0 end
 if Rt2 then padT.CFrame=CF(Rt2);padIK.Weight=rw or 1 else padIK.Weight=0 end
 rFootT.CFrame=CF(feetFor(Rp,Rd,clock,rs,2,Rh,O[activeStage])+V(0,.4,0));lFootT.CFrame=CF(feetFor(Rp,Rd,clock,rs,1,Rh,O[activeStage])+V(0,.4,0));rFootIK.Weight=1;lFootIK.Weight=1
 nativeExpression(emotion,gaze,clock)
 S:SetAttribute("LeadShoulderCorrection",er);S:SetAttribute("LeadPalmError",Lt and (L["Right Arm"].CFrame:PointToWorldSpace(V(0,-1,0))-Lt).Magnitude or -1)
 local function boxDist(part,p)local a=part.CFrame:PointToObjectSpace(p);local h=part.Size*.5;return (a-V(math.clamp(a.X,-h.X,h.X),math.clamp(a.Y,-h.Y,h.Y),math.clamp(a.Z,-h.Z,h.Z))).Magnitude end
 S:SetAttribute("RivalGripSurfaceError",Rt and boxDist(R.RightHand,Rt)or -1)
end
local grades={Terminal={16.3,1.8,C(248,248,255)},Market={15.2,2.15,C(255,242,221)},Park={14.1,2.0,C(243,255,235)},Roof={16.8,2.15,C(255,239,230)},Canal={16.9,1.65,C(226,247,255)},Cabin={15.8,1.35,C(255,233,206)}}
local lastStage
local function dress(st,t)
 if st~=lastStage then local g=grades[st];Lighting.ClockTime=g[1];Lighting.Brightness=g[2];Lighting.TransitGrade.TintColor=g[3];for name,f in pairs(stage)do if name~="Terminal"then f.Parent=name==st and W or inactive end end;lastStage=st end
 for _,x in rigExtra do if x.stage==st then local b=x.base;local localX=b.X-O[st].X;if st~="Terminal"and math.abs(localX)>5 then b+=V(math.sign(localX)*3.2,0,0)end;local motion=x.idx==2 and 1 or .55;local p=b+V(math.sin(t*.36+x.idx)*2.1*motion,0,math.cos(t*.21+x.idx)*.72)
 x.m:PivotTo(CFrame.lookAt(p,p+V(math.cos(t*.36+x.idx),0,.3)));x.run("walk",.55)
 else x.run("none",1)end end
end
local ctx={}

local function block(i,u,t)
 local st=i<=4 and "Terminal"or i<=7 and "Market"or i<=10 and "Park"or i<=13 and "Roof"or i<=16 and "Canal"or i<=18 and "Terminal"or"Cabin"
 activeStage=st;local off=O[st];local Lp,Rp=pos2(-1.5,0),pos2(1.6,.55);local catp=pos2(0,1.5);local Ld,Rd=V(0,0,1),V(0,0,1);local catDir=V(0,0,1);local hL,hR=3.54,3.54;local ls,rs=0,0;local Lt,Lt2,Rt,Rt2;local lw,rw=1,1;local lean=0;local emotion="clue";local catRun=false;local crouch=false;local carried=false;local prop=off+V(0,3.2,2.0);local focus="gate";local ticketMode="mouth";local ticketLocal
 local function world(v)return off+v end
 local function walk(a,b,c,d,stU,enU)local q=phase(u,stU or 0,enU or 1);Lp=a:Lerp(b,q);Rp=c:Lerp(d,q);Ld=towards(a,b);Rd=towards(c,d);ls=(q>.015 and q<.985)and 2.4 or 0;rs=(q>.015 and q<.985)and 2.4 or 0 end
 local function cat(a,b,stU,enU)local q=phase(u,stU or 0,enU or 1);catp=a:Lerp(b,q);catDir=towards(a,b);catRun=q>.015 and q<.985 end
 local function chooseGate(g,center,begin)
  local w=wave(u,begin,begin+.045,.97,1.0);if w>0 then local z=center.Z;Lp=pos2(center.X-1.5,z-2.26);Rp=pos2(center.X+1.6,z-1.65);Ld=V(0,0,1);Rd=Ld;ls=0;rs=0
   Lt=world(V(center.X-2.53,3.54,z-.50));Rt2=world(V(center.X+2.53,3.54,z-.53));lw=w;rw=w;prop=world(V(center.X,3.55,z));focus="gate"
  end
  showGate(g,phase(u,begin+.045,math.min(1,begin+.16)),nil,u>=begin+.035)
 end
 if i==1 then local force=wave(u,.02,.16,.72,.94);local pull=wave(u,.10,.25,.77,.96);Lp=pos2(-1.5,.08+.10*force);Rp=pos2(1.61,.72-.07*pull);Lt=world(V(-2.52,3.59,2.20));Lt2=world(V(-.59,3.59,2.20));lw=force;Rt=world(V(.60,3.30,1.96));rw=pull;lean=-.10*force;emotion="strain";terminalGate(0,"PLATFORM 02","LOCKED",false);catp=V(-5.0,2.97,-3.8);ticketMode="counter";prop=world(V(.1,3.45,2.0));terminalTrain:PivotTo(train0+V(phase(u,0,.9)*2.6,0,0))
 elseif i==2 then Lp=pos2(-1.5,.08);Rp=pos2(1.61,.72);Lt=world(V(-2.53,3.49,1.68));Rt2=world(V(2.53,3.49,1.62));lw=wave(u,0,.20,.6,.80);rw=wave(u,.18,.35,.78,.94);emotion="strain";catp=V(-5.0,2.97,-3.8);ticketMode="counter";terminalGate(0,"AGREE ON A DESTINATION","DIFFERENT",false);prop=world(V(0,7.8,2));terminalTrain:PivotTo(train0+V(2.6,0,0))
 elseif i==3 then Lp=pos2(-1.5,-.1);Rp=pos2(1.61,.60);cat(V(-5.0,2.97,-3.8),V(-1.2,floor,1.4),.16,.84);catp+=V(0,.55*math.sin(math.pi*phase(u,.16,.84)),0);ticketMode="mouth";Ld=towards(Lp,catp);Rd=towards(Rp,catp);emotion="surprise";terminalGate(phase(u,.65,.93),"MARKET SHORTCUT","OTHER PARTY",u>.64);prop=world(catp+V(0,.7,0));focus="cat"
 elseif i==4 then Lp=pos2(-1.5,.08);Rp=pos2(1.61,.72);Lt=world(V(-2.53,3.49,1.68));Rt2=world(V(2.53,3.49,1.62));lw=wave(u,.05,.25,.72,.90);rw=wave(u,.02,.20,.72,.90);emotion="relief";terminalGate(phase(u,.64,.94),"MARKET","MATCHED",u>.42);cat(V(-1.2,floor,1.4),V(-.75,floor,4.5),.10,.94);prop=world(V(0,3.55,2));ticketMode="mouth"
 elseif i==5 then walk(pos2(-2.8,-1.9),pos2(-1.40,-.50),pos2(1.8,-2.0),pos2(.95,-.5),.04,.91);cat(pos2(-.8,-.4),pos2(.2,1.7),.10,.94);crouch=u>.36 and u<.78;local cz=-.6+phase(u,0,1)*2.0;moveModel(Cart,V(0,0,cz),off);prop=world(V(0,1.7,cz));focus="cart";emotion="fear";showGate(Market.ShortcutGate,0)
 elseif i==6 then walk(pos2(-1.4,-.5),pos2(-.91,-.55),pos2(.95,-.5),pos2(.94,-.52),0,.22);local cz=1.4+.20*phase(u,0,.30);moveModel(Cart,V(0,0,cz),off);Ld=towards(Lp,V(-.67,0,cz-1.28));Rd=towards(Rp,V(.67,0,cz-1.28));Lt=world(V(-.67,2.52,cz-1.28));Rt=world(V(.67,2.52,cz-1.28));lw=wave(u,.04,.26,.82,1);rw=wave(u,.01,.22,.82,1);lean=-.12*lw;emotion="strain";for j,f in ipairs(fruit0)do f.q.CFrame=f.cf+V((j%2==0 and 1 or -1)*phase(u,0,.62)*1.3,0,phase(u,0,.62)*(1.5+j*.25))end;cat(pos2(.2,1.7),pos2(3.7,4.3,1.0),.38,.96);prop=world(V(0,2.52,cz-1.28));focus="cart"
 elseif i==7 then walk(pos2(-.91,-.55),pos2(2.23,3.6),pos2(.94,-.52),pos2(5.16,3.6),0,.42);moveModel(Cart,V(0,0,1.60),off);local lift=wave(u,.34,.48,.68,.84)*.95;moveModel(Basket,V(3.7,lift,4.3),off);catp=V(3.7,.78+lift,4.3);if u>.59 then cat(pos2(3.7,4.3,.78+lift),pos2(0,7.6),.59,.92);catp+=V(0,.72*math.sin(math.pi*phase(u,.59,.92)),0)end
 if u>.34 and u<.77 then Lp=pos2(2.25,3.6);Rp=pos2(5.15,3.6);Ld=towards(Lp,catp);Rd=towards(Rp,catp);ls=0;rs=0;Lt=world(V(3.0,1.33+lift,4.3));Rt=world(V(4.4,1.33+lift,4.3));lw=wave(u,.34,.45,.68,.77);rw=lw;hL=3.18;hR=3.18 end
 if u>.75 then walk(pos2(2.25,3.6),pos2(-1.50,6.04),pos2(5.15,3.6),pos2(1.61,6.65),.75,.88);chooseGate(Market.ShortcutGate,V(0,0,8.3),.86)end;prop=world(V(3.7,1.22+lift,4.3));focus="basket";emotion="surprise"
 elseif i==8 then walk(pos2(-6,-2.8),pos2(-4.45,1.55),pos2(-7.3,-2.5),pos2(-5.15,3.15),.08,.90);cat(pos2(-4.0,-1.8),V(.10,1.64,2),.11,.88);catp+=V(0,.42*math.sin(math.pi*phase(u,.11,.88)),0);emotion="fear";prop=world(V(.1,1.64,2));focus="fountain";showGate(Park.ShortcutGate,0)
 elseif i==9 then Lp=pos2(-4.45,1.55);Rp=pos2(-4.85,2.95);Ld=towards(Lp,V(0,0,2));Rd=towards(Rp,V(-2,0,2));hL=3.03;hR=2.75;lean=-.18*wave(u,.04,.20,.48,.64);catp=V(.10,1.64,2);local bx=-4.60+phase(u,.28,.78)*2.43;moveModel(Plank,V(bx,.56,1.90),off,CFrame.Angles(0,0,.16*(1-phase(u,.28,.78))));Lt=world(V(bx-2.05,1.74,1.9));Rt2=world(V(bx-1.85,1.74,2.24));lw=wave(u,.52,.76,.94,1);rw=wave(u,.47,.72,.94,1);emotion="strain";prop=world(V(bx,1.74,1.9));focus="plank"
 elseif i==10 then Lp=pos2(-4.45,1.55);Rp=pos2(-5.15,3.15);Ld=towards(Lp,V(0,0,2));Rd=towards(Rp,V(-1,0,2));moveModel(Plank,V(-2.17,.56,1.90),off);Lt=world(V(-4.22,1.74,1.9));lw=wave(u,0,.05,.52,.66);hL=3.03;cat(V(.10,1.72,1.90),V(-4.3,1.72,1.90),.04,.58);if u>.60 then cat(V(-4.3,floor,1.9),pos2(0,7.6),.61,.96)end;catDir=towards(V(.1,0,2),catp);ticketMode=u<.56 and "mouth"or "wind";ticketLocal=V(-3.2+phase(u,.56,1)*3.1,1.35+phase(u,.56,1)*3.5,2+phase(u,.56,1)*5.1)
 if u>.68 then walk(pos2(-4.45,1.55),pos2(-1.50,6.14),pos2(-5.15,3.15),pos2(1.61,6.75),.68,.90);chooseGate(Park.ShortcutGate,V(0,0,8.4),.88)end;emotion="surprise";prop=world(ticketLocal);focus="ticket"

 elseif i==11 then walk(pos2(-2.2,-.9),pos2(-1.10,.60),pos2(1.65,-.65),pos2(1.6,.70),.04,.80);cat(pos2(-.5,-.3),pos2(.6,1.46),.03,.48);ticketMode="vane";Rotor:PivotTo(basePivot[Rotor]*CFrame.Angles(0,0,t*.56));prop=Rotor:GetPivot().Position;focus="vane";emotion="surprise";showGate(Roof.ShortcutGate,0)
 elseif i==12 then Lp=pos2(-1.10,.60);Rp=pos2(1.60,.70);Ld=towards(Lp,V(0,0,2));Rd=towards(Rp,V(.6,0,1.46));catp=pos2(.6,1.46);ticketMode="vane";Rotor:PivotTo(basePivot[Rotor]*CFrame.Angles(0,0,t*.56));local tip=(Rotor:GetPivot()*CF(0,2.37,0)).Position;Lt=tip+V(-.05,-.23,-.18);lw=wave(u,.06,.23,.65,.83)*.45;Rt2=world(catp+V(.20,.80,0));rw=wave(u,.20,.39,.85,1);hR=3.0;emotion="strain";prop=tip;focus="vane"
 elseif i==13 then Lp=pos2(-1.10,.60);Rp=pos2(1.60,.70);Ld=towards(Lp,V(0,0,2));Rd=Ld;catp=pos2(.60,1.46);local an=math.pi+(1-phase(u,.02,.44))*.80;Rotor:PivotTo(basePivot[Rotor]*CFrame.Angles(0,0,an));local tip=(Rotor:GetPivot()*CF(0,2.37,0)).Position;ticketMode=u<.46 and "vane"or"hand";Lt=tip;lw=wave(u,.20,.43,.61,.69);if u>.46 then Lt=world(V(-.42,3.75,1.65));lw=wave(u,.43,.56,.76,.86);ticketLocal=V(-.42,3.75,1.65)end;emotion="clue";prop=u>.46 and world(ticketLocal)or tip;focus="ticket"
 if u>.70 then cat(pos2(.6,1.46),pos2(0,7.70),.70,.99);walk(pos2(-1.1,.6),pos2(-1.50,6.25),pos2(1.6,.7),pos2(1.61,6.85),.70,.91);chooseGate(Roof.ShortcutGate,V(0,0,8.50),.90);ticketMode="hand"end
 elseif i==14 then walk(pos2(-6.5,-.8),pos2(-5.0,2.0),pos2(-8.1,-.40),pos2(-6.5,2.8),.04,.88);cat(V(-3.8,1.5,2.0),V(-.45,1.67,2.2),.05,.65);catp+=V(0,.32*math.sin(math.pi*phase(u,.05,.65)),0);moveModel(Crate,V(1.10,0,4.4),off);ticketMode="hand";emotion="fear";prop=world(V(0,1.5,2.0));focus="bridge";showGate(Canal.ShortcutGate,0);rod(Rope,world(V(-4.3,1.15,4.4)),world(V(.45,1.1,4.4)))
 elseif i==15 then Lp=pos2(-5.0,4.05);Rp=pos2(-6.5,4.83);Ld=towards(Lp,V(0,0,4.4));Rd=Ld;local x=1.1-4.82*phase(u,.22,.86);moveModel(Crate,V(x,.035*math.sin(t*2.4),4.4),off);cat(V(-.45,1.67,2.2),V(x,.83,4.4),0,.22);catp+=V(0,.48*math.sin(math.pi*phase(u,0,.22)),0);if u>.22 then catp=V(x,.83,4.4);catRun=false end;Lt=world(V(-3.90,2.60,4.36));Rt=world(V(-5.10,2.58,4.52));lw=wave(u,.11,.26,.90,1);rw=lw;rod(Rope,world(V(x-.65,1.08,4.4)),Lt);emotion="strain";ticketMode="hand";prop=world(V(x,.94,4.4));focus="crate"

 elseif i==16 then Lp=pos2(-5.0,4.05);Rp=pos2(-6.5,4.83);moveModel(Crate,V(-3.72,0,4.4),off);rod(Rope,world(V(-4.37,1.08,4.4)),world(V(-4.45,1.1,4.4)));cat(V(-3.72,.89,4.4),V(-6.35,2.70,5.43),.10,.44);carried=u>.44;Rt=world(V(-6.60,3.12,5.43));Rt2=world(V(-6.05,3.12,5.42));rw=wave(u,.24,.43,.74,.88);hR=3.28;emotion="relief";ticketMode="hand"
 if u>.62 then walk(pos2(-5,4.05),pos2(-8.50,6.24),pos2(-6.5,4.83),pos2(-5.4,6.85),.62,.90);catp=V(Rp.X,2.68,Rp.Z+.76);Rt=world(catp+V(-.22,.46,.02));Rt2=world(catp+V(.22,.46,.02));rw=1;carried=true;chooseGate(Canal.ShortcutGate,V(-7,0,8.50),.89);Rt=world(catp+V(-.22,.46,.015))end;prop=world(catp);focus="cat"
 elseif i==17 then walk(pos2(-1.5,4.1),pos2(-1.2,7.8),pos2(1.55,4.15),pos2(1.62,7.8),.05,.88);catp=V(Rp.X,2.69,Rp.Z+.80);Rt=world(catp+V(-.23,.46,0));Rt2=world(catp+V(.23,.46,0));rw=1;carried=true;ticketMode="hand";emotion="fear";terminalGate(1,"PLATFORM 02","MATCHED",true);terminalTrain:PivotTo(train0+V(2.6+phase(u,.14,1)*3.0,0,0));Conductor:PivotTo(CFrame.lookAt(V(3.1,3.30,10.0),V(0,3.30,7.8)));prop=world(V(3.0,4.0,10.4));focus="train"
 elseif i==18 then Lp=pos2(-1.2,7.8);Rp=pos2(1.62,7.8);Ld=towards(Lp,V(3.1,0,10.0));Rd=towards(Rp,V(3.1,0,10.0));catp=V(Rp.X,2.69,Rp.Z+.80);Rt=world(catp+V(-.23,.46,0));Rt2=world(catp+V(.23,.46,0));rw=1;carried=true;ticketMode="hand";Lt=world(V(-.66,4.85,8.65));lw=wave(u,.04,.23,.78,.96);ticketLocal=V(-.66,4.85,8.65);emotion="clue";terminalTrain:PivotTo(train0+V(5.6+.5*phase(u,0,.36),0,0));Conductor:PivotTo(CFrame.lookAt(V(3.1,3.30,10.0),V(0,3.30,7.8)));terminalGate(1,"PLATFORM 02","BOARDING",true);prop=world(V(3.1,4.5,10.0));focus="conductor"
 elseif i==19 then Lp=pos2(-1.7,1.55);Rp=pos2(1.6,1.55);Ld=towards(Lp,V(0,0,4.4));Rd=towards(Rp,V(0,0,4.4));Conductor:PivotTo(CFrame.lookAt(off+V(0,3.30,4.55),off+V(0,3.30,1.6)));cat(V(1.6,2.6,2.15),V(0,2.65,3.55),.14,.65);catp+=V(0,.56*math.sin(math.pi*phase(u,.14,.65)),0);Rt=world(catp+V(.21,.10,0));rw=wave(u,0,.05,.28,.44);carried=u>.65;if carried then catDir=V(0,0,-1)end;ticketMode="hand";ticketLocal=V(-.83,3.68,2.25);Lt=world(ticketLocal);lw=1;emotion="relief";prop=world(catp);focus="cat"
 else walk(pos2(-1.7,1.55),pos2(-3.55,3.65),pos2(1.6,1.55),pos2(3.55,3.65),.04,.55);if u>.55 then Ld=V(0,0,-1);Rd=Ld;hL=2.86;hR=2.86;ls=0;rs=0 end;catp=V(0,2.65,3.55);catDir=V(0,0,-1);carried=true;Conductor:PivotTo(CFrame.lookAt(off+V(0,3.3,4.55),off+V(0,3.3,1.6)));ticketMode="hand";Lt=world(V(Lp.X+.45,2.82,Lp.Z+.30));lw=.8;emotion="relief";prop=world(V(0,3.30,4.55));focus="conductor"
 end
 dress(st,t)
 if st=="Park"then for j,w in ipairs(fountainDrops)do w.q.Position=w.p+V(0,.19*math.sin(t*5+j),0)end end
 if st=="Roof"then Roof.WindmillA:PivotTo(basePivot[Roof.WindmillA]*CFrame.Angles(0,0,t*.72));Roof.WindmillB:PivotTo(basePivot[Roof.WindmillB]*CFrame.Angles(0,0,-t*.52))end
 if st=="Terminal"then local count=math.max(0,90-math.floor(t));local txt=E.TerminalArchitecture.DepartureCountdown.Display.Text;txt.Text=string.format("LAST TRAIN   %02d",count)end
 local gaze=catp-Lp;perform(Lp,Rp,Ld,Rd,hL,hR,ls,rs,t,Lt,Lt2,Rt,Rt2,lw,rw,lean,emotion,gaze,i)
 if i==15 then local palm=L["Right Arm"].CFrame:PointToWorldSpace(V(0,-.99,0));rod(Rope,Crate:GetPivot().Position+V(-.65,1.08,0),palm)end
 local catCF=catPose(world(catp),catDir,t,catRun,crouch,false,carried)
 if i==18 then cRT.CFrame=CF(V(3.10,3.44,9.29));cRight.Weight=wave(u,.08,.22,.42,.54);cLeft.Weight=0 elseif i>=19 then local wt=i==20 and 1 or phase(u,.32,.66);cRT.CFrame=CF(catCF.Position+V(-.20,.46,.05));cLT.CFrame=CF(catCF.Position+V(.20,.46,.05));cRight.Weight=wt;cLeft.Weight=wt else cRight.Weight=0;cLeft.Weight=0 end
 if i==3 and u>.52 then local a=E.Commuters:FindFirstChild("Passenger1");local b=E.Commuters:FindFirstChild("Passenger2");if a then a:PivotTo(CFrame.lookAt(V(-4.10,3.25,2.9),V(-4.10,3.25,4.5)))end;if b then b:PivotTo(CFrame.lookAt(V(3.75,3.25,2.90),V(3.75,3.25,4.5)))end end
 if ticketMode=="counter"then ticketPose(CF(V(-5.0,3.11,-3.8))*CFrame.Angles(0,0,.05))
 elseif ticketMode=="mouth"then ticketPose(catCF*CF(0,.74,.84)*CFrame.Angles(.15,0,0))
 elseif ticketMode=="wind"then ticketPose(CF(world(ticketLocal))*CFrame.Angles(t*2,t*.9,t*.7))
 elseif ticketMode=="vane"then ticketPose(Rotor:GetPivot()*CF(0,2.37,-.12)*CFrame.Angles(math.pi/2,0,0))
 else local hp=L["Right Arm"].CFrame:PointToWorldSpace(V(0,-.98,0));ticketPose(CF(hp+V(0,.02,.12))*CFrame.Angles(math.pi/2,0,0))end
 showCarriage(i==18,i==18 and phase(u,.48,.79)or 0,i==18 and u>.32);ctx.st=st;ctx.off=off;ctx.L=world(Lp+V(0,3.50-floor,0));ctx.R=world(Rp+V(0,3.50-floor,0));ctx.cat=catCF.Position+V(0,.55,0);ctx.prop=prop;ctx.focus=focus;ctx.i=i;ctx.t=t;ctx.u=u;ctx.ticket=Ticket:GetPivot().Position
end

local function cameraShot(t)
 local s=SHOTS[1];for _,q in ipairs(SHOTS)do if t>=q.a then s=q else break end end;local u=phase(t,s.a,s.b);local m=s.mode;local a,b=ctx.L,ctx.R;local center=(a+b)*.5;local prop=ctx.prop;local kitten=ctx.cat;local at,eye,fov;local k=ctx.i
 if m=="establish"then at=center:Lerp(prop,.30)+V(0,.8,0);eye=at+V(-9.5,8.0,-10.5):Lerp(V(-8.7,7.5,-9.8),u);fov=59
 elseif m=="front"then at=center+V(0,.58,.12);eye=at+V(-2.2,1.85,6.9):Lerp(V(-1.8,1.70,6.3),u);fov=60
 elseif m=="reverse"then at=center:Lerp(prop,.25)+V(0,.55,0);eye=at+V(5.7,2.1,5.6):Lerp(V(5.3,1.9,5.1),u);fov=62
 elseif m=="side"then at=center:Lerp(prop,.26)+V(0,.10,0);eye=at+V(-7.2,1.3,-2.4):Lerp(V(-6.7,1.3,-2.1),u);fov=60
 elseif m=="lead"then at=H.Position+V(0,.07,0);eye=at+H.CFrame.LookVector*(3.45-.30*u)+H.CFrame.RightVector*.17+V(0,.12,0);fov=54
 elseif m=="rival"then at=RH.Position+V(0,.06,0);eye=at+RH.CFrame.LookVector*(3.3-.30*u)+RH.CFrame.RightVector*.12+V(0,.16,0);fov=55
 elseif m=="cat"then at=kitten+V(0,.06,0);eye=at+V(-1.45,1.08,2.50):Lerp(V(-1.21,.88,2.09),u);fov=57
 elseif m=="catwide"then at=kitten:Lerp(center,.22)+V(0,.23,0);eye=at+V(4.1,2.48,-4.7);fov=62
 elseif m=="prop"then at=prop;eye=at+V(-2.85,1.35,3.75):Lerp(V(-2.30,1.25,3.2),u);fov=61
 elseif m=="contact"then at=prop:Lerp(center,.15);eye=at+V(4.75,2.65,-2.30):Lerp(V(4.25,2.35,-1.95),u);fov=65
 elseif m=="hands"then at=prop:Lerp(center,.05);eye=at+V(-2.45,.88,2.85):Lerp(V(-2.20,.73,2.55),u);fov=58
 elseif m=="high"then at=center:Lerp(prop,.40);eye=at+V(6.1,8.5,-4.3);fov=60
 elseif m=="ots"then at=prop:Lerp(kitten,.15)+V(0,.12,0);eye=a+V(-1.1,2.20,-3.10);if (eye-at).Magnitude<2.15 then eye=at+V(-2.8,2.0,-4.5)end;fov=60
 elseif m=="track"then at=center:Lerp(kitten,.20)+V(0,.46,0);eye=at+V(-6.8,1.6,-1.95):Lerp(V(-5.85,1.5,-1.5),u);fov=57
 elseif m=="low"then at=center:Lerp(prop,.32)-V(0,1.2,0);eye=at+V(3.35,-.40,4.7);fov=60
 elseif m=="ticket"then at=ctx.ticket;eye=at+V(1.30,.78,2.40):Lerp(V(1.15,.68,2.15),u);fov=56
 elseif m=="sign"then if ctx.st=="Terminal"then at=V(0,7.78,2);eye=at+V(0,.25,-8.0):Lerp(V(0,.2,-7.3),u)else local g=stage[ctx.st]:FindFirstChild("ShortcutGate");at=g and g.Destination.Position or prop;eye=at+V(0,.25,-7.9):Lerp(V(0,.2,-7.2),u)end;fov=56
 elseif m=="conductor"then at=CH.Position+V(0,.05,0);eye=at+CH.CFrame.LookVector*(3.4-.3*u)+V(.15,.18,0);fov=55
 elseif m=="train"then at=prop:Lerp(center,.15)+V(0,.8,0);eye=at+V(8.4,4.0,-7.5);fov=59
 elseif m=="payoff"then at=center+V(0,.45,0);eye=ctx.off+V(0,5.35,-7.6):Lerp(ctx.off+V(0,5.0,-5.8),u);fov=64
 else at=center:Lerp(prop,.20);eye=at+V(7.2,4.1,-7.3);fov=59 end
 if k<=4 then
  if m=="establish"then at=V(0,4.25,1.05);eye=V(-5.3,6.10,-8.1):Lerp(V(-4.8,5.80,-7.8),u);fov=62
  elseif m=="front"then at=V(.03,3.95,1.14);eye=V(-2.95,5.35,7.65):Lerp(V(-2.34,5.14,6.54),u);fov=61
  elseif m=="contact"then at=V(.85,3.58,1.33);eye=V(4.2,5.65,1.38);fov=62
  elseif m=="hands"then at=V(-.63,3.41,2.06);eye=V(-1.80,3.78,4.30);fov=66
  elseif m=="reverse"then at=V(.14,4.20,1.06);eye=V(3.35,5.12,5.85);fov=62 end
 end
 -- Set-specific landmarks and contact sightlines, never default horizon-only frame.
 if m=="establish"then
  if ctx.st=="Market"then at=ctx.off+V(0,3.3,.4);eye=ctx.off+V(-8.0,5.7,7.6);fov=64
  elseif ctx.st=="Park"then at=ctx.off+V(-1.0,2.6,1.6);eye=ctx.off+V(8.5,6.0,-7.5);fov=65
  elseif ctx.st=="Roof"then at=ctx.off+V(0,3.7,2.7);eye=ctx.off+V(8.0,6.4,-8.0);fov=64
  elseif ctx.st=="Canal"then at=ctx.off+V(-1.7,2.4,2.2);eye=ctx.off+V(-10.5,6.4,-7.6);fov=64 end
 end
 if k==1 and m=="sign"then at=E.TerminalArchitecture.DepartureCountdown.Position;eye=at+V(0,.12,-4.8);fov=62 end
 if k==3 and (m=="cat"or m=="ticket")then at=m=="cat"and kitten or ctx.ticket;eye=at+V(-1.65,.55,2.7);fov=60 end
 if k==6 and (m=="contact"or m=="hands")then at=prop+V(0,.30,0);eye=at+V(-2.95,3.15,4.30);fov=66 end
 if k==7 and m=="prop"then at=prop;eye=at+V(1.5,1.45,3.6);fov=58 end
 if k==9 and (m=="contact"or m=="hands")then at=prop+V(0,.42,0);eye=at+V(2.4,3.60,-3.3);fov=68 end
 if k==13 and m=="ticket" and ctx.u<.46 then at=ctx.ticket;eye=at+V(-2.5,1.05,3.0);fov=56 end
 if ctx.st=="Roof"and m=="rival"then at=RH.Position+V(0,.05,0);local dir=RH.CFrame.LookVector;local side=dir.X>=0 and 1 or -1;eye=at+V(side*2.85,.26,math.min(.95,math.max(-.70,dir.Z*1.20)));fov=59 end
 if ctx.st=="Roof"and m=="lead"then at=H.Position+V(0,.05,0);local dir=H.CFrame.LookVector;local side=dir.X>=0 and 1 or -1;eye=at+V(side*2.85,.26,math.min(.95,math.max(-.70,dir.Z*1.20)));fov=59 end
 if ctx.st=="Roof"and(m=="cat"or m=="catwide")then at=kitten;eye=at+V(-2.75,1.10,-.82);fov=60 end
 if ctx.st=="Roof"and(m=="hands"or m=="contact")then at=prop;eye=at+V(-3.0,1.15,-3.3);fov=61 end
 if ctx.st=="Roof"and m=="ticket"then at=ctx.ticket;eye=at+V(-2.30,1.15,-.65);fov=60 end
 if ctx.st=="Roof" and m=="prop"then at=Rotor:GetPivot().Position-V(0,.45,0);eye=at+V(-3.5,1.6,-5.7);fov=63 end
 if ctx.st=="Canal" and (m=="contact"or m=="hands"or m=="prop")then at=prop:Lerp(center,.20)+V(0,.38,0);eye=at+V(-2.95,5.10,3.75);fov=65 end
 if ctx.st=="Cabin" and (m=="cat"or m=="catwide")then at=kitten;eye=at+((k==20 or ctx.u>.65)and V(.9,1.10,-2.75)or V(2.4,1.25,1.3));fov=60 end
 if m=="conductor"then at=CH.Position+V(0,.02,0);eye=at+CH.CFrame.LookVector*3.95+V(.32,.10,0);fov=57 end
 if ctx.st=="Terminal"and k>=17 then
 if m=="establish" or m=="train"then at=V(1.5,4.20,8.45);eye=V(-8.2,5.8,6.45);fov=66
 elseif m=="front"or m=="reverse"then at=center+V(0,.5,0);eye=at+V(-4.8,2.0,2.5);fov=63
 end
 if k==18 and m=="reverse"then at=portal:GetPivot().Position;eye=at+V(-3.10,1.36,-4.8);fov=62 end
 if eye.Z>10.10 then eye=V(eye.X,eye.Y,10.10)end
end
if ctx.st=="Cabin"and m=="rival"then at=RH.Position+V(0,.05,0);eye=at+V(1.35,.28,2.55);fov=59 end
if ctx.st=="Cabin" then local q=eye-ctx.off;eye=ctx.off+V(math.clamp(q.X,-5.4,5.4),math.clamp(q.Y,1.05,6.25),math.clamp(q.Z,-12.5,12.5))end
 if eye.Y<.78 then eye=V(eye.X,.78,eye.Z)end
 cam.CameraType=Enum.CameraType.Scriptable;cam.CFrame=CFrame.lookAt(eye,at);cam.FieldOfView=fov
 local dof=Lighting.TransitLens;dof.FocusDistance=(eye-at).Magnitude;local close=m=="cat"or m=="lead"or m=="rival"or m=="ticket"or m=="hands"or m=="conductor";dof.InFocusRadius=close and 3.6 or 15;dof.FarIntensity=close and .17 or .06;dof.NearIntensity=.025
 S:SetAttribute("Shot",s.name);S:SetAttribute("Stage",ctx.st);S:SetAttribute("Beat",ctx.i)
end
local function scene(t)
 local i=1;for n,b in ipairs(BEATS)do if t>=b.a then i=n else break end end;local b=BEATS[i];local u=math.clamp((t-b.a)/(b.b-b.a),0,1);block(i,u,t);cameraShot(t)
end
local gui=Instance.new("ScreenGui",player.PlayerGui);gui.Name="UmbrellaPreview";gui.IgnoreGuiInset=true;gui.ResetOnSpawn=false
local button=Instance.new("TextButton",gui);button.Name="PlayStory";button.Size=UDim2.fromOffset(230,44);button.Position=UDim2.fromScale(.5,.94);button.AnchorPoint=Vector2.new(.5,1);button.BackgroundColor3=C(22,32,50);button.TextColor3=C(244,244,235);button.Font=Enum.Font.GothamBold;button.TextSize=17;button.Text="Play The Door for Two"
local start,ended;local perf={n=0,sum=0,max=0,bad=0};button.Activated:Connect(function()start=nil;ended=false;S:SetAttribute("Start",true);S:SetAttribute("Finished",false);button.Visible=false end)
S:SetAttribute("DirectorReady",true)
Run:BindToRenderStep("Episode05Director",Enum.RenderPriority.Camera.Value+1,function(dt)
 if S:GetAttribute("Start")and not start then start=os.clock();button.Visible=false end
 local finish=tonumber(S:GetAttribute("EndOffset"))or D;local t=start and math.min(finish,os.clock()-start+(tonumber(S:GetAttribute("StartOffset"))or 0))or tonumber(S:GetAttribute("PreviewTime"))or 0
 S:SetAttribute("StoryTime",t);if start and not ended then perf.n+=1;perf.sum+=dt;perf.max=math.max(dt,perf.max);if dt>.05 then perf.bad+=1 end end
 scene(t)
 if start and t>=finish and not ended then ended=true;S:SetAttribute("Finished",true);S:SetAttribute("Stats",string.format("frames=%d avgFPS=%.2f maxFrame=%.3f lag=%d",perf.n,perf.n/math.max(perf.sum,.1),perf.max,perf.bad));button.Visible=not S:GetAttribute("Recording");print(S:GetAttribute("Stats"))end
end)

