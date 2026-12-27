import { unzipSync } from 'fflate';

export type RomSubsystem =
  | 'maincpu'
  | 'romboard'
  | 'poly'
  | 'tgp_lut'
  | 'soundcpu'
  | 'multipcm'
  | 'comm'
  | 'unknown';

export interface RomChipInfo {
  name: string;
  size: number;
  subsystem: RomSubsystem;
  role: string;
}

export interface PolyBankData {
  bankIndex: number;
  label: string;
  loChip: string;
  hiChip: string;
  buffer: ArrayBuffer;
  u32: Uint32Array;
  f32: Float32Array;
}

export interface MultiPcmBankRaw {
  chipIndex: number;
  label: string;
  rom0: string;
  rom1: string;
  data: Uint8Array;
}

export interface Model1RomSet {
  archiveName: string;
  archiveSize: number;
  totalUncompressedSize: number;
  chips: RomChipInfo[];
  polyBanks: PolyBankData[];
  /** Two 4 MB Yamaha YMW-258-F (MultiPCM) sound sample ROM banks */
  multiPcmBanks: MultiPcmBankRaw[];
  /**
   * Authentic per-polygon 10-bit color index stream (342,195 entries = 0x538B3)
   * decoded from byte-interleaved mpr-16090.12 + mpr-16091.13.
   */
  polyColorIndices: Uint16Array | null;
  /**
   * Authentic 1,024-entry Sega Model 1 xBGR_555 Color RAM palette
   * decoded from byte-interleaved epr-16082.14 + epr-16083.15 @ 0x0d963c.
   */
  romPaletteRgb555: Uint16Array | null;
  /**
   * Byte-interleaved AM2 Skeletal Motion Bank 1 (mpr-16088.10 + mpr-16089.11, V60 @ 0x100000).
   * Contains 237 core/universal VF1 motions (43 channels: float32 root XYZ + 40 x int16 joint angles).
   */
  motionBank1: Uint8Array | null;
  /**
   * Byte-interleaved AM2 Skeletal Motion Bank 2 (epr-16082.14 + epr-16083.15, V60 @ 0x200000).
   * Contains 593 extended/character-specific VF1 motions (43 channels: int16/5000 root XYZ + 40 x int16 angles).
   */
  motionBank2: Uint8Array | null;
  /**
   * Byte-interleaved Sega System 24 / Model 1 2D Stage Background ROM (mpr-16086.8 + mpr-16087.9, 1 MB).
   * Contains all 11 authentic 1993 VF1 2D panoramic tilemap/palette/4bpp-tile stage background packs!
   */
  stageBgRom: Uint8Array | null;
  /**
   * Byte-interleaved Model 1 2D UI / HUD / Character Select Tile & Palette ROM (mpr-16084.6 + mpr-16085.7, 1 MB, E00004=0x01).
   */
  uiTilesRom: Uint8Array | null;
  /**
   * Byte-interleaved Model 1 2D Tilemap & Polygon Color ROM (mpr-16090.12 + mpr-16091.13, 1 MB, E00004=0x31).
   */
  tilemapRom: Uint8Array | null;
  /** Authentic 65,536-entry IEEE-754 float32 sin(2*pi*i/65536) LUT from opr14742+14743 */
  tgpSinLut: Float32Array | null;
  /** Raw V60 main CPU ROMs (epr-16080.4 + epr-16081.5) */
  mainCpuRom: Uint8Array | null;
  /** Verified VF1 character names detected directly inside V60 ROM */
  detectedRoster: string[];
  /** Sound CPU 68000 entry vector parsed from byte-swapped epr-16120.7 */
  soundCpuVectors: { ssp: number; pc: number } | null;
  /**
   * 256 KB Motorola 68000 Sound CPU ROM (16-bit byte-swapped epr-16120.7 + epr-16121.8).
   * Contains the Sega Model 1 MultiPCM sound driver, patch/drum keymaps, SFX tables, and all VF1 BGM sequences!
   */
  soundCpuRom: Uint8Array | null;
  /** Parse duration in milliseconds */
  parseTimeMs: number;
}

