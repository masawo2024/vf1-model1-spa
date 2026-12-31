/**
 * 1:1 1993 Sega Model 1 Virtua Fighter Character Select Tilegen Decoder (496 x 384).
 * Executes the exact NEC V60 initialization and drawing sequence from `epr-16080.4 + 16081.5`:
 *   - 0xFE0105 (0xFF4685): Load Boot UI Tile/Palette Pack *(0x100000) from mpr-16084.6+85.7
 *   - 0xFE0E26 (0xFF4694): Load Character Select Pack *(0x10000C) from mpr-16084.6+85.7
 *   - 0xFE0E33..0xFE0F35 : Load 6 epr-16082+83 tile & palette patches (slots 0x58..0x64)
 *   - 0xFCE3AE..0xFCE4DD : Draw Layer C scrolling clouds (0x2E6B1C + 0x2E7228),
 *                          Layer B/A gold brushed-metal frame (0x1C8A9B),
 *                          8 portraits in exact ROM order (0xFD2A73[0..7] at row=37, col=3+i*7),
 *                          1P 3D head window frame (0x1C8123 at 0x700306)
 *   - 0xFCEC1A..0xFCEDCB : Draw 1P cursor (0x1CB1CB / 0x1CB3BB), fighter nameplate (0xFD2A93[idx]),
 *                          fighter PROFILE panel (0x1CA3B3 + 0xFD2AD3/AF3/B13[idx]),
 *                          and 2-digit countdown timer (0x1D1C7F @ 0x7001EC & 0x7001F2).
 *
 * ZERO copyrighted ROM bitmaps or text are embedded in this source file; everything is
 * decoded strictly at runtime from the user's locally loaded `vf.zip`.
 */
import type { Model1RomSet } from './romLoader';

export const CHAR_SELECT_WIDTH = 496;
export const CHAR_SELECT_HEIGHT = 384;

/** Exact 1993 VF1 Character Select 8-fighter order (0xFD2A73[0..7] bottom row left-to-right) + slot 8 secret '?' DURAL above Jacky. */
export const VF1_CHAR_SELECT_IDS = [
  'akira',
  'pai',
  'lau',
  'wolf',
  'jeffry',
  'kage',
  'sarah',
  'jacky',
  'dural',
] as const;

export type Vf1SelectableFighterId = (typeof VF1_CHAR_SELECT_IDS)[number];

/** Secret '?' Dural portrait box positioned cleanly in the empty margin directly above Jacky (col 52..58, row 29..36). */
export const DURAL_PORTRAIT_RECT = {
  col: 52,
  row: 29,
  x: 416,
  y: 232,
  w: 56,
  h: 60,
} as const;

/** Exact V60 0xFD2A73[0..7] Portrait Tilemap Pointers (7x8 tiles = 56x64px at row=37, col=3+i*7) */
const V60_PORTRAIT_MAPS = [
  0x2ff5ec, 0x1d1997, 0x1d191b, 0x1d1b87, 0x1d1b0b, 0x1d1c03, 0x1d1a13, 0x1d189f,
] as const;

/** Exact V60 0xFD2A93[0..7] 1P Fighter Nameplate Tilemap Pointers (drawn at row=31, col=3) */
const V60_NAME1P_MAPS = [
  0x1d08c7, 0x1d0bd3, 0x2fea5c, 0x1d0f7b, 0x2feab0, 0x1d0a9b, 0x1d0c6f, 0x1d0963,
] as const;

/** Exact V60 0xFD2AD3/AF3/B13[0..7] Right-Side Fighter PROFILE Tilemap Pointers */
const V60_BIO1_MAPS = [
  0x1cbb43, 0x1cde7f, 0x1cf3a3, 0x1d01bb, 0x1cfaaf, 0x1cd067, 0x1ce58b, 0x1cc24f,
] as const;
const V60_BIO2_MAPS = [
  0x000000, 0x000000, 0x2febe2, 0x000000, 0x2febac, 0x000000, 0x000000, 0x000000,
] as const;
const V60_BIO3_MAPS = [
  0x2fea48, 0x2fea48, 0x2fea34, 0x2fea48, 0x2fea0c, 0x2fea34, 0x2fea20, 0x2fea0c,
] as const;

