import type { PoseInputState } from './combatPose';
import type { CombatSfxEvent } from './combatEngine';

export interface AttractActorPose extends PoseInputState {
  fighterId: string;
  x: number;
  y: number;
  z: number;
  facingYaw: number;
  hatKnockedOff?: boolean;
  hatKnockImpulse?: [number, number, number] | null;
}

export interface AttractCutSpec {
  id: string;
  /** Exact V60 ROM 30Hz frame range (epr-16080.4+81.5 @ 0xFD22D7 / 0xFD234E) */
  start30: number;
  end30: number;
  /** Actor 0 (Left, FD22D7) & Actor 1 (Right, FD234E) exact V60 fid -> fighterId */
  p1Id: string;
  p2Id: string;
  /** Exact FD234E+0x11 stage byte (0x00 -> FD1711[0] = Stage 0 Jacky Stadium) */
  stageRingId: string;
  /** Exact FD22D7+3/+7 (X, Z) and FD234E+3/+7 (X, Z) */
  p1Start: [number, number];
  p2Start: [number, number];
  p1Name: string;
  p2Name: string;
}

export interface V60ChoreoEvent {
  /** Exact 30Hz frame index (epr-16080.4+81.5 @ 0xFD23CC..0xFD244F, 6-byte records!) */
  frame30: number;
  /** 0 = Actor 0 Left (0xFD22D7 -> 50130C), 1 = Actor 1 Right (0xFD234E -> 50130C+0x1800) */
  actor: 0 | 1;
  /** Exact V60 1-based motion VID (1..241 = Bank1 #(vid-1), 242+ = Bank2 #(vid-242)) */
  vid: number;
  bank: 1 | 2;
  id: number;
  /** Exact upper 16-bit action flags (0x000F = synchronized paired throw!) */
  flags: number;
}

export interface V60OpeningCamKeyframe {
  /** Exact 30Hz trigger frame (0xFD12C3..0xFD15CA, 25 entries x 31 bytes) */
  frame30: number;
  /** Exact V60 camera mode: 0 = static hold, 1 = linear pos+look lerp, 2 = constant-radius orbital arc */
  mode: 0 | 1 | 2;
  /** Exact Model 1 viewport focal scale written to 5020F0+4/+8 (normal combat @0xFF102B = 149.625) */
  focalScale: number;
  pos: [number, number, number];
  look: [number, number, number];
}

/** Model 1 default combat viewport focal scale (0xFF102B: 0x4315A000 = 149.625 -> 42.0° vertical FOV). */
const MODEL1_BASE_FOCAL_SCALE = 149.625;
const MODEL1_BASE_TAN_HALF_FOV = Math.tan((42 * Math.PI) / 360);

/** Convert exact V60 5020F0+4 focal scale into Three.js vertical PerspectiveCamera FOV (degrees). */
export function v60FocalToFovDeg(focalScale: number): number {
  const safe = Math.max(40, focalScale);
  const halfRad = Math.atan((MODEL1_BASE_FOCAL_SCALE / safe) * MODEL1_BASE_TAN_HALF_FOV);
  return Math.max(10, Math.min(75, (halfRad * 360) / Math.PI));
}

/**
 * Exact 8 tile-clear / subtitle sync frames (30Hz) from epr-16080.4+81.5 @ 0xFD2450..0xFD245F.
 */
export const V60_OPENING_CAM_CUES_30 = [100, 193, 281, 359, 439, 528, 590, 681] as const;

/**
 * Exact 25-entry V60 Opening Demo 3D Camera Keyframe Table (epr-16080.4+81.5 @ 0xFD12C3..0xFD15CA,
 * consumed by 0xFF27A4..0xFF2C64). Every coordinate, mode, frame, and focal scale is verbatim ROM data.
 */
export const V60_OPENING_CAMERA_KEYS: readonly V60OpeningCamKeyframe[] = [
  { frame30: 0,   mode: 1, focalScale: 232, pos: [  2.00, 1.00,  9.00], look: [ 0.00, 1.00, 0.00] },
  { frame30: 1,   mode: 1, focalScale: 232, pos: [  2.00, 1.00,  9.00], look: [ 0.00, 1.00, 0.00] },
  { frame30: 90,  mode: 0, focalScale: 232, pos: [ -2.00, 1.00,  9.00], look: [ 0.00, 1.00, 0.00] },
  { frame30: 91,  mode: 0, focalScale: 232, pos: [ -1.61, 0.54,  4.05], look: [-0.30, 0.65, 1.10] },
  { frame30: 103, mode: 2, focalScale: 170, pos: [ -8.10, 0.24,  1.84], look: [ 0.15, 0.65, 1.10] },
  { frame30: 194, mode: 0, focalScale: 150, pos: [ -3.00, 0.24,  5.10], look: [ 0.15, 0.65, 1.10] },
  { frame30: 195, mode: 1, focalScale: 400, pos: [ -5.00, 0.30, 10.00], look: [ 0.00, 0.50, 0.00] },
  { frame30: 223, mode: 0, focalScale: 400, pos: [ -5.00, 0.30, 10.00], look: [ 3.00, 0.50, 0.00] },
  { frame30: 224, mode: 1, focalScale: 150, pos: [  3.10, 0.50,  5.40], look: [ 1.95, 0.80, 0.00] },
  { frame30: 270, mode: 0, focalScale: 150, pos: [ -0.27, 0.50,  6.46], look: [ 2.50, 0.80, 0.00] },
  { frame30: 271, mode: 1, focalScale: 150, pos: [  8.00, 1.00,  5.00], look: [ 0.00, 1.00, 0.00] },
  { frame30: 331, mode: 1, focalScale: 150, pos: [  3.70, 0.15,  1.50], look: [ 0.85, 0.45, 0.00] },
  { frame30: 360, mode: 0, focalScale: 150, pos: [  3.00, 0.15,  1.20], look: [ 0.85, 0.45, 0.00] },
  { frame30: 361, mode: 0, focalScale: 450, pos: [-10.00, 1.00, -8.00], look: [ 0.00, 1.00, 0.00] },
  { frame30: 411, mode: 1, focalScale: 300, pos: [ -0.10, 1.21,  2.55], look: [ 0.55, 0.90, 0.00] },
  { frame30: 500, mode: 0, focalScale: 300, pos: [-10.00, 0.50, 12.00], look: [ 0.00, 0.50, 0.00] },
  { frame30: 501, mode: 1, focalScale: 500, pos: [  0.00, 1.00, 15.00], look: [ 0.00, 1.00, 0.00] },
  { frame30: 523, mode: 0, focalScale: 500, pos: [  0.00, 1.00, 15.00], look: [ 2.40, 1.00, 0.00] },
  { frame30: 524, mode: 0, focalScale: 250, pos: [  0.00, 1.00,  3.00], look: [ 2.40, 1.00, 0.00] },
  { frame30: 538, mode: 0, focalScale: 250, pos: [  2.55, 0.25,  6.35], look: [ 1.65, 0.60, 0.00] },
  { frame30: 591, mode: 1, focalScale: 250, pos: [  1.00, 1.50,  2.35], look: [-0.95, 1.30, 0.00] },
  { frame30: 680, mode: 0, focalScale: 250, pos: [ -0.45, 1.50,  2.35], look: [-0.95, 1.30, 0.00] },
  { frame30: 681, mode: 1, focalScale: 150, pos: [ -5.00, 1.19,  0.89], look: [ 0.00, 1.00, 0.00] },
  { frame30: 741, mode: 1, focalScale: 150, pos: [  5.00, 1.19,  0.89], look: [ 0.00, 1.00, 0.00] },
  { frame30: 850, mode: 0, focalScale: 150, pos: [ 12.30, 1.19,  0.89], look: [ 0.00, 1.00, 0.00] },
];

