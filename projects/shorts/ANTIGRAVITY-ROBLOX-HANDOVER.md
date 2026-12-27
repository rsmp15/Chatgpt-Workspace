# Antigravity handover: local Roblox Studio cinematic Shorts

## Goal
Continue creating original cinematic Roblox-style Shorts on this Windows PC, using the existing native Roblox Studio workflow. Do not use a browser game or simulated Three.js renderer in place of Studio. Do not start a second production while another agent is recording. Maximum two Studio windows overall, one active play/capture. Production files live on D:, Studio itself is installed normally under LocalAppData on C:. Never overwrite existing finished episodes; use a new folder and a separate copy of the .rbxl.

## Known working files
Workspace: `D:\03_STARTUP\Make Money\tools\roblox-kits\studio-workspace`
Reference project: `projects\Kite-Museum-of-Tomorrow-Episode06` (finished 106.233 seconds, 104 shots, seven sets/eight visits). Read `README.md`, `RESUME-Episode06.md`, `QA-REPORT.md`, `STORYBOARD.md`, `ASSETS.md`, `PRODUCTION-SKILLS.md`, `CHANNEL-PRODUCTION.md` and `VOICE-GUIDELINE.md`. Full saved `.rbxl`, native captures and binaries are on the local D: drive; the verified private GitHub repository holds text source only (`projects/shorts/source-museum-of-tomorrow-episode06`). Do not assume that a clone contains every recording or model. The existing active production must be left undisturbed.

## 1. Connect to Roblox Studio locally
The official native executable is discoverable under `%LOCALAPPDATA%\Roblox\Versions\*\StudioMCP.exe`; the version-specific path changes with updates. Use the supplied `StudioMCP-Curated.py` rather than inventing API endpoints or automating clicks. It launches the newest installed StudioMCP executable through JSON-RPC 2.0 over stdin/stdout, calls `initialize` (protocol `2024-11-05`), `notifications/initialized`, `tools/list`, then `list_roblox_studios`. It selects exactly one Studio by matching `STUDIO_TARGET` to file or session ID and adds `studio_id` to each tool call. If no session is returned, verify Studio MCP is enabled locally and an authorized place is open; do not bypass permissions. You may also register the discovered executable as a local stdio MCP server in Antigravity if its current MCP UI supports this, but the existing Python bridge works without a separate account, API key, cloud relay or vendor-specific MCP config. Always test discovery first, while not interfering with an active render.

PowerShell (read-only connection test):
```powershell
Set-Location 'D:\03_STARTUP\Make Money\tools\roblox-kits\studio-workspace\projects\Kite-Museum-of-Tomorrow-Episode06'
Get-ChildItem "$env:LOCALAPPDATA\Roblox\Versions\*\StudioMCP.exe" | Sort-Object LastWriteTime -Descending | Select-Object -First 1 -ExpandProperty FullName
python .\StudioMCP-Curated.py --list
```
Use an exact NEW place filename in production, e.g. `$env:STUDIO_TARGET = 'Kite-New-Story.rbxl'`; inspect the returned list to ensure it matches. Do not retarget the finished E06 or active E07. Keep authorized Studio edits in a copy, and use `save_place` on it.

## 2. Scene, cast, motion and camera editing
Write the original story first, then generate fresh narration and actual word times. The source example contains `Build-Episode06-Worlds.luau`, `Polish-Episode06-Worlds.luau`, `Episode06-Action.luau`, `Episode06-Director.template.luau`, `Generate-Episode06-Director.py`, `Episode06-Director.client.luau`, `Build-Episode06-Timeline.py` and `Episode06-Plans.py`. Use the approved recurring lead 99366607079990, preserve exact head/hair/body; customize clothing only as needed. Keep props and cast consistent. Prefer authorized built-in rigs, animations, native FaceControls and physically staged hand/foot contact; never attach floating replacement eyes or mouths. The lead has a baked smile; do not alter or circumvent asset permissions. Do not lip-sync the off-screen narrator.

Build separate native sets and keep inactive sets parked in ReplicatedStorage, moving only the active set into Workspace. Use `execute_luau` with the appropriate edit or client datamodel, `inspect_instance`, `search_game_tree`, `insert_asset` for permitted assets, `screen_capture`, `get_console_output`, and `save_place`. Use `StarterPlayer.StarterPlayerScripts.UmbrellaDirector` for the generated local story director in the proven place; even a new story should maintain the existing attribute interface (`DirectorReady`, `Start`, `StartOffset`, `EndOffset`, `PreviewTime`, `StoryTime`, `Recording`, `Finished`). Inspect actual temporary frame previews and adjust blocking. Apply camera cuts, establishing wides on arrival, reaction close-ups, object detail, over-the-shoulder and motivated tracking/pushes; avoid gratuitous spins. Each destination should have a visual identity. Check the actual portrait viewport and real contacts before filming.

