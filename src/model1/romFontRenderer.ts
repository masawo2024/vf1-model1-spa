/**
 * 1:1 Runtime 1993 Sega Model 1 Virtua Fighter 1 Arcade Bitmap Font & Callout Renderer.
 * Decodes directly from the user's locally loaded `mpr-16084.6 + 16085.7` (`uiTilesRom`)
 * and `mpr-16090.12 + 16091.13` (`tilemapRom`):
 *   - Pack 0 (0x0000..0x0FFF):
 *       0x0480..0x06BF (16x24 yellow font, Pal Bank 0x09) & 0x0100..0x033F (silver font, Pal Bank 0x02).
 *   - Pack 1 (0x1000..0x1FFF, Pal Banks 0x20..0x36) + V60 0xFF3986 / 0xFF54E1 0x1Cxxxx Tilemaps:
 *       Authentic 1993 arcade in-game callout artworks decoded 1:1 from ROM:
 *       SET (0x1C15D7, 64x24) + SET digit 1..9 (0x1C1D69, 24x24), READY (0x1C10EF, 224x56),
 *       K.O. (0x1C0F69, 128x56), RING OUT (0x1C1375, 312x56), TIME OVER (0x1C1613, 336x56),
 *       DRAW (0x1C0BEF, 200x56), WINNER (0x1C18FF, 288x56), YOU LOSE (0x1C1B03, 344x56),
 *       GAME OVER (0x1C0D59, 344x48), REPLAY (0x1C1327, 88x24).
 *
 * ZERO copyrighted ROM bitmaps or font assets are embedded in this source file;
 * all tiles, tilemaps, and RGB555 palettes are decoded strictly at runtime from `vf.zip`.
 */
import type { Model1RomSet } from './romLoader';

export type RomFontStyle = 'yellow' | 'silver';

export type Vf1CalloutKind =
  | 'set'
  | 'set_ready'
  | 'ready'
  | 'ko'
  | 'ringout'
  | 'timeover'
  | 'draw'
  | 'winner'
  | 'youlose'
  | 'gameover'
  | 'replay';

export interface RenderedRomText {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
}

export interface RomRankingRowData {
  rank: number;
  name: string;
  timeStr: string;
  fighter: string;
  highlight?: boolean;
}

/** Exact 32-entry V60 ROM Name Entry charset from epr-16080.4+81.5 @ 0xFD2622:
 *   [0] = ')' (BS / Backspace), [1] = '>' (END), [2..27] = 'A'..'Z', [28] = '.', [29] = ' ', [30] = '!', [31] = '?' */
export const V60_NAME_ENTRY_CHARSET: readonly string[] = [
  'BS', 'END',
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  '.', ' ', '!', '?',
];

export interface RomNameEntryRenderState {
  /** 1-based rank (1..18) */
  rank: number;
  /** Current 3 entered characters (unfilled slots = ' ') */
  chars: readonly [string, string, string];
  /** Active edit cursor slot (0, 1, 2, or 3 when all 3 entered and selecting BS/END) */
  cursorPos: number;
  /** Active wheel index (0..31 into V60_NAME_ENTRY_CHARSET) */
  wheelIdx: number;
  /** Smoothly interpolated wheel angle index for fluid 32-slot carousel animation */
  wheelVisualIdx: number;
  /** Remaining countdown seconds (0..30) */
  timerSec: number;
  /** Blink phase (60Hz frame counter) */
  frame: number;
  /** Formatted clear time string MM'SS"CC */
  timeStr: string;
  /** Short fighter name (e.g. AKIRA, SARAH) */
  fighter: string;
}

const CALLOUT_TILEMAP_ADDR: Record<Exclude<Vf1CalloutKind, 'set' | 'set_ready'>, number> = {
  ready: 0x1c10ef,    // H3 @ 0xFF8FBD (col=17, row=14, 28x7 = 224x56px, yellow/green)
  ko: 0x1c0f69,       // H6 @ 0xFF92F2 (col=25, row=21, 16x7 = 128x56px, yellow/red)
  ringout: 0x1c1375,  // H6 @ 0xFF92DB (col=11, row=21, 39x7 = 312x56px, yellow/red)
  timeover: 0x1c1613, // H6 @ 0xFF92C4 (col=10, row=21, 42x7 = 336x56px, yellow/red)
  draw: 0x1c0bef,     // H8 @ 0xFF93B2 (col=17, row=21, 25x7 = 200x56px)
  winner: 0x1c18ff,   // H8 @ 0xFF940F (col=13, row=38, 36x7 = 288x56px, gold/white)
  youlose: 0x1c1b03,  // H8 @ 0xFF93E5 (col=10, row=38, 43x7 = 344x56px, gold/white)
  gameover: 0x1c0d59, // H9 @ 0xFF9454 (col=10, row=39, 43x6 = 344x48px)
  replay: 0x1c1327,   // H15 @ 0xFF95DC (col=26, row=22, 11x3 = 88x24px, yellow/black)
};

