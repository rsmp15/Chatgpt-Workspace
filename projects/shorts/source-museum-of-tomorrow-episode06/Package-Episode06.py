from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
P=Path(__file__).parent
texts=['README.md','ASSETS.md','QA-REPORT.md','STORY.json','SCRIPT.txt','STORYBOARD.md','PUBLISH-PACKAGE.md','PRODUCTION-SKILLS.md','CHANNEL-PRODUCTION.md','WARDROBE.md','VOICE-GUIDELINE.md','RESUME-Episode06.md','Build-Episode06-Worlds.luau','Polish-Episode06-Worlds.luau','Patch-Episode06-BrokenTrophy.luau','Episode06-Action.luau','Episode06-Director.template.luau','Episode06-Director.client.luau','Generate-Episode06-Director.py','Polish-Episode06-Director.py','Patch-Episode06-Preflight.py','Patch-Episode06-SafeHidden.py','Build-Episode06-Voice.py','Align-Episode06-Voice.py','Build-Episode06-Timeline.py','Episode06-Plans.py','Episode06-AudioMap.py','Build-Episode06-Audio.py','Build-Episode06-Captures.py','Build-Episode06-Preflight.py','Build-Episode06-Docs.py','Run-Episode06-Captures.ps1','Assemble-Episode06.py','Audit-Episode06.py','Cover-and-Chat.py','Harvest.py','StudioMCP-Curated.py','Package-Episode06.py','captions.ass','voice-recipe-metrics.json','voice-timeline.json','word-alignment.json','neutral-word-alignment.json','word-timing-reviewed.json','timeline-episode06.json','sound-events.json','audio-mix-metrics.json','QA-timing.json','QA-cut-audit.json','QA-contact-samples.json','TEXT-HANDOVER-FILES.txt','Patch-Episode06-ReleaseSightlines.py','Build-Episode06-ReleaseCaptures.py','release-patch-ranges.json','Build-Episode06-QA.py','Build-Episode06-ReleasePreflight.py']
(P/'TEXT-HANDOVER-FILES.txt').write_text('\n'.join(texts),encoding='utf-8')
files=texts+['Kite-Museum-of-Tomorrow-Episode06.rbxl','Episode06-Exact-Guide-Narration.wav','Episode06-Neutral-Eric.wav','final-mix.wav','QA-destination-transitions.jpg','e06-preflight-final-small.jpg','e06-release-preflight-board.jpg','release-qc.txt','Museum-of-Tomorrow-Episode06-Cover.jpg']
files += [f'neutral-{i:02}.wav'for i in range(20)]
for lab in 'abcdefghijk':files.extend([f'capture-{lab}.json',f'native-{lab}-manifest.json',f'native-{lab}-pts.json'])
files.extend(p.name for p in sorted(P.glob('QA-shots-*.jpg')));files.extend(p.name for p in sorted(P.glob('QA-motion-*.jpg')))
missing=[n for n in files if not (P/n).exists()];assert not missing,missing
target=P/'Museum-of-Tomorrow-Episode06-Editable.zip'
with ZipFile(target,'w',ZIP_DEFLATED,compresslevel=6)as z:
 for n in files:z.write(P/n,n)
with ZipFile(target)as z:
 assert z.testzip()is None
 print('verified',len(z.infolist()),'files',target.stat().st_size,'bytes')