/**
 * Evaluate exact V60 0xFF27A4..0xFF2C64 Opening Demo camera state at 30Hz time `f30`.
 */
export function evaluateV60OpeningCamera(f30: number): {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
  keyIndex: number;
} {
  let idx = 0;
  for (let i = 0; i < V60_OPENING_CAMERA_KEYS.length; i++) {
    if (f30 >= V60_OPENING_CAMERA_KEYS[i].frame30) idx = i;
    else break;
  }
  const cur = V60_OPENING_CAMERA_KEYS[idx];
  const next = V60_OPENING_CAMERA_KEYS[Math.min(V60_OPENING_CAMERA_KEYS.length - 1, idx + 1)];
  const fov = v60FocalToFovDeg(cur.focalScale);

  if (cur.mode === 0 || cur === next || next.frame30 <= cur.frame30) {
    return {
      pos: [cur.pos[0], cur.pos[1], cur.pos[2]],
      look: [cur.look[0], cur.look[1], cur.look[2]],
      fov,
      keyIndex: idx,
    };
  }

  const dur = next.frame30 - cur.frame30;
  const t = Math.max(0, Math.min(1, (f30 - cur.frame30) / dur));

  if (cur.mode === 1) {
    // Exact V60 0xFF2ABD..0xFF2C2A: linear interpolation of pos & look
    return {
      pos: [
        cur.pos[0] + (next.pos[0] - cur.pos[0]) * t,
        cur.pos[1] + (next.pos[1] - cur.pos[1]) * t,
        cur.pos[2] + (next.pos[2] - cur.pos[2]) * t,
      ],
      look: [
        cur.look[0] + (next.look[0] - cur.look[0]) * t,
        cur.look[1] + (next.look[1] - cur.look[1]) * t,
        cur.look[2] + (next.look[2] - cur.look[2]) * t,
      ],
      fov,
      keyIndex: idx,
    };
  }

  // Exact V60 0xFF2989..0xFF2ABA (mode = 2): constant-radius orbital sweep around look!
  // Chord moves linearly from cur.pos -> next.pos, then normalized onto initial sphere radius R0 = |cur.pos - cur.look|.
  const r0 = Math.hypot(
    cur.pos[0] - cur.look[0],
    cur.pos[1] - cur.look[1],
    cur.pos[2] - cur.look[2]
  );
  const cx = cur.pos[0] + (next.pos[0] - cur.pos[0]) * t;
  const cy = cur.pos[1] + (next.pos[1] - cur.pos[1]) * t;
  const cz = cur.pos[2] + (next.pos[2] - cur.pos[2]) * t;
  const dNow = Math.max(
    0.001,
    Math.hypot(cx - cur.look[0], cy - cur.look[1], cz - cur.look[2])
  );
  const scale = r0 / dNow;
  return {
    pos: [
      cur.look[0] + (cx - cur.look[0]) * scale,
      cur.look[1] + (cy - cur.look[1]) * scale,
      cur.look[2] + (cz - cur.look[2]) * scale,
    ],
    look: [cur.look[0], cur.look[1], cur.look[2]],
    fov,
    keyIndex: idx,
  };
}

/**
 * Exact 7 fighter-pair cuts from epr-16080.4+81.5:
 *   Actor 0 (Left,  yaw=-90° facing +X) @ 0xFD22D7 (7 x 17B)
 *   Actor 1 (Right, yaw=+90° facing -X) @ 0xFD234E (7 x 18B, byte+17 = stageId 0 -> Stage 0 Jacky Stadium)
 */
