# Frame Studio — 3D Character & Motion Kit

A reference-based, stylized Three.js character library with editable models, hand-painted textures, and real human motion capture. The kit includes twelve independently constructed characters and fourteen animation clips per character.

## Quick start
Requirements: Node.js 22 or later.

```bash
npm ci
npm run preview
```

Open http://127.0.0.1:8777/ for the Motion Lab, http://127.0.0.1:8777/gallery for the complete refined character gallery, http://127.0.0.1:8777/grid for the detailed body-region comparison, or http://127.0.0.1:8777/references for the interactive reference viewer.

## Build from source
Install Python 3, then run:

```bash
python -m pip install pillow numpy scipy
npm run build
```

The build generates the character geometry, applies textures, and retargets recorded human movement. Run an individual step when editing:

```bash
npm run build:characters
npm run paint:surfaces
npm run bake:walk -- all
npm run bake:motions -- all
```

To rebuild one character, append its ID after `--`:

```bash
npm run build:characters -- bacon-npc
npm run paint:surfaces -- bacon-npc
npm run bake:walk -- bacon-npc
npm run bake:motions -- bacon-npc
```

Always generate fresh geometry before repainting. The motion scripts preserve a baseline for repeatable animation baking.

## Edit a character
- Change the character definitions, dimensions, joint pivots, face, clothing, accessories and hairstyle in the geometry generator.
- Change colors, fabric patterns and surface details in the texture generator.
- Change clip trimming, joint mapping, floor alignment and root translation in the motion retargeting scripts. The refinement profile contains calibrated component proportions and reference cameras. The mouth-motion module contains reusable speech-shape keyframes.
- Rebuild the affected character using the commands above. Ready-to-use GLB files are included in the models directory.

## Motion library
Each character includes seven authored clips (idle, walk, run, dash, talk, dance, jump) and seven capture-derived clips (walk in place, walk with root motion, run in place, run with root motion, jump, dance and conversation gestures). The capture input is recorded at 120 fps and baked at approximately 60 fps. Articulated characters have separate elbow and knee motion; rigid-limb variants preserve their simpler design. Both talking clips have animated opening and closing mouth shapes, with separate teeth and tongue geometry where visible. These are visual speech cycles, not audio-aligned lip-sync. The helmeted character retains a masked lower-face vent.

The Motion Lab offers synchronized comparison, motion and character selection, speed controls, side and face close-up views, timeline scrubbing, and root-motion playback for walk and run.

## Included
- Twelve editable, textured GLBs with embedded animation
- Complete Three.js and Python source
- Ten visual references
- Seventy-two original front-and-wrap texture maps
- Five motion capture files and retargeting reports
- Standalone preview server and browser comparison pages
- Verified playback checks across sixty character/motion combinations and twenty-four talking-clip mouth checks
- Actual rendered comparison gallery, individual 8×8 body-region grids, 12×12 overall mesh grids, and 420×420 visual QA for nine individually referenced characters

The region-guided refinement improved 59 of 72 body-region comparisons against the immediately previous build. Measured average face-grid overlap is 93.6%, middle-body overlap is 93.7%, and leg-grid overlap is 90.9%. Individual hand, hair and wing differences remain. These are visible single-view measurements rather than pixel-perfect reproduction; three classic archetypes share a group reference and have no individual score.

The Grid Match Lab includes 5,904 comparison cells, equal-size region crops, clickable minor-cell metrics, an error heatmap, and an actual mesh wireframe. To recompute regional metrics from the included rendered images, run `npm run report:regions`.

See `NOTICE.md` for the source and attribution information.

