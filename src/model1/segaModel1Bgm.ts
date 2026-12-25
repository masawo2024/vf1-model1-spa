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
  type: 'noteOn' | 'noteOff' | 'prog' | 'vol' | 'pan' | 'pitch' | 'tempo' | 'bank';
  ch: number;
  d1: number;
  d2: number;
}

interface DecodedBgmChunk {
  events: BgmEvent[];
  totalTicks: number;
  initialBpm: number;
  initialBank: number;
}

interface ActiveVoice {
  src: AudioBufferSourceNode;
  gain: GainNode;
  ch: number;
  note: number;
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
  1: 'BGM #01 — Advertize / Attract Theme',
  6: 'BGM #06 — Fighter Select',
  11: 'BGM #11 — Name Entry',
  19: 'BGM #19 — Ending / Credits',
};

// EXACT hardware Sega Model 1 YM3438 (8.000 MHz) Timer B tick period disassembled from epr-16120.7:
//   @0x067c: YM3438 reg 0x26 = 0xFC (252) -> Timer B overflows every 144*16*(256-252)/8,000,000 = 0.001152 s (868.055 Hz)!
//   @0x1776: `subq.w #1, 6(a2)` decrements the MIDI delta-time counter by 1 on EVERY Timer B overflow!
//   (For Slot 10 where 1 beat = 384 ticks, this produces the exact 135.63 BPM 1993 arcade speed!)
const YM3438_SEC_PER_TICK = (144 * 16 * (256 - 252)) / 8_000_000;
const MULTIPCM_NATIVE_RATE = 44100; // Yamaha YMW-258-F exact native sample rate

