import * as THREE from 'three';
import type { PolyBankData } from './romLoader';
import type { Model1PalettePreset } from './palettes';

export interface PolyObjectMeta {
  bankIndex: number;
  objectIndex: number;
  globalId: number;
  /** Offset in 32-bit DWORDs inside the 4MB bank */
  dwordOffset: number;
  /** Exact 1-to-1 start offset into mpr-16090+16091 per-polygon color index stream */
  colorTableOffset: number;
  /** Number of 10-dword records (including lt===0 strip seeds) */
  polyRecords: number;
  /** Drawn primitive counts */
  quadCount: number;
  triCount: number;
  /** Axis-aligned bounding box in Three.js Y-up space */
  minX: number;
  minY: number;
  minZ: number;
  maxX: number;
  maxY: number;
  maxZ: number;
  sizeX: number;
  sizeY: number;
  sizeZ: number;
  /** Distinct (link >> 17) & 0x0f material slot indices used */
  materialSlots: number[];
  /** Distinct raw (link >> 10) & 0x1fff attribute words */
  rawAttrs: number[];
  /** True if stage/unlit/double-sided flag bit 11 is dominant */
  isStageLike: boolean;
  /** Auto-detected morph sequence group ID (consecutive identical poly-count meshes) */
  morphGroupId: number | null;
}

export interface MorphSequence {
  id: number;
  bankIndex: number;
  startObjectIndex: number;
  length: number;
  polyRecords: number;
  label: string;
}

export interface PolyCatalog {
  objects: PolyObjectMeta[];
  byBank: PolyObjectMeta[][];
  morphSequences: MorphSequence[];
  totalPolyRecords: number;
  totalQuads: number;
  totalTris: number;
  indexTimeMs: number;
}

export interface DecodedMeshData {
  geometry: THREE.BufferGeometry;
  drawnQuads: number;
  drawnTris: number;
  emittedTriangles: number;
  seedRecords: number;
  doubleSidedRatio: number;
  center: THREE.Vector3;
  radius: number;
  minY: number;
  normalLines: THREE.BufferGeometry;
}

/**
 * Scan all 4 Sega Model 1 Polygon ROM banks (16 MB) and catalog every 3D object.
 * Record format (10 x 32-bit LE DWORDs = 40 bytes):
 *   [0] link dword:
 *       bits 0..1  : primitive type (0=object end, 1=quad, 2=triangle)
 *       bits 8..9  : strip edge link for NEXT poly (0=seed/no-draw, 1=(s0,v0), 2=(v0,v1), 3=(v1,s1))
 *       bit  10    : shaded solid object flag
 *       bit  11    : stage / double-sided / alternate lighting flag
 *       bit  13    : specular / highlight material flag
 *       bit  14    : flat / 2D-plane / logo flag
 *       bits 17..20: material / palette slot index (0..15)
 *   [1..3] float32 normal (nx, ny, nz) in Model 1 Y-down space
 *   [4..6] float32 vertex 0 (x, y, z)
 *   [7..9] float32 vertex 1 (x, y, z)
 */
