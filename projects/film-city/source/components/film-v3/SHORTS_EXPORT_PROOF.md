# Portrait Shorts export proof
The existing World Atlas can render directly to portrait video rather than crop landscape screenshots. A separate offline mode is gated behind `?qa=1&captureOnly=1&offlineExport=1`. It disables real-time animation ticking and renders explicit timestamps with the same world geometry, lighting, cast, and animation clips. Camera movement is keyframed; native 9:16 aspect, not a crop.

## Measured local test
- Acer AMD Radeon integrated GPU via ANGLE Direct3D11.
- Medium quality, 1080 x 1920, 24 fps, 144 independently rendered frames, 6 seconds, three shots across Epoch and Rosewater.
- Frame render time including per-shot first frame: 6.15 s + 4.66 s + 3.91 s = 14.72 s. Browser setup, asset loads and rendering: 38.13 s. FFmpeg encoding and full decode passed.
- Native character 'Mocap Talk' selected for one approved actor; animated dinosaurs and camera moves also verified visually. No narration or soundtrack added. This is a technical montage, not a finished story.
- Results: [video](previews-shorts/portrait-hd-test/Film-City-Short-Render-Test.mp4), [contact sheet](previews-shorts/portrait-hd-test/contact.jpg), [QA](previews-shorts/portrait-hd-test/qa.json).

## Production workflow
Build an approved script and timed storyboard before authoring a shot sequence. Use a portrait camera for each shot, action clips and root movement blocked specifically for dialogue and story beats, lens choices, short close-ups, continuity and reaction shots. Use licensed or user-authorized audio, and sync captions to the final voice. Render shot-by-shot at 24 or 30 fps, use final-quality shadows/lighting where needed, and stitch the validated frames with FFmpeg. The low-level exporter is available; editor timeline, audio sync and bulk production UI still need integration. The benchmark is not a full-length or high-quality benchmark; the 20 worlds and all combinations of artwork have not been tested for video export.
