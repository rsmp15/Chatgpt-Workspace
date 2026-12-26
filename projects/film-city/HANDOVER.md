# Film City V3 — local Three.js world atlas

Status: explicitly paused by Ritesh on 25 Dec. Do not resume until he says PC is online for this project. No local edits or R2 upload/deletion confirmed.

Local project: D:\03_STARTUP\Make Money\tools\roblox-kits\local-render-studio\three-assets
World folder: components/film-v3
Local atlas: http://127.0.0.1:8766/components/film-v3/index.html
Asset API: http://127.0.0.1:8766/api/library

Read FILM_CITY_V3_MASTERPLAN.md, CINEMATIC_TECHNIQUE_MATRIX.md, SCENE_BUILDER_GUIDE.md, WORLD_CATALOG.json, world-engine.mjs, two existing world modules. Shared renderer world-engine.mjs, scene-kits.mjs has 42 reusable set kits. Owner works on transport, merfolk, celestial, rockfolk, superhero, space, desert, winter, contemporary interiors and prehistoric worlds. Do not edit those or shared registry.

Build only new uniquely named world-<name>.mjs modules and own assets. Cinematic Roblox-inspired dedicated flagship world of 8–12 interconnected filmable sets: architecture/interiors, landscapes/props/vehicles/characters, interactions and environmental animation, meaningful camera shots. Actual available local 3D assets plus procedural Three.js geometry, detailed PBR, terrain, instanced foliage, moving water/mist as appropriate, atmosphere and color grade; no terrain edges or empty sets. Provide ID, zone/shot list, asset manifest and animation details. Verify syntax, Three.js construction, actual asset lookups and animation, camera clearance, real renderer screenshots, inspect/fix/retest. Performance target Ryzen 7 7730U, 16 GB RAM, integrated Radeon. No paid deployment.

Cloudflare R2 is intended central private asset store: frame-studio-assets bucket, preserve folder structure, read existing manifest/config without exposing secrets, reuse verified objects. Local renderer still uses local library; integrate authenticated on-demand resolver and caching before any removal. Verify remote objects AND rendered models before deleting local copies. Source and authored modules stay local.
