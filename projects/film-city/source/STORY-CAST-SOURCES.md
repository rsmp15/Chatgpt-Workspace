# Story cast sources

Milo, Ivy, Nico, Grandma, Lila and Joss are adaptations of the local Frame Studio characters in components/characters.js. The comparison renders use the original models in models/characters with the same camera and lights as each adaptation. Milo uses hero.glb.

The editable source is story-cast.mjs. The 14 clips per character use the existing local varsity-npc.glb animation tracks with additional expression rigging. See motionCapture and motionLibrary in components/motion-lab-manifest.json for the original capture credits, trials and conversions.

To rebuild from three-assets with the local preview running, run node story-cast.mjs, python .six/render.py and python .six/install.py in order. Refresh the local catalog server after installation. The install script preserves its initial backups in .six/backup.
