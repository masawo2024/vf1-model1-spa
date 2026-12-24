import type { MultiPcmBankRaw } from './romLoader';

export interface MultiPcmSampleMeta {
  chipIndex: number;
  sampleIndex: number;
  startAddr: number;
  format: 0 | 1 | 2 | 3; // 0 = 8-bit signed linear, bit 1 = 12-bit packed
  is12Bit: boolean;
  loopPoint: number;
  sampleCount: number;
  isLooped: boolean;
  envHex: string;
}

export interface MultiPcmCatalog {
  byChip: MultiPcmSampleMeta[][];
  totalSamples: number;
}

/**
 * Parse Yamaha YMW-258-F (Sega MultiPCM) 12-byte big-endian sample headers
 * located at offset 0x0000..0x17FF (up to 512 entries per 4 MB ROM bank).
 */
export function parseMultiPcmCatalog(banks: MultiPcmBankRaw[]): MultiPcmCatalog {
  const byChip: MultiPcmSampleMeta[][] = [];
  let totalSamples = 0;

  for (const bank of banks) {
    const rom = bank.data;
    const list: MultiPcmSampleMeta[] = [];

    for (let idx = 0; idx < 512; idx++) {
      const off = idx * 12;
      if (off + 12 > rom.length) break;

      let allZero = true;
      let allFF = true;
      for (let k = 0; k < 12; k++) {
        const b = rom[off + k];
        if (b !== 0x00) allZero = false;
        if (b !== 0xff) allFF = false;
      }
      if (allZero || allFF) continue;

      const startRaw = (rom[off] << 16) | (rom[off + 1] << 8) | rom[off + 2];
      const format = ((startRaw >> 22) & 3) as 0 | 1 | 2 | 3;
      let startAddr = startRaw & 0x3fffff;
      const loopPoint = (rom[off + 3] << 8) | rom[off + 4];
      const endRaw = (rom[off + 5] << 8) | rom[off + 6];
      const sampleCount = endRaw !== 0 ? 0x10000 - endRaw : 0;

      // Authentic Sega Model 1 MultiPCM 1 MB upper-bank remapping (MAME model1.cpp):
      // 0x000000..0x0FFFFF = Bank 0 (fixed low 1 MB)
      // 0x100000..0x1FFFFF = Bank 1 (+0x000000), Bank 2 (+0x100000 -> 0x200000), Bank 3 (+0x200000 -> 0x300000)
      // Chip 0 (mpr-16122+123): Bank 2 starts at #128, Bank 3 starts at #190 (unlocks full 4 MB BGM instruments!)
      // Chip 1 (mpr-16124+125): Bank 2 starts at #111, Bank 3 starts at #175 (unlocks real VF1 Announcer & Fighter Voices!)
      if (startAddr >= 0x100000 && rom.length >= 0x400000) {
        if (bank.chipIndex === 0) {
          if (idx >= 190) startAddr += 0x200000;
          else if (idx >= 128) startAddr += 0x100000;
        } else if (bank.chipIndex === 1) {
          if (idx >= 175) startAddr += 0x200000;
          else if (idx >= 111) startAddr += 0x100000;
        }
      }

      // Audio waveforms begin after the header table (>= 0x1800)
      if (startAddr < 0x1800 || startAddr >= rom.length) continue;
      if (sampleCount < 16 || sampleCount > 65536) continue;

      const is12Bit = (format & 2) !== 0;
      const byteLen = is12Bit ? Math.ceil((sampleCount * 3) / 2) : sampleCount;
      if (startAddr + byteLen > rom.length) continue;

      let envHex = '';
      for (let k = 7; k < 12; k++) {
        envHex += rom[off + k].toString(16).padStart(2, '0');
      }

      list.push({
        chipIndex: bank.chipIndex,
        sampleIndex: idx,
        startAddr,
        format,
        is12Bit,
        loopPoint,
        sampleCount,
        // One-shot VF1 samples set loopPoint == sampleCount - 1 or sampleCount - 9
        isLooped: loopPoint < sampleCount - 16,
        envHex,
      });
    }

    byChip.push(list);
    totalSamples += list.length;
  }

  return { byChip, totalSamples };
}

