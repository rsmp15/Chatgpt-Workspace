# Latest Epoch realism pass

Epoch's 11 scenes and 13 reusable dinosaur identities were revised and locally reverified. See [the before/after and realism ledger](EPOCH_REALISM_PASS.md). Current world-atlas total: 4,786 model and approved cast placements; 253 authored camera setups across 20 worlds.

---

# Latest detailed quality update

20 worlds, 253 cameras, 4,619 imported placements, 73 reusable living assets, 66 layout kits. See [full quality ledger](QUALITY_UPGRADE_PROGRESS.md), [Living Asset Studio](living-assets.html) and [quality guide](QUALITY_UPGRADE_GUIDE.md).

---

# Film City World Atlas - expanded local production

- World Atlas: /components/film-v3/index.html
- **20 runtime-verified flagships** across 158 authored camera setups.
- 2,912 imported local model and approved cast placements, plus 68 in-world original procedurally articulated character/creature placements; repeated placements are not unique assets.
- **51 reusable original rigs** from merfolk, deities, rockfolk, superheroes, alien researchers, prehistoric animals and a pack camel; each has a standalone Three.js character factory and its own supported actions. These are original designs and not official franchise asset exports.
- **54 reusable spatial layout designs**: 42 component kits, 12 multi-set blueprints, 162 unique local model slugs. Layout composition and scene versions persist locally. All source files stay on the Windows PC.
- Nine-technique real-time cinematic shared renderer (SDF, procedural architecture, foliage instancing, animated water/mist, physical shading, sky IBL, optional GTAO, 3D cloud density, ray effects and tone grading). IBL/GTAO approximates indirect light; not path-traced GI.

| Flagship | Imported placements | Original rig placements | Authored cameras | Renderer preview |
|---|---:|---:|---:|---|
| Maplewood Film City | 404 | 0 | 15 | [Preview](./previews-cinematic/maplewood-0.png) |
| Neon Harbor | 114 | 0 | 4 | [Preview](./previews-cinematic/neon-harbor-avenue-final.png) |
| Emerald Coast | 192 | 0 | 5 | [Preview](./previews-cinematic/emerald-coast-harbor-cove-final.png) |
| Aurelia Sky Sanctum | 86 | 0 | 5 | [Preview](./previews-cinematic/aurelia-sanctum-golden-entry-final.png) |
| Blackthorn Estate | 187 | 0 | 5 | [Preview](./previews-cinematic/blackthorn-iron-gate.png) |
| Crown and Chronicle | 103 | 0 | 5 | [Preview](./previews-cinematic/crown-and-chronicle-kings-approach.png) |
| Velocity Ridge | 101 | 0 | 5 | [Preview](./previews-cinematic/velocity-ridge-grid.png) |
| Rosewater Gardens | 148 | 0 | 5 | [Preview](./previews-cinematic/rosewater-wedding-aisle.png) |
| Parallax | 80 | 0 | 5 | [Preview](./previews-cinematic/parallax-impossible-hours.png) |
| Verdant Kingdom | 138 | 0 | 5 | [Preview](./previews-cinematic/verdant-kingdom-verdant-gate.png) |
| Pantheon of the First Light | 62 | 6 | 9 | [Preview](./previews-cinematic/pantheon-first-light-pantheon-palace.png) |
| Lithic – Rockfolk Kingdom | 52 | 20 | 10 | [Preview](./previews-cinematic/lithic-giant-awakens.png) |
| Meridian Interchange | 207 | 0 | 13 | [Preview](./previews-cinematic/meridian-interchange-intercity.png) |
| The Pearl Kingdom · Oceans Below | 138 | 10 | 8 | [Preview](./previews-cinematic/ocean-pearl-palace.png) |
| Saffron Expanse | 134 | 6 | 8 | [Preview](./previews-cinematic/saffron-expanse-saffron-bazaar.png) |
| Everyday Interior Studios | 162 | 0 | 14 | [Preview](./previews-cinematic/interiors-living-hero.png) |
| Frostfall Alps | 193 | 0 | 9 | [Preview](./previews-cinematic/frostfall-alps-market.png) |
| Altair Orbit - The Helios Expedition | 95 | 4 | 10 | [Preview](./previews-cinematic/altair-orbit-arrival-pad.png) |
| Epoch · Before the First Horizon | 149 | 13 | 8 | [Preview](./previews-cinematic/epoch-river-crossing.png) |
| Helix Metropolis | 167 | 9 | 10 | [Preview](./previews-cinematic/helix-metropolis-hero-profile.png) |

## Local verification
All new worlds were built, loaded/rendered in isolated Chrome WebGL on the user's Windows PC; each authored camera was captured and inspected. Visual refinements were retested on changed views and additional relevant compositions. The runtime QA manifests list loaded vs requested placements, source asset URLs, actual camera screenshots and errors. Browser evidence is under previews-cinematic; earlier baseline and targeted refinement tests are retained.

The shared renderer dynamically imports one active scene with zone streaming and releases previous worlds. Medium adaptive is the recommended editing mode; Cinematic adds GTAO and more expensive image effects. Software WebGL QA is not an integrated Radeon FPS benchmark or a claim of game-engine physics.

## Reusable production workflow
Stage > Original Character Library exposes the new authored rigs, including supported animations. The approved 18 original Frame Studio character GLBs are separate. Sets > Scene Builder stamps editable local models; position, yaw, scale, and visibility remain adjustable; set removal and per-prop removal are supported. Save named scene versions, restore after reload, annotate authored cameras, export a source scene recipe. See SCENE_BUILDER_GUIDE.md and WORLD_BUILDER_HANDOVER.md.

## Next work / boundaries
An authenticated R2 on-demand asset resolver remains a separate task. The local runtime was not migrated to private R2 storage or purged. Direct animated video export, full collision/navmesh, advanced action choreography and meaningful large-scale automatic spatial generation remain additional work. No claim of 100,000 unique finished scenes; the current worlds and composable blueprints are a verified actual foundation.

## Final interactive QA
- [Scene builder browser QA](./previews-cinematic/scene-builder-qa.json): placed and edited a kit, staged/animated approved cast, annotated a shot, saved a named version, removed/restored, reloaded, and placed/removed a compound multi-set blueprint; zero reported browser or scene errors.
- [Original cast browser QA](./previews-cinematic/original-cast-browser-qa.json): staged seven representative rigs covering all seven character/animal families in a different world, changed actions, reloaded and restored seven staged entries; zero reported browser or scene errors. All 51 factories and 252 declared action options were validated through actual Three construction/update.
- [20-world contact sheet](./previews-cinematic/world-atlas-showcase.jpg): actual renderer stills. No generated concept artwork.
