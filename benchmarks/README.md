# 3D Model-Prep Benchmarks (GLB vs FBX vs VRM vs 3MF)

Open CC0 benchmark dataset and zero-dependency Node.js CLI for measuring 3D asset byte weight, gzip size, triangle counts, bone counts, and texture payload ratios across **Shopify 3D / WebGL**, **Apple AR Quick Look**, **Godot 4 / Unity / Three.js**, **VRChat Quest**, **Roblox UGC**, and **FDM/Resin 3D printing**.

- **Interactive zero-upload browser benchmarker:** [almighty.you/3d-model-prep-benchmarks](https://almighty.you/3d-model-prep-benchmarks)
- **Batch convert up to 200 models locally (.zip / folder):** [almighty.you/batch-3d-model-converter](https://almighty.you/batch-3d-model-converter)
- **Draco + Meshopt + WebP GLB compressor:** [almighty.you/glb-compressor](https://almighty.you/glb-compressor)
- **Polygon reducer:** [almighty.you/polygon-reducer](https://almighty.you/polygon-reducer)
- **3D printer calibration & STL printability:** [almighty.you/3d-printer-calibration-calculator](https://almighty.you/3d-printer-calibration-calculator)

## Key Measured Findings (2026-12-26, CC0 Samples)

| Character (CC0) | Tris / Bones | GLB (Draco+WebP) | MMD PMX (.zip) | Binary FBX | VRM Avatar | VRChat (.zip) |
| --- | --- | --- | --- | --- | --- | --- |
| Fox Adventurer | 58,712 / 65 | **1.39 MB (1.0x)** | 2.40 MB (1.7x) | 8.64 MB (6.2x) | 12.09 MB (8.7x) | 15.05 MB (10.8x) |
| Silver Mage | 59,308 / 65 | **1.41 MB (1.0x)** | 2.56 MB (1.8x) | 9.02 MB (6.4x) | 12.45 MB (8.8x) | 15.73 MB (11.2x) |
| Dwarf Blacksmith | 58,508 / 65 | **1.38 MB (1.0x)** | n/a | 8.49 MB (6.2x) | n/a | n/a |
| Stage Singer | 60,796 / 65 | **1.32 MB (1.0x)** | n/a | n/a | 7.71 MB (5.8x) | n/a |

### Texture Payload Dominance (PNG vs WebP)

| Asset | Pipeline | Raw Size | Gzip Size | Triangles | Texture Share |
| --- | --- | ---: | ---: | ---: | ---: |
| `orc-cook.glb` | Uncompressed PNG PBR | 4.53 MB | 4.03 MB | 8,660 | **67.3%** (3.05 MB) |
| `war-boar.glb` | Uncompressed PNG PBR | 3.23 MB | 2.95 MB | 7,316 | **81.8%** (2.64 MB) |
| `singer.glb` | Draco + WebP GLB | 1.32 MB | 1.11 MB | 60,796 | **10.9%** (148 KB) |
| `orc-print.glb` | Draco mesh-only GLB | 1.38 MB | 1.35 MB | 260,000 | **0.0%** (5.6 B/tri) |
| `orc-32mm.3mf` | Watertight slicer 3MF | 4.74 MB | 4.73 MB | 260,000 | n/a (3.4x vs Draco GLB) |
| `dinosaur.glb` | Meshopt + Quantized + WebP | 1.22 MB | 982 KB | 148,194 | **6.3%** (8.7 B/tri) |

## Quickstart CLI (Node.js 18+, Zero Dependencies)

```bash
node bench-3d.mjs ./my-character.glb
node bench-3d.mjs ./assets --markdown
node bench-3d.mjs ./assets --json
```

Released under **CC0 1.0 Universal (Public Domain)**.
