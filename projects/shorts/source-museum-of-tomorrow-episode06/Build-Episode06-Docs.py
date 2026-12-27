from pathlib import Path
import json
P=Path(__file__).parent;t=json.loads((P/'timeline-episode06.json').read_text());v=json.loads((P/'voice-recipe-metrics.json').read_text());st=json.loads((P/'STORY.json').read_text())
loc=['Museum']*3+['Workshop']*3+['School rehearsal']*2+['Community greenhouse']*2+['Weather observatory']*2+['Festival square']*3+['Festival stage']*2+['Museum']*3
actions=['Future exhibit physically broken, two reactions.','Notice display rule, indicate exhibit.','Red wheel rolls off display, partner notices.','Arrive workshop, missing wheel cart.','Hold chassis, fit loose wheel.','Runaway cart, both grip handles, pull back.','Ribbons block school rehearsal.','Hold pole, raise and free ribbon.','Golden star bounces toward pot.','Lift pot, reveal forecast.','Weather tower needle rotates, storm clouds.','Catch and stretch blue cloth over cart.','Rain and moving trophy by puddle.','Two-hand trophy catch.','Slide planter, clear drain, puddle shrinks.','Move cart onto stage, press star into socket.','Native lights, lift prize together.','Return museum, exhibit changes and name shown.','Turn trophy to reveal two names.','Hold prize, actual cart two seats.']
h=['# The Museum of Tomorrow — measured storyboard','','106.233-second original portrait film. Exactly 104 action/word-led shot setups. Seven distinct native destinations, eight chronological visits. Fixed lead identity and distinct native R15 supporting face. Each cut mapped to the processed narration and native action, not continuous orbit.','']
for i,b in enumerate(t['beats']):
 shots=[s for s in t['shots'] if s['beat']==i+1]
 h.extend([f"## {i+1:02}. {loc[i]} — {b['a']:.2f}–{b['b']:.2f}s",b['text'],actions[i],'; '.join(f"{s['a']:.2f} {s['mode']} ({s['anchor']})" for s in shots),''])
(P/'STORYBOARD.md').write_text('\n'.join(h),encoding='utf-8')
(P/'SCRIPT.txt').write_text('\n\n'.join(f"{i+1:02} — {x['text']}"for i,x in enumerate(st)),encoding='utf-8')
(P/'README.md').write_text("""# Episode 06 — Museum of Tomorrow
Separate native Studio episode. Open the saved Kite-Museum-of-Tomorrow-Episode06.rbxl. 106.233 seconds, 720x1280 at 30 FPS. Seven separately built sets, active one at a time, eight visits. Same recurring approved exact original Battlegrounds Dummy head/hair/body and wardrobe as Episode05. Supporting native facial expressions are action-driven (original lead has a fixed baked smile); no narrator lip sync. One cart, wheel, star, cover, note and trophy throughout. All new story, physically authored movements and local original score/cues.
## Reproduction
Saved place includes latest builder and director modifications; do not replay historical edit patches on it. Build-Episode06-Worlds.luau started from a COPY of Episode05, Polish-Episode06-Worlds.luau, Patch-Episode06-BrokenTrophy.luau. Generate-Episode06-Director.py combines prior proven rig solver and E06-Action.luau; historical patches supplied for provenance. Generated Episode06-Director.client.luau installed in StarterPlayerScripts.UmbrellaDirector. Streaming off, inactive sets in ReplicatedStorage. Native capture scripts are local machine paths: Start play/test, ensure only one active session, six overlapping segments a–f; Harvest.py and Assemble-Episode06.py; Audit-Episode06.py and Cover-and-Chat.py.
## Voice
Original fresh Eric at 1.0 speed; supplied Episode4 exact voice sound chain applied once. Actual processed and neutral Whisper alignments, reviewed timeline and 402 one-word/group caption units. Original ambient bed measured −14 dB relative voice and 33 physical Foley. No downloaded protected music. No publication; human watch including sound/permissions before posting.
""",encoding='utf-8')
print('storyboard and script ready')

