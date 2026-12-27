# Episode 08 V7
V6 remains unchanged. The V7 place is a byte-for-byte copy at creation, and the renderer only connects to the V7 file in Edit mode. It does not save or publish the place.

## Pipeline
1. Keep the original place/assets and prior versions intact. `build_world_reference.luau` is the reusable V6 world-builder reference, not run automatically (its base-place dependencies and destructive rebuild behavior still apply).
2. `python generate_v7_director.py` generates the continuous shot timeline and native Luau director from the original voice timeline. The generated `shots.json` is the machine-readable shot contract. For future episodes author shots/poses and supply their world and voice timeline rather than rewriting capture and assembly logic.
3. `python test_v7.py` tests shot boundaries and every true 30 fps timestamp.
4. Open `Kite-Episode08-V7.rbxl` in Roblox Studio in Edit mode; keep the V6 window untouched. `python render_v7.py --preview` runs 540 visibility samples then 60 midpoint screenshots. Inspect three sheets, distinguish intentional inserts from blocked focus, and revise as necessary. Camera labels alone are not proof of screenshot freshness.
5. `python render_v7.py --render` captures actual 30 fps using explicit camera Focus, shot-settle delay and three discarded transition captures. Each frame is validated and hashed; a fingerprint binds cached captures to place, director, shots, capture code and settings. Changed sources get a separate directory; shot-only edits may reuse independently hashed, matching unaffected frames. Interrupt/restart with the same source to resume; avoid moving the Studio camera or editing the place during capture.
6. `python assemble_v7.py` validates all expected frames and hashes, encodes without duplicated frame-rate conversion, reuses the existing provided narration/music mix and captions, and checks black frames, duplicate streaks, output stream timings and loudness. Only a technical pass promotes the pending master. Manual review of shots, captions, audio and continuity is still required.

## Important limitations
- Roblox Studio Edit-mode screen_capture is asynchronous; explicit Focus plus three discarded captures and a delay at cuts reduced observed lag, but do not guarantee every individual frame is correct.
- Stair movement follows tread heights using procedural leg swings, not full contact IK. No claim of motion-capture animation.
- Focus/occlusion warnings are advisory until reviewed because some inserts intentionally show objects rather than faces.
- The stored place contains the original assets. Its initial saved rig state is used as a repeatable rest reference; do not save a frame-posed copy over it.
- Source capture is true 30 fps; this is not a real-time rendering workload. Final technical QA is distinct from manual creative QA.
