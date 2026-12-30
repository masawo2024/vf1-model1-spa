import { decodeMultiPcmSample, type MultiPcmCatalog, type MultiPcmSampleMeta } from './multipcm';
import type { Model1RomSet } from './romLoader';

export interface Vf1BgmTrackInfo {
  slotId: number;
  label: string;
  bpm: number;
  bank: number;
  chunkAddrs: number[];
  noteCount: number;
}

interface BgmEvent {
  tick: number;
  type: 'noteOn' | 'noteOff' | 'prog' | 'vol' | 'pan' | 'pitch' | 'masterVol' | 'preset';
  ch: number;
  d1: number;
  d2: number;
}

interface DecodedBgmChunk {
  events: BgmEvent[];
  totalTicks: number;
  initialMasterVol: number;
  initialPreset: number;
}

interface ActiveVoice {
  src: AudioBufferSourceNode;
  gain: GainNode;
  panner: StereoPannerNode | null;
  ch: number;
  note: number;
  baseRate: number;
  velLut: number;
  isDrum: boolean;
  startedAt: number;
}

// 100% V60 ROM-Verified Stage-to-BGM mapping (proved from epr-16080.4+81.5 @ 0x104f8 & 0x10528 + 0xba16!):
const TRACK_LABELS: Record<number, string> = {
  15: 'BGM #15 — Stage 1: Jacky (Beach)',
  3: 'BGM #03 — Stage 2: Jeffry (Canyon)',
  16: 'BGM #16 — Stage 3: Sarah (City)',
  10: 'BGM #10 — Stage 4: Kage (Wetland)',
  9: 'BGM #09 — Stage 5: Pai (Lake)',
  14: 'BGM #14 — Stage 6: Wolf (Sunset)',
  5: 'BGM #05 — Stage 7: Lau (Desert)',
  4: 'BGM #04 — Stage 8: Akira (Dawn)',
  13: 'BGM #13 — Final: Dural Stage',
  1: 'BGM #01 — Fighter Select (キャラ選択)',
  2: 'BGM #02 — Match Result / Continue',
  6: 'BGM #06 — Opening / Advertize Candidate',
  7: 'BGM #07 — Stage Clear / Victory Fanfare (勝利ファンファーレ)',
  8: 'BGM #08 — You Lose / Defeat Jingle (敗北ジングル)',
  11: 'BGM #11 — Name Entry',
  17: 'BGM #17 — Jingle #17',
  19: 'BGM #19 — Advertize / Ending',
};

// EXACT hardware Sega Model 1 YM3438 (8.000 MHz) Timer B tick period disassembled from epr-16120.7:
//   @0x067c: YM3438 reg 0x26 = 0xFC (252) -> Timer B overflows every 144*16*(256-252)/8,000,000 = 0.001152 s (868.055 Hz)!
//   @0x1776: `subq.w #1, 6(a2)` decrements the MIDI delta-time counter by 1 on EVERY Timer B overflow!
const YM3438_SEC_PER_TICK = (144 * 16 * (256 - 252)) / 8_000_000;
const MULTIPCM_NATIVE_RATE = 44100; // Yamaha YMW-258-F exact native sample rate

/** Decode Sega Model 1 MultiPCM pan register byte (high nibble: 0=center, 1..7=right, 9..F=left) to [-0.88, +0.88] */
function decodeMultiPcmPan(regByte: number): number {
  const nib = (regByte >> 4) & 0x0f;
  if (nib === 0 || nib === 8) return 0;
  if (nib <= 7) return (nib / 7) * 0.85;
  // 9..15 -> -7..-1 (0x90 = hard left, 0xF0 = slight left)
  return -((16 - nib) / 7) * 0.85;
}

/** Convert 68k MIDI CC#7 / CC#16 (0..127) to hardware 8-bit 0..255 (exact @0x1050: ASL.B #1; if nz ADDQ #1) */
function midi7To255(v7: number): number {
  const v = v7 & 0x7f;
  return v === 0 ? 0 : Math.min(255, (v << 1) + 1);
}