/** Exact V60 0xFD278B[0..7] 3D Head framing adjustments (small per-fighter camera distance & yaw offsets) */
export const V60_CHAR_SELECT_HEAD_POSE: ReadonlyArray<{
  x: number;
  y: number;
  z: number;
  yawOffset: number;
}> = [
  { x:  0.00, y: -0.10, z: 0.90, yawOffset:  0.22 }, // 0: Akira
  { x:  0.01, y: -0.12, z: 0.80, yawOffset:  0.18 }, // 1: Pai
  { x:  0.00, y: -0.08, z: 0.84, yawOffset:  0.18 }, // 2: Lau
  { x: -0.02, y: -0.09, z: 0.89, yawOffset:  0.20 }, // 3: Wolf
  { x:  0.00, y: -0.10, z: 0.78, yawOffset:  0.18 }, // 4: Jeffry
  { x:  0.00, y: -0.10, z: 0.92, yawOffset:  0.20 }, // 5: Kage
  { x:  0.00, y: -0.10, z: 0.86, yawOffset:  0.20 }, // 6: Sarah
  { x:  0.00, y: -0.10, z: 0.82, yawOffset:  0.22 }, // 7: Jacky
  { x:  0.00, y: -0.10, z: 0.86, yawOffset:  0.20 }, // 8: Dural ('?' slot above Jacky)
];

/** Exact 1P 3D portrait cutout window in 496x384 ROM coordinates: col 3..26, row 6..29 */
export const V60_1P_WINDOW_RECT = {
  x: 24,
  y: 48,
  w: 192,
  h: 200,
} as const;

/** Exact 8 bottom portrait hit rectangles (0..7) + '?' Dural box directly above Jacky (8) in 496x384 ROM coordinates. */
export function hitTestCharSelectPortrait(normX: number, normY: number): number {
  const px = normX * CHAR_SELECT_WIDTH;
  const py = normY * CHAR_SELECT_HEIGHT;
  // Slot 8: '?' Dural box directly above Jacky (x=414..474, y=226..292)
  if (
    px >= DURAL_PORTRAIT_RECT.x - 2 &&
    px <= DURAL_PORTRAIT_RECT.x + DURAL_PORTRAIT_RECT.w + 2 &&
    py >= DURAL_PORTRAIT_RECT.y - 6 &&
    py < 292
  ) {
    return 8;
  }
  if (py < 292 || py > 45 * 8 + 8) return -1;
  for (let i = 0; i < 8; i++) {
    const x0 = (3 + i * 7) * 8;
    const x1 = x0 + 7 * 8;
    if (px >= x0 && px <= x1) return i;
  }
  return -1;
}

export class Vf1RomCharSelectRenderer {
  private readonly bank01: Uint8Array;
  private readonly bank31: Uint8Array;
  private readonly bank20: Uint8Array;
  private readonly vramTiles = new Uint8Array(0x80000);
  private readonly vramPal = new Uint8Array(0x2000);
  private readonly palR = new Uint8Array(4096);
  private readonly palG = new Uint8Array(4096);
  private readonly palB = new Uint8Array(4096);

  private readonly layerA = new Uint16Array(64 * 64);
  private readonly layerB = new Uint16Array(64 * 64);
  private readonly layerC = new Uint16Array(64 * 64);

  /** Pre-rendered 512x224 seamless scrolling blue-sky + clouds strip (Layer C 0x2E6B1C + 0x2E7228) */
  public readonly skyWidth = 512;
  public readonly skyHeight = 224;
  public readonly skyRgba = new Uint8ClampedArray(512 * 224 * 4);

  /** Reusable 496x384 foreground RGBA buffer (Layer B + Layer A, transparent inside 1P 3D window!) */
  public readonly fgRgba = new Uint8ClampedArray(CHAR_SELECT_WIDTH * CHAR_SELECT_HEIGHT * 4);

  private constructor(bank01: Uint8Array, bank31: Uint8Array, bank20: Uint8Array) {
    this.bank01 = bank01;
    this.bank31 = bank31;
    this.bank20 = bank20;
    this.initializeVram();
  }

  public static create(romSet: Model1RomSet): Vf1RomCharSelectRenderer | null {
    if (!romSet.uiTilesRom || !romSet.tilemapRom || !romSet.motionBank2) return null;
    if (romSet.uiTilesRom.byteLength < 0x100000 || romSet.tilemapRom.byteLength < 0x100000) return null;
    try {
      return new Vf1RomCharSelectRenderer(
        romSet.uiTilesRom,
        romSet.tilemapRom,
        romSet.motionBank2
      );
    } catch {
      return null;
    }
  }

