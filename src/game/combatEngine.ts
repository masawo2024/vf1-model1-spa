import * as THREE from 'three';
import type { FighterRig } from '../model1/fighterAssembler';
import type { DecodedRomMotion, RomMotionCatalog } from '../model1/motionDecoder';
import {
  getFighterThrowPair,
  resolveAttackRomClip,
  type FighterActionState,
  type GetupKind,
  type PoseInputState,
  type ThrowSlotId,
} from './combatPose';
import { getV60RomMoveData } from './romMoveData';
import { getV60CpuAiProfile } from './v60CpuAi';
import {
  getFighterComboNext,
  getFighterMoveLabel,
  getFighterMoveTiming,
  hasFighterCmdThrow,
  hasFighterLowDown,
  hasFighterLowKG,
  hasFighterSomersault,
  VF1_MOVES,
  type MoveId,
} from './moves';

export type CpuDifficulty =
  | 'very_easy'
  | 'easy'
  | 'normal'
  | 'hard'
  | 'very_hard'
  | 'dummy'
  | 'debug_down'
  | 'debug_guard_high'
  | 'debug_crouch'
  | 'debug_guard_low'
  | 'debug_punch'
  | 'debug_kick'
  | 'human';
export type MatchPhase = 'intro' | 'fighting' | 'round_end' | 'replay' | 'match_end';
export type CombatSfxKind =
  | 'whoosh'
  | 'hitLight'
  | 'hitHeavy'
  | 'hitCounter'
  | 'guard'
  | 'throw'
  | 'throwSlam'
  | 'matLand'
  | 'ko'
  | 'ringOut'
  | 'timeOver'
  | 'roundStart'
  | 'roundNumber'
  | 'roundReady'
  | 'roundGo'
  | 'coin'
  | 'victory'
  | 'stageClearFanfare';

export interface CombatSfxEvent {
  kind: CombatSfxKind;
  fighterId?: string;
  whooshTier?: 'light' | 'medium' | 'heavy';
  /** Exact V60 0xF7 <row> voice index (0..6 from 0xFDA6D7); omitted = silent in VF1 ROM! */
  voiceRow?: number;
  /** Exact V60 0xFFB896..0xFFB915 hit audio metadata (damage, kick vs fist, Dural target, custom FDA83F index) */
  damage?: number;
  isKick?: boolean;
  defenderIsDural?: boolean;
  hitSfxIdx?: number;
  winnerSlot?: 0 | 1;
  /** True during Instant Replay playback of a KO impact so Announcer "K.O.!"/"EXCELLENT!" are NOT repeated! */
  suppressAnnouncer?: boolean;
  /** True when KO came from a throw slam (plays ONLY Announcer K.O., zero extra strike impact!) */
  fromThrow?: boolean;
  roundNumber?: number;
  isExcellent?: boolean;
  victoryVariant?: 0 | 1 | 2;
  isOutside?: boolean;
}

export interface HitSparkEvent {
  x: number;
  y: number;
  z: number;
  kind: 'hit' | 'heavy' | 'guard' | 'throw';
}

export interface FighterInput {
  /** Move toward opponent */
  forward: boolean;
  /** Move away from opponent */
  back: boolean;
  /** Jump */
  up: boolean;
  /** Crouch */
  down: boolean;
  /** Punch held */
  p: boolean;
  /** Kick held */
  k: boolean;
  /** Guard held */
  g: boolean;
  /** Edge triggers (true on frame pressed) */
  pPressed: boolean;
  kPressed: boolean;
  gPressed: boolean;
  throwPressed: boolean;
  pkPressed: boolean;
  kgPressed: boolean;
  dashFwdPressed: boolean;
  backstepPressed: boolean;
}

export function createEmptyInput(): FighterInput {
  return {
    forward: false,
    back: false,
    up: false,
    down: false,
    p: false,
    k: false,
    g: false,
    pPressed: false,
    kPressed: false,
    gPressed: false,
    throwPressed: false,
    pkPressed: false,
    kgPressed: false,
    dashFwdPressed: false,
    backstepPressed: false,
  };
}

export interface FighterState extends PoseInputState {
  slot: 0 | 1;
  fighterId: string;
  name: string;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  facingYaw: number;
  hp: number;
  maxHp: number;
  /** Smoothly decaying yellow/red damage trail bar value */
  trailHp: number;
  wins: number;
  state: FighterActionState;
  stateFrame: number;
  moveId: MoveId | null;
  moveFrame: number;
  moveHasHit: boolean;
  /** True once the swing air-whoosh SFX has fired at peak limb acceleration */
  moveWhooshPlayed: boolean;
  /** Number of hits landed during the current attack (supports Akira's 2-hit ROM down attacks!) */
  moveHitCount: number;
  /** V60 0xFEAA08: true when standing P (p1) was launched at dist > 1.50m (0x0C[R17] stepping punch!) */
  p1IsFar?: boolean;
  /** V60 0xFED337 / 0xFEE09D: live ROM root (X, Z) tracking for exact per-frame attack advance */
  attackUseRomRoot?: boolean;
  attackPrevRootX?: number;
  attackPrevRootZ?: number;
  /** V60 0xFFB752..0xFFB75E (FD8D19 -> 0xE0000): active Bank 1 guard-deflect/parry clip & countdown */
  guardBlockClipId: number;
  guardBlockFrames: number;
  guardBlockTotal: number;
  bufferedChain: MoveId | null;
  /** Secondary pre-queued follow-up when a 4th combo button (e.g. K in P-P-P-K) is tapped right before bufferedChain ('p3') launches */
  nextBufferedChain?: MoveId | null;
  stunFrames: number;
  hitstunLow: boolean;
  juggleCount: number;
  /** Pending slam damage if launched by Kage Tenfoot Toss (B2#78/79) and landing untouched on the mat */
  pendingFallDamage: number;
  comboCount: number;
  comboTimer: number;
  invulnFrames: number;
  downHitTaken: boolean;
  /** V60 0xFECAF3..0xFECCC2: exact per-frame pounce homing step (16EC/16F4) & target hit frame (659) */
  pounceStepX: number;
  pounceStepZ: number;
  pounceHitFrame60: number;
  /** True when executing V60 278[R17] high-leap pounce (vs 208[R17] short-hop pounce) */
  pounceIsHigh: boolean;
  /** True when a pounce targets an opponent lying outside the ring deck (must clear the ring rim to OUTER_GROUND_Y!) */
  pounceTargetOffDeck: boolean;
  /** Per-pounce gravity (0 = use VF1_GRAVITY) so high-leap pounce hits exact arcade apex & landing frame */
  pounceGravity: number;
  /** MoveFrame at which a high-leap pounce actually touched down (0 while still airborne) */
  pounceLandedAtFrame: number;
  /** V60 sec[2] 66F airborne hold frame & 670 ground-impact frame for 0xFECE4E high-leap pounce sync */
  pounceHold66F: number;
  pounceImpact670: number;
  /** V60 639[R19] jump duration flag (0 = short hop, 0x24=36f / Kage 0x2C=44f = high jump) */
  jumpDur60: number;
  /** Remaining 60Hz frames of physical mat-bounce recoil after taking a down attack */
  downHitReactFrames: number;
  /** True when entering knockdown/ko directly from a synchronized ROM throw (already flat on the mat!) */
  postThrowDown: boolean;
  /** True when entering knockdown/ko from an airborne juggle fall (plays B1#26 f=19..29 mat bounce on impact!) */
  airLandBounce: boolean;
  /** True once detachable headwear (Pai's hat #210 / Kage's headband #107) fell off on knockdown */
  hatKnockedOff: boolean;
  /** One-shot world velocity impulse [vx, vy, vz] consumed by viewer when headwear flies off */
  hatKnockImpulse: [number, number, number] | null;
  /** Active wake-up recovery variant */
  getupKind: GetupKind;
  /** Prevents wake-up kick from hitting twice */
  getupHasHit: boolean;
  /** Pending wake-up choice buffered near end of knockdown lie-down */
  queuedGetup: GetupKind | null;
  /** V60 641[R25]: button/lever mash count accumulated during knockdown (each mash shaves 3f@30Hz = 6f@60Hz off lie-down!) */
  getupMashCount: number;
  /** V60 -20[R25]*2: remaining lie-down countdown frames @ 60Hz (starts ONLY after fall/bounce finishes per 0xFEB806; -1 = not yet in lie phase) */
  kdLieTimer60: number;
  /** V60 -30[R25]*2: Phase 3 wake-up command wait window @ 60Hz after bit #1C clears (0xFEB868) */
  kdChoiceTimer60: number;
  /** Cycling authentic ROM Victory variant (0 = Row4 WinA, 1 = Row5 WinB, 2 = Row6 WinC) */
  victoryVariant: 0 | 1 | 2;
  /** Attacker fighterId when locked in a synchronized ROM throw ('thrown' state) */
  throwAttackerId?: string;
  /** Optional direct Bank 1/2 ROM motion override (used by V60 Attract Demo exact playback!) */
  directRomMotion?: {
    bank: 1 | 2;
    id: number;
    frameFloat: number;
    loop?: boolean;
    useRomY?: boolean;
  };
  lastMoveLabel: string;
}

export interface MatchHudSnapshot {
  phase: MatchPhase;
  roundNumber: number;
  roundsToWin: number;
  timerSec: number;
  timerCentis: number;
  timerUnlimited?: boolean;
  isReplay: boolean;
  bannerTitle: string;
  bannerSub: string;
  calloutP1: string;
  calloutP2: string;
  p1: {
    name: string;
    hp: number;
    trailHp: number;
    maxHp: number;
    wins: number;
    combo: number;
    state: FighterActionState;
    lastMove: string;
  };
  p2: {
    name: string;
    hp: number;
    trailHp: number;
    maxHp: number;
    wins: number;
    combo: number;
    state: FighterActionState;
    lastMove: string;
  };
  winnerSlot: 0 | 1 | -1;
}

interface ReplayFighterSnap {
  x: number;
  y: number;
  z: number;
  facingYaw: number;
  state: FighterActionState;
  stateFrame: number;
  moveId: MoveId | null;
  moveFrame: number;
  hitstunLow: boolean;
  postThrowDown: boolean;
  airLandBounce: boolean;
  getupKind?: GetupKind;
  ringoutKind?: 'fwd' | 'back' | 'downFwd' | 'downBack' | 'air' | 'landStand';
  jumpAttackKind?: 'short' | 'shortBack' | 'highRise' | 'highFwd' | 'highBack' | 'highMid' | 'highLow';
  p1IsFar?: boolean;
  guardBlockClipId?: number;
  guardBlockFrames?: number;
  guardBlockTotal?: number;
  throwAttackerId?: string;
  activeThrowSlot?: ThrowSlotId;
  victoryVariant: 0 | 1 | 2;
  hatKnockedOff: boolean;
}

export interface ReplayFrame {
  p1: ReplayFighterSnap;
  p2: ReplayFighterSnap;
  cameraShake: number;
  sfx: CombatSfxEvent[];
}

export interface CombatRenderFrame {
  p1: FighterState;
  p2: FighterState;
  phase: MatchPhase;
  cameraShake: number;
  replayProgress: number;
  replayWinnerSlot: 0 | 1 | -1;
  introProgress?: number;
  roundNumber?: number;
}

// Authentic 1993 Virtua Fighter 1 physics tuning (60 Hz fixed timestep)
const DT = 1 / 60;
const VF1_GRAVITY = -14.8; // Jump gravity (tuned to VF1_JUMP_VY = 7.5)
// Exact V60 0xFE01F9 (40B200 = #3C32675B = 0.0108889 m/frame30² -> * 900 = -9.80001 m/s²) for hit launches/juggles!
const VF1_V60_GRAVITY = -9.80001;
// Authentic 1993 VF1 V60 0xFEAF10..0xFEAF64 + 0xFEC146 Short Hop vs High Jump vertical velocities:
//   - Short Hop (↑ released < 6f@60Hz / 66E-1): peak ~0.73m, ~38f@60Hz (~19f@30Hz)
//   - High Jump (↑ held >= 6f@60Hz):            peak ~1.90m (Kage 2.35m), ~61f@60Hz (Kage ~68f)
const VF1_SHORT_JUMP_VY = 4.65;
const VF1_JUMP_VY = 7.5;
const VF1_KAGE_HIGH_JUMP_VY = 8.35;
// Exact V60 ROM-measured native walk speeds (|rootZDelta| / frames * 30Hz, 1.0x unscaled!):
//   walkFwd (268[R17]): Akira 1.18, Pai 1.37, Lau 1.18, Wolf 0.85, Jeffry 0.89, Kage 1.30, Sarah 1.37, Jacky 1.26, Dural 0.78 m/s
//   walkBack (124[R17]): B1#32 (Akira/Pai/Lau/Wolf/Kage/Dural) = 0.45..0.52 m/s, B1#214 (Sarah/Jacky) = 0.84 m/s, B1#229 (Jeffry) = 0.45 m/s
const ROM_WALK_SCALE = 1.0;
const V60_WALK_SPEEDS: Record<string, [number, number]> = {
  akira:  [1.18 * ROM_WALK_SCALE, 0.50 * ROM_WALK_SCALE],
  pai:    [1.37 * ROM_WALK_SCALE, 0.55 * ROM_WALK_SCALE],
  lau:    [1.18 * ROM_WALK_SCALE, 0.50 * ROM_WALK_SCALE],
  wolf:   [0.85 * ROM_WALK_SCALE, 0.45 * ROM_WALK_SCALE],
  jeffry: [0.89 * ROM_WALK_SCALE, 0.45 * ROM_WALK_SCALE],
  kage:   [1.30 * ROM_WALK_SCALE, 0.52 * ROM_WALK_SCALE],
  sarah:  [1.37 * ROM_WALK_SCALE, 0.84 * ROM_WALK_SCALE],
  jacky:  [1.26 * ROM_WALK_SCALE, 0.84 * ROM_WALK_SCALE],
  dural:  [0.78 * ROM_WALK_SCALE, 0.45 * ROM_WALK_SCALE],
};
const DASH_FWD_SPEED = 5.4;
const DASH_RUN_SPEED = 5.6;
const BACKSTEP_SPEED = 3.6;
function getRomWalkSpeeds(fighterId: string): [number, number] {
  const base = fighterId.replace(/-2p$/, '');
  const key = base.startsWith('akira') ? 'akira' : base;
  return V60_WALK_SPEEDS[key] ?? V60_WALK_SPEEDS.akira;
}
// Exact V60 0xFD2E8F -> 66[R13] per-fighter body mass (kg) used by 0xFED104..0xFED20E Coulomb friction
const V60_FIGHTER_WEIGHT_KG: Record<string, number> = {
  pai: 50,
  sarah: 55,
  lau: 65,
  kage: 65,
  jacky: 70,
  akira: 75,
  wolf: 95,
  dural: 100,
  jeffry: 110,
};
// V60 0xFED104..0xFED146: decel_30Hz = 1.0 * (9.80001/900) * weight * (1/60) m/frame30
// Converted to m/s²: 9.80001 * weight / 60 = 0.1633335 * weight (m/s²), applied linearly per 60Hz tick!
const V60_FRICTION_DECEL_PER_KG = (9.80001 / 60) * DT;

function getV60FighterWeight(fighterId: string): number {
  const base = fighterId.replace(/-2p$/, '');
  const key = base.startsWith('akira') ? 'akira' : base;
  return V60_FIGHTER_WEIGHT_KG[key] ?? 75;
}

/**
 * Exact 1:1 port of NEC V60 0xFED190..0xFED20E linear Coulomb ground deceleration:
 * speed = hypot(vx, vz); if (speed <= decelStep) vx = vz = 0; else scale by (1 - decelStep/speed).
 */
function applyV60GroundFriction(f: FighterState): void {
  const speed = Math.hypot(f.vx, f.vz);
  if (speed <= 1e-6) {
    f.vx = 0;
    f.vz = 0;
    return;
  }
  const decelStep = getV60FighterWeight(f.fighterId) * V60_FRICTION_DECEL_PER_KG;
  if (speed <= decelStep) {
    f.vx = 0;
    f.vz = 0;
  } else {
    const scale = 1 - decelStep / speed;
    f.vx *= scale;
    f.vz *= scale;
  }
}

/**
 * Exact V60 0xFE9D1B..0xFEA009 Jump Kick tables per fighter:
 * - short     = 0xC0[R17] (short-hop K)
 * - shortBack = 0x250[R17] (short-hop back-jump K / somersault: Sarah B2#612, Jacky B2#614, Kage B2#617)
 * - highRise  = 0x98[R17] (high-jump rising K)
 * - highFwd   = 0xA4[R17] / 0x24C[R17] (high-jump forward/descending K)
 * - highBack  = 0xA8[R17] (high-jump descending ←+K landing back-kick: B1#15, Wolf/Jeffry B2#521)
 */
const V60_JUMP_KICK_SPEC: Record<
  string,
  {
    shortDmg: number;
    shortBackDmg: number;
    hasShortBack: boolean;
    highDmg: number;
    highFwdDmg: number;
    highBackDmg: number;
    highFwdEndsGrounded: boolean;
    hasHighFwd: boolean;
    hasUpKCmd36: boolean;
  }
> = {
  akira:  { shortDmg: 18, shortBackDmg: 18, hasShortBack: false, highDmg: 30, highFwdDmg: 40, highBackDmg: 40, highFwdEndsGrounded: false, hasHighFwd: true,  hasUpKCmd36: false },
  pai:    { shortDmg: 14, shortBackDmg: 14, hasShortBack: false, highDmg: 30, highFwdDmg: 30, highBackDmg: 40, highFwdEndsGrounded: false, hasHighFwd: true,  hasUpKCmd36: false },
  lau:    { shortDmg: 18, shortBackDmg: 18, hasShortBack: false, highDmg: 30, highFwdDmg: 40, highBackDmg: 40, highFwdEndsGrounded: false, hasHighFwd: true,  hasUpKCmd36: false },
  wolf:   { shortDmg: 22, shortBackDmg: 22, hasShortBack: false, highDmg: 36, highFwdDmg: 50, highBackDmg: 48, highFwdEndsGrounded: true,  hasHighFwd: true,  hasUpKCmd36: false },
  jeffry: { shortDmg: 22, shortBackDmg: 22, hasShortBack: false, highDmg: 36, highFwdDmg: 50, highBackDmg: 48, highFwdEndsGrounded: true,  hasHighFwd: true,  hasUpKCmd36: true  },
  kage:   { shortDmg: 14, shortBackDmg: 50, hasShortBack: true,  highDmg: 30, highFwdDmg: 40, highBackDmg: 40, highFwdEndsGrounded: false, hasHighFwd: true,  hasUpKCmd36: false },
  sarah:  { shortDmg: 14, shortBackDmg: 50, hasShortBack: true,  highDmg: 30, highFwdDmg: 40, highBackDmg: 40, highFwdEndsGrounded: false, hasHighFwd: true,  hasUpKCmd36: true  },
  jacky:  { shortDmg: 18, shortBackDmg: 50, hasShortBack: true,  highDmg: 30, highFwdDmg: 40, highBackDmg: 40, highFwdEndsGrounded: false, hasHighFwd: true,  hasUpKCmd36: true  },
  dural:  { shortDmg: 18, shortBackDmg: 18, hasShortBack: false, highDmg: 30, highFwdDmg: 30, highBackDmg: 40, highFwdEndsGrounded: false, hasHighFwd: false, hasUpKCmd36: true  },
};

function getV60JumpKickSpec(fighterId: string) {
  const base = fighterId.replace(/-2p$/, '');
  const key = base.startsWith('akira') ? 'akira' : base;
  return V60_JUMP_KICK_SPEC[key] ?? V60_JUMP_KICK_SPEC.akira;
}

// Authentic 1993 VF1 V60 0xFD8E5D 30-bone body collision sphere table (100% exact ROM coordinates & radii = w5 * 4.5m):
// Verified L/R bone parity against live FighterRig: b3..b7 = R arm (limb 5 = p1), b8..b12 = L arm (limb 6 = p2),
// b14..b21 = R leg (limb 9 = sarah.fk), b22..b29 = L leg (limb 10 = akira.k / sarah.k).
const MIN_SEPARATION = 1.05;
const MIN_SEPARATION_CROUCH = 1.10;
const V60_FD8E5D_SPHERES: ReadonlyArray<
  readonly [keyof FighterRig['joints'], number, number, number, number, 'core' | 'arm' | 'leg']
> = [
  ['torso',     0.24, -0.01, -0.13, 0.124, 'core'], // b0
  ['torso',     0.24, -0.01,  0.13, 0.124, 'core'], // b1
  ['pelvis',    0.03,  0.00, -0.15, 0.128, 'core'], // b2
  ['shoulderR', 0.00,  0.01, -0.01, 0.080, 'arm'],  // b3
  ['shoulderR', 0.19,  0.01, -0.01, 0.060, 'arm'],  // b4
  ['elbowR',    0.02, -0.01,  0.01, 0.080, 'arm'],  // b5
  ['elbowR',    0.16, -0.01,  0.01, 0.060, 'arm'],  // b6
  ['wristR',    0.09, -0.01,  0.00, 0.070, 'arm'],  // b7
  ['shoulderL', 0.00,  0.01,  0.01, 0.080, 'arm'],  // b8
  ['shoulderL', 0.19,  0.01,  0.01, 0.060, 'arm'],  // b9
  ['elbowL',    0.02, -0.01, -0.01, 0.080, 'arm'],  // b10
  ['elbowL',    0.16, -0.01, -0.01, 0.060, 'arm'],  // b11
  ['wristL',    0.09, -0.01,  0.00, 0.070, 'arm'],  // b12
  ['head',      0.03,  0.01,  0.00, 0.130, 'core'], // b13
  ['hipR',      0.04, -0.01,  0.00, 0.124, 'leg'],  // b14
  ['hipR',      0.23, -0.03, -0.01, 0.117, 'leg'],  // b15
  ['hipR',      0.41, -0.03, -0.01, 0.105, 'leg'],  // b16
  ['kneeR',     0.06, -0.01, -0.01, 0.115, 'leg'],  // b17
  ['kneeR',     0.24, -0.01,  0.00, 0.095, 'leg'],  // b18
  ['kneeR',     0.38, -0.01,  0.00, 0.085, 'leg'],  // b19
  ['ankleR',    0.00, -0.06, -0.03, 0.080, 'leg'],  // b20 (MotionRoot -Z = toes!)
  ['ankleR',    0.00, -0.08, -0.19, 0.069, 'leg'],  // b21 (MotionRoot -Z = toes!)
  ['hipL',      0.04, -0.01,  0.00, 0.124, 'leg'],  // b22
  ['hipL',      0.23, -0.03,  0.01, 0.117, 'leg'],  // b23
  ['hipL',      0.41, -0.03,  0.01, 0.105, 'leg'],  // b24
  ['kneeL',     0.06, -0.01,  0.01, 0.115, 'leg'],  // b25
  ['kneeL',     0.24, -0.01,  0.00, 0.095, 'leg'],  // b26
  ['kneeL',     0.38, -0.01,  0.00, 0.085, 'leg'],  // b27
  ['ankleL',    0.00, -0.06, -0.03, 0.080, 'leg'],  // b28 (MotionRoot -Z = toes!)
  ['ankleL',    0.00, -0.08, -0.19, 0.069, 'leg'],  // b29 (MotionRoot -Z = toes!)
];
// Exact V60 0xFD933E attack limb index (65C[R19]) -> striking sphere indices (0..29)
const V60_FD933E_LIMBS: Readonly<Record<number, readonly number[]>> = {
  0: [],
  1: [3, 4],
  2: [8, 9],
  3: [5, 6],
  4: [10, 11],
  5: [7, 5, 6],
  6: [12, 10, 11],
  7: [17, 18, 19],
  8: [25, 26, 27],
  9: [17, 18, 19, 20, 21],
  10: [25, 26, 27, 28, 29],
  11: [20, 21],
  12: [28, 29],
  13: [7, 12],
  14: [14, 15, 16, 17, 18, 19, 20, 21],
  15: [22, 23, 24, 25, 26, 27, 28, 29],
  16: [0, 1],
  17: [2],
  18: [13],
  19: [0, 1, 2],
  20: [0, 1, 13],
  21: [20, 21, 28, 29],
  22: [3, 4, 5, 6],
  23: [8, 9, 10, 11],
  24: [0, 1, 3, 4, 5, 6],
  25: [0, 1, 8, 9, 10, 11],
  26: [3, 4, 5, 6, 7],
  27: [8, 9, 10, 11, 12],
  28: [20, 21, 28, 29, 17, 18, 19, 25, 26, 27],
};
// Exact V60 0xFFC446 knockback/launch table (indexed by 1713[R19]): [R4_elevation_turns, R15_scale]
const V60_FFC446_KB: ReadonlyArray<readonly [number, number]> = [
  [8192,  1.0], // idx=0: 45.0° standard launch/knockdown
  [12288, 1.5], // idx=1: 67.5° high vertical launcher (short horizontal distance!)
  [8192,  0.6], // idx=2: 45.0° reduced knockback (e.g. Akira dfP)
  [9216,  0.8], // idx=3: 50.6° medium launch (e.g. Akira dashP)
];
// Exact V60 0xFD8D19 reaction index -> Bank 1 guard-block clip ID (slot 2/3)
const V60_FD8D19_GUARD_CLIP: Readonly<Record<number, number>> = {
  1: 170, 3: 166, 5: 176, 6: 173, 7: 170, 8: 172, 9: 188,
  10: 168, 13: 174, 14: 175, 15: 173, 16: 173, 17: 173, 20: 173, 21: 173, 22: 173,
};
const _colPosTmp = new THREE.Vector3();
const _sPos1 = new Float32Array(90);
const _sPos2 = new Float32Array(90);
const _sSkip1 = new Uint8Array(30);
const _sSkip2 = new Uint8Array(30);
// Exact outer ground level flush with the bottom of Bank 0's 0.50m raised ring pedestal!
// V60 Bank 1 wakeup script durations (b[4] @ 30Hz -> 2x ticks @ 60Hz)
const V60_WAKEUP_DUR_60HZ: Record<GetupKind, number> = {
  normal: 30 * 2,    // B1#27
  rollFwd: 40 * 2,   // B1#136
  rollBack: 30 * 2,  // B1#128
  rollLeft: 35 * 2,  // B1#93
  rollRight: 35 * 2, // B1#92
  midKick: 36 * 2,   // B1#119
  lowKick: 36 * 2,   // B1#115
};
// V60 ff0d59 (epr-16080/16081): mov.w #BF000000, 5011FB -> exact outer arena floor height = -0.50m
const OUTER_GROUND_Y = -0.50;
const MAX_HP = 160;
const ROUND_TIME_FRAMES = 30 * 60; // Classic VF1 30-second arcade timer!
const DEFAULT_ROUNDS_TO_WIN = 2;

// Scratch vectors for zero-allocation 3D collision tests (V60 0xFFB2A2 TGP #24000000 segment-segment distance)
const _limbPos = new THREE.Vector3();
const _hurtHead = new THREE.Vector3();
const _hurtTorso = new THREE.Vector3();
const _hurtPelvis = new THREE.Vector3();
const _capBase = new THREE.Vector3();
const _capTip = new THREE.Vector3();
const _segB0 = new THREE.Vector3();
const _segB1 = new THREE.Vector3();
const _segD1 = new THREE.Vector3();
const _segD2 = new THREE.Vector3();
const _segR = new THREE.Vector3();
const _segC1 = new THREE.Vector3();
const _segC2 = new THREE.Vector3();

type RigJointKey = keyof FighterRig['joints'];

// Exact V60 0xFFB500 (`mov.w #9000, R0; test1 R17, R0`) defender non-foot hurt segments
const V60_DOWN_DEF_SEGMENTS: ReadonlyArray<readonly [RigJointKey, RigJointKey]> = [
  ['pelvis', 'torso'],
  ['torso', 'head'],
  ['pelvis', 'kneeL'],
  ['pelvis', 'kneeR'],
  ['shoulderL', 'elbowL'],
  ['shoulderR', 'elbowR'],
];

// Exact V60 0xFD933E striking limb segments per romMoveData.limb ID (accounting for rig L/R arm mirror on 5/6)
const V60_STRIKE_SEG_L5: ReadonlyArray<readonly [RigJointKey, RigJointKey]> = [['elbowR', 'wristR']];
const V60_STRIKE_SEG_L6: ReadonlyArray<readonly [RigJointKey, RigJointKey]> = [['elbowL', 'wristL']];
const V60_STRIKE_SEG_L7: ReadonlyArray<readonly [RigJointKey, RigJointKey]> = [['kneeL', 'ankleL']];
const V60_STRIKE_SEG_L20: ReadonlyArray<readonly [RigJointKey, RigJointKey]> = [['pelvis', 'torso']];
const V60_STRIKE_SEG_LEGS: ReadonlyArray<readonly [RigJointKey, RigJointKey]> = [
  ['kneeL', 'ankleL'],
  ['kneeR', 'ankleR'],
];
const V60_STRIKE_SEG_WOLF: ReadonlyArray<readonly [RigJointKey, RigJointKey]> = [
  ['pelvis', 'torso'],
  ['shoulderL', 'elbowL'],
  ['elbowL', 'wristL'],
];

function getV60DownStrikeSegments(
  limb: number
): ReadonlyArray<readonly [RigJointKey, RigJointKey]> {
  switch (limb) {
    case 5:  return V60_STRIKE_SEG_L5;
    case 6:  return V60_STRIKE_SEG_L6;
    case 7:
    case 11: return V60_STRIKE_SEG_L7;
    case 20: return V60_STRIKE_SEG_L20;
    case 21:
    case 28: return V60_STRIKE_SEG_LEGS;
    case 24: return V60_STRIKE_SEG_WOLF;
    default: return V60_STRIKE_SEG_LEGS;
  }
}

/** Zero-allocation exact 3D segment-to-segment minimum distance (Model 1 TGP #24000000 @ 0xFFB2B2). */
function distSegSeg3D(
  p1: THREE.Vector3,
  q1: THREE.Vector3,
  p2: THREE.Vector3,
  q2: THREE.Vector3
): number {
  _segD1.subVectors(q1, p1);
  _segD2.subVectors(q2, p2);
  _segR.subVectors(p1, p2);
  const a = _segD1.dot(_segD1);
  const e = _segD2.dot(_segD2);
  const f = _segD2.dot(_segR);
  let s = 0;
  let t = 0;
  if (a <= 1e-8 && e <= 1e-8) return p1.distanceTo(p2);
  if (a <= 1e-8) {
    t = Math.max(0, Math.min(1, f / e));
  } else {
    const c = _segD1.dot(_segR);
    if (e <= 1e-8) {
      s = Math.max(0, Math.min(1, -c / a));
    } else {
      const b = _segD1.dot(_segD2);
      const denom = a * e - b * b;
      s = denom !== 0 ? Math.max(0, Math.min(1, (b * f - c * e) / denom)) : 0;
      t = (b * s + f) / e;
      if (t < 0) {
        t = 0;
        s = Math.max(0, Math.min(1, -c / a));
      } else if (t > 1) {
        t = 1;
        s = Math.max(0, Math.min(1, (b - c) / a));
      }
    }
  }
  _segC1.copy(p1).addScaledVector(_segD1, s);
  _segC2.copy(p2).addScaledVector(_segD2, t);
  return _segC1.distanceTo(_segC2);
}

function createFighter(slot: 0 | 1, name: string, fighterId: string): FighterState {
  return {
    slot,
    fighterId,
    name,
    x: slot === 0 ? -1.22 : 1.22,
    y: 0,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    facingYaw: slot === 0 ? Math.PI * 0.5 : -Math.PI * 0.5,
    hp: MAX_HP,
    maxHp: MAX_HP,
    trailHp: MAX_HP,
    wins: 0,
    state: 'idle',
    stateFrame: 0,
    moveId: null,
    moveFrame: 0,
    moveHasHit: false,
    moveWhooshPlayed: false,
    moveHitCount: 0,
    guardBlockClipId: 0,
    guardBlockFrames: 0,
    guardBlockTotal: 0,
    bufferedChain: null,
    nextBufferedChain: null,
    stunFrames: 0,
    hitstunLow: false,
    juggleCount: 0,
    pendingFallDamage: 0,
    comboCount: 0,
    comboTimer: 0,
    invulnFrames: 0,
    downHitTaken: false,
    pounceStepX: 0,
    pounceStepZ: 0,
    pounceHitFrame60: 0,
    pounceIsHigh: false,
    pounceTargetOffDeck: false,
    pounceGravity: 0,
    pounceLandedAtFrame: 0,
    pounceHold66F: 18,
    pounceImpact670: 19,
    jumpDur60: 0,
    downHitReactFrames: 0,
    postThrowDown: false,
    airLandBounce: false,
    hatKnockedOff: false,
    hatKnockImpulse: null,
    getupKind: 'normal',
    getupHasHit: false,
    queuedGetup: null,
    getupMashCount: 0,
    kdLieTimer60: -1,
    kdChoiceTimer60: 0,
    victoryVariant: 0,
    lastMoveLabel: '',
  };
}

export class Vf1CombatEngine {
  public p1: FighterState;
  public p2: FighterState;
  public phase: MatchPhase = 'intro';
  public phaseFrame = 0;
  public roundNumber = 1;
  /** Configurable win rounds (V60 DIP switch: 1..5 rounds to win, default 2) */
  public roundsToWin = DEFAULT_ROUNDS_TO_WIN;
  public timerFrames = ROUND_TIME_FRAMES;
  /** 0 = unlimited (∞); otherwise 60Hz frames per round (default 30s = 1800) */
  public roundTimeLimitFrames = ROUND_TIME_FRAMES;
  public ringHalfOverride: number | null = null;
  public ringOutDisabledByUser = false;
  public hitstopFrames = 0;
  public slowMoCounter = 0;
  public ringHalfExtent = 5.72;
  /** Visual & physical solid stone ring deck outer edge (Model1Viewer: 4.02m * scaleXZ -> 4.02 / 6.03 / 8.04m, V60 501276) */
  public ringDeckHalfExtent = 6.03;
  public ringOutEnabled = true;
  public difficulty: CpuDifficulty = 'normal';
  /** When true (during Run-All Auto-Test), keep knocked-down 2P lying on the floor for ~4 seconds so down attacks can be clearly verified! */
  public autoTestLongDown = false;

  public bannerTitle = 'ROUND 1';
  public bannerSub = 'READY';
  public calloutP1 = '';
  public calloutP2 = '';
  public calloutTimerP1 = 0;
  public calloutTimerP2 = 0;
  public winnerSlot: 0 | 1 | -1 = -1;
  /** Active synchronized Sega AM2 paired ROM throw (attacker throw_exec + defender thrown) */
  private activeThrow: {
    attackerSlot: 0 | 1;
    defenderSlot: 0 | 1;
    attackerId: string;
    throwSlot: ThrowSlotId;
    originX: number;
    originZ: number;
    yaw: number;
    frame: number;
    duration60: number;
    slam60: number;
    slamDone: boolean;
    impactIsStrike: boolean;
    defEndsStanding: boolean;
    extraHit60: number;
    extraHitDone: boolean;
    atkEnd: [number, number];
    defEnd: [number, number];
    defEndKdYawOffset: number;
    atkEndKdYawOffset: number;
    atkEndsGrounded: boolean;
    atkFree60: number;
    damage: number;
    atkClip?: DecodedRomMotion;
    defClip?: DecodedRomMotion;
    firstOutSlot: -1 | 0 | 1;
    /** Live V60 0xFED2D0..0xFED4DF vertical drop velocity when attacker/defender crosses solid ringDeckHalfExtent */
    atkDropVy: number;
    defDropVy: number;
    atkTouchedOuter: boolean;
    defTouchedOuter: boolean;
  } | null = null;
  private motionCatalog: RomMotionCatalog | null = null;
  public cameraShake = 0;
  // Rolling directional & Akira command input histories (60Hz frames remaining)
  private recentBackFrames: [number, number] = [0, 0];
  private recentDownFrames: [number, number] = [0, 0];
  private recentDownBackFrames: [number, number] = [0, 0];
  private crouchHoldFrames: [number, number] = [0, 0];
  private risingFromCrouchFrames: [number, number] = [0, 0];
  private akiraKneeArmFrames: [number, number] = [0, 0];
  private recentDashBackFrames: [number, number] = [0, 0];
  private recentDashFwdFrames: [number, number] = [0, 0];
  private upHoldFrames: [number, number] = [0, 0];
  private recoveryInputBuf: [
    { p: boolean; k: boolean; thr: boolean; pk: boolean; kg: boolean; dashFwd: boolean; backstep: boolean; ttl: number },
    { p: boolean; k: boolean; thr: boolean; pk: boolean; kg: boolean; dashFwd: boolean; backstep: boolean; ttl: number }
  ] = [
    { p: false, k: false, thr: false, pk: false, kg: false, dashFwd: false, backstep: false, ttl: 0 },
    { p: false, k: false, thr: false, pk: false, kg: false, dashFwd: false, backstep: false, ttl: 0 },
  ];
  private frameSfxStartIdx = 0;
  private pendingLandingBackKick: [boolean, boolean] = [false, false];
  /** V60 -80[R25] bits #1/#2 (clean hit -> 0.5x pushbox) vs bit #C (guard -> 1.0x pushbox) */
  private tickContactKind: 'none' | 'hit' | 'guard' = 'none';

  public sfxQueue: CombatSfxEvent[] = [];
  public sparkQueue: HitSparkEvent[] = [];