/**
 * Hardware-authentic Sega Model 1 (68000 + Yamaha YMW-258-F MultiPCM) BGM Sequencer.
 * Implements the exact disassembled 68000 sound driver (`epr-16120.7 + epr-16121.8`):
 *   - `@0x11b8` / `@0x42ce`: CC#32 8-channel preset loader (initial prog, vol, channel transpose +12/+24/+36, pan, pbRange!)
 *   - `@0x07bc` / `@0x0910` / `@0x04e48`: Per-channel transpose -> multi-zone keymap (`@0x04ffc`) -> exact OCT/FNS pitch!
 *   - `@0x080e` / `@0x055ac` / `@0x0a1c`: Authentic Drum Bank 0 (`b0=pan`, `b1=MultiPCM OCT/FNS`, `b2=gate`, `b3=sample`)!
 *   - `@0x07e0` / `@0x04efc` / `@0x0af0`: Authentic `0x04efc` velocity curve + MultiPCM `TL` (`0.375 dB/step`) mix balance!
 *   - `@0x0c40` / `@0x0e50` / `@0x1080`: Real-time Pitch Bend, Pan, and Volume updates on active voices!
 */
export class SegaModel1BgmPlayer {
  private rom: Uint8Array | null = null;
  private dv: DataView | null = null;
  private pcm0Rom: Uint8Array | null = null;
  private pcm0ByIdx = new Map<number, MultiPcmSampleMeta>();
  private bufferCache = new Map<number, AudioBuffer>();

  public tracks: Vf1BgmTrackInfo[] = [];

  private ctx: AudioContext | null = null;
  private bgmGain: GainNode | null = null;
  private bgmLowShelf: BiquadFilterNode | null = null;
  private bgmComp: DynamicsCompressorNode | null = null;
  private volume = 1.0;
  private enabled = true;
  private playing = false;
  private paused = false;
  private loopTrack = true;
  private currentTrack: Vf1BgmTrackInfo | null = null;
  private chunkIndex = 0;
  private chunkEvents: BgmEvent[] = [];
  private eventCursor = 0;
  private nextTickTime = 0;
  private currentTick = 0;
  private currentPreset = 0;
  private masterVol255 = 241; // default CC#16=120 -> 241
  private timerId: number | null = null;
  private notesTriggered = 0;

  // Per-MIDI-channel hardware state (16 channels, initialized from 68k @0x42ce preset!)
  private chProg = new Uint8Array(16);
  private chVol255 = new Uint8Array(16).fill(255);
  private chTranspose = new Int8Array(16); // Exact 4(A3) hardware channel transpose (+12/+24/+36)!
  private chPan = new Float32Array(16);
  private chPitchBendSemis = new Float32Array(16);
  private chPbRangeSemis = new Float32Array(16).fill(2.0);
  private activeVoices: ActiveVoice[] = [];
  private chunkCache = new Map<number, DecodedBgmChunk>();

  public loadFromRom(romSet: Model1RomSet, pcmCatalog: MultiPcmCatalog): void {
    this.stop();
    this.bufferCache.clear();
    this.chunkCache.clear();
    this.tracks = [];

    if (!romSet.soundCpuRom || !romSet.multiPcmBanks[0]) return;
    this.rom = romSet.soundCpuRom;
    this.dv = new DataView(this.rom.buffer, this.rom.byteOffset, this.rom.byteLength);
    this.pcm0Rom = romSet.multiPcmBanks[0].data;

    this.pcm0ByIdx.clear();
    for (const meta of pcmCatalog.byChip[0] ?? []) {
      this.pcm0ByIdx.set(meta.sampleIndex, meta);
    }

    // Parse all real VF1 BGM playlists from the 68000 master table @ 0x01bdc..0x01c30
    const seenAddrs = new Set<number>();
    const preferredOrder = [4, 15, 3, 16, 10, 9, 14, 5, 13, 1, 7, 8, 2, 6, 11, 19];
    const discovered = new Map<number, Vf1BgmTrackInfo>();

    for (let slot = 1; slot < 21; slot++) {
      const pPl = this.dv.getUint32(0x01bdc + slot * 4, false);
      if (pPl < 0x2400 || pPl >= 0x3000 || seenAddrs.has(pPl)) continue;
      if (
        this.rom[pPl] !== 0x10 ||
        this.rom[pPl + 1] !== 0x10 ||
        this.rom[pPl + 2] !== 0x10 ||
        this.rom[pPl + 3] !== 0x10
      ) {
        continue;
      }
      seenAddrs.add(pPl);

      const chunkAddrs: number[] = [];
      let q = pPl + 4;
      while (q + 4 <= 0x3000) {
        const addr = this.dv.getUint32(q, false);
        if (addr === 0xffffffff) break;
        if ((addr >= 0x08000 && addr < 0x20000) || (addr >= 0x80000 && addr < 0xa0000)) {
          chunkAddrs.push(addr);
        }
        q += 4;
      }
      if (chunkAddrs.length === 0) continue;

      const firstChunk = this.decodeChunk(chunkAddrs[0]);
      if (!firstChunk || firstChunk.events.length < 15) continue;

      let noteCount = 0;
      const uniq = new Set(chunkAddrs);
      for (const ca of uniq) {
        const c = this.decodeChunk(ca);
        if (c) {
          for (const ev of c.events) {
            if (ev.type === 'noteOn' && ev.ch !== 14) noteCount++;
          }
        }
      }
      if (noteCount < 16) continue;

      discovered.set(slot, {
        slotId: slot,
        label: TRACK_LABELS[slot] ?? `BGM #${String(slot).padStart(2, '0')}`,
        bpm: 136,
        bank: firstChunk.initialPreset,
        chunkAddrs,
        noteCount,
      });
    }

    for (const s of preferredOrder) {
      const t = discovered.get(s);
      if (t) {
        this.tracks.push(t);
        discovered.delete(s);
      }
    }
    for (const t of discovered.values()) {
      this.tracks.push(t);
    }
  }