export const V60_OPENING_CUTS: AttractCutSpec[] = [
  {
    id: 'cut1_sarah_vs_kage',
    start30: 0,
    end30: 194,
    p1Id: 'sarah',    // FD22D7[0] fid=6 (Sarah) at X=-0.70, Z=0.00
    p2Id: 'kage',     // FD234E[0] fid=2 (Kage)  at X=+0.70, Z=0.00
    stageRingId: 'jacky',
    p1Start: [-0.70, 0.00],
    p2Start: [0.70, 0.00],
    p1Name: 'SARAH BRYANT',
    p2Name: 'KAGE-MARU',
  },
  {
    id: 'cut2_pai_vs_jacky',
    start30: 194,
    end30: 270,
    p1Id: 'pai',      // FD22D7[1] fid=7  (Pai)      at X=-0.70, Z=0.00
    p2Id: 'jacky-2p', // FD234E[1] fid=13 (Jacky 2P) at X=+0.50, Z=0.00
    stageRingId: 'jacky',
    p1Start: [-0.70, 0.00],
    p2Start: [0.50, 0.00],
    p1Name: 'PAI CHAN',
    p2Name: 'JACKY BRYANT',
  },
  {
    id: 'cut3_jeffry_vs_wolf',
    start30: 270,
    end30: 360,
    p1Id: 'jeffry',   // FD22D7[2] fid=8 (Jeffry) at X=-0.60, Z=0.00
    p2Id: 'wolf',     // FD234E[2] fid=4 (Wolf)   at X=+0.60, Z=0.00
    stageRingId: 'jacky',
    p1Start: [-0.60, 0.00],
    p2Start: [0.60, 0.00],
    p1Name: 'JEFFRY McWILD',
    p2Name: 'WOLF HAWKFIELD',
  },
  {
    id: 'cut4_sarah_vs_lau',
    start30: 360,
    end30: 410,
    p1Id: 'sarah',    // FD22D7[3] fid=6 (Sarah) at X=-0.70, Z=0.00
    p2Id: 'lau',      // FD234E[3] fid=0 (Lau)   at X=+0.70, Z=0.00
    stageRingId: 'jacky',
    p1Start: [-0.70, 0.00],
    p2Start: [0.70, 0.00],
    p1Name: 'SARAH BRYANT',
    p2Name: 'LAU CHAN',
  },
  {
    id: 'cut5_kage_vs_sarah',
    start30: 410,
    end30: 500,
    p1Id: 'kage',     // FD22D7[4] fid=2 (Kage)  at X=-0.70, Z=0.00
    p2Id: 'sarah',    // FD234E[4] fid=6 (Sarah) at X=+0.70, Z=0.00
    stageRingId: 'jacky',
    p1Start: [-0.70, 0.00],
    p2Start: [0.70, 0.00],
    p1Name: 'KAGE-MARU',
    p2Name: 'SARAH BRYANT',
  },
  {
    id: 'cut6_jacky_vs_jeffry',
    start30: 500,
    end30: 590,
    p1Id: 'jacky-2p', // FD22D7[5] fid=13 (Jacky 2P) at X=-0.70, Z=0.00
    p2Id: 'jeffry',   // FD234E[5] fid=8  (Jeffry)   at X=+0.70, Z=0.00
    stageRingId: 'jacky',
    p1Start: [-0.70, 0.00],
    p2Start: [0.70, 0.00],
    p1Name: 'JACKY BRYANT',
    p2Name: 'JEFFRY McWILD',
  },
  {
    id: 'cut7_akira_vs_lau',
    start30: 590,
    end30: 900,       // Exact V60 0xFE097C Opening Montage countdown = 0x384 (900 @ 30Hz = 30.0s, synced to 32.98s BGM #19!)
    p1Id: 'akira-2p', // FD22D7[6] fid=22 (Akira 2P) at X=-1.30, Z=0.00
    p2Id: 'lau',      // FD234E[6] fid=0  (Lau)      at X=+0.30, Z=+0.50
    stageRingId: 'jacky',
    p1Start: [-1.30, 0.00],
    p2Start: [0.30, 0.50],
    p1Name: 'AKIRA YUKI',
    p2Name: 'LAU CHAN',
  },
];

function vidToBankId(vid: number): { bank: 1 | 2; id: number } {
  if (vid < 242) return { bank: 1, id: Math.max(0, vid - 1) };
  return { bank: 2, id: vid - 242 };
}

function choreo(frame30: number, actor: 0 | 1, vid: number, flags = 0x0000): V60ChoreoEvent {
  const { bank, id } = vidToBankId(vid);
  return { frame30, actor, vid, bank, id, flags };
}

/**
 * Exact 22-entry choreography table from epr-16080.4+81.5 @ 0xFD23CC..0xFD244F (6-byte records).
 * Uses TRUE 1-based V60 VIDs (1 -> B1#0, 9 -> B1#8, 113 -> B1#112, 238 -> B1#237, 320 -> B2#78, etc.)!
 */