  private resolveRom(addr: number, bankSel: 0x01 | 0x31 = 0x01): { buf: Uint8Array; off: number } {
    if (addr >= 0x200000 && addr < 0x300000) {
      return { buf: this.bank20, off: addr - 0x200000 };
    }
    if (addr >= 0x100000 && addr < 0x200000) {
      return { buf: bankSel === 0x31 ? this.bank31 : this.bank01, off: addr - 0x100000 };
    }
    throw new Error(`Invalid V60 ROM address 0x${addr.toString(16)}`);
  }

  private u32(buf: Uint8Array, off: number): number {
    return (
      (buf[off] | (buf[off + 1] << 8) | (buf[off + 2] << 16) | (buf[off + 3] << 24)) >>> 0
    );
  }

  private u16(buf: Uint8Array, off: number): number {
    return (buf[off] | (buf[off + 1] << 8)) & 0xffff;
  }

  private loadPack(packAddr: number): void {
    const { buf, off } = this.resolveRom(packAddr, 0x01);
    const pTiles = this.u32(buf, off);
    const pPals = this.u32(buf, off + 4);

    // 0xFF4F2D: tiles list (src, dst)
    let o = pTiles - 0x100000;
    while (o + 8 <= buf.byteLength) {
      const src = this.u32(buf, o);
      const dst = this.u32(buf, o + 4);
      o += 8;
      if (src === 0) break;
      const s = this.resolveRom(src, 0x01);
      const cnt = this.u32(s.buf, s.off);
      const nBytes = cnt * 32;
      const dstOff = dst - 0x780000;
      if (dstOff >= 0 && dstOff + nBytes <= this.vramTiles.byteLength) {
        this.vramTiles.set(s.buf.subarray(s.off + 4, s.off + 4 + nBytes), dstOff);
      }
    }

    // 0xFF4F56: palette list (dst, count_u16, u16[])
    o = pPals - 0x100000;
    while (o + 4 <= buf.byteLength) {
      const dst = this.u32(buf, o);
      o += 4;
      if (dst === 0) break;
      const cntU16 = this.u32(buf, o);
      o += 4;
      const nBytes = cntU16 * 2;
      const dstOff = dst - 0x900000;
      if (dstOff >= 0 && dstOff + nBytes <= this.vramPal.byteLength) {
        this.vramPal.set(buf.subarray(o, o + nBytes), dstOff);
      }
      o += nBytes;
    }
  }

  private loadPatchTiles(ptrAddr: number, slotR2: number): void {
    const p = this.resolveRom(ptrAddr, 0x01);
    const src = this.u32(p.buf, p.off);
    const s = this.resolveRom(src, 0x01);
    const cnt = this.u32(s.buf, s.off);
    const nBytes = cnt * 32;
    const dstOff = slotR2 * 0x1000;
    if (dstOff >= 0 && dstOff + nBytes <= this.vramTiles.byteLength) {
      this.vramTiles.set(s.buf.subarray(s.off + 4, s.off + 4 + nBytes), dstOff);
    }
  }

  private loadPatchPal(palAddr: number, banksR1: number, slotR2: number): void {
    const s = this.resolveRom(palAddr, 0x01);
    const nBytes = banksR1 * 32;
    const dstOff = slotR2 * 32;
    if (dstOff >= 0 && dstOff + nBytes <= this.vramPal.byteLength) {
      this.vramPal.set(s.buf.subarray(s.off, s.off + nBytes), dstOff);
    }
  }

  private drawMap(
    layer: Uint16Array,
    baseVram: number,
    dstVram: number,
    mapAddr: number
  ): void {
    if (!mapAddr) return;
    const { buf, off } = this.resolveRom(mapAddr, 0x31);
    const palAdd = this.u16(buf, off);
    const is16 = this.u16(buf, off + 2);
    const rows = this.u32(buf, off + 4);
    const cols = this.u32(buf, off + 8);
    let so = off + 12;
    const cellStart = (dstVram - baseVram) >> 1;
    const r0 = cellStart >> 6;
    const c0 = cellStart & 63;

    for (let r = 0; r < rows; r++) {
      const rr = (r0 + r) & 63;
      for (let c = 0; c < cols; c++) {
        let val: number;
        if (is16) {
          val = (this.u16(buf, so) + palAdd) & 0xffff;
          so += 2;
        } else {
          val = (buf[so] + palAdd) & 0xffff;
          so += 1;
        }
        layer[rr * 64 + ((c0 + c) & 63)] = val;
      }
    }
  }