  // Per-slot CPU AI internal timer & multi-frame command macro queues (prevents P1/P2 CPU clobbering in Debug/Spectate!)
  private aiDecisionCooldown: [number, number] = [0, 0];
  private aiAction: ['idle' | 'approach' | 'retreat' | 'guard' | 'crouch_guard', 'idle' | 'approach' | 'retreat' | 'guard' | 'crouch_guard'] = ['idle', 'idle'];
  private aiActionTimer: [number, number] = [0, 0];
  private aiMacroQueue: [Array<Partial<FighterInput>>, Array<Partial<FighterInput>>] = [[], []];
  private aiInput: FighterInput = createEmptyInput();
  private dummyInput: FighterInput = createEmptyInput();

  private roundWinnerSlot: 0 | 1 | -1 = -1;
  private roundVictoryTriggered = false;
  private victoryVoiceEmitted = false;
  private postKoActionEndFrame = 0;
  private roundEndCause: 'ko' | 'ringout' | 'timeover' = 'ko';

  /** Authentic 1993 VF1 Post-Round Slow-Motion Instant Replay state (zero-GC scratch render states) */
  public replayEnabled = true;
  private replayRing: ReplayFrame[] = [];
  private replayClip: ReplayFrame[] = [];
  private replaySubTick = 0;
  private replayDone = false;
  private replayP1: FighterState;
  private replayP2: FighterState;

  constructor(p1Name = 'AKIRA', p2Name = 'DURAL') {
    this.p1 = createFighter(0, p1Name, 'akira');
    this.p2 = createFighter(1, p2Name, 'dural');
    this.replayP1 = createFighter(0, p1Name, 'akira');
    this.replayP2 = createFighter(1, p2Name, 'dural');
    this.resetMatch(p1Name, p2Name, 'akira', 'dural');
  }

  public setRingBounds(hasStageRing: boolean): void {
    if (this.ringOutDisabledByUser) {
      this.ringOutEnabled = false;
      this.ringHalfExtent = 8.0;
      this.ringDeckHalfExtent = 8.31;
    } else if (this.ringHalfOverride !== null) {
      this.ringOutEnabled = hasStageRing;
      this.ringHalfExtent = this.ringHalfOverride;
      this.ringDeckHalfExtent =
        this.ringHalfOverride === 3.72
          ? 4.02
          : this.ringHalfOverride === 5.72
            ? 6.03
            : this.ringHalfOverride === 7.72
              ? 8.04
              : Number((this.ringHalfOverride + 0.31).toFixed(2));
    } else {
      this.ringOutEnabled = hasStageRing;
      this.ringHalfExtent = hasStageRing ? 5.72 : 6.5;
      this.ringDeckHalfExtent = hasStageRing ? 6.03 : 6.81;
    }
  }

  public setRoundTimeLimit(seconds: number): void {
    this.roundTimeLimitFrames = seconds <= 0 ? 0 : Math.round(seconds * 60);
    if (this.phase === 'fighting' || this.phase === 'intro') {
      this.timerFrames = this.roundTimeLimitFrames;
    }
  }

  public setRoundsToWin(rounds: number): void {
    this.roundsToWin = Math.max(1, Math.min(5, Math.round(rounds)));
  }

  public setRingSizeMode(mode: '8' | '12' | '13' | '14' | '15' | '16' | 'inf', hasStageRing = true): void {
    if (mode === 'inf') {
      this.ringOutDisabledByUser = true;
      this.ringHalfOverride = 8.0;
      this.ringOutEnabled = false;
      this.ringHalfExtent = 8.0;
      this.ringDeckHalfExtent = 8.31;
    } else {
      this.ringOutDisabledByUser = false;
      // Authentic V60 0xFCC9F6 ring sizes (12m/13m/14m/15m) + 8m/16m presets;
      // ringDeckHalfExtent matches visual 4.02m * (meters / 8), ringHalfExtent = deck - 0.31m!
      const meters = Number(mode) || 12;
      const deckHalf = Number(((4.02 * meters) / 8).toFixed(2));
      const half =
        mode === '8'
          ? 3.72
          : mode === '12'
            ? 5.72
            : mode === '16'
              ? 7.72
              : Number((deckHalf - 0.31).toFixed(2));
      this.ringHalfOverride = half;
      this.ringOutEnabled = hasStageRing;
      this.ringHalfExtent = half;
      this.ringDeckHalfExtent = deckHalf;
    }
  }

  /** Export a shallow copy of the most recent recorded round replay clip (used by Arcade Clear Ending!) */
  public getLastReplayClip(): ReplayFrame[] {
    if (this.replayClip.length >= 16) return this.replayClip.slice();
    const clipLen = Math.min(180, this.replayRing.length);
    return clipLen >= 16 ? this.replayRing.slice(this.replayRing.length - clipLen) : [];
  }

  /** Load a recorded stage replay clip for Arcade Clear Ending playback */
  public startEndingReplayClip(
    clip: ReplayFrame[],
    p1Name: string,
    p2Name: string,
    p1Id: string,
    p2Id: string
  ): void {
    this.p1.name = p1Name;
    this.p2.name = p2Name;
    this.p1.fighterId = p1Id;
    this.p2.fighterId = p2Id;
    this.replayClip = clip.slice();
    this.replaySubTick = 0;
    this.replayDone = false;
    this.roundWinnerSlot = 0;
    this.phase = 'replay';
    this.phaseFrame = 0;
    this.bannerTitle = '';
    this.bannerSub = '';
  }

  /** Advance ending replay by one 60Hz tick; returns true when clip finished */
  public stepEndingReplay(): boolean {
    if (this.replayClip.length === 0) return true;
    this.replaySubTick++;
    return this.replaySubTick >= this.replayClip.length + 18;
  }

  /** Exact V60 floor elevation at world (x, z): 0 on the stone ring deck, OUTER_GROUND_Y (-0.50m) off-deck! */
  private getFloorYAt(x: number, z: number): number {
    return this.ringOutEnabled &&
      (Math.abs(x) > this.ringDeckHalfExtent || Math.abs(z) > this.ringDeckHalfExtent)
      ? OUTER_GROUND_Y
      : 0;
  }

  public setDifficulty(diff: CpuDifficulty): void {
    this.difficulty = diff;
  }

  public setMotionCatalog(catalog: RomMotionCatalog | null): void {
    this.motionCatalog = catalog;
  }

  public abortActiveThrow(): void {
    this.activeThrow = null;
    this.p1.activeThrowSlot = undefined;
    this.p2.activeThrowSlot = undefined;
    this.recentBackFrames = [0, 0];
    this.recentDownFrames = [0, 0];
  }

  public resetMatch(p1Name?: string, p2Name?: string, p1Id?: string, p2Id?: string): void {
    if (p1Name) this.p1.name = p1Name;
    if (p2Name) this.p2.name = p2Name;
    if (p1Id) this.p1.fighterId = p1Id;
    if (p2Id) this.p2.fighterId = p2Id;
    this.p1.wins = 0;
    this.p2.wins = 0;
    this.roundNumber = 1;
    this.winnerSlot = -1;
    this.startRound();
  }

  public startRound(): void {
    const resetF = (f: FighterState, slot: 0 | 1) => {
      // Exact V60 round-start separation (~2.46m -> 3.4635 + 2.46 * 0.7742 = 5.368m matching 0xFF0EFA!)
      f.x = slot === 0 ? -1.23 : 1.23;
      f.y = 0;
      f.z = 0;
      f.vx = 0;
      f.vy = 0;
      f.vz = 0;
      f.facingYaw = slot === 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      f.hp = MAX_HP;
      f.trailHp = MAX_HP;
      f.state = 'idle';
      f.stateFrame = 0;
      f.moveId = null;
      f.moveFrame = 0;
      f.moveHasHit = false;
      f.moveHitCount = 0;
      f.guardBlockClipId = 0;
      f.guardBlockFrames = 0;
      f.guardBlockTotal = 0;
      f.bufferedChain = null;
      f.nextBufferedChain = null;
      f.stunFrames = 0;
      f.hitstunLow = false;
      f.juggleCount = 0;
      f.pendingFallDamage = 0;
      f.comboCount = 0;
      f.comboTimer = 0;
      f.invulnFrames = 0;
      f.downHitTaken = false;
      f.downHitReactFrames = 0;
      f.postThrowDown = false;
      f.airLandBounce = false;
      f.hatKnockedOff = false;
      f.hatKnockImpulse = null;
      f.getupKind = 'normal';
      f.getupHasHit = false;
      f.queuedGetup = null;
      f.getupMashCount = 0;
      f.kdLieTimer60 = -1;
      f.kdChoiceTimer60 = 0;
      f.directRomMotion = undefined;
      f.lastMoveLabel = '';
    };
    resetF(this.p1, 0);
    resetF(this.p2, 1);

    this.phase = 'intro';
    this.phaseFrame = 0;
    this.roundWinnerSlot = -1;
    this.roundVictoryTriggered = false;
    this.victoryVoiceEmitted = false;
    this.postKoActionEndFrame = 0;
    this.roundEndCause = 'ko';
    this.replayRing.length = 0;
    this.replayClip.length = 0;
    this.replaySubTick = 0;
    this.replayDone = false;
    this.timerFrames = this.roundTimeLimitFrames;
    this.hitstopFrames = 0;
    this.slowMoCounter = 0;
    this.aiDecisionCooldown = [0, 0];
    this.aiAction = ['idle', 'idle'];
    this.aiActionTimer = [0, 0];
    this.aiMacroQueue[0].length = 0;
    this.aiMacroQueue[1].length = 0;
    this.activeThrow = null;
    this.p1.throwAttackerId = undefined;
    this.p2.throwAttackerId = undefined;
    this.recentBackFrames = [0, 0];
    this.recentDownFrames = [0, 0];
    this.recentDownBackFrames = [0, 0];
    this.crouchHoldFrames = [0, 0];
    this.risingFromCrouchFrames = [0, 0];
    this.akiraKneeArmFrames = [0, 0];
    this.recentDashBackFrames = [0, 0];
    this.recentDashFwdFrames = [0, 0];
    this.upHoldFrames = [0, 0];
    this.pendingLandingBackKick = [false, false];
    this.clearRecoveryEdges(0);
    this.clearRecoveryEdges(1);
    this.bannerTitle = `SET ${this.roundNumber}`;
    this.bannerSub = '';
    this.calloutP1 = '';
    this.calloutP2 = '';
    this.calloutTimerP1 = 0;
    this.calloutTimerP2 = 0;
    this.cameraShake = 0;
    this.sfxQueue.push({ kind: 'roundStart', roundNumber: this.roundNumber });
  }

  public consumeSfx(): CombatSfxEvent[] {
    if (this.sfxQueue.length === 0) return [];
    const out = this.sfxQueue.slice();
    this.sfxQueue.length = 0;
    return out;
  }

  public consumeSparks(): HitSparkEvent[] {
    if (this.sparkQueue.length === 0) return [];
    const out = this.sparkQueue.slice();
    this.sparkQueue.length = 0;
    return out;
  }

  /**
   * Advance the deterministic 60 Hz VF1 combat simulation by 1 frame.
   */
  public step(
    p1Input: FighterInput,
    p2HumanInput: FighterInput | null,
    p1Rig: FighterRig | null,
    p2Rig: FighterRig | null
  ): void {
    this.frameSfxStartIdx = this.sfxQueue.length;
    // Decay camera shake and damage trail bars every frame
    this.cameraShake *= 0.84;
    if (this.cameraShake < 0.002) this.cameraShake = 0;

    for (const f of [this.p1, this.p2]) {
      if (f.trailHp > f.hp) {
        f.trailHp = Math.max(f.hp, f.trailHp - 1.15);
      } else {
        f.trailHp = f.hp;
      }
      if (f.comboTimer > 0) {
        f.comboTimer--;
        if (f.comboTimer === 0) f.comboCount = 0;
      }
      if (f.invulnFrames > 0) f.invulnFrames--;
    }

    if (this.calloutTimerP1 > 0 && --this.calloutTimerP1 === 0) this.calloutP1 = '';
    if (this.calloutTimerP2 > 0 && --this.calloutTimerP2 === 0) this.calloutP2 = '';

    // Impact Hitstop freeze (only during active fighting, NEVER on K.O. / round_end!)
    // CRITICAL: Still buffer combo P/K presses during hitstop so rhythm inputs (e.g. Pai/Sarah/Lau/Kage P-P-P-K)
    // are NEVER dropped or delayed right before the combo finisher!
    if (this.phase === 'fighting' && this.hitstopFrames > 0) {
      this.bufferComboInput(this.p1, p1Input);
      if (this.difficulty === 'human') {
        this.bufferComboInput(this.p2, p2HumanInput);
      }
      this.hitstopFrames--;
      return;
    }

    this.phaseFrame++;

    if (this.phase === 'intro') {
      // Exact 1993 NEC V60 round-start announcer & display sequence (30Hz ticks x2 = 60Hz frames):
      //   f0   (0.000s): 0xFF8F30 -> "SET <N>" + Announcer "FIGHT" (#184), 0xFDA52D wait = 0x0D (13f@30Hz = 26f@60Hz)
      //   f26  (0.433s): 0xFF8F9A -> Announcer "ONE/TWO/..." (#185+), 0xFDA535 wait = 0x11 (17f@30Hz) + 1f = 36f@60Hz
      //   f62  (1.033s): 0xFE2005 -> "SET <N> + READY" + Announcer "READY!" (#183), 0xFE2025 timer #14 (20f@30Hz) + state/queue = 48f@60Hz (800ms)
      //   f110 (1.833s): 0xFE2109 -> Clears SET & READY immediately + Announcer "GO!" (#206) + unlocks fighter controls!
      if (this.phaseFrame === 26) {
        this.sfxQueue.push({ kind: 'roundNumber', roundNumber: this.roundNumber });
      } else if (this.phaseFrame === 62) {
        this.bannerTitle = `SET ${this.roundNumber}`;
        this.bannerSub = 'READY';
        this.sfxQueue.push({ kind: 'roundReady' });
      } else if (this.phaseFrame === 110) {
        this.bannerTitle = '';
        this.bannerSub = '';
        this.sfxQueue.push({ kind: 'roundGo' });
      } else if (this.phaseFrame >= 118) {
        this.phase = 'fighting';
        this.phaseFrame = 0;
        this.bannerTitle = '';
        this.bannerSub = '';
      }
      this.updateFacing(this.p1, this.p2);
      this.updateFacing(this.p2, this.p1);
      return;
    }

    if (this.phase === 'replay') {
      if (this.replayClip.length === 0) {
        this.replayDone = true;
        this.phase = 'round_end';
        this.phaseFrame = 86;
        this.bannerTitle = '';
        this.bannerSub = '';
        return;
      }
      // Allow player to skip Instant Replay cleanly after 18 frames (0.30s) via any action button!
      const skipPressed =
        this.phaseFrame >= 18 &&
        (p1Input.pPressed ||
          p1Input.kPressed ||
          p1Input.gPressed ||
          p1Input.throwPressed ||
          (p2HumanInput !== null &&
            (p2HumanInput.pPressed ||
              p2HumanInput.kPressed ||
              p2HumanInput.gPressed ||
              p2HumanInput.throwPressed)));

      // Authentic 1993 VF1 Arcade Instant Replay plays at 1.0x normal speed (NOT slow-motion!),
      // followed by a brief 16-frame hold on the final frame before cutting to the Winner's Victory Pose!
      const maxTicks = Math.max(0, this.replayClip.length - 1) + 16;
      if (skipPressed || this.replaySubTick >= maxTicks) {
        this.replayDone = true;
        this.phase = 'round_end';
        this.phaseFrame = 86;
        this.bannerTitle = '';
        this.bannerSub = '';
        return;
      }

      // Emit recorded combat audio events (whoosh, hits, slams, mat thuds, KO) on every replay tick!
      if (this.replaySubTick < this.replayClip.length) {
        const recSfx = this.replayClip[this.replaySubTick].sfx;
        if (recSfx && recSfx.length > 0) {
          for (let i = 0; i < recSfx.length; i++) {
            this.sfxQueue.push(recSfx[i]);
          }
        }
      }

      this.replaySubTick++;
      return;
    }

    if (this.phase === 'round_end') {
      // V60 0xFE975C: Only the KO'd fighter (bit 0x1B) loses control!
      // During the post-KO window before Replay/Victory starts, the WINNER can still walk, jump,
      // and land authentic arcade post-KO follow-up attacks / pounces (追い討ち)!
      if (this.activeThrow) {
        this.stepActiveThrow();
      } else if (
        (this.roundEndCause === 'ko' || this.roundEndCause === 'ringout') &&
        !this.roundVictoryTriggered &&
        !this.replayDone &&
        this.roundWinnerSlot !== -1
      ) {
        const winner = this.roundWinnerSlot === 0 ? this.p1 : this.p2;
        const loser = this.roundWinnerSlot === 0 ? this.p2 : this.p1;
        const winnerRig = this.roundWinnerSlot === 0 ? p1Rig : p2Rig;
        const loserRig = this.roundWinnerSlot === 0 ? p2Rig : p1Rig;
        const winnerInp =
          this.roundWinnerSlot === 0
            ? p1Input
            : this.difficulty === 'human' && p2HumanInput
              ? p2HumanInput
              : createEmptyInput();
        if (winner.state !== 'ringout') {
          this.updateFacing(winner, loser);
          this.stepFighter(winner, loser, winnerInp);
        } else {
          this.stepFighterPhysicsOnly(winner);
        }
        this.stepFighterPhysicsOnly(loser);
        this.resolveBodyCollision();
        this.checkAttackHit(winner, loser, winnerRig, loserRig);
      } else {
        this.stepFighterPhysicsOnly(this.p1);
        this.stepFighterPhysicsOnly(this.p2);
      }

      // Record ALL post-KO / Ring-Out frames continuously until Replay cuts (NEVER stop at phaseFrame <= 80!),
      // so post-KO / post-RingOut down attacks / combos running past 80f are captured completely from start to finish!
      if (!this.replayDone && this.roundEndCause !== 'timeover') {
        this.recordReplayFrame();
      }

      // Authentic 1993 Sega Model 1 Post-Round Instant Replay cut (V60 0xFE3097..0xFE30AA):
      // Wait for any in-progress post-KO / post-RingOut attack / pounce / jump / throw to COMPLETE + 18f follow-through
      // (up to 210f = 3.5s ceiling) so Replay NEVER cuts off a down attack mid-move!
      const rw = this.roundWinnerSlot === 0 ? this.p1 : this.roundWinnerSlot === 1 ? this.p2 : null;
      const winnerBusy =
        (this.roundEndCause === 'ko' || this.roundEndCause === 'ringout') &&
        rw !== null &&
        (this.activeThrow !== null ||
          rw.state === 'attack' ||
          rw.state === 'jump' ||
          rw.state === 'throw_exec');
      if (winnerBusy) {
        this.postKoActionEndFrame = Math.max(this.postKoActionEndFrame, this.phaseFrame + 18);
      }
      const replayCutFrame = Math.min(210, Math.max(90, this.postKoActionEndFrame));
      if (
        !this.replayDone &&
        this.replayEnabled &&
        !this.autoTestLongDown &&
        this.roundEndCause !== 'timeover' &&
        this.phaseFrame >= replayCutFrame
      ) {
        const clipLen = Math.min(180, this.replayRing.length);
        if (clipLen >= 16) {
          this.replayClip = this.replayRing.slice(this.replayRing.length - clipLen);
          this.replaySubTick = 0;
          this.phase = 'replay';
          this.phaseFrame = 0;
          this.bannerTitle = '';
          this.bannerSub = '';
          return;
        }
        this.replayDone = true;
      }

      // Trigger Winner's ROM Victory Pose (V60 0x1D8/0x1DC[R17]); its 0xF7 03 Victory Voice is emitted
      // inside stepFighterPhysicsOnly at exact V60 frame 30@30Hz (stateFrame === 60) in perfect lip-sync
      // with 0xF8 mouth opening (f25=50f / Akira VicA f40=80f)!
      const allowVictoryNow =
        this.replayDone ||
        !this.replayEnabled ||
        this.autoTestLongDown ||
        this.roundEndCause === 'timeover';
      if (allowVictoryNow && !this.roundVictoryTriggered && this.roundWinnerSlot !== -1) {
        const roundWinner = this.roundWinnerSlot === 0 ? this.p1 : this.p2;
        const winnerFinishedAction =
          roundWinner.state !== 'attack' &&
          roundWinner.state !== 'throw_exec' &&
          roundWinner.y <= 0.01;
        if ((this.phaseFrame >= 44 && winnerFinishedAction) || this.phaseFrame >= 84) {
          this.roundVictoryTriggered = true;
          this.victoryVoiceEmitted = false;
          roundWinner.state = 'victory';
          roundWinner.stateFrame = 0;
          roundWinner.moveId = null;
          roundWinner.victoryVariant = ((roundWinner.victoryVariant + 1) % 3) as 0 | 1 | 2;
          roundWinner.vx = 0;
          roundWinner.vz = 0;
          // Exact V60 0xFF93DE..0xFF942F: on deciding round (Stage Clear / Match End), immediately display
          // WINNER / YOU LOSE and trigger 68k BGM #07 (Victory Fanfare) or #08 (You Lose Jingle) simultaneously!
          if (this.p1.wins >= this.roundsToWin || this.p2.wins >= this.roundsToWin) {
            this.winnerSlot = roundWinner.slot;
            this.bannerTitle = `${roundWinner.name} WINS`;
            this.bannerSub = '';
            this.sfxQueue.push({
              kind: 'stageClearFanfare',
              fighterId: roundWinner.fighterId,
              winnerSlot: this.roundWinnerSlot as 0 | 1,
            });
          }
        }
      }

      // Exact V60 0xFE268C (90f@30Hz = 3.0s) / BGM #07 (3.42s) pacing:
      // Victory voice fires at stateFrame=60 (1.0s) and finishes by ~2.2-2.5s;
      // advance promptly without dead silence (138f = 2.30s on Round 1 win, 168f = 2.80s on Stage Clear win -> +0.60s in main.ts = 3.40s!)
      const isDecidingRound = this.p1.wins >= this.roundsToWin || this.p2.wins >= this.roundsToWin;
      const victoryHoldFrames = isDecidingRound ? 168 : 138;
      const victoryDone =
        rw !== null && rw.state === 'victory'
          ? rw.stateFrame >= victoryHoldFrames
          : this.phaseFrame >= victoryHoldFrames + 60;
      if (allowVictoryNow && victoryDone) {
        if (this.p1.wins >= this.roundsToWin || this.p2.wins >= this.roundsToWin) {
          this.phase = 'match_end';
          this.phaseFrame = 0;
          const winner = this.p1.wins >= this.roundsToWin ? this.p1 : this.p2;
          this.winnerSlot = winner.slot;
          this.bannerTitle = `${winner.name} WINS`;
          this.bannerSub = '';
          if (winner.state !== 'victory') {
            this.victoryVoiceEmitted = false;
            winner.state = 'victory';
            winner.stateFrame = 0;
          }
        } else {
          this.roundNumber++;
          this.startRound();
        }
      }
      return;
    }

    if (this.phase === 'match_end') {
      if (!this.bannerTitle) {
        const w =
          this.winnerSlot === 0
            ? this.p1
            : this.winnerSlot === 1
              ? this.p2
              : this.p1.wins >= this.p2.wins
                ? this.p1
                : this.p2;
        this.bannerTitle = `${w.name} WINS`;
      }
      // NOTE: stepFighterPhysicsOnly ALREADY increments stateFrame++ (do NOT double-increment!)
      this.stepFighterPhysicsOnly(this.p1);
      this.stepFighterPhysicsOnly(this.p2);
      return;
    }

    // === ACTIVE FIGHTING PHASE ===
    if (this.roundTimeLimitFrames > 0 && this.timerFrames > 0) {
      this.timerFrames--;
      if (this.timerFrames === 0) {
        this.resolveTimeOver();
        return;
      }
    }

    // === SYNCHRONIZED ROM PAIRED THROW SEQUENCE (att: throw_exec, def: thrown) ===
    if (this.activeThrow) {
      // Buffer attacker's post-throw button/direction edges during the final 8 frames of throw recovery
      // (so holding ↑ + tapping P right as a throw finishes fires a High-Leap Down Attack instead of a plain High Jump!)
      const t = this.activeThrow;
      const attInp =
        t.attackerSlot === 0
          ? p1Input
          : this.difficulty === 'human' && p2HumanInput
            ? p2HumanInput
            : null;
      if (attInp) {
        if (attInp.up) this.upHoldFrames[t.attackerSlot] = Math.min(60, this.upHoldFrames[t.attackerSlot] + 1);
        else this.upHoldFrames[t.attackerSlot] = 0;
        if (t.duration60 - t.frame <= 8) {
          this.captureRecoveryEdges(t.attackerSlot, attInp);
        }
      }
      this.stepActiveThrow();
      this.recordReplayFrame();
      return;
    }

    // Debug opponent states (棒立ち / ダウン / 立ちガード / しゃがみ / しゃがみガード / 一定間隔P / 一定間隔K)
    const isDebugOpp =
      this.difficulty === 'dummy' || this.difficulty.startsWith('debug_');
    let p2Input: FighterInput;
    if (isDebugOpp) {
      // Never prematurely KO the debug target so moves/combos/counters can be tested repeatedly!
      if (this.p2.hp < 50) this.p2.hp = 100;
      if (this.difficulty === 'debug_down') {
        if (this.p2.state !== 'knockdown' && this.p2.state !== 'ko') {
          this.p2.state = 'knockdown';
          this.p2.stateFrame = 25;
          this.p2.y = 0;
          this.p2.vy = 0;
          this.p2.vx = 0;
          this.p2.vz = 0;
          this.p2.postThrowDown = true;
          this.p2.downHitTaken = false;
          this.p2.downHitReactFrames = 0;
        } else if (this.p2.downHitReactFrames === 0 && this.p2.stateFrame >= 68) {
          this.p2.stateFrame = 25;
          this.p2.downHitTaken = false;
        }
        p2Input = this.dummyInput;
      } else if (this.difficulty === 'debug_guard_high') {
        p2Input = { ...this.dummyInput, g: true };
      } else if (this.difficulty === 'debug_crouch') {
        p2Input = { ...this.dummyInput, down: true };
      } else if (this.difficulty === 'debug_guard_low') {
        p2Input = { ...this.dummyInput, down: true, g: true };
      } else if (this.difficulty === 'debug_punch') {
        const fire = this.timerFrames % 45 === 1;
        p2Input = { ...this.dummyInput, p: fire, pPressed: fire };
      } else if (this.difficulty === 'debug_kick') {
        const fire = this.timerFrames % 55 === 1;
        p2Input = { ...this.dummyInput, k: fire, kPressed: fire };
      } else {
        p2Input = this.dummyInput;
      }
    } else if (this.difficulty === 'human' && p2HumanInput) {
      p2Input = p2HumanInput;
    } else {
      p2Input = this.computeCpuInput(this.p2, this.p1);
    }

    // Step fighter state machines & movement
    this.stepFighter(this.p1, this.p2, p1Input);
    if (this.activeThrow) {
      this.recordReplayFrame();
      return;
    }
    this.stepFighter(this.p2, this.p1, p2Input);
    if (this.activeThrow) {
      this.recordReplayFrame();
      return;
    }

    // Update facing toward opponent when grounded & mobile
    this.updateFacing(this.p1, this.p2);
    this.updateFacing(this.p2, this.p1);

    // Sync Three.js rig transforms for exact V60 0xFF9C40 -> 0xFFB500 -> 0xFFBFE3 order:
    // 1. Check 3D hitbox vs hurtbox FIRST (so attacks at exact 30-sphere contact distance connect before push-out!)
    // 2. Apply V60 0xFD8E5D 30-bone sphere pushbox separation (0.5x on hit per 0xFFC071, 1.0x on neutral/guard per 0xFFC052)
    // 3. Check ring-out boundaries
    const syncRigs = () => {
      if (p1Rig) {
        p1Rig.root.position.set(this.p1.x, this.p1.y, this.p1.z);
        p1Rig.root.rotation.y = this.p1.facingYaw;
        p1Rig.root.updateMatrixWorld(true);
      }
      if (p2Rig) {
        p2Rig.root.position.set(this.p2.x, this.p2.y, this.p2.z);
        p2Rig.root.rotation.y = this.p2.facingYaw;
        p2Rig.root.updateMatrixWorld(true);
      }
    };
    this.tickContactKind = 'none';
    syncRigs();

    // 1. 3D Skeleton Hitbox vs Hurtbox detection (V60 0xFFB500..0xFFBB96)
    this.checkAttackHit(this.p1, this.p2, p1Rig, p2Rig);
    if (this.phase === 'fighting') {
      this.checkAttackHit(this.p2, this.p1, p2Rig, p1Rig);
    }
    if (this.phase !== 'fighting') {
      this.recordReplayFrame();
      return;
    }

    // 2. Exact V60 0xFD8E5D 30-Bone Sphere Pushbox separation (V60 0xFFBFE3..0xFFC437)
    this.resolveBodyCollision(p1Rig, p2Rig);

    // 3. Ring-Out boundaries
    this.checkRingOut();
    this.recordReplayFrame();
  }

  // V60 FECE77 (epr-16080/16081 @ 0xfece77..0xfed037) exact facing turn-rate constants (16-bit angle: 0x10000 = 2π, scaled 30Hz -> 60Hz)
  private static readonly V60_TURN_NORMAL_60HZ = (0x071c / 0x10000) * Math.PI * 2 * 0.5; // ±10°/30Hz = ±5.0°/60Hz
  private static readonly V60_TURN_TRACK_60HZ  = (0x016c / 0x10000) * Math.PI * 2 * 0.5; // ±2°/30Hz  = ±1.0°/60Hz
  private static readonly V60_TRACK_CONE_RAD   = (0x2aa8 / 0x10000) * Math.PI * 2;       // ±60° cone (0x2AA8)

  private updateFacing(me: FighterState, opp: FighterState): void {
    // Exact V60 0xFECE77..0xFED037: auto-facing runs in ALL grounded neutral/mobile/recovering states
    // (including dash_fwd, backstep, hitstun, and final rising phase of getup after wake-up rolls!)
    // so fighters never stay stuck facing parallel off-axis!
    const getupDur = me.state === 'getup' ? V60_WAKEUP_DUR_60HZ[me.getupKind ?? 'normal'] : 0;
    const isNeutral =
      me.state === 'idle' ||
      me.state === 'walk_fwd' ||
      me.state === 'walk_back' ||
      me.state === 'crouch' ||
      me.state === 'guard_high' ||
      me.state === 'guard_low' ||
      me.state === 'dash_fwd' ||
      me.state === 'backstep' ||
      me.state === 'hitstun' ||
      (me.state === 'getup' && me.stateFrame >= Math.floor(getupDur * 0.55));
    const isBackTurnMove = me.moveId === 'turnP' || me.moveId === 'turnK';
    const isTrackingAttack = me.state === 'attack' && !isBackTurnMove && me.moveFrame <= 10;
    if (!isNeutral && !isTrackingAttack) return;

    const dx = opp.x - me.x;
    const dz = opp.z - me.z;
    if (dx * dx + dz * dz <= 0.0001) return;

    const target = Math.atan2(dx, dz);
    let delta = target - me.facingYaw;
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;

    if (isTrackingAttack) {
      // V60 fecfb0: outside ±60° (0x2AA8), skip turning entirely;
      // V60 fecf1d/fecf57/fecf9f: square up cleanly on early windup (f1..4 @ ±5°/60Hz), then fine-track (±1°/60Hz)
      if (Math.abs(delta) > Vf1CombatEngine.V60_TRACK_CONE_RAD) return;
      const maxStep =
        me.moveFrame <= 4
          ? Vf1CombatEngine.V60_TURN_NORMAL_60HZ
          : Vf1CombatEngine.V60_TURN_TRACK_60HZ;
      me.facingYaw += Math.abs(delta) > maxStep ? Math.sign(delta) * maxStep : delta;
    } else {
      // V60 fed020..fed037: clamp yaw step to ±0x071C (±10°/30Hz = ±5°/60Hz)
      const maxStep = Vf1CombatEngine.V60_TURN_NORMAL_60HZ;
      me.facingYaw += Math.abs(delta) > maxStep ? Math.sign(delta) * maxStep : delta;
    }
  }

  /**
   * Exact V60 0xFF0360..0xFF0375 (`sub.h -1C[R19], R0; add.h #3FFC, R0; bp skip; set1 #1E, R10`):
   * Returns true when opponent is behind me (|deltaYaw| > 90°, i.e. fwdDot < 0), triggering
   * V60 0x5C[R17] Turn-Around Punch (`turnP`) or 0x60[R17] Turn-Around Spin Kick (`turnK`).
   */
  private isOpponentBehind(me: FighterState, opp: FighterState): boolean {
    const dx = opp.x - me.x;
    const dz = opp.z - me.z;
    const dist = Math.hypot(dx, dz);
    if (dist <= 0.10) return false;
    const fwdDot = (dx * Math.sin(me.facingYaw) + dz * Math.cos(me.facingYaw)) / dist;
    return fwdDot < 0;
  }

  private flipFacingYaw180(f: FighterState): void {
    let next = f.facingYaw + Math.PI;
    while (next > Math.PI) next -= Math.PI * 2;
    while (next < -Math.PI) next += Math.PI * 2;
    f.facingYaw = next;
  }

  /**
   * V60 bit 0xF (downed/pounce-command initiation check @ 0xFE9CB6):
   * Determines whether ↑+P / ↘+P initiates a Down Attack instead of a normal jump/standing attack.
   * NOTE: Active Down-Attack HIT COLLISION does NOT use this timer — it uses exact V60 0xFFB4EB..0xFFB519
   * (3D bone overlap excluding feet + defender pelvis Y <= 0.85m [#3F59999A]) in checkAttackHit()!
   */
  private isOpponentDownTargetable(opp: FighterState, juggleMaxY = 0.95): boolean {
    if (opp.state === 'knockdown' || opp.state === 'ko' || opp.state === 'ringout') return true;
    if (opp.state === 'getup') {
      const gk = opp.getupKind ?? 'normal';
      // Keep opponent targetable for down-attack initiation while pelvis remains low (<= 0.85m);
      // final hit/evasion still uses exact V60 0xFFB50D 3D bone collision + pelvisY <= 0.85m!
      if (gk === 'normal') return opp.stateFrame < 42;
      if (gk === 'midKick' || gk === 'lowKick') return opp.stateFrame < 26;
      return opp.stateFrame < 36;
    }
    return opp.state === 'juggle' && opp.y < juggleMaxY && opp.vy <= 0;
  }

  /**
   * Exact V60 0xFFB50D (`cmp.w #3F59999A, -C[R18]; bgt FFBBD5`):
   * Returns defender's live pelvis height (meters) for Down-Attack (bit 0x1E) hit eligibility (<= 0.85m).
   */
  private getDefenderPelvisY(def: FighterState, defRig: FighterRig | null): number {
    if (def.state === 'knockdown' || def.state === 'ko') return def.y + 0.15;
    if (def.state === 'ringout') return def.ringoutKind === 'landStand' ? def.y + 0.98 : def.y + 0.15;
    if (def.state === 'juggle') return def.y + 0.30;
    if (def.state === 'getup') {
      if (defRig && def.stateFrame > 2) {
        defRig.joints.pelvis.getWorldPosition(_hurtPelvis);
        return _hurtPelvis.y;
      }
      const gk = def.getupKind ?? 'normal';
      const dur = V60_WAKEUP_DUR_60HZ[gk];
      const p = Math.max(0, Math.min(1, def.stateFrame / dur));
      // Authentic ROM getup pelvis elevation curve: stays <= 0.85m while low/rolling, rises > 0.85m in final ~28%
      const riseStart = gk === 'normal' ? 0.40 : 0.48;
      const riseEnd = gk === 'normal' ? 0.78 : 0.84;
      if (p <= riseStart) return 0.18;
      if (p >= riseEnd) return 0.96;
      const u = (p - riseStart) / (riseEnd - riseStart);
      return 0.18 + u * (0.96 - 0.18);
    }
    return def.y + 0.98;
  }

  private captureRecoveryEdges(slot: 0 | 1, inp: FighterInput): void {
    const b = this.recoveryInputBuf[slot];
    let captured = false;
    if (inp.pPressed) { b.p = true; captured = true; }
    if (inp.kPressed) { b.k = true; captured = true; }
    if (inp.throwPressed) { b.thr = true; captured = true; }
    if (inp.pkPressed) { b.pk = true; captured = true; }
    if (inp.kgPressed) { b.kg = true; captured = true; }
    if (inp.dashFwdPressed) { b.dashFwd = true; captured = true; }
    if (inp.backstepPressed) { b.backstep = true; captured = true; }
    if (captured) b.ttl = 6;
  }

  private clearRecoveryEdges(slot: 0 | 1): void {
    const b = this.recoveryInputBuf[slot];
    b.p = false;
    b.k = false;
    b.thr = false;
    b.pk = false;
    b.kg = false;
    b.dashFwd = false;
    b.backstep = false;
    b.ttl = 0;
  }

  private decayRecoveryEdges(slot: 0 | 1): void {
    const b = this.recoveryInputBuf[slot];
    if (b.ttl > 0) {
      b.ttl--;
      if (b.ttl === 0) this.clearRecoveryEdges(slot);
    }
  }