export const V60_CHOREO_EVENTS: V60ChoreoEvent[] = [
  // Actor 0 (Left, 50130C) — 19 records @ 0xFD23CC..0xFD243D
  choreo(90,  0,   1, 0x0000), // Cut 0 Sarah:  B1#0   Standing Punch (hit@+5, dmg=12)
  choreo(100, 0,   9, 0x0000), // Cut 0 Sarah:  B1#8   360° Spin Kick (hit@+9, dmg=40, KD)
  choreo(194, 0, 133, 0x0000), // Cut 1 Pai:    B1#132 Stepping Punch (hit@+5, dmg=12)
  choreo(200, 0,  60, 0x0000), // Cut 1 Pai:    B1#59  P-P (hit@+5, dmg=12)
  choreo(206, 0,  61, 0x0000), // Cut 1 Pai:    B1#60  P-P-P (hit@+6, dmg=12)
  choreo(213, 0, 340, 0x0000), // Cut 1 Pai:    B2#98  P-P-P-K Spin Kick (hit@+10, dmg=50, KD)
  choreo(270, 0,  57, 0x0000), // Cut 2 Jeffry: B1#56  Elbow (hit@+6, dmg=12)
  choreo(282, 0, 113, 0x000f), // Cut 2 Jeffry: B1#112 + Wolf B1#113 Synchronized Throw (80f, dmg=80)
  choreo(360, 0, 238, 0x000f), // Cut 3 Sarah:  B1#237 + Lau  B1#238 Neck Breaker Throw (57f, dmg=50)
  choreo(420, 0, 320, 0x000f), // Cut 4 Kage:   B2#78  + Sarah B2#79 Tenfoot Toss Throw (70f, dmg=40)
  choreo(505, 0, 133, 0x0000), // Cut 5 Jacky:  B1#132 Stepping Punch (hit@+5, dmg=12)
  choreo(511, 0,  60, 0x0000), // Cut 5 Jacky:  B1#59  P-P (hit@+5, dmg=12)
  choreo(517, 0,  61, 0x0000), // Cut 5 Jacky:  B1#60  P-P-P (hit@+6, dmg=12)
  choreo(529, 0,   9, 0x0000), // Cut 5 Jacky:  B1#8   360° Spin Kick (hit@+9, dmg=40, KD)
  choreo(692, 0,   4, 0x0000), // Cut 6 Akira:  B1#3   Mid Kick (hit@+8, dmg=30)
  choreo(707, 0, 130, 0x0000), // Cut 6 Akira:  B1#129 Step-in
  choreo(712, 0,  99, 0x0000), // Cut 6 Akira:  B1#98  Upper Palm (hit@+9, dmg=20)
  choreo(726, 0, 130, 0x0000), // Cut 6 Akira:  B1#129 Step-in
  choreo(728, 0, 243, 0x0000), // Cut 6 Akira:  B2#1   Mouko Kouhazan! (hit@+6, dmg=65, KD, hitSfxIdx=1)
  // Actor 1 (Right, 50130C+0x1800) — 3 records @ 0xFD243E..0xFD244F
  choreo(92,  1,  60, 0x0000), // Cut 0 Kage:   B1#59  Counter punch attempt
  choreo(272, 1,  60, 0x0000), // Cut 2 Wolf:   B1#59  Counter punch attempt
  choreo(694, 1,   4, 0x0000), // Cut 6 Lau:    B1#3   Mid Kick clash
];

/** Exact V60 move script metadata (hitFrame30, damage, isKick, knockdown, advanceM, voiceRow, hitSfxIdx) for each choreo VID. */
interface OpeningStrikeMeta {
  dur30: number;
  hit30: number;
  dmg: number;
  isKick: boolean;
  knockdown: boolean;
  /** Exact V60 FD8D19[10] spinning airborne knockdown clip (B1#87, 30f, yaw=-180..180, pitch=-80..90) */
  spinKnockdown?: boolean;
  launchVy: number;
  knockbackVx: number;
  /** Cumulative forward root-Z advance in meters from V60 ROM motion clip */
  advanceM: number;
  whooshTier: 'light' | 'medium' | 'heavy';
  voiceRow?: number;
  hitSfxIdx?: number;
}

const OPENING_STRIKE_META: Record<number, OpeningStrikeMeta> = {
  1:   { dur30: 12, hit30: 5,  dmg: 12, isKick: false, knockdown: false, launchVy: 0.0, knockbackVx: 0.32, advanceM: 0.22, whooshTier: 'light' },
  4:   { dur30: 25, hit30: 8,  dmg: 30, isKick: true,  knockdown: false, launchVy: 0.0, knockbackVx: 0.45, advanceM: 0.35, whooshTier: 'medium' },
  // Exact V60 0xFFB550..0xFFBA75 launch velocities (dmg=40, kbIdx=0 @ 45° -> vy=2.35, vh=2.35m/s, ~1.4m travel)
  9:   { dur30: 33, hit30: 9,  dmg: 40, isKick: true,  knockdown: true,  spinKnockdown: true, launchVy: 2.35, knockbackVx: 2.35, advanceM: 0.45, whooshTier: 'heavy', voiceRow: 4 },
  57:  { dur30: 20, hit30: 6,  dmg: 12, isKick: true,  knockdown: false, launchVy: 0.0, knockbackVx: 0.28, advanceM: 0.26, whooshTier: 'medium' },
  60:  { dur30: 15, hit30: 5,  dmg: 12, isKick: false, knockdown: false, launchVy: 0.0, knockbackVx: 0.22, advanceM: 0.24, whooshTier: 'light' },
  61:  { dur30: 16, hit30: 6,  dmg: 12, isKick: false, knockdown: false, launchVy: 0.0, knockbackVx: 0.24, advanceM: 0.24, whooshTier: 'medium' },
  99:  { dur30: 25, hit30: 9,  dmg: 20, isKick: false, knockdown: false, launchVy: 0.0, knockbackVx: 0.36, advanceM: 0.38, whooshTier: 'medium' },
  130: { dur30: 20, hit30: 0,  dmg: 0,  isKick: false, knockdown: false, launchVy: 0.0, knockbackVx: 0.00, advanceM: 0.46, whooshTier: 'light' },
  133: { dur30: 16, hit30: 5,  dmg: 12, isKick: false, knockdown: false, launchVy: 0.0, knockbackVx: 0.24, advanceM: 0.42, whooshTier: 'light' },
  // Exact V60 0xFFB550..0xFFBB7F Akira B2#1 Mouko Kouhazan vs Lau (77kg, dmg=65 + Akira bonus):
  // Lands Lau right beside the 4.0m ringside border (~+3.60m, cleanly inside the 8m×8m stone ring!)
  243: { dur30: 21, hit30: 6,  dmg: 65, isKick: false, knockdown: true,  launchVy: 2.85, knockbackVx: 2.82, advanceM: 0.56, whooshTier: 'heavy', voiceRow: 1, hitSfxIdx: 1 },
  // Exact V60 Pai B2#98 Spin Kick vs Jacky (75kg, dmg=50, kbIdx=0 @ 45° -> vy=2.50, vh=2.50m/s, ~1.6m travel)
  340: { dur30: 38, hit30: 10, dmg: 50, isKick: true,  knockdown: true,  spinKnockdown: true, launchVy: 2.50, knockbackVx: 2.50, advanceM: 0.48, whooshTier: 'heavy', voiceRow: 4 },
};

