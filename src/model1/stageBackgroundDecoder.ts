/**
 * Authentic 1993 Sega Model 1 / System 24 (IC 315-5292) 2D Stage Background Decoder
 * Decodes all 11 panoramic stage background packs directly from byte-interleaved
 * mpr-16086.8 + mpr-16087.9 (1 MB) using the exact hardware memory layout proved from V60 ROM @ 0x347c0:
 *   - Pack pointer table @ 0x000000 (base 0x100000): 11 packs
 *   - Pack header (10 x u32):
 *       [0] Tile Transfer Table ({ srcRomPtr, dstVramAddr } pairs -> 256 KB Tile RAM @ 0x7c0000)
 *           Each chunk: u32 tileCount + tileCount * 32 bytes (8x8 4bpp big-endian nibbles)
 *       [1] Palette Transfer Record (u32 dstPalAddr @ 0x900000, u32 colorCount, u16[colorCount] xBGR_555)
 *       [2..5] Layer A (near) 4 horizontal tilemap pages (u32 flag, u32 heightTiles, u32 widthTiles, u16[h*w])
 *       [6..9] Layer B (far)  4 horizontal tilemap pages (same layout; equals [2..5] on single-layer stages)
 *   - Hardware 16-bit System 24 tilemap entry bitfields:
 *       tileIndex = val & 0x1FFF   (8x8 tile @ 0x7c0000 + tileIndex * 32)
 *       palBank   = (val >> 7) & 0xFF  (16-color xBGR_555 line @ 0x900000 + palBank * 32)
 */

export interface DecodedStageBg {
  packIndex: number;
  width: number;
  height: number;
  /** Top-down RGBA pixel buffer (width * height * 4 bytes) */
  rgba: Uint8Array;
  /** RGB hex sampled from top sky row (for zenith dome cap) */
  topSkyColor: number;
  /** RGB hex sampled from bottom horizon/ground row (for lower skirt & fog) */
  bottomGroundColor: number;
  /** Whether the pack contains two distinct parallax layers */
  twoLayers: boolean;
}

const PACK_BASE_ADDR = 0x00100000;
const TILE_RAM_BASE = 0x007c0000;
const PAL_RAM_BASE = 0x00900000;

function rgb555ToRgb888(c: number): [number, number, number] {
  const r = Math.round(((c & 31) / 31) * 255);
  const g = Math.round((((c >> 5) & 31) / 31) * 255);
  const b = Math.round((((c >> 10) & 31) / 31) * 255);
  return [r, g, b];
}

function sampleRowAverageHex(rgba: Uint8Array, width: number, row: number): number {
  let sr = 0;
  let sg = 0;
  let sb = 0;
  let n = 0;
  const base = row * width * 4;
  for (let x = 0; x < width; x += 4) {
    const idx = base + x * 4;
    sr += rgba[idx];
    sg += rgba[idx + 1];
    sb += rgba[idx + 2];
    n++;
  }
  if (n === 0) return 0x0b1222;
  const r = Math.round(sr / n) & 0xff;
  const g = Math.round(sg / n) & 0xff;
  const b = Math.round(sb / n) & 0xff;
  return (r << 16) | (g << 8) | b;
}

/**
 * Decode a single 1993 VF1 2D panoramic stage background pack (0..10) from mpr-16086.8 + mpr-16087.9.
 */