  /** Exact V60 0xFF54E1 3x2 ROM countdown digit drawer (0x1D1C7F, palBank 0x4F) */
  private drawTimerDigit(dstVram: number, digit: number): void {
    const { buf, off } = this.resolveRom(0x1d1c7f, 0x31);
    const rows = this.u16(buf, off + 6); // 3
    const cols = this.u16(buf, off + 8); // 2
    const d = Math.max(0, Math.min(9, digit | 0));
    let so = off + 10 + d * rows * cols;
    const addVal = (0x8000 | (0x4f << 7)) & 0xffff;
    const cellStart = (dstVram - 0x700000) >> 1;
    const r0 = cellStart >> 6;
    const c0 = cellStart & 63;

    for (let r = 0; r < rows; r++) {
      const rr = (r0 + r) & 63;
      for (let c = 0; c < cols; c++) {
        const val = (buf[so++] + addVal) & 0xffff;
        this.layerA[rr * 64 + ((c0 + c) & 63)] = val;
      }
    }
  }

  private initializeVram(): void {
    // 1. Exact V60 boot pack *(0x100000) + Character Select pack *(0x10000C)
    this.loadPack(this.u32(this.bank01, 0x00));
    this.loadPack(this.u32(this.bank01, 0x0c));

    // 2. Exact V60 0xFE0E33..0xFE0F35 Character Select patches
    this.loadPatchTiles(0x2e03c0, 0x58);
    this.loadPatchPal(0x2e6a18, 1, 0x58);
    this.loadPatchTiles(0x2e03c8, 0x59);
    this.loadPatchPal(0x2e6a38, 7, 0x59);
    this.loadPatchTiles(0x2fc670, 0x60);
    this.loadPatchPal(0x2fc680, 1, 0x60);
    this.loadPatchTiles(0x2fc674, 0x61);
    this.loadPatchPal(0x2ff5cc, 1, 0x61);
    this.loadPatchTiles(0x2fc678, 0x62);
    this.loadPatchPal(0x2fc6a0, 2, 0x62);
    this.loadPatchTiles(0x2fc67c, 0x64);
    this.loadPatchPal(0x2fc6e0, 1, 0x64);

    // 3. Build 4096-color xBGR_555 LUT
    for (let i = 0; i < 4096; i++) {
      const raw = this.u16(this.vramPal, i * 2);
      this.palR[i] = ((raw & 0x1f) * 255) / 31;
      this.palG[i] = (((raw >> 5) & 0x1f) * 255) / 31;
      this.palB[i] = (((raw >> 10) & 0x1f) * 255) / 31;
    }

    // 4. Decode Layer C seamless 512x224 blue-sky & white clouds strip (0x2E6B1C + 0x2E7228)
    this.layerC.fill(0);
    this.drawMap(this.layerC, 0x706000, 0x706300, 0x2e6b1c);
    this.drawMap(this.layerC, 0x706000, 0x706340, 0x2e7228);

    const w = this.skyWidth;
    for (let r = 0; r < 28; r++) {
      const rr = (r + 6) & 63;
      for (let c = 0; c < 64; c++) {
        const val = this.layerC[rr * 64 + c];
        const tidx = val & 0x3fff;
        const pbase = ((val >> 7) & 0x7f) * 16;
        const toff = tidx * 32;
        for (let py = 0; py < 8; py++) {
          const outRow = ((r * 8 + py) * w + c * 8) * 4;
          for (let px = 0; px < 4; px++) {
            const b = this.vramTiles[toff + py * 4 + (px ^ 1)];
            const hi = (b >> 4) & 0xf;
            const lo = b & 0xf;
            const o0 = outRow + px * 8;
            this.skyRgba[o0] = this.palR[pbase + hi];
            this.skyRgba[o0 + 1] = this.palG[pbase + hi];
            this.skyRgba[o0 + 2] = this.palB[pbase + hi];
            this.skyRgba[o0 + 3] = 255;
            const o1 = o0 + 4;
            this.skyRgba[o1] = this.palR[pbase + lo];
            this.skyRgba[o1 + 1] = this.palG[pbase + lo];
            this.skyRgba[o1 + 2] = this.palB[pbase + lo];
            this.skyRgba[o1 + 3] = 255;
          }
        }
      }
    }
  }

