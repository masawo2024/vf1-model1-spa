import * as THREE from 'three';
import type { Model1RomSet } from './romLoader';

export const VF1_MOTION_CHANNELS = 43;
const ANGLE_TO_RAD = (Math.PI * 2) / 65536;

export interface DecodedRomMotion {
  bank: 1 | 2;
  id: number;
  /** Number of native 30 Hz AM2 animation frames */
  frameCount: number;
  /**
   * Dense decoded channel values stored as [channel * frameCount + frame]:
   * - ch 0..2: Root translation (X, Y, Z) in meters
   * - ch 3..42: Joint angles in radians (decoded from signed 16-bit 65536 = 2*PI)
   */
  channels: Float32Array;
  rootYMin: number;
  rootYMax: number;
  rootZDelta: number;
}

export interface RomMotionCatalog {
  bank1: Map<number, DecodedRomMotion>;
  bank2: Map<number, DecodedRomMotion>;
  totalDecoded: number;
  decodeTimeMs: number;
}

function popcount32(x: number): number {
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
}

function bitmaskInfo(data: Uint8Array, pos: number, byteLen: number): { pop: number; maxBit: number } {
  let pop = 0;
  let maxBit = -1;
  for (let b = 0; b < byteLen; b++) {
    const v = data[pos + b];
    if (v !== 0) {
      pop += popcount32(v);
      const top = 31 - Math.clz32(v);
      maxBit = b * 8 + top;
    }
  }
  return { pop, maxBit };
}

function isBitSet(data: Uint8Array, pos: number, bitIdx: number): boolean {
  const b = data[pos + (bitIdx >> 3)];
  return ((b >> (bitIdx & 7)) & 1) !== 0;
}

/**
 * Decode a single Sega AM2 43-channel sparse-bitmask skeletal motion record
 * from either mpr-16088+89 (Bank 1, float32 root XYZ) or epr-16082+83 (Bank 2, int16/5000 root XYZ).
 */
