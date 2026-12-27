# Applied exact supplied voice recipe
Source: user-supplied Episode 4 kit, references/roblox/R6_VOICE_SOUND.md and code/src/engine/tools/voice_roblox.sh, also MASTER_PROMPT.md rule R4. It calls for normal clear narration followed by a single pitch ×1.36 and final speed ×1.25 conversion, then actual Whisper timings. Voice-specific original source chosen here: fresh Kokoro am_eric native speed 1.0, normal punctuation and neutral delivery. 

Exact FFmpeg command:
```
ffmpeg -v error -y -i Kokoro-Eric-Neutral-Base-V4.wav -af "aresample=44100,asetrate=44100*1.36,aresample=44100,atempo=0.9191,loudnorm=I=-16:TP=-1.5:LRA=11" -ar 44100 Kokoro-Eric-Exact-Guide-V4.wav
```
This is the kit's exact asetrate + resample + atempo + loudnorm method, NOT V3's mild formant-preserving Rubber Band variant. No stacked transformations.

Neutral measured median F0 156.9 Hz and p10–90 118.8–201.7 Hz; processed 215.1 Hz median and 159.3–273.9 Hz p10–90. Empirical 1.371x pitch estimate via voiced autocorrelation; duration16.500→13.1742 s, actual whole-track compression 1.25244x. About 243.4 WPM across spoken clips; full scene 13.2s including action reaction pauses. These are objective estimates, not subjective listening approval. Exact standalone WAV is retained unmodified; only final mastered video mix combines it with a separate quiet bed/physical effects and loudnorm.

Whisper ran on actual processed voice and on neutral source; phonetic corrections from authored script and neutral corroboration are noted in word-timing-reviewed.json. Some high-pitch transformed words had lower ASR clarity; human listening should judge if the exact recipe sounds good to the user. No claim of human hearing without a tool.