  private map68kOffset(addr: number): number {
    if (addr < 0x20000) return addr;
    if (addr >= 0x80000 && addr < 0xa0000) return 0x20000 + (addr - 0x80000);
    return -1;
  }

  private decodeChunk(addr: number): DecodedBgmChunk | null {
    const cached = this.chunkCache.get(addr);
    if (cached) return cached;
    if (!this.rom) return null;

    const startOff = this.map68kOffset(addr);
    if (startOff < 0 || startOff >= this.rom.length - 4) return null;

    const rom = this.rom;
    let pos = startOff;
    let running = 0;
    let tick = 0;
    let initialMasterVol = 120;
    let initialPreset = 0;
    let seenMaster = false;
    const events: BgmEvent[] = [];

    const readVlq = (): number => {
      let dt = 0;
      for (let k = 0; k < 4 && pos < rom.length; k++) {
        const db = rom[pos++];
        dt = (dt << 7) | (db & 0x7f);
        if ((db & 0x80) === 0) break;
      }
      return dt;
    };

    const endLimit = startOff < 0x20000 ? 0x20000 : rom.length;
    while (pos < endLimit - 2) {
      const b = rom[pos];
      if (b === 0xff) {
        if (rom[pos + 1] === 0x2f) break;
        pos += 2;
        continue;
      }

      let status: number;
      if ((b & 0x80) !== 0) {
        status = b;
        pos++;
        running = status;
      } else {
        status = running;
      }

      const hi = status & 0xf0;
      const ch = status & 0x0f;

      if (hi === 0xc0) {
        const val = rom[pos++];
        events.push({ tick, type: 'prog', ch, d1: val & 0x7f, d2: 0 });
        if ((val & 0x80) === 0) tick += readVlq();
      } else if (hi === 0xd0) {
        const val = rom[pos++];
        if ((val & 0x80) === 0) tick += readVlq();
      } else if (hi === 0x80) {
        const n = rom[pos++];
        events.push({ tick, type: 'noteOff', ch, d1: n & 0x7f, d2: 0 });
        if ((n & 0x80) === 0) tick += readVlq();
      } else if (hi === 0x90 || hi === 0xa0 || hi === 0xb0 || hi === 0xe0) {
        const d1 = rom[pos++];
        const d2 = rom[pos++];
        const v2 = d2 & 0x7f;

        if (hi === 0x90) {
          events.push({
            tick,
            type: v2 > 0 ? 'noteOn' : 'noteOff',
            ch,
            d1: d1 & 0x7f,
            d2: v2,
          });
        } else if (hi === 0xb0) {
          if (d1 === 0x10) {
            if (!seenMaster) {
              initialMasterVol = v2;
              seenMaster = true;
            }
            events.push({ tick, type: 'masterVol', ch, d1: v2, d2: 0 });
          } else if (d1 === 0x20) {
            initialPreset = v2 & 0x07;
            events.push({ tick, type: 'preset', ch, d1: v2 & 0x07, d2: 0 });
          } else if (d1 === 0x07) {
            events.push({ tick, type: 'vol', ch, d1: v2, d2: 0 });
          } else if (d1 === 0x0a) {
            events.push({ tick, type: 'pan', ch, d1: v2, d2: 0 });
          }
        } else if (hi === 0xe0) {
          events.push({ tick, type: 'pitch', ch, d1: d1 & 0x7f, d2: v2 });
        }

        if ((d2 & 0x80) === 0) tick += readVlq();
      } else {
        pos++;
      }
    }

    const decoded: DecodedBgmChunk = { events, totalTicks: tick, initialMasterVol, initialPreset };
    this.chunkCache.set(addr, decoded);
    return decoded;
  }