interface OpeningThrowMeta {
  atkBank: 1 | 2;
  atkId: number;
  defBank: 1 | 2;
  defId: number;
  atkDur30: number;
  defDur30: number;
  slam30: number;
  voiceRow?: number;
}

const OPENING_THROW_META: Record<number, OpeningThrowMeta> = {
  113: { atkBank: 1, atkId: 112, defBank: 1, defId: 113, atkDur30: 80, defDur30: 80, slam30: 46, voiceRow: 0 }, // Jeffry + Wolf
  238: { atkBank: 1, atkId: 237, defBank: 1, defId: 238, atkDur30: 57, defDur30: 37, slam30: 26, voiceRow: 0 }, // Sarah Neck Breaker + Lau
  320: { atkBank: 2, atkId: 78,  defBank: 2, defId: 79,  atkDur30: 45, defDur30: 70, slam30: 59, voiceRow: 2 }, // Kage Tenfoot Toss + Sarah
};

export type AttractAct = 'v60_opening' | 'title_logo' | 'ranking' | 'demo_bout';

export interface AttractFrameOutput {
  act: AttractAct;
  /** True on exact frame 0 of each Opening cycle so host restarts BGM #19 in perfect 32.98s sync */
  restartOpeningBgm: boolean;
  sceneSwap: {
    p1Id: string;
    p2Id: string;
    stageRingId: string;
    hideP2: boolean;
    startDemoBout: boolean;
  } | null;
  pairPoses: {
    p1: AttractActorPose;
    p2: AttractActorPose;
  } | null;
  camera: {
    pos: [number, number, number];
    look: [number, number, number];
    fov: number;
    hardCut: boolean;
  } | null;
  sfxEvents: CombatSfxEvent[];
  ui: {
    showTitle: boolean;
    showFullTitleLogo: boolean;
    showOpeningSegaLogo: boolean;
    showRankingScreen: boolean;
    /** Exact V60 0xFF8996..0xFF8A53 Ranking page index (0=1ST..6TH, 1=7TH..12TH, 2=13TH..18TH, 4.0s/page!) */
    rankingPageIdx: number;
    showAm2Logo: boolean;
    profileName: string;
    profileStyle: string;
    profileCountry: string;
    showDemoBadge: boolean;
  };
}

/**
 * Exact V60 Attract Loop Timing (0xFE089A..0xFE0A64):
 *   Opening Demo -> Title Logo -> Ranking (3 pages x 4.0s = 12.0s WITH live Play Demo behind!) -> Play Demo -> Opening Demo (loop!)
 *   - Act 1 Opening Montage (0xFE097C #384): 900f @ 30Hz (30.0s, 1800 ticks @ 60Hz) + bottom © SEGA 1993 logo (0x2FEF62)
 *   - Act 2 Title Logo + Rotating 3D SEGA Logo (0xFE0950 #96 / 0xFCF5DA): 180f @ 30Hz (6.0s, 360 ticks @ 60Hz)
 *   - Act 3 Clear Time Ranking (0xFE09BC #FF88F3, #168=360f@30Hz = 12.0s, 720 ticks @ 60Hz):
 *       Page 0 (1..6) 0..4s -> Page 1 (7..12) 4..8s -> Page 2 (13..18) 8..12s, live CPU vs CPU Play Demo running behind!
 *   - Act 4 Silent Play Demo Bout (0xFE09FD, CPU vs CPU, NO BGM!): 900 ticks @ 60Hz (15.0s) + bottom-right AM2 logo (0x1C51C9)
 */
export const ACT1_OPENING_FRAMES = 900 * 2;
export const ACT_TITLE_FRAMES = 180 * 2;
export const ACT_RANKING_FRAMES = 360 * 2;
export const ACT2_DEMO_FRAMES = 900;
const TOTAL_LOOP_FRAMES =
  ACT1_OPENING_FRAMES + ACT_TITLE_FRAMES + ACT_RANKING_FRAMES + ACT2_DEMO_FRAMES;
const V60_GRAVITY = 9.80001;

const DEMO_BOUT_MATCHUPS: ReadonlyArray<{ p1Id: string; p2Id: string; stageRingId: string }> = [
  { p1Id: 'akira', p2Id: 'jacky', stageRingId: 'jacky' },
  { p1Id: 'sarah', p2Id: 'kage', stageRingId: 'sarah' },
  { p1Id: 'pai', p2Id: 'lau', stageRingId: 'pai' },
  { p1Id: 'wolf', p2Id: 'jeffry', stageRingId: 'wolf' },
];

function makeActor(fighterId: string, x: number, z: number, facingYaw: number): AttractActorPose {
  return {
    fighterId,
    x,
    y: 0,
    z,
    vx: 0,
    vy: 0,
    vz: 0,
    facingYaw,
    state: 'idle',
    stateFrame: 0,
    moveId: null,
    moveFrame: 0,
    hitstunLow: false,
    postThrowDown: false,
    airLandBounce: false,
    victoryVariant: 0,
  };
}

