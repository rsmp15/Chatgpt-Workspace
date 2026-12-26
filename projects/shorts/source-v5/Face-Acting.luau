-- Native, skinned dynamic-head controls. Expressions follow the action, never audio.
local neck=lead.Torso:WaitForChild("Neck");local origNeck=neck.C0
local F=friend:WaitForChild("PerformanceHead"):WaitForChild("FaceControls")
local function beat(t,a,b,holdOut)
 return math.clamp((t-a)/.21,0,1)*math.clamp((b-t)/(holdOut or .30),0,1)
end
local function facial(ctrl,t,fr)
 local u=t-(fr and .18 or 0)
 local curiosity=math.max(beat(u,2.75,4.85),beat(u,6.25,8.05))
 local surprise=math.max(beat(u,.2,2.2),beat(u,9.2,11.4),beat(u,12.2,14.7),beat(u,27.7,31.2))
 local worry=math.max(beat(u,15.1,17.95),beat(u,18.15,19.8))
 local relief=math.max(beat(u,4.35,6.22)*(fr and 1 or .25),beat(u,21.7,25.7),beat(u,25.15,26.5))
 local gaze=math.max(beat(u,.15,2.2),beat(u,10.25,14.8),beat(u,17.75,21.6),beat(u,27.35,31.6))
 local blink=0;for _,b in {2.67,5.7,8.11,13.88,16.59,22.55,25.85,29.86} do local dt=u-b;blink=math.max(blink,math.clamp(math.min(dt/.065,(.155-dt)/.09),0,1))end
 ctrl.LeftEyeClosed=blink;ctrl.RightEyeClosed=blink
 ctrl.EyesLookUp=.72*gaze;ctrl.EyesLookDown=.47*curiosity;ctrl.EyesLookLeft=(fr and .46 or .10)*(1-gaze);ctrl.EyesLookRight=(fr and .06 or .37)*beat(u,17.9,22)
 ctrl.LeftOuterBrowRaiser=.61*surprise+.35*curiosity;ctrl.RightOuterBrowRaiser=.64*surprise+.09*curiosity
 ctrl.LeftInnerBrowRaiser=.28*surprise+.63*worry;ctrl.RightInnerBrowRaiser=.26*surprise+.61*worry
 ctrl.LeftEyeUpperLidRaiser=.68*surprise+.28*worry;ctrl.RightEyeUpperLidRaiser=.7*surprise+.28*worry
 ctrl.LeftBrowLowerer=.16*curiosity;ctrl.RightBrowLowerer=.3*curiosity
 ctrl.JawDrop=.44*surprise+.17*worry
 ctrl.Funneler=.33*surprise;ctrl.LeftLipCornerPuller=.08+.55*relief;ctrl.RightLipCornerPuller=.10+.61*relief
 ctrl.LeftLipCornerDown=.46*worry;ctrl.RightLipCornerDown=.40*worry;ctrl.LeftCheekRaiser=.38*relief;ctrl.RightCheekRaiser=.41*relief
end
local function face(t)
 facial(F,t,true)
 local up=math.max(beat(t,.2,2.25),beat(t,9.3,14.5),beat(t,17.9,21.95),beat(t,27.55,31.3))
 local curious=math.max(beat(t,2.8,4.85),beat(t,6.3,8.2))
 local friendLook=beat(t,4.5,6.2)+beat(t,14.6,16.4)
 local relief=beat(t,22.1,25.75);local peck=beat(t,25.95,27.3)
 -- Retain the exact source's printed eyes/mouth, and do not draw new features over them.
 -- Original R6 neck basis: multiply in body space to keep eyelines anatomical.
 local pitch=11*up-8*curious-4*peck+2*math.sin(t*5)*relief
 local yaw=12*friendLook-9*beat(t,18.1,22.2)
 local roll=4*curious-3.2*beat(t,15.1,17.8)
 neck.C0=CFrame.new(origNeck.Position)*CFrame.Angles(math.rad(pitch),math.rad(yaw),math.rad(roll))*origNeck.Rotation
end