function decodeSingleMotion(
  bank: 1 | 2,
  id: number,
  buf: Uint8Array,
  startOff: number,
  endOff: number
): DecodedRomMotion | null {
  const byteLen = endOff - startOff;
  if (byteLen < VF1_MOTION_CHANNELS) return null;

  const ch012Bytes = bank === 1 ? 4 : 2;
  let maxC = 0;
  let nGt1 = 0;
  let nzPos = 0;
  let nzRot = 0;
  let sumPos = 0;
  let sumRot = 0;

  for (let ch = 0; ch < VF1_MOTION_CHANNELS; ch++) {
    const c = buf[startOff + ch];
    if (c > maxC) maxC = c;
    if (c > 1) nGt1++;
    if (ch < 3) {
      if (c === 0) nzPos++;
      else sumPos += c;
    } else {
      if (c === 0) nzRot++;
      else sumRot += c;
    }
  }
  if (maxC === 0 && nzPos + nzRot === VF1_MOTION_CHANNELS) return null;

  // Solve exact native frame count T (matching both total byte length and every bitmask popcount!)
  let T = -1;
  let maskBytes = 0;
  const maxCand = Math.min(255, Math.max(maxC + 1, 200));
  for (let cand = Math.max(1, maxC); cand <= maxCand; cand++) {
    const mb = (cand + 7) >> 3;
    const expected =
      VF1_MOTION_CHANNELS +
      nGt1 * mb +
      (sumPos + nzPos * cand) * ch012Bytes +
      (sumRot + nzRot * cand) * 2;
    if (expected === byteLen || expected + 1 === byteLen) {
      let ok = true;
      let mpos = startOff + VF1_MOTION_CHANNELS;
      for (let ch = 0; ch < VF1_MOTION_CHANNELS; ch++) {
        const c = buf[startOff + ch];
        if (c > 1) {
          const info = bitmaskInfo(buf, mpos, mb);
          if (info.pop !== c || info.maxBit >= cand) {
            ok = false;
            break;
          }
          mpos += mb;
        }
      }
      if (ok) {
        T = cand;
        maskBytes = mb;
        break;
      }
    }
  }

  if (T <= 0) return null;

  // Record bitmask start offsets for sparse channels
  const maskOffs = new Int32Array(VF1_MOTION_CHANNELS).fill(-1);
  let pos = startOff + VF1_MOTION_CHANNELS;
  for (let ch = 0; ch < VF1_MOTION_CHANNELS; ch++) {
    if (buf[startOff + ch] > 1) {
      maskOffs[ch] = pos;
      pos += maskBytes;
    }
  }

  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const channels = new Float32Array(VF1_MOTION_CHANNELS * T);
  const rawKeys = new Float32Array(T);
  const keyFrames = new Int32Array(T);

  for (let ch = 0; ch < VF1_MOTION_CHANNELS; ch++) {
    const c = buf[startOff + ch];
    const isFloat = ch < 3 && bank === 1;
    const isFixedPos = ch < 3 && bank === 2;
    const step = isFloat ? 4 : 2;
    const dstBase = ch * T;

    const readVal = (offset: number): number => {
      if (isFloat) return dv.getFloat32(offset, true);
      const s16 = dv.getInt16(offset, true);
      if (isFixedPos) return s16 / 5000.0;
      return s16;
    };

    if (c === 0) {
      // Dense: all T frames stored consecutively
      for (let f = 0; f < T; f++) {
        const v = readVal(pos + f * step);
        channels[dstBase + f] = ch >= 3 ? v * ANGLE_TO_RAD : v;
      }
      pos += T * step;
    } else if (c === 1) {
      // Constant across all T frames
      const v0 = readVal(pos);
      const outV = ch >= 3 ? v0 * ANGLE_TO_RAD : v0;
      for (let f = 0; f < T; f++) {
        channels[dstBase + f] = outV;
      }
      pos += step;
    } else {
      // Sparse keyframes indexed by bitmask, linearly interpolated (shortest-arc for angles)
      const mOff = maskOffs[ch];
      let ki = 0;
      for (let f = 0; f < T; f++) {
        if (isBitSet(buf, mOff, f)) {
          keyFrames[ki] = f;
          rawKeys[ki] = readVal(pos + ki * step);
          ki++;
        }
      }
      pos += c * step;

      if (ki === 0) continue;
      // Fill before first keyframe
      const firstVal = rawKeys[0];
      for (let f = 0; f <= keyFrames[0]; f++) {
        channels[dstBase + f] = ch >= 3 ? firstVal * ANGLE_TO_RAD : firstVal;
      }
      // Interpolate between keyframes
      for (let k = 0; k < ki - 1; k++) {
        const f0 = keyFrames[k];
        const f1 = keyFrames[k + 1];
        const v0 = rawKeys[k];
        const v1 = rawKeys[k + 1];
        let dvRaw = v1 - v0;
        if (ch >= 3) {
          if (dvRaw > 32768) dvRaw -= 65536;
          else if (dvRaw < -32768) dvRaw += 65536;
        }
        const span = f1 - f0;
        for (let f = f0; f <= f1; f++) {
          const v = v0 + dvRaw * ((f - f0) / span);
          channels[dstBase + f] = ch >= 3 ? v * ANGLE_TO_RAD : v;
        }
      }
      // Fill after last keyframe
      const lastVal = rawKeys[ki - 1];
      for (let f = keyFrames[ki - 1]; f < T; f++) {
        channels[dstBase + f] = ch >= 3 ? lastVal * ANGLE_TO_RAD : lastVal;
      }
    }
  }

  let rootYMin = Infinity;
  let rootYMax = -Infinity;
  for (let f = 0; f < T; f++) {
    const y = channels[T + f];
    if (y < rootYMin) rootYMin = y;
    if (y > rootYMax) rootYMax = y;
  }
  const rootZDelta = channels[2 * T + (T - 1)] - channels[2 * T];

  return {
    bank,
    id,
    frameCount: T,
    channels,
    rootYMin,
    rootYMax,
    rootZDelta,
  };
}

function decodeMotionBank(
  bank: 1 | 2,
  buf: Uint8Array | null,
  v60Base: number
): Map<number, DecodedRomMotion> {
  const result = new Map<number, DecodedRomMotion>();
  if (!buf || buf.byteLength < 64) return result;

  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const firstPtr = dv.getUint32(0, true);
  if (firstPtr <= v60Base || firstPtr >= v60Base + buf.byteLength) return result;

  const count = (firstPtr - v60Base) >>> 2;
  const ptrs = new Uint32Array(count);
  const uniqSet = new Set<number>();
  for (let i = 0; i < count; i++) {
    const p = dv.getUint32(i * 4, true);
    ptrs[i] = p;
    if (p >= v60Base && p < v60Base + buf.byteLength) {
      uniqSet.add(p);
    }
  }

  const sortedUniq = Array.from(uniqSet).sort((a, b) => a - b);
  const nextPtrMap = new Map<number, number>();
  for (let i = 0; i < sortedUniq.length - 1; i++) {
    nextPtrMap.set(sortedUniq[i], sortedUniq[i + 1]);
  }

  for (let id = 0; id < count; id++) {
    const p = ptrs[id];
    const nxt = nextPtrMap.get(p);
    if (nxt === undefined || nxt <= p) continue;
    const decoded = decodeSingleMotion(bank, id, buf, p - v60Base, nxt - v60Base);
    if (decoded) {
      result.set(id, decoded);
    }
  }

  return result;
}

