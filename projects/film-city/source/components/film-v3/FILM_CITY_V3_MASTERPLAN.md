# Film City V3 — masterplan

## Audit and constraints
- Existing Maplewood route: /components/film-city.html. 15 camera setups, 398 verified Tevy model placements (87 distinct LOD asset URLs), three Tevy panoramas, six characters selected from the approved original roster, two animated waterfalls. Source and scene manifest remain intact.
- Frame Studio asset catalog: /api/library, 1,807 records, including the 18 approved editable characters with fourteen clips each.
- Local browser, Three.js 0.187; local Tevy GLB/JPG asset catalog with source/size/license; use its real paths. R2 private mode has not been configured as a cold asset source; no remote-access claim and no local file deletions.
- The laptop has 16 GB RAM and integrated Radeon graphics. Avoid loading multiple worlds at once. The previous city master shot was materially heavier than close cameras.
- This folder is not currently a Git worktree. Keep scoped files and verification evidence here instead of claiming commits.

## Architecture
- WORLD_CATALOG.json is the search/registry source of truth. Only playable, authored environments have module or legacy URL. Planned cards do not claim completed content.
- A shared Three.js renderer dynamically imports one world module at a time. Zones are independently queued, loaded when near or when a shot requires them, and optional distant zones are hidden outside their viewing radius. Cached GLTF templates are shared inside the active world; teardown disposes its resources before teleporting.
- Sky panoramas from Tevy; shot presets, camera focal length/exposure, real optional Bokeh depth-of-field, camera paths and authoring tools.
- World modules own geometry, meaningful model placements, lighting art direction, camera scenes, terrain and optional update hooks. They do not rebuild the shared renderer.
- Each scene reference has stable world, zone and shot IDs. Asset manifest records exact local catalog URLs, source, license and file size for loaded models and skies. Authored worlds may stage only approved original cast members; users can stage approved Frame Studio characters in the director.
- No audio generated or imported. Ambient audio configuration is a later step requiring authorized inputs.

## Flagship-first rollout
1. Preserve Maplewood as the modern town flagship.
2. Build Neon Harbor (city / sci-fi), Emerald Coast (nature / adventure), Aurelia Sky Sanctum (divine / fantasy). Visually inspect actual renderer screenshots and verify controls.
3. Built and runtime-verified flagships: Blackthorn Estate (horror), Crown and Chronicle (history), Velocity Ridge (motorsport), Rosewater Gardens (romance), Parallax (surreal), Verdant Kingdom (original magic).
4. Deepen flagship interiors and staging before adding seeded era/weather/time-of-day combinations. Add procedural districts only with valid asset bundles and shot access, never count empty variants.
5. Implement proper walk collision/navigation, terrain continuity, persistent world edits and streaming budgets. Adapt device quality to measured GPU/CPU performance, not marketing claims.
6. Progress toward 100,000 discoverable, meaningful seed recipes rather than one hundred thousand duplicate files. Count only actual runnable recipes and record runtime verification separately.

## Director acceptance criteria
Search/filter atlas; teleport; orbit/free movement/walk; location cameras; focal length, exposure and optional Bokeh; lighting/weather presets; aspect guides, clean viewport; shot keyframes, bookmarks, path JSON, playback; asset selection, transforms and hide; user-triggered approved cast spawn. Phase-one walk mode uses bounds, not a full navmesh; interior entrance/collision systems and video-recording pipeline are future steps. Each function must be exercised before published as verified.

## Production milestone
- 10 flagship worlds, 59 camera setups, 1,553 imported model/actor placements.
- The nine-technique pass and local visual QA are documented in CINEMATIC_TECHNIQUE_MATRIX.md and IMPLEMENTATION_PROGRESS.md.
- The 100,000 meaningful spatial recipe target remains a future phase, not current content.

## Expanded flagship milestone
- 20 flagships and 158 camera setups; 54 reusable spatial kit/blueprint designs and 51 standalone original character/creature factories.
- Transit, celestial, rockfolk, underwater, superhero, orbital, desert, snow, contemporary interiors, and prehistoric worlds extend the original ten.
- Persist editable sets, cast, action choices, individual props, annotations and scene versions in local browser storage.
- Continue expanding original modular spatial content and licensed asset coverage; do not inflate a count from seeds or duplicated files.
