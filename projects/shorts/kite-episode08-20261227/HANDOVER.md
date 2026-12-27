# Kite / The City That Forgot Tomorrow — Episode 08, release V8
**Handover date: 27 December 2026 (IST)**

This is the complete text/source recovery snapshot of the Roblox Studio project, plus the next-part workflow. It preserves the original V1–V8 work, not a rewrite. V8 is the latest technically verified Episode 08 output; no next-episode render exists. Nothing has been published or deployed as part of this handover.

## Restore source
Clone the private GitHub repository with an authorized account; this branch intentionally does not update main:

```powershell
git clone --branch handover/kite-episode08-20261227 --single-branch https://github.com/rsmp15/Chatgpt-Workspace.git
cd Chatgpt-Workspace/projects/shorts/kite-episode08-20261227
```

If using the separate source ZIP, extract it into a clean directory. Preserve the `studio-workspace` layout:
- `studio-workspace/projects/Kite-The-City-That-Forgot-Tomorrow-Episode08/`: original story, narration tags/text and timings, caption file, V1–V3 builds/directors, V4–V8 builders, capture/assembly code and QA.
- `studio-workspace/scripts/kite-next-part/`: fully offline next-part guard, gait clips with audits and contact sheets, shot reviewer and tests; pair and validate in Studio before using on the actual cast.
- `studio-workspace/PRODUCTION-SKILLS.md`: shared production gates.
- `SOURCE-MANIFEST.json`: exact SHA-256 of every copied file, original source SHA and normalized passages, plus critical excluded original assets/output hashes.
- `ASSET-REFERENCES.json`: known Creator Store IDs from original import commands. These references are not licenses.
- `licenses/`: MIT upstream notice for the adapted R15 gait. No external skill repo/plugin binary was copied.
- `NEXT-EPISODE-DRAFT.md`: proposed next story, voice cues, sound design only. It is not a produced episode.

### Required original local inputs (not Git files)
The original source project was in a local Windows Roblox Studio workspace. Restore the exact files using the relative paths and SHA-256 listed in SOURCE-MANIFEST.json. Private copies of user-authored project places can be retained by the owner; the embedded Creator Store models and other assets are subject to their original rights and must not be redistributed or published without verification. The existing source place requires its baked cast and imported models; the procedural world-builder alone does not reconstruct every asset. Read the actual import manifests and asset IDs, then use only approved in-Studio assets. This package contains textual asset references and no raw Creator Store catalog asset.
- Latest place: `v8_master/Kite-Episode08-V8.rbxl`. Restore as a separate file, never edit the prior place. Prior original/V7 place files are listed for historical recovery.
- Existing approved local mix: `v5_optimized/final-mix-v5.wav` (V8 assembly input), captions already in source. The full music and voice media are not in Git. Retain original user-supplied material in your authorized local library; do not fetch or reconstruct protected soundtracks. A newly authorized replacement soundtrack changes the QA/output hash and needs a new complete render/mix check.
- Existing V8 exports: `v8_master/Episode08-V8-MASTER.mp4` and `v8_master/Episode08-V8-COMPACT.mp4`. Export copies are available in the owner's private ChatGPT Library from the original delivery, not included in Git. Download/retain locally as authorized; playback or publication rights are not inferred from the technical QA.
- Render caches `v7_master/renders/`, `v8_master/renders/`, old intermediate frames and preview images, temporary process/status logs and lockfiles, opaque legacy zip, global skill/plugin installations, model weights and unrelated projects are omitted. They can be regenerated from the source + approved local inputs. This is intentional and protects unreleased external media and private files.

### Runtime
Use Roblox Studio on Windows, exact local Edit-mode StudioMCP installed with Studio, Python with Pillow and numpy, FFmpeg/FFprobe on PATH. Original historical voice pipeline additionally uses Kokoro ONNX, scipy/soundfile and optionally cached offline transformers/torch Whisper-base; configure KITE_VOICE_MODEL_DIR or use the existing authorized narration, don't download or generate audio merely to run video tests. Install dependencies deliberately in a fresh environment; never run unknown third-party setup or global skills by default. For downstream account recovery only clone/download the repo using an authorized GitHub account, then restore approved local input files.