  private stepFighter(f: FighterState, opp: FighterState, inp: FighterInput): void {
    if (f.state === 'throw_exec' || f.state === 'thrown') return;
    f.stateFrame++;

    // Update short directional motion history for ←→+P+G, Wolf ←↙↓↘→+P, Akira ↙→+P / ↓長押し→+P / ←→→+P+K / →→+K+G→G離し!
    const sIdx = f.slot;
    const fBase0 = f.fighterId.replace(/-2p$/, '');
    const fKey0 = fBase0.startsWith('akira') ? 'akira' : fBase0;
    this.decayRecoveryEdges(sIdx);
    if (inp.up) this.upHoldFrames[sIdx] = Math.min(60, this.upHoldFrames[sIdx] + 1);
    else this.upHoldFrames[sIdx] = 0;
    if (inp.back) this.recentBackFrames[sIdx] = 28;
    else if (this.recentBackFrames[sIdx] > 0) this.recentBackFrames[sIdx]--;
    if (inp.down) {
      this.recentDownFrames[sIdx] = 20;
      this.crouchHoldFrames[sIdx] = Math.min(60, this.crouchHoldFrames[sIdx] + 1);
      if (this.crouchHoldFrames[sIdx] >= 5 || f.state === 'crouch' || f.state === 'guard_low') {
        this.risingFromCrouchFrames[sIdx] = 20;
      }
    } else {
      if (this.recentDownFrames[sIdx] > 0) this.recentDownFrames[sIdx]--;
      this.crouchHoldFrames[sIdx] = 0;
      if (this.risingFromCrouchFrames[sIdx] > 0) this.risingFromCrouchFrames[sIdx]--;
    }
    if (inp.down && inp.back) this.recentDownBackFrames[sIdx] = 22;
    else if (this.recentDownBackFrames[sIdx] > 0) this.recentDownBackFrames[sIdx]--;
    if (this.recentDashBackFrames[sIdx] > 0) this.recentDashBackFrames[sIdx]--;
    if (inp.dashFwdPressed) {
      this.recentDashFwdFrames[sIdx] = 14;
      if (this.recentBackFrames[sIdx] > 0) this.recentDashBackFrames[sIdx] = 24;
    } else if (this.recentDashFwdFrames[sIdx] > 0) {
      this.recentDashFwdFrames[sIdx]--;
    }
    if (this.akiraKneeArmFrames[sIdx] > 0) {
      this.akiraKneeArmFrames[sIdx]--;
      // V60 Cmd[6] (→→+K+G, release G 1..6 frames later, V60 0xFF03E3 throw range <= 1.50m!): fire Akira 独歩頂膝 Knee!
      if (fKey0 === 'akira' && !inp.g && f.y <= 0.01 && (f.state === 'idle' || f.state === 'dash_fwd' || f.state === 'guard_high' || f.state === 'walk_fwd')) {
        this.akiraKneeArmFrames[sIdx] = 0;
        if (Math.hypot(opp.x - f.x, opp.z - f.z) <= 1.50) {
          this.startAttack(f, 'sigKG');
          return;
        }
      }
    }

    const fwdX = Math.sin(f.facingYaw);
    const fwdZ = Math.cos(f.facingYaw);

    // Airborne states: jump, juggle, or air attack — including descending below y=0 outside the solid stone deck toward OUTER_GROUND_Y (-0.50m)!
    // Exact V60 0xFED6A9..0xFED79C: floor drops to -0.50m ONLY beyond visual stone edge ringDeckHalfExtent (4.02 / 6.03 / 8.04m = V60 501276);
    // landing on the 31cm stone rim (ringHalfExtent < |x| <= ringDeckHalfExtent) lands SOLIDLY at y=0 and then loses balance off the edge (0xFED558)!
    const isOutsideDescending =
      this.ringOutEnabled &&
      f.y > OUTER_GROUND_Y + 0.005 &&
      (Math.abs(f.x) > this.ringDeckHalfExtent || Math.abs(f.z) > this.ringDeckHalfExtent);
    if (
      f.state !== 'knockdown' &&
      (f.y > 0 || f.vy > 0 || f.state === 'jump' || f.state === 'juggle' || isOutsideDescending)
    ) {
      if (f.state === 'jump') {
        // Authentic VF1 ↖+K (Back-Up + K) Somersault Kick forgiveness: if player rolled ↖ a few frames before K,
        // cancel the early backward jump right into grounded Somersault!
        if (f.stateFrame <= 6 && inp.back && inp.kPressed && hasFighterSomersault(f.fighterId)) {
          f.y = 0;
          f.vy = 0;
          f.vx = 0;
          f.vz = 0;
          this.startAttack(f, 'somersault');
          return;
        }
        // Authentic V60 Cmd[36] (↑+K) 4-frame input forgiveness (Sarah/Jacky/Jeffry/Dural):
        if (
          f.stateFrame <= 4 &&
          inp.up &&
          !inp.forward &&
          !inp.back &&
          inp.kPressed &&
          getV60JumpKickSpec(f.fighterId).hasUpKCmd36
        ) {
          f.y = 0;
          f.vy = 0;
          f.vx = 0;
          f.vz = 0;
          this.startAttack(f, 'sigKG');
          return;
        }
        // Authentic 1993 VF1 V60 0xFE9CE3..0xFE9CF9 + 0xFEAF10..0xFEAF64 Short Hop vs High Jump takeoff check:
        //   - Holding ↑ until takeoff commit (stateFrame === 6, ~100ms, V60 66E-1 = 6f@30Hz):
        //     promotes cleanly to High Jump (639[R19] = 36 / Kage 44) with smooth delta-vy boost & heavy whoosh (#9E017F)!
        //   - Releasing ↑ before stateFrame === 6 commits to Short Hop (639[R19] = 18, peak 0.73m, ~0.63s)!
        if (f.jumpDur60 === 0) {
          if (!inp.up) {
            f.jumpDur60 = 18;
          } else if (f.stateFrame >= 6) {
            const highVy = fKey0 === 'kage' ? VF1_KAGE_HIGH_JUMP_VY : VF1_JUMP_VY;
            f.jumpDur60 = fKey0 === 'kage' ? 44 : 36;
            // Match exact full High Jump apex (~1.90m / Kage ~2.35m) compensating for 6f low-velocity takeoff phase
            f.vy = highVy - (f.stateFrame - 3) * DT * Math.abs(VF1_GRAVITY);
            this.sfxQueue.push({ kind: 'whoosh', whooshTier: 'heavy' });
          }
        }
        // Authentic 1993 VF1 V60 0xFE9CB6..0xFE9CF0 (66E = 7 @ 30Hz = 14f @ 60Hz):
        // - 0..2f (0..33ms)         : Small Down Attack (208[R17])
        // - 3..14f (50..233ms, ↑held): High-Leap Down Attack (278[R17]) — differentiated by slightly longer ↑ hold!
        // - > 14f (high up in mid-air): locked out per V60 0xFE9CBB (bge FE9F1F) -> normal Jump Punch (jp)!
        const recBufJ = this.recoveryInputBuf[sIdx];
        const isHighPounceIntent = f.jumpDur60 >= 36 || (inp.up && f.stateFrame >= 3);
        const pounceTriggerP = inp.pPressed || (recBufJ.ttl > 0 && recBufJ.p);
        const isHighJump = f.jumpDur60 >= 36;
        // Allow Small Down Attack on early takeoff (0..2f) and High-Leap Down Attack throughout the ascent
        // (up to 24f while rising f.vy > 0) so holding ↑ slightly longer before pressing P never drops pounce!
        const maxPounceFrame = isHighPounceIntent && f.vy > 0 ? 24 : 14;
        const oppTargetableForPounce =
          this.isOpponentDownTargetable(opp, isHighPounceIntent ? 1.45 : 0.95) &&
          (!opp.downHitTaken || opp.state === 'ringout');
        const maxJumpPounceDist = opp.state === 'ringout' ? 9.0 : 6.5;
        if (
          f.stateFrame <= maxPounceFrame &&
          pounceTriggerP &&
          oppTargetableForPounce &&
          Math.hypot(opp.x - f.x, opp.z - f.z) < maxJumpPounceDist
        ) {
          this.clearRecoveryEdges(sIdx);
          const highLeapY = isHighPounceIntent ? Math.max(f.y, 0.72) : 0;
          this.startPounceAttack(f, opp, highLeapY);
          return;
        }
        // V60 0xFE9F80..0xFE9FB0: Holding ←+K while descending from a High Jump queues landing back-kick (0xA8[R17] = B1#15 / B2#521)!
        if (isHighJump && f.vy <= 0 && inp.back && inp.k) {
          this.pendingLandingBackKick[sIdx] = true;
        }
        if (inp.kPressed || (isHighJump && f.vy <= 0 && inp.back && inp.k && f.y <= 0.72)) {
          // V60 0xFE9D1B..0xFEA009 exact jump-kick dispatch:
          // - Short hop (jumpDur60 < 36):
          //     back-jump (Sarah/Jacky/Kage) -> 0x250[R17] ('shortBack', somersault!)
          //     neutral/forward              -> 0xC0[R17]  ('short')
          // - High jump (jumpDur60 >= 36):
          //     rising (vy > 0)              -> 0x98[R17]  ('highRise', B1#12 / B2#481 / B2#520)
          //     descending + ← (back)        -> 0xA8[R17]  ('highBack', B1#15 / B2#521 landing back-kick!)
          //     descending + → (forward)     -> 0xA4[R17]  ('highFwd', Sarah B2#254 / B2#599 / Wolf B2#144 / etc.)
          //     descending neutral high/low  -> 0x9C/0xA0  ('highMid' B1#13 / 'highLow' B1#14)
          const jkSpec = getV60JumpKickSpec(f.fighterId);
          const fwdVel = f.vx * fwdX + f.vz * fwdZ;
          const oppDist = Math.hypot(opp.x - f.x, opp.z - f.z);
          if (!isHighJump) {
            f.jumpAttackKind = fwdVel < -0.5 && jkSpec.hasShortBack ? 'shortBack' : 'short';
          } else if (f.vy > 0) {
            // V60 0xFE9E32..0xFE9E68: forward jump at >= 3.0m (#40400000) dispatches 0x24C[R17] ('highFwd')!
            f.jumpAttackKind =
              fwdVel > 0.5 && oppDist >= 3.0 && jkSpec.hasHighFwd ? 'highFwd' : 'highRise';
          } else if (inp.back) {
            f.jumpAttackKind = 'highBack';
            this.pendingLandingBackKick[sIdx] = false;
          } else if (inp.forward && jkSpec.hasHighFwd) {
            f.jumpAttackKind = 'highFwd';
          } else {
            f.jumpAttackKind = f.y > 0.65 ? 'highMid' : 'highLow';
          }
          this.startAttack(f, 'jk');
        } else if (inp.pPressed) {
          // Exact V60 0xFE9D93 / 0xFEA1D4 / 0xFEA254 Jump-P dispatch across ALL 9 fighters:
          //   - Short Hop (< 36):        0xB0[R17] ('short': Sarah/Jacky B2#278 Jumping Elbow, Pai/Lau B2#449, Kage B2#268, others B1#123)
          //   - High Jump Rising (vy>0): 0xB0[R17] ('highRise')
          //   - High Jump Desc (vy<=0):  0xB4[R17] ('highLow': ALL 9 fighters B1#124 downward air punch!)
          f.jumpAttackKind = !isHighJump ? 'short' : f.vy > 0 ? 'highRise' : 'highLow';
          this.startAttack(f, 'jp');
          if ((fKey0 === 'sarah' || fKey0 === 'jacky') && f.jumpAttackKind !== 'highLow') {
            f.lastMoveLabel = 'ジャンピングエルボー Jumping Elbow (小J/上昇+P)';
          } else if (f.jumpAttackKind === 'highLow') {
            f.lastMoveLabel = 'ジャンプパンチ Jump Punch (下降+P)';
          }
        }
      } else if (f.state === 'attack' && f.moveId) {
        f.moveFrame++;
        const timing = getFighterMoveTiming(f.fighterId, f.moveId);
        this.emitMoveWhooshIfDue(f, timing);
        // Never switch a pounce, jump punch (0xB0/0xB4 finish on landing!), or jump kick back into mid-air 'jump'!
        if (f.moveId !== 'pounce' && f.moveId !== 'jk' && f.moveId !== 'jp' && f.moveFrame >= timing.total60) {
          f.state = 'jump';
          f.moveId = null;
          f.stateFrame = 0;
        }
        // V60 FECC8B..FECCBC: exact per-frame homing step until hitFrame659, then stop!
        if (f.moveId === 'pounce') {
          if (f.moveFrame <= f.pounceHitFrame60) {
            if (f.pounceTargetOffDeck && opp.state === 'ringout') {
              // Dynamically track a tumbling ringed-out opponent past the ring edge onto OUTER_GROUND_Y!
              const remF = Math.max(1, f.pounceHitFrame60 - f.moveFrame + 1);
              const tdx = opp.x - f.x;
              const tdz = opp.z - f.z;
              const td = Math.hypot(tdx, tdz);
              const tux = td > 0.001 ? tdx / td : Math.sin(f.facingYaw);
              const tuz = td > 0.001 ? tdz / td : Math.cos(f.facingYaw);
              let liveTx = opp.x - tux * 0.30;
              let liveTz = opp.z - tuz * 0.30;
              if (
                Math.abs(liveTx) <= this.ringDeckHalfExtent + 0.18 &&
                Math.abs(liveTz) <= this.ringDeckHalfExtent + 0.18
              ) {
                const outSignX = Math.abs(opp.x) >= Math.abs(opp.z) ? Math.sign(opp.x) || Math.sign(tux) || 1 : 0;
                const outSignZ = Math.abs(opp.z) > Math.abs(opp.x) ? Math.sign(opp.z) || Math.sign(tuz) || 1 : 0;
                if (outSignX !== 0) liveTx = outSignX * Math.max(Math.abs(opp.x), this.ringDeckHalfExtent + 0.38);
                if (outSignZ !== 0) liveTz = outSignZ * Math.max(Math.abs(opp.z), this.ringDeckHalfExtent + 0.38);
              }
              f.pounceStepX = (liveTx - f.x) / remF;
              f.pounceStepZ = (liveTz - f.z) / remF;
              if (td > 0.15) f.facingYaw = Math.atan2(tdx, tdz);
            }
            f.x += f.pounceStepX;
            f.z += f.pounceStepZ;
          } else {
            f.pounceStepX = 0;
            f.pounceStepZ = 0;
          }
          f.vx = 0;
          f.vz = 0;
        }
      }

      // Apply exact V60 0xFE01F9 gravity (-9.80 m/s²) for launched juggles, pounce gravity for high pounces,
      // and VF1_GRAVITY for jumps!
      const activeGrav =
        f.state === 'attack' && f.moveId === 'pounce' && f.pounceGravity < 0
          ? f.pounceGravity
          : f.state === 'juggle'
            ? VF1_V60_GRAVITY
            : VF1_GRAVITY;
      f.vy += activeGrav * DT;
      // V60 0xFED188 (test1 #3, -36[R25]; bne FED213): ZERO horizontal air drag while airborne!
      f.x += f.vx * DT;
      f.y += f.vy * DT;
      f.z += f.vz * DT;

      const isOutsideNow =
        this.ringOutEnabled &&
        (Math.abs(f.x) > this.ringDeckHalfExtent || Math.abs(f.z) > this.ringDeckHalfExtent);
      // Exact V60 0xFED980..0xFED9F5 (#3F000000 = 0.5f @ 30Hz -> ~0.30 @ 60Hz) progressive pedestal clearance
      // while descending past ring height outside the solid stone edge (eliminates sudden +86cm sideways teleport
      // on touchdown while guaranteeing ZERO clipping into the 50cm stone ring wall!).
      if (isOutsideNow && f.y < 0.18 && f.vy <= 0) {
        const isLyingFall = f.state === 'juggle';
        this.enforceOuterRingBodyClearance(f, isLyingFall, isLyingFall ? 0.30 : 0.45);
      }
      // V60 0xfed6a9..0xfed7a1 / 0xff0d59: ONLY outside the solid stone edge (ringDeckHalfExtent = V60 501276)
      // does floor height drop to OUTER_GROUND_Y (-0.50m)! Landing anywhere on the stone rim (<= ringDeckHalfExtent)
      // lands solidly at y=0 (zero sinking through stone!), then triggers V60 0xFED558 rim balance-loss Ring-Out!
      // Exception: a pounce intentionally leaping OVER the ring rim onto a ringed-out opponent (pounceTargetOffDeck)
      // must NOT snag early at y=0 on the rim while traveling toward OUTER_GROUND_Y (-0.50m)!
      const pounceVaultingOffDeck =
        f.state === 'attack' &&
        f.moveId === 'pounce' &&
        f.pounceTargetOffDeck &&
        f.moveFrame <= f.pounceHitFrame60 + 4;
      const floorY = isOutsideNow || pounceVaultingOffDeck ? OUTER_GROUND_Y : 0;

      if (f.y <= floorY && f.vy <= 0) {
        f.y = floorY;
        f.vy = 0;
        if (f.state === 'juggle') {
          // Fighter was already horizontal back-falling in mid-air -> land seamlessly onto floorY and play
          // B1#26's real 1993 VF1 mat-landing bounce (f=19..29) ON floor impact (ZERO mid-air hitch)!
          f.state = 'knockdown';
          f.stateFrame = 0;
          f.downHitTaken = false;
          f.postThrowDown = false;
          f.airLandBounce = true;
          // Knockdown drops Pai's hat (#210/#368) and Kage's headband (#107/#337) cleanly upon hitting the floor!
          this.dropHeadgearOnKnockdown(f, f.vx * 0.45, 3.4, f.vz * 0.45);
          // V60 0xFED104..0xFED20E: preserve natural slide momentum (single impact factor; Coulomb friction brakes it!)
          f.vx *= 0.72;
          f.vz *= 0.72;
          f.juggleCount = 0;
          if (f.pendingFallDamage > 0) {
            const fallDmg = f.pendingFallDamage;
            f.pendingFallDamage = 0;
            if (!isOutsideNow) {
              f.hp = Math.max(0, f.hp - fallDmg);
              this.cameraShake = Math.max(this.cameraShake, 0.12);
              this.sfxQueue.push({ kind: 'throwSlam', fighterId: f.fighterId, isOutside: isOutsideNow });
              if (f.hp <= 0 && this.phase === 'fighting') {
                this.triggerKo(opp, f, true);
              }
            }
          }
          if (!isOutsideNow) {
            this.cameraShake = Math.max(this.cameraShake, 0.045);
            // V60 FF0CB6..FF0D19: soft body-to-mat landing (Dural -> note #29 metallic, ring -> mat thud)
            this.sfxQueue.push({ kind: 'matLand', fighterId: f.fighterId, isOutside: false });
          } else {
            // V60 FF0D06: outer floor landing (y < 0) -> single outer-floor thud (note #6, 0x9e067f)
            this.cameraShake = Math.max(this.cameraShake, 0.05);
            this.sfxQueue.push({ kind: 'matLand', fighterId: f.fighterId, isOutside: true });
          }
        } else if (f.state === 'attack' && f.moveId === 'pounce') {
          // Keep pounce attack alive through its grounded landing / 2nd hit / recovery frames!
          if (f.pounceIsHigh && f.pounceLandedAtFrame === 0) {
            f.pounceLandedAtFrame = Math.max(1, f.moveFrame);
          }
          f.pounceGravity = 0;
          f.vx = 0;
          f.vz = 0;
        } else if (f.state === 'jump' && this.pendingLandingBackKick[sIdx]) {
          // V60 0xFE9F80..0xFE9FB0: Trigger queued landing back-kick (0xA8[R17] = B1#15 / B2#521) immediately on touchdown!
          this.pendingLandingBackKick[sIdx] = false;
          f.jumpAttackKind = 'highBack';
          f.vx = 0;
          f.vz = 0;
          this.startAttack(f, 'jk');
        } else if (f.state === 'attack' && f.moveId === 'jk' && f.jumpAttackKind === 'highBack' && f.moveFrame < 44) {
          // Keep landing back-kick (B1#15 / B2#521) animating smoothly on the mat after touchdown!
          f.vx = 0;
          f.vz = 0;
        } else if (
          f.state === 'attack' &&
          f.moveId === 'jp' &&
          f.moveFrame < (f.jumpAttackKind === 'highLow' ? 66 : 80)
        ) {
          // Exact V60 0xB0[R17] (s2.670=15..16, hit=17..20, dur=40) & 0xB4[R17] (s2.670=10, hit=14..15, dur=33):
          // Jump punches land on the mat and COMPLETE their ground-impact strike & recovery!
          f.vx = 0;
          f.vz = 0;
        } else {
          this.pendingLandingBackKick[sIdx] = false;
          const landedHighFwdGrounded =
            f.state === 'attack' &&
            f.moveId === 'jk' &&
            f.jumpAttackKind === 'highFwd' &&
            getV60JumpKickSpec(f.fighterId).highFwdEndsGrounded;
          f.state = landedHighFwdGrounded ? 'getup' : 'idle';
          if (landedHighFwdGrounded) f.getupKind = 'normal';
          f.moveId = null;
          f.jumpAttackKind = undefined;
          f.stateFrame = 0;
          f.vx = 0;
          f.vz = 0;
        }
      }
      return;
    }

    // Grounded locked states
    // V60 0xFFB752..0xFFB827 + 0xFFBA78..0xFFBB7F: Guard Block-Stun (0xE0000 + FD8D19 parry clip)!
    // Defender MUST integrate guard pushback velocity with V60 weight friction and remain locked in guard stun
    // for R6 = (floor(dmg/3) + 3) * 2 frames instead of having vx/vz wiped by `if (inp.g)`!
    if ((f.state === 'guard_high' || f.state === 'guard_low') && f.stunFrames > 0) {
      f.x += f.vx * DT;
      f.z += f.vz * DT;
      applyV60GroundFriction(f);
      f.stunFrames--;
      if (f.guardBlockFrames > 0) f.guardBlockFrames--;
      if (f.stunFrames <= 8) {
        this.captureRecoveryEdges(sIdx, inp);
      }
      if (f.stunFrames <= 0) {
        f.vx = 0;
        f.vz = 0;
        if (!inp.g) {
          f.state = 'idle';
          f.stateFrame = 0;
          f.guardBlockFrames = 0;
        }
      }
      return;
    }
    if (f.guardBlockFrames > 0) {
      f.guardBlockFrames--;
    }

    if (f.state === 'hitstun') {
      f.x += f.vx * DT;
      f.z += f.vz * DT;
      // V60 0xFED104..0xFED20E exact per-fighter weight Coulomb deceleration
      applyV60GroundFriction(f);
      f.stunFrames--;
      if (f.stunFrames <= 8) {
        this.captureRecoveryEdges(sIdx, inp);
      }
      if (f.stunFrames <= 0) {
        f.state = 'idle';
        f.stateFrame = 0;
        f.vx = 0;
        f.vz = 0;
      }
      return;
    }

    if (f.state === 'knockdown') {
      if (f.stateFrame === 1) {
        f.kdLieTimer60 = -1;
        f.kdChoiceTimer60 = 0;
        f.getupMashCount = 0;
        f.queuedGetup = null;
      }
      f.x += f.vx * DT;
      f.z += f.vz * DT;
      // V60 0xFED104..0xFED20E exact per-fighter weight Coulomb deceleration (Pai 50kg slides farther than Jeffry 110kg!)
      applyV60GroundFriction(f);
      // Exact V60 0xFED440..0xFED4DF: if a falling sweep knockdown slides completely past the solid stone edge
      // (ringDeckHalfExtent) BEFORE hitting the mat (stateFrame < 34), transition smoothly into real -9.8m/s²
      // gravity fall onto OUTER_GROUND_Y (-0.50m) instead of sliding across thin air at Y=0!
      const isFallingSweep = !f.postThrowDown && !f.airLandBounce && f.stateFrame < 34;
      if (
        isFallingSweep &&
        this.ringOutEnabled &&
        (Math.abs(f.x) > this.ringDeckHalfExtent || Math.abs(f.z) > this.ringDeckHalfExtent)
      ) {
        f.state = 'juggle';
        f.vy = Math.min(f.vy, -0.8);
        return;
      }
      // Physical vertical drop / mat bounce when hit by a down attack or resting off the ring deck
      const kdFloorY = this.getFloorYAt(f.x, f.z);
      if (f.y > kdFloorY + 0.002 || f.vy !== 0) {
        f.vy += VF1_V60_GRAVITY * DT;
        f.y += f.vy * DT;
        if (f.y <= kdFloorY && f.vy <= 0) {
          f.y = kdFloorY;
          f.vy = 0;
          const isOutsideRing = kdFloorY < -0.01;
          this.sfxQueue.push({ kind: 'matLand', fighterId: f.fighterId, isOutside: isOutsideRing });
        }
      }
      if (f.downHitReactFrames > 0) {
        f.downHitReactFrames--;
      }
      const isLongDummy = this.autoTestLongDown && f.slot === 1;
      const mashCountTick = isLongDummy
        ? 0
        : (inp.pPressed ? 1 : 0) +
          (inp.kPressed ? 1 : 0) +
          (inp.gPressed ? 1 : 0) +
          (inp.dashFwdPressed ? 1 : 0) +
          (inp.backstepPressed ? 1 : 0);

      // Authentic 1993 VF1 V60 State 0x18 (0xFEB7F4..0xFEB8C8 + 0xFE9BA0..0xFE9C2C):
      // Phase 1 (0xFEB806): Fall / mat-bounce clip MUST finish first (NEVER skip mid-fall on 1 tap!).
      //   - Grounded sweep (B1#26 dur30=30, impact@27): 54f @ 60Hz
      //   - Juggle air-bounce (B1#26 f19..29 = 11f@30Hz): 22f @ 60Hz
      //   - Post-throw flat slam settle (8f@30Hz):       16f @ 60Hz
      // Phase 2 (0xFEB835..0xFEB852, bit #1C set): Lie-down countdown (-20[R25]).
      //   - Each button/lever mash increments 641[R25] (+1) and NEVER mutates stateFrame!
      //   - Lie-down exits ONLY when remaining <= mashCount * 6 (exact V60 `mul.h #3, 641[R25]` @ 30Hz -> *2 @ 60Hz!).
      // Phase 3 (0xFEB857..0xFEB8C8, bit #1C cleared): Wake-up action selection (G/K/↑/→/← immediate, else stand_D8 after timeout).
      if (!isLongDummy && mashCountTick > 0) {
        f.getupMashCount = Math.min(20, f.getupMashCount + mashCountTick);
      }

      const fallFrames60 = f.postThrowDown ? 16 : f.airLandBounce ? 22 : 54;
      if (f.downHitReactFrames > 0 || f.stateFrame < fallFrames60) {
        return;
      }

      // Enter Phase 2 (0xFEB81E..0xFEB832): initialize V60 -20[R25]*2 lie-down countdown once fall completes
      if (f.kdLieTimer60 < 0) {
        f.kdLieTimer60 = isLongDummy
          ? 180
          : f.downHitTaken
            ? 4 // Exact V60 0xFEC6A0: `mov.h #2, -20[R25]` after taking a down-attack hit
            : f.postThrowDown
              ? 38
              : 34;
        f.kdChoiceTimer60 = 0;
      }

      // Phase 2 countdown (0xFEB835..0xFEB852)
      if (f.kdLieTimer60 > 0) {
        // Buffer directional/button intent only near the end of lie-down so crisp inputs aren't lost on the 1f transition
        if (!isLongDummy && f.kdLieTimer60 <= f.getupMashCount * 6 + 10) {
          if (inp.gPressed) f.queuedGetup = f.z >= 0 ? 'rollLeft' : 'rollRight';
          else if (inp.kPressed) f.queuedGetup = inp.down ? 'lowKick' : 'midKick';
          else if (inp.dashFwdPressed) f.queuedGetup = 'rollFwd';
          else if (inp.backstepPressed) f.queuedGetup = 'rollBack';
        }
        if (!isLongDummy && f.kdLieTimer60 <= f.getupMashCount * 6) {
          // Exact V60 0xFEB852..0xFEB857: lie-down countdown satisfied -> clear bit #1C and enter Phase 3!
          f.kdLieTimer60 = 0;
        } else {
          f.kdLieTimer60--;
          return;
        }
      }

      // Phase 3 (0xFEB868..0xFEB8C8 + 0xFE9BC2..0xFE9C2C): Wake-up action dispatch!
      let chosen: GetupKind | null = null;
      if (!isLongDummy) {
        if (inp.g || inp.gPressed) {
          chosen = f.z >= 0 ? 'rollLeft' : 'rollRight';
        } else if (inp.k || inp.kPressed) {
          chosen = inp.down ? 'lowKick' : 'midKick';
        } else if (inp.up) {
          chosen = f.z >= 0 ? 'rollLeft' : 'rollRight';
        } else if (inp.forward || inp.dashFwdPressed) {
          chosen = 'rollFwd';
        } else if (inp.back || inp.backstepPressed) {
          chosen = 'rollBack';
        } else if (f.queuedGetup) {
          chosen = f.queuedGetup;
        }
      }

      if (!chosen) {
        f.kdChoiceTimer60++;
        if (f.kdChoiceTimer60 < 16) {
          return;
        }
        chosen = 'normal';
      }

      f.state = 'getup';
      f.stateFrame = 0;
      f.getupKind = chosen;
      f.getupHasHit = false;
      f.queuedGetup = null;
      f.getupMashCount = 0;
      f.kdLieTimer60 = -1;
      f.kdChoiceTimer60 = 0;
      f.postThrowDown = false;
      f.airLandBounce = false;
      f.downHitReactFrames = 0;
      f.y = this.getFloorYAt(f.x, f.z);
      f.vy = 0;
      f.vx = 0;
      f.vz = 0;
      // Exact V60 0xFFB50D: NO artificial invulnFrames! Evading a down attack works purely via physical
      // 3D displacement (rolling out of hitbox) or rising past pelvisY > 0.85m (#3F59999A)!
      f.invulnFrames = 0;

      if (chosen === 'rollFwd') {
        f.lastMoveLabel = 'Wake-Up Forward Roll (B1#136)';
        this.sfxQueue.push({ kind: 'whoosh', whooshTier: 'light' });
      } else if (chosen === 'rollBack') {
        f.lastMoveLabel = 'Wake-Up Back Roll (B1#128)';
        this.sfxQueue.push({ kind: 'whoosh', whooshTier: 'light' });
      } else if (chosen === 'rollLeft' || chosen === 'rollRight') {
        f.lastMoveLabel = chosen === 'rollLeft' ? 'Wake-Up Left Roll (B1#93)' : 'Wake-Up Right Roll (B1#92)';
        this.sfxQueue.push({ kind: 'whoosh', whooshTier: 'light' });
      } else if (chosen === 'midKick') {
        f.lastMoveLabel = 'Wake-Up Mid Kick (B1#119)';
      } else if (chosen === 'lowKick') {
        f.lastMoveLabel = 'Wake-Up Low Sweep (B1#115)';
      }
      return;
    }

    if (f.state === 'getup') {
      const gk = f.getupKind ?? 'normal';
      // Match EXACT 1:1 native 30Hz Sega Model 1 ROM clip lengths (2x ticks @ 60Hz, zero allocation lookup):
      const dur = V60_WAKEUP_DUR_60HZ[gk];

      if (gk === 'midKick' || gk === 'lowKick') {
        if (f.stateFrame === 26) {
          this.sfxQueue.push({ kind: 'whoosh', whooshTier: 'heavy' });
        }
        // Active wake-up kick hitbox from V60 Bank 1 scripts (midKick B1#119 hit=18..21, lowKick B1#115 hit=18..20 @30Hz)
        if (!f.getupHasHit && f.stateFrame >= 36 && f.stateFrame <= (gk === 'midKick' ? 42 : 40)) {
          const dx = opp.x - f.x;
          const dz = opp.z - f.z;
          const dist = Math.hypot(dx, dz);
          const fwdDot = dist > 0.01 ? (dx * Math.sin(f.facingYaw) + dz * Math.cos(f.facingYaw)) / dist : 1;
          const canHitOpp =
            opp.invulnFrames <= 0 &&
            opp.state !== 'knockdown' &&
            opp.state !== 'ko' &&
            opp.state !== 'ringout' &&
            opp.y < (gk === 'lowKick' ? 0.35 : 1.0);
          if (canHitOpp && dist <= 1.25 && fwdDot >= 0.10) {
            f.getupHasHit = true;
            const px = Math.sin(f.facingYaw);
            const pz = Math.cos(f.facingYaw);
            const blocked =
              opp.y <= 0.05 &&
              ((gk === 'midKick' && opp.state === 'guard_high') ||
                (gk === 'lowKick' && opp.state === 'guard_low'));
            if (blocked) {
              // V60 0xFFB550..0xFFBB79 exact weight-scaled guard pushback on defender (0 dmg, attacker uninterrupted!)
              const r15 = Math.sqrt(16 * 0.0333333) * 0.30;
              const wDef = getV60FighterWeight(opp.fighterId);
              const r0 = 1.0 + 0.6 * (wDef * 0.0166667 - 1.0);
              const pushSpd = Math.sqrt((2.0 * r15) / (60.0 * r0)) * 30.0;
              opp.vx = px * pushSpd;
              opp.vz = pz * pushSpd;
              opp.stunFrames = (Math.floor(16 / 3) + 3) * 2;
              opp.guardBlockClipId = gk === 'lowKick' ? 175 : 173;
              opp.guardBlockTotal = 20;
              opp.guardBlockFrames = 20;
              this.tickContactKind = 'guard';
              this.sfxQueue.push({ kind: 'guard' });
            } else {
              const isCounter = opp.state === 'attack';
              const dmg = isCounter ? 22 : 16;
              opp.hp = Math.max(0, opp.hp - dmg);
              this.cameraShake = Math.max(this.cameraShake, 0.065);
              if (opp.hp <= 0) {
                opp.state = 'juggle';
                opp.stateFrame = 0;
                opp.vx = px * 2.8;
                opp.vz = pz * 2.8;
                opp.vy = 3.8;
                if (isCounter) this.sfxQueue.push({ kind: 'hitCounter' });
                this.triggerKo(f, opp);
              } else {
                this.sfxQueue.push({ kind: isCounter ? 'hitCounter' : 'hitHeavy' });
                if (gk === 'lowKick' || isCounter) {
                  opp.state = 'knockdown';
                  opp.stateFrame = 0;
                  opp.postThrowDown = false;
                  opp.airLandBounce = false;
                  opp.downHitTaken = false;
                  opp.vx = px * 1.9;
                  opp.vz = pz * 1.9;
                } else {
                  opp.state = 'hitstun';
                  opp.stateFrame = 0;
                  opp.stunFrames = 18;
                  opp.hitstunLow = false;
                  opp.vx = px * 2.4;
                  opp.vz = pz * 2.4;
                }
              }
            }
          }
        }
      }

    const isRomRollGetup =
      gk === 'rollFwd' || gk === 'rollBack' || gk === 'rollLeft' || gk === 'rollRight';
    if (isRomRollGetup) {
      // Authentic 1993 VF1 Bank 1 roll clips (B1#92/#93/#128/#136): the body rolls across the mat during
      // the first ~62% of the clip and rises cleanly to stance in place during the final ~38% (zero foot slide!).
      const rollActiveFrames = Math.max(1, Math.round(dur * 0.62));
      if (f.stateFrame <= rollActiveFrames) {
        const cosY = Math.cos(f.facingYaw);
        const sinY = Math.sin(f.facingYaw);
        const totalDxRom = gk === 'rollLeft' ? 1.18 : gk === 'rollRight' ? -1.19 : 0;
        const totalDzRom = gk === 'rollFwd' ? 2.05 : gk === 'rollBack' ? -1.08 : 0.38;
        const stepDxRom = totalDxRom / rollActiveFrames;
        const stepDzRom = totalDzRom / rollActiveFrames;
        let wdx = -stepDxRom * cosY + stepDzRom * sinY;
        let wdz = stepDxRom * sinY + stepDzRom * cosY;

        // Prevent forward roll from crossing through a standing opponent
        if (gk === 'rollFwd' && Math.abs(opp.y - f.y) < 0.95) {
          const nextX = f.x + wdx;
          const nextZ = f.z + wdz;
          const distNow = Math.hypot(opp.x - f.x, opp.z - f.z);
          const distNext = Math.hypot(opp.x - nextX, opp.z - nextZ);
          if (distNext < MIN_SEPARATION && distNext < distNow) {
            wdx = 0;
            wdz = 0;
          }
        }
        f.x += wdx;
        f.z += wdz;
        if (!this.ringOutEnabled) {
          const lim = this.ringHalfExtent - 0.12;
          f.x = Math.max(-lim, Math.min(lim, f.x));
          f.z = Math.max(-lim, Math.min(lim, f.z));
        }
      }
    }

      if (dur - f.stateFrame <= 8) {
        this.captureRecoveryEdges(sIdx, inp);
      }
      if (f.stateFrame >= dur) {
        f.state = 'idle';
        f.stateFrame = 0;
        f.getupKind = 'normal';
        f.getupHasHit = false;
        f.downHitTaken = false;
        f.vx = 0;
        f.vz = 0;
      }
      return;
    }

    if (f.state === 'dash_fwd') {
      const dxOpp = opp.x - f.x;
      const dzOpp = opp.z - f.z;
      const distOpp = Math.hypot(dxOpp, dzOpp);
      const runFwdX = Math.sin(f.facingYaw);
      const runFwdZ = Math.cos(f.facingYaw);
      // Authentic VF1 →→ (hold →) sustained forward run! Keeps dashing smoothly while → stays held and not blocked by opponent.
      if (inp.forward && distOpp > 1.22 && f.stateFrame >= 10) {
        f.vx = runFwdX * DASH_RUN_SPEED;
        f.vz = runFwdZ * DASH_RUN_SPEED;
      } else {
        f.vx *= 0.92;
        f.vz *= 0.92;
      }
      f.x += f.vx * DT;
      f.z += f.vz * DT;
      if (inp.pkPressed || (inp.pPressed && inp.k) || (inp.kPressed && inp.p)) {
        if (fKey0 === 'akira') {
          if (this.recentDashBackFrames[sIdx] > 0 || this.recentBackFrames[sIdx] > 0) {
            this.recentDashBackFrames[sIdx] = 0;
            this.recentBackFrames[sIdx] = 0;
            this.startAttack(f, 'bp'); // ←→→+P+K 鉄山靠 Body Check (Cmd[28] B2#4)!
            return;
          }
          this.startAttack(f, 'spP'); // →→+P+K スペシャルパンチ Special Punch (0x1AC[R17] B1#131 -> 連捶派生)!
          return;
        }
        this.startAttack(f, 'sigPK');
        return;
      }
      if (inp.kgPressed || (inp.kPressed && inp.g) || (inp.gPressed && inp.k)) {
        if (fKey0 === 'akira') {
          // V60 Cmd[6] 独歩頂膝 (→→+K+G -> release G immediately in V60 0xFF03E3 throw range <= 1.50m!)
          if (Math.hypot(opp.x - f.x, opp.z - f.z) <= 1.50) {
            if (!inp.g) {
              this.startAttack(f, 'sigKG');
              return;
            }
            this.akiraKneeArmFrames[sIdx] = 8;
            f.vx = 0;
            f.vz = 0;
            f.state = 'guard_high';
            return;
          }
          f.vx = 0;
          f.vz = 0;
          f.state = 'guard_high';
          return;
        }
        this.startAttack(f, 'sigKG');
        return;
      }
      if (inp.g) {
        f.state = inp.down ? 'guard_low' : 'guard_high';
        f.stateFrame = 0;
        f.vx = 0;
        f.vz = 0;
        return;
      }
      if (inp.throwPressed) {
        const tm = this.resolveThrowMove(f.fighterId, f.slot, inp, false);
        if (tm && this.canThrowOpponent(f, opp)) {
          this.startSynchronizedThrow(f, opp, tm);
          return;
        }
      }
      if (inp.pPressed) {
        // Allow canceling forward dash/run straight into Down Attack (↑+P or ↓+P) when opponent is downed!
        const dashOppDown = this.isOpponentDownTargetable(opp, 0.95) && !opp.downHitTaken;
        if (dashOppDown && inp.up && distOpp < 6.5) {
          this.startPounceAttack(f, opp, this.upHoldFrames[sIdx] >= 3 ? 0.72 : 0);
          return;
        }
        if (
          dashOppDown &&
          inp.down &&
          hasFighterLowDown(f.fighterId) &&
          (opp.state === 'knockdown' || opp.state === 'ko' || (opp.state === 'getup' && (opp.getupKind ?? 'normal') === 'normal' && opp.stateFrame < 42))
        ) {
          this.startAttack(f, 'lowDown');
          return;
        }
        this.startDashPOrMixupThrow(f, opp);
        return;
      }
      if (inp.kPressed) {
        this.startAttack(f, 'dashK');
        return;
      }
      if (f.stateFrame >= 14 && (!inp.forward || distOpp <= 1.22)) {
        f.state = 'idle';
        f.stateFrame = 0;
      }
      return;
    }

    if (f.state === 'backstep') {
      f.x += f.vx * DT;
      f.z += f.vz * DT;
      f.vx *= 0.90;
      f.vz *= 0.90;
      if (20 - f.stateFrame <= 6) {
        this.captureRecoveryEdges(sIdx, inp);
      }
      if (f.stateFrame >= 20) {
        f.state = 'idle';
        f.stateFrame = 0;
      }
      return;
    }

    if (f.state === 'attack' && f.moveId) {
      f.moveFrame++;
      const spec = VF1_MOVES[f.moveId];
      const timing = getFighterMoveTiming(f.fighterId, f.moveId);
      this.emitMoveWhooshIfDue(f, timing);

      // Authentic 1993 VF1 Akira K -> G pre-active cancel (昇腿発生前にGでキャンセル可)!
      if (
        fKey0 === 'akira' &&
        f.moveId === 'k' &&
        f.moveFrame < timing.startup60 &&
        inp.gPressed
      ) {
        f.state = inp.down ? 'guard_low' : 'guard_high';
        f.moveId = null;
        f.moveFrame = 0;
        f.stateFrame = 0;
        f.vx = 0;
        f.vz = 0;
        return;
      }

      // Simultaneous chord-cancel window for multi-button arcade moves:
      // - P+G Throw stays generous (<= 6f) since G is never a combo follow-up.
      //   NOTE (V60 ROM Slot 11 @ 0x1c7aa): Akira has Cmd[39] = 0xFFFF (NO neutral P+G throw!),
      //   only guard-breaks (←+P / ↙→+P / ←↘+P+K vs guarding opponent)!
      // - P+K / K+G tightened to <= 4f (66ms) so fast P -> K combos NEVER get hijacked into P+K!
      const isBasicChordCancelable =
        f.moveId === 'p1' ||
        f.moveId === 'fp' ||
        f.moveId === 'bp' ||
        f.moveId === 'cp' ||
        f.moveId === 'dfP' ||
        f.moveId === 'k' ||
        f.moveId === 'fk' ||
        f.moveId === 'bk' ||
        f.moveId === 'ck' ||
        f.moveId === 'dfK';
      if (isBasicChordCancelable && fKey0 !== 'akira') {
        const cancelThrow =
          f.moveFrame <= 6 ? this.resolveThrowMove(f.fighterId, f.slot, inp, true) : null;
        if (cancelThrow && this.canThrowOpponent(f, opp)) {
          this.startSynchronizedThrow(f, opp, cancelThrow);
          return;
        }
        if (f.moveFrame <= 4 && (inp.pkPressed || (inp.p && inp.k))) {
          this.startAttack(f, 'sigPK');
          return;
        }
        if (f.moveFrame <= 4 && (inp.kgPressed || (inp.k && inp.g))) {
          if (fKey0 !== 'wolf') {
            this.startAttack(f, inp.down && hasFighterLowKG(f.fighterId) ? 'lowKG' : 'sigKG');
            return;
          }
        }
      }
      // 4-frame ↑+P chord-cancel forgiveness: if P arrived 1..4 frames BEFORE ↑ while opponent is downed,
      // cancel early standing/crouching jab cleanly into Down Attack (pounce) instead of whiffing over the foe!
      if (
        (f.moveId === 'p1' || f.moveId === 'cp' || f.moveId === 'fp') &&
        f.moveFrame <= 4 &&
        inp.up &&
        !inp.g &&
        (!opp.downHitTaken || opp.state === 'ringout') &&
        this.isOpponentDownTargetable(opp, 0.95) &&
        Math.hypot(opp.x - f.x, opp.z - f.z) < (opp.state === 'ringout' ? 9.0 : 6.5)
      ) {
        this.startPounceAttack(f, opp, this.upHoldFrames[sIdx] >= 3 ? 0.72 : 0);
        return;
      }

      // Responsive VF1 combo input buffer: accept P/K combo follow-ups across the full attack
      // window [1 .. total60-1] while STILL executing on the exact V60 ROM chain frame (timing.chain60)!
      // Evaluates P and K independently (never swallowing K when nextP is null on p3) and supports
      // 1-step pre-queueing (nextBufferedChain) so brisk human P-P-P-K rhythms never drop or turn into PPK!
      if (f.moveFrame >= 1 && f.moveFrame <= timing.total60) {
        this.bufferComboInput(f, inp);
      }

      // Transition into chained follow-up on the EXACT V60 ROM chain frame (or immediately if pressed after)!
      if (f.bufferedChain && f.moveFrame >= timing.chain60) {
        const nextMove = f.bufferedChain;
        const carryFollowUp = f.nextBufferedChain ?? null;
        this.startAttack(f, nextMove, carryFollowUp);
        return;
      }

      // Forward lunge / authentic V60 0xFED337 per-frame ROM root (X, Z) advance during attacks!
      // V60 FECC8B..FECCBC: pounce uses exact per-frame step (16EC/16F4) until hitFrame659!
      if (f.moveId === 'pounce') {
        if (f.moveFrame <= f.pounceHitFrame60) {
          f.x += f.pounceStepX;
          f.z += f.pounceStepZ;
        } else {
          f.pounceStepX = 0;
          f.pounceStepZ = 0;
        }
        // If short-hop pounce travels past the solid stone deck onto an outer-ground target, drop cleanly under V60 gravity!
        const pounceFloorY = this.getFloorYAt(f.x, f.z);
        if (!f.pounceIsHigh && (f.y > pounceFloorY + 0.002 || f.vy !== 0)) {
          f.vy += VF1_V60_GRAVITY * DT;
          f.y += f.vy * DT;
          if (f.y <= pounceFloorY) {
            f.y = pounceFloorY;
            f.vy = 0;
          }
        }
        f.vx = 0;
        f.vz = 0;
      } else {
        this.applyAttackRootAdvance(f, spec, timing, fwdX, fwdZ, 1.0);
      }

      const pounceEnd60 =
        f.moveId === 'jp' && f.jumpAttackKind === 'highLow'
          ? 66
          : this.getPounceEndFrame60(f, timing.total60);
      // Capture non-combo recovery button edges during the final 8 frames of attack recovery
      // (so post-sweep / post-combo High-Leap Down Attacks & commands never drop when pressed slightly early!)
      if (!f.bufferedChain && pounceEnd60 - f.moveFrame <= 8) {
        this.captureRecoveryEdges(sIdx, inp);
      }
      if (f.moveFrame >= pounceEnd60) {
        const endedMove = f.moveId;
        // Exact V60 b[5]=0x61 / 0xFE back-turn completion: flip facingYaw by 180° to match clip end orientation!
        // (Sarah/Jacky turnK B2#39 already flipped on frame 0 because its clip starts at rYaw=172°->0°.)
        if (
          endedMove === 'turnP' ||
          (endedMove === 'turnK' && fKey0 !== 'sarah' && fKey0 !== 'jacky')
        ) {
          this.flipFacingYaw180(f);
        }
        // Authentic 1993 VF1 V60 script header bitflag (b[9] & 0x18 === 0x18 -> ends grounded -> transition to getup!)
        if (getV60RomMoveData(f.fighterId, endedMove)?.endsGrounded) {
          f.state = 'getup';
          f.getupKind = 'normal';
          f.downHitTaken = false;
          f.moveId = null;
          f.stateFrame = 0;
          f.vx = 0;
          f.vz = 0;
        } else {
          f.state = 'idle';
          f.moveId = null;
          f.stateFrame = 0;
        }
      }
      return;
    }

    // === FREE NEUTRAL / WALK / CROUCH / GUARD STATES ===
    // Replay any 6-frame recovery-buffered button/dash edges cleanly on the first actionable neutral frame!
    const recBuf = this.recoveryInputBuf[sIdx];
    const effInp: FighterInput =
      recBuf.ttl > 0
        ? {
            ...inp,
            pPressed: inp.pPressed || recBuf.p,
            kPressed: inp.kPressed || recBuf.k,
            throwPressed: inp.throwPressed || recBuf.thr,
            pkPressed: inp.pkPressed || recBuf.pk,
            kgPressed: inp.kgPressed || recBuf.kg,
            dashFwdPressed: inp.dashFwdPressed || recBuf.dashFwd,
            backstepPressed: inp.backstepPressed || recBuf.backstep,
          }
        : inp;
    if (effInp.dashFwdPressed) {
      this.recentDashFwdFrames[sIdx] = Math.max(this.recentDashFwdFrames[sIdx], 14);
    }
    const dashAvail = effInp.dashFwdPressed || this.recentDashFwdFrames[sIdx] > 0;

    // 0a. Authentic 1993 VF1 Akira Guard-Break & Guard-Usable Commands (V60 0xFE8B04..0xFE9537 + 0xFF0470):
    //     - Guard-Breaks (cond[2] bit #1A @ 0xFF0470: opponent MUST be guarding within exact V60 #3FC00000 = 1.50m!):
    //         ←↘+P+K (Cmd[46] B2#243 鷂子穿林), ↙→+P (Cmd[47] B2#178 心意把), ←+P (Cmd[34] B2#572 引っ掛け)
    //     - Guard-usable commands (can execute directly even while holding G!):
    //         ←→→+P+K (鉄山靠), →→+P (裡門頂肘), ↓長押し→+P (猛虎硬爬山), →→+K (連環腿), →→+P+K (スペシャルパンチ), →→+K+G→G離し (独歩頂膝)
    if (fKey0 === 'akira') {
      const oppGuarding = opp.state === 'guard_high' || opp.state === 'guard_low';
      const closeEnough = opp.y <= 0.25 && Math.hypot(opp.x - f.x, opp.z - f.z) <= 1.50;
      const pkNow = effInp.pkPressed || (effInp.pPressed && effInp.k) || (effInp.kPressed && effInp.p);
      // 独歩頂膝 (→→+K+G→G離し) requires an intentional K+G simultaneous press (not merely holding G from guard before →→+K!)
      const alreadyGuarding = f.state === 'guard_high' || f.state === 'guard_low';
      const kgNow =
        effInp.kgPressed ||
        (effInp.kPressed && effInp.gPressed) ||
        (effInp.gPressed && effInp.k) ||
        (effInp.kPressed && effInp.g && !alreadyGuarding);

      // Guard-Break 1: ← ↘ + P + K (Cmd[46] B2#243 鷂子穿林 Reverse Body Check)
      if (pkNow && effInp.down && effInp.forward && this.recentBackFrames[sIdx] > 0 && oppGuarding && closeEnough && !this.activeThrow) {
        this.recentBackFrames[sIdx] = 0;
        this.startSynchronizedThrow(f, opp, 'throwB');
        return;
      }
      // Guard-Break 2: ↙ → + P (Cmd[47] B2#178 心意把 Push-Out)
      if (effInp.pPressed && !effInp.k && !effInp.g && effInp.forward && !effInp.down && this.recentDownBackFrames[sIdx] > 0 && oppGuarding && closeEnough && !this.activeThrow) {
        this.recentDownBackFrames[sIdx] = 0;
        this.startSynchronizedThrow(f, opp, 'throwBF');
        return;
      }
      // Guard-Break 3: ← + P (Cmd[34] B2#572 引っ掛け Trip)
      if (effInp.pPressed && !effInp.k && !effInp.g && effInp.back && !effInp.down && oppGuarding && closeEnough && !this.activeThrow) {
        this.startSynchronizedThrow(f, opp, 'throw');
        return;
      }
      // Guard-usable / Dash specials: ←→→+P+K (鉄山靠) / →→+P+K (スペシャルパンチ)
      if (pkNow) {
        if (!effInp.down && (dashAvail || effInp.forward) && (this.recentDashBackFrames[sIdx] > 0 || this.recentBackFrames[sIdx] > 0)) {
          this.recentBackFrames[sIdx] = 0;
          this.recentDashBackFrames[sIdx] = 0;
          this.recentDashFwdFrames[sIdx] = 0;
          this.startAttack(f, 'bp'); // 鉄山靠 Body Check (Cmd[28] B2#4)!
          return;
        }
        if (dashAvail && !effInp.down) {
          this.recentDashFwdFrames[sIdx] = 0;
          this.startAttack(f, 'spP'); // スペシャルパンチ Special Punch (0x1AC[R17] B1#131)!
          return;
        }
      }
      // →→ + K + G (release G in V60 0xFF03E3 throw range <= 1.50m -> 独歩頂膝 Knee, Cmd[6] B2#37)
      if (kgNow && dashAvail) {
        this.recentDashFwdFrames[sIdx] = 0;
        if (Math.hypot(opp.x - f.x, opp.z - f.z) <= 1.50) {
          if (!effInp.g) {
            this.startAttack(f, 'sigKG');
            return;
          }
          this.akiraKneeArmFrames[sIdx] = 8;
        }
        f.vx = 0;
        f.vz = 0;
        f.state = 'guard_high';
        return;
      }
      // Guard-usable →→+P (裡門頂肘), →→+K (連環腿), ↓長押し→+P (猛虎硬爬山)
      if (dashAvail && effInp.pPressed && !effInp.k && !effInp.up && !effInp.down) {
        this.recentDashFwdFrames[sIdx] = 0;
        this.startAttack(f, 'dashP');
        return;
      }
      if (dashAvail && effInp.kPressed && !effInp.p) {
        this.recentDashFwdFrames[sIdx] = 0;
        this.startAttack(f, 'dashK');
        return;
      }
      if (
        effInp.pPressed &&
        !effInp.k &&
        effInp.forward &&
        !effInp.down &&
        this.risingFromCrouchFrames[sIdx] > 0
      ) {
        this.risingFromCrouchFrames[sIdx] = 0;
        this.startAttack(f, 'dfP'); // 猛虎硬爬山 Single Palm (0x160[R17] B2#1, works even out of guard!)
        return;
      }
    }

    // 0b. Authentic 1993 VF1 NEC V60 ROM Throw Handler (0xFE934C..0xFE93C5):
    //    - If opponent is within throw range & standing/grounded -> launch synchronized 0x11 ROM throw immediately!
    //    - If out of range / crouching / airborne AND P+G was used (or Akira P+G):
    //      V60 explicitly guards EVERY punch branch with `test1 #2, -6A[R25]; bne skip` (G pressed -> NO punch!).
    //      Non-G command aliases (Wolf ←↙↓↘→+P / Jeffry ↘+P+K) fall through to their normal strike when out of range!
    const pgAttempt =
      effInp.throwPressed || (effInp.pPressed && effInp.g) || (effInp.gPressed && effInp.p);
    // Allow guard-usable →→+P (exact V60 Cmd[9]: Sarah/Jacky auto-mixup Neckbreaker Drop vs Rising Elbow!)
    // NEVER hijack ↑+P / ↓+P Down Attacks right after dashing up to a downed opponent!
    if (dashAvail && effInp.pPressed && !effInp.k && !effInp.throwPressed && !effInp.up && !effInp.down && fKey0 !== 'akira') {
      this.recentDashFwdFrames[sIdx] = 0;
      this.startDashPOrMixupThrow(f, opp);
      return;
    }
    const throwMove = this.resolveThrowMove(f.fighterId, f.slot, effInp, false);
    if (throwMove) {
      if (this.canThrowOpponent(f, opp)) {
        this.startSynchronizedThrow(f, opp, throwMove);
        return;
      }
      if (pgAttempt) {
        // Out of range / unthrowable P+G: authentic V60 0xFE939D does NOT punch!
        this.clearRecoveryEdges(sIdx);
        f.vx = 0;
        f.vz = 0;
        f.state = effInp.g ? (effInp.down ? 'guard_low' : 'guard_high') : 'idle';
        return;
      }
    }
    if (pgAttempt) {
      // Akira has NO P+G throw in 1993 VF1 ROM (Cmd[39]=0xFFFF): authentic V60 emits NO punch!
      this.clearRecoveryEdges(sIdx);
      f.vx = 0;
      f.vz = 0;
      f.state = effInp.g ? (effInp.down ? 'guard_low' : 'guard_high') : 'idle';
      return;
    }

    // 1. Check VF1 Down Attacks (追い討ち) using unified V60 bit 0xF check (0xfedc8b..0xfee1b6)
    const isHeldUpHighPounce = effInp.up && this.upHoldFrames[sIdx] >= 3;
    const oppDownOrLanding = this.isOpponentDownTargetable(opp, isHeldUpHighPounce ? 1.45 : 0.95);
    if (oppDownOrLanding && (!opp.downHitTaken || opp.state === 'ringout')) {
      const distToDown = Math.hypot(opp.x - f.x, opp.z - f.z);
      const maxPounceDist = opp.state === 'ringout' ? 9.0 : 6.5;
      if (effInp.pPressed && effInp.up && distToDown < maxPounceDist) {
        this.startPounceAttack(f, opp, isHeldUpHighPounce ? 0.72 : 0);
        return;
      }
      if (
        hasFighterLowDown(f.fighterId) &&
        (opp.state === 'knockdown' ||
          opp.state === 'ko' ||
          (opp.state === 'getup' && (opp.getupKind ?? 'normal') === 'normal' && opp.stateFrame < 42)) &&
        effInp.pPressed &&
        !effInp.g &&
        (effInp.down || distToDown < 1.38)
      ) {
        this.startAttack(f, 'lowDown');
        return;
      }
    }

    // 1b. Check VF1 Signature 2-Button Specials (P+K / K+G) — support simultaneous press regardless of button order!
    if (effInp.pkPressed || (effInp.pPressed && effInp.k) || (effInp.kPressed && effInp.p)) {
      if (fKey0 === 'akira') {
        // Akira neutral P+K is NOT a separate special in 1993 VF1 (Special Punch is →→+P+K, Tetsuzanko is ←→→+P+K)
        this.startAttack(f, 'p1');
        return;
      }
      this.startAttack(f, 'sigPK');
      return;
    }
    if (effInp.kgPressed || (effInp.kPressed && effInp.g) || (effInp.gPressed && effInp.k)) {
      if (fKey0 === 'akira' || fKey0 === 'wolf') {
        // 1993 VF1 ROM: Akira outside →→ throw range & Wolf have NO K+G special (just guards!)
        this.clearRecoveryEdges(sIdx);
        f.vx = 0;
        f.vz = 0;
        f.state = effInp.down ? 'guard_low' : 'guard_high';
        return;
      }
      this.startAttack(f, effInp.down && hasFighterLowKG(f.fighterId) ? 'lowKG' : 'sigKG');
      return;
    }

    // 2. Check Attacks (P / K + Complete 1993 VF1 Directional Signature Moves, incl. same-frame →→+P / →→+K!)
    if (effInp.pPressed) {
      // Exact V60 0xFE9D93: Simultaneous ↑ + P vs standing opponent immediately launches Short-Hop Jump Punch 0xB0[R17]
      // (Sarah/Jacky B2#278 Jumping Elbow, Pai/Lau B2#449, Kage B2#268, Akira/Wolf/Jeffry/Dural B1#123)!
      if (effInp.up && !effInp.down && !effInp.g) {
        f.y = 0.02;
        f.vy = VF1_SHORT_JUMP_VY * 0.86; // ~32f@60Hz (16f@30Hz) low hop matching B0[R17] s2.670 = 15..16!
        const horiz = effInp.back ? -1.4 : effInp.forward ? 2.55 : 1.65;
        f.vx = fwdX * horiz;
        f.vz = fwdZ * horiz;
        f.jumpDur60 = 18;
        f.jumpAttackKind = 'short';
        this.startAttack(f, 'jp');
        if (fKey0 === 'sarah' || fKey0 === 'jacky') {
          f.lastMoveLabel = 'ジャンピングエルボー Jumping Elbow (↑+P)';
        }
        return;
      }
      // Exact V60 0xFEA3D0 (`test1 #1E, 156D[R19]`): Opponent behind me -> Turn-Around Punch 0x5C[R17]!
      if (!effInp.down && this.isOpponentBehind(f, opp)) {
        this.startAttack(f, 'turnP');
        return;
      }
      if (dashAvail && fKey0 !== 'akira') {
        this.recentDashFwdFrames[sIdx] = 0;
        this.startDashPOrMixupThrow(f, opp);
        return;
      }
      if (fKey0 === 'akira') {
        if (effInp.down && effInp.forward) {
          this.startAttack(f, 'dfP'); // 猛虎硬爬山 alias when standing
        } else if (effInp.forward && this.risingFromCrouchFrames[sIdx] > 0) {
          this.risingFromCrouchFrames[sIdx] = 0;
          this.startAttack(f, 'dfP'); // ↓長押し→+P 猛虎硬爬山
        } else if (effInp.down) {
          this.startAttack(f, 'cp');  // ↓+P 掃冲拳
        } else if (effInp.forward) {
          this.startAttack(f, 'fp');  // →+P 上歩頂肘
        } else {
          // ←+P when opponent is NOT guarding falls through to normal standing Punch (V60 0xFEA4C4)!
          this.startAttack(f, 'p1');
        }
        return;
      }
      if (effInp.down && effInp.forward) {
        this.startAttack(f, 'dfP');
      } else if (effInp.down) {
        this.startAttack(f, 'cp');
      } else if (effInp.forward && this.risingFromCrouchFrames[sIdx] > 0 && fKey0 === 'wolf') {
        // Exact V60 0x224[R17] k=137: Wolf ↓長押し→+P -> B2#162 エルボーバット Elbow Butt!
        this.risingFromCrouchFrames[sIdx] = 0;
        this.startAttack(f, 'sigPK');
      } else if (effInp.forward && this.recentBackFrames[sIdx] > 0 && fKey0 === 'wolf') {
        // Exact V60 Cmd[10] (←→+P): Wolf B2#446 ショルダータックル Shoulder Tackle!
        this.recentBackFrames[sIdx] = 0;
        this.startAttack(f, 'bp');
      } else if (effInp.forward && this.recentBackFrames[sIdx] > 0 && fKey0 === 'jeffry') {
        // Exact V60 Cmd[38] (←→+P): Jeffry B2#441 ダブルハンマー Double Hammer!
        this.recentBackFrames[sIdx] = 0;
        this.startAttack(f, 'sigPK');
      } else if (effInp.forward) {
        this.startAttack(f, 'fp');
      } else if (effInp.back) {
        this.startAttack(f, 'bp');
      } else {
        this.startAttack(f, 'p1');
      }
      return;
    }

    if (effInp.kPressed) {
      // Exact V60 0xFEA522 (`test1 #1E, 156D[R19]`): Opponent behind me -> Turn-Around Spin Kick 0x60[R17] (振り向き回し蹴り)!
      if (!effInp.up && !effInp.down && this.isOpponentBehind(f, opp)) {
        this.startAttack(f, 'turnK');
        return;
      }
      if (dashAvail && fKey0 !== 'akira') {
        this.recentDashFwdFrames[sIdx] = 0;
        this.startAttack(f, 'dashK');
        return;
      }
      if (fKey0 === 'akira') {
        if (effInp.down && effInp.forward) this.startAttack(f, 'dfK'); // ↘+K 側腿 (B1#86)
        else if (effInp.down) this.startAttack(f, 'ck');               // ↓+K ローキック (B1#7)
        else this.startAttack(f, 'k');                                 // K 昇腿 (B1#1, Gキャンセル可!)
        return;
      }
      if (effInp.up && effInp.back && hasFighterSomersault(f.fighterId)) this.startAttack(f, 'somersault');
      else if (effInp.up && !effInp.forward && !effInp.back && getV60JumpKickSpec(f.fighterId).hasUpKCmd36) {
        // Authentic V60 0xFE95DC..0xFE9621 Cmd[36] (↑+K): Sarah B2#529, Jacky/Dural B2#70, Jeffry B2#541!
        this.startAttack(f, 'sigKG');
      } else if (effInp.up && !effInp.down && !effInp.g) {
        // Exact V60 0xFE9D1B..0xFE9D41: Simultaneous ↑+K (when not Cmd[36]/Somersault) launches Short-Hop Jump Kick 0xC0[R17]!
        f.y = 0.02;
        f.vy = VF1_SHORT_JUMP_VY;
        const horiz = effInp.back ? -1.5 : effInp.forward ? 2.4 : 1.3;
        f.vx = fwdX * horiz;
        f.vz = fwdZ * horiz;
        f.jumpDur60 = 18;
        f.jumpAttackKind =
          effInp.back && getV60JumpKickSpec(f.fighterId).hasShortBack ? 'shortBack' : 'short';
        this.startAttack(f, 'jk');
      }
      else if (effInp.down && effInp.forward) {
        // Exact V60 0xFE8F6A..0xFE8FBE (Cmd[37] #25): Sarah simultaneous/tap ↘+K (<= 6f @ 60Hz) fires Jackknife Kick (B2#625)!
        // Held ↘ (> 6f @ 60Hz / crouching) + K fires V60 0x1A0[R17] Side Kick / Mirage Kick (B2#371 -> B2#392 -> B2#427)!
        if (fKey0 === 'sarah' && this.crouchHoldFrames[sIdx] <= 6) {
          this.startAttack(f, 'jackknife');
        } else {
          this.startAttack(f, 'dfK');
        }
      }
      else if (effInp.down) this.startAttack(f, 'ck');
      else if (
        !effInp.forward &&
        !effInp.back &&
        this.risingFromCrouchFrames[sIdx] > 0 &&
        (fKey0 === 'pai' || fKey0 === 'lau')
      ) {
        // Exact V60 0xFEA557..0xFEA5FB -> 0x170/0x174[R17] While-Standing Kick (しゃがみ→立ち上がり中にK)!
        // Pai: B1#199 (<=1.50m) / B2#581 (>1.50m) 腿登裏旋脚; Lau: B1#194 虎燕裏旋脚!
        this.risingFromCrouchFrames[sIdx] = 0;
        this.startAttack(f, 'wsK');
      }
      else if (effInp.forward) this.startAttack(f, 'fk');
      else if (effInp.back && fKey0 !== 'wolf' && fKey0 !== 'jeffry') this.startAttack(f, 'bk');
      else this.startAttack(f, 'k');
      return;
    }

    // 3. Guard (G)
    if (effInp.g) {
      f.vx = 0;
      f.vz = 0;
      f.state = effInp.down ? 'guard_low' : 'guard_high';
      return;
    }

    // 4. Jump (Up) — Authentic V60 0xFE9CE3..0xFEAF64 Short Hop (quick tap < 6f) vs High Jump (hold >= 6f)!
    if (effInp.up) {
      f.state = 'jump';
      f.stateFrame = 0;
      const alreadyHeldHigh = this.upHoldFrames[sIdx] >= 6;
      const highVy = fKey0 === 'kage' ? VF1_KAGE_HIGH_JUMP_VY : VF1_JUMP_VY;
      f.jumpDur60 = alreadyHeldHigh ? (fKey0 === 'kage' ? 44 : 36) : 0;
      f.vy = alreadyHeldHigh ? highVy : VF1_SHORT_JUMP_VY;
      const horiz = effInp.forward ? 2.85 : effInp.back ? -2.25 : 0;
      f.vx = fwdX * horiz;
      f.vz = fwdZ * horiz;
      this.sfxQueue.push({ kind: 'whoosh', whooshTier: alreadyHeldHigh ? 'heavy' : 'light' });
      return;
    }

    // 5. Dash / Backstep
    if (effInp.dashFwdPressed) {
      this.clearRecoveryEdges(sIdx);
      if (this.recentBackFrames[sIdx] > 0) {
        this.recentDashBackFrames[sIdx] = 24;
      }
      f.state = 'dash_fwd';
      f.stateFrame = 0;
      f.vx = fwdX * DASH_FWD_SPEED;
      f.vz = fwdZ * DASH_FWD_SPEED;
      return;
    }
    if (effInp.backstepPressed) {
      this.clearRecoveryEdges(sIdx);
      f.state = 'backstep';
      f.stateFrame = 0;
      f.vx = -fwdX * BACKSTEP_SPEED;
      f.vz = -fwdZ * BACKSTEP_SPEED;
      return;
    }

    // 6. Crouch
    if (inp.down) {
      f.vx = 0;
      f.vz = 0;
      f.state = 'crouch';
      return;
    }

    // 7. Walk Forward / Back (with subtle 3D lateral pivot when very close!)
    if (inp.forward) {
      const [walkFwd] = getRomWalkSpeeds(f.fighterId);
      f.state = 'walk_fwd';
      f.vx = fwdX * walkFwd;
      f.vz = fwdZ * walkFwd;
      f.x += f.vx * DT;
      f.z += f.vz * DT;
      return;
    }

    if (inp.back) {
      const [, walkBack] = getRomWalkSpeeds(f.fighterId);
      f.state = 'walk_back';
      f.vx = -fwdX * walkBack;
      f.vz = -fwdZ * walkBack;
      f.x += f.vx * DT;
      f.z += f.vz * DT;
      return;
    }

    // 8. Idle
    f.vx = 0;
    f.vz = 0;
    if (f.state !== 'idle') {
      f.state = 'idle';
      f.stateFrame = 0;
    }
    void opp;
  }