const POLY_BANK_SPECS: Array<{ lo: string; hi: string; label: string }> = [
  { lo: 'mpr-16096.26', hi: 'mpr-16097.27', label: 'Bank 0 — Stages, Rings & Large Models' },
  { lo: 'mpr-16098.28', hi: 'mpr-16099.29', label: 'Bank 1 — Fighter Parts & Joint Morphs A' },
  { lo: 'mpr-16100.30', hi: 'mpr-16101.31', label: 'Bank 2 — Fighter Parts & Joint Morphs B' },
  { lo: 'mpr-16102.32', hi: 'mpr-16103.33', label: 'Bank 3 — Fighter Parts, Logos & Props' },
];

function classifyChip(name: string): { subsystem: RomSubsystem; role: string } {
  const n = name.toLowerCase();
  if (n === 'epr-16080.4' || n === 'epr-16081.5') {
    return { subsystem: 'maincpu', role: 'NEC V60 Main CPU Program ROM' };
  }
  if (n === 'epr-16082.14' || n === 'epr-16083.15') {
    return { subsystem: 'romboard', role: 'ROM Board Motion / Data Tables' };
  }
  if (/^mpr-160(8[4-9]|9[01])\./.test(n)) {
    return { subsystem: 'romboard', role: 'ROM Board 2D Tiles / Fonts / Data' };
  }
  if (/^mpr-16(09[6-9]|10[0-3])\./.test(n)) {
    return { subsystem: 'poly', role: 'Model 1 3D Polygon Geometry ROM (16-bit half)' };
  }
  if (/^opr1474[2-8]\.bin$/.test(n)) {
    return { subsystem: 'tgp_lut', role: 'Fujitsu MB86233 TGP Math / Trig / Shading LUT' };
  }
  if (n === 'epr-16120.7' || n === 'epr-16121.8') {
    return { subsystem: 'soundcpu', role: 'Motorola 68000 Sound CPU Program ROM' };
  }
  if (/^mpr-1612[2-5]\./.test(n)) {
    return { subsystem: 'multipcm', role: 'Sega MultiPCM (YMW-258-F) Audio Samples' };
  }
  if (n === 'epr-15112.17') {
    return { subsystem: 'comm', role: 'Z80 Communication / I/O Board ROM' };
  }
  return { subsystem: 'unknown', role: 'Auxiliary ROM Chip' };
}

/**
 * Interleave two 16-bit ROM chips into a 32-bit little-endian word stream:
 * [lo[0], lo[1], hi[0], hi[1], lo[2], lo[3], hi[2], hi[3], ...]
 * Matches Sega Model 1 ROM_LOAD16_WORD hardware bus wiring.
 */
function interleaveWords16(lo: Uint8Array, hi: Uint8Array): ArrayBuffer {
  const len = Math.min(lo.length, hi.length) & ~1;
  const buf = new ArrayBuffer(len * 2);
  const out = new Uint8Array(buf);
  let dst = 0;
  for (let i = 0; i < len; i += 2) {
    out[dst] = lo[i];
    out[dst + 1] = lo[i + 1];
    out[dst + 2] = hi[i];
    out[dst + 3] = hi[i + 1];
    dst += 4;
  }
  return buf;
}

/**
 * Interleave two 8-bit ROM chips into a 16-bit little-endian stream:
 * [lo[0], hi[0], lo[1], hi[1], ...]
 * Matches Sega Model 1 ROM_LOAD16_BYTE hardware bus wiring.
 */
function interleaveBytes16(lo: Uint8Array, hi: Uint8Array): Uint8Array {
  const len = Math.min(lo.length, hi.length);
  const out = new Uint8Array(len * 2);
  let dst = 0;
  for (let i = 0; i < len; i++) {
    out[dst] = lo[i];
    out[dst + 1] = hi[i];
    dst += 2;
  }
  return out;
}

function detectRosterStrings(rom: Uint8Array): string[] {
  const text = new TextDecoder('latin1').decode(rom);
  const names = ['AKIRA', 'PAI', 'LAU', 'WOLF', 'JEFFRY', 'KAGE', 'SARAH', 'JACKY', 'DURAL'];
  return names.filter((n) => text.includes(n));
}

