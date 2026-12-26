import fs from "node:fs";
import path from "node:path";

const COMPONENT_SIZE = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };

export function inspectGlbBuffer(buf, fileName = "model.glb") {
  if (buf.length < 20) throw new Error(`${fileName}: file too small to be a valid GLB`);
  const magic = buf.toString("ascii", 0, 4);
  if (magic !== "glTF") throw new Error(`${fileName}: invalid GLB magic (${magic})`);
  const version = buf.readUInt32LE(4);
  const totalLength = buf.readUInt32LE(8);
  const jsonChunkLen = buf.readUInt32LE(12);
  const jsonChunkType = buf.readUInt32LE(16);
  if (jsonChunkType !== 0x4e4f534a) throw new Error(`${fileName}: first chunk is not JSON`);

  const gltf = JSON.parse(buf.toString("utf8", 20, 20 + jsonChunkLen).trim());
  const extensionsUsed = Array.isArray(gltf.extensionsUsed) ? gltf.extensionsUsed : [];
  const hasDraco = extensionsUsed.includes("KHR_draco_mesh_compression");
  const hasWebp = extensionsUsed.includes("EXT_texture_webp");
  const accessors = Array.isArray(gltf.accessors) ? gltf.accessors : [];
  const meshes = Array.isArray(gltf.meshes) ? gltf.meshes : [];
  const images = Array.isArray(gltf.images) ? gltf.images : [];
  const skins = Array.isArray(gltf.skins) ? gltf.skins : [];
  const animations = Array.isArray(gltf.animations) ? gltf.animations : [];

  let triangles = 0;
  let vertices = 0;
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];

  for (const mesh of meshes) {
    for (const prim of mesh.primitives || []) {
      const posIdx = prim.attributes?.POSITION;
      if (typeof posIdx === "number" && accessors[posIdx]) {
        const acc = accessors[posIdx];
        vertices += acc.count || 0;
        if (Array.isArray(acc.min) && acc.min.length === 3) {
          for (let i = 0; i < 3; i++) min[i] = Math.min(min[i], acc.min[i]);
        }
        if (Array.isArray(acc.max) && acc.max.length === 3) {
          for (let i = 0; i < 3; i++) max[i] = Math.max(max[i], acc.max[i]);
        }
      }
      const mode = prim.mode ?? 4;
      if (mode === 4) {
        if (typeof prim.indices === "number" && accessors[prim.indices]) {
          triangles += Math.floor((accessors[prim.indices].count || 0) / 3);
        } else if (typeof posIdx === "number" && accessors[posIdx]) {
          triangles += Math.floor((accessors[posIdx].count || 0) / 3);
        }
      }
    }
  }

  const dims = Number.isFinite(min[0])
    ? [
        Math.round((max[0] - min[0]) * 1000) / 1000,
        Math.round((max[1] - min[1]) * 1000) / 1000,
        Math.round((max[2] - min[2]) * 1000) / 1000,
      ]
    : null;

  const sizeBytes = buf.length;
  const sizeMb = Math.round((sizeBytes / (1024 * 1024)) * 100) / 100;
  const maxDimMeters = dims ? Math.max(...dims) : 0;

  const checks = {
    shopifyMobile4MB: sizeBytes <= 4 * 1024 * 1024,
    shopifyAutoOptimize15MB: sizeBytes <= 15 * 1024 * 1024,
    archvizWeb5MB: sizeBytes <= 5 * 1024 * 1024 && triangles <= 150000,
    roblox20kTris: triangles <= 20000,
    dracoCompressed: hasDraco,
    webpTextures: hasWebp || images.some((im) => im.mimeType === "image/webp"),
    realWorldScaleHint: dims ? maxDimMeters > 0.01 && maxDimMeters <= 50 : false,
  };

  return {
    file: path.basename(fileName),
    version,
    declaredBytes: totalLength,
    sizeBytes,
    sizeMb,
    meshes: meshes.length,
    vertices,
    triangles,
    textures: images.length,
    textureMimes: [...new Set(images.map((im) => im.mimeType || "embedded"))],
    rigged: skins.length > 0,
    animations: animations.length,
    dimensionsMeters: dims,
    extensionsUsed,
    checks,
  };
}

export function inspectGlbFile(filePath) {
  const buf = fs.readFileSync(filePath);
  return inspectGlbBuffer(buf, filePath);
}
