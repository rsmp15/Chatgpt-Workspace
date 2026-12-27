import pathlib,json
P=pathlib.Path(__file__).parent;tl=json.loads((P/'timeline-episode06.json').read_text())
bc=json.loads((P/'capture-a.json').read_text());q=bc[:3]
# capture setup after Play, then representative frames with actual key beats.
wanted=[(1,'widefront'),(1,'prop'),(3,'hands'),(5,'contact'),(6,'side'),(8,'contact'),(10,'contact'),(11,'prop'),(12,'contact'),(14,'contact'),(15,'side'),(16,'hands'),(18,'widefront'),(19,'prop'),(20,'cart')]
for n,(i,m)in enumerate(wanted):
 s=next(x for x in tl['shots']if x['beat']==i and x['mode']==m);t=(s['a']+s['b'])/2
 c=f'local s=workspace.GravityUmbrella;s:SetAttribute("PreviewTime",{t:.5f});task.wait(.5);return {{shot=s:GetAttribute("Shot"),beat=s:GetAttribute("Beat"),stage=s:GetAttribute("Stage"),leadPalm=s:GetAttribute("LeadPalmError"),leadShoulder=s:GetAttribute("LeadShoulderCorrection"),rivalGrip=s:GetAttribute("RivalGripSurfaceError")}}'
 q.append(dict(name='execute_luau',arguments=dict(datamodel_type='Client',code=c)))
 q.append(dict(name='screen_capture',arguments=dict(datamodel_type='Client',capture_id=f'e06-{i}-{m}'),image_path=str(P/f'e06-pre-{n+1:02}.jpg')))
q.append(dict(name='get_console_output',arguments=dict(datamodel_type='Client')))
(P/'preflight-e06.json').write_text(json.dumps(q))
print('preflight',len(wanted),'frames')