/**
 * Decode a Yamaha YMW-258-F sample from ROM bytes into normalized Float32Array [-1, 1].
 */
export function decodeMultiPcmSample(
  rom: Uint8Array,
  meta: MultiPcmSampleMeta
): Float32Array {
  const out = new Float32Array(meta.sampleCount);
  const base = meta.startAddr;

  if (!meta.is12Bit) {
    // 8-bit signed linear PCM
    for (let i = 0; i < meta.sampleCount; i++) {
      const b = rom[base + i];
      const s = b >= 128 ? b - 256 : b;
      out[i] = s / 128.0;
    }
  } else {
    // 12-bit packed signed linear PCM (3 bytes = 2 samples, per MAME multipcm.cpp)
    for (let i = 0; i < meta.sampleCount; i++) {
      const pair = i >> 1;
      const addr = base + pair * 3;
      let val: number;
      if ((i & 1) === 0) {
        val = (rom[addr] << 4) | ((rom[addr + 1] >> 4) & 0x0f);
      } else {
        val = ((rom[addr + 1] & 0x0f) << 8) | rom[addr + 2];
      }
      if (val >= 2048) val -= 4096;
      out[i] = val / 2048.0;
    }
  }

  return out;
}

export type AudioEngineStatus = 'locked' | 'running';

/**
 * Lightweight Web Audio player for authentic MultiPCM ROM sample playback.
 * Handles browser autoplay policies cleanly: never constructs a dead suspended AudioContext
 * outside a user gesture, reliably unlocks on any pointer/touch/keyboard gesture, and tracks
 * live playback state for UI feedback.
 */
export class MultiPcmAudioEngine {
  private ctx: AudioContext | null = null;
  private activeSource: AudioBufferSourceNode | null = null;
  private gainNode: GainNode | null = null;
  private volume = 0.85;
  private bufferCache = new Map<string, AudioBuffer>();
  private statusListeners = new Set<(status: AudioEngineStatus) => void>();
  private voicesPlayed = 0;

  private notifyStatus(): void {
    const status: AudioEngineStatus = this.isRunning() ? 'running' : 'locked';
    for (const cb of this.statusListeners) {
      cb(status);
    }
  }

  public onStatusChange(cb: (status: AudioEngineStatus) => void): () => void {
    this.statusListeners.add(cb);
    cb(this.isRunning() ? 'running' : 'locked');
    return () => this.statusListeners.delete(cb);
  }

  public isRunning(): boolean {
    return this.ctx !== null && this.ctx.state === 'running';
  }

  public getState(): AudioContextState | 'uninitialized' {
    return this.ctx ? this.ctx.state : 'uninitialized';
  }

  public getVoicesPlayed(): number {
    return this.voicesPlayed;
  }

  public getContext(): AudioContext | null {
    return this.ctx;
  }

  public getVolume(): number {
    return this.volume;
  }

