# Film City V3 — nine-technique cinematic pass

Visual QA used actual local WebGL Three.js renders, not generated concept art. Each effect is used where it makes sense for the setting, rather than forcing a waterfall or temple into a dense night street.

| Requested technique | implemented |
|---|---|
| 1 · Signed distance fields | Polygonized signed implicit fields produce fractured rocky strata; Maplewood reserve, Emerald Coast's four cliff groups, Aurelia's weathered floating-island skirts and cliff ledges. |
| 2 · Procedural architecture | Authored marble arch bays, curved gold ornament, fluted columns, sculpted statues, dome coffer details, civic ornament and deeper authored urban façades. |
| 3 · Instanced foliage | Tree library LODs and shared geometry; GPU-instanced meadow grass, cliff ivy, layered garden flowers and neon planter leaf meshes. |
| 4 · World dressing | Actual catalog lamps and props, animated pennants/flags, original approved existing characters in grounded appropriate positions, no external avatar models. |
| 5 · Flow maps + mist | Animated waterfall material, rippling foaming surface, separate drifting soft mist/spray plumes; three distinct Aurelia falls plus coast and Maplewood falls. |
| 6 · Indirect light, sunlight and soft shadows | Tevy equirectangular panoramas generate actual PMREM image-based lighting; directional sunlight, hemispheric fill, filtered PCF shadows, and optional half-res GTAO contact occlusion. This is an efficient raster approximation to GI, not path-traced multiple-bounce GI. |
| 7 · Volumetric clouds | Real 3D density texture sampled along a bounded per-pixel ray march with directional self-shadowing, wind motion and grazing/far fade. Original Tevy panorama remains visible beneath it. Medium 12 steps, high 16, cinematic 18; disabled on low quality. |
| 8 · God rays | Local translucent light shafts through ceremonial architecture, physically inspired raymarched local shafts in Aurelia and authored colonnades; intentionally not forced into open urban exterior. |
| 9 · Cinematic finish | EffectComposer with HDR UnrealBloomPass, restrained color grade/vignette/grain, optional Bokeh DoF, high-quality GTAO pass, ACES tone mapping. Medium adaptive resolution; low quality disables heavy post/volume. |

## Verification
- Three V3 scenes: all 14 authored shots rendered with zero missing asset/scene errors, including full 3D effects. First-pass cloud speckling diagnosed and smoothed; cloud horizon sphere eliminates a rectangular edge.
- GTAO Cinematic mode rendered successfully in Neon Harbor (cinematic high screenshot).
- Maplewood: five representative locations captured, no runtime asset errors; cove reserve pond repaired and visually rechecked.
- Local source files were changed in the existing Frame Studio environment; no new remote hosting, no protected audio, no public sharing.
- Six new world modules reuse the pipeline, with context-appropriate effects and actual local shot captures. Blackthorn, Crown & Chronicle, Velocity Ridge, Rosewater, Parallax and Verdant Kingdom were inspected and visually refined. See IMPLEMENTATION_PROGRESS.md and the preview QA files for verification evidence.