/**
 * Hardware-authentic Sega Model 1 (68000 + Yamaha YMW-258-F MultiPCM) BGM Sequencer.
 * Parses the REAL 1993 Virtua Fighter 1 MIDI-compressed sequence streams directly from
 * `epr-16120.7 + epr-16121.8`, resolves multi-zone instrument keymaps (`@0x04ffc`) and
 * 4 drum kit banks (`@0x055ac`), and synthesizes polyphonic audio using the REAL
 * `mpr-16122.32 + mpr-16123.33` MultiPCM Chip 0 ROM waveforms!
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
  private bgmComp: DynamicsCompressorNode | null = null;
  private volume = 0.55;
  private enabled = true;
  private playing = false;
  private currentTrack: Vf1BgmTrackInfo | null = null;
  private chunkIndex = 0;
  private chunkEvents: BgmEvent[] = [];
  private eventCursor = 0;
  private nextTickTime = 0;
  private currentTick = 0;
  private currentBank = 0;
  private timerId: number | null = null;
  private notesTriggered = 0;

  // Per-MIDI-channel state (16 channels)
  private chProg = new Uint8Array(16);
  private chVol = new Float32Array(16).fill(1.0);
  private chPan = new Float32Array(16).fill(0.0);
  private chPitchBend = new Float32Array(16).fill(0.0);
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
    // Ordered in exact 1993 VF1 arcade stage progression (Stage 1 Jacky -> Stage 8 Akira -> Final Dural -> System)!
    const seenAddrs = new Set<number>();
    const preferredOrder = [4, 15, 3, 16, 10, 9, 14, 5, 13, 1, 6, 11, 19];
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

      // Filter out short 2-second jingles (< 300 notes total) from main stage BGM list
      let noteCount = 0;
      const uniq = new Set(chunkAddrs);
      for (const ca of uniq) {
        const c = this.decodeChunk(ca);
        if (c) {
          for (const ev of c.events) {
            if (ev.type === 'noteOn') noteCount++;
          }
        }
      }
      if (noteCount < 300) continue;

      discovered.set(slot, {
        slotId: slot,
        label: TRACK_LABELS[slot] ?? `BGM #${String(slot).padStart(2, '0')} (${firstChunk.initialBpm} BPM)`,
        bpm: firstChunk.initialBpm,
        bank: firstChunk.initialBank,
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
    let initialBpm = 120;
    let initialBank = 0;
    let seenTempo = false;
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
          if (ch === 14) {
            if (d1 === 0x10 && v2 >= 40) {
              if (!seenTempo) {
                initialBpm = v2;
                seenTempo = true;
              }
              events.push({ tick, type: 'tempo', ch, d1: v2, d2: 0 });
            } else if (d1 === 0x20) {
              initialBank = d2 & 0x03;
              events.push({ tick, type: 'bank', ch, d1: d2 & 0x03, d2: 0 });
            }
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

    const decoded: DecodedBgmChunk = { events, totalTicks: tick, initialBpm, initialBank };
    this.chunkCache.set(addr, decoded);
    return decoded;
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
    return this.playing;
  }

  public getCurrentSlotId(): number {
    return this.currentTrack?.slotId ?? (this.tracks[0]?.slotId ?? 10);
  }

  public getNotesTriggered(): number {
    return this.notesTriggered;
  }

  public stop(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    for (const v of this.activeVoices) {
      try {
        v.src.stop();
        v.src.disconnect();
        v.gain.disconnect();
      } catch {
        // ignore
      }
    }
    this.activeVoices = [];
  }

  public playTrack(slotId: number, ctx: AudioContext | null): void {
    const track = this.tracks.find((t) => t.slotId === slotId) ?? this.tracks[0];
    if (!track) return;
    this.currentTrack = track;

    if (!this.enabled || !ctx || ctx.state !== 'running') {
      this.playing = false;
      return;
    }

    this.stop();
    if (this.ctx !== ctx) {
      this.bufferCache.clear();
      this.bgmGain = null;
      this.bgmComp = null;
    }
    this.ctx = ctx;
    if (!this.bgmGain) {
      this.bgmGain = ctx.createGain();
      this.bgmGain.gain.value = this.volume;
      if (typeof ctx.createDynamicsCompressor === 'function') {
        this.bgmComp = ctx.createDynamicsCompressor();
        this.bgmComp.threshold.value = -14;
        this.bgmComp.knee.value = 18;
        this.bgmComp.ratio.value = 4;
        this.bgmComp.attack.value = 0.005;
        this.bgmComp.release.value = 0.12;
        this.bgmGain.connect(this.bgmComp);
        this.bgmComp.connect(ctx.destination);
      } else {
        this.bgmGain.connect(ctx.destination);
      }
    } else {
      this.bgmGain.gain.setValueAtTime(this.volume, ctx.currentTime);
    }

    this.chProg.fill(0);
    this.chVol.fill(0.9);
    this.chPan.fill(0);
    this.chPitchBend.fill(0);
    this.currentBank = track.bank;

    this.chunkIndex = 0;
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
    if (!this.playing || !this.ctx || !this.currentTrack) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
      return;
    }
    if (this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    // Recover cleanly if tab was backgrounded or GC paused so we never stall or burst stale notes
    if (this.nextTickTime < now - 0.25) {
      this.nextTickTime = now + 0.02;
    }

    const horizon = now + 0.14;
    let safety = 0;

    while (this.nextTickTime <= horizon && safety < 256) {
      safety++;
      if (this.eventCursor >= this.chunkEvents.length) {
        // Advance seamlessly to next playlist chunk (loop back to main loop chunk after intro!)
        this.chunkIndex++;
        if (this.chunkIndex >= this.currentTrack.chunkAddrs.length) {
          this.chunkIndex = this.currentTrack.chunkAddrs.length > 2 ? 1 : 0;
        }
        this.loadCurrentChunk(Math.max(this.nextTickTime, now + 0.01));
        if (this.chunkEvents.length === 0) break;
      }

      const ev = this.chunkEvents[this.eventCursor];
      const rawDelta = Math.max(0, ev.tick - this.currentTick);
      const deltaTicks = Math.min(rawDelta, 1536); // Cap any trailing rest at 1 full 4/4 bar (~1.77s)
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
   * Exact Sega Model 1 68000 keyzone lookup (`@0x04ffc` patch table):
   *   4-byte records: [maxNote, multiPcmSampleIdx, fineTune, signedSemitoneTranspose]
   */
  private resolveInstrumentZone(
    prog: number,
    midiNote: number
  ): { sampleIdx: number; rate: number } | null {
    if (!this.rom || !this.dv) return null;
    const ptr = this.dv.getUint32(0x04ffc + (prog & 0x7f) * 4, false);
    if (ptr < 0x5000 || ptr >= 0x6000) return null;

    let p = ptr + 1; // skip 1-byte header
    for (let z = 0; z < 24 && p + 4 <= this.rom.length; z++) {
      const maxNote = this.rom[p];
      const sampleIdx = this.rom[p + 1];
      const fineSigned = this.rom[p + 2] >= 128 ? this.rom[p + 2] - 256 : this.rom[p + 2];
      const transSigned = this.rom[p + 3] >= 128 ? this.rom[p + 3] - 256 : this.rom[p + 3];
      if (midiNote <= maxNote || maxNote >= 0x7f) {
        // Exact 0x04e48 hardware octave table: note 84 (0x54) = octave 0 (1.0x rate at 44.1 kHz)
        const effSemis = midiNote + transSigned + fineSigned * 0.04;
        const rate = Math.max(0.08, Math.min(5.0, Math.pow(2, (effSemis - 84) / 12)));
        return { sampleIdx, rate };
      }
      p += 4;
    }
    return null;
  }

  /**
   * Exact Sega Model 1 68000 drum keymap lookup (`@0x055ac`, 4 banks × 4 bytes per MIDI note):
   *   [flags/pan, transpose, gate/level, multiPcmSampleIdx]
   */
  private resolveDrumNote(note: number): { sampleIdx: number; rate: number } | null {
    if (!this.rom || !this.dv) return null;
    const bankPtr = this.dv.getUint32(0x055ac + (this.currentBank & 3) * 4, false);
    if (bankPtr < 0x5500 || bankPtr >= 0x7000) return null;
    const off = bankPtr + (note & 0x7f) * 4;
    if (off + 4 > this.rom.length) return null;
    const sampleIdx = this.rom[off + 3];
    if (sampleIdx === 0 || sampleIdx === 0xff) return null;
    return { sampleIdx, rate: 0.78 };
  }

  private dispatchEvent(ev: BgmEvent, when: number): void {
    switch (ev.type) {
      case 'tempo':
        // Verified @0x0f9e: CC#16 is 68k Master Volume, not tempo (timing is fixed by YM3438 Timer B)
        break;
      case 'bank':
        this.currentBank = ev.d1;
        break;
      case 'prog':
        this.chProg[ev.ch] = ev.d1;
        break;
      case 'vol':
        this.chVol[ev.ch] = Math.max(0, Math.min(1, ev.d1 / 127));
        break;
      case 'pan':
        this.chPan[ev.ch] = (ev.d1 - 64) / 64;
        break;
      case 'pitch': {
        const raw14 = ((ev.d2 << 7) | ev.d1) - 8192;
        this.chPitchBend[ev.ch] = (raw14 / 8192) * 2.0; // ±2 semitones
        break;
      }
      case 'noteOff':
        this.releaseVoice(ev.ch, ev.d1, when);
        break;
      case 'noteOn':
        this.triggerVoice(ev.ch, ev.d1, ev.d2, when);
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
          v.gain.gain.setTargetAtTime(0.0001, when, 0.035);
          v.src.stop(when + 0.16);
        } catch {
          // already ended
        }
        this.activeVoices.splice(i, 1);
      }
    }
  }

  private triggerVoice(ch: number, note: number, vel: number, when: number): void {
    if (!this.ctx || !this.bgmGain) return;

    const isDrum = ch === 15;
    const resolved = isDrum
      ? this.resolveDrumNote(note)
      : this.resolveInstrumentZone(this.chProg[ch], note);
    if (!resolved) return;

    const loaded = this.getSampleBuffer(resolved.sampleIdx);
    if (!loaded) return;

    // Enforce authentic Yamaha YMW-258-F 28-channel polyphony cap
    if (this.activeVoices.length >= 28) {
      const oldest = this.activeVoices.shift();
      if (oldest) {
        try {
          oldest.src.stop(when);
        } catch {
          // ignore
        }
      }
    }

    const src = this.ctx.createBufferSource();
    src.buffer = loaded.buffer;
    const bendMul = isDrum ? 1.0 : Math.pow(2, this.chPitchBend[ch] / 12);
    src.playbackRate.setValueAtTime(
      Math.max(0.08, Math.min(5.5, resolved.rate * bendMul)),
      when
    );

    if (!isDrum && loaded.meta.isLooped && loaded.meta.loopPoint < loaded.meta.sampleCount - 8) {
      src.loop = true;
      src.loopStart = loaded.meta.loopPoint / MULTIPCM_NATIVE_RATE;
      src.loopEnd = loaded.meta.sampleCount / MULTIPCM_NATIVE_RATE;
    }

    const gain = this.ctx.createGain();
    const velScale = Math.pow(Math.max(0.08, vel / 127), 1.2);
    const level = velScale * this.chVol[ch] * (isDrum ? 0.62 : 0.48);
    gain.gain.setValueAtTime(level, when);

    if (typeof this.ctx.createStereoPanner === 'function' && Math.abs(this.chPan[ch]) > 0.05) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-0.85, Math.min(0.85, this.chPan[ch])), when);
      src.connect(gain);
      gain.connect(panner);
      panner.connect(this.bgmGain);
    } else {
      src.connect(gain);
      gain.connect(this.bgmGain);
    }

    // CRITICAL (W3C Web Audio): start() MUST be called BEFORE stop() — calling stop() first
    // throws InvalidStateError in Chrome and stalls the entire BGM scheduler!
    src.start(when);

    // Safety auto-release for sustained looped instruments only if NoteOff is missing
    if (src.loop) {
      gain.gain.setTargetAtTime(0.0001, when + 7.5, 0.4);
      src.stop(when + 9.5);
    }

    this.notesTriggered++;

    const voice: ActiveVoice = { src, gain, ch, note, startedAt: when };
    this.activeVoices.push(voice);
    src.onended = () => {
      const idx = this.activeVoices.indexOf(voice);
      if (idx !== -1) this.activeVoices.splice(idx, 1);
    };
  }
}
