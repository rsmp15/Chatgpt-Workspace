# Kite Episode 08 V8 (physics and neck revision)

V8 is an isolated source/place copy. V6/V7 and the rendered V7 videos are not modified.

- `generate_v8_director.py` neutralizes the six neck rest rotations without moving their joint anchors; head motion is small and relative to the torso rather than compounded on a previously posed rig.
- World surfaces remain anchored, with explicit material physical properties and collision/query/touch for solids; nonphysical flying pages and hidden set fillers are excluded. The camera director remains deterministic in Edit mode: it cannot rely on normal runtime physics to prevent teleportation.
- Character blocking uses an exact-shape overlap probe against static set geometry, swept body-core checks on the moving bridge/office paths and stable spatial separation of cast cores. Existing stair geometry and terrain contact are preserved. Dynamic scripted props and limb-level contact are not full physics simulation or IK.
- `render_v8.py --preview` adds a 300-sample physics audit and the existing 540-sample camera audit. It records neck tilt, joint gap, material count, actor adjustments, and unresolved collisions. Full rendering is gated on a matching successful physics audit and rejects any captured frame whose actor placement is unresolved.
- `python test_v8.py` passes 4 timeline tests. Live Studio audit remains unverified until V8 can be opened.

Open `Kite-Episode08-V8.rbxl` in Studio Edit mode (after freeing memory). Run `python render_v8.py --preview` then review `physics_audit.json` and preview sheets, correct unresolved placements. Only then `python render_v8.py --render` and `python assemble_v8.py` (low-memory encoder). Do not save a frame-posed place over the source.
