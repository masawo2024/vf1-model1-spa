/**
 * Runtime 1993 Sega Model 1 Virtua Fighter Title Logo Decoder (496 x 384).
 * Decodes verbatim tile graphics directly from the user's locally loaded ROM
 * (`epr-16082.14 + epr-16083.15` = `romSet.motionBank2Rom`, V60 base 0x200000):
 *   - Palette : +0x0E8F7C (18 banks x 16 x u16 xBGR_555 metallic blue-silver)
 *   - Tiles   : +0x0E91C0 (u32 tileCount = 2283, followed by 2283 x 32B 8x8 4bpp tiles)
 *   - Tilemap : +0x0FAF24 (header <HHII: palAdd=0, is16=1, rows=48, cols=62 + 48x62 u16 cells)
 *
 * ZERO copyrighted ROM bitmaps or palettes are embedded in this source file.
 */
import type { Model1RomSet } from './romLoader';
import { decodeModel1Object, type PolyCatalog } from './polyParser';
import { MODEL1_PALETTES } from './palettes';

export interface DecodedTitleLogo {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
}

const PAL_OFFSET = 0x0e8f7c;
const PAL_BANKS = 18;
const TILES_OFFSET = 0x0e91c0;
const MAP_OFFSET = 0x0faf24;

// Exact V60 Opening Demo bottom "© SEGA 1993" logo (0xFE074A / 0xFE075E / 0xFE09AC in motionBank2):
const OPENING_SEGA_TILES_OFFSET = 0x0febfe; // u32 count=26 + 26*32B 8x8 4bpp tiles
const OPENING_SEGA_PAL_OFFSET = 0x0fef42;   // 16 x u16 xBGR_555 colors
const OPENING_SEGA_MAP_OFFSET = 0x0fef62;   // 2 rows x 13 cols = 104x16px

// Exact V60 Play Demo & Ranking bottom-right "AM2" logo (0xFE0A4B / 0xFE0B4C):
const AM2_TILEMAP_VA = 0x1c51c9;            // 7 rows x 13 cols = 104x56px (tiles 0x1E00..0x1F89 in uiTilesRom Pack 2)

/**
 * Decode the exact 496x384 1993 Virtua Fighter Title Logo RGBA buffer from `romSet.motionBank2Rom`.
 * Returns `null` if the loaded ROM does not match the expected header signature.
 */
export function decodeRomTitleLogoRgba(romSet: Model1RomSet): DecodedTitleLogo | null {
  const rom = romSet.motionBank2;
  if (!rom || rom.byteLength < MAP_OFFSET + 12 + 48 * 62 * 2) return null;

  const dv = new DataView(rom.buffer, rom.byteOffset, rom.byteLength);
  const tileCount = dv.getUint32(TILES_OFFSET, true);
  if (tileCount < 100 || tileCount > 8192) return null;

  const rows = dv.getUint32(MAP_OFFSET + 4, true);
  const cols = dv.getUint32(MAP_OFFSET + 8, true);
  if (rows !== 48 || cols !== 62) return null;

  // Decode 18 palette banks x 16 xBGR_555 colors (bits 0..4=R, 5..9=G, 10..14=B)
  const palR = new Uint8Array(PAL_BANKS * 16);
  const palG = new Uint8Array(PAL_BANKS * 16);
  const palB = new Uint8Array(PAL_BANKS * 16);
  for (let i = 0; i < PAL_BANKS * 16; i++) {
    const raw = dv.getUint16(PAL_OFFSET + i * 2, true);
    palR[i] = ((raw & 0x1f) * 255) / 31;
    palG[i] = (((raw >> 5) & 0x1f) * 255) / 31;
    palB[i] = (((raw >> 10) & 0x1f) * 255) / 31;
  }

  const width = cols * 8;  // 496
  const height = rows * 8; // 384
  const rgba = new Uint8ClampedArray(width * height * 4);
  const tileDataBase = TILES_OFFSET + 4;
  const mapCellsBase = MAP_OFFSET + 12;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = dv.getUint16(mapCellsBase + (r * cols + c) * 2, true);
      const tileIdx = cell & 0x1fff;
      const palBank = ((cell >> 7) & 0xff) - 0x40;
      if (tileIdx >= tileCount || palBank < 0 || palBank >= PAL_BANKS) continue;

      const tileOff = tileDataBase + tileIdx * 32;
      const bankBase = palBank * 16;

      for (let py = 0; py < 8; py++) {
        const rowOff = tileOff + py * 4;
        const outY = r * 8 + py;
        const outRowBase = (outY * width + c * 8) * 4;
        for (let px = 0; px < 4; px++) {
          // Exact Sega Model 1 16-bit tilegen word byte order: swap adjacent bytes (px ^ 1)
          const byte = rom[rowOff + (px ^ 1)];
          const hi = (byte >> 4) & 0x0f;
          const lo = byte & 0x0f;

          if (hi !== 0) {
            const o0 = outRowBase + px * 8;
            rgba[o0] = palR[bankBase + hi];
            rgba[o0 + 1] = palG[bankBase + hi];
            rgba[o0 + 2] = palB[bankBase + hi];
            rgba[o0 + 3] = 255;
          }
          if (lo !== 0) {
            const o1 = outRowBase + px * 8 + 4;
            rgba[o1] = palR[bankBase + lo];
            rgba[o1 + 1] = palG[bankBase + lo];
            rgba[o1 + 2] = palB[bankBase + lo];
            rgba[o1 + 3] = 255;
          }
        }
      }
    }
  }

  return { width, height, rgba };
}