  private stepFighterPhysicsOnly(f: FighterState): void {
    f.stateFrame++;
    // Keep supine down-hit recoil advancing during round_end / KO so a down-attack KO settles flat onto B1#116
    // instead of freezing permanently on B1#26 frame 27 with neck/head lifted off the mat!
    if (f.downHitReactFrames > 0) {
      f.downHitReactFrames--;
    }

    // Exact V60 0x1D8/0x1DC[R17] Victory Script opcode `0x1E 0xF7 0x03`:
    // ALL 16 Victory A & B scripts fire Victory Voice at f30 @ 30Hz = stateFrame 60 (1.00s into pose),
    // synchronized directly with 0xF8 mouth opening (f25=50f / Akira VicA f40=80f)!
    if (f.state === 'victory' && !this.victoryVoiceEmitted && f.stateFrame >= 60) {
      this.victoryVoiceEmitted = true;
      this.sfxQueue.push({
        kind: 'victory',
        fighterId: f.fighterId,
        victoryVariant: f.victoryVariant,
      });
    }

    // Keep winner's in-progress attack / dash / getup animating naturally during Ring Out & KO
    // instead of freezing mid-kick like a statue!
    if (f.state === 'attack' && f.moveId) {
      f.moveFrame++;
      const spec = VF1_MOVES[f.moveId];
      const timing = getFighterMoveTiming(f.fighterId, f.moveId);
      this.emitMoveWhooshIfDue(f, timing);
      if (f.moveId === 'pounce') {
        if (f.moveFrame <= f.pounceHitFrame60) {
          f.x += f.pounceStepX;
          f.z += f.pounceStepZ;
        } else {
          f.pounceStepX = 0;
          f.pounceStepZ = 0;
        }
      } else if (f.y <= 0.01) {
        const fwdX = Math.sin(f.facingYaw);
        const fwdZ = Math.cos(f.facingYaw);
        this.applyAttackRootAdvance(f, spec, timing, fwdX, fwdZ, 0.45);
        if (!this.ringOutEnabled) {
          const lim = this.ringHalfExtent - 0.16;
          f.x = Math.max(-lim, Math.min(lim, f.x));
          f.z = Math.max(-lim, Math.min(lim, f.z));
        }
      }
      const pounceEnd60 =
        f.moveId === 'jp' && f.jumpAttackKind === 'highLow'
          ? 66
          : this.getPounceEndFrame60(f, timing.total60);
      if (f.moveFrame >= pounceEnd60) {
        const endedMove = f.moveId;
        const fKeyPhys = f.fighterId.replace(/-2p$/, '');
        if (
          endedMove === 'turnP' ||
          (endedMove === 'turnK' && fKeyPhys !== 'sarah' && fKeyPhys !== 'jacky')
        ) {
          this.flipFacingYaw180(f);
        }
        f.state = f.y > 0.01 ? 'jump' : 'idle';
        f.moveId = null;
        f.stateFrame = 0;
      }
    } else if (f.state === 'dash_fwd' && f.stateFrame >= 14) {
      f.state = 'idle';
      f.stateFrame = 0;
    } else if (f.state === 'backstep' && f.stateFrame >= 15) {
      f.state = 'idle';
      f.stateFrame = 0;
    } else if (f.state === 'getup' && f.stateFrame >= 22) {
      f.state = 'idle';
      f.stateFrame = 0;
    }

    if (f.state === 'ringout') {
      // Grounded Ring-Out uses authentic ROM B2#590 (fwd), B1#72 (back), B1#83 (downFwd), or B1#73 (downBack)
      // with applyRootXZ=true!
      // Exact V60 0xFED815..0xFED933 (171D/1721 = 1/15 @ 30Hz -> 30f @ 60Hz): downed overhang drops (B1#83/B1#73)
      // apply smooth outward edge-clearance velocity over the first 30 frames so the full 1.75m supine body
      // (head to ankles) lands completely outside the 50cm stone ring pedestal with ZERO wall clipping!
      if (f.ringoutKind === 'downFwd' || f.ringoutKind === 'downBack') {
        if (f.stateFrame <= 30) {
          f.x += f.vx * DT;
          f.z += f.vz * DT;
        } else {
          f.vx = 0;
          f.vz = 0;
        }
        f.y = 0;
        f.vy = 0;
        return;
      }
      if (f.ringoutKind === 'fwd' || f.ringoutKind === 'back') {
        f.vx = 0;
        f.vz = 0;
        f.y = 0;
        f.vy = 0;
        return;
      }
      if (f.ringoutKind === 'landStand') {
        // Exact V60 0xFED710..0xFED79C: jumping fighter landed cleanly ON THEIR FEET at OUTER_GROUND_Y (-0.50m) — NO knockdown!
        f.y = OUTER_GROUND_Y;
        f.vy = 0;
        f.vx *= 0.78;
        f.vz *= 0.78;
        if (Math.hypot(f.vx, f.vz) < 0.04) {
          f.vx = 0;
          f.vz = 0;
        }
        f.x += f.vx * DT;
        f.z += f.vz * DT;
        this.enforceOuterRingBodyClearance(f, false);
        return;
      }
      // Exact V60 0xFED104..0xFED7CD airborne Ring-Out ballistic physics:
      // Pure parabolic trajectory with EXACT V60 gravity (-9.80 m/s², ZERO artificial air drag, ZERO fake elastic bounce!),
      // progressive V60 0xFED9B8 (0.30/frame) wall clearance while falling, and authentic weight-based Coulomb friction
      // (applyV60GroundFriction) sliding smoothly across OUTER_GROUND_Y (-0.50m) after impact!
      const onOuterGround = f.y <= OUTER_GROUND_Y + 0.002 && Math.abs(f.vy) < 0.05 && f.airLandBounce;
      if (onOuterGround) {
        f.y = OUTER_GROUND_Y;
        f.vy = 0;
        f.x += f.vx * DT;
        f.z += f.vz * DT;
        applyV60GroundFriction(f);
        this.enforceOuterRingBodyClearance(f, true, 1.0);
      } else {
        f.vy += VF1_V60_GRAVITY * DT;
        f.x += f.vx * DT;
        f.y += f.vy * DT;
        f.z += f.vz * DT;
        if (f.y < 0.18 && f.vy <= 0) {
          this.enforceOuterRingBodyClearance(f, true, 0.30);
        }
        // V60 0xFED791..0xFED7CD: land cleanly on OUTER_GROUND_Y (-0.50m) with vy = 0 (bounce is in B1#26 f19..29!)
        if (f.y <= OUTER_GROUND_Y) {
          f.y = OUTER_GROUND_Y;
          f.vy = 0;
          if (!f.airLandBounce) {
            f.airLandBounce = true;
            f.stateFrame = 0; // Start B1#26 f19..29 ground-impact rebound animation right on touchdown!
            f.vx *= 0.72;
            f.vz *= 0.72;
            this.cameraShake = Math.max(this.cameraShake, 0.05);
            this.sfxQueue.push({ kind: 'matLand', fighterId: f.fighterId, isOutside: true });
          }
          this.enforceOuterRingBodyClearance(f, true, 1.0);
        }
      }
      return;
    }
    const curFloorY = this.getFloorYAt(f.x, f.z);
    if (f.y > curFloorY + 0.002 || f.vy !== 0) {
      const physGrav =
        f.state === 'juggle' || f.state === 'knockdown' || f.state === 'ko'
          ? VF1_V60_GRAVITY
          : VF1_GRAVITY;
      f.vy += physGrav * DT;
      // V60 0xFED188: ZERO horizontal air drag while airborne!
      f.x += f.vx * DT;
      f.y += f.vy * DT;
      f.z += f.vz * DT;
      const isOutsideNow =
        this.ringOutEnabled &&
        (Math.abs(f.x) > this.ringDeckHalfExtent || Math.abs(f.z) > this.ringDeckHalfExtent);
      if (isOutsideNow && f.y < 0.18 && f.vy <= 0) {
        const isLying = f.state === 'knockdown' || f.state === 'ko' || f.state === 'juggle' || f.airLandBounce;
        this.enforceOuterRingBodyClearance(f, isLying, 0.30);
      }
      const floorY = isOutsideNow ? OUTER_GROUND_Y : 0;
      if (f.y <= floorY) {
        f.y = floorY;
        f.vy = 0;
        f.vx *= 0.72;
        f.vz *= 0.72;
        if (f.hp <= 0) {
          f.state = 'ko';
          f.stateFrame = 0;
          f.postThrowDown = false;
          f.airLandBounce = true;
        } else if (f.state === 'jump') {
          f.state = 'idle';
          f.stateFrame = 0;
        }
        if (isOutsideNow) {
          const isLying = f.state === 'knockdown' || f.state === 'ko' || f.airLandBounce;
          this.enforceOuterRingBodyClearance(f, isLying, 1.0);
        }
      }
    } else {
      f.x += f.vx * DT;
      f.z += f.vz * DT;
      applyV60GroundFriction(f);
      if (
        this.ringOutEnabled &&
        f.y < -0.02 &&
        (Math.abs(f.x) > this.ringDeckHalfExtent || Math.abs(f.z) > this.ringDeckHalfExtent)
      ) {
        const isLying = f.state === 'knockdown' || f.state === 'ko' || f.airLandBounce;
        this.enforceOuterRingBodyClearance(f, isLying, 1.0);
      }
    }
  }