## V8 verification (historical exact source revision, not newly rerendered)
The source V8 fingerprint was `ba8d2f6ea09ece0bc1370e02edce3ebcf4efbcdb5a218910716b6e59e94da1d0`. The actual master is 102,090,009 bytes, SHA-256 `8ccf615ad8cfc783efd9f9ccc5959285bf7efbc2bc8c0bf045f8da5dfdc7c546`; compact is 32,874,916 bytes (SHA in manifest). Both H.264 AAC 720x1280, true 30fps, 3,332 frames, 111.066667 sec. Historical technical gate: 0 dark/flat/whiteout/black intervals/duplicate frames; measured -15 LUFS and -2.2 dBFS peak. Physics preflight plus dense 3,332 pose checks: 3,475 collision adjustments, 0 unresolved actor-core overlaps, max head tilt 2.3858 degrees, max joint-gap 0.00002158 studs. Camera preflight had 4 advisory occlusion warnings to review. These are actor-core collision and repeatable blocking results, not proof of full limb/contact IK or creative approval. Full-range yuvj420p compatibility advisory remains; use explicit limited-range yuv420p conversion with level preservation for future exports, then verify.
Read `physics_preflight.json`, `physics_dense.json`, `physics_audit.json`, `qa_v8.json`, `preview_audit.txt`, V7/V8 source READMEs. Original individual READMEs represent the work's status at their creation, so this current handover and receipts supersede their obsolete statements. The current master and validated source are preserved, not altered.

## Re-run (only on suitable machine with free memory)
```powershell
cd studio-workspace/projects/Kite-The-City-That-Forgot-Tomorrow-Episode08/v8_master
python test_v8.py
# After restoring verified V8 .rbxl and exact approved voice/mix, open that
# exact V8 copy in Roblox Studio Edit mode and keep the original untouched.
python render_v8.py --preview
# Inspect QA sheets and all flagged issues, no failed gate may pass.
python render_v8.py --render
python assemble_v8.py
```
Do not run a renderer/build against an unrelated open place; never save a frame-posed place over its base. Avoid high RAM processing in parallel. The project was produced on a 16 GB Ryzen 7 7730U iGPU laptop; historical V7 capture throughput around 0.48 sec/frame excluded setup/encoding; not a real-time playback FPS measurement. Do not assume this time for other hardware/scenes. Retry only after checking exact fingerprint and cache manifest.

## Next-part status
The owner wants limbs not swinging behind shoulders/crossing torso; travel direction should align with body facing, and camera angles/cut direction must preserve coherent action. The new reusable guards and two gait clips pass offline tests but are not validated on the actual cast. R6 is deliberate for several actors; no forced R15 conversion. Keywright v0.18.0 is standard R15 only; use the already approved plugin on a new disposable/test place, explicitly enable and pair per place. No new episode footage. Run `test_director_math.py` in the new script folder, review gait audits, settle actual transforms, and inspect moving previews and every cut in the shot-reviewer. `test_review_ui.py` requires the original authorized V8 compact file and Chrome/Playwright, verifies synthetic UI review only. Use the SKILL-BACKED-WORKFLOW gates; storyboard and story lock before capture.

## Rights and portability
All original source scripts and source data are retained with checksums; the small subset marked normalized in SOURCE-MANIFEST.json has only local path metadata/portability changes, not changes to the V8 fingerprint inputs or renders. Creator Store references and old technique references are not a license grant. The user owns the source project handover; no claim of ownership of third-party marketplace models, music or external skills. Keep this private. Do not redistribute raw media, publish to Roblox/YouTube, or use paid calls without the owner's approval and appropriate rights.