/**
 * Render the runtime-decoded 496x384 ROM Title Logo onto an offscreen canvas and return a PNG data URL.
 */
export function decodeRomTitleLogoDataUrl(romSet: Model1RomSet): string | null {
  const decoded = decodeRomTitleLogoRgba(romSet);
  if (!decoded || typeof document === 'undefined') return null;
  return rgbaToDataUrl(decoded.rgba, decoded.width, decoded.height);
}

function rgbaToDataUrl(rgba: Uint8ClampedArray, width: number, height: number): string | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const img = new ImageData(new Uint8ClampedArray(rgba), width, height);
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

/**
 * Decode the exact 104x16 "© SEGA 1993" logo shown at the bottom of the Opening Attract Demo
 * directly from `romSet.motionBank2` (`epr-16082.14 + 16083.15` @ 0x0FEBFE / 0x0FEF42 / 0x0FEF62,
 * matching V60 0xFE074A / 0xFE075E / 0xFE09AC).
 */
export function decodeRomOpeningSegaLogoRgba(romSet: Model1RomSet): DecodedTitleLogo | null {
  const rom = romSet.motionBank2;
  if (!rom || rom.byteLength < OPENING_SEGA_MAP_OFFSET + 12 + 26) return null;
  const dv = new DataView(rom.buffer, rom.byteOffset, rom.byteLength);
  const tileCount = dv.getUint32(OPENING_SEGA_TILES_OFFSET, true);
  const rows = dv.getUint32(OPENING_SEGA_MAP_OFFSET + 4, true);
  const cols = dv.getUint32(OPENING_SEGA_MAP_OFFSET + 8, true);
  if (tileCount < 20 || tileCount > 128 || rows !== 2 || cols !== 13) return null;

  const palR = new Uint8Array(16);
  const palG = new Uint8Array(16);
  const palB = new Uint8Array(16);
  for (let i = 0; i < 16; i++) {
    const raw = dv.getUint16(OPENING_SEGA_PAL_OFFSET + i * 2, true);
    palR[i] = Math.round(((raw & 0x1f) * 255) / 31);
    palG[i] = Math.round((((raw >> 5) & 0x1f) * 255) / 31);
    palB[i] = Math.round((((raw >> 10) & 0x1f) * 255) / 31);
  }

  const width = cols * 8;  // 104
  const height = rows * 8; // 16
  const rgba = new Uint8ClampedArray(width * height * 4);
  const tileBase = OPENING_SEGA_TILES_OFFSET + 4;
  const mapBase = OPENING_SEGA_MAP_OFFSET + 12;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tileIdx = rom[mapBase + r * cols + c];
      if (tileIdx >= tileCount) continue;
      const tOff = tileBase + tileIdx * 32;
      for (let py = 0; py < 8; py++) {
        const rowOff = tOff + py * 4;
        const outRow = ((r * 8 + py) * width + c * 8) * 4;
        for (let px = 0; px < 4; px++) {
          const byte = rom[rowOff + (px ^ 1)];
          const hi = (byte >> 4) & 0x0f;
          const lo = byte & 0x0f;
          if (hi !== 0) {
            const o0 = outRow + px * 8;
            rgba[o0] = palR[hi];
            rgba[o0 + 1] = palG[hi];
            rgba[o0 + 2] = palB[hi];
            rgba[o0 + 3] = 255;
          }
          if (lo !== 0) {
            const o1 = outRow + px * 8 + 4;
            rgba[o1] = palR[lo];
            rgba[o1 + 1] = palG[lo];
            rgba[o1 + 2] = palB[lo];
            rgba[o1 + 3] = 255;
          }
        }
      }
    }
  }
  return { width, height, rgba };
}

