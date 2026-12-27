# Episode 08 — QA Report (v1 Native Capture Draft)

**Project:** `Kite-The-City-That-Forgot-Tomorrow-Episode08`  
**Status:** **v1 Draft Captured & Audited — NOT final release quality yet** (3 visual defects flagged below for v2 polish).

## Verified Technical Metrics
- **Resolution / FPS / Duration:** `720×1280` @ `30 fps`, **`111.067 s`** (`H.264`, `yuv420p`, `AAC` stereo)
- **Master file:** `Episode08-The-City-That-Forgot-Tomorrow-MASTER.mp4` (`27.05 MB`)
- **Compact file:** `Episode08-COMPACT.mp4` (`9.83 MB`)
- **Native captures (`StudioMCP-Curated.py`, `warnings: []` on all 6):**
  - `a`: `20.65s` (`613` frames) → slice `20.00s`
  - `b`: `20.79s` (`626` frames) → slice `20.00s`
  - `c`: `20.87s` (`628` frames) → slice `20.00s`
  - `d`: `20.76s` (`624` frames) → slice `20.00s`
  - `e`: `20.77s` (`624` frames) → slice `20.00s`
  - `f`: `11.84s` (`348` frames) → slice `11.07s`
- **Voice & Audio:**
  - Base narrator: Kokoro `am_eric`, native speed `1.0` (`138.477s`, median F0 `155.8 Hz`)
  - Processed once (`aresample=44100,asetrate=44100*1.36,aresample=44100,atempo=0.9191,loudnorm=I=-16:TP=-1.5:LRA=11`): **`110.757s`** (`1.2503×` ratio, median F0 **`214.1 Hz`**, **`247.78 WPM`**, `409` words)
  - Offline cached Whisper-base (`transformers + torch`): **`405` word timestamps** → `captions.ass` (`405` one-word yellow-keyword events)
  - Mix: Original procedural ambient bed at **`-14.0 dB`** relative active voice + 6 contact Foley cues (`compass_lock`, `satchel_catch`, `door_bar`, `gear_click_wake`, `rope_pull`, `midnight_bell_chime`), normalized to **`-14.5 LUFS`**
- **Safety:** Zero edits to **E06**, **E07**, or `FinalGameV3.rbxlx`. `Review01.rbxlx` was saved and closed cleanly per user choice `1`.

## Material Defects Caught (To Fix in v2 Before Release)
1. **3 dark/black intervals detected by `blackdetect`:**
   - `35.9–37.53s` (`1.63s`)
   - `42.7–47.77s` (`5.07s`)
   - `51.3–52.67s` (`1.37s`)
   *(Cause: `Set04_ClockBridge` & `Set05_GearVault` lighting too dark + camera clipping into tower wall/deck.)*
2. **Leftover E06 props & clock UI:** The copied E06 blue parade cart and black-and-white top-left frame clock remain visible in parts of `Set01_BlankSquare` and `Set07_TomorrowPlaza`.
3. **Placeholder geometry in sets 5–7:** Bell, lantern, gear, and bread basket need full multi-part set dressing and warm practical lighting to match E06's finished visual richness.

## Recommended Next Pass (v2)
1. Remove the leftover E06 black/white frame-clock GUI and blue parade cart inside `Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl`.
2. Upgrade `Set04_ClockBridge`, `Set05_GearVault`, `Set06_BellPlatform`, and `Set07_TomorrowPlaza` lighting + multi-part props, and pull camera positions clear of walls.
3. Re-capture only the affected intervals (`b–e` + `f`) and re-assemble with zero `blackdetect` intervals.
