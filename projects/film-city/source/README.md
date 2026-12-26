# Frame Studio — Three.js modular asset library

38 original, separately reusable glTF 2.0 models grouped by character, nature, architecture, props, complete environments, and materials. These are newly authored, modular Roblox-inspired components for the next production workflow, not a re-export of the protected Roblox game asset catalog and not a revised full Bubbles movie. No external textures or music are included. Geometries, named nodes and PBR materials are authored in Three.js. Characters use separately named, hierarchical poseable joints; they are not pre-skinned Roblox R15 animation files.

## Open the browser studio on Windows

1. Extract the full studio ZIP into a folder, preserving its directory structure.
2. Double-click `Start-Asset-Studio.cmd` (requires Node.js, already installed on your PC). The interface runs at **http://127.0.0.1:8766/**. The server binds ONLY to loopback; it has no network upload or public access. The computer must stay awake while using it.
3. Choose a component, orbit/zoom it, switch lighting presets, and download its separate GLB model or source module. WebGL uses the browser's graphics backend; if the browser cannot render 3D, the files remain downloadable.
4. Existing Node and Three.js module copies are vendored for the viewer, so no npm install or paid service is needed for normal use. If you want to regenerate all GLB files from code, run `npm ci` followed by `node export-models.mjs`.

## File structure

- `models/characters`: six individual poseable figures.
- `models/nature`: trees, shrubs, flower bed, grass, rocks, water, and full park terrain.
- `models/buildings`: houses, shops, school, roads, fence and interior.
- `models/props`: vehicle, rides, furniture, magic shoes, bubble, wand, gift, fountain and other individual props.
- `models/environment`: four composed scene layouts.
- `models/materials`: PBR sample objects.
- `components/`: separate reusable JavaScript factories plus independent camera/lighting presets.
- `asset-manifest.json`: exact source filenames, dimensions, mesh counts and sizes.

All GLB files were generated directly from the corresponding Three.js component code with GLTFExporter and successfully imported back into Three.js. For large scenes, use individual assets rather than copying a whole environment. The app previews components individually; it is not yet a complete automated two-minute video generator. The separate Blender dashboard can render the existing Every Door project locally, and the separate Midnight project contains the Remotion-based video engine.

### Reusing a component

```js
import {createHero} from './components/characters.js';
import {createDeciduousTree} from './components/nature.js';
import {createShop} from './components/buildings.js';
const hero = createHero();
const tree = createDeciduousTree({seed: 123, autumn: false});
const shop = createShop({label: 'CAFE'});
scene.add(hero, tree, shop);
tree.position.set(-3, 0, -4);
shop.position.set(4, 0, -5);
```

Exported GLBs are editable in software that supports glTF 2.0. Check any third-party assets and audio you add for publishing permission. User-provided original stories and media are not included in this asset pack.
