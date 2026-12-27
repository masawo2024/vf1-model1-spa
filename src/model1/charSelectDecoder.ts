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

/** Exact 1993 VF1 Character Select 8-fighter order (0xFD2A73[0..7] bottom row left-to-right). */
export const VF1_CHAR_SELECT_IDS = [
  'akira',
  'pai',
  'lau',
  'wolf',
  'jeffry',
  'kage',
  'sarah',
  'jacky',
] as const;

export type Vf1SelectableFighterId = (typeof VF1_CHAR_SELECT_IDS)[number];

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
];

/** Exact 1P 3D portrait cutout window in 496x384 ROM coordinates: col 3..26, row 6..29 */
export const V60_1P_WINDOW_RECT = {
  x: 24,
  y: 48,
  w: 192,
  h: 200,
} as const;

/** Exact 8 bottom portrait hit rectangles in 496x384 ROM coordinates: row=37..44, col=3+i*7..9+i*7 */
export function hitTestCharSelectPortrait(normX: number, normY: number): number {
  const px = normX * CHAR_SELECT_WIDTH;
  const py = normY * CHAR_SELECT_HEIGHT;
  if (py < 37 * 8 - 8 || py > 45 * 8 + 8) return -1;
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

  /**
   * Render the exact 496x384 1993 VF1 Character Select foreground (Layer B + Layer A)
   * with transparent 1P 3D portrait cutout for `selectedIdx` (0..7) and `timerSec` (0..20).
   */
  public renderForeground(
    selectedIdx: number,
    timerSec: number,
    confirmed = false
  ): Uint8ClampedArray {
    const idx = ((selectedIdx % 8) + 8) % 8;
    this.layerA.fill(0);
    this.layerB.fill(0);

    // Exact V60 0xFCE455..0xFCE4DD base frame + 8 bottom portraits
    this.drawMap(this.layerB, 0x704000, 0x704000, 0x1c8a9b);
    this.drawMap(this.layerA, 0x700000, 0x700000, 0x1c8a9b);
    for (let i = 0; i < 8; i++) {
      this.drawMap(this.layerB, 0x704000, 0x704000 + (0x25 * 64 + 3 + i * 7) * 2, V60_PORTRAIT_MAPS[i]);
    }

    // 1P 3D head window frame (row 6, col 3) + 1P cursor (row 37, col 3+idx*7)
    this.drawMap(this.layerA, 0x700000, 0x700306, 0x1c8123);
    this.drawMap(
      this.layerA,
      0x700000,
      0x700000 + (0x25 * 64 + 3 + idx * 7) * 2,
      confirmed ? 0x1cb3bb : 0x1cb1cb
    );

    // 1P Fighter Nameplate (row 31, col 3)
    this.drawMap(this.layerA, 0x700000, 0x700000 + (0x1f * 64 + 3) * 2, V60_NAME1P_MAPS[idx]);

    // Right-side Fighter PROFILE panel (0xFCED68..0xFCEDCB)
    this.drawMap(this.layerB, 0x704000, 0x704336, 0x1ca3b3);
    this.drawMap(this.layerA, 0x700000, 0x700336, V60_BIO1_MAPS[idx]);
    if (V60_BIO2_MAPS[idx]) {
      this.drawMap(this.layerA, 0x700000, 0x7006d2, V60_BIO2_MAPS[idx]);
    }
    this.drawMap(this.layerA, 0x700000, 0x700c50, V60_BIO3_MAPS[idx]);

    // Exact V60 0xFCE8E5..0xFCE940 2-digit countdown timer (0x1D1C7F)
    const clampedSec = Math.max(0, Math.min(99, Math.floor(timerSec)));
    this.drawTimerDigit(0x7001ec, Math.floor(clampedSec / 10));
    this.drawTimerDigit(0x7001f2, clampedSec % 10);

    // Clear RGBA (alpha=0 so the 1P portrait cutout shows the live 3D head + scrolling sky behind!)
    this.fgRgba.fill(0);
    this.blitLayer(this.layerB, this.fgRgba);
    this.blitLayer(this.layerA, this.fgRgba);
    return this.fgRgba;
  }
}