export function decodeRomOpeningSegaLogoDataUrl(romSet: Model1RomSet): string | null {
  const d = decodeRomOpeningSegaLogoRgba(romSet);
  return d ? rgbaToDataUrl(d.rgba, d.width, d.height) : null;
}

/**
 * Decode the exact 104x56 Sega AM2 Palm Tree & "AM2" logo shown at bottom-right of the Play Demo
 * and Ranking screen directly from `romSet.tilemapRom` (`0x1C51C9`) + `romSet.uiTilesRom` Pack 2
 * (matching V60 `0xFE070E` + `0xFE0A4B` / `0xFE0B4C`).
 */
export function decodeRomAm2LogoRgba(romSet: Model1RomSet): DecodedTitleLogo | null {
  const ui = romSet.uiTilesRom;
  const tm = romSet.tilemapRom;
  if (!ui || !tm || ui.byteLength < 0x100000) return null;
  const uidv = new DataView(ui.buffer, ui.byteOffset, ui.byteLength);
  const tmdv = new DataView(tm.buffer, tm.byteOffset, tm.byteLength);

  const vram = new Uint8Array(0x40000);
  const palR = new Uint8Array(4096);
  const palG = new Uint8Array(4096);
  const palB = new Uint8Array(4096);

  const loadPack = (p: number) => {
    const pAddr = uidv.getUint32(p * 4, true);
    if (pAddr < 0x100000 || pAddr >= 0x100000 + ui.byteLength) return;
    const pOff = pAddr - 0x100000;
    let o = uidv.getUint32(pOff, true) - 0x100000;
    while (o >= 0 && o + 8 <= ui.byteLength) {
      const src = uidv.getUint32(o, true);
      const dst = uidv.getUint32(o + 4, true);
      o += 8;
      if (src === 0) break;
      const sOff = src - 0x100000;
      if (sOff < 0 || sOff + 4 > ui.byteLength) break;
      const cnt = uidv.getUint32(sOff, true);
      const dOff = dst - 0x780000;
      if (dOff >= 0 && dOff + cnt * 32 <= vram.byteLength && sOff + 4 + cnt * 32 <= ui.byteLength) {
        vram.set(ui.subarray(sOff + 4, sOff + 4 + cnt * 32), dOff);
      }
    }
    o = uidv.getUint32(pOff + 4, true) - 0x100000;
    while (o >= 0 && o + 4 <= ui.byteLength) {
      const dst = uidv.getUint32(o, true);
      o += 4;
      if (dst === 0) break;
      const cnt = uidv.getUint32(o, true);
      o += 4;
      const dstIdx = (dst - 0x900000) >> 1;
      for (let i = 0; i < cnt; i++) {
        if (o + i * 2 + 1 >= ui.byteLength) break;
        const c = uidv.getUint16(o + i * 2, true);
        const idx = dstIdx + i;
        if (idx >= 0 && idx < 4096) {
          palR[idx] = Math.round(((c & 0x1f) * 255) / 31);
          palG[idx] = Math.round((((c >> 5) & 0x1f) * 255) / 31);
          palB[idx] = Math.round((((c >> 10) & 0x1f) * 255) / 31);
        }
      }
      o += cnt * 2;
    }
  };

  loadPack(0);
  loadPack(2);

  const off = AM2_TILEMAP_VA - 0x100000;
  if (off < 0 || off + 12 > tm.byteLength) return null;
  const baseT = tmdv.getUint16(off, true);
  const mode = tmdv.getUint16(off + 2, true);
  const rows = tmdv.getUint32(off + 4, true);
  const cols = tmdv.getUint32(off + 8, true);
  if (rows !== 7 || cols !== 13) return null;

  const width = cols * 8;  // 104
  const height = rows * 8; // 56
  const rgba = new Uint8ClampedArray(width * height * 4);
  const dataOff = off + 12;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const v = mode === 0 ? tm[dataOff + idx] : tmdv.getUint16(dataOff + idx * 2, true);
      const entry = (baseT + v) & 0xffff;
      const t = entry & 0x1fff;
      if (t === 0 || t === 0x1000) continue;
      const tileOff = t * 32;
      if (tileOff + 32 > vram.byteLength) continue;
      const palBase = (t >> 7) * 16;
      for (let py = 0; py < 8; py++) {
        const rowByteOff = tileOff + py * 4;
        const outRow = ((r * 8 + py) * width + c * 8) * 4;
        for (let px = 0; px < 8; px++) {
          const byteVal = vram[rowByteOff + ((px >> 1) ^ 1)];
          const nib = (px & 1) === 0 ? (byteVal >> 4) & 0x0f : byteVal & 0x0f;
          if (nib === 0) continue;
          const pIdx = palBase + nib;
          const o = outRow + px * 4;
          rgba[o] = palR[pIdx];
          rgba[o + 1] = palG[pIdx];
          rgba[o + 2] = palB[pIdx];
          rgba[o + 3] = 255;
        }
      }
    }
  }
  return { width, height, rgba };
}