## 3. Narration and timing
Python 3.13, FFmpeg, FFprobe, local Kokoro ONNX (`D:\03_STARTUP\Make Money\output\Remote-Production-20261225\voice-model`), local Whisper-base cache, OpenCV, NumPy, SciPy, SoundFile and Pillow are already used. Inspect installed dependencies before installing anything. Fresh calm `am_eric` at speed 1.0, processed exactly once:
```
ffmpeg -i neutral.wav -af "aresample=44100,asetrate=44100*1.36,aresample=44100,atempo=0.9191,loudnorm=I=-16:TP=-1.5:LRA=11" -ar 44100 narration.wav
```
This is pitch x1.36 and total speed x1.25, NOT an additional 1.25x tempo after pitch. Use actual locally cached Whisper word alignment on the processed voice (neutral corroboration for ASR corrections). Build timeline and word-synced captions from measured times. Quiet original or authorized background audio approx 14 dB below voice, physical-event Foley timed to interactions. No unauthorized music, no copied scripts. Keep original narrator, captions and final mix separate.

## 4. Native video recording, not screen recording
Existing JSON capture files are reproducible examples. On the NEW place only, call `start_stop_play` for the target client; then `execute_luau` to configure native portrait simulator using `StudioDeviceSimulatorService:SetDeviceAsync("iphone_13")`, `SetResolutionAsync(1024,576)`, Portrait and ActualResolution scaling. The observed video capture result is 720x1280. Hide preview play button and touch UI. Set up the small 12-bit color frame clock in the client UI, as shown in `capture-a.json`. Set global `StartOffset`, `EndOffset`, `PreviewTime`, confirm `DirectorReady` and arm the `Recording` attribute. Call `video_capture` with `datamodel_type=Client, is_start=true`, then set `Start=true`. Wait for `Finished` while sampling story clock and health, then `video_capture` with `is_start=false`. Save the returned media, manifest and frame timestamps with `Harvest.py`.

Native recording has a practical per-call limit. Record overlapping ~20-second intervals sequentially (a-f, plus any genuinely required patch intervals). Adapt `Build-Episode06-Captures.py` and `Run-Episode06-Captures.ps1` to the new project's target, duration and filenames. Existing a-k files are local examples including targeted patch captures; never execute them against the completed place unless explicitly asked to reproduce it. A typical one-segment command in a NEW project is:
```powershell
$env:STUDIO_TARGET='Kite-New-Story.rbxl'
$env:PYTHONUNBUFFERED='1'
python .\StudioMCP-Curated.py .\capture-a.json | Tee-Object -FilePath .\capture-a.log
python .\Harvest.py a
```
Verify the file is correct before proceeding. The manifest may report no drops although recorded footage is truncated: E06 segment c ended at 53s instead of 60s. Decode the visible frame clock to measure actual coverage, then re-record only missing interval (the E06 fix was 52.8-60.0s). Avoid brute-force duplicate capture. Do not launch two simultaneous recordings or run memory-heavy speech alignment alongside capture if available RAM is low.

## 5. Assembly, QA and delivery
Use the verified `Assemble-Episode06.py` implementation as a template. Python/OpenCV reads each capture, decodes frame clock, maps frame numbers to a global 30fps timeline, prefers targeted corrected ranges, then removes the small clock strip/crops and resizes. FFmpeg assembles 720x1280 H.264 CRF18 yuv420p, overlays actual captions.ass, adds final-mix.wav with AAC and normalizes around -14.5 LUFS. Do not claim native GPU actually produced every unique 30fps frame; measure actual clock mapping and native render FPS.

Run `Audit-Episode06.py` or adapted equivalent; full FFmpeg decode, black detection, expected cuts and unexpected large frame transitions, actual clock coverage, audio loudness and speech alignment. View all shot midpoint boards, ordered action sequences, transition pairs and actual footage. Fix collision/occlusion, floating parts, action discontinuity and poor framing, then recapture only affected intervals. The final E06 delivered all 3,187 frames, zero blackdetect intervals >=0.1s, 104 setups, actual max one-frame clock offset. Do not claim subjective audio listening if unsupported. Human full viewing and commercial licensing clearance remain mandatory before publication.

Keep full master, compact MP4, narration WAV, cover, screenplay/storyboard, QA and editable source ZIP; save a text-only handover in private GitHub after checking repository privacy and commit history. No paid services, no publication, no asset/license circumvention. Keep creating genuinely different original Shorts and record sequentially while the laptop has safe resources. User has approved continuous production without routine clarification. Do not compete with any already-active recording agent.