  /**
   * Exact V60 0xFED980..0xFED9F5 outer-ring pedestal wall clearance:
   * Ensures NO part of a fighter outside the ring (full 1.84m lying head-to-feet span along facingYaw,
   * or 0.36m standing radius) can clip inside the ±ringDeckHalfExtent (4.02 / 6.03 / 8.04m) 50cm stone ring pedestal!
   * Uses V60 0xFED9B8 progressive push factor (smoothFactor < 1 while descending, 1.0 once grounded) so bodies
   * deflect smoothly off the stone rim mid-fall instead of teleporting +86cm sideways on touchdown!
   */
  private enforceOuterRingBodyClearance(f: FighterState, isLyingBody: boolean, smoothFactor = 1.0): void {
    if (!this.ringOutEnabled) return;
    const lim = this.ringDeckHalfExtent;
    const sinY = Math.abs(Math.sin(f.facingYaw));
    const cosY = Math.abs(Math.cos(f.facingYaw));
    // Full lying body extends ~0.92m along facingYaw (head/feet) and ~0.35m laterally; standing extends ~0.32m
    const halfX = isLyingBody ? 0.92 * sinY + 0.35 * cosY + 0.1 : 0.36;
    const halfZ = isLyingBody ? 0.92 * cosY + 0.35 * sinY + 0.1 : 0.36;
    const minX = lim + halfX;
    const minZ = lim + halfZ;
    // Only push if the fighter's body bounding box overlaps the ±lim stone ring square!
    if (Math.abs(f.x) < minX && Math.abs(f.z) < minZ) {
      const penX = minX - Math.abs(f.x);
      const penZ = minZ - Math.abs(f.z);
      const alpha = Math.max(0.05, Math.min(1.0, smoothFactor));
      if (penX <= penZ) {
        const sx = Math.sign(f.x) || 1;
        f.x += sx * penX * alpha;
        if (f.vx * sx < 0) f.vx = 0;
      } else {
        const sz = Math.sign(f.z) || 1;
        f.z += sz * penZ * alpha;
        if (f.vz * sz < 0) f.vz = 0;
      }
    }
  }

  /**
   * Authentic 1993 VF1 V60 Throw Range & Target Check (0x2ab5d..0x2abf0, IEEE-754 1.15f):
   * Opponent must be grounded, standing (not crouching/downed/thrown), and within grapple range.
   */
  private canThrowOpponent(att: FighterState, def: FighterState): boolean {
    if (this.activeThrow) return false;
    if (
      def.y > 0.25 ||
      def.state === 'knockdown' ||
      def.state === 'ko' ||
      def.state === 'ringout' ||
      def.state === 'thrown' ||
      def.state === 'throw_exec' ||
      def.state === 'crouch' ||
      def.state === 'guard_low' ||
      (def.state === 'attack' && (def.moveId === 'cp' || def.moveId === 'ck'))
    ) {
      return false;
    }
    // Exact V60 0xFF03E3..0xFF03F9 throw distance: 1.50m (#3FC00000), Wolf/Jeffry = 1.60m (#3FCCCCCD)
    const base = att.fighterId.replace(/-2p$/, '');
    const maxThrowDist = base === 'wolf' || base === 'jeffry' ? 1.60 : 1.50;
    return Math.hypot(def.x - att.x, def.z - att.z) <= maxThrowDist;
  }

  /**
   * Exact V60 Cmd[9] (`→→+P`) Auto-Mixup Dispatcher:
   * - Sarah & Jacky have `Cmd[9] = B2#13/14 (fl=0x0F, b4=0x02)` (Neckbreaker Drop throw)!
   *   When opponent is standing/guarding in throw range -> launches Neckbreaker Drop throw!
   *   When opponent crouches, jumps, or is out of throw range -> automatically executes Mid Rising Elbow
   *   (Sarah B1#56) / Beat Backfist (Jacky B2#199)! (Famous 1993 VF1 automatic 2-way mixup!)
   */
  private startDashPOrMixupThrow(f: FighterState, opp: FighterState): void {
    const fKey = f.fighterId.replace(/-2p$/, '');
    if ((fKey === 'sarah' || fKey === 'jacky') && this.canThrowOpponent(f, opp)) {
      this.startSynchronizedThrow(f, opp, 'throwF');
      return;
    }
    this.startAttack(f, 'dashP');
  }

  /**
   * V60 ROM-accurate Throw & Command Throw Resolver (0x1b820):
   * - Wolf Giant Swing: ←↙↓↘→ + P (classic arcade half-circle!) OR ← → + P+G!
   * - Back-Forward Command Throws (← → + P+G): Giant Swing (Wolf/Dural), Splash Mountain (Jeffry),
   *   Ryuubi (Akira), Hagakure (Kage), Daisharin (Pai/Lau)!
   * - Forward Command Throws (→ + P+G): Powerbomb (Wolf/Jeffry), Senpu (Pai), Tomoe (Kage),
   *   Knee Throw (Sarah/Jacky), Chrome Splash (Dural), Toushin Soutai (Akira)!
   * - Back Command Throws (← + P+G): Double-Arm Suplex (Wolf), Backbreaker (Jeffry), Tenfoot Toss (Kage),
   *   Fukuho (Akira), Ensei Return (Pai), Koen Tomoe (Lau), Chrome Tomoe (Dural)!
   * - Neutral P+G: Standard throw for all fighters EXCEPT Akira (who has Cmd[39]=NONE in 1993 VF1 ROM!).
   */
  private resolveThrowMove(
    fighterId: string,
    slot: 0 | 1,
    inp: FighterInput,
    allowHeldChord: boolean
  ): ThrowSlotId | null {
    const base = fighterId.replace(/-2p$/, '');
    const key = base.startsWith('akira') ? 'akira' : base;
    // Authentic 1993 VF1 ROM Slot 11: Akira has ZERO P+G throws!
    // His 3 paired animations (Cmd[34] 引っ掛け, Cmd[46] 鷂子穿林, Cmd[47] 心意把) are guard-breaks handled above.
    if (key === 'akira') return null;
    const recentBack = this.recentBackFrames[slot] > 0;
    const recentDown = this.recentDownFrames[slot] > 0;

    // Iconic 1993 VF1 Wolf Giant Swing half-circle command: ←↙↓↘→ + P!
    if (
      !allowHeldChord &&
      (key === 'wolf' || key === 'dural') &&
      inp.pPressed &&
      inp.forward &&
      recentBack &&
      recentDown &&
      hasFighterCmdThrow(key, 'throwBF')
    ) {
      this.recentBackFrames[slot] = 0;
      this.recentDownFrames[slot] = 0;
      return 'throwBF';
    }

    // Classic 1993 VF1 Jeffry Splash Mountain command alias: ↘ + P+K!
    if (
      !allowHeldChord &&
      (key === 'jeffry' || key === 'dural') &&
      inp.down &&
      inp.forward &&
      (inp.pkPressed || (inp.pPressed && inp.k) || (inp.kPressed && inp.p)) &&
      hasFighterCmdThrow(key, 'throwBF')
    ) {
      return 'throwBF';
    }

    const chord = allowHeldChord
      ? inp.throwPressed || (inp.p && inp.g)
      : inp.throwPressed || (inp.pPressed && inp.g) || (inp.gPressed && inp.p);
    if (!chord) return null;

    // Priority 1: ← → + P+G (e.g. Wolf Giant Swing, Jeffry Splash Mountain, Akira Ryuubi, Pai/Lau Daisharin, Kage Hagakure!)
    if (inp.forward && recentBack && hasFighterCmdThrow(key, 'throwBF')) {
      this.recentBackFrames[slot] = 0;
      return 'throwBF';
    }
    // Priority 2: → + P+G (Sarah & Jacky Cmd[10]=0xFFFF: their Neckbreaker Drop B2#13 is Cmd[9] →→+P, NOT →+P+G!)
    if (inp.forward) {
      if (key !== 'sarah' && key !== 'jacky' && hasFighterCmdThrow(key, 'throwF')) return 'throwF';
      return 'throw'; // Akira →+P+G = 倒身捜腿 (Cmd[34] B2#572)!
    }
    // Priority 3: ← + P+G
    if (inp.back) {
      if (hasFighterCmdThrow(key, 'throwB')) return 'throwB';
      return key === 'akira' ? 'throw' : 'throw';
    }
    // Priority 4: Neutral P+G (Akira has NO neutral P+G throw in 1993 VF1 ROM!)
    if (key === 'akira') return null;
    return 'throw';
  }

  private getMoveWhooshTier(moveId: MoveId): 'light' | 'medium' | 'heavy' {
    switch (moveId) {
      case 'p1':
      case 'p2':
      case 'cp':
      case 'jp':
        return 'light';
      case 'pppk':
      case 'pppkLow':
      case 'ppbpK':
      case 'ppk':
      case 'kk':
      case 'bk':
      case 'bp':
      case 'dfP':
      case 'dfK':
      case 'dashP':
      case 'dashK':
      case 'sigPK':
      case 'sigKG':
      case 'somersault':
      case 'pounce':
        return 'heavy';
      default:
        return 'medium';
    }
  }

  /**
   * 100% NEC V60 ROM-Exact Move Voice Row & Custom Hit-SFX Table (extracted from epr-16080.4+81.5
   * opcode `0xF7 <row>` @ 0xFEDDFE -> 0xFDA6D7 and script byte b[27] -> 1701[R19] -> 0xFDA83F!):
   * Moves absent here have NO `0xF7` opcode in the ROM (whoosh only — zero random kiai!).
   */
  private static readonly V60_MOVE_VOICE_ROW: Record<string, Partial<Record<MoveId, number>>> = {
    akira:  { bp: 4, dfP: 1, dashP: 1, throw: 0, throwB: 0, throwBF: 0, pounce: 1 },
    pai:    { pppk: 4, pppkLow: 4, throw: 0, throwF: 0, throwB: 0, throwBF: 0, pounce: 1 },
    lau:    { pppk: 4, pppkLow: 4, throw: 0, throwB: 0, throwBF: 0, pounce: 1 },
    wolf:   { bp: 4, dashP: 1, throw: 2, throwF: 0, throwB: 2, throwBF: 0, pounce: 1 },
    jeffry: { throw: 2, throwF: 0, throwB: 0, throwBF: 0, pounce: 4 },
    kage:   { throw: 0, throwF: 0, throwB: 2, throwBF: 0, pounce: 4 },
    sarah:  { throw: 0, throwF: 0, pounce: 1 },
    jacky:  { throw: 0, throwF: 0, pounce: 1 },
    dural:  {}, // Silent in VF1 ROM (all columns 0x0 in 0xFDA6D7)
  };

  private static readonly V60_MOVE_HIT_SFX_IDX: Record<string, Partial<Record<MoveId, number>>> = {
    akira:  { bp: 2, dfP: 1, dashP: 3, jk: 5 },
    // Exact V60 ROM 0xFC3F9D (vid=770 B2#528) & 0xFC179A (vid=66 B1#65): Pai & Lau ↖+K / P-P-P-↖+K have customSfx=0 (normal heavy kick #20, NOT Sarah somersault #41+#43!)
    pai:    { pppk: 4, jk: 5 },
    lau:    { pppk: 4, jk: 5 },
    wolf:   { jk: 5 },
    jeffry: { jk: 5 },
    kage:   { jk: 5 },
    sarah:  { bp: 10, somersault: 9, jk: 5 },
    jacky:  { bp: 10, somersault: 9, jk: 5 },
    dural:  { dfP: 1, sigPK: 2, somersault: 9, jk: 5 },
  };

  private getV60MoveVoiceRow(fighterId: string, moveId: MoveId, isHighPounce = false): number | undefined {
    const base = fighterId.replace(/-2p$/, '');
    const key = base.startsWith('akira') ? 'akira' : base;
    // Exact V60 ROM high-leap pounce (278[R17]): Jeffry B2#85 (vid=327) & Kage B2#197 (vid=439) emit 0xF7 row 1
    // (whereas their short pounces B2#504 vid=746 & B2#508 vid=750 emit 0xF7 row 4!)
    if (moveId === 'pounce' && isHighPounce && (key === 'jeffry' || key === 'kage')) {
      return 1;
    }
    return Vf1CombatEngine.V60_MOVE_VOICE_ROW[key]?.[moveId];
  }

  private getV60HitSfxIdx(fighterId: string, moveId: MoveId): number {
    const base = fighterId.replace(/-2p$/, '');
    const key = base.startsWith('akira') ? 'akira' : base;
    return Vf1CombatEngine.V60_MOVE_HIT_SFX_IDX[key]?.[moveId] ?? 0;
  }

  /**
   * Emit authentic VF1 MultiPCM Chip 1 swing air-whoosh (#1/#2/#3) + exact V60 0xF7 voice row
   * RIGHT at limb acceleration (zero Math.random kiai!).
   */
  private emitMoveWhooshIfDue(f: FighterState, timing: { startup60: number }): void {
    if (f.moveWhooshPlayed || !f.moveId) return;
    if (f.moveId === 'throw' || f.moveId === 'throwF' || f.moveId === 'throwB' || f.moveId === 'throwBF') {
      if (f.moveFrame < 4) return;
    } else {
      const whooshFrame = Math.max(1, timing.startup60 - 5);
      if (f.moveFrame < whooshFrame) return;
    }
    f.moveWhooshPlayed = true;
    const voiceRow = this.getV60MoveVoiceRow(f.fighterId, f.moveId, f.pounceIsHigh);
    this.sfxQueue.push({
      kind: 'whoosh',
      whooshTier: this.getMoveWhooshTier(f.moveId),
      fighterId: voiceRow !== undefined ? f.fighterId : undefined,
      voiceRow,
    });
  }

  private sampleClipRootXZ(clip: DecodedRomMotion, frame30: number): [number, number] {
    const T = clip.frameCount;
    if (T <= 1) return [clip.channels[0] ?? 0, clip.channels[2 * T] ?? 0];
    const f = Math.max(0, Math.min(T - 1.0001, frame30));
    const f0 = Math.floor(f);
    const f1 = Math.min(T - 1, f0 + 1);
    const a = f - f0;
    const x = clip.channels[f0] + (clip.channels[f1] - clip.channels[f0]) * a;
    const zBase = 2 * T;
    const z = clip.channels[zBase + f0] + (clip.channels[zBase + f1] - clip.channels[zBase + f0]) * a;
    return [x, z];
  }

  private sampleClipRootXYZ(clip: DecodedRomMotion, frame30: number): [number, number, number] {
    const T = clip.frameCount;
    if (T <= 1) return [clip.channels[0] ?? 0, clip.channels[T] ?? 0, clip.channels[2 * T] ?? 0];
    const f = Math.max(0, Math.min(T - 1.0001, frame30));
    const f0 = Math.floor(f);
    const f1 = Math.min(T - 1, f0 + 1);
    const a = f - f0;
    const x = clip.channels[f0] + (clip.channels[f1] - clip.channels[f0]) * a;
    const y = clip.channels[T + f0] + (clip.channels[T + f1] - clip.channels[T + f0]) * a;
    const zBase = 2 * T;
    const z = clip.channels[zBase + f0] + (clip.channels[zBase + f1] - clip.channels[zBase + f0]) * a;
    return [x, y, z];
  }

  private applyAttackRootAdvance(
    f: FighterState,
    spec: { lungeSpeed: number },
    timing: { activeEnd60: number },
    fwdX: number,
    fwdZ: number,
    fallbackScale: number
  ): void {
    if (f.attackUseRomRoot && this.motionCatalog && f.moveId) {
      const clip = resolveAttackRomClip(this.motionCatalog, f.fighterId, f.moveId, !!f.p1IsFar);
      if (clip) {
        const [curX, curZ] = this.sampleClipRootXZ(clip, f.moveFrame * 0.5);
        const dxL = curX - (f.attackPrevRootX ?? curX);
        const dzL = curZ - (f.attackPrevRootZ ?? curZ);
        f.attackPrevRootX = curX;
        f.attackPrevRootZ = curZ;
        const cosY = Math.cos(f.facingYaw);
        const sinY = Math.sin(f.facingYaw);
        f.x += -dxL * cosY + dzL * sinY;
        f.z += dxL * sinY + dzL * cosY;
        return;
      }
    }
    if (f.moveFrame <= timing.activeEnd60 && spec.lungeSpeed > 0) {
      const lunge = spec.lungeSpeed * fallbackScale * (1 - f.moveFrame / (timing.activeEnd60 + 4));
      f.x += fwdX * lunge * DT;
      f.z += fwdZ * lunge * DT;
    }
  }

  /**
   * Buffer combo chain follow-ups cleanly without dropping early/late human taps on p3 (PPPK),
   * without swallowing K when P also rises on p3, and without overwriting an already-buffered
   * p3 with ppk when a brisk human taps P-P-P-K!
   */
  private bufferComboInput(f: FighterState, inp: FighterInput | null): void {
    if (!inp || f.state !== 'attack' || !f.moveId) return;
    const dir = { down: inp.down, back: inp.back, up: inp.up };
    const handlePress = (btn: 'p' | 'k') => {
      if (!f.moveId) return;
      // If a chain move (e.g. p3) is ALREADY queued to fire on chain60, check if this new tap
      // chains from THAT queued move (e.g. p3 -> pppk / pppkLow / somersault) instead of overwriting p3!
      if (f.bufferedChain) {
        const chainedAfter = getFighterComboNext(f.fighterId, f.bufferedChain, btn, dir);
        if (chainedAfter) {
          f.nextBufferedChain = chainedAfter;
          return;
        }
      }
      const next = getFighterComboNext(f.fighterId, f.moveId, btn, dir);
      if (next) {
        f.bufferedChain = next;
        f.nextBufferedChain = null;
      }
    };
    if (inp.pPressed) handlePress('p');
    if (inp.kPressed) handlePress('k');
  }

  private startAttack(f: FighterState, moveId: MoveId, carryBufferedChain: MoveId | null = null): void {
    this.clearRecoveryEdges(f.slot);
    const prevMove = f.state === 'attack' ? f.moveId : null;
    const prevWasP1Far = !!f.p1IsFar;
    const prevRootX = f.attackPrevRootX ?? 0;
    const prevRootZ = f.attackPrevRootZ ?? 0;

    f.state = 'attack';
    f.stateFrame = 0;
    f.moveId = moveId;
    f.moveFrame = 0;
    f.moveHasHit = false;
    f.moveWhooshPlayed = false;
    f.moveHitCount = 0;
    f.guardBlockFrames = 0;
    f.bufferedChain = carryBufferedChain;
    f.nextBufferedChain = null;
    f.lastMoveLabel = getFighterMoveLabel(f.fighterId, moveId, prevMove);

    // V60 0xFEAA08 (#3FC00000 = 1.50m): standing P selects 0x0C[R17] stepping punch when dist > 1.50m!
    const opp = f.slot === 0 ? this.p2 : this.p1;
    f.p1IsFar = (moveId === 'p1' || moveId === 'wsK') && Math.hypot(opp.x - f.x, opp.z - f.z) > 1.50;

    // Exact V60 B2#39 (vid=281, Sarah/Jacky 0x60[R17] turnK): b[8]=0x01, clip rYaw starts at +172.2° -> 0.0°,
    // so flip facingYaw by 180° immediately on frame 0 so visual start matches current back-turned stance!
    const fBaseStart = f.fighterId.replace(/-2p$/, '');
    if (moveId === 'turnK' && (fBaseStart === 'sarah' || fBaseStart === 'jacky')) {
      this.flipFacingYaw180(f);
    }

    // V60 0xFED337 & 0xFEE098..0xFEE0BA: drive grounded attack displacement from exact ROM channels[0,2]!
    f.attackUseRomRoot = false;
    f.attackPrevRootX = 0;
    f.attackPrevRootZ = 0;
    if (this.motionCatalog && moveId !== 'pounce' && moveId !== 'jp' && moveId !== 'jk') {
      const clip = resolveAttackRomClip(this.motionCatalog, f.fighterId, moveId, f.p1IsFar);
      if (clip && clip.frameCount > 1) {
        const T = clip.frameCount;
        const zBase = 2 * T;
        const z0 = clip.channels[zBase];
        let maxZ = z0;
        for (let i = 1; i < T; i++) {
          const z = clip.channels[zBase + i];
          if (z > maxZ) maxZ = z;
        }
        // Use exact ROM root-XZ for all forward-stepping clips AND Kage's genuine backflip somersault;
        // keep lunge fallback only for velocity-only clips (dZ==0) or turn-around clips (b5=0x61, maxZ==z0).
        if (maxZ - z0 >= 0.025 || moveId === 'somersault') {
          f.attackUseRomRoot = true;
          const isKeepOrigChain =
            (moveId === 'p2' && prevMove === 'p1' && !prevWasP1Far) ||
            (moveId === 'p3' && prevMove === 'p2');
          if (isKeepOrigChain && z0 > prevRootZ) {
            // V60 0xFEE09D (b5 bit 7 = keepOrig): continue smoothly in same combo origin!
            f.attackPrevRootX = prevRootX;
            f.attackPrevRootZ = prevRootZ;
          } else {
            // V60 0xFEE0A9: bake prior world pos & start new clip from its frame 0
            f.attackPrevRootX = clip.channels[0];
            f.attackPrevRootZ = z0;
          }
        }
      }
    }
  }

  /** Authentic 1993 VF1 V60 0xFF5F6F pounce scripts: 208[R17] (short) vs 278[R17] (high-leap) + sec[2] (66F/670) + sec[6] (669, 170A, 1702, 1706) */
  private static readonly V60_POUNCE_208_278: Record<
    string,
    {
      shortDmg: number;
      highDmg: number;
      shortHit30: number;
      highHit30: number;
      shortDur30: number;
      highDur30: number;
      highHold66F: number;
      highImpact670: number;
      highG669: number;
      high170A: number;
      highOffX1702: number;
      highOffZ1706: number;
    }
  > = {
    akira:  { shortDmg: 20, highDmg: 20, shortHit30: 5,  highHit30: 5,  shortDur30: 36, highDur30: 36, highHold66F: 18, highImpact670: 19, highG669: 1.0, high170A: 20, highOffX1702: 0.00, highOffZ1706: 0.60 }, // 0x1b6 (278=NONE)
    pai:    { shortDmg: 30, highDmg: 40, shortHit30: 7,  highHit30: 7,  shortDur30: 41, highDur30: 41, highHold66F: 18, highImpact670: 19, highG669: 2.0, high170A: 18, highOffX1702: 0.00, highOffZ1706: 0.14 }, // 0x1e8 / 0x326
    lau:    { shortDmg: 30, highDmg: 25, shortHit30: 11, highHit30: 11, shortDur30: 35, highDur30: 35, highHold66F: 11, highImpact670: 19, highG669: 1.0, high170A: 22, highOffX1702: 0.00, highOffZ1706: 0.15 }, // 0x17d / 0x333
    wolf:   { shortDmg: 30, highDmg: 40, shortHit30: 24, highHit30: 24, shortDur30: 37, highDur30: 37, highHold66F: 17, highImpact670: 18, highG669: 3.0, high170A: 20, highOffX1702: 0.50, highOffZ1706: 0.26 }, // 0x1d5 / 0x325
    jeffry: { shortDmg: 30, highDmg: 40, shortHit30: 20, highHit30: 18, shortDur30: 56, highDur30: 50, highHold66F: 15, highImpact670: 17, highG669: 1.0, high170A: 25, highOffX1702: 0.00, highOffZ1706: 0.32 }, // 0x2ea / 0x147
    kage:   { shortDmg: 40, highDmg: 30, shortHit30: 21, highHit30: 7,  shortDur30: 45, highDur30: 65, highHold66F: 24, highImpact670: 25, highG669: 1.0, high170A: 26, highOffX1702: 0.00, highOffZ1706: 0.00 }, // 0x2ee / 0x1b7
    sarah:  { shortDmg: 30, highDmg: 40, shortHit30: 28, highHit30: 28, shortDur30: 43, highDur30: 43, highHold66F: 18, highImpact670: 19, highG669: 2.0, high170A: 20, highOffX1702: 0.26, highOffZ1706: 0.25 }, // 0x1d6 / 0x327
    jacky:  { shortDmg: 30, highDmg: 40, shortHit30: 28, highHit30: 28, shortDur30: 43, highDur30: 43, highHold66F: 18, highImpact670: 19, highG669: 2.0, high170A: 20, highOffX1702: 0.26, highOffZ1706: 0.25 }, // 0x1d6 / 0x327
    dural:  { shortDmg: 30, highDmg: 30, shortHit30: 7,  highHit30: 7,  shortDur30: 65, highDur30: 65, highHold66F: 24, highImpact670: 25, highG669: 1.0, high170A: 26, highOffX1702: 0.00, highOffZ1706: 0.00 }, // 0x1b7 / 0x1b7
  };

  private getPounceTbl(fighterId: string) {
    const base = fighterId.replace(/-2p$/, '');
    const key = base.startsWith('akira') ? 'akira' : base;
    // Prototype / unused ROM fighters (siba-unused, beta-b1-278, beta-b1-294) fall back to Akira's complete V60 pounce table
    // matching combatPose.ts V60_FIGHTER_MOTIONS.akira so high/short pounce physics & clip length never desync or stall!
    return Vf1CombatEngine.V60_POUNCE_208_278[key] ?? Vf1CombatEngine.V60_POUNCE_208_278.akira;
  }

  private getPounceEndFrame60(f: FighterState, fallbackTotal60: number): number {
    if (f.moveId === 'pounce' && f.pounceIsHigh && f.pounceLandedAtFrame > 0) {
      const pTbl = this.getPounceTbl(f.fighterId);
      const dur30 = pTbl ? pTbl.highDur30 : Math.round(fallbackTotal60 * 0.5);
      const impact30 = f.pounceImpact670 || (pTbl ? pTbl.highImpact670 : 19);
      return f.pounceLandedAtFrame + Math.max(8, (dur30 - impact30) * 2);
    }
    return fallbackTotal60;
  }

  /** Authentic 1993 VF1 Leaping Down Attack (↑+P Pounce — 1:1 port of V60 0xFEC889..0xFECAF2 + 0xFECE4E!) */
  private startPounceAttack(f: FighterState, opp: FighterState, startY = 0): void {
    this.startAttack(f, 'pounce');
    const timing = getFighterMoveTiming(f.fighterId, 'pounce');
    const isHigh = startY > 0.04;
    f.pounceIsHigh = isHigh;
    f.pounceLandedAtFrame = 0;
    // V60 fecb0b..fecb19: snapshot opponent world position (opp.x, opp.z) minus strike standoff (0.45m)
    const rawDx = opp.x - f.x;
    const rawDz = opp.z - f.z;
    const rawDist = Math.hypot(rawDx, rawDz);
    const ux = rawDist > 0.001 ? rawDx / rawDist : Math.sin(f.facingYaw);
    const uz = rawDist > 0.001 ? rawDz / rawDist : Math.cos(f.facingYaw);
    let targetX = opp.x - ux * 0.45;
    let targetZ = opp.z - uz * 0.45;
    // When targeting a ringed-out opponent lying (or still tumbling) outside the ring deck,
    // NEVER let the 0.45m standoff pull the landing point back onto the ring deck!
    const oppIsOffDeck =
      this.ringOutEnabled &&
      (opp.state === 'ringout' ||
        Math.abs(opp.x) > this.ringDeckHalfExtent ||
        Math.abs(opp.z) > this.ringDeckHalfExtent);
    if (oppIsOffDeck) {
      const targetStillOnDeck =
        Math.abs(targetX) <= this.ringDeckHalfExtent + 0.18 &&
        Math.abs(targetZ) <= this.ringDeckHalfExtent + 0.18;
      if (targetStillOnDeck) {
        const outSignX = Math.abs(opp.x) >= Math.abs(opp.z) ? Math.sign(opp.x) || Math.sign(ux) || 1 : 0;
        const outSignZ = Math.abs(opp.z) > Math.abs(opp.x) ? Math.sign(opp.z) || Math.sign(uz) || 1 : 0;
        targetX = outSignX !== 0 ? outSignX * Math.max(Math.abs(opp.x), this.ringDeckHalfExtent + 0.38) : opp.x;
        targetZ = outSignZ !== 0 ? outSignZ * Math.max(Math.abs(opp.z), this.ringDeckHalfExtent + 0.38) : opp.z;
      }
    }
    f.pounceTargetOffDeck = oppIsOffDeck;
    const dx = targetX - f.x;
    const dz = targetZ - f.z;
    const pTbl = this.getPounceTbl(f.fighterId);
    f.pounceHold66F = pTbl?.highHold66F ?? 18;
    f.pounceImpact670 = pTbl?.highImpact670 ?? 19;
    const targetFloorY = oppIsOffDeck ? OUTER_GROUND_Y : this.getFloorYAt(targetX, targetZ);
    if (isHigh && pTbl) {
      // Exact 1:1 port of V60 fe01f9 (0x3C32675B = 9.80001 m/s^2) + fec966..feca19:
      //   eff_g = 669[R25] * 9.80001 m/s^2    (1.0 / 2.0 / 3.0 from sec[6]!)
      //   T     = 170A[R25] / 30 s            (exact 30Hz high-leap pounce flight duration @ 0xFEC966!)
      //   vy    = 0.5 * eff_g * T + (targetFloorY - startY) / T
      const V60_G = 9.80001;
      const effG = pTbl.highG669 * V60_G;
      const tFrames30 = pTbl.high170A;
      const flightTime = tFrames30 / 30;
      const flightFrames60 = tFrames30 * 2;
      f.y = startY;
      f.vy = 0.5 * effG * flightTime + (targetFloorY - startY) / flightTime;
      f.pounceGravity = -effG;
      f.pounceHitFrame60 = flightFrames60;
      f.pounceStepX = dx / flightFrames60;
      f.pounceStepZ = dz / flightFrames60;
    } else if (oppIsOffDeck) {
      // Short-hop pounce vaulting off the ring deck onto a ringed-out opponent at OUTER_GROUND_Y (-0.50m):
      // launch a crisp real parabolic arc over the stone rim so it lands directly on the outer-ground target!
      f.pounceIsHigh = false;
      const hitFrame60 = Math.max(18, timing.startup60);
      const flightTime = hitFrame60 / 60;
      const effG = 14.5;
      f.pounceHitFrame60 = hitFrame60;
      f.pounceStepX = dx / hitFrame60;
      f.pounceStepZ = dz / hitFrame60;
      f.y = Math.max(f.y, 0.04);
      f.vy = 0.5 * effG * flightTime + (targetFloorY - f.y) / flightTime;
      f.pounceGravity = -effG;
    } else {
      // Grounded short-hop pounce (V60 208[R17] -> FEE054): drive vertical arc from ROM Bank 2 rY curve.
      f.pounceIsHigh = false;
      // CRITICAL: Arrive ON the exact ROM Bank 2 ground-impact frame `timing.startup60` (hitA30*2),
      // NOT the limb index stored in shortHit30 (which made Sarah/Jacky/Wolf arrive AFTER activeEnd expired!).
      const hitFrame60 = Math.max(12, timing.startup60);
      const remainingFrames = Math.max(1, hitFrame60 - f.moveFrame + 1);
      f.pounceHitFrame60 = hitFrame60;
      f.pounceStepX = dx / remainingFrames;
      f.pounceStepZ = dz / remainingFrames;
      f.y = 0;
      f.vy = 0;
      f.pounceGravity = 0;
    }
    f.vx = 0;
    f.vz = 0;
    f.lastMoveLabel = isHigh ? '大ジャンプダウン攻撃 (↑+P)' : 'ダウン攻撃 (↑+P)';
    if (rawDist > 0.15) {
      f.facingYaw = Math.atan2(rawDx, rawDz);
    }
  }

