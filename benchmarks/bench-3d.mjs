#!/usr/bin/env node
/**
 * bench-3d.mjs - Zero-dependency 3D model-prep benchmarker for .glb, .vrm, and .stl files.
 * Measures exact byte size, gzip size, triangle/vertex counts, joints, animations, texture share,
 * and evaluates readiness against Shopify 3D, Apple AR Quick Look, Godot/Unity, VRChat Quest,
 * Roblox UGC, and 3D printing budgets.
 *
 * Usage:
 *   node bench-3d.mjs <file-or-dir> [--markdown] [--json]
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const BUDGETS = [
  { id: "shopify-ar", name: "Shopify 3D / WebGL", recBytes: 4 * 1024 * 1024, maxBytes: 15 * 1024 * 1024, maxTris: 100_000, maxJoints: null },
  { id: "apple-ar", name: "Apple AR Quick Look", recBytes: 10 * 1024 * 1024, maxBytes: 25 * 1024 * 1024, maxTris: 100_000, maxJoints: null },
  { id: "indie-game", name: "Godot / Unity / Three.js Hero", recBytes: 4 * 1024 * 1024, maxBytes: 12 * 1024 * 1024, maxTris: 25_000, maxJoints: 75 },
  { id: "vrchat-quest", name: "VRChat Quest", recBytes: 10 * 1024 * 1024, maxBytes: 10 * 1024 * 1024, maxTris: 20_000, maxJoints: 90 },
  { id: "roblox-ugc", name: "Roblox Avatar / UGC", recBytes: 3 * 1024 * 1024, maxBytes: 10 * 1024 * 1024, maxTris: 10_000, maxJoints: 60 },
  { id: "3d-print", name: "FDM / Resin 3D Print", recBytes: 25 * 1024 * 1024, maxBytes: 100 * 1024 * 1024, maxTris: 300_000, maxJoints: null },
];

const fmtBytes = (b) => (b >= 1048576 ? `${(b / 1048576).toFixed(2)} MB` : `${(b / 1024).toFixed(0)} KB`);

function inspectFile(filePath) {
  const buf = fs.readFileSync(filePath);
  const gzBytes = zlib.gzipSync(buf, { level: 9 }).length;
  const ext = path.extname(filePath).toLowerCase();

  if ((ext === ".glb" || ext === ".vrm") && buf.length >= 20 && buf.toString("ascii", 0, 4) === "glTF") {
    const jsonLen = buf.readUInt32LE(12);
    const json = JSON.parse(buf.toString("utf8", 20, 20 + jsonLen));
    const accessors = json.accessors || [];
    let triangles = 0;
    let vertices = 0;
    for (const m of json.meshes || []) {
      for (const p of m.primitives || []) {
        if (typeof p.indices === "number" && accessors[p.indices]) triangles += Math.floor(accessors[p.indices].count / 3);
        else if (typeof p.attributes?.POSITION === "number" && accessors[p.attributes.POSITION]) triangles += Math.floor(accessors[p.attributes.POSITION].count / 3);
        if (typeof p.attributes?.POSITION === "number" && accessors[p.attributes.POSITION]) vertices += accessors[p.attributes.POSITION].count;
      }
    }
    const joints = (json.skins || []).reduce((s, sk) => s + (sk.joints?.length || 0), 0);
    const animations = (json.animations || []).length;
    const bvs = json.bufferViews || [];
    let textureBytes = 0;
    for (const img of json.images || []) {
      if (typeof img.bufferView === "number" && bvs[img.bufferView]) textureBytes += bvs[img.bufferView].byteLength;
    }
    return {
      file: path.basename(filePath),
      format: ext.slice(1).toUpperCase(),
      bytes: buf.length,
      gzipBytes: gzBytes,
      triangles,
      vertices,
      joints,
      animations,
      textureBytes,
      textureSharePct: Number(((textureBytes / buf.length) * 100).toFixed(1)),
      extensions: json.extensionsUsed || [],
    };
  }

  if (ext === ".stl") {
    let triangles = 0;
    if (buf.length >= 84 && 84 + buf.readUInt32LE(80) * 50 === buf.length) {
      triangles = buf.readUInt32LE(80);
    } else {
      const m = buf.toString("utf8").match(/facet\s+normal/gi);
      triangles = m ? m.length : 0;
    }
    return {
      file: path.basename(filePath),
      format: "STL",
      bytes: buf.length,
      gzipBytes: gzBytes,
      triangles,
      vertices: triangles * 3,
      joints: 0,
      animations: 0,
      textureBytes: 0,
      textureSharePct: 0,
      extensions: [],
    };
  }

  return null;
}

function score(item) {
  return BUDGETS.map((b) => {
    let status = "PASS";
    if (item.bytes > b.maxBytes || item.triangles > b.maxTris) status = "OVER";
    else if (item.bytes > b.recBytes || (b.maxJoints !== null && item.joints > b.maxJoints)) status = "TRIM";
    return { platform: b.name, status };
  });
}

function collectFiles(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) return [target];
  const out = [];
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full));
    else if (/\.(glb|vrm|stl)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith("--"));
if (!target) {
  console.error("Usage: node bench-3d.mjs <file-or-dir> [--markdown] [--json]");
  process.exit(1);
}
const asJson = args.includes("--json");
const asMd = args.includes("--markdown");
const results = collectFiles(target).map(inspectFile).filter(Boolean).map((r) => ({ ...r, budgets: score(r) }));

if (asJson) {
  console.log(JSON.stringify(results, null, 2));
} else if (asMd) {
  console.log("| File | Format | Size (Gzip) | Tris | Bones | Tex % | Shopify | Godot/Unity | Quest |");
  console.log("| --- | --- | --- | ---: | ---: | ---: | --- | --- | --- |");
  for (const r of results) {
    const byId = Object.fromEntries(r.budgets.map((b) => [b.platform, b.status]));
    console.log(`| ${r.file} | ${r.format} | ${fmtBytes(r.bytes)} (${fmtBytes(r.gzipBytes)}) | ${r.triangles.toLocaleString("en-US")} | ${r.joints} | ${r.textureSharePct}% | ${byId["Shopify 3D / WebGL"]} | ${byId["Godot / Unity / Three.js Hero"]} | ${byId["VRChat Quest"]} |`);
  }
} else {
  for (const r of results) {
    console.log(`${r.file} (${r.format}): ${fmtBytes(r.bytes)} (gz ${fmtBytes(r.gzipBytes)}) | ${r.triangles.toLocaleString("en-US")} tris | ${r.joints} bones | tex ${r.textureSharePct}% | ext: ${r.extensions.join(", ") || "none"}`);
    console.log("  Budgets:", r.budgets.map((b) => `${b.platform}=${b.status}`).join(", "));
  }
}