/**
 * 1:1 NEC V60 ROM Opening Attract Demo Director:
 *   - 25-entry 3D camera table (0xFD12C3..0xFD15CA) + exact mode 0/1/2 & 5020F0+4 focal-scale FOV (0xFF27A4..0xFF2C64)
 *   - 7 fighter cuts (0xFD22D7 + 0xFD234E) on Stage 0 (FD1711[0])
 *   - 22 choreography actions (0xFD23CC..0xFD244F) with exact 1-based VIDs, synchronized throws, V60 gravity arcs, & MultiPCM SFX!
 */
export class Vf1AttractDemoDirector {
  public active = false;
  private tick = 0;
  private loopCount = 0;
  private lastSceneKey = '';
  private lastCamKeyIdx = -1;
  private emittedSfxKeys = new Set<string>();

  public start(): void {
    this.active = true;
    this.tick = 0;
    this.loopCount = 0;
    this.lastSceneKey = '';
    this.lastCamKeyIdx = -1;
    this.emittedSfxKeys.clear();
  }

  public stop(): void {
    this.active = false;
    this.tick = 0;
    this.loopCount = 0;
    this.lastSceneKey = '';
    this.lastCamKeyIdx = -1;
    this.emittedSfxKeys.clear();
  }

  private emitOnce(key: string, ev: CombatSfxEvent, out: CombatSfxEvent[]): void {
    if (this.emittedSfxKeys.has(key)) return;
    this.emittedSfxKeys.add(key);
    out.push(ev);
  }