export class Vf1RomFontRenderer {
  /** Gameplay VRAM bank: Pack 0 (0x0000..0x0FFF) + Pack 1 (0x1000..0x1FFF: Callouts, Timer, Congratulations!) */
  private readonly vramTiles = new Uint8Array(0x40000);
  private readonly palR = new Uint8Array(4096);
  private readonly palG = new Uint8Array(4096);
  private readonly palB = new Uint8Array(4096);
  /** Attract/Ranking VRAM bank: Pack 0 (0x0000..0x0FFF) + Pack 2 (0x1000..0x2ABC: RANKING / RANK / NAME / TIME / CHARACTER plaques!) */
  private readonly attractVramTiles = new Uint8Array(0x60000);
  private readonly attractPalR = new Uint8Array(4096);
  private readonly attractPalG = new Uint8Array(4096);
  private readonly attractPalB = new Uint8Array(4096);
  private readonly tilemapRom: Uint8Array | null;
  /** Reusable zero-allocation 48x24 RGBA scratch buffer for 60Hz V60 round timer rendering */
  private readonly timerRgbaBuf = new Uint8ClampedArray(48 * 24 * 4);
  /** Reusable 496x384 RGBA scratch buffer for 60Hz Name Entry rendering */
  private readonly nameEntryRgbaBuf = new Uint8ClampedArray(496 * 384 * 4);

  private constructor(bank01: Uint8Array, tilemapRom: Uint8Array | null) {
    this.tilemapRom = tilemapRom;
    this.loadPackInto(bank01, 0, this.vramTiles, this.palR, this.palG, this.palB);
    this.loadPackInto(bank01, 1, this.vramTiles, this.palR, this.palG, this.palB);
    this.loadPackInto(bank01, 0, this.attractVramTiles, this.attractPalR, this.attractPalG, this.attractPalB);
    this.loadPackInto(bank01, 2, this.attractVramTiles, this.attractPalR, this.attractPalG, this.attractPalB);
  }

  public static create(romSet: Model1RomSet): Vf1RomFontRenderer | null {
    if (!romSet.uiTilesRom || romSet.uiTilesRom.byteLength < 0x100000) return null;
    try {
      return new Vf1RomFontRenderer(romSet.uiTilesRom, romSet.tilemapRom ?? null);
    } catch {
      return null;
    }
  }

  private u32(buf: Uint8Array, off: number): number {
    return (
      (buf[off] | (buf[off + 1] << 8) | (buf[off + 2] << 16) | (buf[off + 3] << 24)) >>> 0
    );
  }

  private u16(buf: Uint8Array, off: number): number {
    return (buf[off] | (buf[off + 1] << 8)) & 0xffff;
  }

  private loadPackInto(
    bank01: Uint8Array,
    packIdx: number,
    dstTiles: Uint8Array,
    dstPalR: Uint8Array,
    dstPalG: Uint8Array,
    dstPalB: Uint8Array
  ): void {
    const packAddr = this.u32(bank01, packIdx * 4);
    if (packAddr < 0x100000 || packAddr >= 0x100000 + bank01.byteLength) return;
    const packOff = packAddr - 0x100000;
    const pTiles = this.u32(bank01, packOff);
    const pPals = this.u32(bank01, packOff + 4);

    // Load Pack tile blocks into 0x780000..0x7DFFFF
    let o = pTiles - 0x100000;
    while (o >= 0 && o + 8 <= bank01.byteLength) {
      const src = this.u32(bank01, o);
      const dst = this.u32(bank01, o + 4);
      o += 8;
      if (src === 0) break;
      const srcOff = src - 0x100000;
      if (srcOff < 0 || srcOff + 4 > bank01.byteLength) break;
      const cnt = this.u32(bank01, srcOff);
      const nBytes = cnt * 32;
      const dstOff = dst - 0x780000;
      if (dstOff >= 0 && dstOff + nBytes <= dstTiles.byteLength && srcOff + 4 + nBytes <= bank01.byteLength) {
        dstTiles.set(bank01.subarray(srcOff + 4, srcOff + 4 + nBytes), dstOff);
      }
    }

    // Load Pack RGB555 palette banks into 0x900000..0x901FFF
    o = pPals - 0x100000;
    while (o >= 0 && o + 4 <= bank01.byteLength) {
      const dst = this.u32(bank01, o);
      o += 4;
      if (dst === 0) break;
      const cntU16 = this.u32(bank01, o);
      o += 4;
      const dstIdx = (dst - 0x900000) >> 1;
      for (let i = 0; i < cntU16; i++) {
        const idx = dstIdx + i;
        if (idx >= 0 && idx < 4096 && o + i * 2 + 1 < bank01.byteLength) {
          const c = this.u16(bank01, o + i * 2);
          dstPalR[idx] = Math.round(((c & 0x1f) * 255) / 31);
          dstPalG[idx] = Math.round((((c >> 5) & 0x1f) * 255) / 31);
          dstPalB[idx] = Math.round((((c >> 10) & 0x1f) * 255) / 31);
        }
      }
      o += cntU16 * 2;
    }
  }

  /** Blit a single 8x8 tile (Model 1 per-128-tile palette bank `tileIdx >> 7`) onto RGBA buffer. */
  private blitTile8x8(
    rgba: Uint8ClampedArray,
    bufW: number,
    bufH: number,
    dstX0: number,
    dstY0: number,
    tileIdx: number,
    useAttractPack = false
  ): void {
    const t = tileIdx & 0x3fff;
    // Tile 0x0000 and 0x1000 are empty transparent space tiles in Pack 0 / Pack 1 / Pack 2
    if (t === 0 || t === 0x1000) return;
    const tiles = useAttractPack ? this.attractVramTiles : this.vramTiles;
    const palR = useAttractPack ? this.attractPalR : this.palR;
    const palG = useAttractPack ? this.attractPalG : this.palG;
    const palB = useAttractPack ? this.attractPalB : this.palB;
    const tileOff = t * 32;
    if (tileOff + 32 > tiles.byteLength) return;
    const palBase = (t >> 7) * 16;
    for (let y = 0; y < 8; y++) {
      const py = dstY0 + y;
      if (py < 0 || py >= bufH) continue;
      const rowByteOff = tileOff + y * 4;
      const rowPxOff = py * bufW;
      for (let x = 0; x < 8; x++) {
        const px = dstX0 + x;
        if (px < 0 || px >= bufW) continue;
        const byteVal = tiles[rowByteOff + ((x >> 1) ^ 1)];
        const nib = (x & 1) === 0 ? (byteVal >> 4) & 0x0f : byteVal & 0x0f;
        if (nib === 0) continue;
        const pIdx = palBase + nib;
        const out = (rowPxOff + px) * 4;
        rgba[out] = palR[pIdx];
        rgba[out + 1] = palG[pIdx];
        rgba[out + 2] = palB[pIdx];
        rgba[out + 3] = 255;
      }
    }
  }

