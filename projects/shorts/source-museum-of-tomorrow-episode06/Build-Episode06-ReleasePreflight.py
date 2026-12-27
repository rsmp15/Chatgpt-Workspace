import json,pathlib
P=pathlib.Path(__file__).parent;T=json.loads((P/'timeline-episode06.json').read_text())
R=json.loads((P/'release-patch-ranges.json').read_text())
q=json.loads((P/'preflight-e06.json').read_text())[:2]
for lab,rs in R.items():
 for n,(a,b) in enumerate(rs):
  t=(a+b)*.5
  q.append(dict(name='execute_luau',arguments=dict(datamodel_type='Client',code=f'local s=workspace.GravityUmbrella;s:SetAttribute("PreviewTime",{t:.5f});task.wait(.4);return {{shot=s:GetAttribute("Shot"),beat=s:GetAttribute("Beat")}}')))
  q.append(dict(name='screen_capture',arguments=dict(datamodel_type='Client',capture_id=f'e06-release-{lab}-{n}'),image_path=str(P/f'e06-release-{lab}-{n}.jpg')))
q.append(dict(name='get_console_output',arguments=dict(datamodel_type='Client')))
(P/'preflight-release.json').write_text(json.dumps(q))