  private resolveBodyCollision(p1Rig: FighterRig | null = null, p2Rig: FighterRig | null = null): void {
    // V60 0xFFB02B..0xFFB330 + 0xFD8E5D (30 bone collision spheres) + 0xFFBFE3..0xFFC437 (exact pushbox rules):
    // - Skip during throw lock (bit 0x1A), ring-out (bit 0x19), or diving pounce
    if (this.activeThrow) return;
    if (
      this.p1.state === 'ringout' ||
      this.p2.state === 'ringout' ||
      this.p1.state === 'throw_exec' ||
      this.p2.state === 'throw_exec' ||
      this.p1.state === 'thrown' ||
      this.p2.state === 'thrown' ||
      (this.p1.state === 'attack' && this.p1.moveId === 'pounce') ||
      (this.p2.state === 'attack' && this.p2.moveId === 'pounce')
    ) {
      return;
    }
    if (Math.abs(this.p1.y - this.p2.y) > 0.65) return;

    const dx = this.p2.x - this.p1.x;
    const dz = this.p2.z - this.p1.z;
    const dist = Math.hypot(dx, dz);

    // Exact V60 0xFFA12B..0xFFA147 (156[R25]): signed separation along fight-axis (-41[R25])!
    // Only apply crossedOver push-normal fallback at actual close-body crossover (dist < 0.45m),
    // NEVER when fighters are separated but turned off-axis (which previously shoved fighters sideways off-axis!).
    const faceX = Math.sin(this.p1.facingYaw);
    const faceZ = Math.cos(this.p1.facingYaw);
    const signedFwdSep = dx * faceX + dz * faceZ;
    const crossedOver = dist < 0.45 && signedFwdSep < 0.20;
    const nx = crossedOver ? faceX : dist > 0.001 ? dx / dist : faceX;
    const nz = crossedOver ? faceZ : dist > 0.001 ? dz / dist : faceZ;

    const p1Down = this.p1.state === 'knockdown' || this.p1.state === 'getup' || this.p1.state === 'ko';
    const p2Down = this.p2.state === 'knockdown' || this.p2.state === 'getup' || this.p2.state === 'ko';
    const p1Atk = this.p1.state === 'attack';
    const p2Atk = this.p2.state === 'attack';
    const anyCrouch =
      this.p1.state === 'crouch' ||
      this.p2.state === 'crouch' ||
      this.p1.state === 'guard_low' ||
      this.p2.state === 'guard_low';

    const p1AirHigh = this.p1.y > 0.45 || this.p1.state === 'juggle';
    const p2AirHigh = this.p2.y > 0.45 || this.p2.state === 'juggle';
    // Exact V60 0xFFB02B..0xFFB330: transform all 30 spheres from 0xFD8E5D and compute max penetration 152[R25]
    let overlap = 0;
    if (p1Rig && p2Rig && !p1Down && !p2Down && dist < 1.80) {
      // Exact V60 0xFF9D29 (7 u16) + 0xFF9E8F (bit #E) + 0xFFAA19..0xFFAA81:
      // During startup/recovery of body/elbow/shoulder-charge moves (vid ∈ {57, 99, 241, 243, 246, 282, 863} —
      // incl. Akira 裡門頂肘 241, 猛虎硬爬山 243, 鉄山靠 246, Dural fp 57 / sigPK 246), V60 masks ALL 26 arm/leg
      // spheres out of BOTH fighters' pushboxes (0x3FFFFFFF ^ 0x3FFFDFF8 = 0x2007 -> ONLY {0, 1, 2, 13} core torso/pelvis/head!)
      // so front legs/arms NEVER pre-push the opponent out of body-check / elbow range before hitA30!
      const isCoreOnlyMove = (f: FighterState): boolean => {
        if (f.state !== 'attack' || !f.moveId) return false;
        const rMove = getV60RomMoveData(f.fighterId, f.moveId);
        if (!rMove) return false;
        const v = rMove.vid;
        return v === 57 || v === 99 || v === 241 || v === 243 || v === 246 || v === 282 || v === 863;
      };
      const isInActiveHit = (f: FighterState): boolean => {
        if (f.state !== 'attack' || !f.moveId) return false;
        const t = getFighterMoveTiming(f.fighterId, f.moveId);
        return f.moveFrame >= t.startup60 && f.moveFrame <= t.activeEnd60;
      };
      const v60BitE =
        !isInActiveHit(this.p1) &&
        !isInActiveHit(this.p2) &&
        (isCoreOnlyMove(this.p1) || isCoreOnlyMove(this.p2));

      const p1StrikeMask = new Uint8Array(30);
      const p2StrikeMask = new Uint8Array(30);
      if (v60BitE) {
        // Exact V60 0xFFAA30 + 0xFFAA47: keep ONLY spheres {0, 1, 2, 13} (torso L/R, pelvis, head)
        // NOTE: Do NOT strip torso {0, 1} here — core torso pushbox prevents Akira 鉄山靠 from passing through P2!
        for (let i = 0; i < 30; i++) {
          if (i !== 0 && i !== 1 && i !== 2 && i !== 13) {
            p1StrikeMask[i] = 1;
            p2StrikeMask[i] = 1;
          }
        }
      } else {
        const markStrikeSpheres = (f: FighterState, mask: Uint8Array) => {
          if (f.state !== 'attack' || !f.moveId || this.tickContactKind === 'guard') return;
          const rMove = getV60RomMoveData(f.fighterId, f.moveId);
          const limbIdx = rMove?.limb ?? 0;
          const spheres = limbIdx > 0 ? V60_FD933E_LIMBS[limbIdx] : undefined;
          if (spheres && spheres.length > 0) {
            for (let k = 0; k < spheres.length; k++) mask[spheres[k]] = 1;
          }
        };
        markStrikeSpheres(this.p1, p1StrikeMask);
        markStrikeSpheres(this.p2, p2StrikeMask);
      }

      for (let i = 0; i < 30; i++) {
        const [bKey, lx, ly, lz] = V60_FD8E5D_SPHERES[i];
        const skip1 = p1StrikeMask[i] === 1;
        _sSkip1[i] = skip1 ? 1 : 0;
        if (!skip1) {
          _colPosTmp.set(lx, ly, lz).applyMatrix4(p1Rig.joints[bKey].matrixWorld);
          _sPos1[i * 3] = _colPosTmp.x;
          _sPos1[i * 3 + 1] = _colPosTmp.y;
          _sPos1[i * 3 + 2] = _colPosTmp.z;
        }
        const skip2 = p2StrikeMask[i] === 1;
        _sSkip2[i] = skip2 ? 1 : 0;
        if (!skip2) {
          _colPosTmp.set(lx, ly, lz).applyMatrix4(p2Rig.joints[bKey].matrixWorld);
          _sPos2[i * 3] = _colPosTmp.x;
          _sPos2[i * 3 + 1] = _colPosTmp.y;
          _sPos2[i * 3 + 2] = _colPosTmp.z;
        }
      }

      let maxPen = 0;
      for (let i = 0; i < 30; i++) {
        if (_sSkip1[i]) continue;
        const ax = _sPos1[i * 3], ay = _sPos1[i * 3 + 1], az = _sPos1[i * 3 + 2];
        const rA = V60_FD8E5D_SPHERES[i][4];
        for (let j = 0; j < 30; j++) {
          if (_sSkip2[j]) continue;
          const bx = _sPos2[j * 3], by = _sPos2[j * 3 + 1], bz = _sPos2[j * 3 + 2];
          const rSum = rA + V60_FD8E5D_SPHERES[j][4];
          const ddx = ax - bx, ddy = ay - by, ddz = az - bz;
          const dSq = ddx * ddx + ddy * ddy + ddz * ddz;
          if (dSq < rSum * rSum) {
            const pen = rSum - Math.sqrt(dSq);
            if (pen > maxPen) maxPen = pen;
          }
        }
      }
      // V60 0xFFC011..0xFFC08D exact penetration scale:
      // - Clean hit (bit 1/2 -> 0xFFC071): 0.5x (#3F000000)
      // - Guard (bit #C -> 0xFFC052) or neutral/walk: 1.0x (#3F800000)
      const scale = this.tickContactKind === 'hit' ? 0.5 : 1.0;
      // V60 0xFFA12B..0xFFC15C: pelvis floor 0.20m (#3E4CCCCD) + 30-sphere penetration
      // CRITICAL: Use scalar pelvis distance `dist` (NOT signedFwdSep!), because when a fighter's back is turned
      // to the opponent (signedFwdSep < 0), `0.20 - signedFwdSep` would create a huge phantom overlap (> 1.0m)
      // and teleport the opponent completely out of back-turn kick/punch range!
      // Do NOT apply 2D ground-pelvis separation floor while one fighter is airborne high above the other (juggle/leap)!
      const pelvisFloor = p1AirHigh || p2AirHigh ? 0 : Math.max(0, 0.20 - dist);
      overlap = Math.max(pelvisFloor, maxPen * scale);
    } else {
      const vertGap = Math.abs(this.p1.y - this.p2.y);
      const minSep =
        vertGap > 0.60 || p1AirHigh || p2AirHigh
          ? 0.22
          : p1Down || p2Down
            ? 0.62
            : anyCrouch
              ? MIN_SEPARATION_CROUCH
              : MIN_SEPARATION;
      overlap = Math.max(0, minSep - dist);
    }

    if (overlap <= 0.0005) return;

    // V60 0xFFC343..0xFFC35C: downed vs standing -> push ONLY the standing fighter (100%); never slide downed fighter!
    if (p2Down && !p1Down) {
      this.p1.x -= nx * overlap;
      this.p1.z -= nz * overlap;
    } else if (p1Down && !p2Down) {
      this.p2.x += nx * overlap;
      this.p2.z += nz * overlap;
    } else if (p1Atk !== p2Atk) {
      // V60 0xFFC35F..0xFFC36D (xor R0, R1; test1 #D): attacking fighter pushes non-attacking fighter (100%)!
      if (p1Atk) {
        this.p2.x += nx * overlap;
        this.p2.z += nz * overlap;
      } else {
        this.p1.x -= nx * overlap;
        this.p1.z -= nz * overlap;
      }
    } else {
      // V60 0xFFC36F..0xFFC3E7: symmetric 50%/50% split (#3F000000 = 0.5f)
      const half = overlap * 0.5;
      this.p1.x -= nx * half;
      this.p1.z -= nz * half;
      this.p2.x += nx * half;
      this.p2.z += nz * half;
    }
  }

  private checkRingOut(): void {
    if (this.phase !== 'fighting') return;
    const lim = this.ringHalfExtent;
    if (!this.ringOutEnabled) {
      // Soft invisible wall when no stage ring is loaded
      for (const f of [this.p1, this.p2]) {
        f.x = Math.max(-lim, Math.min(lim, f.x));
        f.z = Math.max(-lim, Math.min(lim, f.z));
      }
      return;
    }

    // Exact 1993 VF1 V60 0xFED536..0xFED7B9 Ring-Out rule:
    // - Airborne fighters (jumping, juggled, mid-air attack) do NOT lose in mid-air merely by crossing the ring border!
    //   They keep flying/falling under gravity and ONLY trigger Ring Out when their body/feet ACTUALLY TOUCH
    //   the outer arena ground (OUTER_GROUND_Y = -0.50m)! If both jump/fly out, whoever touches the ground FIRST loses!
    // - Grounded fighters (standing / hitstun / downed overhang at y ~ 0) stepping/slipping off the ledge lose via edge-slip.
    const candidates: Array<{
      loser: FighterState;
      winner: FighterState;
      isDowned: boolean;
      touchedOuterGround: boolean;
      effLim: number;
      priorityY: number;
    }> = [];

    for (const [loser, winner] of [
      [this.p1, this.p2],
      [this.p2, this.p1],
    ] as const) {
      const isDowned = loser.state === 'knockdown' || loser.state === 'ko';
      // Exact V60 0xFED61F..0xFED628 (#6E03 & -12[R25]): supine overhang tip-off ONLY triggers once the fighter's
      // back is ACTUALLY lying on the ring mat (NEVER snap an upright low-sweep victim on stateFrame=0 straight
      // into flat B1#83/B1#73 before they have even fallen!).
      const isLyingFlat =
        isDowned && (!!loser.postThrowDown || !!loser.airLandBounce || loser.stateFrame >= 34);
      const effLim = isLyingFlat ? lim - 0.14 : lim;
      if (Math.abs(loser.x) <= effLim && Math.abs(loser.z) <= effLim) continue;

      const touchedOuterGround = loser.y <= OUTER_GROUND_Y + 0.03;
      const isAirborne =
        !touchedOuterGround &&
        (loser.y > 0.02 ||
          loser.vy > 0.25 ||
          loser.state === 'jump' ||
          loser.state === 'juggle' ||
          (isDowned && !isLyingFlat) ||
          loser.y < -0.02);

      // Still airborne above the outer arena ground (or still falling from a low sweep on the ring): DO NOT Ring Out yet!
      if (isAirborne) continue;

      candidates.push({
        loser,
        winner,
        isDowned: isLyingFlat,
        touchedOuterGround,
        effLim,
        priorityY: loser.y,
      });
    }

    if (candidates.length === 0) return;
    // If both fighters somehow triggered on the exact same tick, whoever reached lower (touched outer ground deeper) loses first!
    candidates.sort((a, b) => a.priorityY - b.priorityY);
    const { loser, winner, isDowned, touchedOuterGround, effLim } = candidates[0];

    {
      {
        const edgeOutX = Math.abs(loser.x) >= Math.abs(loser.z) ? Math.sign(loser.x) : 0;
        const edgeOutZ = Math.abs(loser.z) > Math.abs(loser.x) ? Math.sign(loser.z) : 0;
        const outX = Math.abs(loser.x) > effLim ? Math.sign(loser.x) : Math.sign(loser.vx);
        const outZ = Math.abs(loser.z) > effLim ? Math.sign(loser.z) : Math.sign(loser.vz);
        const fwdDot = outX * Math.sin(loser.facingYaw) + outZ * Math.cos(loser.facingYaw);

        const wasKnockedFall =
          isDowned || loser.state === 'juggle' || loser.state === 'knockdown' || loser.postThrowDown || loser.airLandBounce;
        // True if stepFighter() ALREADY processed outer-floor touchdown on this exact tick (avoid double-damping & double matLand SFX!)
        const alreadyLandedThisTick = touchedOuterGround && loser.state === 'knockdown' && !!loser.airLandBounce;

        loser.state = 'ringout';
        loser.stateFrame = 0;
        if (touchedOuterGround) {
          if (wasKnockedFall) {
            // Knocked-down / juggled / thrown fighter hit OUTER_GROUND_Y (-0.50m) -> plays B1#26 f19..29 landing rebound
            // and slides naturally with V60 weight friction (ZERO double-damping, ZERO double thud, ZERO fake bounce!)
            loser.ringoutKind = 'air';
            loser.y = OUTER_GROUND_Y;
            loser.vy = 0;
            loser.airLandBounce = true;
            if (!alreadyLandedThisTick) {
              loser.vx *= 0.72;
              loser.vz *= 0.72;
              this.sfxQueue.push({ kind: 'matLand', fighterId: loser.fighterId, isOutside: true });
            }
            this.enforceOuterRingBodyClearance(loser, true, 1.0);
          } else {
            // Exact V60 0xFED710..0xFED79C: jumping / air-attacking fighter lands CLEANLY ON THEIR FEET at OUTER_GROUND_Y (-0.50m)!
            loser.ringoutKind = 'landStand';
            loser.y = OUTER_GROUND_Y;
            loser.vy = 0;
            loser.vx *= 0.38;
            loser.vz *= 0.38;
            loser.airLandBounce = false;
            this.enforceOuterRingBodyClearance(loser, false, 1.0);
          }
        } else if (isDowned) {
          // Exact V60 0xFED663 / 0xFED680 + 0xFED815..0xFED933 (FD1263/FD1233 + #3ECCCCCD + #3D88888D = 1/15):
          // Dedicated supine overhang-drop Bank 1 clips B1#83 (downFwd: rY 0.10->-0.41, rZ +0.76m) /
          // B1#73 (downBack: rY 0.10->-0.39, rZ -0.76m) PLUS smooth 30f@60Hz (15f@30Hz) outward slide velocity
          // so the anchor advances to ringDeckHalfExtent + 0.56m -> final pelvis clears ALL 1.75m of body+legs
          // outside the 50cm stone ring pedestal with ZERO clipping!
          loser.airLandBounce = false;
          loser.ringoutKind = fwdDot >= 0 ? 'downFwd' : 'downBack';
          const outwardYaw = Math.atan2(edgeOutX, edgeOutZ);
          loser.facingYaw = loser.ringoutKind === 'downFwd' ? outwardYaw : outwardYaw + Math.PI;
          const pushTarget = this.ringDeckHalfExtent + 0.56;
          const pushDurSec = 30 * DT; // 15f @ 30Hz (V60 #3D88888D = 1/15)
          if (edgeOutX !== 0) {
            const startX = Math.abs(loser.x) < lim - 0.02 ? edgeOutX * (lim - 0.02) : loser.x;
            loser.x = startX;
            const remX = Math.max(0, pushTarget - Math.abs(startX));
            loser.vx = edgeOutX * (remX / pushDurSec);
            loser.vz = 0;
          } else if (edgeOutZ !== 0) {
            const startZ = Math.abs(loser.z) < lim - 0.02 ? edgeOutZ * (lim - 0.02) : loser.z;
            loser.z = startZ;
            const remZ = Math.max(0, pushTarget - Math.abs(startZ));
            loser.vx = 0;
            loser.vz = edgeOutZ * (remZ / pushDurSec);
          } else {
            loser.vx = 0;
            loser.vz = 0;
          }
          loser.y = 0;
          loser.vy = 0;
        } else {
          loser.airLandBounce = false;
          loser.ringoutKind = fwdDot >= 0 ? 'fwd' : 'back';
          // Anchor grounded slip foot right on the physical stone rim (never floating off thin air past deck edge!)
          const rimAnchorMax = this.ringDeckHalfExtent - 0.08;
          if (edgeOutX !== 0 && Math.abs(loser.x) > rimAnchorMax) loser.x = edgeOutX * rimAnchorMax;
          if (edgeOutZ !== 0 && Math.abs(loser.z) > rimAnchorMax) loser.z = edgeOutZ * rimAnchorMax;
          const outwardYaw = Math.atan2(edgeOutX, edgeOutZ);
          loser.facingYaw = loser.ringoutKind === 'fwd' ? outwardYaw : outwardYaw + Math.PI;
          loser.vx = 0;
          loser.vz = 0;
          loser.y = 0;
          loser.vy = 0;
        }

        winner.wins++;
        this.roundWinnerSlot = winner.slot;
        this.roundVictoryTriggered = false;
        this.roundEndCause = 'ringout';
        this.replayDone = false;
        this.phase = 'round_end';
        this.phaseFrame = 0;
        this.bannerTitle = 'RING OUT';
        this.bannerSub = '';
        this.cameraShake = 0;
        this.sfxQueue.push({ kind: 'ringOut' });
        return;
      }
    }
  }

  private checkAttackHit(
    att: FighterState,
    def: FighterState,
    attRig: FighterRig | null,
    defRig: FighterRig | null
  ): void {
    if (att.state !== 'attack' || !att.moveId || att.moveHasHit) return;
    // Allow authentic VF1 post-KO / post-RingOut follow-up hits during round_end
    // without EVER re-triggering triggerKo() or double-counting wins!
    const isPostKoFollowUp =
      this.phase === 'round_end' &&
      (this.roundEndCause === 'ko' || this.roundEndCause === 'ringout');
    if (
      def.invulnFrames > 0 ||
      (def.state === 'ringout' && !isPostKoFollowUp) ||
      (def.state === 'ko' && !isPostKoFollowUp)
    ) {
      return;
    }

    const spec = VF1_MOVES[att.moveId];
    const timing = getFighterMoveTiming(att.fighterId, att.moveId);
    const highLandAnchor =
      spec.isPounce && att.pounceIsHigh
        ? (att.pounceLandedAtFrame > 0 ? att.pounceLandedAtFrame : att.pounceHitFrame60)
        : 0;
    // V60 0xFECE4E: High-leap pounce triggers hit & impact pose (670) right ON touchdown (never 3f early in mid-air!)
    // V60 0xFEA254: High-jump descending P (0xB4[R17] B1#124) has exact hitA30=14..hitB30=15 -> startup60=26, activeEnd60=33!
    const isHighDescJp = att.moveId === 'jp' && att.jumpAttackKind === 'highLow';
    const hitStart =
      highLandAnchor > 0
        ? highLandAnchor
        : isHighDescJp
          ? 24
          : timing.startup60;
    // Exact V60 ROM active duration for pounce/lowDown: hitA30..hitB30 is ONLY 2..3 frames @ 30Hz (4..7f @ 60Hz)!
    // Never keep a lingering 14..18f phantom hitbox open while the attacker is already standing back up!
    const activeEnd =
      highLandAnchor > 0
        ? highLandAnchor + 7
        : spec.isPounce
          ? Math.max(timing.activeEnd60 + 2, timing.startup60 + 7)
          : isHighDescJp
            ? 33
            : timing.activeEnd60;
    if (att.moveFrame < hitStart || att.moveFrame >= activeEnd) {
      return;
    }

    // Handle VF1 Down Attacks (Pounce / Ground Strike — including post-KO follow-up pounces!):
    // Exact V60 0xFFB4EB..0xFFB519:
    //   test1 #1E, R9             ; Down attack
    //   mov.w #9000, R0; test1 R17, R0 ; Exclude ONLY defender feet (bone bits 12 & 15)
    //   cmp.w #3F59999A, -C[R18]  ; Defender pelvis Y <= 0.85m -> HIT! > 0.85m -> WHIFF!
    //   0xFFB2A2 + 0xFD933E + 0xFD8E5D: 3D segment-to-segment distance between the move's exact striking
    //   limb(s) and defender's non-foot body segments <= 0.33m (r_att + r_def = 0.16m + 0.17m)!
    const defPelvisY = spec.hitsDowned ? this.getDefenderPelvisY(def, defRig) : 1.0;
    const isLandingDownHit =
      spec.hitsDowned &&
      (isPostKoFollowUp ||
        def.state === 'knockdown' ||
        def.state === 'ko' ||
        (def.state === 'juggle' && defPelvisY <= 0.85) ||
        (def.state === 'getup' && defPelvisY <= 0.85));
    if (isLandingDownHit) {
      if (!spec.hitsDowned) return;
      // On high-leap pounce, attacker MUST have actually touched down onto the local floor (0 on deck, -0.50m off-deck)
      // so hit & animation frame 670 align 1:1 both inside AND outside the ring!
      const attFloorY = this.getFloorYAt(att.x, att.z);
      if (spec.isPounce && att.pounceIsHigh && att.y > attFloorY + 0.12) return;
      if (att.moveHitCount >= 1) return;
      if (!isPostKoFollowUp && def.downHitTaken) return;

      // Exact V60 0xFFB2A2 (TGP #24000000) + 0xFD933E + 0xFD8E5D 3D segment-to-segment collision:
      // Real ROM measurements across all 9 fighters:
      //   - Direct body hit: 0.002m .. 0.143m  (<= 0.33m -> 100% HIT!)
      //   - Rolled away:     0.411m .. 0.949m  (>  0.33m -> 100% CLEAN EVASION, ZERO PHANTOM AIR HITS!)
      let downConnected = false;
      if (attRig && defRig) {
        const downRomMeta = getV60RomMoveData(att.fighterId, att.moveId);
        const limbId = downRomMeta ? downRomMeta.limb : spec.isPounce ? 28 : 5;
        const attSegs = getV60DownStrikeSegments(limbId);
        const maxSegDist = spec.isPounce ? 0.33 : 0.35;
        let bestD = Infinity;
        for (let ai = 0; ai < attSegs.length && !downConnected; ai++) {
          const [ak0, ak1] = attSegs[ai];
          attRig.joints[ak0].getWorldPosition(_capBase);
          attRig.joints[ak1].getWorldPosition(_capTip);
          for (let di = 0; di < V60_DOWN_DEF_SEGMENTS.length; di++) {
            const [bk0, bk1] = V60_DOWN_DEF_SEGMENTS[di];
            defRig.joints[bk0].getWorldPosition(_segB0);
            defRig.joints[bk1].getWorldPosition(_segB1);
            const d = distSegSeg3D(_capBase, _capTip, _segB0, _segB1);
            if (d < bestD) {
              bestD = d;
              _limbPos.copy(_segC1);
            }
            if (d <= maxSegDist) {
              downConnected = true;
              break;
            }
          }
        }
      } else {
        const ddx = def.x - att.x;
        const ddz = def.z - att.z;
        const distDown = Math.hypot(ddx, ddz);
        const fwdDot =
          distDown > 0.01
            ? (ddx * Math.sin(att.facingYaw) + ddz * Math.cos(att.facingYaw)) / distDown
            : 1;
        const maxDownReach = spec.isPounce ? 0.62 : 0.78;
        if (distDown <= maxDownReach && (distDown < 0.48 || fwdDot >= 0.20)) {
          downConnected = true;
          _limbPos.set(def.x, 0.25, def.z);
        }
      }
      if (!downConnected) return;

      // Transition just-landing juggle OR interrupted getup cleanly back to grounded knockdown
      // preserving EXACT local floor height (0 on ring deck, OUTER_GROUND_Y = -0.50m outside the ring — NEVER teleport up to Y=0!)
      const defFloorY = this.getFloorYAt(def.x, def.z);
      if (!isPostKoFollowUp && (def.state === 'juggle' || def.state === 'getup')) {
        def.state = 'knockdown';
        def.stateFrame = 22;
        def.getupKind = 'normal';
        def.getupHasHit = false;
        def.queuedGetup = null;
        def.getupMashCount = 0;
        def.invulnFrames = 0;
        def.y = defFloorY;
        def.vy = 0;
        def.juggleCount = 0;
      }

      att.moveHitCount++;
      att.moveHasHit = true;
      if (!isPostKoFollowUp) {
        def.downHitTaken = true;
        // Exact V60 0xFEC6A0 (`mov.h #2, -20[R25]`): brief 4f@60Hz lie after supine recoil finishes
        def.kdLieTimer60 = this.autoTestLongDown && def.slot === 1 ? 180 : 4;
        def.kdChoiceTimer60 = 0;
      }
      const pdx = def.x - att.x;
      const pdz = def.z - att.z;
      const pLen = Math.hypot(pdx, pdz);
      const pushX = pLen > 0.001 ? pdx / pLen : Math.sin(att.facingYaw);
      const pushZ = pLen > 0.001 ? pdz / pLen : Math.cos(att.facingYaw);
      def.vy = 0;
      def.y = defFloorY;
      def.vx = pushX * (spec.isPounce ? 1.1 : 0.7);
      def.vz = pushZ * (spec.isPounce ? 1.1 : 0.7);
      def.downHitReactFrames = 26;
      // Settle smoothly into flat supine B1#116 (postThrowDown=true) once the 26f recoil finishes,
      // so a down-attack KO rests with head/neck completely flat on the ring mat (never frozen raised!).
      def.airLandBounce = false;
      def.postThrowDown = true;
      this.sparkQueue.push({ x: def.x, y: defFloorY + 0.25, z: def.z, kind: 'heavy' });
      const pounceTbl = spec.isPounce ? this.getPounceTbl(att.fighterId) : undefined;
      const downRom = getV60RomMoveData(att.fighterId, att.moveId);
      const rawDownDmg = pounceTbl
        ? (att.pounceIsHigh ? pounceTbl.highDmg : pounceTbl.shortDmg)
        : downRom
          ? downRom.romDamage
          : null;
      const hitDmg = rawDownDmg !== null
        ? Math.max(1, Math.round(rawDownDmg * (def.maxHp / 160)))
        : spec.damage;
      if (!isPostKoFollowUp) {
        def.hp = Math.max(0, def.hp - hitDmg);
      }
      att.comboCount++;
      att.comboTimer = 55;
      const calloutTxt = 'DOWN ATTACK!';
      if (att.slot === 0) {
        this.calloutP1 = calloutTxt;
        this.calloutTimerP1 = 55;
      } else {
        this.calloutP2 = calloutTxt;
        this.calloutTimerP2 = 55;
      }
      this.hitstopFrames = 0;
      this.cameraShake = 0.12;
      if (!isPostKoFollowUp && def.hp <= 0) {
        this.triggerKo(att, def);
      } else {
        this.sfxQueue.push({ kind: 'hitHeavy' });
      }
      return;
    }
    if (spec.hitsDowned && !spec.isPounce) {
      // Allow lowDown to still hit standing low if opponent stood up
    } else if (spec.isPounce) {
      return;
    }

    // Throws connect against any grounded standing/crouching/guarding opponent at authentic close VF1 grapple range!
    if (spec.isThrow) {
      if (this.activeThrow) return;
      if (def.y > 0.25 || def.state === 'thrown' || def.state === 'throw_exec') return;
      const dist = Math.hypot(def.x - att.x, def.z - att.z);
      if (dist > 1.24) return;

      const throwSlot: ThrowSlotId =
        att.moveId === 'throwF' || att.moveId === 'throwB' || att.moveId === 'throwBF'
          ? att.moveId
          : 'throw';
      att.moveHasHit = true;
      this.startSynchronizedThrow(att, def, throwSlot);
      return;
    }

    // Authentic 1993 VF1 V60 script hitLevel (b[14]) & damage (b[15] scaled from arcade 160 HP bar!)
    const romMove = getV60RomMoveData(att.fighterId, att.moveId);
    const effHitLevel =
      romMove && romMove.hitLevel !== 'throw' && romMove.hitLevel !== 'down'
        ? romMove.hitLevel
        : spec.hitLevel;
    let rawRomDmg: number | null = romMove ? romMove.romDamage : null;
    if (att.moveId === 'jk') {
      const jkSpec = getV60JumpKickSpec(att.fighterId);
      rawRomDmg =
        att.jumpAttackKind === 'short'
          ? jkSpec.shortDmg
          : att.jumpAttackKind === 'shortBack'
            ? jkSpec.shortBackDmg
            : att.jumpAttackKind === 'highFwd'
              ? jkSpec.highFwdDmg
              : att.jumpAttackKind === 'highBack'
                ? jkSpec.highBackDmg
                : att.jumpAttackKind === 'highMid' || att.jumpAttackKind === 'highLow'
                  ? 30
                  : jkSpec.highDmg;
    }
    const effBaseDamage =
      rawRomDmg !== null
        ? Math.max(1, Math.round(rawRomDmg * (def.maxHp / 160)))
        : spec.damage;

    // High attacks whiff cleanly over crouching opponents (classic VF1 ducking!)
    const defCrouching =
      def.state === 'crouch' ||
      def.state === 'guard_low' ||
      (def.state === 'attack' && (def.moveId === 'cp' || def.moveId === 'ck'));
    if (effHitLevel === 'high' && defCrouching && def.y <= 0.05) {
      return;
    }

    // Non-360° attacks cannot phantom-hit an opponent standing behind the attacker's back!
    // V60 0x5C/0x60 back-turn attacks (turnP / turnK) specifically spin 180° to strike behind!
    const is360SpinMove =
      att.moveId === 'bk' ||
      att.moveId === 'turnP' ||
      att.moveId === 'turnK' ||
      att.moveId === 'pppk' ||
      att.moveId === 'pppkLow' ||
      att.moveId === 'pppBackflip' ||
      att.moveId === 'dfK' ||
      att.moveId === 'lowKG' ||
      att.moveId === 'somersault';
    if (!is360SpinMove) {
      const fdx = def.x - att.x;
      const fdz = def.z - att.z;
      const fDist = Math.hypot(fdx, fdz);
      if (fDist > 0.25) {
        const fwdDot = (fdx * Math.sin(att.facingYaw) + fdz * Math.cos(att.facingYaw)) / fDist;
        if (fwdDot < -0.15) return;
      }
    }

    // 1. Obtain defender's 3D hurtbox spheres (Head, Torso, Pelvis) from real ROM skeleton!
    if (defRig) {
      defRig.joints.head.getWorldPosition(_hurtHead);
      defRig.joints.torso.getWorldPosition(_hurtTorso);
      defRig.joints.pelvis.getWorldPosition(_hurtPelvis);
    } else {
      const crouchOff = defCrouching ? -0.42 : 0;
      _hurtHead.set(def.x, def.y + 1.55 + crouchOff, def.z);
      _hurtTorso.set(def.x, def.y + 1.15 + crouchOff, def.z);
      _hurtPelvis.set(def.x, def.y + 0.78 + crouchOff * 0.6, def.z);
    }

    // 2. Test 3D Limb Capsules (elbow->fist+reach OR knee->foot+reach) for BOTH L & R limbs!
    // Using a capsule segment instead of a single overshooting tip point ensures close-range kicks & combos
    // NEVER overshoot behind the opponent's head/torso and whiff, regardless of L vs R ROM strike limb!
    const distPtSeg = (p: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3): number => {
      const abx = b.x - a.x;
      const aby = b.y - a.y;
      const abz = b.z - a.z;
      const lenSq = abx * abx + aby * aby + abz * abz;
      if (lenSq < 1e-6) return p.distanceTo(a);
      const t = Math.max(
        0,
        Math.min(1, ((p.x - a.x) * abx + (p.y - a.y) * aby + (p.z - a.z) * abz) / lenSq)
      );
      const cx = a.x + abx * t;
      const cy = a.y + aby * t;
      const cz = a.z + abz * t;
      return Math.hypot(p.x - cx, p.y - cy, p.z - cz);
    };

    const rHit = Math.min(0.11, spec.hitRadius * 0.62);
    // Scale 3D bone capsule extension directly from V60 script header b[16..19] abs(float32) reach (0.60..1.50m)
    const effReach =
      romMove && romMove.romReachM > 0
        ? Math.min(0.16, Math.max(0.04, (romMove.romReachM - 0.60) * 0.14 + 0.04))
        : Math.min(0.07, spec.reachOffset * 0.45);
    // Defender hurtbox sphere radii — expand modestly when standing guard raises BOTH forearms in front of
    // face/chest so high/mid strikes hitting blocking arms cleanly register as GUARDED instead of whiffing!
    const isGuardHigh = def.state === 'guard_high';
    const HURT_HEAD_R = isGuardHigh ? 0.23 : 0.13;
    const HURT_TORSO_R = isGuardHigh ? 0.27 : 0.17;
    const HURT_PELVIS_R = isGuardHigh ? 0.23 : 0.15;
    let hitConnected = false;

    if (attRig && defRig) {
      // === EXACT 1993 VF1 V60 0xFFAF79 + 0xFFB07E 30-SPHERE HIT DETECTION ===
      // Test ONLY the move's exact V60 65C[R19] -> FD933E striking bone spheres against the defender's
      // exact 0xFD8E5D body spheres! Eliminates ALL phantom hits from non-striking arms, planted legs, or torso!
      const effLimbId =
        att.moveId === 'jp' && att.jumpAttackKind === 'highLow'
          ? 5 // V60 0xB4[R17] B1#124 (vid=125) uses fist limb=5 for ALL 9 fighters!
          : (romMove?.limb ?? 0);
      const limbSpheres =
        effLimbId > 0 && V60_FD933E_LIMBS[effLimbId]?.length
          ? V60_FD933E_LIMBS[effLimbId]
          : spec.activeLimb === 'wristR'
            ? V60_FD933E_LIMBS[5]
            : spec.activeLimb === 'wristL'
              ? V60_FD933E_LIMBS[6]
              : spec.activeLimb === 'ankleR'
                ? V60_FD933E_LIMBS[9]
                : spec.activeLimb === 'ankleL'
                  ? V60_FD933E_LIMBS[10]
                  : V60_FD933E_LIMBS[16];

      // Transform defender's 30 exact 0xFD8E5D hurtbox spheres once
      for (let j = 0; j < 30; j++) {
        const [bKey, lx, ly, lz] = V60_FD8E5D_SPHERES[j];
        _colPosTmp.set(lx, ly, lz).applyMatrix4(defRig.joints[bKey].matrixWorld);
        _sPos2[j * 3] = _colPosTmp.x;
        _sPos2[j * 3 + 1] = _colPosTmp.y;
        _sPos2[j * 3 + 2] = _colPosTmp.z;
      }

      // Exact V60 0xFFAF8D..0xFFAF9A: test attacker's FD933E[limb] spheres against ALL 30 defender
      // 0xFD8E5D body spheres (0..29)! High-vs-crouch whiff is handled above per V60 0xFFB4DD.
      const defGuarding = def.state === 'guard_high' || def.state === 'guard_low';
      const hitPad = defGuarding ? 0.035 : 0.0;
      let bestClear = Infinity;

      for (let s = 0; s < limbSpheres.length; s++) {
        const aIdx = limbSpheres[s];
        const [aKey, alx, aly, alz, rA] = V60_FD8E5D_SPHERES[aIdx];
        _colPosTmp.set(alx, aly, alz).applyMatrix4(attRig.joints[aKey].matrixWorld);
        const ax = _colPosTmp.x;
        const ay = _colPosTmp.y;
        const az = _colPosTmp.z;

        for (let j = 0; j < 30; j++) {
          const bx = _sPos2[j * 3];
          const by = _sPos2[j * 3 + 1];
          const bz = _sPos2[j * 3 + 2];
          const rSum = rA + V60_FD8E5D_SPHERES[j][4] + hitPad;
          const ddx = ax - bx;
          const ddy = ay - by;
          const ddz = az - bz;
          const dSq = ddx * ddx + ddy * ddy + ddz * ddz;
          if (dSq < rSum * rSum) {
            const clear = Math.sqrt(dSq) - rSum;
            if (clear < bestClear) {
              bestClear = clear;
              _limbPos.set((ax + bx) * 0.5, (ay + by) * 0.5, (az + bz) * 0.5);
            }
            hitConnected = true;
          }
        }
        if (hitConnected) break;
      }
    } else {
      const isBackTurn = att.moveId === 'turnP' || att.moveId === 'turnK';
      const toDefX = def.x - att.x;
      const toDefZ = def.z - att.z;
      const toDefDist = Math.hypot(toDefX, toDefZ);
      const fx = isBackTurn && toDefDist > 0.01 ? toDefX / toDefDist : Math.sin(att.facingYaw);
      const fz = isBackTurn && toDefDist > 0.01 ? toDefZ / toDefDist : Math.cos(att.facingYaw);
      const isKick = spec.activeLimb === 'ankleL' || spec.activeLimb === 'ankleR';
      const fwdReach =
        romMove && romMove.romReachM > 0
          ? romMove.romReachM
          : (isKick ? 0.88 : 0.74) + effReach;
      const limbY = effHitLevel === 'low' ? 0.35 : effHitLevel === 'high' ? 1.38 : 1.05;
      _capBase.set(att.x + fx * 0.15, att.y + limbY, att.z + fz * 0.15);
      _capTip.set(att.x + fx * fwdReach, att.y + limbY, att.z + fz * fwdReach);
      _limbPos.copy(_capTip);
      const hitHead = distPtSeg(_hurtHead, _capBase, _capTip) < rHit + HURT_HEAD_R;
      const hitTorso = distPtSeg(_hurtTorso, _capBase, _capTip) < rHit + HURT_TORSO_R;
      const hitPelvis = distPtSeg(_hurtPelvis, _capBase, _capTip) < rHit + HURT_PELVIS_R;
      const horizDist = Math.hypot(_capTip.x - def.x, _capTip.z - def.z);
      const hitLowSweep = effHitLevel === 'low' && def.y < 0.25 && horizDist < rHit + 0.15;
      hitConnected = hitHead || hitTorso || hitPelvis || hitLowSweep;
    }

    if (!hitConnected) return;

    att.moveHasHit = true;

    // Check Guard rules:
    // - Standing Guard (guard_high) blocks HIGH & MID (fails vs LOW)
    // - Crouching Guard (guard_low) blocks LOW (fails vs MID; HIGH already whiffed)
    const blocked =
      def.y <= 0.05 &&
      ((def.state === 'guard_high' && (effHitLevel === 'high' || effHitLevel === 'mid')) ||
        (def.state === 'guard_low' && effHitLevel === 'low'));

    const isBackTurnHit = att.moveId === 'turnP' || att.moveId === 'turnK';
    const bdx = def.x - att.x;
    const bdz = def.z - att.z;
    const bDist = Math.hypot(bdx, bdz);
    const pushDirX = isBackTurnHit && bDist > 0.01 ? bdx / bDist : Math.sin(att.facingYaw);
    const pushDirZ = isBackTurnHit && bDist > 0.01 ? bdz / bDist : Math.cos(att.facingYaw);

    if (blocked) {
      // === EXACT 1993 VF1 V60 GUARD HANDLER (0xFFB550..0xFFB827 + 0xFFBA78..0xFFBB7F + FD8D19) ===
      // - Defender takes 0 damage (0xFFB813: R16 = 0), plays exact FD8D19 Bank 1 guard reaction clip (0xE0000 + vid),
      //   enters V60 guard stun R6 = (floor(dmg/3) + 3) * 2 (0xFFB806), and slides backward with exact V60 mass-scaled velocity!
      // - Attacker's normal attack is NEVER halted or reversed — attacker completes their full original ROM animation!
      const isKickStrike = romMove
        ? romMove.limb !== 5 && romMove.limb !== 6
        : spec.activeLimb === 'ankleL' || spec.activeLimb === 'ankleR';
      const romGuardClip = romMove && romMove.reactIdx > 0 ? V60_FD8D19_GUARD_CLIP[romMove.reactIdx] : undefined;
      const guardClipId =
        def.state === 'guard_low'
          ? isKickStrike
            ? 175
            : 176
          : effBaseDamage >= 35
            ? 188
            : romGuardClip ??
              (effHitLevel === 'high' ? (isKickStrike ? 166 : 170) : 173);
      const guardAnimFrames = guardClipId === 188 ? 40 : 20;
      def.guardBlockClipId = guardClipId;
      def.guardBlockTotal = guardAnimFrames;
      def.guardBlockFrames = guardAnimFrames;

      // Exact V60 0xFFB550..0xFFB5CA + 0xFFBA78..0xFFBB79 pushback velocity (m/s)
      const r15 = Math.sqrt(Math.max(1, effBaseDamage) * 0.0333333) * 0.30;
      const wDef = getV60FighterWeight(def.fighterId);
      const r0 = 1.0 + 0.6 * (wDef * 0.0166667 - 1.0);
      const guardPushSpd = Math.sqrt((2.0 * r15) / (60.0 * r0)) * 30.0;
      def.vx = pushDirX * guardPushSpd;
      def.vz = pushDirZ * guardPushSpd;
      // V60 0xFFB806..0xFFB80C: R6 = floor(dmg / 3) + 3 (FFC498=3 @ 30Hz -> *2 @ 60Hz)
      def.stunFrames = (Math.floor(effBaseDamage / 3) + 3) * 2;
      this.tickContactKind = 'guard';

      this.hitstopFrames = 0;
      this.cameraShake = Math.max(this.cameraShake, effBaseDamage >= 25 ? 0.045 : 0.025);
      this.sparkQueue.push({
        x: _limbPos.x,
        y: _limbPos.y,
        z: _limbPos.z,
        kind: 'guard',
      });
      this.sfxQueue.push({ kind: 'guard' });
      return;
    }

    // === CLEAN HIT! ===
    this.tickContactKind = 'hit';
    // Authentic 1993 VF1 Counter Hit (V60 0xFFB842..0xFFB867):
    // - Counter-Hit (defender attacking / wake-up kick, bit 0xD): floor(dmg * 3 / 2) = 1.5x + Metallic "GAKIIN!" (#23)!
    // - Anti-Air Hit (defender airborne jump, bit 3 && !bit 15): floor(dmg * 3 / 2) = 1.5x!
    // - Juggle follow-ups (bit 15 set): 1.0x (V60 0xFFB550..0xFFBB96 has ZERO juggle decay!)
    const isCounter =
      def.state === 'attack' ||
      (def.state === 'getup' && (def.getupKind === 'midKick' || def.getupKind === 'lowKick'));
    const isAirJuggle = def.state === 'juggle';
    const isAntiAir = !isAirJuggle && (def.y > 0.12 || def.state === 'jump');

    if (isAirJuggle) {
      def.pendingFallDamage = 0; // Juggled mid-air after Kage Tenfoot Toss -> juggle combo replaces untouched mat-slam!
    }
    let dmg = effBaseDamage;
    if (isCounter || isAntiAir) {
      dmg = Math.floor((dmg * 3) / 2);
    }

    def.hp = Math.max(0, def.hp - dmg);
    att.comboCount++;
    att.comboTimer = 55;

    // Callouts (COUNTER / COMBO!)
    const callout =
      att.comboCount >= 2
        ? `${att.comboCount} HIT COMBO!`
        : isCounter
          ? 'COUNTER HIT!'
          : '';
    if (callout) {
      if (att.slot === 0) {
        this.calloutP1 = callout;
        this.calloutTimerP1 = 54;
      } else {
        this.calloutP2 = callout;
        this.calloutTimerP2 = 54;
      }
    }

    // Exact V60 0xFFB8B2..0xFFB8C1: limb 5/6 = FIST (#21/#22/#23, Dural #14), all other limbs = NON-FIST (#18/#19/#20, Dural #15)!
    const isFistHit = romMove
      ? romMove.limb === 5 || romMove.limb === 6
      : spec.activeLimb === 'wristL' || spec.activeLimb === 'wristR';
    const defenderIsDural = def.fighterId.startsWith('dural');
    const hitSfxIdx = this.getV60HitSfxIdx(att.fighterId, att.moveId);
    const isHeavyImpact = spec.sfxHeavy || isCounter || dmg >= 20;
    this.hitstopFrames = 0;
    this.cameraShake = Math.max(
      this.cameraShake,
      isHeavyImpact ? 0.085 : 0.035
    );

    this.sparkQueue.push({
      x: _limbPos.x,
      y: _limbPos.y,
      z: _limbPos.z,
      kind: isHeavyImpact ? 'heavy' : 'hit',
    });

    const hitAudioPayload = {
      damage: dmg,
      isKick: !isFistHit,
      defenderIsDural,
      hitSfxIdx,
    };

    // === EXACT 1993 VF1 V60 0xFFB550..0xFFBB7F KNOCKBACK & LAUNCH PHYSICS ===
    // Replaces ALL non-ROM spec.knockback / spec.launchY / spec.isSweep guesswork!
    const wDef = getV60FighterWeight(def.fighterId);
    const r0 = 1.0 + 0.6 * (wDef * 0.0166667 - 1.0);
    let r15 = Math.sqrt(Math.max(1, dmg) * 0.0333333) * 0.30;
    const kbEntry = V60_FFC446_KB[romMove?.kbIdx ?? 0] ?? V60_FFC446_KB[0];
    let r4 = kbEntry[0];
    let r15Launch = r15 * kbEntry[1];
    if (att.fighterId.startsWith('akira')) {
      // V60 0xFFBA21: Akira attacker bonus (+1536 turns, *1.2)
      r4 += 1536;
      r15Launch *= 1.2;
    }
    if (isCounter) {
      // V60 0xFFBA46: Counter-hit launch bonus (+3584 turns, *1.2)
      r4 += 3584;
      r15Launch *= 1.2;
    }
    if (r4 > 13824) r4 = 13824; // V60 0xFFBA68 clamp (75.9°)
    const vLaunchTotal = Math.sqrt((2.0 * r15Launch) / (60.0 * r0)) * 30.0;
    const launchRad = (r4 / 65536) * Math.PI * 2;
    const vLaunchY = vLaunchTotal * Math.sin(launchRad);
    const vLaunchH = vLaunchTotal * Math.cos(launchRad);

    // K.O. check! (During post-KO follow-up, pop the KO'd body up without double-triggering KO/wins!)
    if (isPostKoFollowUp) {
      def.state = 'juggle';
      def.stateFrame = 0;
      def.vx = pushDirX * Math.min(2.2, vLaunchH);
      def.vz = pushDirZ * Math.min(2.2, vLaunchH);
      def.vy = Math.max(2.2, vLaunchY);
      this.sfxQueue.push({ kind: isHeavyImpact ? 'hitHeavy' : 'hitLight', ...hitAudioPayload });
      return;
    }
    // V60 0xFFB916..0xFFB93C: Launch/Knockdown triggers ONLY when airborne/juggle, R7 bit 14 (kdE), or dmg >= 30!
    // Grounded strikes with dmg < 30 & !kdE (e.g. mid-combo P, P-P, K) use grounded B1#26 collapse on KO instead of snapping!
    const shouldKnockdown =
      isAirJuggle || isAntiAir || (romMove?.kdE ?? false) || dmg >= 30;
    const isLowSweepKd = shouldKnockdown && effHitLevel === 'low' && !isAirJuggle && !isAntiAir;

    if (def.hp <= 0) {
      this.hitstopFrames = 0;
      if (shouldKnockdown && !isLowSweepKd) {
        // Heavy launcher / airborne / knockdown finisher KO -> real parabolic launch + mat bounce
        def.state = 'juggle';
        def.stateFrame = 0;
        def.vx = pushDirX * vLaunchH;
        def.vz = pushDirZ * vLaunchH;
        def.vy = Math.max(2.2, vLaunchY);
        if (def.y < 0.08) def.y = 0.08;
      } else {
        // Exact V60 0xFFB938 -> 0xFFB99C grounded mid-combo light hit / low sweep KO:
        // Play full verbatim ROM B1#26 from frame 0 -> 29 (upright recoil -> backward collapse -> mat settle)
        // with natural mass-scaled ground slide (ZERO sudden snap/teleport to floor!).
        const vGroundKo = Math.sqrt((2.0 * r15) / (60.0 * r0)) * 30.0 * 0.72;
        def.state = 'ko';
        def.stateFrame = 0;
        def.postThrowDown = false;
        def.airLandBounce = false;
        def.y = this.getFloorYAt(def.x, def.z);
        def.vy = 0;
        def.vx = pushDirX * vGroundKo;
        def.vz = pushDirZ * vGroundKo;
      }
      this.dropHeadgearOnKnockdown(def, pushDirX * 2.0, 3.6, pushDirZ * 2.0);
      if (isCounter) {
        this.sfxQueue.push({ kind: 'hitCounter', ...hitAudioPayload });
      }
      this.triggerKo(att, def);
      return;
    }

    this.sfxQueue.push({
      kind: isCounter ? 'hitCounter' : isHeavyImpact ? 'hitHeavy' : 'hitLight',
      ...hitAudioPayload,
    });

    if (isLowSweepKd) {
      // Grounded low sweep knockdown (dmg >= 30 or kdE): falls onto Y=0 mat (B1#26) with exact V60 slide
      def.state = 'knockdown';
      def.stateFrame = 0;
      def.postThrowDown = false;
      def.airLandBounce = false;
      def.downHitTaken = false;
      def.y = this.getFloorYAt(def.x, def.z);
      def.vy = 0;
      def.vx = pushDirX * (vLaunchTotal * 0.55);
      def.vz = pushDirZ * (vLaunchTotal * 0.55);
      this.dropHeadgearOnKnockdown(def, pushDirX * 1.4, 3.2, pushDirZ * 1.4);
    } else if (shouldKnockdown) {
      def.state = 'juggle';
      def.stateFrame = 0;
      def.downHitTaken = false;
      this.clearRecoveryEdges(def.slot);
      def.juggleCount = isAirJuggle ? def.juggleCount + 1 : 1;
      def.vy = Math.max(1.8, vLaunchY);
      def.vx = pushDirX * vLaunchH;
      def.vz = pushDirZ * vLaunchH;
      if (def.y < 0.08) def.y = 0.08;
    } else {
      // V60 0xFFB93F..0xFFB96E: Grounded hitstun (R4 = 0, vy = 0, exact mass-scaled slide & stun frames!)
      const vGround = Math.sqrt((2.0 * r15) / (60.0 * r0)) * 30.0;
      def.state = 'hitstun';
      def.stateFrame = 0;
      // V60 0xFFB952..0xFFB95B: R6 = floor(dmg * 4 / 10) + 2 (FFC49A=2 @ 30Hz -> *2 @ 60Hz)
      def.stunFrames = (Math.floor((dmg * 4) / 10) + 2) * 2;
      def.hitstunLow = effHitLevel === 'low';
      def.vx = pushDirX * vGround;
      def.vz = pushDirZ * vGround;
    }
  }