export function decodeRomAm2LogoDataUrl(romSet: Model1RomSet): string | null {
  const d = decodeRomAm2LogoRgba(romSet);
  return d ? rgbaToDataUrl(d.rgba, d.width, d.height) : null;
}

/**
 * Lightweight 3D Software Renderer for the EXACT 1993 Sega Model 1 Rotating 3D SEGA Logo
 * (`Bank 3[782]` @ `0x381F93`, 147 polygons, V60 `0xFCF5DA..0xFCF93D`, spinning at +120°/sec)!
 * Uses zero extra WebGL contexts (avoids mobile WebGL context limits) while rendering the verbatim
 * ROM 3D mesh with directional Model 1 flat shading directly onto a transparent 2D `<canvas>`.
 */
export interface Rotating3dSegaLogoHandle {
  renderFrame(canvas: HTMLCanvasElement, angleRad: number): void;
}

export function createRotating3dSegaLogoRenderer(
  romSet: Model1RomSet,
  catalog: PolyCatalog
): Rotating3dSegaLogoHandle | null {
  const bank3 = romSet.polyBanks[3];
  const meta =
    catalog.byBank[3]?.find((o) => o.objectIndex === 782 || o.dwordOffset === 0x81f93) ?? null;
  if (!bank3 || !meta) return null;

  const decoded = decodeModel1Object(
    bank3,
    meta,
    MODEL1_PALETTES[0],
    {
      polyColorIndices: romSet.polyColorIndices,
      romPaletteRgb555: romSet.romPaletteRgb555,
      useTrueRomColors: true,
    }
  );
  const posAttr = decoded.geometry.getAttribute('position');
  const colAttr = decoded.geometry.getAttribute('color');
  if (!posAttr || posAttr.count < 3) return null;

  // Center the 3D SEGA mesh cleanly around its bounding box center for balanced Y-axis spinning
  const cx = (meta.minX + meta.maxX) * 0.5;
  const cy = (meta.minY + meta.maxY) * 0.5;
  const cz = (meta.minZ + meta.maxZ) * 0.5;
  const maxSpan = Math.max(0.2, Math.max(meta.sizeX, meta.sizeY, meta.sizeZ));
  const triCount = Math.floor(posAttr.count / 3);

  const verts = new Float32Array(triCount * 9);
  const cols = new Uint8Array(triCount * 3);
  for (let t = 0; t < triCount; t++) {
    for (let k = 0; k < 3; k++) {
      const vi = t * 3 + k;
      // Model 1 polygon ROM uses Y-down coordinates (+Y downward): negate Y to upright screen space!
      verts[t * 9 + k * 3 + 0] = (posAttr.getX(vi) - cx) / maxSpan;
      verts[t * 9 + k * 3 + 1] = -(posAttr.getY(vi) - cy) / maxSpan;
      verts[t * 9 + k * 3 + 2] = (posAttr.getZ(vi) - cz) / maxSpan;
    }
    if (colAttr) {
      const r = colAttr.getX(t * 3);
      const g = colAttr.getY(t * 3);
      const b = colAttr.getZ(t * 3);
      // Authentic bright Sega metallic cobalt-blue boost if palette slot is dark
      const bright = r + g + b;
      if (bright < 0.25) {
        cols[t * 3 + 0] = 36;
        cols[t * 3 + 1] = 132;
        cols[t * 3 + 2] = 255;
      } else {
        cols[t * 3 + 0] = Math.min(255, Math.round(r * 255));
        cols[t * 3 + 1] = Math.min(255, Math.round(g * 255));
        cols[t * 3 + 2] = Math.min(255, Math.round(b * 255));
      }
    } else {
      cols[t * 3 + 0] = 48;
      cols[t * 3 + 1] = 152;
      cols[t * 3 + 2] = 255;
    }
  }
  decoded.geometry.dispose();

  const projX = new Float32Array(triCount * 3);
  const projY = new Float32Array(triCount * 3);
  const triDepth = new Float32Array(triCount);
  const triShade = new Float32Array(triCount);
  const order = new Int32Array(triCount);

  return {
    renderFrame(canvas: HTMLCanvasElement, angleRad: number): void {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cosY = Math.cos(angleRad);
      const sinY = Math.sin(angleRad);
      // Slight subtle X tilt (+10°) matching V60 0xFCF65B camera pitch & authentic large Title Screen scale
      const cosX = Math.cos(0.16);
      const sinX = Math.sin(0.16);
      const camZ = 1.94;
      const focal = Math.min(w * 1.56, h * 3.75);
      const halfW = w * 0.52;
      const halfH = h * 0.54;

      for (let t = 0; t < triCount; t++) {
        order[t] = t;
        let zSum = 0;
        const rx = [0, 0, 0];
        const ry = [0, 0, 0];
        const rz = [0, 0, 0];
        for (let k = 0; k < 3; k++) {
          const x0 = verts[t * 9 + k * 3 + 0];
          const y0 = verts[t * 9 + k * 3 + 1];
          const z0 = verts[t * 9 + k * 3 + 2];
          // Rotate Y
          const x1 = x0 * cosY + z0 * sinY;
          const z1 = -x0 * sinY + z0 * cosY;
          // Rotate X
          const y2 = y0 * cosX - z1 * sinX;
          const z2 = y0 * sinX + z1 * cosX;
          rx[k] = x1;
          ry[k] = y2;
          rz[k] = z2;
          zSum += z2;
          const invZ = focal / Math.max(0.4, camZ - z2);
          projX[t * 3 + k] = halfW + x1 * invZ;
          projY[t * 3 + k] = halfH - y2 * invZ;
        }
        triDepth[t] = zSum / 3;
        // Flat Model 1 directional shading (double-sided so back of spinning SEGA stays brightly lit!)
        const ux = rx[1] - rx[0], uy = ry[1] - ry[0], uz = rz[1] - rz[0];
        const vx = rx[2] - rx[0], vy = ry[2] - ry[0], vz = rz[2] - rz[0];
        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        const ndotl = Math.abs((nx * 0.25 + ny * 0.45 + nz * 0.86) / nLen);
        triShade[t] = 0.48 + 0.52 * ndotl;
      }

      // Painter's algorithm back-to-front sort (only ~280 tris -> <0.05ms!)
      order.sort((a, b) => triDepth[a] - triDepth[b]);

      for (let i = 0; i < triCount; i++) {
        const t = order[i];
        const sh = triShade[t];
        const r = Math.min(255, Math.round(cols[t * 3 + 0] * sh));
        const g = Math.min(255, Math.round(cols[t * 3 + 1] * sh));
        const b = Math.min(255, Math.round(cols[t * 3 + 2] * sh));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.beginPath();
        ctx.moveTo(projX[t * 3 + 0], projY[t * 3 + 0]);
        ctx.lineTo(projX[t * 3 + 1], projY[t * 3 + 1]);
        ctx.lineTo(projX[t * 3 + 2], projY[t * 3 + 2]);
        ctx.closePath();
        ctx.fill();
      }
    },
  };
}