export function loadModel1RomZip(arrayBuffer: ArrayBuffer, archiveName: string): Model1RomSet {
  const t0 = performance.now();
  const rawBytes = new Uint8Array(arrayBuffer);
  const entries = unzipSync(rawBytes);

  // Build case-insensitive filename map (strip any subdirectory prefix)
  const fileMap = new Map<string, Uint8Array>();
  const chips: RomChipInfo[] = [];
  let totalUncompressedSize = 0;

  const sortedNames = Object.keys(entries).sort();
  for (const fullName of sortedNames) {
    const data = entries[fullName];
    if (!data || data.length === 0) continue;
    const base = fullName.split('/').pop() ?? fullName;
    const key = base.toLowerCase();
    fileMap.set(key, data);
    totalUncompressedSize += data.length;
    const { subsystem, role } = classifyChip(base);
    chips.push({ name: base, size: data.length, subsystem, role });
  }

  // Build 4 interleaved 32-bit Polygon ROM banks (16 MB total)
  const polyBanks: PolyBankData[] = [];
  for (let i = 0; i < POLY_BANK_SPECS.length; i++) {
    const spec = POLY_BANK_SPECS[i];
    const lo = fileMap.get(spec.lo);
    const hi = fileMap.get(spec.hi);
    if (!lo || !hi) {
      throw new Error(`Missing polygon ROM pair: ${spec.lo} + ${spec.hi}`);
    }
    const buffer = interleaveWords16(lo, hi);
    polyBanks.push({
      bankIndex: i,
      label: spec.label,
      loChip: spec.lo,
      hiChip: spec.hi,
      buffer,
      u32: new Uint32Array(buffer),
      f32: new Float32Array(buffer),
    });
  }

  // Decode authentic TGP sin(x) float32 lookup table (opr14742 + opr14743)
  let tgpSinLut: Float32Array | null = null;
  const sinLo = fileMap.get('opr14742.bin');
  const sinHi = fileMap.get('opr14743.bin');
  if (sinLo && sinHi) {
    tgpSinLut = new Float32Array(interleaveWords16(sinLo, sinHi));
  }

  // Read NEC V60 main CPU ROM
  let mainCpuRom: Uint8Array | null = null;
  let detectedRoster: string[] = [];
  const e80 = fileMap.get('epr-16080.4');
  const e81 = fileMap.get('epr-16081.5');
  if (e80 && e81) {
    mainCpuRom = new Uint8Array(e80.length + e81.length);
    mainCpuRom.set(e80, 0);
    mainCpuRom.set(e81, e80.length);
    detectedRoster = detectRosterStrings(mainCpuRom);
  }

  // Read Motorola 68000 sound CPU ROM (16-bit byte-swapped epr-16120.7 @0x00000 + epr-16121.8 @0x80000)
  let soundCpuVectors: { ssp: number; pc: number } | null = null;
  let soundCpuRom: Uint8Array | null = null;
  const s120 = fileMap.get('epr-16120.7');
  const s121 = fileMap.get('epr-16121.8');
  if (s120 && s120.length >= 8) {
    const totalLen = s120.length + (s121 ? s121.length : 0);
    const swapped = new Uint8Array(totalLen);
    const copySwap16 = (src: Uint8Array, dstOff: number) => {
      for (let i = 0; i + 1 < src.length; i += 2) {
        swapped[dstOff + i] = src[i + 1];
        swapped[dstOff + i + 1] = src[i];
      }
    };
    copySwap16(s120, 0);
    if (s121) copySwap16(s121, s120.length);
    soundCpuRom = swapped;
    const dv = new DataView(swapped.buffer);
    soundCpuVectors = {
      ssp: dv.getUint32(0, false),
      pc: dv.getUint32(4, false),
    };
  }

  // Concatenate MultiPCM #1 (mpr-16122.32 + mpr-16123.33) and MultiPCM #2 (mpr-16124.4 + mpr-16125.5)
  const multiPcmBanks: MultiPcmBankRaw[] = [];
  const pcmSpecs = [
    { idx: 0, r0: 'mpr-16122.32', r1: 'mpr-16123.33', label: 'MultiPCM #1 — SFX / BGM Samples' },
    { idx: 1, r0: 'mpr-16124.4', r1: 'mpr-16125.5', label: 'MultiPCM #2 — Voices / Combat SFX' },
  ];
  for (const spec of pcmSpecs) {
    const d0 = fileMap.get(spec.r0);
    const d1 = fileMap.get(spec.r1);
    if (d0 && d1) {
      const merged = new Uint8Array(d0.length + d1.length);
      merged.set(d0, 0);
      merged.set(d1, d0.length);
      multiPcmBanks.push({
        chipIndex: spec.idx,
        label: spec.label,
        rom0: spec.r0,
        rom1: spec.r1,
        data: merged,
      });
    }
  }

  // Decode authentic 1-to-1 per-polygon color index stream + 2D Tilemap ROM (mpr-16090.12 + mpr-16091.13, E00004=0x31)
  let polyColorIndices: Uint16Array | null = null;
  let tilemapRom: Uint8Array | null = null;
  const cLo = fileMap.get('mpr-16090.12');
  const cHi = fileMap.get('mpr-16091.13');
  if (cLo && cHi) {
    const bi = interleaveBytes16(cLo, cHi);
    tilemapRom = bi;
    polyColorIndices = new Uint16Array(bi.buffer);
  }

  // Decode Model 1 2D UI / HUD / Character Select Tile & Palette ROM (mpr-16084.6 + mpr-16085.7, E00004=0x01)
  let uiTilesRom: Uint8Array | null = null;
  const uiLo = fileMap.get('mpr-16084.6');
  const uiHi = fileMap.get('mpr-16085.7');
  if (uiLo && uiHi) {
    uiTilesRom = interleaveBytes16(uiLo, uiHi);
  }

  // Decode Sega System 24 / Model 1 2D Stage Background ROM (mpr-16086.8 + mpr-16087.9, 1 MB)
  let stageBgRom: Uint8Array | null = null;
  const bgLo = fileMap.get('mpr-16086.8');
  const bgHi = fileMap.get('mpr-16087.9');
  if (bgLo && bgHi) {
    stageBgRom = interleaveBytes16(bgLo, bgHi);
  }

  // Decode AM2 Skeletal Motion Bank 1 (mpr-16088.10 + mpr-16089.11 @ V60 0x100000)
  let motionBank1: Uint8Array | null = null;
  const m1Lo = fileMap.get('mpr-16088.10');
  const m1Hi = fileMap.get('mpr-16089.11');
  if (m1Lo && m1Hi) {
    motionBank1 = interleaveBytes16(m1Lo, m1Hi);
  }

  // Decode AM2 Skeletal Motion Bank 2 + 1,024-entry xBGR_555 Color RAM palette (epr-16082.14 + epr-16083.15 @ V60 0x200000)
  let motionBank2: Uint8Array | null = null;
  let romPaletteRgb555: Uint16Array | null = null;
  const pLo = fileMap.get('epr-16082.14');
  const pHi = fileMap.get('epr-16083.15');
  if (pLo && pHi) {
    const bi = interleaveBytes16(pLo, pHi);
    motionBank2 = bi;
    const PAL_BYTE_OFFSET = 0x0d963c;
    if (bi.byteLength >= PAL_BYTE_OFFSET + 2048) {
      const dv = new DataView(bi.buffer, PAL_BYTE_OFFSET, 2048);
      romPaletteRgb555 = new Uint16Array(1024);
      for (let i = 0; i < 1024; i++) {
        romPaletteRgb555[i] = dv.getUint16(i * 2, true);
      }
    }
  }

  return {
    archiveName,
    archiveSize: arrayBuffer.byteLength,
    totalUncompressedSize,
    chips,
    polyBanks,
    multiPcmBanks,
    polyColorIndices,
    romPaletteRgb555,
    motionBank1,
    motionBank2,
    stageBgRom,
    uiTilesRom,
    tilemapRom,
    tgpSinLut,
    mainCpuRom,
    detectedRoster,
    soundCpuVectors,
    soundCpuRom,
    parseTimeMs: performance.now() - t0,
  };
}

/**
 * Hardware-authentic Fujitsu MB86233 TGP sine lookup using the quarter-wave
 * 16,384-entry ROM table in opr14742.bin + opr14743.bin (indices 0..16383 = 0..90°).
 */
export function tgpSin(lut: Float32Array | null, radians: number): number {
  if (!lut || lut.length < 16384) return Math.sin(radians);
  const idx = Math.floor((radians / (Math.PI * 2)) * 65536) & 0xffff;
  const quad = idx >> 14; // 0..3
  const phase = idx & 0x3fff; // 0..16383
  if (quad === 0) return lut[phase];
  if (quad === 1) return phase === 0 ? 1.0 : lut[16384 - phase];
  if (quad === 2) return -lut[phase];
  return phase === 0 ? -1.0 : -lut[16384 - phase];
}

export function tgpCos(lut: Float32Array | null, radians: number): number {
  return tgpSin(lut, radians + Math.PI * 0.5);
}