  private createContextIfNeeded(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = this.volume;
      this.gainNode.connect(this.ctx.destination);
      this.ctx.onstatechange = () => this.notifyStatus();
    }
    return this.ctx;
  }

  /**
   * Call inside ANY user gesture (pointerdown, click, touchstart, keydown).
   * Safe to call repeatedly until ctx.state === 'running'.
   */
  public unlock(): Promise<boolean> {
    try {
      const ctx = this.createContextIfNeeded();
      if (ctx.state === 'running') {
        this.notifyStatus();
        return Promise.resolve(true);
      }
      // Prime iOS/Safari/Chrome audio hardware with a 1-sample silent buffer inside the gesture
      try {
        const silent = ctx.createBuffer(1, 1, 22050);
        const s = ctx.createBufferSource();
        s.buffer = silent;
        s.connect(ctx.destination);
        s.start(0);
      } catch {
        // ignore
      }
      return ctx
        .resume()
        .then(() => {
          this.notifyStatus();
          return ctx.state === 'running';
        })
        .catch(() => {
          this.notifyStatus();
          return false;
        });
    } catch {
      return Promise.resolve(false);
    }
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public stop(): void {
    if (this.activeSource) {
      try {
        this.activeSource.stop();
        this.activeSource.disconnect();
      } catch {
        // already stopped
      }
      this.activeSource = null;
    }
  }

  public clearCache(): void {
    this.bufferCache.clear();
  }

  private getOrDecodeBuffer(
    ctx: AudioContext,
    rom: Uint8Array,
    meta: MultiPcmSampleMeta,
    sampleRate: number
  ): { buffer: AudioBuffer; pcm?: Float32Array } {
    const key = `${meta.chipIndex}:${meta.sampleIndex}:${sampleRate}`;
    const cached = this.bufferCache.get(key);
    if (cached) return { buffer: cached };

    const pcm = decodeMultiPcmSample(rom, meta);
    const buffer = ctx.createBuffer(1, pcm.length, sampleRate);
    buffer.getChannelData(0).set(pcm);
    this.bufferCache.set(key, buffer);
    return { buffer, pcm };
  }

  public playSample(
    rom: Uint8Array,
    meta: MultiPcmSampleMeta,
    sampleRate = 32000,
    loop = false,
    pitchSemitones = 0
  ): Float32Array {
    const pcm = decodeMultiPcmSample(rom, meta);
    const ctx = this.createContextIfNeeded();
    this.stop();

    const startNow = () => {
      const buffer = ctx.createBuffer(1, pcm.length, sampleRate);
      buffer.getChannelData(0).set(pcm);

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.value = Math.pow(2, pitchSemitones / 12);
      if (loop && meta.loopPoint < meta.sampleCount - 2) {
        src.loop = true;
        src.loopStart = meta.loopPoint / sampleRate;
        src.loopEnd = meta.sampleCount / sampleRate;
      }

      src.connect(this.gainNode!);
      src.start();
      this.voicesPlayed++;
      this.activeSource = src;
      src.onended = () => {
        if (this.activeSource === src) {
          this.activeSource = null;
        }
      };
    };

    if (ctx.state === 'running') {
      startNow();
    } else {
      void ctx.resume().then(() => {
        this.notifyStatus();
        if (ctx.state === 'running') startNow();
      });
    }

    return pcm;
  }

  /**
   * Play a cached, low-latency one-shot combat SFX without interrupting other voices.
   * Never creates a suspended AudioContext before a user gesture.
   */
  public triggerOneShot(
    rom: Uint8Array,
    meta: MultiPcmSampleMeta,
    sampleRate = 32000,
    gainScale = 1.0,
    pitchSemitones = 0
  ): boolean {
    if (!this.ctx || !this.gainNode) return false;
    const ctx = this.ctx;
    const gainNode = this.gainNode;

    const launch = () => {
      try {
        const { buffer } = this.getOrDecodeBuffer(ctx, rom, meta, sampleRate);
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        if (pitchSemitones !== 0) {
          src.playbackRate.value = Math.pow(2, pitchSemitones / 12);
        }
        if (gainScale !== 1.0) {
          const g = ctx.createGain();
          g.gain.value = gainScale;
          src.connect(g);
          g.connect(gainNode);
        } else {
          src.connect(gainNode);
        }
        src.start();
        this.voicesPlayed++;
      } catch {
        // ignore transient Web Audio errors
      }
    };

    if (ctx.state === 'running') {
      launch();
      return true;
    }

    // If suspended (e.g. tab regained focus), attempt resume and play immediately if it succeeds
    const t0 = performance.now();
    void ctx
      .resume()
      .then(() => {
        this.notifyStatus();
        if (ctx.state === 'running' && performance.now() - t0 < 180) {
          launch();
        }
      })
      .catch(() => {});
    return false;
  }
}