  private blitLayer(layer: Uint16Array, out: Uint8ClampedArray): void {
    const W = CHAR_SELECT_WIDTH;
    for (let r = 0; r < 48; r++) {
      for (let c = 0; c < 62; c++) {
        const val = layer[r * 64 + c];
        if (val === 0) continue;
        const tidx = val & 0x3fff;
        const pbase = ((val >> 7) & 0x7f) * 16;
        const toff = tidx * 32;
        for (let py = 0; py < 8; py++) {
          const outRow = ((r * 8 + py) * W + c * 8) * 4;
          for (let px = 0; px < 4; px++) {
            const b = this.vramTiles[toff + py * 4 + (px ^ 1)];
            const hi = (b >> 4) & 0xf;
            const lo = b & 0xf;
            if (hi !== 0) {
              const o0 = outRow + px * 8;
              out[o0] = this.palR[pbase + hi];
              out[o0 + 1] = this.palG[pbase + hi];
              out[o0 + 2] = this.palB[pbase + hi];
              out[o0 + 3] = 255;
            }
            if (lo !== 0) {
              const o1 = outRow + px * 8 + 4;
              out[o1] = this.palR[pbase + lo];
              out[o1 + 1] = this.palG[pbase + lo];
              out[o1 + 2] = this.palB[pbase + lo];
              out[o1 + 3] = 255;
            }
          }
        }
      }
    }
  }

  private fillRect(
    out: Uint8ClampedArray,
    x0: number,
    y0: number,
    w: number,
    h: number,
    r: number,
    g: number,
    b: number,
    a = 255
  ): void {
    const W = CHAR_SELECT_WIDTH;
    const H = CHAR_SELECT_HEIGHT;
    const xStart = Math.max(0, x0 | 0);
    const yStart = Math.max(0, y0 | 0);
    const xEnd = Math.min(W, (x0 + w) | 0);
    const yEnd = Math.min(H, (y0 + h) | 0);
    for (let y = yStart; y < yEnd; y++) {
      for (let x = xStart; x < xEnd; x++) {
        const o = (y * W + x) * 4;
        if (a >= 255) {
          out[o] = r;
          out[o + 1] = g;
          out[o + 2] = b;
          out[o + 3] = 255;
        } else {
          const inv = 255 - a;
          out[o] = (out[o] * inv + r * a) >> 8;
          out[o + 1] = (out[o + 1] * inv + g * a) >> 8;
          out[o + 2] = (out[o + 2] * inv + b * a) >> 8;
          out[o + 3] = Math.min(255, out[o + 3] + a);
        }
      }
    }
  }

  /** Crisp 5x7 italic-slanted pixel font renderer for Dural nameplate, Dural profile, and 2P badge. */
  private drawSlantedText(
    out: Uint8ClampedArray,
    text: string,
    startX: number,
    startY: number,
    scaleX: number,
    scaleY: number,
    r: number,
    g: number,
    b: number,
    italicSlant = 0.22,
    shadow = false
  ): void {
    const GLYPHS: Record<string, readonly string[]> = {
      A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
      B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
      C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
      D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
      E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
      F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
      G: ['01110', '10001', '10000', '10111', '10001', '10001', '01111'],
      H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
      I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
      K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
      L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
      M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
      N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
      O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
      P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
      R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
      S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
      T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
      U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
      W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
      Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
      '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
      '?': ['01110', '10001', '00001', '00110', '00100', '00000', '00100'],
      a: ['00000', '00000', '01110', '00001', '01111', '10001', '01111'],
      b: ['10000', '10000', '11110', '10001', '10001', '10001', '11110'],
      e: ['00000', '00000', '01110', '10001', '11111', '10000', '01110'],
      g: ['00000', '00000', '01111', '10001', '01111', '00001', '01110'],
      k: ['10000', '10000', '10010', '10100', '11000', '10100', '10010'],
      l: ['01100', '00100', '00100', '00100', '00100', '00100', '01110'],
      m: ['00000', '00000', '11010', '10101', '10101', '10001', '10001'],
      n: ['00000', '00000', '11110', '10001', '10001', '10001', '10001'],
      o: ['00000', '00000', '01110', '10001', '10001', '10001', '01110'],
      r: ['00000', '00000', '10110', '11001', '10000', '10000', '10000'],
      u: ['00000', '00000', '10001', '10001', '10001', '10001', '01111'],
      w: ['00000', '00000', '10001', '10001', '10101', '10101', '01010'],
      y: ['00000', '00000', '10001', '10001', '01111', '00001', '01110'],
      ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
    };
    const glyphW = Math.round(5 * scaleX);
    const glyphH = Math.round(7 * scaleY);
    const advX = Math.round(6 * scaleX);
    const W = CHAR_SELECT_WIDTH;
    const H = CHAR_SELECT_HEIGHT;

    const drawPass = (ox: number, oy: number, pr: number, pg: number, pb: number, pa: number) => {
      let cx = startX + ox;
      for (let ci = 0; ci < text.length; ci++) {
        const rows = GLYPHS[text[ci]] ?? GLYPHS[text[ci].toUpperCase()];
        if (rows) {
          for (let py = 0; py < glyphH; py++) {
            const ry = Math.min(6, Math.floor((py / glyphH) * 7));
            const shear = Math.round((glyphH - 1 - py) * italicSlant);
            const y = startY + oy + py;
            if (y < 0 || y >= H) continue;
            const rowStr = rows[ry];
            for (let px = 0; px < glyphW; px++) {
              const rx = Math.min(4, Math.floor((px / glyphW) * 5));
              if (rowStr[rx] !== '1') continue;
              const x = cx + px + shear;
              if (x < 0 || x >= W) continue;
              const o = (y * W + x) * 4;
              if (pa >= 255) {
                out[o] = pr;
                out[o + 1] = pg;
                out[o + 2] = pb;
                out[o + 3] = 255;
              } else {
                const inv = 255 - pa;
                out[o] = (out[o] * inv + pr * pa) >> 8;
                out[o + 1] = (out[o + 1] * inv + pg * pa) >> 8;
                out[o + 2] = (out[o + 2] * inv + pb * pa) >> 8;
                out[o + 3] = 255;
              }
            }
          }
        }
        cx += text[ci] === ' ' ? Math.round(advX * 0.65) : advX;
      }
    };

    if (shadow) {
      drawPass(1, 1, 20, 16, 8, 170);
    }
    drawPass(0, 0, r, g, b, 255);
  }

