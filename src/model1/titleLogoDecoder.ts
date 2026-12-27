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

export interface DecodedTitleLogo {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
}

const PAL_OFFSET = 0x0e8f7c;
const PAL_BANKS = 18;
const TILES_OFFSET = 0x0e91c0;
const MAP_OFFSET = 0x0faf24;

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
  const canvas = document.createElement('canvas');
  canvas.width = decoded.width;
  canvas.height = decoded.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const img = new ImageData(new Uint8ClampedArray(decoded.rgba), decoded.width, decoded.height);
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}