  /**
   * Lock both fighters into Sega AM2's synchronized paired ROM throw animation
   * (attacker throwAtk + defender paired throwDef in the shared ROM origin space!)
   * instead of knocking the opponent back like a strike!
   */
  private startSynchronizedThrow(
    att: FighterState,
    def: FighterState,
    throwSlot: ThrowSlotId = 'throw'
  ): void {
    const pair = getFighterThrowPair(att.fighterId, throwSlot);
    const meta = pair.meta;
    const dx = def.x - att.x;
    const dz = def.z - att.z;
    const normalYaw = dx * dx + dz * dz > 0.0004 ? Math.atan2(dx, dz) : att.facingYaw;

    const atkClip = this.motionCatalog
      ? (pair.atk.bank === 1 ? this.motionCatalog.bank1.get(pair.atk.id) : this.motionCatalog.bank2.get(pair.atk.id))
      : undefined;
    const defClip = this.motionCatalog
      ? (pair.def.bank === 1 ? this.motionCatalog.bank1.get(pair.def.id) : this.motionCatalog.bank2.get(pair.def.id))
      : undefined;

    // Exact V60 ROM paired-throw coordinate origin check:
    // Most throws are authored in attacker-origin space (atk starts at z≈0, yaw≈0°; def starts at z≈+1.3m, yaw≈180°).
    // Three Bank 2 pairs — Akira 心意把 (B2#178/179), Akira 鷂子穿林 (B2#243/244), and Pai 旋風投げ (B2#42/43) —
    // are authored in DEFENDER-origin space (atk starts at yaw≈180° facing -Z toward def at yaw≈0° facing +Z)!
    // Flip throw yaw by 180° and offset (originX, originZ) by -R(yaw)*(aX0, aZ0) so BOTH fighters stay at their
    // exact pre-throw world positions on frame 0 and move in the exact ROM direction (ZERO position swap!).
    let isDefOrigin = false;
    let aX0 = 0;
    let aZ0 = 0;
    if (atkClip && atkClip.frameCount > 0) {
      const Ta = atkClip.frameCount;
      const aYaw0 = atkClip.channels[4 * Ta];
      if (Math.abs(aYaw0) > Math.PI * 0.5) {
        isDefOrigin = true;
        aX0 = atkClip.channels[0];
        aZ0 = atkClip.channels[2 * Ta];
      }
    } else if (pair.atk.bank === 2 && (pair.atk.id === 178 || pair.atk.id === 243 || pair.atk.id === 42)) {
      isDefOrigin = true;
      aX0 = pair.atk.id === 243 ? 0.04 : 0;
      aZ0 = pair.atk.id === 178 ? 1.30 : pair.atk.id === 243 ? 1.20 : -0.19;
    }

    let yaw = isDefOrigin ? normalYaw + Math.PI : normalYaw;
    while (yaw > Math.PI) yaw -= Math.PI * 2;
    while (yaw < -Math.PI) yaw += Math.PI * 2;
    const cosY0 = Math.cos(yaw);
    const sinY0 = Math.sin(yaw);
    const originX = isDefOrigin ? att.x - (-aX0 * cosY0 + aZ0 * sinY0) : att.x;
    const originZ = isDefOrigin ? att.z - (aX0 * sinY0 + aZ0 * cosY0) : att.z;

    att.state = 'throw_exec';
    att.stateFrame = 0;
    this.clearRecoveryEdges(att.slot);
    this.clearRecoveryEdges(def.slot);
    att.moveId = null;
    att.moveFrame = 0;
    att.bufferedChain = null;
    att.nextBufferedChain = null;
    att.activeThrowSlot = throwSlot;
    att.lastMoveLabel = getFighterMoveLabel(att.fighterId, throwSlot);
    att.x = originX;
    att.z = originZ;
    att.y = 0;
    att.vx = 0;
    att.vy = 0;
    att.vz = 0;
    att.facingYaw = yaw;
    att.comboCount = 1;
    att.comboTimer = meta.total30 * 2 + 20;

    // Share the exact ROM throw origin & yaw so throwAtk and throwDef align 1:1 in 3D!
    def.state = 'thrown';
    def.stateFrame = 0;
    def.moveId = null;
    def.moveFrame = 0;
    def.bufferedChain = null;
    def.nextBufferedChain = null;
    def.throwAttackerId = att.fighterId;
    def.activeThrowSlot = throwSlot;
    def.x = originX;
    def.z = originZ;
    def.y = 0;
    def.vx = 0;
    def.vy = 0;
    def.vz = 0;
    def.facingYaw = yaw;
    def.juggleCount = 0;

    const attBase = att.fighterId.replace(/-2p$/, '');
    const calloutLbl =
      attBase.startsWith('akira')
        ? throwSlot === 'throwBF'
          ? '心意把!'
          : throwSlot === 'throwB'
            ? '鷂子穿林!'
            : '引っ掛け!'
        : throwSlot === 'throwBF' && (attBase === 'wolf' || attBase === 'dural')
          ? 'GIANT SWING!'
          : throwSlot === 'throwBF' && attBase === 'jeffry'
            ? 'SPLASH MOUNTAIN!'
            : throwSlot === 'throwB' && attBase === 'kage'
              ? 'TENFOOT TOSS!'
              : 'THROW!';
    if (att.slot === 0) {
      this.calloutP1 = calloutLbl;
      this.calloutTimerP1 = 72;
    } else {
      this.calloutP2 = calloutLbl;
      this.calloutTimerP2 = 72;
    }

    this.activeThrow = {
      attackerSlot: att.slot,
      defenderSlot: def.slot,
      attackerId: att.fighterId,
      throwSlot,
      originX,
      originZ,
      yaw,
      frame: 0,
      duration60: Math.max(30, meta.total30 * 2),
      slam60: Math.max(10, Math.min(meta.total30 * 2 - 4, meta.slam30 * 2)),
      slamDone: false,
      impactIsStrike: !!meta.impactIsStrike,
      defEndsStanding: !!meta.defEndsStanding,
      extraHit60: meta.extraHit30 ? meta.extraHit30 * 2 : -1,
      extraHitDone: false,
      atkEnd: meta.atkEnd,
      defEnd: meta.defEnd,
      defEndKdYawOffset: meta.defEndKdYawOffset,
      atkEndKdYawOffset: meta.atkEndKdYawOffset ?? 0,
      atkEndsGrounded: meta.atkEndsGrounded,
      atkFree60: meta.atkFree30 ? meta.atkFree30 * 2 : 0,
      damage: meta.damage,
      atkClip,
      defClip,
      firstOutSlot: -1,
      atkDropVy: 0,
      defDropVy: 0,
      atkTouchedOuter: false,
      defTouchedOuter: false,
    };

    // Play attacker's exact V60 0xF7 throw kiai row right when the throw locks in!
    const throwVoiceRow = this.getV60MoveVoiceRow(att.fighterId, throwSlot);
    this.sfxQueue.push({
      kind: 'throw',
      fighterId: throwVoiceRow !== undefined ? att.fighterId : undefined,
      voiceRow: throwVoiceRow,
    });
  }

  private stepActiveThrow(): void {
    const t = this.activeThrow;
    if (!t) return;

    const att = t.attackerSlot === 0 ? this.p1 : this.p2;
    const def = t.defenderSlot === 0 ? this.p1 : this.p2;

    t.frame++;
    att.stateFrame = t.frame;
    def.stateFrame = t.frame;

    // Keep both locked to the shared ROM throw origin throughout the animation
    att.x = t.originX;
    att.z = t.originZ;
    att.facingYaw = t.yaw;
    def.x = t.originX;
    def.z = t.originZ;
    def.facingYaw = t.yaw;

    const cosY = Math.cos(t.yaw);
    const sinY = Math.sin(t.yaw);
    const bakeWorld = (rx: number, rz: number): [number, number] => [
      t.originX + -rx * cosY + rz * sinY,
      t.originZ + rx * sinY + rz * cosY,
    ];
    const deckLim = this.ringDeckHalfExtent;
    const rimLim = this.ringHalfExtent;
    const isOffDeck = (wx: number, wz: number) =>
      this.ringOutEnabled && (Math.abs(wx) > deckLim || Math.abs(wz) > deckLim);
    const isOverRim = (wx: number, wz: number) =>
      this.ringOutEnabled && (Math.abs(wx) > rimLim || Math.abs(wz) > rimLim);

    // Track live world positions of BOTH thrower & victim per frame AND integrate real V60 gravity
    // (0xFED2D0..0xFED4DF) onto att.y / def.y whenever a fighter moves past the solid stone ringDeckHalfExtent!
    // Prevents Sarah →+P+G (B2#13) or Pai ←→+P+G from ever landing/floating at ring height Y=0 outside the ring!
    let liveAx = t.originX;
    let liveAy = 1.0;
    let liveAz = t.originZ;
    let liveDx = t.originX;
    let liveDy = 1.0;
    let liveDz = t.originZ;
    let hasLiveClips = false;
    if (t.atkClip && t.defClip) {
      hasLiveClips = true;
      const f30 = t.frame * 0.5;
      const [arx, ary, arz] = this.sampleClipRootXYZ(t.atkClip, f30);
      const [drx, dry, drz] = this.sampleClipRootXYZ(t.defClip, f30);
      [liveAx, liveAz] = bakeWorld(arx, arz);
      [liveDx, liveDz] = bakeWorld(drx, drz);
      liveAy = ary;
      liveDy = dry;

      if (this.ringOutEnabled) {
        const dropStartFrame = Math.max(8, t.slam60 - 20);
        // Attacker live gravity off solid stone deck (V60 0xFED2D0..0xFED4DF):
        // For diving/grounded-ending throws (e.g. Sarah/Jacky Neckbreaker B2#13 where the horizontal body
        // overhangs +0.85m past the pelvis), crossing ringHalfExtent during the dive ALSO begins real
        // -9.8 m/s² gravity fall straight toward OUTER_GROUND_Y (-0.50m) instead of landing at Y=0!
        const attOffNow =
          isOffDeck(liveAx, liveAz) ||
          (t.atkEndsGrounded && t.frame >= dropStartFrame && isOverRim(liveAx, liveAz));
        if (attOffNow && (t.frame >= 4 || att.y < -0.001 || liveAy < 0.72)) {
          if (!t.atkTouchedOuter) {
            t.atkDropVy += VF1_V60_GRAVITY * DT;
            att.y += t.atkDropVy * DT;
            if (att.y <= OUTER_GROUND_Y) {
              att.y = OUTER_GROUND_Y;
              t.atkDropVy = 0;
              // Grounded-ending attacker touches outer floor when body reaches mat (liveAy <= 0.35);
              // standing-ending attacker touches outer floor on feet immediately at att.y === OUTER_GROUND_Y!
              if (!t.atkEndsGrounded || liveAy <= 0.35) {
                t.atkTouchedOuter = true;
                if (t.firstOutSlot === -1) t.firstOutSlot = att.slot;
                if (t.atkEndsGrounded) {
                  this.sfxQueue.push({ kind: 'matLand', fighterId: att.fighterId, isOutside: true });
                }
              }
            }
          }
        }
        // Defender live gravity off solid stone deck:
        const defOffNow =
          isOffDeck(liveDx, liveDz) ||
          (!t.defEndsStanding && t.frame >= dropStartFrame && isOverRim(liveDx, liveDz));
        if (defOffNow && (t.frame >= 4 || def.y < -0.001 || liveDy < 0.72)) {
          if (!t.defTouchedOuter) {
            t.defDropVy += VF1_V60_GRAVITY * DT;
            def.y += t.defDropVy * DT;
            if (def.y <= OUTER_GROUND_Y) {
              def.y = OUTER_GROUND_Y;
              t.defDropVy = 0;
              if (t.defEndsStanding || liveDy <= 0.35) {
                t.defTouchedOuter = true;
                if (t.firstOutSlot === -1) t.firstOutSlot = def.slot;
                if (!t.defEndsStanding) {
                  this.sfxQueue.push({ kind: 'matLand', fighterId: def.fighterId, isOutside: true });
                }
              }
            }
          }
        }
      }
    }

    // Exact ROM impact/slam frame: deal throw damage, hit/slam SFX, shake, and pop headgear off!
    // Strike-impact throws (V60 0xF4 0x0F, e.g. Akira B2#244 鷂子穿林 @ f30=13) hit & deal damage right on shoulder impact!
    // Mat-slam throws (V60 0xF4 0x05) skip the ring-floor slam sound if landing off the ring deck.
    if (!t.slamDone && t.frame >= t.slam60) {
      t.slamDone = true;
      const slamDmg = t.extraHit60 > 0 ? Math.round(t.damage * 0.55) : t.damage;
      if (t.impactIsStrike) {
        def.hp = Math.max(0, def.hp - slamDmg);
        this.cameraShake = 0.14;
        this.sfxQueue.push({
          kind: 'hitHeavy',
          damage: slamDmg,
          isKick: false,
          defenderIsDural: def.fighterId.startsWith('dural'),
        });
        // Exact V60 0xFEC7F7 (set1 #1B, -80[R25]) + 0xFCE259: trigger K.O. & Announcer "K.O.!" IMMEDIATELY on impact frame!
        if (def.hp <= 0 && this.phase === 'fighting') {
          this.triggerKo(att, def, true);
        }
      } else {
        const [endDefX, endDefZ] = hasLiveClips ? [liveDx, liveDz] : bakeWorld(t.defEnd[0], t.defEnd[1]);
        const defOffRing = isOffDeck(endDefX, endDefZ);
        if (!defOffRing) {
          def.hp = Math.max(0, def.hp - slamDmg);
          this.cameraShake = 0.14;
          const defOutsideSlam =
            this.ringOutEnabled &&
            (Math.abs(def.x) > this.ringDeckHalfExtent || Math.abs(def.z) > this.ringDeckHalfExtent);
          this.sfxQueue.push({ kind: 'throwSlam', fighterId: def.fighterId, isOutside: defOutsideSlam });
          // Exact V60 0xFEC7F7 (set1 #1B, -80[R25]) + 0xFCE259: trigger K.O. & Announcer "K.O.!" IMMEDIATELY on slam frame!
          if (def.hp <= 0 && this.phase === 'fighting') {
            this.triggerKo(att, def, true);
          }
        }
      }
      const pushDirX = Math.sin(t.yaw);
      const pushDirZ = Math.cos(t.yaw);
      this.dropHeadgearOnKnockdown(def, pushDirX * 2.4, 4.4, pushDirZ * 2.4);
    }

    // Optional follow-up strike inside throw — NEVER fires if defender already reached 0 HP on slam!
    if (t.extraHit60 > 0 && !t.extraHitDone && t.frame >= t.extraHit60) {
      t.extraHitDone = true;
      if (def.hp > 0) {
        const punchDmg = t.damage - Math.round(t.damage * 0.55);
        def.hp = Math.max(0, def.hp - punchDmg);
        this.cameraShake = 0.12;
        this.sfxQueue.push({ kind: 'hitHeavy', damage: punchDmg, isKick: false, defenderIsDural: def.fighterId.startsWith('dural') });
        if (def.hp <= 0 && this.phase === 'fighting') {
          this.triggerKo(att, def, true);
        }
      }
    }

    // Exact V60 Kage ←+P+G Tenfoot Toss (B2#78=45f vs B2#79=70f, 3.51m high launch!):
    // At t.atkFree60 (f30=45 -> f60=90), attacker finishes standing upright & IMMEDIATELY regains full control
    // while victim transitions into live airborne 'juggle' state so Kage can juggle them with P-P-P / K / →→+K!
    if (t.atkFree60 > 0 && t.frame >= t.atkFree60 && hasLiveClips && !t.slamDone) {
      const f30 = t.frame * 0.5;
      const [drxPrev, dryPrev, drzPrev] = this.sampleClipRootXYZ(t.defClip!, Math.max(0, f30 - 1));
      const [prevDx, prevDz] = bakeWorld(drxPrev, drzPrev);
      const defVx = (liveDx - prevDx) * 30;
      const defVz = (liveDz - prevDz) * 30;
      const defVy = (liveDy - dryPrev) * 30;

      att.x = liveAx;
      att.z = liveAz;
      att.y = 0;
      att.vx = 0;
      att.vy = 0;
      att.vz = 0;
      att.state = 'idle';
      att.stateFrame = 0;
      att.activeThrowSlot = undefined;

      // B1#26 (juggle) already carries clip rootY ≈ 0.85m (`useRomY: true`); subtract 0.85m so visual pelvis height
      // stays seamlessly continuous at liveDy (~3.15m) with ZERO vertical pop at the f30=45 handoff!
      def.x = liveDx;
      def.z = liveDz;
      def.y = Math.max(0.45, liveDy - 0.85);
      def.vx = defVx;
      def.vz = defVz;
      def.vy = Math.min(-0.8, defVy);
      def.state = 'juggle';
      def.stateFrame = 8; // Already supine/tumbling high in the air
      def.juggleCount = 0;
      def.downHitTaken = false;
      def.postThrowDown = false;
      def.pendingFallDamage = t.damage; // Deals 40 slam dmg on mat landing if untouched, or replaced by aerial juggle!
      def.throwAttackerId = undefined;
      def.activeThrowSlot = undefined;

      const fdxFree = def.x - att.x;
      const fdzFree = def.z - att.z;
      if (fdxFree * fdxFree + fdzFree * fdzFree > 0.002) {
        att.facingYaw = Math.atan2(fdxFree, fdzFree);
        def.facingYaw = Math.atan2(-fdxFree, -fdzFree);
      }
      this.activeThrow = null;
      return;
    }

    // Exact V60 0xFED536..0xFED7B9: Release throw into Ring Out as soon as EITHER fighter has actually
    // touched OUTER_GROUND_Y (-0.50m) after the slam frame (NEVER floating at Y=0 and NEVER re-launching
    // into a second mid-air knockdown after landing!).
    const outerTouchRelease =
      this.ringOutEnabled &&
      t.slamDone &&
      hasLiveClips &&
      (t.atkTouchedOuter || t.defTouchedOuter);

    if (t.frame < t.duration60 && !outerTouchRelease) return;

    // Bake exact final (or outer-touchdown) ROM (X, Z) coordinates into world space!
    const [ax, az] = outerTouchRelease ? [liveAx, liveAz] : bakeWorld(t.atkEnd[0], t.atkEnd[1]);
    const [dxPos, dzPos] = outerTouchRelease ? [liveDx, liveDz] : bakeWorld(t.defEnd[0], t.defEnd[1]);

    // Apply authentic baked ROM world positions directly (no invented pull-back clamp when ring-out is enabled!)
    if (this.ringOutEnabled) {
      att.x = ax;
      att.z = az;
    } else {
      const attClamp = this.ringHalfExtent - 0.18;
      att.x = Math.max(-attClamp, Math.min(attClamp, ax));
      att.z = Math.max(-attClamp, Math.min(attClamp, az));
    }
    def.x = dxPos;
    def.z = dzPos;

    // Determine off-deck status BEFORE clearing activeThrow so grounded-ending attackers (e.g. Sarah B2#13)
    // keep their exact t.yaw orientation instead of flipping 180° head-over-feet on outer-ground landing!
    const attOffDeck =
      isOffDeck(att.x, att.z) ||
      t.atkTouchedOuter ||
      (t.atkEndsGrounded && isOverRim(att.x, att.z));
    const defOffDeck =
      isOffDeck(def.x, def.z) ||
      t.defTouchedOuter ||
      (!t.defEndsStanding && isOverRim(def.x, def.z));

    const fdx = def.x - att.x;
    const fdz = def.z - att.z;
    // Exact V60 ROM grounded-throw handoff: when the thrower ends lying on their back (Wolf B2#207,
    // Jeffry B2#48, Jacky B2#33, Pai B2#42, Lau B2#94, Sarah/Jacky B2#13), preserve their EXACT 3D
    // lying head-direction (t.yaw + t.atkEndKdYawOffset) into B1#27 getup (ZERO 180° head/feet snap!).
    // Auto-facing smoothly turns them toward the opponent once upright in getup (>= 55% duration).
    if (t.atkEndsGrounded) {
      att.facingYaw = t.yaw + t.atkEndKdYawOffset;
    } else if (fdx * fdx + fdz * fdz > 0.002) {
      att.facingYaw = Math.atan2(fdx, fdz);
    }
    def.facingYaw = t.yaw + t.defEndKdYawOffset;

    this.activeThrow = null;
    att.activeThrowSlot = undefined;
    def.throwAttackerId = undefined;
    def.activeThrowSlot = undefined;

    // Case 1: Either fighter went PAST the solid stone ringDeckHalfExtent (truly outside the ring!)
    // Exact V60 0xFED536..0xFED7B9: whoever touched OUTER_GROUND_Y (-0.50m) FIRST loses!
    // - Grounded-ending loser already at -0.50m -> settles seamlessly into B1#116 flat supine rest (ZERO fake re-launch!)
    // - Standing-ending loser -> lands STANDING ON FEET (ringoutKind = 'landStand') at -0.50m (NEVER knocked down!)
    // - Still-descending loser -> continues falling smoothly from exact current (y, vy) under gravity!
    if (this.phase === 'fighting' && (attOffDeck || defOffDeck)) {
      let loser: FighterState;
      let winner: FighterState;
      if (t.firstOutSlot === att.slot) {
        loser = att;
        winner = def;
      } else if (t.firstOutSlot === def.slot) {
        loser = def;
        winner = att;
      } else if (attOffDeck && !defOffDeck) {
        loser = att;
        winner = def;
      } else if (defOffDeck && !attOffDeck) {
        loser = def;
        winner = att;
      } else {
        const aEx = Math.max(Math.abs(att.x), Math.abs(att.z));
        const dEx = Math.max(Math.abs(def.x), Math.abs(def.z));
        loser = aEx >= dEx ? att : def;
        winner = loser === att ? def : att;
      }

      const loserIsGrounded = loser === att ? t.atkEndsGrounded : !t.defEndsStanding;
      const loserTouched = loser === att ? t.atkTouchedOuter : t.defTouchedOuter;
      const loserDropVy = loser === att ? t.atkDropVy : t.defDropVy;
      const winnerIsGrounded = winner === att ? t.atkEndsGrounded : !t.defEndsStanding;
      const winnerOffDeck = winner === att ? attOffDeck : defOffDeck;
      const winnerTouched = winner === att ? t.atkTouchedOuter : t.defTouchedOuter;
      const winnerDropVy = winner === att ? t.atkDropVy : t.defDropVy;

      const edgeOutX = Math.abs(loser.x) >= Math.abs(loser.z) ? Math.sign(loser.x) : 0;
      const edgeOutZ = Math.abs(loser.z) > Math.abs(loser.x) ? Math.sign(loser.z) : 0;

      // If loser is standing-ending and hasn't touched -0.50m yet, let them finish falling cleanly on their feet
      // through normal stepFighter() + checkRingOut() -> landStand right on touchdown!
      if (!loserIsGrounded && !loserTouched && loser.y > OUTER_GROUND_Y + 0.02) {
        loser.state = 'jump';
        loser.stateFrame = 0;
        loser.vy = Math.min(loserDropVy, -0.8);
        loser.vx = edgeOutX * 0.85;
        loser.vz = edgeOutZ * 0.85;
        winner.state = winner === def ? (t.defEndsStanding ? 'idle' : 'knockdown') : t.atkEndsGrounded ? 'getup' : 'idle';
        winner.stateFrame = 0;
        winner.postThrowDown = winner === def && !t.defEndsStanding;
        if (!winnerOffDeck) {
          winner.y = 0;
          winner.vy = 0;
          winner.vx = 0;
          winner.vz = 0;
        } else {
          winner.vy = winnerTouched ? 0 : Math.min(winnerDropVy, -0.6);
          if (winnerTouched) winner.y = OUTER_GROUND_Y;
          this.enforceOuterRingBodyClearance(winner, winnerIsGrounded);
        }
        return;
      }

      loser.state = 'ringout';
      loser.stateFrame = 0;
      if (!loserIsGrounded) {
        // Exact V60 0xFED710..0xFED79C: Standing thrower/victim lands CLEANLY ON FEET at OUTER_GROUND_Y (-0.50m)!
        loser.ringoutKind = 'landStand';
        loser.postThrowDown = false;
        loser.airLandBounce = false;
        loser.y = OUTER_GROUND_Y;
        loser.vy = 0;
        loser.vx = edgeOutX * 0.35;
        loser.vz = edgeOutZ * 0.35;
        this.enforceOuterRingBodyClearance(loser, false);
      } else if (loserTouched || loser.y <= OUTER_GROUND_Y + 0.02) {
        // Already descended smoothly under real gravity onto OUTER_GROUND_Y (-0.50m) -> seamless B1#116 flat rest!
        loser.ringoutKind = 'air';
        loser.postThrowDown = true;
        loser.airLandBounce = true;
        loser.y = OUTER_GROUND_Y;
        loser.vy = 0;
        loser.vx = edgeOutX * 0.45;
        loser.vz = edgeOutZ * 0.45;
        this.enforceOuterRingBodyClearance(loser, true);
      } else {
        // Still descending above -0.50m -> continue real continuous parabolic fall (NEVER reset y back up to +0.02!)
        loser.ringoutKind = 'air';
        loser.postThrowDown = true;
        loser.airLandBounce = false;
        loser.vy = Math.min(loserDropVy, -1.0);
        loser.vx = edgeOutX * 1.1;
        loser.vz = edgeOutZ * 1.1;
        this.enforceOuterRingBodyClearance(loser, true);
      }

      // Put winner into natural recovery — preserving real gravity if winner ALSO went off-deck!
      winner.state = winner === def ? (t.defEndsStanding ? 'idle' : 'knockdown') : t.atkEndsGrounded ? 'getup' : 'idle';
      winner.stateFrame = 0;
      winner.postThrowDown = winner === def && !t.defEndsStanding;
      if (winnerOffDeck) {
        const wOutX = Math.abs(winner.x) >= Math.abs(winner.z) ? Math.sign(winner.x) : 0;
        const wOutZ = Math.abs(winner.z) > Math.abs(winner.x) ? Math.sign(winner.z) : 0;
        if (winnerTouched || winner.y <= OUTER_GROUND_Y + 0.02) {
          winner.y = OUTER_GROUND_Y;
          winner.vy = 0;
          winner.vx = wOutX * 0.35;
          winner.vz = wOutZ * 0.35;
        } else {
          winner.vy = Math.min(winnerDropVy, -0.8);
          winner.vx = wOutX * 1.0;
          winner.vz = wOutZ * 1.0;
        }
        this.enforceOuterRingBodyClearance(winner, winnerIsGrounded);
      } else {
        winner.y = 0;
        winner.vy = 0;
        winner.vx = 0;
        winner.vz = 0;
      }

      winner.wins++;
      this.roundWinnerSlot = winner.slot;
      this.roundVictoryTriggered = false;
      this.roundEndCause = 'ringout';
      this.replayDone = false;
      this.phase = 'round_end';
      this.phaseFrame = 0;
      this.bannerTitle = 'RING OUT';
      this.bannerSub = '';
      this.cameraShake = 0;
      this.sfxQueue.push({ kind: 'ringOut' });
      return;
    }

    // Case 2: Both stayed on/inside the solid stone deck (<= ringDeckHalfExtent)!
    // If either ended on the 31cm stone rim (ringHalfExtent < |x| <= ringDeckHalfExtent), release normally at y=0
    // so checkRingOut() immediately triggers V60 rim balance-loss (fwd/back or downFwd/downBack) with ZERO teleport!
    att.y = 0;
    att.vy = 0;
    def.y = 0;
    def.vy = 0;
    att.state = t.atkEndsGrounded && isOverRim(att.x, att.z) ? 'knockdown' : t.atkEndsGrounded ? 'getup' : 'idle';
    att.stateFrame = 0;
    if (att.state === 'knockdown') att.postThrowDown = true;

    // Check KO — atomic B1#116 handoff (triggerKo already fired at exact V60 slam60 frame!)
    if (def.hp <= 0) {
      def.state = 'ko';
      def.stateFrame = 0;
      def.downHitTaken = false;
      def.postThrowDown = !t.defEndsStanding;
      if (defOffDeck) {
        def.vy = Math.min(t.defDropVy, -1.0);
        this.enforceOuterRingBodyClearance(def, !t.defEndsStanding);
      }
      if (this.phase === 'fighting') {
        this.triggerKo(att, def, true);
      }
      return;
    }

    // Opponent ends standing upright (V60 b[9]=0x78, e.g. Akira 鷂子穿林 B2#244 y=1.00m) OR remains flat on their back!
    if (t.defEndsStanding) {
      def.state = 'idle';
      def.stateFrame = 0;
      def.postThrowDown = false;
      def.downHitTaken = false;
      if (fdx * fdx + fdz * fdz > 0.002) {
        def.facingYaw = Math.atan2(-fdx, -fdz);
      }
    } else {
      def.state = 'knockdown';
      def.stateFrame = 0;
      def.postThrowDown = true;
      def.downHitTaken = false;
    }
  }