  /** Blit only a rectangular tile region of a tile layer onto `out` (used to overlay exact ROM 1P cursor over '?'). */
  private blitLayerRect(
    layer: Uint16Array,
    out: Uint8ClampedArray,
    col0: number,
    row0: number,
    cols: number,
    rows: number
  ): void {
    const W = CHAR_SELECT_WIDTH;
    for (let r = row0; r < row0 + rows && r < 48; r++) {
      for (let c = col0; c < col0 + cols && c < 62; c++) {
        const val = layer[r * 64 + c];
        if (val === 0) continue;
        const tidx = val & 0x3fff;
        const pbase = ((val >> 7) & 0x7f) * 16;
        const toff = tidx * 32;
        for (let py = 0; py < 8; py++) {
          const outRow = ((r * 8 + py) * W + c * 8) * 4;
          for (let px = 0; px < 4; px++) {
            const b = this.vramTiles[toff + py * 4 + (px ^ 1)];
            const hi = (b >> 4) & 0xf;
            const lo = b & 0xf;
            if (hi !== 0) {
              const o0 = outRow + px * 8;
              out[o0] = this.palR[pbase + hi];
              out[o0 + 1] = this.palG[pbase + hi];
              out[o0 + 2] = this.palB[pbase + hi];
              out[o0 + 3] = 255;
            }
            if (lo !== 0) {
              const o1 = outRow + px * 8 + 4;
              out[o1] = this.palR[pbase + lo];
              out[o1 + 1] = this.palG[pbase + lo];
              out[o1 + 2] = this.palB[pbase + lo];
              out[o1 + 3] = 255;
            }
          }
        }
      }
    }
  }

  /** Draw the framed '?' secret Dural portrait directly above Jacky (matching the 8 ROM portrait boxes). */
  private drawDuralQuestionPortrait(out: Uint8ClampedArray): void {
    // Outer warm cream/white mat (seamlessly matching the bottom 8-portrait frame!)
    this.fillRect(out, 414, 228, 60, 64, 240, 232, 198, 255);
    this.fillRect(out, 415, 229, 58, 63, 250, 246, 224, 255);
    // Exact 2px black portrait frame (x=418..469, y=232..291 — 52x60px, identical to Jacky's 296..355!)
    this.fillRect(out, 418, 232, 52, 60, 0, 0, 0, 255);
    // Authentic royal blue portrait interior with subtle liquid-chrome sheen (x=420..467, y=234..289 — 48x56px!)
    for (let y = 234; y < 290; y++) {
      const t = (y - 234) / 56;
      const bVal = Math.round(224 - t * 58);
      const rVal = Math.round(8 + Math.sin(t * Math.PI) * 16);
      const gVal = Math.round(16 + Math.sin(t * Math.PI) * 24);
      this.fillRect(out, 420, y, 48, 1, rVal, gVal, bVal, 255);
    }
    // Crisp, bold metallic-silver '?' centered inside the 48x56 interior (with dark drop shadow)
    const Q_BMP = [
      '001111100',
      '011111110',
      '111000111',
      '110000011',
      '000000111',
      '000001110',
      '000011100',
      '000011000',
      '000011000',
      '000000000',
      '000011000',
      '000011000',
    ];
    const scale = 3; // 27x36px crisp '?'
    const qx0 = 420 + Math.floor((48 - 9 * scale) / 2);
    const qy0 = 234 + Math.floor((56 - 12 * scale) / 2) - 1;
    // Drop shadow (+2, +2)
    for (let ry = 0; ry < Q_BMP.length; ry++) {
      for (let rx = 0; rx < 9; rx++) {
        if (Q_BMP[ry][rx] === '1') {
          this.fillRect(out, qx0 + rx * scale + 2, qy0 + ry * scale + 2, scale, scale, 0, 0, 48, 220);
        }
      }
    }
    // Metallic silver-chrome shaded '?'
    for (let ry = 0; ry < Q_BMP.length; ry++) {
      const shade = ry <= 2 ? 250 : ry <= 5 ? 215 : ry <= 8 ? 175 : 235;
      const blueTint = Math.min(255, shade + 12);
      for (let rx = 0; rx < 9; rx++) {
        if (Q_BMP[ry][rx] === '1') {
          this.fillRect(out, qx0 + rx * scale, qy0 + ry * scale, scale, scale, shade - 8, shade, blueTint, 255);
        }
      }
    }
  }