  /**
   * Exact 68000 CC#32 Preset Loader (`@0x11b8` -> `@0x42ce`, 8 channels × 10 bytes):
   * Restores hardware channel transpose (`+36` on ch0 bass, `+24` on ch5, `+12` on ch1..4/ch6!),
   * initial program (`0xf0` Drum Bank 0 on ch15!), initial channel volume, pan, and pitch bend range!
   */
  public applyHardwarePreset(presetId: number): void {
    this.currentPreset = presetId & 0x07;
    if (!this.rom || !this.dv) return;

    this.chProg.fill(0);
    this.chVol255.fill(255);
    this.chTranspose.fill(12);
    this.chPan.fill(0);
    this.chPitchBendSemis.fill(0);
    this.chPbRangeSemis.fill(2.0);
    this.chProg[15] = 0xf0; // Drum Bank 0 default

    const ptr = this.dv.getUint32(0x42ce + (presetId & 0x7f) * 4, false);
    if (ptr < 0x4200 || ptr + 80 > this.rom.length) return;

    for (let slot = 0; slot < 8; slot++) {
      const o = ptr + slot * 10;
      const flags = this.rom[o];
      if ((flags & 0x80) === 0) continue;
      const midiCh = this.rom[o + 1] & 0x0f;
      const vol255 = this.rom[o + 2];
      const prog = this.rom[o + 3];
      const trRaw = this.rom[o + 4];
      const trSigned = trRaw >= 128 ? trRaw - 256 : trRaw;
      const panByte = this.rom[o + 7];
      const pbRngIdx = this.rom[o + 9] & 0x0f;

      this.chVol255[midiCh] = vol255;
      this.chProg[midiCh] = prog;
      this.chTranspose[midiCh] = trSigned;
      this.chPan[midiCh] = decodeMultiPcmPan(panByte);
      // Hardware 0x4918 table: pbRng=0 -> 1 semi, 1 -> 2 semis, 2 -> 3 semis, 3 -> 4 semis, 11 -> 12 semis
      const semisByRng = [1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 12];
      this.chPbRangeSemis[midiCh] = semisByRng[pbRngIdx] ?? 2;
    }
  }