  /** Detach Pai's hat (#210) or Kage's headband (#107) cleanly on Knockdown / Throw / KO */
  private dropHeadgearOnKnockdown(f: FighterState, baseVx: number, baseVy: number, baseVz: number): void {
    if (f.hatKnockedOff) return;
    f.hatKnockedOff = true;
    const side = Math.random() > 0.5 ? 1 : -1;
    f.hatKnockImpulse = [
      baseVx + side * (0.9 + Math.random() * 0.7),
      baseVy + Math.random() * 1.1,
      baseVz - side * (0.8 + Math.random() * 0.7),
    ];
  }

  private triggerKo(winner: FighterState, loser: FighterState, fromThrow = false): void {
    if (this.phase !== 'fighting') return;
    winner.wins++;
    this.roundWinnerSlot = winner.slot;
    this.roundVictoryTriggered = false;
    this.victoryVoiceEmitted = false;
    this.postKoActionEndFrame = 0;
    this.roundEndCause = 'ko';
    this.replayDone = false;
    this.phase = 'round_end';
    this.phaseFrame = 0;
    this.hitstopFrames = 0;
    this.cameraShake = fromThrow ? 0.04 : 0.12;
    // V60 H6 @ 0xFF92F2: On K.O. (including Excellent!), display authentic K.O. graphic (0x1C0F69);
    // Announcer still speaks "EXCELLENT!" on perfect health.
    const isExcellent = winner.hp === winner.maxHp;
    this.bannerTitle = 'K.O.';
    this.bannerSub = '';
    loser.downHitTaken = false;
    this.sfxQueue.push({ kind: 'ko', isExcellent, fromThrow });
  }

  private resolveTimeOver(): void {
    this.phase = 'round_end';
    this.phaseFrame = 0;
    this.roundVictoryTriggered = false;
    this.roundEndCause = 'timeover';
    this.replayDone = true;
    const winner = this.p1.hp >= this.p2.hp ? this.p1 : this.p2;
    winner.wins++;
    this.roundWinnerSlot = winner.slot;
    winner.state = 'victory';
    winner.stateFrame = 0;
    this.roundVictoryTriggered = true;
    this.victoryVoiceEmitted = false;
    this.postKoActionEndFrame = 0;
    this.bannerTitle = 'TIME OVER';
    this.bannerSub = '';
    this.sfxQueue.push({ kind: 'timeOver' });
  }

  /**
   * Public AI helper used by the 1993 Opening Attract Demo (CPU vs CPU exhibition bout!).
   */
  public computeAttractP1Input(): FighterInput {
    const out = this.computeCpuInput(this.p1, this.p2);
    return { ...out };
  }

  /**
   * Responsive VF1 Arcade CPU AI (Easy / Normal / Hard):
   * Per-slot state + authentic multi-frame FighterInput command macros (Akira guard-breaks / Tetsuzanko /
   * 連捶背旋腿 / 連環腿 / 猛虎硬爬山 / 独歩頂膝, Sarah Combo Somersault, Jacky P-P-←+P-K, Pai/Lau 4-hit low,
   * Wolf Giant Swing, Jeffry Splash Mountain, and V60 1.50m/1.60m throw range!).
   */
  private computeCpuInput(me: FighterState, opp: FighterState): FighterInput {
    const s = me.slot;
    const inp = this.aiInput;
    inp.forward = false;
    inp.back = false;
    inp.up = false;
    inp.down = false;
    inp.p = false;
    inp.k = false;
    inp.g = false;
    inp.pPressed = false;
    inp.kPressed = false;
    inp.gPressed = false;
    inp.throwPressed = false;
    inp.pkPressed = false;
    inp.kgPressed = false;
    inp.dashFwdPressed = false;
    inp.backstepPressed = false;

    const dx = opp.x - me.x;
    const dz = opp.z - me.z;
    const dist = Math.hypot(dx, dz);
    const fBase = me.fighterId.replace(/-2p$/, '');
    const fKey = fBase.startsWith('akira') ? 'akira' : fBase;
    const throwRange = fKey === 'wolf' || fKey === 'jeffry' ? 1.58 : 1.48;

    // Abort queued multi-frame command macro if interrupted by hitstun/knockdown/throw/ringout
    const macro = this.aiMacroQueue[s];
    if (
      macro.length > 0 &&
      (me.state === 'hitstun' ||
        me.state === 'knockdown' ||
        me.state === 'thrown' ||
        me.state === 'juggle' ||
        me.state === 'ringout' ||
        me.state === 'ko' ||
        me.state === 'getup')
    ) {
      macro.length = 0;
    }

    // Drain active multi-frame command macro (uses 100% real FighterInput pipeline!)
    if (macro.length > 0) {
      const step = macro.shift()!;
      if (step.forward) inp.forward = true;
      if (step.back) inp.back = true;
      if (step.up) inp.up = true;
      if (step.down) inp.down = true;
      if (step.p) inp.p = true;
      if (step.k) inp.k = true;
      if (step.g) inp.g = true;
      if (step.pPressed) inp.pPressed = true;
      if (step.kPressed) inp.kPressed = true;
      if (step.gPressed) inp.gPressed = true;
      if (step.throwPressed) inp.throwPressed = true;
      if (step.pkPressed) inp.pkPressed = true;
      if (step.kgPressed) inp.kgPressed = true;
      if (step.dashFwdPressed) inp.dashFwdPressed = true;
      if (step.backstepPressed) inp.backstepPressed = true;
      return inp;
    }

    // V60 per-character CPU AI profile (epr-16080/16081 @ 0xFD0B50..0xFD105C)
    const ai = getV60CpuAiProfile(me.fighterId);

    // Difficulty parameters scaled by exact per-character V60 AI profile (5 tiers: very_easy -> very_hard!)
    const baseBlock =
      this.difficulty === 'very_easy'
        ? 0.06
        : this.difficulty === 'easy'
          ? 0.2
          : this.difficulty === 'normal'
            ? 0.5
            : this.difficulty === 'hard'
              ? 0.76
              : 0.88;
    const baseAggro =
      this.difficulty === 'very_easy'
        ? 0.008
        : this.difficulty === 'easy'
          ? 0.028
          : this.difficulty === 'normal'
            ? 0.105
            : this.difficulty === 'hard'
              ? 0.155
              : 0.21;
    const baseCombo =
      this.difficulty === 'very_easy'
        ? 0.14
        : this.difficulty === 'easy'
          ? 0.45
          : this.difficulty === 'normal'
            ? 0.82
            : this.difficulty === 'hard'
              ? 0.94
              : 0.98;
    const blockProb = Math.min(0.95, baseBlock * ai.guardMult);
    const aggroProb = Math.min(0.36, baseAggro * ai.aggroMult);
    const comboProb = Math.min(0.98, baseCombo * ai.comboMult);

    // 1. Continue authentic per-fighter ROM combo chains (incl. directional branches: Sarah P-P-←+K Combo Somersault,
    //    Jacky P-P-←+P-K, Pai/Lau P-P-P-↓+K, Sarah →+P-K, Akira 連捶背旋腿 spP->spPP->spPPP->spPPPK & 連環腿 dashK->dashKK!)
    if (
      me.state === 'attack' &&
      me.moveId &&
      (me.moveId === 'p1' ||
        me.moveId === 'p2' ||
        me.moveId === 'p3' ||
        me.moveId === 'k' ||
        me.moveId === 'fp' ||
        me.moveId === 'ppbp' ||
        me.moveId === 'spP' ||
        me.moveId === 'spPP' ||
        me.moveId === 'spPPP' ||
        me.moveId === 'dashK')
    ) {
      const timing = getFighterMoveTiming(me.fighterId, me.moveId);
      if (
        me.moveFrame >= timing.chain60 - 5 &&
        me.moveFrame <= timing.chain60 + 3 &&
        dist < 2.3 &&
        Math.random() < comboProb
      ) {
        // Check directional showcase combo branches FIRST!
        const backK = getFighterComboNext(me.fighterId, me.moveId, 'k', { down: false, back: true });
        const backP = getFighterComboNext(me.fighterId, me.moveId, 'p', { down: false, back: true });
        const downK = getFighterComboNext(me.fighterId, me.moveId, 'k', { down: true, back: false });
        const wantP = getFighterComboNext(me.fighterId, me.moveId, 'p', { down: false, back: false });
        const wantK = getFighterComboNext(me.fighterId, me.moveId, 'k', { down: false, back: false });

        // Sarah P-P-P-←+K Combo Somersault!
        if (backK && backK !== wantK && Math.random() < 0.62) {
          inp.back = true;
          inp.k = true;
          inp.kPressed = true;
          return inp;
        }
        // Jacky P-P-←+P (Backfist -> Spin Kick)!
        if (backP && backP !== wantP && Math.random() < 0.50) {
          inp.back = true;
          inp.p = true;
          inp.pPressed = true;
          return inp;
        }
        // Pai / Lau / Sarah P-P-P-↓+K (4-hit low finish)!
        if (downK && downK !== wantK && Math.random() < 0.56) {
          inp.down = true;
          inp.k = true;
          inp.kPressed = true;
          return inp;
        }
        if (wantP && wantK) {
          // Prefer full 3-4 hit combos (P-P-P-←+K / P-P-P-↓+K / Akira spP-spPP-spPPP-spPPPK)!
          const pBias = me.moveId === 'p1' || me.moveId === 'p2' || me.moveId === 'spP' || me.moveId === 'spPP' ? 0.76 : 0.58;
          if (Math.random() < pBias) {
            inp.p = true;
            inp.pPressed = true;
          } else {
            inp.k = true;
            inp.kPressed = true;
          }
          return inp;
        } else if (wantP) {
          inp.p = true;
          inp.pPressed = true;
          return inp;
        } else if (wantK) {
          inp.k = true;
          inp.kPressed = true;
          return inp;
        }
      }
    }

    // 2. Juggle follow-up when opponent is floating in mid-air! (Don't hijack an in-progress pounce jump!)
    if (me.state !== 'jump' && opp.state === 'juggle' && dist < 2.1 && opp.y > 0.20 && opp.y < 1.75) {
      if (Math.random() < comboProb * 0.34) {
        if (fKey === 'sarah' && Math.random() < 0.38) {
          inp.up = true;
          inp.back = true;
          inp.k = true;
          inp.kPressed = true;
        } else {
          inp.p = true;
          inp.pPressed = true;
        }
        return inp;
      }
    }

    // 2b. Aggressive 1993 VF1 CPU Down Attack (↑+P short-hop & high-leap pounce onto knocked-down opponent!)
    if (
      this.isOpponentDownTargetable(opp, 0.45) &&
      !opp.downHitTaken &&
      me.state !== 'attack' &&
      me.state !== 'knockdown' &&
      me.state !== 'getup' &&
      dist < 4.6
    ) {
      if (me.state === 'jump' && me.stateFrame >= 4 && me.stateFrame <= 14) {
        inp.up = true;
        inp.p = true;
        inp.pPressed = true;
        return inp;
      }
      const basePounce =
        this.difficulty === 'very_easy'
          ? 0.04
          : this.difficulty === 'easy'
            ? 0.14
            : this.difficulty === 'normal'
              ? 0.34
              : this.difficulty === 'hard'
                ? 0.55
                : 0.72;
      const pounceProb = Math.min(0.92, basePounce * ai.pounceMult);
      if (me.state !== 'jump' && Math.random() < pounceProb) {
        if (hasFighterLowDown(me.fighterId) && dist < 1.35 && Math.random() < 0.28) {
          inp.down = true;
          inp.forward = true;
          inp.p = true;
          inp.pPressed = true;
        } else if (Math.random() < 0.85) {
          inp.up = true;
        } else {
          inp.up = true;
          inp.p = true;
          inp.pPressed = true;
        }
        return inp;
      }
    }

    // 3. Reactive Guard when opponent attacks nearby (can interrupt walk/idle immediately, not blocked by walk timer!)
    const alreadyInGuardPlan = this.aiAction[s] === 'guard' || this.aiAction[s] === 'crouch_guard';
    if (opp.state === 'attack' && opp.moveId && dist < 2.15) {
      const oppMove = VF1_MOVES[opp.moveId];
      if (!alreadyInGuardPlan && Math.random() < blockProb * 0.25) {
        this.aiAction[s] = oppMove.hitLevel === 'low' ? 'crouch_guard' : 'guard';
        this.aiActionTimer[s] = 18 + Math.floor(Math.random() * 14);
      }
    } else if (
      !alreadyInGuardPlan &&
      dist < 1.55 &&
      (me.state === 'idle' || me.state === 'walk_fwd') &&
      Math.random() < blockProb * 0.035
    ) {
      // Natural VF1 close-range defensive guard check (creates authentic guard-break & throw openings!)
      this.aiAction[s] = 'guard';
      this.aiActionTimer[s] = 18 + Math.floor(Math.random() * 14);
    }

    if (this.aiActionTimer[s] > 0) {
      this.aiActionTimer[s]--;
      if (this.aiAction[s] === 'guard') {
        inp.g = true;
        return inp;
      }
      if (this.aiAction[s] === 'crouch_guard') {
        inp.g = true;
        inp.down = true;
        return inp;
      }
    }

    // 4. Ring-edge danger check (don't blindly walk backwards off the ring!)
    const nearEdge =
      Math.abs(me.x) > this.ringHalfExtent - 0.85 ||
      Math.abs(me.z) > this.ringHalfExtent - 0.85;

    if (this.aiDecisionCooldown[s] > 0) {
      this.aiDecisionCooldown[s]--;
    }

    // 5. Aggressive Offensive decision: throws, Akira guard-breaks, showcase signature moves & multi-hit combos!
    const oppGuarding = opp.state === 'guard_high' || opp.state === 'guard_low';
    const oppThrowable =
      opp.y <= 0.25 &&
      (opp.state === 'idle' ||
        opp.state === 'walk_fwd' ||
        opp.state === 'walk_back' ||
        opp.state === 'guard_high' ||
        opp.state === 'hitstun');
    const meMobile =
      me.state === 'idle' ||
      me.state === 'walk_fwd' ||
      me.state === 'walk_back' ||
      me.state === 'guard_high';

    // 5a. Immediate close-range guard-break punisher for Akira (fires right when opp guards within V60 1.50m!)
    if (meMobile && oppGuarding && fKey === 'akira') {
      if (dist <= 1.49 && Math.random() < 0.72) {
        this.aiDecisionCooldown[s] = 10;
        const gb = Math.random();
        if (gb < 0.36) {
          // 心意把 Push-Out (1f ↙ -> → + P, stays well inside 1.50m!)
          macro.push({ forward: true, p: true, pPressed: true });
          inp.down = true;
          inp.back = true;
          return inp;
        } else if (gb < 0.72) {
          // 鷂子穿林 Reverse Body Check (1f ← -> ↘ + P + K, stays well inside 1.50m!)
          macro.push({ down: true, forward: true, p: true, k: true, pPressed: true, kPressed: true, pkPressed: true });
          inp.back = true;
          return inp;
        } else {
          // 引っ掛け Trip (← + P)
          inp.back = true;
          inp.p = true;
          inp.pPressed = true;
          return inp;
        }
      } else if (dist > 1.49 && dist < 1.95) {
        // Step straight in to break the guarding opponent!
        inp.forward = true;
        return inp;
      }
    }

    // 5b. Dedicated close-range throw opportunity for all grappling/standard fighters when inside exact V60 1.50m/1.60m!
    if (
      fKey !== 'akira' &&
      meMobile &&
      this.aiDecisionCooldown[s] === 0 &&
      dist <= throwRange &&
      oppThrowable
    ) {
      const throwDiffScale =
        this.difficulty === 'very_easy'
          ? 0.025
          : this.difficulty === 'easy'
            ? 0.12
            : this.difficulty === 'normal'
              ? 0.85
              : this.difficulty === 'hard'
                ? 1.05
                : 1.25;
      const directThrowProb =
        (oppGuarding
          ? Math.min(0.65, Math.max(0.38, ai.guardBreakThrowWeight * 0.85))
          : Math.min(0.38, Math.max(0.20, ai.throwWeight * 0.78))) * throwDiffScale;
      if (Math.random() < directThrowProb) {
        this.aiDecisionCooldown[s] =
          this.difficulty === 'very_easy'
            ? 44
            : this.difficulty === 'easy'
              ? 24
              : this.difficulty === 'normal'
                ? 14
                : this.difficulty === 'hard'
                  ? 10
                  : 6;
        const hasBF = hasFighterCmdThrow(fKey, 'throwBF');
        const hasF = hasFighterCmdThrow(fKey, 'throwF');
        const hasB = hasFighterCmdThrow(fKey, 'throwB');
        const tr = Math.random();
        if (hasBF && tr < 0.44) {
          macro.push({ forward: true, p: true, g: true, pPressed: true, gPressed: true, throwPressed: true });
          inp.back = true;
          return inp;
        } else if (hasF && tr < 0.68) {
          inp.forward = true;
          inp.p = true;
          inp.g = true;
          inp.pPressed = true;
          inp.gPressed = true;
          inp.throwPressed = true;
          return inp;
        } else if (hasB && tr < 0.85) {
          inp.back = true;
          inp.p = true;
          inp.g = true;
          inp.pPressed = true;
          inp.gPressed = true;
          inp.throwPressed = true;
          return inp;
        } else {
          inp.p = true;
          inp.g = true;
          inp.pPressed = true;
          inp.gPressed = true;
          inp.throwPressed = true;
          return inp;
        }
      }
    }

    // Encourage closing from mid-range (1.50..1.85m) into true infighting/throw range (~1.25m) rather than only poking afar!
    const midRangeThrottle = dist > 1.50 ? 0.55 : 1.0;
    const closeAggroScale =
      this.difficulty === 'very_easy'
        ? 0.04
        : this.difficulty === 'easy'
          ? 0.22
          : this.difficulty === 'normal'
            ? 1.0
            : 1.25;
    const guardBreakBoost =
      (oppGuarding && dist <= throwRange ? 0.28 : dist <= throwRange ? 0.10 : 0) * closeAggroScale;
    if (
      this.aiDecisionCooldown[s] === 0 &&
      dist < 1.85 &&
      Math.random() < Math.min(0.60, (aggroProb + guardBreakBoost) * midRangeThrottle)
    ) {
      const r = Math.random();
      const baseCd =
        this.difficulty === 'very_easy'
          ? 38
          : this.difficulty === 'easy'
            ? 20
            : this.difficulty === 'normal'
              ? 11
              : this.difficulty === 'hard'
                ? 7
                : 5;
      this.aiDecisionCooldown[s] = Math.max(4, Math.round(baseCd * ai.idleTimeoutScale));

      if (fKey === 'akira') {
        // === AUTHENTIC 1993 VF1 AKIRA SHOWCASE AI ===
        if (oppGuarding && dist <= 1.48 && r < Math.max(0.75, ai.guardBreakThrowWeight)) {
          const gb = Math.random();
          if (gb < 0.36) {
            macro.push({ forward: true, p: true, pPressed: true });
            inp.down = true;
            inp.back = true;
            return inp;
          } else if (gb < 0.72) {
            macro.push({ down: true, forward: true, p: true, k: true, pPressed: true, kPressed: true, pkPressed: true });
            inp.back = true;
            return inp;
          } else {
            inp.back = true;
            inp.p = true;
            inp.pPressed = true;
            return inp;
          }
        }

        // B. Akira signature strikes, 鉄山靠, 連捶背旋腿, 連環腿, 猛虎硬爬山, 独歩頂膝, 裡門頂肘!
        const sr = Math.random();
        if (sr < 0.16) {
          // 鉄山靠 Body Check (← →→ + P+K)
          macro.push(
            { dashFwdPressed: true, forward: true, p: true, k: true, pPressed: true, kPressed: true, pkPressed: true }
          );
          inp.back = true;
          return inp;
        } else if (sr < 0.32) {
          // スペシャルパンチ -> 連捶派生 / 連捶背旋腿 (→→ + P+K, P, P, K)
          inp.dashFwdPressed = true;
          inp.forward = true;
          inp.p = true;
          inp.k = true;
          inp.pPressed = true;
          inp.kPressed = true;
          inp.pkPressed = true;
          return inp;
        } else if (sr < 0.45) {
          // 裡門頂肘 Dashing Elbow (→→ + P)
          inp.dashFwdPressed = true;
          inp.forward = true;
          inp.p = true;
          inp.pPressed = true;
          return inp;
        } else if (sr < 0.56) {
          // 連環腿 Double Jumping Kick (→→ + K, K)
          inp.dashFwdPressed = true;
          inp.forward = true;
          inp.k = true;
          inp.kPressed = true;
          return inp;
        } else if (sr < 0.66 && dist <= 1.46) {
          // 独歩頂膝 Knee (→→ + K+G -> release G)
          macro.push({ k: true });
          inp.dashFwdPressed = true;
          inp.forward = true;
          inp.k = true;
          inp.g = true;
          inp.kPressed = true;
          inp.gPressed = true;
          inp.kgPressed = true;
          return inp;
        } else if (sr < 0.76) {
          // 猛虎硬爬山 Single Palm (↓長押し → + P)
          for (let i = 0; i < 7; i++) macro.push({ down: true });
          macro.push({ forward: true, p: true, pPressed: true });
          inp.down = true;
          return inp;
        } else if (sr < 0.85) {
          // 上歩頂肘 (→ + P) or 連拳 (P, P)
          if (Math.random() < 0.5) inp.forward = true;
          inp.p = true;
          inp.pPressed = true;
          return inp;
        } else if (sr < 0.93) {
          // 側腿 (↘ + K) or ローキック (↓ + K)
          inp.down = true;
          if (Math.random() < 0.55) inp.forward = true;
          inp.k = true;
          inp.kPressed = true;
          return inp;
        } else {
          // 昇腿 (K)
          inp.k = true;
          inp.kPressed = true;
          return inp;
        }
      }

      // === ALL OTHER 8 FIGHTERS: AUTHENTIC THROWS, COMMAND THROWS & SHOWCASE COMBOS ===
      const throwChance = oppGuarding
        ? Math.min(0.82, Math.max(0.55, ai.guardBreakThrowWeight * 1.35))
        : Math.min(0.58, Math.max(0.32, ai.throwWeight * 1.55));

      if (dist <= throwRange && oppThrowable && r < throwChance) {
        const hasBF = hasFighterCmdThrow(fKey, 'throwBF');
        const hasF = hasFighterCmdThrow(fKey, 'throwF');
        const hasB = hasFighterCmdThrow(fKey, 'throwB');
        const tr = Math.random();
        if (hasBF && tr < 0.42) {
          // Iconic 1f ← -> → + P+G (Wolf Giant Swing, Jeffry Splash Mountain, Pai/Lau Daisharin, Kage Hagakure!)
          macro.push({ forward: true, p: true, g: true, pPressed: true, gPressed: true, throwPressed: true });
          inp.back = true;
          return inp;
        } else if (hasF && tr < 0.66) {
          inp.forward = true;
          inp.p = true;
          inp.g = true;
          inp.pPressed = true;
          inp.gPressed = true;
          inp.throwPressed = true;
          return inp;
        } else if (hasB && tr < 0.84) {
          inp.back = true;
          inp.p = true;
          inp.g = true;
          inp.pPressed = true;
          inp.gPressed = true;
          inp.throwPressed = true;
          return inp;
        } else {
          inp.p = true;
          inp.g = true;
          inp.pPressed = true;
          inp.gPressed = true;
          inp.throwPressed = true;
          return inp;
        }
      }

      // Weighted flashy strike & combo starter selection
      const sr = Math.random();
      const cJab = Math.max(0.32, ai.jabWeight);
      const cSig = cJab + ai.sigStrikeWeight;
      const cSpec = cSig + ai.specialWeight;
      const cLow = cSpec + ai.lowWeight;
      if (sr < cJab) {
        inp.p = true;
        inp.pPressed = true; // Combo starter -> Sarah P-P-P-←+K Combo Somersault / Jacky P-P-←+P-K / Pai P-P-P-↓+K!
      } else if (sr < cSig) {
        const ssr = Math.random();
        if (ssr < 0.25) {
          inp.forward = true;
          inp.p = true;
          inp.pPressed = true; // Elbow (Sarah →+P, K ダブルジョイントバット!)
        } else if (ssr < 0.50) {
          inp.forward = true;
          inp.k = true;
          inp.kPressed = true; // Launching Knee!
        } else if (ssr < 0.72) {
          inp.dashFwdPressed = true;
          inp.forward = true;
          if (Math.random() < 0.5) {
            inp.p = true;
            inp.pPressed = true; // Dash P (Lariat / Body Press / Dragon Strike)
          } else {
            inp.k = true;
            inp.kPressed = true; // Dash K (Lunging Knee / Spin Kick)
          }
        } else {
          inp.back = true;
          inp.p = true;
          inp.pPressed = true; // Signature Back+P
        }
      } else if (sr < cSpec) {
        const sp = Math.random();
        if (hasFighterSomersault(me.fighterId) && sp < 0.42) {
          inp.up = true;
          inp.back = true;
          inp.k = true;
          inp.kPressed = true; // Somersault Kick (↖+K)!
        } else if (hasFighterLowKG(me.fighterId) && sp < 0.62) {
          inp.down = true;
          inp.k = true;
          inp.g = true;
          inp.kPressed = true;
          inp.gPressed = true;
          inp.kgPressed = true; // Sarah Shin Slicer (↓+K+G)!
        } else if (sp < 0.80) {
          inp.p = true;
          inp.k = true;
          inp.pPressed = true;
          inp.kPressed = true;
          inp.pkPressed = true; // Signature P+K
        } else {
          inp.k = true;
          inp.g = true;
          inp.kPressed = true;
          inp.gPressed = true;
          inp.kgPressed = true; // Signature K+G
        }
      } else if (sr < cLow) {
        inp.down = true;
        if (Math.random() < 0.45) inp.forward = true; // ↘+K Side Kick / 影すくい or ↓+K Low Sweep
        inp.k = true;
        inp.kPressed = true;
      } else {
        inp.back = true;
        inp.k = true;
        inp.kPressed = true; // Big High Spin Kick
      }
      return inp;
    }

    // 6. Spacing / Footwork movement (actively step inside throw/close-combo range ~1.25m!)
    const targetRange = Math.min(1.30, ai.preferRange);
    if (this.aiActionTimer[s] <= 0) {
      if (dist > targetRange) {
        this.aiAction[s] = 'approach';
        this.aiActionTimer[s] = 14 + Math.floor(Math.random() * 14);
      } else if (dist < 0.92 && !nearEdge && Math.random() < 0.22) {
        this.aiAction[s] = 'retreat';
        this.aiActionTimer[s] = 8 + Math.floor(Math.random() * 8);
      } else {
        this.aiAction[s] = Math.random() < 0.72 ? 'approach' : 'idle';
        this.aiActionTimer[s] = 10 + Math.floor(Math.random() * 10);
      }
    }

    if (this.aiAction[s] === 'approach') {
      inp.forward = true;
      if (dist > 2.6 && Math.random() < 0.05) {
        inp.dashFwdPressed = true;
      }
    } else if (this.aiAction[s] === 'retreat' && !nearEdge) {
      inp.back = true;
    }

    return inp;
  }

  private snapFighterForReplay(f: FighterState): ReplayFighterSnap {
    return {
      x: f.x,
      y: f.y,
      z: f.z,
      facingYaw: f.facingYaw,
      state: f.state,
      stateFrame: f.stateFrame,
      moveId: f.moveId,
      moveFrame: f.moveFrame,
      hitstunLow: f.hitstunLow,
      postThrowDown: f.postThrowDown,
      airLandBounce: f.airLandBounce,
      getupKind: f.getupKind,
      ringoutKind: f.ringoutKind,
      jumpAttackKind: f.jumpAttackKind,
      p1IsFar: f.p1IsFar,
      guardBlockClipId: f.guardBlockClipId,
      guardBlockFrames: f.guardBlockFrames,
      guardBlockTotal: f.guardBlockTotal,
      throwAttackerId: f.throwAttackerId,
      activeThrowSlot: f.activeThrowSlot,
      victoryVariant: f.victoryVariant,
      hatKnockedOff: f.hatKnockedOff,
    };
  }

  private recordReplayFrame(): void {
    if (!this.replayEnabled || this.autoTestLongDown) return;
    // Snapshot ONLY combat SFX for Instant Replay (V60 bit #1D of 501272):
    // Original 1993 VF1 Replay NEVER repeats Announcer "K.O.!", "EXCELLENT!", "RING OUT!", or "TIME OVER!" voices!
    // Keep only the finishing strike impact (#30 via suppressAnnouncer: true) + combat hits/whooshes/fighter kiai/mat thuds.
    const tickSfx: CombatSfxEvent[] = [];
    for (let i = this.frameSfxStartIdx; i < this.sfxQueue.length; i++) {
      const ev = this.sfxQueue[i];
      if (
        ev.kind === 'roundStart' ||
        ev.kind === 'roundNumber' ||
        ev.kind === 'roundReady' ||
        ev.kind === 'roundGo' ||
        ev.kind === 'victory' ||
        ev.kind === 'stageClearFanfare' ||
        ev.kind === 'ringOut' ||
        ev.kind === 'timeOver'
      ) {
        continue;
      }
      if (ev.kind === 'ko') {
        if (!ev.fromThrow) {
          tickSfx.push({ ...ev, isExcellent: false, suppressAnnouncer: true });
        }
        continue;
      }
      tickSfx.push({ ...ev });
    }
    this.replayRing.push({
      p1: this.snapFighterForReplay(this.p1),
      p2: this.snapFighterForReplay(this.p2),
      cameraShake: this.cameraShake,
      sfx: tickSfx,
    });
    if (this.replayRing.length > 240) {
      this.replayRing.shift();
    }
  }

  private applyReplaySnap(
    dst: FighterState,
    srcLive: FighterState,
    a: ReplayFighterSnap,
    b: ReplayFighterSnap,
    frac: number
  ): void {
    dst.fighterId = srcLive.fighterId;
    dst.name = srcLive.name;
    dst.x = a.x + (b.x - a.x) * frac;
    dst.y = a.y + (b.y - a.y) * frac;
    dst.z = a.z + (b.z - a.z) * frac;
    // Shortest-arc yaw interpolation so slow-mo turns never snap across ±π
    let dyaw = b.facingYaw - a.facingYaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    dst.facingYaw = a.facingYaw + dyaw * frac;
    dst.state = a.state;
    dst.stateFrame = a.stateFrame;
    dst.moveId = a.moveId;
    dst.moveFrame = a.moveFrame;
    dst.hitstunLow = a.hitstunLow;
    dst.postThrowDown = a.postThrowDown;
    dst.airLandBounce = a.airLandBounce;
    dst.getupKind = a.getupKind ?? 'normal';
    dst.ringoutKind = a.ringoutKind;
    dst.jumpAttackKind = a.jumpAttackKind;
    dst.p1IsFar = a.p1IsFar;
    dst.guardBlockClipId = a.guardBlockClipId ?? 0;
    dst.guardBlockFrames = a.guardBlockFrames ?? 0;
    dst.guardBlockTotal = a.guardBlockTotal ?? 0;
    dst.throwAttackerId = a.throwAttackerId;
    dst.activeThrowSlot = a.activeThrowSlot;
    dst.victoryVariant = a.victoryVariant;
    const prevHat = dst.hatKnockedOff;
    dst.hatKnockedOff = a.hatKnockedOff;
    dst.hatKnockImpulse = !prevHat && a.hatKnockedOff ? [0.8, 2.2, 0.7] : null;
  }

  /**
   * Returns the active render frame for Model1Viewer — during `phase === 'replay'`
   * streams zero-GC 1.0x normal-speed arcade replay snapshots!
   */
  public getRenderFrame(): CombatRenderFrame {
    if (this.phase === 'replay' && this.replayClip.length > 0) {
      const last = this.replayClip.length - 1;
      const idx = Math.min(last, this.replaySubTick);
      const frame = this.replayClip[idx];
      this.applyReplaySnap(this.replayP1, this.p1, frame.p1, frame.p1, 0);
      this.applyReplaySnap(this.replayP2, this.p2, frame.p2, frame.p2, 0);
      return {
        p1: this.replayP1,
        p2: this.replayP2,
        phase: 'replay',
        cameraShake: frame.cameraShake * 0.5,
        replayProgress: last > 0 ? Math.min(1, idx / last) : 1,
        replayWinnerSlot: this.roundWinnerSlot,
      };
    }
    return {
      p1: this.p1,
      p2: this.p2,
      phase: this.phase,
      cameraShake: this.cameraShake,
      replayProgress: 0,
      replayWinnerSlot: this.roundWinnerSlot,
      // Exact V60 0xFD15CA..0xFD16C2 (fr=1 -> fr=31 = 30f @ 30Hz = 60f @ 60Hz = 1.000s, finishing right before READY! at f62)
      introProgress: this.phase === 'intro' ? Math.min(1, this.phaseFrame / 60) : 1,
      roundNumber: this.roundNumber,
    };
  }

  public getHudSnapshot(): MatchHudSnapshot {
    const timerSec = Math.floor(this.timerFrames / 60);
    const timerCentis = Math.floor(((this.timerFrames % 60) / 60) * 100);
    return {
      phase: this.phase,
      roundNumber: this.roundNumber,
      roundsToWin: this.roundsToWin,
      timerSec,
      timerCentis,
      timerUnlimited: this.roundTimeLimitFrames === 0,
      isReplay: this.phase === 'replay',
      bannerTitle: this.bannerTitle,
      bannerSub: this.bannerSub,
      calloutP1: this.calloutP1,
      calloutP2: this.calloutP2,
      p1: {
        name: this.p1.name,
        hp: this.p1.hp,
        trailHp: this.p1.trailHp,
        maxHp: this.p1.maxHp,
        wins: this.p1.wins,
        combo: this.p1.comboCount,
        state: this.p1.state,
        lastMove: this.p1.lastMoveLabel,
      },
      p2: {
        name: this.p2.name,
        hp: this.p2.hp,
        trailHp: this.p2.trailHp,
        maxHp: this.p2.maxHp,
        wins: this.p2.wins,
        combo: this.p2.comboCount,
        state: this.p2.state,
        lastMove: this.p2.lastMoveLabel,
      },
      winnerSlot: this.winnerSlot,
    };
  }
}
