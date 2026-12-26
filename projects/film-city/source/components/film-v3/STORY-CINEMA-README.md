# Story Cinematography — Frame Studio

Local page: http://127.0.0.1:8766/components/film-v3/index.html?world=rosewater

Open an existing world, open the **Camera** panel and use **Story cinematography**. Select an existing cast member and optional conversation partner. Select one of nine actor-relative shots, a facial expression and a lighting mood. **Apply shot** opens the portrait guide, **Check frame** checks geometry, **Play coverage** runs a nine-shot hard-cut proof, **Export** saves the editable shot plan, **Restore camera** reverts the changes.

The feature is optional. Existing world selection, scene models and character GLBs are unchanged. Lighting, hair visibility and face overlays are local to the active shot and reversible. Facial expressions and talking mouths use procedural motion, not recorded facial capture or audio-aligned lip-sync. Characters with opaque eyewear/helmets retain their costume and may not support eye articulation.

## Implementation

- `story-cinema.mjs`: camera definitions, actor-relative motion, automatic angle assessment, expression overlays, key/fill/rim setup, focus distance and geometric frame checks.
- `world-engine.mjs`: optional camera panel interaction and portrait export API integration.
- `cinematic-pass.mjs`: per-shot look and depth-of-field override, with restoration.
- `index.html`: Director mode controls.
- `render-story-cinema-proof.mjs`: integration proof runner using the real portrait renderer in an isolated localhost QA browser.
- `test-story-cinema.mjs`: individual shot integration checks.

## Offline API

From the existing portrait renderer: `filmV3.cinemaActors()`, `filmV3.cinemaCoverage()`, `filmV3.cinemaStart(actorId,{shot:"close",expression:"worried",look:"warm",partner:partnerId,eyes:true})`, `filmV3.portraitFrame({time,dt,cinematicProgress,checkFrame:true})`, `filmV3.cinemaCheck()`, `filmV3.cinemaStop()`.

A frame report checks target projection, subject clipping, facial size and raycast visibility; it is a geometry gate, not a guarantee of artistic quality or actual visible pixels for every eye under all character materials. A manual review remains necessary.

## Technical proof

`previews-story-cinema/Story-Camera-Cinematic-Proof.mp4` is an original silent shot/acting exercise on the existing Rosewater cafe set using the existing Bacon and Varsity cast, not a complete story or a published video. The accompanying QA JSON files record rendering and decoded-video metrics. The contact sheets are sampled from the encoded proof.

Latest verification: 720×1280, 24 fps, 229 frames, 9.542 seconds, 9 shots and 8 hard cuts. All frames passed geometry QA; the encode was fully decoded with no errors, black-frame or freeze events; no remaining intra-shot luma jumps passed the defined anomaly threshold. Render wall time was 23.10 seconds on this PC. All nine shots' first/middle/last decoded sample frames were visually reviewed. A native Camera-panel interaction test also passed apply/check/restore. The source GLBs were not rewritten.
Isolated Edge media test: 1× playback reached 9.541667 seconds/end; 229 video frames, 1 dropped display frame, no media errors.
