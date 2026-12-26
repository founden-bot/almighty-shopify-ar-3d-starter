#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { inspectGlbFile } from "../src/inspect-glb.mjs";

const args = process.argv.slice(2);
const jsonMode = args.includes("--json");
const strictArchviz = args.includes("--strict-archviz");
const strictShopify = args.includes("--strict-shopify");
const targets = args.filter((a) => !a.startsWith("--"));

if (targets.length === 0) {
  console.error("Usage: glb-preflight <file-or-dir> [...] [--json] [--strict-shopify] [--strict-archviz]");
  process.exit(1);
}

const files = [];
for (const target of targets) {
  const stat = fs.statSync(target);
  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(target)) {
      if (entry.toLowerCase().endsWith(".glb")) files.push(path.join(target, entry));
    }
  } else {
    files.push(target);
  }
}

const reports = files.map((f) => inspectGlbFile(f));

if (jsonMode) {
  console.log(JSON.stringify(reports, null, 2));
} else {
  for (const r of reports) {
    const dimText = r.dimensionsMeters ? `${r.dimensionsMeters.join(" x ")} m` : "unknown";
    console.log(
      `${r.file} | ${r.sizeMb.toFixed(2)} MB | ${r.triangles.toLocaleString()} tris | ${r.textures} tex (${r.textureMimes.join(",") || "none"}) | ${dimText} | Shopify<4MB:${r.checks.shopifyMobile4MB ? "PASS" : "FAIL"} | ArchViz<5MB:${r.checks.archvizWeb5MB ? "PASS" : "FAIL"} | Roblox<=20k:${r.checks.roblox20kTris ? "PASS" : "FAIL"}`
    );
  }
}

if (strictShopify && reports.some((r) => !r.checks.shopifyMobile4MB)) process.exit(2);
if (strictArchviz && reports.some((r) => !r.checks.archvizWeb5MB)) process.exit(3);