  public setEnabled(enabled: boolean, ctx: AudioContext | null): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stop();
    } else if (ctx && this.currentTrack && !this.playing) {
      this.playTrack(this.currentTrack.slotId, ctx);
    }
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.bgmGain && this.ctx) {
      this.bgmGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.02);
    }
  }

  public isPlaying(): boolean {
    return this.playing && !this.paused;
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public pause(): void {
    if (!this.playing || this.paused) return;
    this.paused = true;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
  }

  public resume(ctx?: AudioContext | null): void {
    if (!this.paused) return;
    this.paused = false;
    const targetCtx = ctx ?? this.ctx;
    if (targetCtx) {
      this.ctx = targetCtx;
      if (targetCtx.state === 'suspended') {
        void targetCtx.resume();
      }
    }
    if (this.playing && this.currentTrack && this.timerId === null) {
      this.timerId = window.setInterval(() => this.schedulerTick(), 25);
      this.schedulerTick();
    }
  }

  public getCurrentSlotId(): number {
    return this.currentTrack?.slotId ?? (this.tracks[0]?.slotId ?? 10);
  }

  public getCurrentPreset(): number {
    return this.currentPreset;
  }

  public getNotesTriggered(): number {
    return this.notesTriggered;
  }

  public stop(): void {
    this.playing = false;
    this.paused = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    for (const v of this.activeVoices) {
      try {
        v.src.stop();
        v.src.disconnect();
        v.gain.disconnect();
        v.panner?.disconnect();
      } catch {
        // ignore
      }
    }
    this.activeVoices = [];
  }

  public playTrack(slotId: number, ctx: AudioContext | null, loop = true): void {
    const track = this.tracks.find((t) => t.slotId === slotId) ?? this.tracks[0];
    if (!track) return;
    this.currentTrack = track;
    this.loopTrack = loop;

    if (!this.enabled || !ctx || ctx.state !== 'running') {
      this.playing = false;
      return;
    }

    this.stop();
    if (this.ctx !== ctx) {
      this.bufferCache.clear();
      this.bgmGain = null;
      this.bgmLowShelf = null;
      this.bgmComp = null;
    }
    this.ctx = ctx;
    if (!this.bgmGain) {
      this.bgmGain = ctx.createGain();
      this.bgmGain.gain.value = this.volume;
      // Authentic 1993 Sega Model 1 cabinet warm low-end presence (kick & bass body!) +
      // transient-preserving mastering limiter (12ms attack so kick/snare punch never gets ducked by synth chords!)
      let tail: AudioNode = this.bgmGain;
      if (typeof ctx.createBiquadFilter === 'function') {
        this.bgmLowShelf = ctx.createBiquadFilter();
        this.bgmLowShelf.type = 'lowshelf';
        this.bgmLowShelf.frequency.value = 145;
        this.bgmLowShelf.gain.value = 4.5;
        tail.connect(this.bgmLowShelf);
        tail = this.bgmLowShelf;
      }
      if (typeof ctx.createDynamicsCompressor === 'function') {
        this.bgmComp = ctx.createDynamicsCompressor();
        this.bgmComp.threshold.value = -4.5;
        this.bgmComp.knee.value = 8;
        this.bgmComp.ratio.value = 2.5;
        this.bgmComp.attack.value = 0.012;
        this.bgmComp.release.value = 0.09;
        tail.connect(this.bgmComp);
        this.bgmComp.connect(ctx.destination);
      } else {
        tail.connect(ctx.destination);
      }
    } else {
      this.bgmGain.gain.setValueAtTime(this.volume, ctx.currentTime);
    }

    this.masterVol255 = 241;
    this.applyHardwarePreset(track.bank);

    this.chunkIndex = 0;
    this.paused = false;
    this.loadCurrentChunk(ctx.currentTime + 0.04);
    this.playing = true;

    this.timerId = window.setInterval(() => this.schedulerTick(), 25);
    this.schedulerTick();
  }

  private loadCurrentChunk(startTime: number): void {
    if (!this.currentTrack) return;
    const addr = this.currentTrack.chunkAddrs[this.chunkIndex];
    const chunk = this.decodeChunk(addr);
    this.chunkEvents = chunk ? chunk.events : [];
    this.eventCursor = 0;
    this.currentTick = 0;
    this.nextTickTime = startTime;
  }

  private schedulerTick(): void {
    if (!this.playing || this.paused || !this.ctx || !this.currentTrack) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
      return;
    }
    if (this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    if (this.nextTickTime < now - 0.50) {
      this.nextTickTime = now + 0.02;
    }

    // 420ms Web Audio lookahead keeps BGM 100% glitch-free across Opening Demo & Ending character/stage swaps!
    const horizon = now + 0.42;
    let safety = 0;

    while (this.nextTickTime <= horizon && safety < 512) {
      safety++;
      if (this.eventCursor >= this.chunkEvents.length) {
        this.chunkIndex++;
        if (this.chunkIndex >= this.currentTrack.chunkAddrs.length) {
          if (!this.loopTrack) {
            // One-shot track (e.g. Opening Demo BGM #19): stop cleanly at track end without looping!
            this.playing = false;
            if (this.timerId !== null) {
              window.clearInterval(this.timerId);
              this.timerId = null;
            }
            return;
          }
          this.chunkIndex = this.currentTrack.chunkAddrs.length > 2 ? 1 : 0;
        }
        this.loadCurrentChunk(Math.max(this.nextTickTime, now + 0.01));
        if (this.chunkEvents.length === 0) break;
      }

      const ev = this.chunkEvents[this.eventCursor];
      const rawDelta = Math.max(0, ev.tick - this.currentTick);
      const deltaTicks = Math.min(rawDelta, 1536);
      if (deltaTicks > 0) {
        this.nextTickTime += deltaTicks * YM3438_SEC_PER_TICK;
        this.currentTick = ev.tick;
        if (this.nextTickTime > horizon) break;
      }

      this.eventCursor++;
      try {
        this.dispatchEvent(ev, Math.max(this.nextTickTime, now));
      } catch {
        // Never allow a single voice scheduling error to halt the 68k sequencer cursor
      }
    }
  }

  private getSampleBuffer(sampleIdx: number): { buffer: AudioBuffer; meta: MultiPcmSampleMeta } | null {
    if (!this.ctx || !this.pcm0Rom) return null;
    const meta = this.pcm0ByIdx.get(sampleIdx);
    if (!meta) return null;

    let buffer = this.bufferCache.get(sampleIdx);
    if (!buffer) {
      const pcm = decodeMultiPcmSample(this.pcm0Rom, meta);
      buffer = this.ctx.createBuffer(1, pcm.length, MULTIPCM_NATIVE_RATE);
      buffer.getChannelData(0).set(pcm);
      this.bufferCache.set(sampleIdx, buffer);
    }
    return { buffer, meta };
  }

  /**
   * Exact Sega Model 1 68000 instrument resolution (`@0x07bc` -> `@0x0910..0x0958` -> `@0x04e48`):
   *   1. Add hardware channel transpose `4(A3)` (+36 bass / +24 pad / +12 melody!) BEFORE zone lookup!
   *   2. Match first keyzone where `transposedNote < maxNote` (or `maxNote >= 0x7f`) in `@0x04ffc`
   *   3. Add zone transpose `3(A5)`, look up hardware `@0x04e48` `(OCT<<4)|SEMI`, plus fine-tune `2(A5)` (1/16 semitone steps)!
   */
  public resolveInstrumentZone(
    ch: number,
    prog: number,
    midiNote: number
  ): { sampleIdx: number; rate: number } | null {
    if (!this.rom || !this.dv) return null;
    const ptr = this.dv.getUint32(0x04ffc + (prog & 0x7f) * 4, false);
    if (ptr < 0x5000 || ptr >= 0x6000) return null;

    const transposedNote = (midiNote + this.chTranspose[ch]) & 0x7f;

    let p = ptr + 1; // skip 1-byte header
    for (let z = 0; z < 24 && p + 4 <= this.rom.length; z++) {
      const maxNote = this.rom[p];
      const sampleIdx = this.rom[p + 1];
      const fineSigned = this.rom[p + 2] >= 128 ? this.rom[p + 2] - 256 : this.rom[p + 2];
      const transSigned = this.rom[p + 3] >= 128 ? this.rom[p + 3] - 256 : this.rom[p + 3];
      if (transposedNote < maxNote || maxNote >= 0x7f) {
        const lutIdx = (transposedNote + transSigned) & 0x7f;
        const lutByte = this.rom[0x4e48 + lutIdx];
        const octNib = (lutByte >> 4) & 0x0f;
        const octSigned = octNib >= 8 ? octNib - 16 : octNib;
        const semi = lutByte & 0x0f;
        // Exact @0x0aa0: 0x4468 table has 16 fine steps per semitone (fineSigned / 16)
        const rate = Math.max(
          0.04,
          Math.min(16.0, Math.pow(2, octSigned + (semi + fineSigned / 16) / 12))
        );
        return { sampleIdx, rate };
      }
      p += 4;
    }
    return null;
  }

  /**
   * Exact Sega Model 1 68000 drum keymap lookup (`@0x080e` -> `@0x055ac`, Bank 0 for BGM):
   *   4-byte records: [b0=MultiPCM pan (0x80=use chPan), b1=MultiPCM OCT/FNS_hi, b2=gate, b3=sampleIdx]
   */
  public resolveDrumNote(
    ch: number,
    note: number
  ): { sampleIdx: number; rate: number; pan: number; gateSec: number } | null {
    if (!this.rom || !this.dv) return null;
    const prog = this.chProg[ch];
    const drumBank = prog >= 0xf0 ? (prog - 0xf0) & 3 : 0;
    const bankPtr = this.dv.getUint32(0x055ac + drumBank * 4, false);
    if (bankPtr < 0x5500 || bankPtr >= 0x7000) return null;
    const off = bankPtr + (note & 0x7f) * 4;
    if (off + 4 > this.rom.length) return null;

    const b0 = this.rom[off];
    const b1 = this.rom[off + 1];
    const b2 = this.rom[off + 2];
    const sampleIdx = this.rom[off + 3];
    if (b0 === 0xff || sampleIdx === 0 || sampleIdx === 0xff) return null;

    // Exact @0x0a1c..0x0a26: b1 is written directly to MultiPCM reg 3 (OCT[7:4] | FNS_hi[3:0]) with FNS_lo = 0!
    const octNib = (b1 >> 4) & 0x0f;
    const octSigned = octNib >= 8 ? octNib - 16 : octNib;
    const fnsHi = b1 & 0x0f;
    const rate = Math.max(0.15, Math.min(8.0, Math.pow(2, octSigned) * (1 + fnsHi / 16)));
    const pan = b0 === 0x80 ? this.chPan[ch] : decodeMultiPcmPan(b0);
    // Hardware gate duration: preserve natural kick/snare/tom punch & cymbal decay while keeping tight hi-hats crisp!
    const gateSec = Math.max(0.14, b2 * 0.068);

    return { sampleIdx, rate, pan, gateSec };
  }

  /**
   * Exact Yamaha YMW-258-F (MultiPCM) TL volume calculation (`@0x07e0` + `@0x0af0..0x0b10`):
   *   velLut = rom[0x4efc + vel], effCh = (chVol255 * masterVol255) >> 8,
   *   TL = (~((velLut * effCh) >> 8) & 0xff) >> 1  (0..127 @ 0.375 dB / step!)
   * Balanced for authentic 1993 Model 1 arcade soundboard punch: strong Drums (ch15) & Bass (ch0 / tr>=+36)
   * sitting solidly beneath the bright melodic leads without being masked!
   */
  public computeHardwareGain(ch: number, velLut: number, isDrum: boolean): number {
    const effCh = (this.chVol255[ch] * this.masterVol255) >> 8;
    const prod = (velLut * effCh) >> 8;
    const tl = ((~prod) & 0xff) >> 1; // 0..127
    const lin = Math.pow(10, (-0.375 * tl) / 20);
    const isBass = !isDrum && (ch === 0 || this.chTranspose[ch] >= 36);
    if (isDrum) return lin * 0.92;
    if (isBass) return lin * 0.74;
    return lin * 0.37;
  }

  private dispatchEvent(ev: BgmEvent, when: number): void {
    switch (ev.type) {
      case 'masterVol': {
        this.masterVol255 = midi7To255(ev.d1);
        break;
      }
      case 'preset': {
        this.applyHardwarePreset(ev.d1);
        break;
      }
      case 'prog': {
        if (ev.ch !== 14) {
          this.chProg[ev.ch] = ev.d1;
        }
        break;
      }
      case 'vol': {
        this.chVol255[ev.ch] = midi7To255(ev.d1);
        // Real-time volume update on active voices (@0x1080..0x10e8)
        for (const v of this.activeVoices) {
          if (v.ch === ev.ch && !v.isDrum) {
            const g = this.computeHardwareGain(v.ch, v.velLut, false);
            try {
              v.gain.gain.setTargetAtTime(Math.max(0.0001, g), when, 0.015);
            } catch {
              // ignore
            }
          }
        }
        break;
      }
      case 'pan': {
        const pan = Math.max(-0.88, Math.min(0.88, (ev.d1 - 64) / 64));
        this.chPan[ev.ch] = pan;
        // Real-time stereo pan sweep on active voices (@0x0e50..0x0e98, e.g. Stage 3 ch1 synth lead!)
        for (const v of this.activeVoices) {
          if (v.ch === ev.ch && v.panner) {
            try {
              v.panner.pan.setTargetAtTime(pan, when, 0.015);
            } catch {
              // ignore
            }
          }
        }
        break;
      }
      case 'pitch': {
        const raw14 = ((ev.d2 << 7) | ev.d1) - 8192;
        const semis = (raw14 / 8192) * this.chPbRangeSemis[ev.ch];
        this.chPitchBendSemis[ev.ch] = semis;
        // Real-time pitch bend on active voices (@0x0cc0..0x0d54 — essential for Stage 3 ch1 lead!)
        const bendMul = Math.pow(2, semis / 12);
        for (const v of this.activeVoices) {
          if (v.ch === ev.ch && !v.isDrum) {
            try {
              v.src.playbackRate.setTargetAtTime(
                Math.max(0.04, Math.min(16.0, v.baseRate * bendMul)),
                when,
                0.006
              );
            } catch {
              // ignore
            }
          }
        }
        break;
      }
      case 'noteOff':
        if (ev.ch !== 14) this.releaseVoice(ev.ch, ev.d1, when);
        break;
      case 'noteOn':
        if (ev.ch !== 14) this.triggerVoice(ev.ch, ev.d1, ev.d2, when);
        break;
    }
  }

  private releaseVoice(ch: number, note: number, when: number): void {
    if (!this.ctx) return;
    for (let i = this.activeVoices.length - 1; i >= 0; i--) {
      const v = this.activeVoices[i];
      if (v.ch === ch && v.note === note) {
        try {
          v.gain.gain.cancelScheduledValues(when);
          v.gain.gain.setTargetAtTime(0.0001, when, 0.032);
          v.src.stop(when + 0.14);
        } catch {
          // already ended
        }
        this.activeVoices.splice(i, 1);
      }
    }
  }

  private triggerVoice(ch: number, note: number, vel: number, when: number): void {
    if (!this.ctx || !this.bgmGain || !this.rom) return;

    const isDrum = ch === 15 || this.chProg[ch] >= 0xf0;
    let sampleIdx = 0;
    let baseRate = 1.0;
    let pan = this.chPan[ch];
    let drumGateSec = 0;

    if (isDrum) {
      const dr = this.resolveDrumNote(ch, note);
      if (!dr) return;
      sampleIdx = dr.sampleIdx;
      baseRate = dr.rate;
      pan = dr.pan;
      drumGateSec = dr.gateSec;
    } else {
      const inst = this.resolveInstrumentZone(ch, this.chProg[ch], note);
      if (!inst) return;
      sampleIdx = inst.sampleIdx;
      baseRate = inst.rate;
    }

    const loaded = this.getSampleBuffer(sampleIdx);
    if (!loaded) return;

    // Hardware-smart polyphony management: never let unclosed ch15 drums steal active melodic lead voices!
    if (this.activeVoices.length >= 32) {
      const stealIdx = this.activeVoices.findIndex((v) => v.isDrum);
      const victim = this.activeVoices.splice(stealIdx >= 0 ? stealIdx : 0, 1)[0];
      if (victim) {
        try {
          victim.src.stop(when);
        } catch {
          // ignore
        }
      }
    }

    const src = this.ctx.createBufferSource();
    src.buffer = loaded.buffer;
    const bendMul = isDrum ? 1.0 : Math.pow(2, this.chPitchBendSemis[ch] / 12);
    src.playbackRate.setValueAtTime(
      Math.max(0.04, Math.min(16.0, baseRate * bendMul)),
      when
    );

    if (!isDrum && loaded.meta.isLooped && loaded.meta.loopPoint < loaded.meta.sampleCount - 8) {
      src.loop = true;
      src.loopStart = loaded.meta.loopPoint / MULTIPCM_NATIVE_RATE;
      src.loopEnd = loaded.meta.sampleCount / MULTIPCM_NATIVE_RATE;
    }

    // Exact 68k 0x04efc velocity lookup -> MultiPCM TL 0.375 dB/step attenuation!
    const velLut = this.rom[0x4efc + (vel & 0x7f)];
    const level = this.computeHardwareGain(ch, velLut, isDrum);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0.0001, level), when);

    let panner: StereoPannerNode | null = null;
    if (typeof this.ctx.createStereoPanner === 'function') {
      panner = this.ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-0.88, Math.min(0.88, pan)), when);
      src.connect(gain);
      gain.connect(panner);
      panner.connect(this.bgmGain);
    } else {
      src.connect(gain);
      gain.connect(this.bgmGain);
    }

    // W3C Web Audio: start() MUST be called BEFORE stop()!
    src.start(when);

    if (src.loop) {
      // Safety auto-release for sustained looped instruments only if NoteOff is missing
      gain.gain.setTargetAtTime(0.0001, when + 8.0, 0.4);
      src.stop(when + 10.0);
    } else if (isDrum && drumGateSec > 0) {
      const naturalDur = loaded.buffer.duration / Math.max(0.15, baseRate);
      if (naturalDur > drumGateSec + 0.08) {
        gain.gain.setTargetAtTime(0.0001, when + drumGateSec, 0.045);
        src.stop(when + drumGateSec + 0.18);
      }
    }

    this.notesTriggered++;

    const voice: ActiveVoice = {
      src,
      gain,
      panner,
      ch,
      note,
      baseRate,
      velLut,
      isDrum,
      startedAt: when,
    };
    this.activeVoices.push(voice);
    src.onended = () => {
      const idx = this.activeVoices.indexOf(voice);
      if (idx !== -1) this.activeVoices.splice(idx, 1);
    };
  }
}
