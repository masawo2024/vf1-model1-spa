/**
 * 1:1 Runtime 1993 Sega Model 1 Virtua Fighter 1 Arcade Bitmap Font Renderer.
 * Decodes Pack 0 (*(0x100000)) directly from the user's locally loaded `mpr-16084.6 + 16085.7`:
 *   - 0x0480..0x06BF (576 tiles = 96 ASCII chars x 2x3 tiles = 16x24px) + Pal Bank 0x09:
 *       Authentic bright arcade YELLOW with dark-blue outline (PRESS START, DEMO PLAY, REPLAY,
 *       ROUND 1, READY, GO!, K.O., RING OUT, EXCELLENT, TIME OVER, WINS, GAME OVER).
 *   - 0x0100..0x033F (576 tiles = 96 ASCII chars x 2x3 tiles = 16x24px) + Pal Bank 0x02:
 *       Authentic metallic CHROME/SILVER gradient with dark-blue outline.
 *
 * ZERO copyrighted ROM bitmaps or font assets are embedded in this source file;
 * all glyphs and RGB555 palettes are decoded strictly at runtime from `vf.zip`.
 */
import type { Model1RomSet } from './romLoader';

export type RomFontStyle = 'yellow' | 'silver';

export interface RenderedRomText {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
}

export class Vf1RomFontRenderer {
  private readonly vramTiles = new Uint8Array(0x20000);
  private readonly palR = new Uint8Array(4096);
  private readonly palG = new Uint8Array(4096);
  private readonly palB = new Uint8Array(4096);

  private constructor(bank01: Uint8Array) {
    this.loadPack0(bank01);
  }

  public static create(romSet: Model1RomSet): Vf1RomFontRenderer | null {
    if (!romSet.uiTilesRom || romSet.uiTilesRom.byteLength < 0x100000) return null;
    try {
      return new Vf1RomFontRenderer(romSet.uiTilesRom);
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

  private loadPack0(bank01: Uint8Array): void {
    const packAddr = this.u32(bank01, 0);
    const packOff = packAddr - 0x100000;
    const pTiles = this.u32(bank01, packOff);
    const pPals = this.u32(bank01, packOff + 4);

    // Load Pack 0 tile blocks into 0x780000..0x79FFFF
    let o = pTiles - 0x100000;
    while (o + 8 <= bank01.byteLength) {
      const src = this.u32(bank01, o);
      const dst = this.u32(bank01, o + 4);
      o += 8;
      if (src === 0) break;
      const srcOff = src - 0x100000;
      const cnt = this.u32(bank01, srcOff);
      const nBytes = cnt * 32;
      const dstOff = dst - 0x780000;
      if (dstOff >= 0 && dstOff + nBytes <= this.vramTiles.byteLength) {
        this.vramTiles.set(bank01.subarray(srcOff + 4, srcOff + 4 + nBytes), dstOff);
      }
    }

    // Load Pack 0 RGB555 palette banks into 0x900000..0x901FFF
    o = pPals - 0x100000;
    while (o + 4 <= bank01.byteLength) {
      const dst = this.u32(bank01, o);
      o += 4;
      if (dst === 0) break;
      const cntU16 = this.u32(bank01, o);
      o += 4;
      const dstIdx = (dst - 0x900000) >> 1;
      for (let i = 0; i < cntU16; i++) {
        const idx = dstIdx + i;
        if (idx >= 0 && idx < 4096) {
          const c = this.u16(bank01, o + i * 2);
          this.palR[idx] = Math.round(((c & 0x1f) * 255) / 31);
          this.palG[idx] = Math.round((((c >> 5) & 0x1f) * 255) / 31);
          this.palB[idx] = Math.round((((c >> 10) & 0x1f) * 255) / 31);
        }
      }
      o += cntU16 * 2;
    }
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