export function indexPolygonBanks(banks: PolyBankData[]): PolyCatalog {
  const t0 = performance.now();
  const objects: PolyObjectMeta[] = [];
  const byBank: PolyObjectMeta[][] = banks.map(() => []);
  const morphSequences: MorphSequence[] = [];

  let globalId = 0;
  let totalPolyRecords = 0;
  let totalQuads = 0;
  let totalTris = 0;
  let colorTableCursor = 0;

  for (const bank of banks) {
    const u32 = bank.u32;
    const f32 = bank.f32;
    const len = u32.length;
    const bankList = byBank[bank.bankIndex];
    let i = 0;
    let objIdx = 0;

    while (i < len) {
      const first = u32[i];
      if (first === 0xffffffff || (first & 3) === 0) {
        i++;
        continue;
      }

      const startDw = i;
      let polyRecords = 0;
      let quadCount = 0;
      let triCount = 0;
      let stageBitCount = 0;

      let minX = Infinity,
        minY = Infinity,
        minZ = Infinity;
      let maxX = -Infinity,
        maxY = -Infinity,
        maxZ = -Infinity;

      const matSet = new Set<number>();
      const attrSet = new Set<number>();

      while (i + 10 <= len) {
        const link = u32[i];
        if (link === 0xffffffff || (link & 3) === 0) break;

        const pt = link & 3;
        const lt = (link >> 8) & 3;
        const mat = (link >> 17) & 0x0f;
        const rawAttr = (link >> 10) & 0x1fff;

        matSet.add(mat);
        attrSet.add(rawAttr);
        if ((link & 0x800) !== 0) stageBitCount++;

        if (lt !== 0) {
          if (pt === 1) quadCount++;
          else if (pt === 2) triCount++;
        }

        // Convert Model 1 Y-down (x, y, z) -> Three.js Y-up (x, -y, -z) via Rx(180°)
        const x0 = f32[i + 4];
        const y0 = -f32[i + 5];
        const z0 = -f32[i + 6];
        const x1 = f32[i + 7];
        const y1 = -f32[i + 8];
        const z1 = -f32[i + 9];

        if (Number.isFinite(x0) && Math.abs(x0) < 1e4 && Math.abs(y0) < 1e4 && Math.abs(z0) < 1e4) {
          if (x0 < minX) minX = x0;
          if (x0 > maxX) maxX = x0;
          if (y0 < minY) minY = y0;
          if (y0 > maxY) maxY = y0;
          if (z0 < minZ) minZ = z0;
          if (z0 > maxZ) maxZ = z0;
        }
        if (Number.isFinite(x1) && Math.abs(x1) < 1e4 && Math.abs(y1) < 1e4 && Math.abs(z1) < 1e4) {
          if (x1 < minX) minX = x1;
          if (x1 > maxX) maxX = x1;
          if (y1 < minY) minY = y1;
          if (y1 > maxY) maxY = y1;
          if (z1 < minZ) minZ = z1;
          if (z1 > maxZ) maxZ = z1;
        }

        polyRecords++;
        i += 10;
      }

      if (polyRecords > 0 && Number.isFinite(minX)) {
        const meta: PolyObjectMeta = {
          bankIndex: bank.bankIndex,
          objectIndex: objIdx,
          globalId,
          dwordOffset: startDw,
          colorTableOffset: colorTableCursor,
          polyRecords,
          quadCount,
          triCount,
          minX,
          minY,
          minZ,
          maxX,
          maxY,
          maxZ,
          sizeX: maxX - minX,
          sizeY: maxY - minY,
          sizeZ: maxZ - minZ,
          materialSlots: Array.from(matSet).sort((a, b) => a - b),
          rawAttrs: Array.from(attrSet).sort((a, b) => a - b),
          isStageLike: stageBitCount > polyRecords * 0.5,
          morphGroupId: null,
        };
        objects.push(meta);
        bankList.push(meta);
        totalPolyRecords += polyRecords;
        totalQuads += quadCount;
        totalTris += triCount;
        // mpr-16090+16091 stores exactly (polyRecords - 1) 16-bit color indices per object
        colorTableCursor += Math.max(0, polyRecords - 1);
        objIdx++;
        globalId++;
      }
    }

    // Detect AM2 pre-baked limb morph sequences (runs of >= 5 consecutive objects with same polyRecords >= 16)
    let runStart = 0;
    while (runStart < bankList.length) {
      const targetCount = bankList[runStart].polyRecords;
      let runEnd = runStart + 1;
      if (targetCount >= 16) {
        while (
          runEnd < bankList.length &&
          bankList[runEnd].polyRecords === targetCount &&
          Math.abs(bankList[runEnd].sizeX - bankList[runStart].sizeX) < 0.25
        ) {
          runEnd++;
        }
      }
      const runLen = runEnd - runStart;
      if (runLen >= 5) {
        const seqId = morphSequences.length;
        for (let k = runStart; k < runEnd; k++) {
          bankList[k].morphGroupId = seqId;
        }
        morphSequences.push({
          id: seqId,
          bankIndex: bank.bankIndex,
          startObjectIndex: runStart,
          length: runLen,
          polyRecords: targetCount,
          label: `Bank ${bank.bankIndex} #${runStart}–#${runEnd - 1} (${runLen} frames × ${targetCount} polys)`,
        });
      }
      runStart = runEnd;
    }
  }

  return {
    objects,
    byBank,
    morphSequences,
    totalPolyRecords,
    totalQuads,
    totalTris,
    indexTimeMs: performance.now() - t0,
  };
}

export interface RomColorSource {
  polyColorIndices: Uint16Array | null;
  romPaletteRgb555: Uint16Array | null;
  /** When true, uses authentic per-polygon RGB555 ROM colors (falls back to palette preset if null) */
  useTrueRomColors: boolean;
}

