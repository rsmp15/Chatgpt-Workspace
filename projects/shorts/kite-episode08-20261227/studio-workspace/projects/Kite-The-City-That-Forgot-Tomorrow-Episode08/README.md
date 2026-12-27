# Episode 08 — The City That Forgot Tomorrow (PREPARATION ONLY)

**Status:** Preparation complete — **NO Studio launched, NO voice/Whisper run, NO recording started, E06 and E07 untouched.**

## Included Prepared Files
- `STORY.json` / `SCRIPT.txt` — Original 20-beat story (~390 words, ~102s processed narration)
- `STORYBOARD.md` — Cast lock, prop lock, 7 distinct native sets & 20-beat shot plan
- `Build-Episode08-Worlds.luau` — Native Luau world builder creating all 7 sets in `ReplicatedStorage.Episode08Sets`
- `Episode08-Director.template.luau` — LocalScript template honoring the exact E06 attribute contract (`DirectorReady`, `Start`, `StartOffset`, `EndOffset`, `PreviewTime`, `StoryTime`, `Recording`, `Finished`) + 12-bit color frame clock + portrait simulator hooks
- `voice_roblox.ps1` — Exact narration processor requested (`.\voice_roblox.ps1 -InputFile "narrator.mp3" -OutputFile "voice_roblox.mp3"`, pitch `×1.36`, speed `×1.25`, `-16 LUFS`)
- `Align-Episode08-Voice.py` — Offline `transformers` + `torch` cached `openai/whisper-base` alignment workflow (matches E06 exactly, zero `whisper`/`faster_whisper` install needed)
- `StudioMCP-Curated.py` — Local JSON-RPC bridge targeting `STUDIO_TARGET=Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl`

## Execution Sequence (ONLY After Episode 07 Finishes & RAM Is Free)
1. Copy an approved base `.rbxl` (preserving Dummy `99366607079990`) to `Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl`.
2. Generate neutral base narration (`narrator.mp3`) with Kokoro `am_eric` at speed `1.0`, then process **once**:
   ```powershell
   .\voice_roblox.ps1 -InputFile "narrator.mp3" -OutputFile "voice_roblox.mp3"
   ```
3. Run offline cached Whisper-base alignment:
   ```powershell
   python .\Align-Episode08-Voice.py
   ```
4. Build exact word-timed `captions.ass`, `Director` script, and `-14 dB` ambient + Foley mix.
5. Open the NEW `.rbxl` copy in Roblox Studio (`$env:STUDIO_TARGET='Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl'`), run `Build-Episode08-Worlds.luau`, install `UmbrellaDirector`, save place, and run sequential ~20s native captures (`a–f`) with frame-clock verification.
6. Assemble `720×1280` `30 fps` H.264 CRF18 + `-14.5 LUFS` mix, audit every cut & contact sheet, patch only any affected interval, and package master + source ZIP.
