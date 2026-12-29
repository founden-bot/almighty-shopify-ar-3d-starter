# Shopify 3D & Apple AR Quick Look Starter Kit (GLB + USDZ)

Runnable MIT starter kit for adding interactive 3D and Augmented Reality (AR) product models to **Shopify** (native Dawn / Online Store 2.0, **$0/month viewer fee**) and headless storefronts (Hydrogen, Next.js, WooCommerce) using `<model-viewer>`, binary **GLB (< 15 MB, targeting < 4 MB mobile)**, and **64-byte aligned Apple AR Quick Look USDZ**.

Live interactive samples, local 15 MB pre-flight checker, and 48-hour commercial SKU sprints:
- **[Shopify 3D Models & AR Pipeline](https://almighty.you/shopify-3d-models?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter)**
- **[CAD & STEP to Web GLB / USDZ Pipeline (zero-upload WebAssembly)](https://almighty.you/cad-to-web-3d?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter)**
- **[Almighty for Studios, Agencies & E-Commerce Teams](https://almighty.you/studios?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter)**

---

## Included in This Repo

1. **`index.html`** - Zero-build `<model-viewer>` page loading live CC0 product GLB + Apple USDZ samples with Android Scene Viewer and iOS AR Quick Look enabled.
2. **`shopify-section-3d-model.liquid`** - Drop-in Shopify Online Store 2.0 Liquid snippet rendering native Shopify 3D media (`media.media_type == 'model'`) with **$0/month SaaS app fees**.
3. **`scripts/check-shopify-glb.mjs`** - Zero-dependency Node CLI to audit a local folder of `.glb`, `.usdz`, `.step`, `.fbx`, or `.stl` files against Shopify's **15 MB hard cap** and **4 MB mobile-fast target**.

---

## Quickstart

```bash
# 1. Audit your local product 3D models folder against Shopify's 15 MB / 4 MB rules
node scripts/check-shopify-glb.mjs ./models

# 2. Preview the runnable <model-viewer> + iOS AR Quick Look demo locally
npx serve .
```

---

## Free CC0 Commercial Product Samples (Verified Specs)

| Sample SKU | Web GLB (Shopify / Android) | Apple AR Quick Look USDZ | Triangles | Shopify 15 MB Cap |
| :--- | :--- | :--- | :--- | :--- |
| **Ceramic Vessel** | [teapot.glb](https://almighty.you/models/teapot.glb) (1.24 MB) | [ceramic-vessel.usdz](https://almighty.you/samples/commercial/ceramic-vessel.usdz) (2.98 MB) | 38,636 | Pass (92% under) |
| **Potted Decor** | [cactus.glb](https://almighty.you/models/cactus.glb) (749 KB) | [potted-cactus.usdz](https://almighty.you/samples/commercial/potted-cactus.usdz) (1.65 MB) | 15,928 | Pass (95% under) |
| **Hard-Surface Prop** | [knight.glb](https://almighty.you/models/knight.glb) (883 KB) | [sentinel-figure.usdz](https://almighty.you/samples/commercial/sentinel-figure.usdz) (1.72 MB) | 15,670 | Pass (94% under) |

---

## 2026 Shopify 3D & CAD-to-Web Cost Comparison

| Path | Cost | Turnaround | Viewer Fee | Link |
| :--- | :--- | :--- | :--- | :--- |
| **Local Browser Tools (Zero Upload)** | Free daily tier / Unlimited pass from $3 | Instant | $0/mo | [GLB Compressor](https://almighty.you/glb-compressor?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter), [GLB to USDZ](https://almighty.you/glb-to-usdz?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter), [STEP to GLB](https://almighty.you/step-to-glb?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter) |
| **Almighty Self-Serve Studio** | $5 (3 models) or $29-$249/mo rollover plans | Minutes | $0/mo (Shopify native) | [Studio Plans](https://almighty.you/studios?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter#studio-plans) |
| **Almighty 48h SKU / CAD Sprints** | $29 / SKU, $299 / 10 SKUs, $499 / 20 SKUs | 48 hours | $0/mo (Shopify native) | [Order SKU Sprint](https://almighty.you/shopify-3d-models?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter#order) |
| **Pay-Per-Call Agent 3D API (HTTP 402)** | $1.00 / textured GLB (no API key) | ~1-2 min | $0/mo | [API Docs](https://almighty.you/ai-3d-api?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter) |

Full technical guides:
- [Shopify 3D Models in 2026: GLB & USDZ Size Limits, Pricing, and Zero-App AR Workflow](https://almighty.you/blog/shopify-3d-models-glb-usdz-size-limits-pricing-and-workflow-guide?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter)
- [STEP & CAD to Web GLB, Apple USDZ, and 3D Print Pipeline (IP-Safe Guide)](https://almighty.you/blog/step-cad-to-glb-usdz-web-configurator-and-3d-printing-pipeline-guide?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter)

## License

MIT License (code) and CC0 (linked sample 3D models).


## Pre-Flight Validation (Shopify, Google Shopping & Amazon)

- **CLI validator (zero dependencies, MIT):** [founden-bot/ecommerce-3d-model-validator](https://github.com/founden-bot/ecommerce-3d-model-validator) checks GLB file size (15 MB Shopify auto-optimize line), `KHR_draco_mesh_compression` (breaks iPhone USDZ auto-conversion), Google Merchant Center 15 MB limits, and Amazon 200K triangle / 2K-4K square texture rules.
- **Free browser checker & compressor (zero uploads):** [Almighty Store-Ready 3D Model Checker](https://almighty.you/ecommerce-3d-model-checker)
- **Commercial licensing & 2026 cost guides:** [AI 3D Model Generator Commercial Licenses Compared (2026)](https://almighty.you/blog/ai-3d-model-generator-commercial-use-licenses-compared) | [How Much Does a 3D Model Cost?](https://almighty.you/blog/how-much-does-a-3d-model-cost-game-characters-product-models-cad)


## Q1 2027 Zero-Dependency GLB Preflight CLI (`v1.2.0`)

Audit `.glb` exports locally in CI before shipping to **Shopify WebAR**, **Architectural Visualization WebGL / iPad AR**, or **Unity / Unreal / Godot / Roblox**:

```bash
node bin/preflight.mjs ./models/ --strict-shopify
node bin/preflight.mjs ./interior-props/ --strict-archviz --json
```

### Verified CC0 Benchmark Results

| Model | Web GLB Size | Triangles | Textures | Dimensions (m) | Shopify <4MB | ArchViz <5MB | Roblox <=20k |
|-------|-------------|-----------|----------|----------------|--------------|--------------|--------------|
| `teapot.glb` | 1.24 MB | 38,636 | 3 WebP | 1.00 x 0.93 x 0.76 | PASS | PASS | FAIL |
| `cactus.glb` | 0.73 MB | 15,928 | 3 WebP | 0.70 x 1.00 x 0.68 | PASS | PASS | PASS |
| `knight.glb` | 0.86 MB | 15,670 | 3 WebP | 0.53 x 1.00 x 0.54 | PASS | PASS | PASS |
| `fox-game.glb` | 1.39 MB | 58,712 | 4 WebP | 0.85 x 1.60 x 0.39 | PASS | PASS | FAIL |
| `mage-game.glb` | 1.41 MB | 59,308 | 4 WebP | 1.03 x 1.80 x 0.50 | PASS | PASS | FAIL |

### Commercial 3D Pipelines & Asset Packs (Q1 2027)

- **ArchViz (IFC, Rhino 3DM, STEP to Web GLB & Apple USDZ):** https://almighty.you/archviz-3d-models?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter
- **Commercial 3D Asset Packs & Free CC0 Samples:** https://almighty.you/3d-asset-packs?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter
- **Studio Pro Subscriptions ($29/$99/$249/mo with credit rollover & Tax/VAT invoices):** https://almighty.you/studios?utm_source=github&utm_medium=repo&utm_campaign=shopify_ar_starter
- **Blender 4.0-5.0 GLB & Mixamo Prep Toolkit + Rigged Pack:** [itch.io ($0+/$5 suggested)](https://almighty3d.itch.io/almighty-blender-40-50-glb-mixamo-prep-add-on-rigged-character-pack-mit-cc0) | [3DExport ($5 commercial license)](https://3dexport.com/3d-model-almighty-rigged-orc-cook-character-pbr-game-props-blender-glb-mixamo-prep-toolkit-707411)

## Character Turnaround Sheets, 3D Chibis & Craft Pattern Makers (Preview First, $5)

- [Character Turnaround Sheet (Front, Side, Back) + Rigged 3D](https://almighty.you/character-turnaround-sheet) ([日本語](https://almighty.you/ja/character-turnaround-sheet) | [한국어](https://almighty.you/ko/character-turnaround-sheet) | [繁體中文](https://almighty.you/zh-tw/character-turnaround-sheet))
- [3D Chibi Maker](https://almighty.you/chibi-maker) (rigged GLB, FBX & VRM with eye blinks and lip-sync)
- [Plush Sewing Pattern Maker](https://almighty.you/plush-pattern-maker) (open-source ARAP unfolder: [founden-bot/mesh-to-plush-pattern](https://github.com/founden-bot/mesh-to-plush-pattern))