/**
 * Decode all 860+ authentic Sega AM2 Virtua Fighter 1 skeletal animations directly from ROM,
 * including the 30 Bank 2 entries whose V60 pointers alias clips in Bank 1 (0x100000..0x1fffff)!
 */
export function decodeAllRomMotions(romSet: Model1RomSet): RomMotionCatalog {
  const t0 = performance.now();
  const bank1 = decodeMotionBank(1, romSet.motionBank1, 0x100000);
  const bank2 = decodeMotionBank(2, romSet.motionBank2, 0x200000);

  // Resolve cross-bank V60 pointers in Bank 2 that point into Bank 1 (e.g. B2#199 Jacky P-P-<-P -> Bank1#56 @ 0x10fb3c)
  const b1Buf = romSet.motionBank1;
  const b2Buf = romSet.motionBank2;
  if (b1Buf && b2Buf && b1Buf.byteLength >= 64 && b2Buf.byteLength >= 64) {
    const dv1 = new DataView(b1Buf.buffer, b1Buf.byteOffset, b1Buf.byteLength);
    const dv2 = new DataView(b2Buf.buffer, b2Buf.byteOffset, b2Buf.byteLength);
    const b1First = dv1.getUint32(0, true);
    const b2First = dv2.getUint32(0, true);
    if (b1First > 0x100000 && b1First < 0x100000 + b1Buf.byteLength && b2First > 0x200000 && b2First < 0x200000 + b2Buf.byteLength) {
      const b1Count = (b1First - 0x100000) >>> 2;
      const b2Count = (b2First - 0x200000) >>> 2;
      const b1PtrToClip = new Map<number, DecodedRomMotion>();
      for (let i = 0; i < b1Count; i++) {
        const clip = bank1.get(i);
        if (clip) b1PtrToClip.set(dv1.getUint32(i * 4, true), clip);
      }
      for (let id = 0; id < b2Count; id++) {
        if (bank2.has(id)) continue;
        const p = dv2.getUint32(id * 4, true);
        if (p >= 0x100000 && p < 0x200000) {
          const target = b1PtrToClip.get(p);
          if (target) {
            bank2.set(id, {
              ...target,
              bank: 2,
              id,
            });
          }
        }
      }
    }
  }

  return {
    bank1,
    bank2,
    totalDecoded: bank1.size + bank2.size,
    decodeTimeMs: performance.now() - t0,
  };
}

// Scratch objects for zero-allocation SO(3) Quaternion SLERP (prevents Euler gimbal-flip artifacts!)
const _e0 = new THREE.Euler();
const _e1 = new THREE.Euler();
const _q0 = new THREE.Quaternion();
const _q1 = new THREE.Quaternion();

function slerpTriplet(
  chData: Float32Array,
  T: number,
  c0: number,
  f0: number,
  f1: number,
  alpha: number,
  mode: 'YXZ' | 'XZY' | 'XYZ',
  out43: Float32Array
): void {
  const a0 = chData[c0 * T + f0];
  const b0 = chData[(c0 + 1) * T + f0];
  const d0 = chData[(c0 + 2) * T + f0];
  if (alpha <= 0.0001 || f0 === f1) {
    out43[c0] = a0;
    out43[c0 + 1] = b0;
    out43[c0 + 2] = d0;
    return;
  }
  const a1 = chData[c0 * T + f1];
  const b1 = chData[(c0 + 1) * T + f1];
  const d1 = chData[(c0 + 2) * T + f1];

  if (mode === 'YXZ') {
    _e0.set(a0, b0, d0, 'YXZ');
    _e1.set(a1, b1, d1, 'YXZ');
    _q0.setFromEuler(_e0);
    _q1.setFromEuler(_e1);
    _q0.slerp(_q1, alpha);
    _e0.setFromQuaternion(_q0, 'YXZ');
    out43[c0] = _e0.x;
    out43[c0 + 1] = _e0.y;
    out43[c0 + 2] = _e0.z;
  } else if (mode === 'XZY') {
    _e0.set(a0, b0, -d0, 'XZY');
    _e1.set(a1, b1, -d1, 'XZY');
    _q0.setFromEuler(_e0);
    _q1.setFromEuler(_e1);
    _q0.slerp(_q1, alpha);
    _e0.setFromQuaternion(_q0, 'XZY');
    out43[c0] = _e0.x;
    out43[c0 + 1] = _e0.y;
    out43[c0 + 2] = -_e0.z;
  } else {
    // Ankle 'XYZ': Rx(c0) · Ry(-c2) · Rz(c1)
    _e0.set(a0, -d0, b0, 'XYZ');
    _e1.set(a1, -d1, b1, 'XYZ');
    _q0.setFromEuler(_e0);
    _q1.setFromEuler(_e1);
    _q0.slerp(_q1, alpha);
    _e0.setFromQuaternion(_q0, 'XYZ');
    out43[c0] = _e0.x;
    out43[c0 + 1] = _e0.z;
    out43[c0 + 2] = -_e0.y;
  }
}

