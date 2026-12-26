# Film City — large interior, character, animal and botanical quality pass

## Where to work

- World Atlas: /components/film-v3/index.html
- Living Asset Studio: /components/film-v3/living-assets.html
- Local source: world-*.mjs; shared world-room-annexes.mjs, world-ecology.mjs, asset-fidelity.mjs
- ORIGINAL_CAST_CATALOG.json: 73 original reusable living assets, comprising 51 existing upgraded character/creature identities, nine additional wildlife species and thirteen botanical identities.
- ROOM_ANNEX_CATALOG.json: connected multi-room layouts across eight original worlds. Each practical room is 21×18 meters with 5.9-meter structural ceiling, continuous corridor thresholds, actual doors, rear windows, outdoor planted terraces, architectural trim, coffered/beam details, practical lamps and theme-specific furniture.

## Living Library

The 51 existing original procedural rigs were retained and refined, preserving stable IDs and action names. Merfolk, rockfolk, deity, dinosaur, superhero, alien and camel rig upgrades are authored in their existing modules or unique model helper source files. Original approved GLB roster remains intact: the shared fidelity pass adds subtle named-material micro-normal detail to eligible skin, hair, clothing, nature and animal materials while preserving original albedo, facial decals, geometry, skinning and clips. Authored normals are never overwritten.

The nine extra animal identities include deer, fox, wolf, rabbit, squirrel, kingfisher, koi, tortoise and butterfly; the thirteen new detailed plants include oak, red maple, willow, blue cedar, date palm, plum blossom, bamboo, sword fern, philodendron, grasses, ivy, rose and water reeds. The new plants feature nonrepeating branch and shape variation and actual independently animated breeze pivots. Wildlife supports species-specific grounded or flying/swimming motion, feeding, idle/looking actions as appropriate.

Living Asset Studio is a dedicated single-rig live local renderer with filter/search, action selector, wind and playback, orbit navigation, and still capture. In Director Stage, assets now support separate position, yaw, elevation and scale controls with locally persisted transforms and actions. The engine loads the factory module only when required.

## Practical interiors

Twenty flagship worlds remain the foundation. Added genuinely furnished multi-room film sets instead of cloning static exterior façades. New features include hospital and school rooms, modern residential kitchens and bedrooms, science and conference rooms, transport terminals, airport baggage and check-in, royal and medieval rooms, merfolk palace suites, mountain lodges, race garages, futuristic HQ floors and orbital habitation. No claim that every exterior building in a world is fully enterable.

66 scene designs (54 component kits and 12 compound blueprints), 225 distinct verified local model slugs; 12 additional detailed room furnishing kits are individually editable and persist in saved scene versions.

This is local authoring and rendering, not a game-engine full navigation simulation. Authored interior sets are linked through room doorways; some original-world annexes are separated from the outdoor backlot as production stages and are accessible through the location camera. No public deployments, no additional R2 uploads or local deletions.

Production evidence and exact final counts are in IMPLEMENTATION_PROGRESS.md, WORLD_CATALOG.json, ASSET_MANIFEST.json, and the local renderer screenshot QA files.