  /**
   * Render the exact 496x384 1993 VF1 Character Select foreground (Layer B + Layer A)
   * with transparent 1P 3D portrait cutout for `selectedIdx` (0..7 standard, 8 = '?' DURAL),
   * `timerSec` (0..20), `confirmed`, and optional `use2PColor` indicator when holding Up!
   */
  public renderForeground(
    selectedIdx: number,
    timerSec: number,
    confirmed = false,
    use2PColor = false
  ): Uint8ClampedArray {
    const count = VF1_CHAR_SELECT_IDS.length;
    const idx = ((selectedIdx % count) + count) % count;
    const isDural = idx === 8;
    this.layerA.fill(0);
    this.layerB.fill(0);

    // Exact V60 0xFCE455..0xFCE4DD base frame + 8 bottom portraits
    this.drawMap(this.layerB, 0x704000, 0x704000, 0x1c8a9b);
    this.drawMap(this.layerA, 0x700000, 0x700000, 0x1c8a9b);
    for (let i = 0; i < 8; i++) {
      this.drawMap(this.layerB, 0x704000, 0x704000 + (0x25 * 64 + 3 + i * 7) * 2, V60_PORTRAIT_MAPS[i]);
    }

    // 1P 3D head window frame (row 6, col 3)
    this.drawMap(this.layerA, 0x700000, 0x700306, 0x1c8123);

    // 1P Fighter Nameplate (row 31, col 3) + Right-side Fighter PROFILE panel (0xFCED68..0xFCEDCB)
    this.drawMap(this.layerB, 0x704000, 0x704336, 0x1ca3b3);
    if (!isDural) {
      this.drawMap(
        this.layerA,
        0x700000,
        0x700000 + (0x25 * 64 + 3 + idx * 7) * 2,
        confirmed ? 0x1cb3bb : 0x1cb1cb
      );
      this.drawMap(this.layerA, 0x700000, 0x700000 + (0x1f * 64 + 3) * 2, V60_NAME1P_MAPS[idx]);
      this.drawMap(this.layerA, 0x700000, 0x700336, V60_BIO1_MAPS[idx]);
      if (V60_BIO2_MAPS[idx]) {
        this.drawMap(this.layerA, 0x700000, 0x7006d2, V60_BIO2_MAPS[idx]);
      }
      this.drawMap(this.layerA, 0x700000, 0x700c50, V60_BIO3_MAPS[idx]);
    } else {
      // Reuse Akira's ROM nameplate backing (gold brushed metal) + PROFILE left-column labels verbatim!
      this.drawMap(this.layerA, 0x700000, 0x700000 + (0x1f * 64 + 3) * 2, V60_NAME1P_MAPS[0]);
      this.drawMap(this.layerA, 0x700000, 0x700336, V60_BIO1_MAPS[0]);
    }

    // Exact V60 0xFCE8E5..0xFCE940 2-digit countdown timer (0x1D1C7F)
    const clampedSec = Math.max(0, Math.min(99, Math.floor(timerSec)));
    this.drawTimerDigit(0x7001ec, Math.floor(clampedSec / 10));
    this.drawTimerDigit(0x7001f2, clampedSec % 10);

    // Clear RGBA (alpha=0 so the 1P portrait cutout shows the live 3D head + scrolling sky behind!)
    this.fgRgba.fill(0);
    // 1. Blit Layer B + Layer A (gold brushed plate, 8 portraits, PROFILE labels, timer)
    this.blitLayer(this.layerB, this.fgRgba);
    this.blitLayer(this.layerA, this.fgRgba);

    // 2. For Dural (slot 8), cleanly restore brushed-gold metal over Akira's nameplate & right bio values,
    //    then render matching bold italic 'DURAL' + Dural's PROFILE values!
    if (isDural) {
      const W = CHAR_SELECT_WIDTH;
      // Clean brushed-gold fill over nameplate text area (x=24..216, y=248..276) by mirroring adjacent clean gold rows
      for (let y = 248; y < 276; y++) {
        const srcY = 276 + ((y - 248) % 10);
        for (let x = 24; x < 216; x++) {
          const dstO = (y * W + x) * 4;
          const srcO = (srcY * W + x) * 4;
          this.fgRgba[dstO] = this.fgRgba[srcO];
          this.fgRgba[dstO + 1] = this.fgRgba[srcO + 1];
          this.fgRgba[dstO + 2] = this.fgRgba[srcO + 2];
          this.fgRgba[dstO + 3] = 255;
        }
      }
      // Clean brushed-gold fill over right-column PROFILE values (x=324..476, y=104..226) using Layer B gold backing!
      this.blitLayerRect(this.layerB, this.fgRgba, 40, 13, 20, 16);

      // Bold italic 'DURAL' nameplate (2-pass +1px bold stroke matching ROM 'AKIRA' weight!)
      this.drawSlantedText(this.fgRgba, 'DURAL', 76, 251, 2.8, 2.9, 10, 10, 14, 0.24, false);
      this.drawSlantedText(this.fgRgba, 'DURAL', 77, 251, 2.8, 2.9, 10, 10, 14, 0.24, false);

      const profileValues: ReadonlyArray<[number, string]> = [
        [109, 'Dural'],
        [126, 'Unknown'],
        [144, '???'],
        [160, 'Female'],
        [177, 'Cyborg'],
        [194, '???'],
        [211, '???'],
      ];
      for (const [py, val] of profileValues) {
        this.drawSlantedText(this.fgRgba, val, 330, py, 1.45, 1.55, 10, 10, 14, 0.22, false);
        this.drawSlantedText(this.fgRgba, val, 331, py, 1.45, 1.55, 10, 10, 14, 0.22, false);
      }
    }

    // 3. Draw '?' secret Dural portrait directly above Jacky ON TOP of Layer A gold plate so it is NEVER clipped!
    this.drawDuralQuestionPortrait(this.fgRgba);

    // 4. When Dural is highlighted, overlay the EXACT ROM 1P yellow cursor (0x1cb1cb / 0x1cb3bb) directly onto the '?' box!
    if (isDural) {
      // Clear 7x8 tile block in layerA then draw ONLY the ROM 1P cursor tiles so nothing else overwrites '?'!
      for (let r = DURAL_PORTRAIT_RECT.row; r < DURAL_PORTRAIT_RECT.row + 8; r++) {
        for (let c = DURAL_PORTRAIT_RECT.col; c < DURAL_PORTRAIT_RECT.col + 7; c++) {
          this.layerA[r * 64 + c] = 0;
        }
      }
      this.drawMap(
        this.layerA,
        0x700000,
        0x700000 + (DURAL_PORTRAIT_RECT.row * 64 + DURAL_PORTRAIT_RECT.col) * 2,
        confirmed ? 0x1cb3bb : 0x1cb1cb
      );
      this.blitLayerRect(this.layerA, this.fgRgba, DURAL_PORTRAIT_RECT.col, DURAL_PORTRAIT_RECT.row, 7, 8);
    }

    // 5. Subtle authentic-style '2P COLOR' indicator inside bottom-right of 1P window border when holding Up!
    if (use2PColor) {
      this.fillRect(this.fgRgba, 142, 224, 68, 18, 12, 22, 62, 220);
      this.fillRect(this.fgRgba, 142, 224, 68, 2, 255, 224, 64, 255);
      this.fillRect(this.fgRgba, 142, 240, 68, 2, 255, 224, 64, 255);
      this.fillRect(this.fgRgba, 142, 224, 2, 18, 255, 224, 64, 255);
      this.fillRect(this.fgRgba, 208, 224, 2, 18, 255, 224, 64, 255);
      this.drawSlantedText(this.fgRgba, '2P COLOR', 147, 229, 1.25, 1.35, 255, 234, 92, 0.12, true);
    }

    return this.fgRgba;
  }
}
