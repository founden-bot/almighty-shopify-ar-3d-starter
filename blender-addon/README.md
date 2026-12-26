# Almighty Blender GLB & Mixamo Prep Toolkit + Rigged Character Pack (v1.0)

Everything you need to audit, normalize, and export clean game-ready 3D assets from Blender 4.x/5.x into Three.js, Godot 4, Unity, Unreal Engine, and Roblox Studio, plus 6 commercial-ready CC0 3D models.

## Included in this package
- `almighty_glb_prep.py`: Zero-dependency Blender 4.0+ / 5.0 add-on (View3D > N-panel > Almighty):
  - Live selection audit: triangles, Roblox 20K limit check, WebGL 50K budget check, non-manifold edge count, unapplied scale/rotation, >2K texture detection, and armature bone count.
  - One-click **Normalize & Ground (Z=0)** transform apply & floor alignment.
  - One-click **Export WebGL GLB (Draco)** and **Export Mixamo / Unity FBX** (embedded textures, no leaf bones).
- `assets/orc-cook-rigged.glb` + `assets/orc-cook-mixamo.fbx`: 8,660-triangle rigged & animated game character (78-bone humanoid skeleton).
- `assets/knight-prop.glb`, `assets/bust-sculpture.glb`, `assets/fox-lowpoly.glb`, `assets/teapot-pbr.glb`: PBR textured props ready for Three.js, Blender, Godot, and Unity.
- `examples/threejs-load-draco.html`: Runnable Three.js + DRACOLoader + AnimationMixer starter.

## Need custom rigged characters, props, or studio credit packs?
- **Custom rigged & animated characters (4 for $15, or $5 single, inspect in 3D before paying):** https://almighty.you/game-characters
- **Maker & Studio credit packs ($15 for 10 models, $50 for 35 models, commercial rights included):** https://almighty.you/pricing#packs
- **Studio monthly rollover plans ($29/mo+):** https://almighty.you/studios
- **Free local browser GLB compressor (Draco + WebP, zero upload):** https://almighty.you/glb-compressor
- **Free local browser .blend to GLB/FBX/STL converter:** https://almighty.you/blend-to-glb

## License
- `almighty_glb_prep.py` and `examples/`: MIT License (O-mega Enterprise, Inc.).
- `assets/*`: CC0 1.0 Public Domain (commercial and personal use with zero attribution required).