  public step(): AttractFrameOutput | null {
    if (!this.active) return null;

    const t = this.tick % TOTAL_LOOP_FRAMES;
    const isLoopStart = t === 0;
    if (isLoopStart && this.tick > 0) {
      this.loopCount++;
      this.emittedSfxKeys.clear();
      this.lastCamKeyIdx = -1;
      this.lastSceneKey = '';
    }
    this.tick++;

    if (t < ACT1_OPENING_FRAMES) {
      const f30 = t * 0.5;
      const cutIdx = Math.max(
        0,
        V60_OPENING_CUTS.findIndex((c) => f30 >= c.start30 && f30 < c.end30)
      );
      const cut = V60_OPENING_CUTS[cutIdx] ?? V60_OPENING_CUTS[V60_OPENING_CUTS.length - 1];
      const sceneKey = `v60:${cut.id}`;
      const swapped = sceneKey !== this.lastSceneKey;
      this.lastSceneKey = sceneKey;

      const cam = evaluateV60OpeningCamera(f30);
      const camHardCut = swapped || cam.keyIndex !== this.lastCamKeyIdx;
      this.lastCamKeyIdx = cam.keyIndex;

      const sfxEvents: CombatSfxEvent[] = [];

      // Exact FD22D7 (Actor 0 LEFT, yaw=-90° -> +X) & FD234E (Actor 1 RIGHT, yaw=+90° -> -X)
      const p1 = makeActor(cut.p1Id, cut.p1Start[0], cut.p1Start[1], Math.PI * 0.5);
      const p2 = makeActor(cut.p2Id, cut.p2Start[0], cut.p2Start[1], -Math.PI * 0.5);

      // Collect all choreography events inside this cut up to current f30
      const cutEvs0 = V60_CHOREO_EVENTS.filter(
        (e) => e.actor === 0 && e.frame30 >= cut.start30 && e.frame30 <= f30
      );
      const cutEvs1 = V60_CHOREO_EVENTS.filter(
        (e) => e.actor === 1 && e.frame30 >= cut.start30 && e.frame30 <= f30
      );

      // Accumulate authentic forward root-Z advance for Actor 0 across completed & active events in this cut
      let accP1Advance = 0;
      let accP2KnockX = 0;
      let latestHitEvent: { ev: V60ChoreoEvent; meta: OpeningStrikeMeta; hitAt30: number } | null = null;

      for (let i = 0; i < cutEvs0.length; i++) {
        const ev = cutEvs0[i];
        const age30 = Math.max(0, f30 - ev.frame30);

        // Paired throw (flags === 0x000F)
        if (ev.flags === 0x000f && OPENING_THROW_META[ev.vid]) {
          const tm = OPENING_THROW_META[ev.vid];
          this.emitOnce(
            `thr:${ev.frame30}`,
            { kind: 'throw', fighterId: cut.p1Id, voiceRow: tm.voiceRow },
            sfxEvents
          );
          if (age30 >= tm.slam30) {
            this.emitOnce(
              `slam:${ev.frame30}`,
              { kind: 'throwSlam', fighterId: cut.p2Id },
              sfxEvents
            );
          }
          continue;
        }

        const meta = OPENING_STRIKE_META[ev.vid];
        if (!meta) continue;

        this.emitOnce(
          `w:${ev.frame30}`,
          {
            kind: 'whoosh',
            fighterId: cut.p1Id,
            whooshTier: meta.whooshTier,
            voiceRow: meta.voiceRow,
          },
          sfxEvents
        );

        const nextStart30 = i + 1 < cutEvs0.length ? cutEvs0[i + 1].frame30 : ev.frame30 + meta.dur30;
        const activeSpan = Math.max(1, Math.min(meta.dur30, nextStart30 - ev.frame30));
        const prog = Math.min(1, age30 / activeSpan);
        accP1Advance += meta.advanceM * prog;

        if (meta.hit30 > 0 && age30 >= meta.hit30) {
          const hitAt30 = ev.frame30 + meta.hit30;
          latestHitEvent = { ev, meta, hitAt30 };
          this.emitOnce(
            `hit:${ev.frame30}`,
            {
              kind: meta.knockdown || meta.dmg >= 30 ? 'hitHeavy' : 'hitLight',
              fighterId: cut.p1Id,
              damage: meta.dmg,
              isKick: meta.isKick,
              hitSfxIdx: meta.hitSfxIdx,
            },
            sfxEvents
          );
          if (!meta.knockdown) {
            const sinceHit = Math.min(10, f30 - hitAt30);
            accP2KnockX += meta.knockbackVx * Math.min(1, sinceHit / 4);
          }
        }
      }

      const ev0 = cutEvs0.length > 0 ? cutEvs0[cutEvs0.length - 1] : null;
      const ev1 = cutEvs1.length > 0 ? cutEvs1[cutEvs1.length - 1] : null;

      if (ev0 && ev0.flags === 0x000f && OPENING_THROW_META[ev0.vid]) {
        // Exact synchronized ROM paired throw using true ROM root (X, Y, Z) (`useRomXZ: true`)!
        // Anchored at cut.p1Start[0] so Jeffry/Wolf (1.43m), Sarah/Lau (1.16m), and Kage/Sarah (1.50m)
        // start at exact ROM separation with ZERO overlap and Sarah lands cleanly behind Kage at x=-1.28m!
        const tm = OPENING_THROW_META[ev0.vid];
        const age30 = Math.max(0, f30 - ev0.frame30);
        p1.x = cut.p1Start[0];
        p1.z = cut.p1Start[1];
        p2.x = cut.p1Start[0];
        p2.z = cut.p1Start[1];
        p2.facingYaw = p1.facingYaw;
        p1.directRomMotion = {
          bank: tm.atkBank,
          id: tm.atkId,
          frameFloat: Math.min(tm.atkDur30 - 1, age30),
          loop: false,
          useRomY: true,
          useRomXZ: true,
        };
        p2.directRomMotion = {
          bank: tm.defBank,
          id: tm.defId,
          frameFloat: Math.min(tm.defDur30 - 1, age30),
          loop: false,
          useRomY: true,
          useRomXZ: true,
        };
      } else {
        // Aim Actor 0 toward Actor 1 (important for Cut 6 where Lau is at Z=+0.50!)
        const dx0 = cut.p2Start[0] - cut.p1Start[0];
        const dz0 = cut.p2Start[1] - cut.p1Start[1];
        const d0 = Math.max(0.001, Math.hypot(dx0, dz0));
        const ux = dx0 / d0;
        const uz = dz0 / d0;
        if (Math.abs(dz0) > 0.05) {
          p1.facingYaw = Math.atan2(dx0, dz0);
          p2.facingYaw = Math.atan2(-dx0, -dz0);
        }

        p1.x = cut.p1Start[0] + ux * accP1Advance;
        p1.z = cut.p1Start[1] + uz * accP1Advance;

        if (ev0) {
          const age0 = Math.max(0, f30 - ev0.frame30);
          const meta0 = OPENING_STRIKE_META[ev0.vid];
          if (!meta0 || age0 < meta0.dur30) {
            p1.directRomMotion = { bank: ev0.bank, id: ev0.id, frameFloat: age0, loop: false, useRomY: true };
          } else {
            p1.state = 'idle';
            p1.stateFrame = Math.floor((age0 - meta0.dur30) * 2);
          }
        } else {
          p1.state = 'idle';
          p1.stateFrame = Math.floor((f30 - cut.start30) * 2);
        }

        // Apply Defender reaction from latest connected strike using exact V60 gravity (-9.80001 m/s²)
        if (latestHitEvent) {
          const { ev: hEv, meta: hMeta, hitAt30 } = latestHitEvent;
          const ageSec = Math.max(0, (f30 - hitAt30) / 30);
          const age60 = Math.floor((f30 - hitAt30) * 2);

          if (hMeta.knockdown) {
            const flightSec = (2 * hMeta.launchVy) / V60_GRAVITY;
            const airT = Math.min(ageSec, flightSec);
            const yAir = Math.max(0, hMeta.launchVy * airT - 0.5 * V60_GRAVITY * airT * airT);
            const slideT = ageSec <= flightSec ? ageSec : flightSec + (1 - Math.exp(-(ageSec - flightSec) * 4.5)) * 0.35;
            p2.x = cut.p2Start[0] + ux * (accP2KnockX + hMeta.knockbackVx * slideT);
            p2.z = cut.p2Start[1] + uz * (accP2KnockX + hMeta.knockbackVx * slideT);
            p2.y = yAir;
            // Cut 0 (Sarah vs Kage): Sarah's 360° Spin Kick knocks Kage's iconic ninja mask/headband clean off!
            if (cut.p2Id.startsWith('kage')) {
              p2.hatKnockedOff = true;
              const hatKey = `hat:${hEv.frame30}`;
              if (!this.emittedSfxKeys.has(hatKey)) {
                this.emittedSfxKeys.add(hatKey);
                p2.hatKnockImpulse = [ux * 2.6, 3.4, uz * 1.2 + 0.9];
              }
            }
            if (hMeta.spinKnockdown) {
              // Exact V60 FD8D19[10] spinning airborne knockdown clip (B1#87, 30f, yaw=-180..180, pitch=-80..90)!
              const age30 = Math.max(0, f30 - hitAt30);
              p2.directRomMotion = {
                bank: 1,
                id: 87,
                frameFloat: Math.min(29, age30),
                loop: false,
                useRomY: true,
              };
              if (ageSec >= flightSec) {
                p2.y = 0;
                this.emitOnce(
                  `mat:${hEv.frame30}`,
                  { kind: 'matLand', fighterId: cut.p2Id },
                  sfxEvents
                );
              }
            } else if (ageSec < flightSec) {
              p2.state = 'juggle';
              p2.stateFrame = age60;
              p2.vy = hMeta.launchVy - V60_GRAVITY * ageSec;
            } else {
              const land60 = Math.floor((ageSec - flightSec) * 60);
              p2.state = 'knockdown';
              p2.airLandBounce = true;
              p2.stateFrame = land60;
              this.emitOnce(
                `mat:${hEv.frame30}`,
                { kind: 'matLand', fighterId: cut.p2Id },
                sfxEvents
              );
            }
          } else {
            p2.x = cut.p2Start[0] + ux * accP2KnockX;
            p2.z = cut.p2Start[1] + uz * accP2KnockX;
            if (age60 < 24) {
              p2.state = 'hitstun';
              p2.stateFrame = age60;
            } else {
              p2.state = 'idle';
              p2.stateFrame = age60 - 24;
            }
          }
        } else if (ev1) {
          // Defender executes its own ROM choreo clip before being hit
          const age1 = Math.max(0, f30 - ev1.frame30);
          const meta1 = OPENING_STRIKE_META[ev1.vid];
          this.emitOnce(
            `w1:${ev1.frame30}`,
            { kind: 'whoosh', fighterId: cut.p2Id, whooshTier: meta1?.whooshTier ?? 'light' },
            sfxEvents
          );
          if (!meta1 || age1 < meta1.dur30) {
            p2.directRomMotion = { bank: ev1.bank, id: ev1.id, frameFloat: age1, loop: false, useRomY: true };
          } else {
            p2.state = 'idle';
            p2.stateFrame = Math.floor((age1 - meta1.dur30) * 2);
          }
        } else {
          p2.state = 'idle';
          p2.stateFrame = Math.floor((f30 - cut.start30) * 2);
        }
      }

      // Original 1993 VF1 does NOT draw a floating upper title banner over Cut 6;
      // the authentic 496x384 ROM Title Logo appears full-screen right after the montage finishes!
      const showTitle = false;

      return {
        act: 'v60_opening',
        restartOpeningBgm: isLoopStart,
        sceneSwap: swapped
          ? {
              p1Id: cut.p1Id,
              p2Id: cut.p2Id,
              stageRingId: cut.stageRingId,
              hideP2: false,
              startDemoBout: false,
            }
          : null,
        pairPoses: { p1, p2 },
        camera: {
          pos: cam.pos,
          look: cam.look,
          fov: cam.fov,
          hardCut: camHardCut,
        },
        sfxEvents,
        ui: {
          showTitle,
          showFullTitleLogo: false,
          showOpeningSegaLogo: true,
          showRankingScreen: false,
          rankingPageIdx: 0,
          showAm2Logo: false,
          profileName: '',
          profileStyle: '',
          profileCountry: '',
          showDemoBadge: false,
        },
      };
    }

    if (t < ACT1_OPENING_FRAMES + ACT_TITLE_FRAMES) {
      // Exact V60 Post-Opening Full-Screen ROM Title Logo + Rotating 3D SEGA Logo (0x2FAF24 + 0xFCF5DA)
      const sceneKey = 'act1b:title_logo';
      this.lastSceneKey = sceneKey;
      return {
        act: 'title_logo',
        restartOpeningBgm: false,
        sceneSwap: null,
        pairPoses: null,
        camera: null,
        sfxEvents: [],
        ui: {
          showTitle: false,
          showFullTitleLogo: true,
          showOpeningSegaLogo: false,
          showRankingScreen: false,
          rankingPageIdx: 0,
          showAm2Logo: false,
          profileName: '',
          profileStyle: '',
          profileCountry: '',
          showDemoBadge: false,
        },
      };
    }

    const boutMatch = DEMO_BOUT_MATCHUPS[this.loopCount % DEMO_BOUT_MATCHUPS.length];

    if (t < ACT1_OPENING_FRAMES + ACT_TITLE_FRAMES + ACT_RANKING_FRAMES) {
      // Exact V60 Clear Time Ranking Screen (0xFE09BC -> #FF88F3 + br FE0A44 live Play Demo behind!):
      // 3 pages x 4.0s (240 ticks @ 60Hz): Page 0 = 1ST..6TH, Page 1 = 7TH..12TH, Page 2 = 13TH..18TH!
      const rankTick = t - (ACT1_OPENING_FRAMES + ACT_TITLE_FRAMES);
      const rankingPageIdx = Math.min(2, Math.floor(rankTick / 240));
      const sceneKey = `act2:demo_live:${this.loopCount}`;
      const swapped = sceneKey !== this.lastSceneKey;
      this.lastSceneKey = sceneKey;
      return {
        act: 'ranking',
        restartOpeningBgm: false,
        sceneSwap: swapped
          ? {
              p1Id: boutMatch.p1Id,
              p2Id: boutMatch.p2Id,
              stageRingId: boutMatch.stageRingId,
              hideP2: false,
              startDemoBout: true,
            }
          : null,
        pairPoses: null,
        camera: null,
        sfxEvents: [],
        ui: {
          showTitle: false,
          showFullTitleLogo: false,
          showOpeningSegaLogo: false,
          showRankingScreen: true,
          rankingPageIdx,
          showAm2Logo: true,
          profileName: '',
          profileStyle: '',
          profileCountry: '',
          showDemoBadge: false,
        },
      };
    }

    // Act 4: Silent Play Demo Bout continues seamlessly right after Ranking clears -> then loops back to Opening Demo!
    const sceneKey = `act2:demo_live:${this.loopCount}`;
    const swapped = sceneKey !== this.lastSceneKey;
    this.lastSceneKey = sceneKey;

    return {
      act: 'demo_bout',
      restartOpeningBgm: false,
      sceneSwap: swapped
        ? {
            p1Id: boutMatch.p1Id,
            p2Id: boutMatch.p2Id,
            stageRingId: boutMatch.stageRingId,
            hideP2: false,
            startDemoBout: true,
          }
        : null,
      pairPoses: null,
      camera: null,
      sfxEvents: [],
      ui: {
        showTitle: false,
        showFullTitleLogo: false,
        showOpeningSegaLogo: false,
        showRankingScreen: false,
        rankingPageIdx: 0,
        showAm2Logo: true,
        profileName: '',
        profileStyle: '',
        profileCountry: '',
        showDemoBadge: true,
      },
    };
  }
}