function lerpAngle(v0: number, v1: number, alpha: number): number {
  let diff = v1 - v0;
  if (diff > Math.PI) diff -= Math.PI * 2;
  else if (diff < -Math.PI) diff += Math.PI * 2;
  return v0 + diff * alpha;
}

/**
 * Sample all 43 channels at an arbitrary floating-point frame index [0 .. frameCount-1]
 * using true SO(3) Quaternion SLERP for all 12 3-DOF joints (eliminating gimbal-lock flips
 * such as Crouching Kick B1 #7 Pelvis -90° ↔ +90°!) and shortest-arc lerp for hinges.
 */
export function sampleRomMotionFrame(
  motion: DecodedRomMotion,
  frameFloat: number,
  loop: boolean,
  out43: Float32Array
): void {
  const T = motion.frameCount;
  const chData = motion.channels;
  if (T <= 1) {
    for (let ch = 0; ch < VF1_MOTION_CHANNELS; ch++) {
      out43[ch] = chData[ch * T];
    }
    return;
  }

  let f = frameFloat;
  if (loop) {
    f = ((f % T) + T) % T;
  } else {
    f = Math.max(0, Math.min(T - 1.0001, f));
  }

  const f0 = Math.floor(f);
  const f1 = loop ? (f0 + 1) % T : Math.min(T - 1, f0 + 1);
  const alpha = f - f0;

  // Root translation (ch 0..2)
  for (let ch = 0; ch < 3; ch++) {
    const base = ch * T;
    out43[ch] = chData[base + f0] + (chData[base + f1] - chData[base + f0]) * alpha;
  }

  // 12 3-DOF joints via true SO(3) Quaternion SLERP
  // PROVED FROM ROM:
  //   ArmA (ch12..18) = Right Arm, ArmB (ch19..25) = Left Arm
  //   LegA (ch29..35) = Right Leg, LegB (ch36..42) = Left Leg
  //   Ankles (ch33..35, ch40..42) = Absolute motionRoot-space 'XZY' orientations!
  slerpTriplet(chData, T, 3, f0, f1, alpha, 'YXZ', out43);  // rootPose
  slerpTriplet(chData, T, 6, f0, f1, alpha, 'XZY', out43);  // torso
  slerpTriplet(chData, T, 9, f0, f1, alpha, 'XZY', out43);  // head
  slerpTriplet(chData, T, 12, f0, f1, alpha, 'XZY', out43); // shoulderR (ArmA)
  out43[15] = lerpAngle(chData[15 * T + f0], chData[15 * T + f1], alpha); // elbowR
  slerpTriplet(chData, T, 16, f0, f1, alpha, 'XZY', out43); // wristR
  slerpTriplet(chData, T, 19, f0, f1, alpha, 'XZY', out43); // shoulderL (ArmB)
  out43[22] = lerpAngle(chData[22 * T + f0], chData[22 * T + f1], alpha); // elbowL
  slerpTriplet(chData, T, 23, f0, f1, alpha, 'XZY', out43); // wristL
  slerpTriplet(chData, T, 26, f0, f1, alpha, 'XZY', out43); // pelvis (prevents B1 #7 flip!)
  slerpTriplet(chData, T, 29, f0, f1, alpha, 'XZY', out43); // hipR (LegA)
  out43[32] = lerpAngle(chData[32 * T + f0], chData[32 * T + f1], alpha); // kneeR
  slerpTriplet(chData, T, 33, f0, f1, alpha, 'XZY', out43); // ankleR (motionRoot-space XZY!)
  slerpTriplet(chData, T, 36, f0, f1, alpha, 'XZY', out43); // hipL (LegB)
  out43[39] = lerpAngle(chData[39 * T + f0], chData[39 * T + f1], alpha); // kneeL
  slerpTriplet(chData, T, 40, f0, f1, alpha, 'XZY', out43); // ankleL (motionRoot-space XZY!)
}

/**
 * Verified catalog of authentic Bank 1 (mpr-16088+89) AM2 VF1 motion IDs!
 */