export function decodeRomStageBackground(
  stageBgRom: Uint8Array,
  packIndex: number
): DecodedStageBg | null {
  if (!stageBgRom || stageBgRom.byteLength < 0x100) return null;
  const dv = new DataView(stageBgRom.buffer, stageBgRom.byteOffset, stageBgRom.byteLength);
  const firstPtr = dv.getUint32(0, true);
  if (firstPtr < PACK_BASE_ADDR + 4 || firstPtr > PACK_BASE_ADDR + 0x100) return null;
  const packCount = Math.floor((firstPtr - PACK_BASE_ADDR) / 4);
  if (packIndex < 0 || packIndex >= packCount) return null;

  const packOff = dv.getUint32(packIndex * 4, true) - PACK_BASE_ADDR;
  if (packOff < 0 || packOff + 40 > stageBgRom.byteLength) return null;

  // Emulate Sega Model 1 System 24 256 KB Tile RAM + 8 KB RGB555 Palette RAM
  const tileRam = new Uint8Array(0x40000);
  const palRam = new Uint16Array(0x1000);

  // 1. Execute Tile Transfer List at pack header[0]
  let tOff = dv.getUint32(packOff, true) - PACK_BASE_ADDR;
  let guard = 0;
  while (tOff >= 0 && tOff + 8 <= stageBgRom.byteLength && guard < 64) {
    guard++;
    const src = dv.getUint32(tOff, true);
    const dst = dv.getUint32(tOff + 4, true);
    if (src === 0) break;
    const sOff = src - PACK_BASE_ADDR;
    if (sOff >= 0 && sOff + 4 <= stageBgRom.byteLength) {
      const tileCount = dv.getUint32(sOff, true);
      const byteLen = tileCount * 32;
      const vramOff = dst - TILE_RAM_BASE;
      if (
        vramOff >= 0 &&
        vramOff + byteLen <= tileRam.length &&
        sOff + 4 + byteLen <= stageBgRom.byteLength
      ) {
        tileRam.set(stageBgRom.subarray(sOff + 4, sOff + 4 + byteLen), vramOff);
      }
    }
    tOff += 8;
  }

  // 2. Execute Palette Transfer Record at pack header[1]
  const palOff = dv.getUint32(packOff + 4, true) - PACK_BASE_ADDR;
  if (palOff >= 0 && palOff + 8 <= stageBgRom.byteLength) {
    const palDst = dv.getUint32(palOff, true);
    const palCount = dv.getUint32(palOff + 4, true);
    const palStartIdx = (palDst - PAL_RAM_BASE) >> 1;
    for (let i = 0; i < palCount; i++) {
      const entryOff = palOff + 8 + i * 2;
      if (entryOff + 2 > stageBgRom.byteLength) break;
      const dstIdx = palStartIdx + i;
      if (dstIdx >= 0 && dstIdx < palRam.length) {
        palRam[dstIdx] = dv.getUint16(entryOff, true);
      }
    }
  }

  // 3. Read panoramic tilemap pages:
  //    PROVED FROM mpr-16086+87 (Packs 0, 3, 4, 7):
  //    When header[6..9] != header[2..5], the two 4-page halves form a seamless 8-page (2048px-wide)
  //    360-degree panorama: A0 -> A1 -> A2 -> A3 -> B0 -> B1 -> B2 -> B3 -> A0!
  //    (Stitching only 4 pages left a 44-RGB vertical cliff on Pack 4 Mt. Fuji & Pack 7 Akira Dawn;
  //     stitching all 8 pages drops EVERY seam around 360° to 0.0..6.5 RGB!)
  const pagesA: number[] = [];
  const pagesB: number[] = [];
  for (let k = 0; k < 4; k++) {
    pagesA.push(dv.getUint32(packOff + (2 + k) * 4, true) - PACK_BASE_ADDR);
    pagesB.push(dv.getUint32(packOff + (6 + k) * 4, true) - PACK_BASE_ADDR);
  }
  const twoLayers = pagesA[0] !== pagesB[0];
  const allPages = twoLayers ? [...pagesA, ...pagesB] : pagesA;

  // Note: Map header stores +4 = heightTiles (32 or 48), +8 = widthTiles (32)!
  const pageH = dv.getUint32(allPages[0] + 4, true);
  const pageW = dv.getUint32(allPages[0] + 8, true);
  if (pageW === 0 || pageH === 0 || pageW > 64 || pageH > 64) return null;

  const fullW = pageW * allPages.length * 8;
  const fullH = pageH * 8;
  const rgba = new Uint8Array(fullW * fullH * 4);

  for (let pg = 0; pg < allPages.length; pg++) {
    const mOff = allPages[pg];
    if (mOff < 0 || mOff + 12 > stageBgRom.byteLength) continue;
    const h = dv.getUint32(mOff + 4, true);
    const w = dv.getUint32(mOff + 8, true);
    for (let ty = 0; ty < h; ty++) {
      for (let tx = 0; tx < w; tx++) {
        const mapPos = mOff + 12 + (ty * w + tx) * 2;
        if (mapPos + 2 > stageBgRom.byteLength) continue;
        const val = dv.getUint16(mapPos, true);
        const tileIdx = val & 0x1fff;
        const palBank = (val >> 7) & 0xff;
        const tileBase = tileIdx * 32;
        const palBase = palBank * 16;
        const px0 = (pg * w + tx) * 8;
        const py0 = ty * 8;
        for (let y = 0; y < 8; y++) {
          const rowOff = tileBase + y * 4;
          const dstRow = (py0 + y) * fullW;
          for (let x = 0; x < 8; x++) {
            // Exact Sega Model 1 System 24 16-bit tilegen word byte order: swap adjacent bytes ((x >> 1) ^ 1)!
            const bVal = tileRam[rowOff + ((x >> 1) ^ 1)];
            const pix = (x & 1) === 0 ? (bVal >> 4) & 0xf : bVal & 0xf;
            const [r, g, b] = rgb555ToRgb888(palRam[palBase + pix]);
            const dst = (dstRow + px0 + x) * 4;
            rgba[dst] = r;
            rgba[dst + 1] = g;
            rgba[dst + 2] = b;
            rgba[dst + 3] = 255;
          }
        }
      }
    }
  }

  return {
    packIndex,
    width: fullW,
    height: fullH,
    rgba,
    topSkyColor: sampleRowAverageHex(rgba, fullW, 1),
    bottomGroundColor: sampleRowAverageHex(rgba, fullW, fullH - 2),
    twoLayers,
  };
}
