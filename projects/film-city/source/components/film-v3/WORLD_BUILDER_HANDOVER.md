# World-builder handover

Project root: D:\03_STARTUP\Make Money\tools\roblox-kits\local-render-studio\three-assets
World source: components/film-v3
Local director: http://127.0.0.1:8766/components/film-v3/index.html
Local model catalog: http://127.0.0.1:8766/api/library

## Read first

- FILM_CITY_V3_MASTERPLAN.md, CINEMATIC_TECHNIQUE_MATRIX.md, SCENE_BUILDER_GUIDE.md
- WORLD_CATALOG.json, ASSET_MANIFEST.json, ORIGINAL_CAST_CATALOG.json
- world-engine.mjs and two authored world modules (e.g. world-coast.mjs and world-lithic.mjs)
- scene-kits.mjs; 54 authored component kits and 12 compound blueprints with local reusable models.

## Paste-ready project instruction

Create a new original Three.js flagship world with 8–12 distinct interconnected, richly dressed cinematic film locations. Start with the intended stories, scene identity, character actions, layout, transportation, interior and exterior continuity. Use actual local assets from the catalog and original procedural geometry. Include appropriate SDF terrain, realistic materials, instanced foliage, lamps and signs, cinematic water/current/mist, practical indirect lighting and soft shadows, volumetric atmospheric effects and camera framing. Keep a coherent visual style and avoid blank foregrounds, giant clipped objects, horizon seams and overly bright bloom.

The world module has a stable ID, title, genre, lighting/sky, authored zones/camera shots, build(ctx), optional update(ctx,t,dt), bounds and optional groundHeight(x,z). Use ctx.asset for catalog models and ctx.actor for approved roster. For new original articulated cast, export ORIGINAL_CAST metadata and createOriginalCharacter(id) -> {object: THREE.Group, update(time,dt,action)} if feasible; animal factories can export ORIGINAL_ANIMALS/createOriginalAnimal. Factories must not build the world and should retain caller-owned transforms, expose supported actions, and validate every action.

Create new uniquely named world-<name>.mjs and isolated helpers. During concurrent work, do not modify shared world-engine/index/registry or other agents' files. Provide exact IDs, authored sets, camera names, import counts, original rigs and their actions, model provenance and real tests. Check all requested models/LOD URLs, Node/Three scene construction, camera clearance, animation and finite matrices. Capture the actual local renderer and inspect shots before publishing; refine visibly bad compositions. Protect performance on Ryzen 7 7730U + integrated Radeon, 16 GB RAM, and only load one world at a time.

## Cloudflare R2

Existing private bucket: frame-studio-assets. The 12 original character uploads were verified earlier. Other local catalog assets and newer uploads have not all been independently verified remotely. Current working renderer resolves files through its local asset API, not R2 cold storage. Existing R2 folder names and actual objects should be checked before uploading; do not duplicate already verified content, expose credentials, switch public access on, or remove local files until authenticated R2 reads and actual model rendering are verified.

Remote asset resolution should be authenticated, on-demand, cached, with verified content lengths/hashes, correct CORS/expiry behavior and a reversible migration. Keep world sources, project config and authored rig factories locally. No public or paid deployments unless explicitly authorized.

## Quality expansion source modules
- QUALITY_UPGRADE_GUIDE.md and ROOM_ANNEX_CATALOG.json document connected practical rooms.
- nature-botany.mjs and nature-animals.mjs provide reusable original 13 plants and 9 wildlife species. Stage and Living Asset Studio load those factories on demand.
- world-ecology.mjs adds detailed ambient plant and wildlife placement at actual catalog tree anchors without covering camera sightlines. asset-fidelity.mjs adds eligible local material micro-detail without changing original albedos, geometry or rig clips.
- Do not remove or overwrite existing stable character IDs, saved-scene compatibility or approved GLB source assets.
