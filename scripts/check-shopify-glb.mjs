#!/usr/bin/env node
/**
 * Shopify 3D & WebAR Folder Spec Validator
 * Checks local .glb, .usdz, .step, .stp, .iges, .fbx, .obj, and .stl files against
 * Shopify's 15 MB hard cap and 4 MB mobile-fast threshold (zero uploads).
 * Usage: node scripts/check-shopify-glb.mjs <folder-or-file>
 */
import fs from "node:fs";
import path from "node:path";

const target = process.argv[2] || ".";
const exts = new Set([".glb", ".gltf", ".usdz", ".step", ".stp", ".iges", ".igs", ".fbx", ".obj", ".stl", ".3mf"]);

function walk(p, list = []) {
  const st = fs.statSync(p);
  if (st.isFile()) {
    if (exts.has(path.extname(p).toLowerCase())) list.push({ path: p, size: st.size });
    return list;
  }
  for (const name of fs.readdirSync(p)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    walk(path.join(p, name), list);
  }
  return list;
}

const files = walk(target);
if (files.length === 0) {
  console.log("No 3D files found in", target);
  process.exit(0);
}

let failures = 0;
for (const f of files) {
  const ext = path.extname(f.path).toLowerCase();
  const mb = Math.round((f.size / (1024 * 1024)) * 100) / 100;
  let status = "PASS";
  let action = "Ready for Shopify native 3D media";

  if (ext === ".step" || ext === ".stp" || ext === ".iges" || ext === ".igs") {
    status = "CONVERT";
    failures++;
    action = "Convert CAD locally (zero upload): https://almighty.you/step-to-glb";
  } else if (ext !== ".glb" && ext !== ".usdz") {
    status = "CONVERT";
    failures++;
    action = "Convert to binary GLB: https://almighty.you/batch-3d-model-converter";
  } else if (mb > 15) {
    status = "FAIL (>15MB)";
    failures++;
    action = "Compress below 15 MB (target < 4 MB): https://almighty.you/glb-compressor";
  } else if (mb > 4) {
    status = "WARN (>4MB)";
    action = "Passes 15 MB cap, compress under 4 MB for fast mobile AR: https://almighty.you/glb-compressor";
  }
  console.log(`[${status.padEnd(11)}] ${String(mb).padStart(6)} MB  ${f.path}  -> ${action}`);
}

console.log(`\nChecked ${files.length} file(s). Need conversion/compression: ${failures}.`);