/**
 * Decode a single Sega Model 1 ROM object into WebGL BufferGeometry
 * using the hardware-verified rolling edge-link strip machine and authentic
 * per-polygon RGB555 ROM colors (mpr-16090+91 -> epr-16082+83 @ 0x0d963c).
 */
export function decodeModel1Object(
  bank: PolyBankData,
  meta: PolyObjectMeta,
  palette: Model1PalettePreset,
  romColors?: RomColorSource
): DecodedMeshData {
  const u32 = bank.u32;
  const f32 = bank.f32;

  // Max 2 triangles (6 vertices) per polygon record
  const maxVerts = meta.polyRecords * 6;
  const positions = new Float32Array(maxVerts * 3);
  const normals = new Float32Array(maxVerts * 3);
  const colors = new Float32Array(maxVerts * 3);
  // Per-vertex Model 1 flags: x = specular(0/1), y = unlit/stage(0/1)
  const m1Flags = new Float32Array(maxVerts * 2);

  // Normal visualization lines (1 line segment = 2 vertices per drawn polygon)
  const normLinePos = new Float32Array(meta.polyRecords * 6);
  let nlPtr = 0;

  let vPtr = 0;
  let fPtr = 0;
  let drawnQuads = 0;
  let drawnTris = 0;
  let seedRecords = 0;
  let doubleSidedCount = 0;

  let s0x = 0,
    s0y = 0,
    s0z = 0;
  let s1x = 0,
    s1y = 0,
    s1z = 0;

  const tmpColor = new THREE.Color();
  const baseScale = Math.max(meta.sizeX, meta.sizeY, meta.sizeZ, 0.05);
  const normalLen = baseScale * 0.045;

  const emitVertex = (
    px: number,
    py: number,
    pz: number,
    nx: number,
    ny: number,
    nz: number,
    r: number,
    g: number,
    b: number,
    spec: number,
    unlit: number
  ) => {
    positions[vPtr] = px;
    positions[vPtr + 1] = py;
    positions[vPtr + 2] = pz;
    normals[vPtr] = nx;
    normals[vPtr + 1] = ny;
    normals[vPtr + 2] = nz;
    colors[vPtr] = r;
    colors[vPtr + 1] = g;
    colors[vPtr + 2] = b;
    vPtr += 3;
    m1Flags[fPtr] = spec;
    m1Flags[fPtr + 1] = unlit;
    fPtr += 2;
  };

  let i = meta.dwordOffset;
  const end = meta.dwordOffset + meta.polyRecords * 10;
  let recIdx = 0;

  const useTrueRom =
    Boolean(romColors?.useTrueRomColors) &&
    romColors?.polyColorIndices != null &&
    romColors?.romPaletteRgb555 != null;
  const colorIdxArr = romColors?.polyColorIndices ?? null;
  const rgb555Pal = romColors?.romPaletteRgb555 ?? null;

  // Authentic Sega Model 1 Stage Ring Decks (e.g. Bank 0 #0, #2, #4, #11):
  // Model 1 hardware draws coplanar base quads and ~398 stone tile/ring-line decals in exact
  // record order (painter's order). Applying a tiny 0.025 mm per-record Y lift preserves hardware
  // priority and 100% eliminates WebGL depth-buffer Z-fighting!
  const isFlatStageFloor = meta.isStageLike && meta.sizeY < 0.06 && meta.sizeX > 2.0;

  while (i < end) {
    const link = u32[i];
    const pt = link & 3;
    const lt = (link >> 8) & 3;

    // Hardware normal & vertices converted via Rx(180°): (x, y, z) -> (x, -y, -z)
    // Preserves right-handedness (det = +1) and exact CCW front-face winding!
    const nx = f32[i + 1];
    const ny = -f32[i + 2];
    const nz = -f32[i + 3];

    const v0x = f32[i + 4];
    const v0y = -f32[i + 5];
    const v0z = -f32[i + 6];

    const v1x = f32[i + 7];
    const v1y = -f32[i + 8];
    const v1z = -f32[i + 9];

    if (lt === 0) {
      // Strip seed record: store initial edge without emitting geometry
      s0x = v0x;
      s0y = v0y;
      s0z = v0z;
      s1x = v1x;
      s1y = v1y;
      s1z = v1z;
      seedRecords++;
    } else {
      const yLift = isFlatStageFloor ? -recIdx * 0.000025 : 0;
      let r: number;
      let g: number;
      let b: number;

      if (useTrueRom && colorIdxArr && rgb555Pal && recIdx >= 1) {
        const cPos = meta.colorTableOffset + recIdx - 1;
        const palIdx = cPos < colorIdxArr.length ? colorIdxArr[cPos] & 0x3ff : 0;
        const rgb555 = rgb555Pal[palIdx];
        // Sega Model 1 xBGR_555: bits 0..4 = R, bits 5..9 = G, bits 10..14 = B
        r = (rgb555 & 31) / 31.0;
        g = ((rgb555 >> 5) & 31) / 31.0;
        b = ((rgb555 >> 10) & 31) / 31.0;
      } else {
        const matSlot = (link >> 17) & 0x0f;
        const hexColor = palette.colors[matSlot % palette.colors.length];
        tmpColor.setHex(hexColor);
        r = tmpColor.r;
        g = tmpColor.g;
        b = tmpColor.b;
      }

      const isSpec = ((link >> 13) & 1) ? 1.0 : 0.0;
      // bit 18 (0x00040000 -> attr 0x105): Sega Model 1 Metallic Chrome flag (used exclusively by Dural!)
      const isChrome = ((link >> 18) & 1) ? 1.0 : 0.0;
      const isStageBit = ((link >> 11) & 1) ? 1.0 : 0.0;
      if (isStageBit > 0.5) doubleSidedCount++;

      // Use ROM hardware normal if valid, else fall back to geometric normal
      let fnx = nx,
        fny = ny,
        fnz = nz;
      const nLen = Math.hypot(fnx, fny, fnz);
      if (nLen > 0.01) {
        fnx /= nLen;
        fny /= nLen;
        fnz /= nLen;
      } else {
        const e1x = s1x - s0x,
          e1y = s1y - s0y,
          e1z = s1z - s0z;
        const e2x = v1x - s0x,
          e2y = v1y - s0y,
          e2z = v1z - s0z;
        fnx = e1y * e2z - e1z * e2y;
        fny = e1z * e2x - e1x * e2z;
        fnz = e1x * e2y - e1y * e2x;
        const fl = Math.hypot(fnx, fny, fnz) || 1;
        fnx /= fl;
        fny /= fl;
        fnz /= fl;
      }

      if (pt === 2) {
        // Triangle (degenerate quad with v0 == v1)
        emitVertex(s0x, s0y + yLift, s0z, fnx, fny, fnz, r, g, b, isSpec, isChrome);
        emitVertex(s1x, s1y + yLift, s1z, fnx, fny, fnz, r, g, b, isSpec, isChrome);
        emitVertex(v0x, v0y + yLift, v0z, fnx, fny, fnz, r, g, b, isSpec, isChrome);
        drawnTris++;

        const cx = (s0x + s1x + v0x) / 3;
        const cy = (s0y + s1y + v0y) / 3 + yLift;
        const cz = (s0z + s1z + v0z) / 3;
        normLinePos[nlPtr++] = cx;
        normLinePos[nlPtr++] = cy;
        normLinePos[nlPtr++] = cz;
        normLinePos[nlPtr++] = cx + fnx * normalLen;
        normLinePos[nlPtr++] = cy + fny * normalLen;
        normLinePos[nlPtr++] = cz + fnz * normalLen;
      } else {
        // Quad (s0, s1, v1, v0) split into 2 CCW triangles: (s0, s1, v1) & (s0, v1, v0)
        emitVertex(s0x, s0y + yLift, s0z, fnx, fny, fnz, r, g, b, isSpec, isChrome);
        emitVertex(s1x, s1y + yLift, s1z, fnx, fny, fnz, r, g, b, isSpec, isChrome);
        emitVertex(v1x, v1y + yLift, v1z, fnx, fny, fnz, r, g, b, isSpec, isChrome);

        emitVertex(s0x, s0y + yLift, s0z, fnx, fny, fnz, r, g, b, isSpec, isChrome);
        emitVertex(v1x, v1y + yLift, v1z, fnx, fny, fnz, r, g, b, isSpec, isChrome);
        emitVertex(v0x, v0y + yLift, v0z, fnx, fny, fnz, r, g, b, isSpec, isChrome);
        drawnQuads++;

        const cx = (s0x + s1x + v1x + v0x) * 0.25;
        const cy = (s0y + s1y + v1y + v0y) * 0.25 + yLift;
        const cz = (s0z + s1z + v1z + v0z) * 0.25;
        normLinePos[nlPtr++] = cx;
        normLinePos[nlPtr++] = cy;
        normLinePos[nlPtr++] = cz;
        normLinePos[nlPtr++] = cx + fnx * normalLen;
        normLinePos[nlPtr++] = cy + fny * normalLen;
        normLinePos[nlPtr++] = cz + fnz * normalLen;
      }

      // Advance rolling strip edge according to CURRENT polygon's link type (bits 8..9)
      if (lt === 1) {
        // Keep s0, replace s1 with v0
        s1x = v0x;
        s1y = v0y;
        s1z = v0z;
      } else if (lt === 2) {
        // Replace (s0, s1) with (v0, v1)
        s0x = v0x;
        s0y = v0y;
        s0z = v0z;
        s1x = v1x;
        s1y = v1y;
        s1z = v1z;
      } else if (lt === 3) {
        // Replace s0 with v1, keep s1
        s0x = v1x;
        s0y = v1y;
        s0z = v1z;
      }
    }

    recIdx++;
    i += 10;
  }

  const geometry = new THREE.BufferGeometry();
  const posArr = positions.subarray(0, vPtr);
  const normArr = normals.subarray(0, vPtr);
  const colArr = colors.subarray(0, vPtr);
  const flagArr = m1Flags.subarray(0, fPtr);
  const nlArr = normLinePos.subarray(0, nlPtr);

  // Sega Model 1 stores inward-pointing normals on closed 3D character/body meshes
  // (for hardware light-ray dot-product culling). Auto-orient closed meshes so both
  // front-face triangle winding and hardware normals point outward for WebGL lighting.
  if (!meta.isStageLike && vPtr >= 9) {
    const cx = (meta.minX + meta.maxX) * 0.5;
    const cy = (meta.minY + meta.maxY) * 0.5;
    const cz = (meta.minZ + meta.maxZ) * 0.5;
    let outScore = 0;
    for (let k = 0; k < vPtr; k += 9) {
      const mx = (posArr[k] + posArr[k + 3] + posArr[k + 6]) / 3 - cx;
      const my = (posArr[k + 1] + posArr[k + 4] + posArr[k + 7]) / 3 - cy;
      const mz = (posArr[k + 2] + posArr[k + 5] + posArr[k + 8]) / 3 - cz;
      const dp = mx * normArr[k] + my * normArr[k + 1] + mz * normArr[k + 2];
      outScore += dp >= 0 ? 1 : -1;
    }
    if (outScore < 0) {
      // Flip normals to outward and swap triangle vertices (1 <-> 2) to preserve CCW front winding
      for (let k = 0; k < vPtr; k += 9) {
        for (let c = 0; c < 3; c++) {
          const tmpP = posArr[k + 3 + c];
          posArr[k + 3 + c] = posArr[k + 6 + c];
          posArr[k + 6 + c] = tmpP;

          const tmpC = colArr[k + 3 + c];
          colArr[k + 3 + c] = colArr[k + 6 + c];
          colArr[k + 6 + c] = tmpC;
        }
        for (let v = 0; v < 9; v++) {
          normArr[k + v] = -normArr[k + v];
        }
      }
      // Flip debug normal visualization lines as well
      for (let k = 0; k < nlPtr; k += 6) {
        nlArr[k + 3] = 2 * nlArr[k] - nlArr[k + 3];
        nlArr[k + 4] = 2 * nlArr[k + 1] - nlArr[k + 4];
        nlArr[k + 5] = 2 * nlArr[k + 2] - nlArr[k + 5];
      }
    }
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
  geometry.setAttribute('aM1Flags', new THREE.BufferAttribute(flagArr, 2));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();

  const normalLines = new THREE.BufferGeometry();
  normalLines.setAttribute('position', new THREE.BufferAttribute(nlArr, 3));

  const sphere = geometry.boundingSphere ?? new THREE.Sphere(new THREE.Vector3(), 1);
  const box = geometry.boundingBox ?? new THREE.Box3();
  const totalDrawn = drawnQuads + drawnTris;

  return {
    geometry,
    drawnQuads,
    drawnTris,
    emittedTriangles: vPtr / 9,
    seedRecords,
    doubleSidedRatio: totalDrawn > 0 ? doubleSidedCount / totalDrawn : 0,
    center: sphere.center.clone(),
    radius: Math.max(sphere.radius, 0.01),
    minY: box.min.y,
    normalLines,
  };
}
