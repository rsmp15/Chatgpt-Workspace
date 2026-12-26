# World Atlas expansion: scene builder

Open any V3 flagship world and select **Sets** in Director Studio.

## Compose meaningful scenes instead of duplicate files

- 54 curated component kits and 12 multi-set production blueprints across 11 families, using 225 distinct existing local model slugs. Every kit has authored spatial relationships, model sizes, anchors and a measured staging footprint.
- Road, railway, metro/tram, airfield, airliner, helicopter, ferry, marina, submarine support, cable-lift, snow, futuristic and civilian orbital transport.
- Street market, café, home, classroom, hospital, laboratory, sports, campsite, ceremony, temples, magical workshops, ruins, coral reefs and alien landscapes.
- Set placement uses the current camera target as origin. Select an open site, scale the whole composition, rotate it, and set vertical offset for upper floors or water. Authored/mirrored/seeded arrangements keep relative spacing. The seeded layout selects quarter-turns and reflection deterministically; it is not an unconstrained city generator.
- Each model is individually selectable in Stage > Pick prop, with X/Y/Z, yaw, scale and visibility. Remove a whole set, or remove any placed prop. None of the original scene geometry is overwritten.
- Placement is intentional rather than automatic collision detection. Check the chosen location, footprints, floor level, and camera angle; water and elevated platforms require appropriate lift.

## Persistent production workflow

Placed sets, individual added props, approved character staging, animation clip selections, markers, native prop overrides, camera paths, bookmarks and shot notes persist in the local browser. Use Save scene version to keep alternate shots/layouts independent; Restore returns a saved camera, atmosphere, local set arrangement, cast and annotations. Export scene JSON produces a reproducible machine-readable scene recipe referencing existing assets, not a baked video or exported model bundle.

The number of conceivable combinations grows with the set catalogue and worlds, but only authored flagship locations and separately verified arrangements are counted as complete. We do not claim 100,000 separately built scenes. The editor currently caps each world at 200 user-added props, 30 staged actors/markers, and 12 named scene versions for laptop performance. Original worlds remain available with zero user-added props.

No remote files or external accounts are required to add these local sets. Stage > Original Character Library exposes 73 original reusable living assets from merfolk, elemental pantheon, rockfolk, superheroes, alien researchers, dinosaurs, camel, nine additional animal species and thirteen detailed original botanical species. Each has factory-specific animation choices and persists in saved versions; these are reusable procedural Three.js sources, not GLB exports. The original 18 approved GLB roster remains separate.

For detailed individual character, wildlife and botany inspection, open [Living Asset Studio](living-assets.html). Original Stage objects now include direct X/Y/Z, yaw and scale controls. Twelve larger furnishing kits are in the Detailed interiors category.