  /** Exact V60 0xFF3986 tilemap blitter (header: u16 base, u16 mode, u32 rows, u32 cols). */
  private blitFF3986(
    rgba: Uint8ClampedArray,
    bufW: number,
    bufH: number,
    dstX0: number,
    dstY0: number,
    va: number,
    useAttractPack = false
  ): { cols: number; rows: number } | null {
    const tm = this.tilemapRom;
    if (!tm) return null;
    const off = va - 0x100000;
    if (off < 0 || off + 12 > tm.byteLength) return null;
    const baseT = this.u16(tm, off);
    const mode = this.u16(tm, off + 2);
    const rows = this.u32(tm, off + 4);
    const cols = this.u32(tm, off + 8);
    if (rows === 0 || cols === 0 || rows > 24 || cols > 64) return null;
    const dataOff = off + 12;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const v = mode === 0 ? tm[dataOff + idx] : this.u16(tm, dataOff + idx * 2);
        const entry = (baseT + v) & 0xffff;
        this.blitTile8x8(rgba, bufW, bufH, dstX0 + c * 8, dstY0 + r * 8, entry & 0x3fff, useAttractPack);
      }
    }
    return { cols, rows };
  }

  /** Exact V60 0xFF54E1 indexed digit blitter (`0x1C1D69`, R2 = 0x9880 for SET 1..9). */
  private blitFF54E1Digit(
    rgba: Uint8ClampedArray,
    bufW: number,
    bufH: number,
    dstX0: number,
    dstY0: number,
    va: number,
    digitIdx: number,
    baseWord: number
  ): boolean {
    const tm = this.tilemapRom;
    if (!tm) return false;
    const off = va - 0x100000;
    if (off < 0 || off + 10 > tm.byteLength) return false;
    const mode = this.u16(tm, off + 2);
    const rows = this.u16(tm, off + 6);
    const cols = this.u16(tm, off + 8);
    if (rows === 0 || cols === 0 || rows > 12 || cols > 12) return false;
    const elemSize = mode === 0 ? 1 : 2;
    const dataOff = off + 10 + digitIdx * rows * cols * elemSize;
    if (dataOff + rows * cols * elemSize > tm.byteLength) return false;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const v = mode === 0 ? tm[dataOff + idx] : this.u16(tm, dataOff + idx * 2);
        const entry = (baseWord + v) & 0xffff;
        this.blitTile8x8(rgba, bufW, bufH, dstX0 + c * 8, dstY0 + r * 8, entry & 0x1fff);
      }
    }
    return true;
  }

  /**
   * Render an authentic 1993 Sega Model 1 VF1 callout artwork directly from Pack 1 + tilemapRom!
   * Preserves exact 496x384 pixel proportions & V60 relative spacing (e.g. SET @ row 9 + READY @ row 14).
   */
  public renderV60Callout(kind: Vf1CalloutKind, roundNumber = 1): RenderedRomText | null {
    const tm = this.tilemapRom;
    if (!tm) return null;

    if (kind === 'set') {
      // V60 H1 @ 0xFF8F47..0xFF8F79: SET (col=24, 64x24) + 16px gap + Digit (col=34, 24x24) = 104x24px
      const width = 104;
      const height = 24;
      const rgba = new Uint8ClampedArray(width * height * 4);
      this.blitFF3986(rgba, width, height, 0, 0, 0x1c15d7);
      const digit = Math.max(0, Math.min(9, roundNumber % 10));
      this.blitFF54E1Digit(rgba, width, height, 80, 0, 0x1c1d69, digit, 0x9880);
      return { width, height, rgba };
    }

    if (kind === 'set_ready') {
      // Exact V60 H1+H3 496x384 composite:
      //   SET <N> at col=24..36 (x=192..296), row=9  (y=72..96)
      //   READY   at col=17..44 (x=136..360), row=14 (y=112..168)
      // Local bounding box: width=224px (col 17..44), height=96px (row 9..20 -> y=72..168)!
      const width = 224;
      const height = 96;
      const rgba = new Uint8ClampedArray(width * height * 4);
      this.blitFF3986(rgba, width, height, (24 - 17) * 8, 0, 0x1c15d7);
      const digit = Math.max(0, Math.min(9, roundNumber % 10));
      this.blitFF54E1Digit(rgba, width, height, (34 - 17) * 8, 0, 0x1c1d69, digit, 0x9880);
      this.blitFF3986(rgba, width, height, 0, (14 - 9) * 8, 0x1c10ef);
      return { width, height, rgba };
    }

    const va = CALLOUT_TILEMAP_ADDR[kind];
    const off = va - 0x100000;
    if (off < 0 || off + 12 > tm.byteLength) return null;
    const rows = this.u32(tm, off + 4);
    const cols = this.u32(tm, off + 8);
    if (rows === 0 || cols === 0 || rows > 24 || cols > 64) return null;
    const width = cols * 8;
    const height = rows * 8;
    const rgba = new Uint8ClampedArray(width * height * 4);
    this.blitFF3986(rgba, width, height, 0, 0, va);
    return { width, height, rgba };
  }

  /**
   * Render the exact 1993 VF1 V60 bottom-left Arcade Stage badge (0xFE1F7F..0xFE1FD7):
   *   - Stages 1..8: 0x1C15A3 ("STAGE", 80x16px) + 0x1C0307 (digit 1..8, 16x16px, baseWord=0x8800) = 96x16px!
   *   - Stage 9 (Dural): "BONUS STAGE" via Pack 0 yellow ROM bitmap font!
   *   (Original 1993 VF1 NEVER renders "ROUND" in the bottom-left footer!)
   */
  public renderArcadeStageBadge(stageNum: number): RenderedRomText | null {
    if (stageNum >= 9) {
      return this.renderLines(['BONUS STAGE'], 'yellow');
    }
    const tm = this.tilemapRom;
    if (!tm) return this.renderLines([`STAGE ${Math.max(1, stageNum)}`], 'yellow');
    const width = 96;
    const height = 16;
    const rgba = new Uint8ClampedArray(width * height * 4);
    const okLbl = this.blitFF3986(rgba, width, height, 0, 0, 0x1c15a3);
    const digit = Math.max(0, Math.min(9, stageNum % 10));
    const okDig = this.blitFF54E1Digit(rgba, width, height, 80, 0, 0x1c0307, digit, 0x8800);
    if (!okLbl || !okDig) {
      return this.renderLines([`STAGE ${Math.max(1, stageNum)}`], 'yellow');
    }
    return { width, height, rgba };
  }

  /**
   * Render the exact 1993 Sega Model 1 VF1 Top-Center Round Timer (`30"00` .. `00"00`)
   * straight from V60 `0xFF8CE1..0xFF9170` ROM tilemaps & palettes:
   *   - Seconds tens/ones : `0x1C069D` (16×24px, baseWord = 0x8C00, Pal Bank 0x18) at x=0, 16
   *   - Quote mark `"`    : `0x1C068F` (16×8px,  FF3986)                           at x=32, y=0
   *   - Centiseconds 0..9 : `0x1C06E3` (8×16px,  baseWord = 0x8C80, Pal Bank 0x19) at x=32, 40, y=8
   * Total exact inner canvas = 48×24px (zero heap allocations per tick!).
   */
  public renderRoundTimer(sec: number, centis: number): RenderedRomText | null {
    const tm = this.tilemapRom;
    if (!tm) return null;
    const width = 48;
    const height = 24;
    const rgba = this.timerRgbaBuf;
    rgba.fill(0);

    const sClamped = Math.max(0, Math.min(99, Math.floor(sec)));
    const csClamped = Math.max(0, Math.min(99, Math.floor(centis)));
    const sTens = Math.floor(sClamped / 10);
    const sOnes = sClamped % 10;
    const csTens = Math.floor(csClamped / 10);
    const csOnes = csClamped % 10;

    const ok1 = this.blitFF54E1Digit(rgba, width, height, 0, 0, 0x1c069d, sTens, 0x8c00);
    const ok2 = this.blitFF54E1Digit(rgba, width, height, 16, 0, 0x1c069d, sOnes, 0x8c00);
    const okQ = this.blitFF3986(rgba, width, height, 32, 0, 0x1c068f);
    const ok3 = this.blitFF54E1Digit(rgba, width, height, 32, 8, 0x1c06e3, csTens, 0x8c80);
    const ok4 = this.blitFF54E1Digit(rgba, width, height, 40, 8, 0x1c06e3, csOnes, 0x8c80);
    if (!ok1 || !ok2 || !okQ || !ok3 || !ok4) return null;
    return { width, height, rgba };
  }

  /** Blit a single Pack 0 16x24 ROM character (6 sequential 8x8 tiles: 2 cols x 3 rows) onto RGBA buffer. */
  private blitPack0Char(
    rgba: Uint8ClampedArray,
    bufW: number,
    bufH: number,
    dstX0: number,
    dstY0: number,
    asciiCode: number,
    style: RomFontStyle = 'yellow'
  ): void {
    const code = asciiCode - 0x20;
    if (code <= 0 || code >= 96) return;
    const baseTile = style === 'silver' ? 0x0100 : 0x0480;
    const palBank = style === 'silver' ? 0x02 : 0x09;
    const palBase = palBank * 16;
    const charBaseTile = baseTile + code * 6;
    for (let tr = 0; tr < 3; tr++) {
      for (let tc = 0; tc < 2; tc++) {
        const tileOff = (charBaseTile + tr * 2 + tc) * 32;
        const tx0 = dstX0 + tc * 8;
        const ty0 = dstY0 + tr * 8;
        for (let y = 0; y < 8; y++) {
          const py = ty0 + y;
          if (py < 0 || py >= bufH) continue;
          const rowByteOff = tileOff + y * 4;
          const rowPxOff = py * bufW;
          for (let x = 0; x < 8; x++) {
            const px = tx0 + x;
            if (px < 0 || px >= bufW) continue;
            const byteVal = this.vramTiles[rowByteOff + ((x >> 1) ^ 1)];
            const nib = (x & 1) === 0 ? (byteVal >> 4) & 0x0f : byteVal & 0x0f;
            if (nib === 0) continue;
            const pIdx = palBase + nib;
            const out = (rowPxOff + px) * 4;
            rgba[out] = this.palR[pIdx];
            rgba[out + 1] = this.palG[pIdx];
            rgba[out + 2] = this.palB[pIdx];
            rgba[out + 3] = 255;
          }
        }
      }
    }
  }

  /** Blit a string of Pack 0 16x24 ROM characters starting at (x0, y0) with 16px advance. */
  private blitPack0String(
    rgba: Uint8ClampedArray,
    bufW: number,
    bufH: number,
    x0: number,
    y0: number,
    text: string,
    style: RomFontStyle = 'yellow'
  ): void {
    const up = text.toUpperCase();
    for (let i = 0; i < up.length; i++) {
      this.blitPack0Char(rgba, bufW, bufH, x0 + i * 16, y0, up.charCodeAt(i), style);
    }
  }

  /** Blit a Pack 0 16x24 ROM character with integer/fractional nearest-neighbor scaling (for 3D perspective Name Entry wheel). */
  private blitPack0CharScaled(
    rgba: Uint8ClampedArray,
    bufW: number,
    bufH: number,
    centerX: number,
    centerY: number,
    asciiCode: number,
    style: RomFontStyle,
    scale: number,
    alphaMul = 1.0
  ): void {
    const code = asciiCode - 0x20;
    if (code <= 0 || code >= 96) return;
    const baseTile = style === 'silver' ? 0x0100 : 0x0480;
    const palBank = style === 'silver' ? 0x02 : 0x09;
    const palBase = palBank * 16;
    const charBaseTile = baseTile + code * 6;
    const dstW = Math.max(4, Math.round(16 * scale));
    const dstH = Math.max(6, Math.round(24 * scale));
    const x0 = Math.round(centerX - dstW * 0.5);
    const y0 = Math.round(centerY - dstH * 0.5);
    const aByte = Math.max(0, Math.min(255, Math.round(255 * alphaMul)));
    for (let dy = 0; dy < dstH; dy++) {
      const py = y0 + dy;
      if (py < 0 || py >= bufH) continue;
      const sy = Math.min(23, Math.floor((dy * 24) / dstH));
      const tr = sy >> 3;
      const ly = sy & 7;
      const rowPxOff = py * bufW;
      for (let dx = 0; dx < dstW; dx++) {
        const px = x0 + dx;
        if (px < 0 || px >= bufW) continue;
        const sx = Math.min(15, Math.floor((dx * 16) / dstW));
        const tc = sx >> 3;
        const lx = sx & 7;
        const tileOff = (charBaseTile + tr * 2 + tc) * 32;
        const byteVal = this.vramTiles[tileOff + ly * 4 + ((lx >> 1) ^ 1)];
        const nib = (lx & 1) === 0 ? (byteVal >> 4) & 0x0f : byteVal & 0x0f;
        if (nib === 0) continue;
        const pIdx = palBase + nib;
        const out = (rowPxOff + px) * 4;
        rgba[out] = this.palR[pIdx];
        rgba[out + 1] = this.palG[pIdx];
        rgba[out + 2] = this.palB[pIdx];
        rgba[out + 3] = aByte;
      }
    }
  }

  private fillRectRgba(
    rgba: Uint8ClampedArray,
    bufW: number,
    bufH: number,
    x0: number,
    y0: number,
    w: number,
    h: number,
    r: number,
    g: number,
    b: number,
    a: number
  ): void {
    const x1 = Math.max(0, Math.min(bufW, Math.round(x0)));
    const y1 = Math.max(0, Math.min(bufH, Math.round(y0)));
    const x2 = Math.max(0, Math.min(bufW, Math.round(x0 + w)));
    const y2 = Math.max(0, Math.min(bufH, Math.round(y0 + h)));
    for (let y = y1; y < y2; y++) {
      const row = y * bufW;
      for (let x = x1; x < x2; x++) {
        const o = (row + x) * 4;
        rgba[o] = r;
        rgba[o + 1] = g;
        rgba[o + 2] = b;
        rgba[o + 3] = a;
      }
    }
  }

  /**
   * Render the EXACT 1993 Sega Model 1 VF1 Clear Time Ranking screen (496x384 transparent overlay)
   * directly from V60 `0xFF89D3..0xFF8A75` + `0xFF6ABC..0xFF6D10`:
   *   - Title banner : 0x1C491B (208x64, Pack 2 tiles 0x1BB1..0x1C80) @ (col=18, row=1 -> x=144, y=8)
   *   - Column hdrs  : 0x1C4449 (col=2), 0x1C4421 (col=13), 0x1C4471 (col=24), 0x1C43D9 (col=45) @ row=10 (y=80, Pack 2 tiles 0x1A00..0x1A4F)
   *   - 6 rows/page  : row = 13 + i*4 (y = 104, 136, 168, 200, 232, 264) using Pack 0 16x24 ROM bitmap font:
   *       Rank digits @ x=24/40 + exact V60 FF3287 ordinal glyph (0x3A=ST, 0x3B=ND, 0x3C=RD, 0x3D=TH) @ x=56
   *       3-letter Name @ x=112, Clear Time MM'SS"CC @ x=184, Character Name @ x=360!
   */
  public renderRankingPage(rows: readonly RomRankingRowData[]): RenderedRomText | null {
    const width = 496;
    const height = 384;
    const rgba = new Uint8ClampedArray(width * height * 4);
    if (this.tilemapRom) {
      // Exact V60 Pack 2 brass plaques (RANKING / VIRTUA FIGHTER, RANK, NAME, TIME, CHARACTER)!
      this.blitFF3986(rgba, width, height, 18 * 8, 1 * 8, 0x1c491b, true);
      this.blitFF3986(rgba, width, height, 2 * 8, 10 * 8, 0x1c4449, true);
      this.blitFF3986(rgba, width, height, 13 * 8, 10 * 8, 0x1c4421, true);
      this.blitFF3986(rgba, width, height, 24 * 8, 10 * 8, 0x1c4471, true);
      this.blitFF3986(rgba, width, height, 45 * 8, 10 * 8, 0x1c43d9, true);
    } else {
      this.blitPack0String(rgba, width, height, 136, 24, 'BEST CLEAR TIME', 'yellow');
    }

    const count = Math.min(6, rows.length);
    for (let i = 0; i < count; i++) {
      const r = rows[i];
      const y = (13 + i * 4) * 8; // 104, 136, 168, 200, 232, 264
      const style: RomFontStyle = r.highlight ? 'silver' : 'yellow';
      const rankNum = Math.max(1, Math.min(99, Math.floor(r.rank)));
      if (rankNum >= 10) {
        this.blitPack0Char(rgba, width, height, 3 * 8, y, 0x30 + Math.floor(rankNum / 10), style);
      }
      this.blitPack0Char(rgba, width, height, 5 * 8, y, 0x30 + (rankNum % 10), style);
      // Exact V60 0xFF6C8B (`add.b #39, R13; cmp #3D; mov #3D`) ordinal glyph in Pack 0 font:
      // 0x3A=':' (ST), 0x3B=';' (ND), 0x3C='<' (RD), 0x3D='=' (TH)!
      const ordCode = Math.min(0x3d, 0x39 + rankNum);
      this.blitPack0Char(rgba, width, height, 7 * 8, y, ordCode, style);
      this.blitPack0String(rgba, width, height, 14 * 8, y, r.name.slice(0, 3), style);
      this.blitPack0String(rgba, width, height, 23 * 8, y, r.timeStr.slice(0, 8), style);
      this.blitPack0String(rgba, width, height, 45 * 8, y, r.fighter.slice(0, 6), style);
    }

    return { width, height, rgba };
  }

  /**
   * Render the EXACT 1993 Sega Model 1 VF1 Name Entry screen (496x384)
   * directly from V60 `0xFE3782..0xFE3828` + `0xFF77B4..0xFF7B01` + `0xFF6E84`:
   *   - Top Banner       : `0x1C09F7` ("Congratulations!", 328x48, Pack 1) @ (col=7, row=2 -> x=56, y=16)
   *   - Countdown Timer  : `0x1C0701` (24x40/digit, Pack 0 pal 0x1A -> baseWord 0x8D00) @ x=424, 448, y=20
   *   - Middle Wheel     : 32-slot V60 `0xFD2622` carousel (`BS`, `END`, `A..Z`, `.`, ` `, `!`, `?`) with
   *                        smooth cylindrical perspective arc + glowing center selection frame
   *   - Bottom Entry Row : Pack 2 column headers (`RANK`, `NAME`, `TIME`, `CHARACTER`) @ y=276 + live player row @ y=308
   *                        with V60 `0xFF7A5B..0xFF7B01` blinking active cursor slot!
   */
  public renderNameEntryScreen(st: RomNameEntryRenderState): RenderedRomText | null {
    const width = 496;
    const height = 384;
    const rgba = this.nameEntryRgbaBuf;
    rgba.fill(0);

    // 1. Top "Congratulations!" ROM artwork (0x1C09F7, Pack 1) + 2-digit ROM countdown (0x1C0701, Pack 0 pal 0x1A)
    if (this.tilemapRom) {
      this.blitFF3986(rgba, width, height, 48, 16, 0x1c09f7, false);
      const sec = Math.max(0, Math.min(99, Math.floor(st.timerSec)));
      this.blitFF54E1Digit(rgba, width, height, 424, 20, 0x1c0701, Math.floor(sec / 10), 0x8d00);
      this.blitFF54E1Digit(rgba, width, height, 450, 20, 0x1c0701, sec % 10, 0x8d00);
    } else {
      this.blitPack0String(rgba, width, height, 80, 24, 'CONGRATULATIONS!', 'yellow');
    }

    // 2. Subtitle ("ENTER YOUR INITIALS") in Pack 0 silver font
    this.blitPack0String(rgba, width, height, 96, 76, 'ENTER YOUR NAME', 'silver');

    // 3. Authentic V60 32-Slot Rotating Character Ring (0xFF6E84 / 0xFD2622)
    //    Center highlight box at (cx=248, cy=168)
    const cx = 248;
    const cy = 166;
    const pulse = (st.frame & 15) < 8;
    const bx = cx - 34;
    const by = cy - 36;
    const bw = 68;
    const bh = 72;
    this.fillRectRgba(rgba, width, height, bx, by, bw, bh, 8, 22, 68, 205);
    const br = pulse ? 255 : 230;
    const bg = pulse ? 226 : 185;
    const bb = pulse ? 48 : 32;
    this.fillRectRgba(rgba, width, height, bx, by, bw, 3, br, bg, bb, 255);
    this.fillRectRgba(rgba, width, height, bx, by + bh - 3, bw, 3, br, bg, bb, 255);
    this.fillRectRgba(rgba, width, height, bx, by, 3, bh, br, bg, bb, 255);
    this.fillRectRgba(rgba, width, height, bx + bw - 3, by, 3, bh, br, bg, bb, 255);

    const nChars = V60_NAME_ENTRY_CHARSET.length;
    // Draw from outer ring slots inward so center slot renders cleanly on top
    const offsets = [-6, 6, -5, 5, -4, 4, -3, 3, -2, 2, -1, 1, 0];
    const centerBase = Math.round(st.wheelVisualIdx);
    const frac = st.wheelVisualIdx - centerBase;
    for (const d of offsets) {
      const idx = (((centerBase + d) % nChars) + nChars) % nChars;
      const rel = d - frac;
      const angle = rel * 0.285; // cylindrical wheel spacing (prevents 3-char 'END' touching center frame!)
      const sx = cx + Math.sin(angle) * 224;
      const depth = Math.cos(angle);
      if (depth <= 0.08) continue;
      const sy = cy - (1 - depth) * 26;
      const isActive = idx === st.wheelIdx && Math.abs(rel) < 0.55;
      const scale = isActive ? 2.05 : 0.68 + depth * 0.72;
      const alpha = isActive ? 1.0 : Math.max(0.28, depth * 0.9);
      const lockedOut = st.cursorPos >= 3 && idx >= 2;
      const style: RomFontStyle = isActive ? 'yellow' : 'silver';
      const label = V60_NAME_ENTRY_CHARSET[idx];
      if (label === 'BS') {
        this.blitPack0CharScaled(rgba, width, height, sx - 8.5 * scale, sy, 'B'.charCodeAt(0), style, scale * 0.68, lockedOut ? 0.25 : alpha);
        this.blitPack0CharScaled(rgba, width, height, sx + 8.5 * scale, sy, 'S'.charCodeAt(0), style, scale * 0.68, lockedOut ? 0.25 : alpha);
      } else if (label === 'END') {
        const es = scale * (isActive ? 0.60 : 0.52);
        this.blitPack0CharScaled(rgba, width, height, sx - 10 * scale, sy, 'E'.charCodeAt(0), style, es, alpha);
        this.blitPack0CharScaled(rgba, width, height, sx, sy, 'N'.charCodeAt(0), style, es, alpha);
        this.blitPack0CharScaled(rgba, width, height, sx + 10 * scale, sy, 'D'.charCodeAt(0), style, es, alpha);
      } else if (label === ' ') {
        // Space glyph indicator ('_' bar)
        const sw = Math.round(14 * scale);
        const sh = Math.max(3, Math.round(4 * scale));
        this.fillRectRgba(rgba, width, height, sx - sw * 0.5, sy + 7 * scale, sw, sh, isActive ? 255 : 190, isActive ? 230 : 200, isActive ? 50 : 220, Math.round(255 * (lockedOut ? 0.25 : alpha)));
      } else {
        this.blitPack0CharScaled(rgba, width, height, sx, sy, label.charCodeAt(0), style, scale, lockedOut ? 0.22 : alpha);
      }
    }

    // 4. Pack 2 brass column plaques right above the player's live record row
    if (this.tilemapRom) {
      this.blitFF3986(rgba, width, height, 2 * 8, 31 * 8, 0x1c4449, true);
      this.blitFF3986(rgba, width, height, 13 * 8, 31 * 8, 0x1c4421, true);
      this.blitFF3986(rgba, width, height, 24 * 8, 31 * 8, 0x1c4471, true);
      this.blitFF3986(rgba, width, height, 45 * 8, 31 * 8, 0x1c43d9, true);
    }

    // 5. Player's live ranking row at y = 276 (34.5 * 8) with blinking active letter slot (V60 0xFF7A5B..0xFF7B01)
    const rowY = 278;
    const rankNum = Math.max(1, Math.min(18, Math.floor(st.rank)));
    if (rankNum >= 10) {
      this.blitPack0Char(rgba, width, height, 3 * 8, rowY, 0x30 + Math.floor(rankNum / 10), 'yellow');
    }
    this.blitPack0Char(rgba, width, height, 5 * 8, rowY, 0x30 + (rankNum % 10), 'yellow');
    const ordCode = Math.min(0x3d, 0x39 + rankNum);
    this.blitPack0Char(rgba, width, height, 7 * 8, rowY, ordCode, 'yellow');

    const blinkOn = (st.frame & 15) < 10;
    for (let s = 0; s < 3; s++) {
      const slotX = 14 * 8 + s * 16;
      // Draw crisp underline under each of the 3 initial slots
      const isCur = s === st.cursorPos;
      this.fillRectRgba(
        rgba,
        width,
        height,
        slotX + 1,
        rowY + 26,
        14,
        3,
        isCur ? 255 : 140,
        isCur ? 225 : 165,
        isCur ? 48 : 210,
        255
      );
      if (isCur) {
        if (blinkOn) {
          const curTok = V60_NAME_ENTRY_CHARSET[st.wheelIdx] ?? 'A';
          if (curTok.length === 1 && curTok !== ' ') {
            this.blitPack0Char(rgba, width, height, slotX, rowY, curTok.charCodeAt(0), 'yellow');
          }
        }
      } else {
        const ch = st.chars[s] ?? ' ';
        if (ch !== ' ') {
          this.blitPack0Char(rgba, width, height, slotX, rowY, ch.charCodeAt(0), 'silver');
        }
      }
    }

    this.blitPack0String(rgba, width, height, 23 * 8, rowY, st.timeStr.slice(0, 8), 'yellow');
    this.blitPack0String(rgba, width, height, 45 * 8, rowY, st.fighter.slice(0, 6), 'yellow');

    return { width, height, rgba };
  }

  public drawNameEntryScreenToCanvas(
    canvas: HTMLCanvasElement,
    st: RomNameEntryRenderState
  ): boolean {
    const rendered = this.renderNameEntryScreen(st);
    if (!rendered) return false;
    if (canvas.width !== rendered.width || canvas.height !== rendered.height) {
      canvas.width = rendered.width;
      canvas.height = rendered.height;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    const imgData = ctx.createImageData(rendered.width, rendered.height);
    imgData.data.set(rendered.rgba);
    ctx.putImageData(imgData, 0, 0);
    return true;
  }

  public drawRankingPageToCanvas(
    canvas: HTMLCanvasElement,
    rows: readonly RomRankingRowData[]
  ): boolean {
    const rendered = this.renderRankingPage(rows);
    if (!rendered) return false;
    if (canvas.width !== rendered.width || canvas.height !== rendered.height) {
      canvas.width = rendered.width;
      canvas.height = rendered.height;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    const imgData = ctx.createImageData(rendered.width, rendered.height);
    imgData.data.set(rendered.rgba);
    ctx.putImageData(imgData, 0, 0);
    return true;
  }

  public drawRoundTimerToCanvas(canvas: HTMLCanvasElement, sec: number, centis: number): boolean {
    const rendered = this.renderRoundTimer(sec, centis);
    if (!rendered) return false;
    if (canvas.width !== rendered.width || canvas.height !== rendered.height) {
      canvas.width = rendered.width;
      canvas.height = rendered.height;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    const imgData = ctx.createImageData(rendered.width, rendered.height);
    imgData.data.set(rendered.rgba);
    ctx.putImageData(imgData, 0, 0);
    return true;
  }

  public drawArcadeStageBadgeToCanvas(canvas: HTMLCanvasElement, stageNum: number): boolean {
    const rendered = this.renderArcadeStageBadge(stageNum);
    if (!rendered) return false;
    canvas.width = rendered.width;
    canvas.height = rendered.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    ctx.clearRect(0, 0, rendered.width, rendered.height);
    ctx.putImageData(
      new ImageData(new Uint8ClampedArray(rendered.rgba), rendered.width, rendered.height),
      0,
      0
    );
    return true;
  }

  public drawCalloutToCanvas(
    canvas: HTMLCanvasElement,
    kind: Vf1CalloutKind,
    roundNumber = 1
  ): boolean {
    const rendered = this.renderV60Callout(kind, roundNumber);
    if (!rendered) return false;
    canvas.width = rendered.width;
    canvas.height = rendered.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    ctx.clearRect(0, 0, rendered.width, rendered.height);
    const imgData = new ImageData(
      new Uint8ClampedArray(rendered.rgba),
      rendered.width,
      rendered.height
    );
    ctx.putImageData(imgData, 0, 0);
    return true;
  }

  /**
   * Render 1 or more lines of centered 1993 VF1 16x24 ROM bitmap text into an RGBA buffer.
   * Each character uses 6 sequential 8x8 tiles (2 cols x 3 rows, row-major) with exact Model 1 (x>>1)^1 byte order.
   */
  public renderLines(
    rawLines: string[],
    style: RomFontStyle = 'yellow',
    lineGap = 6
  ): RenderedRomText {
    const lines = rawLines
      .map((s) => s.toUpperCase().trim())
      .filter((s) => s.length > 0);
    if (lines.length === 0) {
      return { width: 1, height: 1, rgba: new Uint8ClampedArray(4) };
    }

    const baseTile = style === 'silver' ? 0x0100 : 0x0480;
    const palBank = style === 'silver' ? 0x02 : 0x09;
    const palBase = palBank * 16;

    const maxChars = Math.max(...lines.map((l) => l.length));
    const width = Math.max(16, maxChars * 16);
    const height = lines.length * 24 + Math.max(0, lines.length - 1) * lineGap;
    const rgba = new Uint8ClampedArray(width * height * 4);

    for (let li = 0; li < lines.length; li++) {
      const line = lines[li];
      const xStart = Math.floor((width - line.length * 16) * 0.5);
      const yStart = li * (24 + lineGap);

      for (let ci = 0; ci < line.length; ci++) {
        const code = line.charCodeAt(ci) - 0x20;
        if (code <= 0 || code >= 96) continue;
        const charBaseTile = baseTile + code * 6;

        for (let tr = 0; tr < 3; tr++) {
          for (let tc = 0; tc < 2; tc++) {
            const tileOff = (charBaseTile + tr * 2 + tc) * 32;
            const dstX0 = xStart + ci * 16 + tc * 8;
            const dstY0 = yStart + tr * 8;

            for (let y = 0; y < 8; y++) {
              const rowByteOff = tileOff + y * 4;
              const py = dstY0 + y;
              if (py < 0 || py >= height) continue;
              const rowPxOff = py * width;
              for (let x = 0; x < 8; x++) {
                const px = dstX0 + x;
                if (px < 0 || px >= width) continue;
                const byteVal = this.vramTiles[rowByteOff + ((x >> 1) ^ 1)];
                const nib = (x & 1) === 0 ? (byteVal >> 4) & 0x0f : byteVal & 0x0f;
                if (nib === 0) continue;
                const pIdx = palBase + nib;
                const out = (rowPxOff + px) * 4;
                rgba[out] = this.palR[pIdx];
                rgba[out + 1] = this.palG[pIdx];
                rgba[out + 2] = this.palB[pIdx];
                rgba[out + 3] = 255;
              }
            }
          }
        }
      }
    }

    return { width, height, rgba };
  }

  public drawToCanvas(
    canvas: HTMLCanvasElement,
    lines: string[],
    style: RomFontStyle = 'yellow',
    lineGap = 6
  ): boolean {
    const rendered = this.renderLines(lines, style, lineGap);
    canvas.width = rendered.width;
    canvas.height = rendered.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    ctx.clearRect(0, 0, rendered.width, rendered.height);
    const imgData = new ImageData(
      new Uint8ClampedArray(rendered.rgba),
      rendered.width,
      rendered.height
    );
    ctx.putImageData(imgData, 0, 0);
    return true;
  }
}