export const VF1_BANK1_MOTIONS = {
  idle: 18,         // 30f Authentic VF1 martial arts breathing stance
  walkFwd: 30,      // 16f Stepping forward walk cycle
  walkBack: 32,     // 16f Stepping backward walk cycle
  dashFwd: 129,     // 20f Authentic V60 k=78 upright forward dash (rZ +0.86m)
  backstep: 130,    // 20f Authentic V60 k=111 upright backstep (rZ -0.89m, NOT backflip B1#34!)
  crouch: 19,       // 30f Deep crouching stance
  guardHigh: 21,    // 5f  Authentic Standing High Guard (upright arms crossed)
  guardLow: 24,     // 5f  Authentic Crouching Low Guard
  jump: 11,         // 40f Iconic 2.11m VF1 high jump arc
  p1: 0,            // 12f Fast Standing Jab (P)
  p2: 59,           // 15f Combo Straight Cross (P-P)
  p3: 22,           // 16f Palm Strike Finisher (P-P-P)
  fp: 2,            // 16f Stepping Mid Elbow / Punch (Forward+P)
  cp: 6,            // 14f Crouching Low Punch (Down+P)
  k: 1,             // 25f Iconic VF1 High Side Kick (K)
  pk: 3,            // 25f Combo Snap Kick (P-K)
  fk: 8,            // 33f Launching Mid Rising Strike (Forward+K)
  ppk: 5,           // 25f Spinning Roundhouse Finisher (P-P-K)
  ck: 7,            // 25f Crouching Low Sweep (Down+K)
  jp: 123,          // 40f Aerial Jump Punch (V60 0xB0[R17] vid=124)
  jk: 12,           // 35f Aerial Flying Jump Kick (V60 0x98[R17] vid=13)
  throwAtk: 36,     // 40f Shoulder Throw Execution (P+G)
  hitHigh: 54,      // 15f High/Mid Hitstun Stagger
  hitLow: 56,       // 20f Low Gut Hitstun
  juggle: 26,       // 30f Air Launch / Knockdown Back Tumble
  knockdown: 117,   // 30f Lying Down on Ring Deck
  getup: 27,        // 30f Get-Up from Ground
  ringout: 72,      // 25f Authentic VF1 Ring-Out Edge Tumble!
  ko: 117,          // 30f KO Defeated Pose
  victory: 106,     // 90f Authentic Upright VF1 Victory Pose!
} as const;

export const CURATED_ROM_MOTIONS: Array<{ bank: 1 | 2; id: number; label: string }> = [
  { bank: 1, id: 18, label: 'B1 #18 — Idle Fighting Stance (30f)' },
  { bank: 1, id: 0, label: 'B1 #0 — Standing Jab P (12f)' },
  { bank: 1, id: 1, label: 'B1 #1 — High Side Kick K (25f)' },
  { bank: 1, id: 2, label: 'B1 #2 — Forward Stepping Punch (16f)' },
  { bank: 1, id: 3, label: 'B1 #3 — Forward Stepping Kick (25f)' },
  { bank: 1, id: 5, label: 'B1 #5 — Spinning / Back Kick (25f)' },
  { bank: 1, id: 6, label: 'B1 #6 — Crouching Low Punch (14f)' },
  { bank: 1, id: 7, label: 'B1 #7 — Crouching Low Sweep (25f)' },
  { bank: 1, id: 8, label: 'B1 #8 — Heavy Rising Strike (33f)' },
  { bank: 1, id: 10, label: 'B1 #10 — Forward Dash (25f)' },
  { bank: 1, id: 11, label: 'B1 #11 — VF1 High Jump 2.11m (40f)' },
  { bank: 1, id: 19, label: 'B1 #19 — Crouching Stance (30f)' },
  { bank: 1, id: 26, label: 'B1 #26 — Knockdown Launch Back (30f)' },
  { bank: 1, id: 27, label: 'B1 #27 — Knockdown Get-Up (30f)' },
  { bank: 1, id: 30, label: 'B1 #30 — Walk Forward (16f)' },
  { bank: 1, id: 32, label: 'B1 #32 — Walk Backward (16f)' },
  { bank: 1, id: 36, label: 'B1 #36 — Shoulder Throw (40f)' },
  { bank: 1, id: 21, label: 'B1 #21 — Standing High Guard (5f)' },
  { bank: 1, id: 72, label: 'B1 #72 — Ring-Out Fall Tumble (25f)' },
  { bank: 1, id: 106, label: 'B1 #106 — Upright Victory Pose (90f)' },
  { bank: 1, id: 179, label: 'B1 #179 — Victory Martial Arts Kata (90f)' },
];
