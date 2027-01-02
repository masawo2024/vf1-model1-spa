import { getV60RomMoveData } from './romMoveData';

export type HitLevel = 'high' | 'mid' | 'low' | 'throw' | 'down';
export type AttackLimb = 'wristL' | 'wristR' | 'ankleL' | 'ankleR' | 'torso';

export type MoveId =
  | 'p1'
  | 'p2'
  | 'p3'
  | 'spP'
  | 'spPP'
  | 'spPPP'
  | 'spPPPK'
  | 'pppk'
  | 'pppkLow'
  | 'pppBackflip'
  | 'ppbp'
  | 'ppbpK'
  | 'pk'
  | 'ppk'
  | 'fp'
  | 'bp'
  | 'cp'
  | 'dfP'
  | 'dashP'
  | 'k'
  | 'kk'
  | 'fk'
  | 'bk'
  | 'wsK'
  | 'ck'
  | 'dfK'
  | 'jackknife'
  | 'mirage2'
  | 'mirage3'
  | 'dashK'
  | 'dashKK'
  | 'sigPK'
  | 'sigKG'
  | 'lowKG'
  | 'somersault'
  | 'jp'
  | 'jk'
  | 'turnP'
  | 'turnK'
  | 'throw'
  | 'throwF'
  | 'throwB'
  | 'throwBF'
  | 'pounce'
  | 'lowDown';

export interface MoveSpec {
  id: MoveId;
  label: string;
  /** Frames at 60 Hz before hitbox turns active */
  startup: number;
  /** Active hitbox window in 60 Hz frames */
  active: number;
  /** Recovery frames after active window */
  recovery: number;
  damage: number;
  hitLevel: HitLevel;
  /** Horizontal pushback on hit (m/s impulse) */
  knockback: number;
  /** Horizontal pushback on guard (m/s impulse) */
  blockPush: number;
  /** Vertical launch velocity (m/s) for VF1 floaty juggles (0 = grounded) */
  launchY: number;
  hitstun: number;
  blockstun: number;
  /** Impact freeze frames (60 Hz) */
  hitstop: number;
  activeLimb: AttackLimb;
  /** Extra forward reach offset from joint pivot (meters) */
  reachOffset: number;
  /** 3D hit sphere radius around limb tip (meters) */
  hitRadius: number;
  /** Forward lunge velocity during startup/active (m/s) */
  lungeSpeed: number;
  isSweep?: boolean;
  isThrow?: boolean;
  isAir?: boolean;
  /** Can hit knocked-down opponents on the ring floor (VF1 Down Attack / Pounce!) */
  hitsDowned?: boolean;
  /** True for leaping pounce attack (↑+P vs downed foe) */
  isPounce?: boolean;
  /** Earliest frame (0-based) to chain into follow-up combo move */
  chainWindowStart?: number;
  nextChainP?: MoveId;
  nextChainK?: MoveId;
  sfxHeavy?: boolean;
}

export const VF1_MOVES: Record<MoveId, MoveSpec> = {
  p1: {
    id: 'p1',
    label: 'Jab (P)',
    startup: 7,
    active: 4,
    recovery: 11,
    damage: 10,
    hitLevel: 'high',
    knockback: 0.85,
    blockPush: 0.9,
    launchY: 0,
    hitstun: 20,
    blockstun: 11,
    hitstop: 2,
    activeLimb: 'wristL',
    reachOffset: 0.12,
    hitRadius: 0.17,
    lungeSpeed: 0.65,
    chainWindowStart: 4,
    nextChainP: 'p2',
    nextChainK: 'pk',
  },
  p2: {
    id: 'p2',
    label: '2連パンチ Straight (P-P)',
    startup: 7,
    active: 5,
    recovery: 13,
    damage: 12,
    hitLevel: 'high',
    knockback: 1.0,
    blockPush: 1.1,
    launchY: 0,
    hitstun: 22,
    blockstun: 12,
    hitstop: 2,
    activeLimb: 'wristR',
    reachOffset: 0.14,
    hitRadius: 0.18,
    lungeSpeed: 2.8,
    chainWindowStart: 4,
    nextChainP: 'p3',
    nextChainK: 'ppk',
  },
  p3: {
    id: 'p3',
    label: '3連パンチ Finisher (P-P-P)',
    startup: 9,
    active: 5,
    recovery: 18,
    damage: 17,
    hitLevel: 'mid',
    knockback: 2.6,
    blockPush: 1.8,
    launchY: 2.6,
    hitstun: 22,
    blockstun: 13,
    hitstop: 6,
    activeLimb: 'wristL',
    reachOffset: 0.15,
    hitRadius: 0.2,
    lungeSpeed: 3.8,
    chainWindowStart: 5,
    nextChainK: 'pppk',
    sfxHeavy: true,
  },
  spP: {
    id: 'spP',
    label: 'スペシャルパンチ Special Punch (→→+P+K)',
    startup: 10,
    active: 4,
    recovery: 18,
    damage: 12,
    hitLevel: 'high',
    knockback: 1.0,
    blockPush: 1.0,
    launchY: 0,
    hitstun: 20,
    blockstun: 11,
    hitstop: 2,
    activeLimb: 'wristR',
    reachOffset: 0.14,
    hitRadius: 0.18,
    lungeSpeed: 3.0,
    chainWindowStart: 5,
    nextChainP: 'spPP',
    nextChainK: 'pk',
  },
  spPP: {
    id: 'spPP',
    label: '連捶派生 P止め (→→+P+K, P)',
    startup: 10,
    active: 4,
    recovery: 16,
    damage: 12,
    hitLevel: 'high',
    knockback: 1.0,
    blockPush: 1.1,
    launchY: 0,
    hitstun: 20,
    blockstun: 11,
    hitstop: 2,
    activeLimb: 'wristL',
    reachOffset: 0.14,
    hitRadius: 0.18,
    lungeSpeed: 2.6,
    chainWindowStart: 5,
    nextChainP: 'spPPP',
    nextChainK: 'ppk',
  },
  spPPP: {
    id: 'spPPP',
    label: '連捶派生 PP止め (→→+P+K, P, P)',
    startup: 12,
    active: 4,
    recovery: 16,
    damage: 12,
    hitLevel: 'high',
    knockback: 1.2,
    blockPush: 1.2,
    launchY: 0,
    hitstun: 22,
    blockstun: 12,
    hitstop: 3,
    activeLimb: 'wristR',
    reachOffset: 0.14,
    hitRadius: 0.18,
    lungeSpeed: 2.8,
    chainWindowStart: 6,
    nextChainK: 'spPPPK',
  },
  spPPPK: {
    id: 'spPPPK',
    label: '連捶背旋腿 (→→+P+K, P, P, K)',
    startup: 18,
    active: 4,
    recovery: 44,
    damage: 30,
    hitLevel: 'high',
    knockback: 3.6,
    blockPush: 2.2,
    launchY: 3.6,
    hitstun: 28,
    blockstun: 15,
    hitstop: 7,
    activeLimb: 'ankleL',
    reachOffset: 0.17,
    hitRadius: 0.19,
    lungeSpeed: 2.4,
    sfxHeavy: true,
  },
  dashKK: {
    id: 'dashKK',
    label: '連環腿 Double Jumping Kick (→→+K, K)',
    startup: 14,
    active: 4,
    recovery: 56,
    damage: 30,
    hitLevel: 'mid',
    knockback: 3.8,
    blockPush: 2.2,
    launchY: 4.0,
    hitstun: 28,
    blockstun: 15,
    hitstop: 7,
    activeLimb: 'ankleR',
    reachOffset: 0.17,
    hitRadius: 0.19,
    lungeSpeed: 3.2,
    sfxHeavy: true,
  },
  mirage2: {
    id: 'mirage2',
    label: 'ミラージュキック 2段目 (↘長押し+K, K)',
    startup: 8,
    active: 5,
    recovery: 37,
    damage: 20,
    hitLevel: 'high',
    knockback: 1.5,
    blockPush: 1.3,
    launchY: 0,
    hitstun: 24,
    blockstun: 13,
    hitstop: 4,
    activeLimb: 'ankleR',
    reachOffset: 0.16,
    hitRadius: 0.19,
    lungeSpeed: 1.4,
    chainWindowStart: 4,
    nextChainK: 'mirage3',
  },
  jackknife: {
    id: 'jackknife',
    label: 'ジャックナイフキック Jackknife Kick (↘+K)',
    startup: 10,
    active: 6,
    recovery: 34,
    damage: 30,
    hitLevel: 'mid',
    knockback: 3.1,
    blockPush: 2.0,
    launchY: 2.8,
    hitstun: 26,
    blockstun: 14,
    hitstop: 7,
    activeLimb: 'ankleL',
    reachOffset: 0.17,
    hitRadius: 0.19,
    lungeSpeed: 2.0,
    sfxHeavy: true,
  },
  mirage3: {
    id: 'mirage3',
    label: 'ミラージュキック 3段目 Mirage Kick (↘+K, K, K)',
    startup: 16,
    active: 5,
    recovery: 37,
    damage: 30,
    hitLevel: 'high',
    knockback: 3.4,
    blockPush: 2.0,
    launchY: 3.4,
    hitstun: 28,
    blockstun: 15,
    hitstop: 7,
    activeLimb: 'ankleR',
    reachOffset: 0.18,
    hitRadius: 0.2,
    lungeSpeed: 1.6,
    sfxHeavy: true,
  },
  pppk: {
    id: 'pppk',
    label: '4-Hit Combo Kick (P-P-P-K)',
    startup: 10,
    active: 6,
    recovery: 20,
    damage: 24,
    hitLevel: 'mid',
    knockback: 3.6,
    blockPush: 2.2,
    launchY: 3.8,
    hitstun: 28,
    blockstun: 15,
    hitstop: 8,
    activeLimb: 'ankleL',
    reachOffset: 0.18,
    hitRadius: 0.25,
    lungeSpeed: 1.8,
    sfxHeavy: true,
  },
  pppkLow: {
    id: 'pppkLow',
    label: '4連下段派生 Low Sweep (P-P-P-↓+K)',
    startup: 11,
    active: 6,
    recovery: 22,
    damage: 22,
    hitLevel: 'low',
    knockback: 2.1,
    blockPush: 1.8,
    launchY: 2.6,
    hitstun: 28,
    blockstun: 15,
    hitstop: 7,
    activeLimb: 'ankleR',
    reachOffset: 0.17,
    hitRadius: 0.18,
    lungeSpeed: 2.2,
    isSweep: true,
    sfxHeavy: true,
  },
  pppBackflip: {
    id: 'pppBackflip',
    label: '連撃バック宙蹴り Combo Backflip (P-P-P-↖+K)',
    startup: 4,
    active: 6,
    recovery: 34,
    damage: 40,
    hitLevel: 'mid',
    knockback: 3.4,
    blockPush: 2.2,
    launchY: 4.8,
    hitstun: 30,
    blockstun: 14,
    hitstop: 8,
    activeLimb: 'ankleR',
    reachOffset: 0.18,
    hitRadius: 0.22,
    lungeSpeed: 1.4,
    sfxHeavy: true,
  },
  ppbp: {
    id: 'ppbp',
    label: 'ビートバックナックル (P-P-←+P)',
    startup: 9,
    active: 5,
    recovery: 16,
    damage: 16,
    hitLevel: 'high',
    knockback: 1.5,
    blockPush: 1.4,
    launchY: 0,
    hitstun: 24,
    blockstun: 13,
    hitstop: 4,
    activeLimb: 'wristR',
    reachOffset: 0.13,
    hitRadius: 0.16,
    lungeSpeed: 2.6,
    chainWindowStart: 4,
    nextChainK: 'ppbpK',
    sfxHeavy: true,
  },
  ppbpK: {
    id: 'ppbpK',
    label: 'Beat Spin Kick (P-P-←+P-K)',
    startup: 10,
    active: 6,
    recovery: 20,
    damage: 24,
    hitLevel: 'high',
    knockback: 3.6,
    blockPush: 2.2,
    launchY: 3.8,
    hitstun: 28,
    blockstun: 15,
    hitstop: 8,
    activeLimb: 'ankleR',
    reachOffset: 0.16,
    hitRadius: 0.18,
    lungeSpeed: 2.6,
    sfxHeavy: true,
  },
  pk: {
    id: 'pk',
    label: 'Snap Kick (P-K)',
    startup: 9,
    active: 5,
    recovery: 16,
    damage: 17,
    hitLevel: 'high',
    knockback: 3.4,
    blockPush: 2.0,
    launchY: 0,
    hitstun: 21,
    blockstun: 13,
    hitstop: 5,
    activeLimb: 'ankleR',
    reachOffset: 0.15,
    hitRadius: 0.17,
    lungeSpeed: 2.2,
    chainWindowStart: 6,
    nextChainK: 'kk',
    sfxHeavy: true,
  },
  ppk: {
    id: 'ppk',
    label: 'Roundhouse (P-P-K)',
    startup: 10,
    active: 5,
    recovery: 19,
    damage: 22,
    hitLevel: 'high',
    knockback: 3.4,
    blockPush: 2.2,
    launchY: 3.5,
    hitstun: 26,
    blockstun: 14,
    hitstop: 7,
    activeLimb: 'ankleR',
    reachOffset: 0.15,
    hitRadius: 0.18,
    lungeSpeed: 2.5,
    sfxHeavy: true,
  },
  fp: {
    id: 'fp',
    label: 'Mid Elbow (→+P)',
    startup: 10,
    active: 5,
    recovery: 16,
    damage: 20,
    hitLevel: 'mid',
    knockback: 2.8,
    blockPush: 1.9,
    launchY: 2.4,
    hitstun: 22,
    blockstun: 13,
    hitstop: 7,
    activeLimb: 'wristR',
    reachOffset: 0.14,
    hitRadius: 0.18,
    lungeSpeed: 3.4,
    sfxHeavy: true,
  },
  bp: {
    id: 'bp',
    label: 'Signature Strike (←+P)',
    startup: 11,
    active: 5,
    recovery: 18,
    damage: 25,
    hitLevel: 'mid',
    knockback: 4.0,
    blockPush: 2.4,
    launchY: 3.6,
    hitstun: 26,
    blockstun: 15,
    hitstop: 8,
    activeLimb: 'torso',
    reachOffset: 0.16,
    hitRadius: 0.2,
    lungeSpeed: 3.8,
    sfxHeavy: true,
  },
  dashP: {
    id: 'dashP',
    label: 'Lunge Special (→→+P)',
    startup: 10,
    active: 6,
    recovery: 18,
    damage: 26,
    hitLevel: 'mid',
    knockback: 4.0,
    blockPush: 2.4,
    launchY: 3.9,
    hitstun: 26,
    blockstun: 14,
    hitstop: 8,
    activeLimb: 'wristR',
    reachOffset: 0.15,
    hitRadius: 0.19,
    lungeSpeed: 4.2,
    sfxHeavy: true,
  },
  dfP: {
    id: 'dfP',
    label: 'Diagonal Strike (↘+P)',
    startup: 10,
    active: 5,
    recovery: 16,
    damage: 21,
    hitLevel: 'mid',
    knockback: 3.1,
    blockPush: 2.0,
    launchY: 3.4,
    hitstun: 24,
    blockstun: 13,
    hitstop: 7,
    activeLimb: 'wristR',
    reachOffset: 0.14,
    hitRadius: 0.18,
    lungeSpeed: 3.2,
    sfxHeavy: true,
  },
  dfK: {
    id: 'dfK',
    label: 'Diagonal Kick (↘+K)',
    startup: 10,
    active: 6,
    recovery: 19,
    damage: 20,
    hitLevel: 'low',
    knockback: 2.4,
    blockPush: 1.8,
    launchY: 2.8,
    hitstun: 26,
    blockstun: 14,
    hitstop: 7,
    activeLimb: 'ankleL',
    reachOffset: 0.16,
    hitRadius: 0.18,
    lungeSpeed: 2.4,
    isSweep: true,
    sfxHeavy: true,
  },
  dashK: {
    id: 'dashK',
    label: 'Dash Special Kick (→→+K)',
    startup: 11,
    active: 6,
    recovery: 21,
    damage: 26,
    hitLevel: 'mid',
    knockback: 4.2,
    blockPush: 2.4,
    launchY: 4.4,
    hitstun: 28,
    blockstun: 15,
    hitstop: 8,
    activeLimb: 'ankleR',
    reachOffset: 0.17,
    hitRadius: 0.19,
    lungeSpeed: 4.0,
    sfxHeavy: true,
  },
  cp: {
    id: 'cp',
    label: 'Low Punch (↓+P)',
    startup: 8,
    active: 4,
    recovery: 11,
    damage: 9,
    hitLevel: 'low',
    knockback: 1.4,
    blockPush: 1.0,
    launchY: 0,
    hitstun: 14,
    blockstun: 9,
    hitstop: 4,
    activeLimb: 'wristL',
    reachOffset: 0.11,
    hitRadius: 0.15,
    lungeSpeed: 0.45,
  },
  k: {
    id: 'k',
    label: 'High Side Kick (K)',
    startup: 10,
    active: 5,
    recovery: 17,
    damage: 19,
    hitLevel: 'high',
    knockback: 3.6,
    blockPush: 2.1,
    launchY: 0,
    hitstun: 21,
    blockstun: 13,
    hitstop: 6,
    activeLimb: 'ankleR',
    reachOffset: 0.15,
    hitRadius: 0.17,
    lungeSpeed: 0.9,
    chainWindowStart: 5,
    nextChainK: 'kk',
    sfxHeavy: true,
  },
  kk: {
    id: 'kk',
    label: 'Double Kick (K-K)',
    startup: 10,
    active: 5,
    recovery: 19,
    damage: 23,
    hitLevel: 'mid',
    knockback: 3.6,
    blockPush: 2.2,
    launchY: 3.8,
    hitstun: 25,
    blockstun: 14,
    hitstop: 7,
    activeLimb: 'ankleL',
    reachOffset: 0.16,
    hitRadius: 0.18,
    lungeSpeed: 2.4,
    sfxHeavy: true,
  },
  fk: {
    id: 'fk',
    label: 'Launching Knee (→+K)',
    startup: 11,
    active: 5,
    recovery: 19,
    damage: 21,
    hitLevel: 'mid',
    knockback: 1.9,
    blockPush: 1.8,
    launchY: 6.6,
    hitstun: 30,
    blockstun: 14,
    hitstop: 7,
    activeLimb: 'ankleR',
    reachOffset: 0.14,
    hitRadius: 0.18,
    lungeSpeed: 3.0,
    sfxHeavy: true,
  },
  bk: {
    id: 'bk',
    label: 'Signature Kick (←+K)',
    startup: 11,
    active: 6,
    recovery: 20,
    damage: 24,
    hitLevel: 'mid',
    knockback: 4.0,
    blockPush: 2.4,
    launchY: 4.1,
    hitstun: 28,
    blockstun: 15,
    hitstop: 8,
    activeLimb: 'ankleR',
    reachOffset: 0.16,
    hitRadius: 0.18,
    lungeSpeed: 2.6,
    sfxHeavy: true,
  },
  wsK: {
    id: 'wsK',
    label: '腿登裏旋脚 Rising Spin Kick (しゃがみ→立ち上がりK)',
    startup: 14,
    active: 5,
    recovery: 41,
    damage: 40,
    hitLevel: 'mid',
    knockback: 3.4,
    blockPush: 2.2,
    launchY: 4.4,
    hitstun: 28,
    blockstun: 15,
    hitstop: 8,
    activeLimb: 'ankleR',
    reachOffset: 0.17,
    hitRadius: 0.20,
    lungeSpeed: 2.2,
    sfxHeavy: true,
  },
  ck: {
    id: 'ck',
    label: 'Low Sweep (↓+K)',
    startup: 11,
    active: 5,
    recovery: 21,
    damage: 18,
    hitLevel: 'low',
    knockback: 1.9,
    blockPush: 1.6,
    launchY: 2.6,
    hitstun: 28,
    blockstun: 15,
    hitstop: 6,
    activeLimb: 'ankleR',
    reachOffset: 0.16,
    hitRadius: 0.18,
    lungeSpeed: 2.0,
    isSweep: true,
    sfxHeavy: true,
  },
  sigPK: {
    id: 'sigPK',
    label: 'Special Strike (P+K)',
    startup: 11,
    active: 6,
    recovery: 20,
    damage: 28,
    hitLevel: 'mid',
    knockback: 4.4,
    blockPush: 2.6,
    launchY: 4.3,
    hitstun: 30,
    blockstun: 15,
    hitstop: 9,
    activeLimb: 'wristR',
    reachOffset: 0.15,
    hitRadius: 0.19,
    lungeSpeed: 3.4,
    sfxHeavy: true,
  },
  sigKG: {
    id: 'sigKG',
    label: 'Special Kick (K+G)',
    startup: 12,
    active: 6,
    recovery: 21,
    damage: 27,
    hitLevel: 'high',
    knockback: 4.5,
    blockPush: 2.5,
    launchY: 4.6,
    hitstun: 30,
    blockstun: 15,
    hitstop: 9,
    activeLimb: 'ankleR',
    reachOffset: 0.17,
    hitRadius: 0.19,
    lungeSpeed: 3.0,
    sfxHeavy: true,
  },
  jp: {
    id: 'jp',
    label: 'Jump Punch',
    startup: 6,
    active: 12,
    recovery: 10,
    damage: 15,
    hitLevel: 'mid',
    knockback: 2.4,
    blockPush: 1.6,
    launchY: 0,
    hitstun: 18,
    blockstun: 12,
    hitstop: 5,
    activeLimb: 'wristR',
    reachOffset: 0.12,
    hitRadius: 0.17,
    lungeSpeed: 0,
    isAir: true,
  },
  jk: {
    id: 'jk',
    label: 'Flying Kick',
    // Exact V60 0x98[R17] High Jump Kick (0x00d / 0x2d3 / 0x2fa): dur30=35 (70F), hit=10..13 (20..26F), dmg=30 (Wolf/Jeffry 36)
    startup: 20,
    active: 6,
    recovery: 44,
    damage: 30,
    hitLevel: 'mid',
    knockback: 3.4,
    blockPush: 2.8,
    launchY: 3.0,
    hitstun: 24,
    blockstun: 14,
    hitstop: 7,
    activeLimb: 'ankleR',
    reachOffset: 0.16,
    hitRadius: 0.18,
    lungeSpeed: 0,
    isAir: true,
    sfxHeavy: true,
  },
  turnP: {
    id: 'turnP',
    label: '振り向きパンチ Turn Punch (背後P)',
    startup: 12,
    active: 4,
    recovery: 24,
    damage: 12,
    hitLevel: 'high',
    knockback: 1.2,
    blockPush: 1.0,
    launchY: 0,
    hitstun: 20,
    blockstun: 11,
    hitstop: 3,
    activeLimb: 'wristR',
    reachOffset: 0.14,
    hitRadius: 0.18,
    lungeSpeed: 0,
  },
  turnK: {
    id: 'turnK',
    label: '振り向き回し蹴り Turn Spin Kick (背後K)',
    startup: 16,
    active: 4,
    recovery: 30,
    damage: 36,
    hitLevel: 'high',
    knockback: 3.4,
    blockPush: 2.0,
    launchY: 3.2,
    hitstun: 26,
    blockstun: 14,
    hitstop: 7,
    activeLimb: 'ankleL',
    reachOffset: 0.18,
    hitRadius: 0.22,
    lungeSpeed: 0,
    sfxHeavy: true,
  },
  throw: {
    id: 'throw',
    label: 'Shoulder Throw (P+G)',
    startup: 4,
    active: 5,
    recovery: 15,
    damage: 34,
    hitLevel: 'throw',
    knockback: 8.2,
    blockPush: 0,
    launchY: 5.4,
    hitstun: 36,
    blockstun: 0,
    hitstop: 8,
    activeLimb: 'wristL',
    reachOffset: 0.14,
    hitRadius: 0.25,
    lungeSpeed: 0.65,
    isThrow: true,
    sfxHeavy: true,
  },
  throwF: {
    id: 'throwF',
    label: 'Forward Command Throw (→+P+G)',
    startup: 4,
    active: 5,
    recovery: 15,
    damage: 40,
    hitLevel: 'throw',
    knockback: 8.2,
    blockPush: 0,
    launchY: 5.4,
    hitstun: 36,
    blockstun: 0,
    hitstop: 8,
    activeLimb: 'wristL',
    reachOffset: 0.15,
    hitRadius: 0.26,
    lungeSpeed: 0.65,
    isThrow: true,
    sfxHeavy: true,
  },
  throwB: {
    id: 'throwB',
    label: 'Back Command Throw (←+P+G)',
    startup: 4,
    active: 5,
    recovery: 15,
    damage: 42,
    hitLevel: 'throw',
    knockback: 8.2,
    blockPush: 0,
    launchY: 5.4,
    hitstun: 36,
    blockstun: 0,
    hitstop: 8,
    activeLimb: 'wristL',
    reachOffset: 0.15,
    hitRadius: 0.26,
    lungeSpeed: 0.65,
    isThrow: true,
    sfxHeavy: true,
  },
  throwBF: {
    id: 'throwBF',
    label: 'Special Command Throw (←→+P+G)',
    startup: 4,
    active: 6,
    recovery: 16,
    damage: 52,
    hitLevel: 'throw',
    knockback: 9.0,
    blockPush: 0,
    launchY: 5.8,
    hitstun: 40,
    blockstun: 0,
    hitstop: 8,
    activeLimb: 'wristL',
    reachOffset: 0.16,
    hitRadius: 0.27,
    lungeSpeed: 0.7,
    isThrow: true,
    sfxHeavy: true,
  },
  pounce: {
    id: 'pounce',
    label: 'Pouncing Down Attack (↑+P)',
    startup: 34,
    active: 28,
    recovery: 14,
    damage: 24,
    hitLevel: 'down',
    knockback: 1.5,
    blockPush: 0,
    launchY: 0,
    hitstun: 18,
    blockstun: 0,
    hitstop: 8,
    activeLimb: 'wristR',
    reachOffset: 0.22,
    hitRadius: 0.65,
    lungeSpeed: 0,
    hitsDowned: true,
    isPounce: true,
    sfxHeavy: true,
  },
  lowDown: {
    id: 'lowDown',
    label: 'Ground Down Strike (↓+P)',
    startup: 8,
    active: 6,
    recovery: 14,
    damage: 15,
    hitLevel: 'down',
    knockback: 1.0,
    blockPush: 0,
    launchY: 0,
    hitstun: 14,
    blockstun: 0,
    hitstop: 6,
    activeLimb: 'wristL',
    reachOffset: 0.28,
    hitRadius: 0.62,
    lungeSpeed: 2.0,
    hitsDowned: true,
    sfxHeavy: true,
  },
  lowKG: {
    id: 'lowKG',
    label: 'レッグスライサー Leg Slicer (↓+K+G)',
    startup: 18,
    active: 6,
    recovery: 36,
    damage: 26,
    hitLevel: 'low',
    knockback: 2.2,
    blockPush: 1.8,
    launchY: 2.0,
    hitstun: 26,
    blockstun: 16,
    hitstop: 7,
    activeLimb: 'ankleR',
    reachOffset: 0.22,
    hitRadius: 0.22,
    lungeSpeed: 2.4,
    isSweep: true,
    sfxHeavy: true,
  },
  somersault: {
    id: 'somersault',
    label: 'サマーソルトキック Somersault (↖+K)',
    startup: 10,
    active: 8,
    recovery: 22,
    damage: 26,
    hitLevel: 'mid',
    knockback: 3.4,
    blockPush: 2.2,
    launchY: 4.5,
    hitstun: 30,
    blockstun: 14,
    hitstop: 8,
    activeLimb: 'ankleR',
    reachOffset: 0.16,
    hitRadius: 0.2,
    lungeSpeed: 1.4,
    sfxHeavy: true,
  },
};

export interface FighterMoveFlavor {
  bp: string;
  bk: string;
  dfP: string;
  dfK: string;
  dashP: string;
  dashK: string;
  sigPK: string;
  sigKG: string;
  lowKG?: string;
  pppk: string;
  throwLabel: string;
  pounce: string;
}

const FIGHTER_MOVE_FLAVOR: Record<string, FighterMoveFlavor> = {
  akira: {
    bp: '鉄山靠 Body Check (←→→+P+K)',
    bk: '昇腿 High Kick (K)',
    dfP: '猛虎硬爬山 Single Palm (↓長押し→+P)',
    dfK: '側腿 Side Kick (↘+K)',
    dashP: '裡門頂肘 Dashing Elbow (→→+P)',
    dashK: '連環腿 Single Jumping Kick (→→+K)',
    sigPK: 'スペシャルパンチ Special Punch (→→+P+K)',
    sigKG: '独歩頂膝 Knee (→→+K+G→G離し)',
    pppk: '連捶背旋腿 (→→+P+K, P, P, K)',
    throwLabel: '引っ掛け Trip (←+P 相手ガード中)',
    pounce: '撃崩捶 Jumping Punch (↑+P 相手ダウン中)',
  },
  pai: {
    bp: '燕青裏掌 Ensei Back Palm (←+P)',
    bk: '高蹴腿 High Crescent Kick (←+K)',
    dfP: '燕青崩拳 Ensei Upper (↘+P)',
    dfK: '旋裁腿 Low Spin Sweep (↘+K)',
    dashP: '翻身掌 Hanshinsho (→→+P)',
    dashK: '旋風脚 Senpukyaku (→→+K)',
    sigPK: '燕青連脚 Ensei Spin Kick (P+K)',
    sigKG: '燕青脚 Ensei Rising Kick (K+G)',
    lowKG: '旋裁腿 Low Spin Sweep (↓+K+G)',
    pppk: '燕青拳四連撃 (P-P-P-K)',
    throwLabel: '背負い投げ (P+G)',
    pounce: '燕青追い討ち (↑+P)',
  },
  lau: {
    bp: '斜上掌 Shajousho (←+P)',
    bk: '虎燕旋風脚 Spin Kick (←+K)',
    dfP: '虎砲 Kohou Upper Palm (↘+P)',
    dfK: '地掃腿 Low Spin Sweep (↘+K)',
    dashP: '虎燕突き Koen Thrust (→→+P)',
    dashK: '虎燕飛び蹴り Koen Jump Kick (→→+K)',
    sigPK: '虎燕連脚 Koen Spin Kick (P+K)',
    sigKG: '虎燕脚 Koen Crescent (K+G)',
    lowKG: '地掃腿 Low Spin Sweep (↓+K+G)',
    pppk: '虎燕四連撃 (P-P-P-K)',
    throwLabel: '虎燕投げ (P+G)',
    pounce: '虎燕追い討ち (↑+P)',
  },
  wolf: {
    bp: 'ショルダータックル Shoulder Tackle (←→+P / ←+P)',
    bk: 'ハイキック High Boot (K)',
    dfP: 'ボディブロー / アッパー (↘+P)',
    dfK: 'サイドキック Side Kick (↘+K)',
    dashP: 'ショートラリアット Short Lariat (→→+P)',
    dashK: 'ドロップキック Dropkick (→→+K)',
    sigPK: 'エルボーバット Elbow Butt (↓長押し→+P / P+K)',
    sigKG: 'サイドキック Side Kick (↘+K)',
    pppk: 'パワーコンビネーション (P-P-P-K)',
    throwLabel: 'フロントスープレックス / ボディスラム (P+G)',
    pounce: 'エルボードロップ追い討ち (↑+P)',
  },
  jeffry: {
    bp: 'ハンマーパンチ Hammer (←+P)',
    bk: 'ハイキック High Kick (K)',
    dfP: 'アッパーカット Uppercut (↘+P)',
    dfK: 'サイドキック Side Kick (↘+K)',
    dashP: 'ダッシュエルボー Dash Elbow (→→+P)',
    dashK: 'ドロップキック Dropkick (→→+K)',
    sigPK: 'ダブルハンマー Double Hammer (←→+P / P+K)',
    sigKG: 'ケンカキック Power Kick (K+G)',
    pppk: 'パンクラチオン連撃 (P-P-P-K)',
    throwLabel: 'バックドロップ / スープレックス (P+G)',
    pounce: 'ダイビングヘッドバット / ボディプレス (↑+P)',
  },
  kage: {
    bp: '踏み込み手刀 Stepping Chop (←+P)',
    bk: '弧月蹴り Kogetsu Kick (←+K)',
    dfP: '水月掌 Suigetsu Palm (↘+P)',
    dfK: '影すくい Low Spin Sweep (↘+K)',
    dashP: '影滑り・前転突進 Roll (→→+P)',
    dashK: '龍尾閃 Dragon Roll Kick (→→+K)',
    sigPK: '葉隠疾風連撃 Shippu (P+K)',
    sigKG: '飛び膝蹴り Flying Knee (K+G)',
    lowKG: '弧月蹴り Kogetsu Kick (↓+K+G)',
    pppk: '葉隠四連撃 (P-P-P-K)',
    throwLabel: '肩車 / 葉隠投げ (P+G)',
    pounce: '忍法追い討ち (↑+P)',
  },
  sarah: {
    bp: 'スピンバックナックル Backfist (←+P)',
    bk: 'スピンハイキック Spin High Kick (←+K)',
    dfP: 'アッパーカット Uppercut (↘+P)',
    dfK: 'サイドキック / ミラージュキック始動 (↘長押し+K, K, K)',
    dashP: 'ライジングエルボー Rising Elbow (→+P / →→+P)',
    dashK: 'ダッシュニー Lunging Knee (→→+K)',
    sigPK: 'ステップジャンプキック Step Jump Kick (P+K)',
    sigKG: 'スピンサイドキック Spin Side (K+G)',
    lowKG: 'レッグスライサー Leg Slicer (↓+K+G)',
    pppk: 'コンボ・ライジングニー (P-P-P-K)',
    throwLabel: 'フロントスープレックス Front Suplex (P+G)',
    pounce: 'ジャンピングニースタンプ (↑+P)',
  },
  jacky: {
    bp: 'スピンバックナックル Backfist (←+P)',
    bk: 'スピンヒールキック Spin Heel (←+K)',
    dfP: 'ライトニングアッパー Uppercut (↘+P)',
    dfK: 'サイドキック Side Kick (↘+K)',
    dashP: 'ダッシュエルボー Dash Elbow (→→+P)',
    dashK: 'ハイスピンキック Spin Kick (→→+K)',
    sigPK: 'ライトニングキック Lightning Kick (P+K)',
    sigKG: 'スピンサイドキック Spin Side (K+G)',
    lowKG: 'レッグスライサー Leg Slicer (↓+K+G)',
    pppk: '截拳道四連撃 (P-P-P-K)',
    throwLabel: 'ブレーンバスター Brainbuster (P+G)',
    pounce: 'ジャンピングスタンプ (↑+P)',
  },
  dural: {
    bp: 'クローム斜上掌 Chrome Bash (←+P)',
    bk: 'クローム連環腿 Spin Kick (←+K)',
    dfP: 'クローム猛虎硬爬山 (↘+P)',
    dfK: 'クローム影すくい Sweep (↘+K)',
    dashP: 'クロームショートラリアット Chrome Lariat (→→+P)',
    dashK: 'クローム旋風脚 High Spin (→→+K)',
    sigPK: 'クローム鉄山靠 Tetsuzanko (P+K)',
    sigKG: 'クロームスピンキック (K+G)',
    pppk: 'デュラル四連撃 (P-P-P-K)',
    throwLabel: 'クロームスープレックス (P+G)',
    pounce: 'クローム追い討ち (↑+P)',
  },
};

export type CmdThrowId = 'throwF' | 'throwB' | 'throwBF';

export interface CmdThrowDesc {
  label: string;
  cmd: string;
}

/**
 * 100% V60 ROM-Verified Per-Fighter Command Throws (extracted from 0x1b820 Cmd[5,10,15,16,19,20,27,34,42,46,47,48]):
 *   - Wolf: Giant Swing (B2#237+238), Powerbomb (B2#145+146), Double-Arm Suplex (B2#50+51)
 *   - Jeffry: Splash Mountain (B2#25+26), Powerbomb (B2#526+527), Backbreaker (B2#46+47)
 *   - Akira: Fukuho (B2#243+244), Ryuubi Throw (B2#178+179) (+ existing →+P+G Toushin Soutai)
 *   - Kage: Tenfoot Toss (B2#78+79), Tomoe Throw (B2#186+187), Hagakure Throw (B2#92+93)
 *   - Pai: Ensei Daisharin (B2#496+497), Senpu Throw (B2#42+43), Ensei Return (B2#570+571)
 *   - Lau: Koen Daisharin (B2#19+20), Koen Tomoe (B2#94+95)
 *   - Sarah / Jacky: Knee Strike Throw (B2#13+14)
 *   - Dural: Chrome Giant Swing, Chrome Splash Mountain, Chrome Tomoe
 */
export const FIGHTER_CMD_THROWS: Record<string, Partial<Record<CmdThrowId, CmdThrowDesc>>> = {
  akira: {
    throwB: { label: '鷂子穿林 Reverse Body Check (←↘+P+K ガード中)', cmd: '← ↘ + P+K (ガード中)' },
    throwBF: { label: '心意把 Push-Out (↙→+P ガード中)', cmd: '↙ → + P (ガード中)' },
  },
  pai: {
    throwF: { label: '旋風投げ Senpu Throw (→+P+G)', cmd: '→ + P+G' },
    throwB: { label: '燕青返し Ensei Return (←+P+G)', cmd: '← + P+G' },
    throwBF: { label: '燕青大車輪 Daisharin (←→+P+G)', cmd: '← → + P+G' },
  },
  lau: {
    throwB: { label: '虎燕巴投げ Koen Tomoe (←+P+G)', cmd: '← + P+G' },
    throwBF: { label: '虎燕大車輪 Daisharin (←→+P+G)', cmd: '← → + P+G' },
  },
  wolf: {
    throwF: { label: 'パワーボム Powerbomb (→+P+G)', cmd: '→ + P+G' },
    throwB: { label: 'ダブルアームスープレックス (←+P+G)', cmd: '← + P+G' },
    throwBF: { label: 'ジャイアントスイング Giant Swing (←→+P+G / ←↙↓↘→+P)', cmd: '←→+P+G / ←↙↓↘→+P' },
  },
  jeffry: {
    throwF: { label: 'パワーボム Powerbomb (→+P+G)', cmd: '→ + P+G' },
    throwB: { label: 'バックブリーカー Backbreaker (←+P+G)', cmd: '← + P+G' },
    throwBF: { label: 'スプラッシュマウンテン Splash Mountain (←→+P+G)', cmd: '← → + P+G' },
  },
  kage: {
    throwF: { label: '巴投げ Tomoe Throw (→+P+G)', cmd: '→ + P+G' },
    throwB: { label: '十尺投げ Tenfoot Toss (←+P+G)', cmd: '← + P+G' },
    throwBF: { label: '葉隠返し Hagakure Throw (←→+P+G)', cmd: '← → + P+G' },
  },
  sarah: {
    throwF: { label: 'ネックブリーカードロップ Neckbreaker Drop (→→+P)', cmd: '→ → + P' },
  },
  jacky: {
    throwF: { label: 'ネックブリーカードロップ Neckbreaker Drop (→→+P)', cmd: '→ → + P' },
  },
  dural: {
    throwF: { label: 'クロームスプラッシュマウンテン (→+P+G)', cmd: '→ + P+G' },
    throwB: { label: 'クローム巴投げ (←+P+G)', cmd: '← + P+G' },
    throwBF: { label: 'クロームジャイアントスイング (←→+P+G)', cmd: '← → + P+G' },
  },
};

export function hasFighterCmdThrow(fighterId: string, id: CmdThrowId): boolean {
  const key = fighterId.replace(/-2p$/, '').startsWith('akira') ? 'akira' : fighterId.replace(/-2p$/, '');
  return !!FIGHTER_CMD_THROWS[key]?.[id];
}

export function getFighterMoveLabel(fighterId: string, moveId: MoveId, prevMove?: MoveId | null): string {
  const base = fighterId.replace(/-2p$/, '');
  const key = base.startsWith('akira') ? 'akira' : base;
  if (moveId === 'throwF' || moveId === 'throwB' || moveId === 'throwBF') {
    const ct = FIGHTER_CMD_THROWS[key]?.[moveId];
    if (ct) return ct.label;
  }
  // Context-aware combo labels so top & bottom HUDs clearly display chained combos!
  if (key === 'sarah') {
    if (moveId === 'somersault' && prevMove === 'p3') return 'コンボサマーソルト (P-P-P-←+K)';
    if (moveId === 'somersault' && prevMove === 'p2') return 'コンボサマーソルト (P-P-←+K)';
    if (moveId === 'fk' && (prevMove === 'fp' || prevMove === 'dashP')) return 'ダブルジョイントバット (→+P, K)';
    if (moveId === 'kk') return 'ハイキックストレート (K-P)';
    if (moveId === 'fp') return 'ライジングエルボー Rising Elbow (→+P)';
    if (moveId === 'fk') return 'ニーキック Knee (→+K)';
  }
  if (key === 'pai') {
    if (moveId === 'wsK') return '腿登裏旋脚 Rising Spin Kick (立ち上がり中K)';
    if (moveId === 'pppBackflip') return '燕青拳四連バック宙蹴り (P-P-P-↖+K)';
    if (moveId === 'somersault') return '燕青バック宙蹴り Backflip Kick (↖+K)';
  }
  if (key === 'lau') {
    if (moveId === 'wsK') return '虎燕立ち上がり蹴り Rising Kick (立ち上がり中K)';
    if (moveId === 'pppBackflip') return '虎燕四連バック宙蹴り (P-P-P-↖+K)';
    if (moveId === 'somersault') return '虎燕バック宙蹴り Backflip Kick (↖+K)';
  }
  if (key === 'jacky') {
    if (moveId === 'fp') return 'エルボー Elbow (→+P)';
    if (moveId === 'fk') return 'ニーキック Knee (→+K)';
    if (moveId === 'kk') return '2連キック Spin Back Kick (K-K)';
    if (moveId === 'ppbpK') return 'ビート&スピン (P-P-←+P-K)';
  }
  if (key === 'wolf' || key === 'jeffry') {
    if (moveId === 'fp') return 'ステップパンチ Stepping Punch (→+P)';
    if (moveId === 'fk') return 'ニーリフト Knee (→+K)';
  }
  if (key === 'pai') {
    if (moveId === 'fp') return 'ステップ掌打 Stepping Palm (→+P)';
    if (moveId === 'fk') return 'ステップハイキック Stepping Kick (→+K)';
  }
  if (key === 'lau') {
    if (moveId === 'fp') return '虎燕エルボー Elbow (→+P)';
    if (moveId === 'fk') return 'ステップハイキック Stepping Kick (→+K)';
  }
  if (key === 'kage') {
    if (moveId === 'fp') return '葉隠エルボー Elbow (→+P)';
    if (moveId === 'fk') return 'ステップキック Stepping Kick (→+K)';
  }
  if (moveId === 'pk' && key !== 'akira') return 'ワンツーキック (P-K)';
  if (moveId === 'ppk' && key !== 'akira') return '3連コンビネーション (P-P-K)';
  const fl = FIGHTER_MOVE_FLAVOR[key];
  if (fl) {
    if (key === 'akira') {
      if (moveId === 'p1') return '冲拳 Punch (P)';
      if (moveId === 'p2') return '連拳 Double Punch (P, P)';
      if (moveId === 'cp') return '掃冲拳 Low Punch (↓+P)';
      if (moveId === 'fp') return '上歩頂肘 Elbow (→+P)';
      if (moveId === 'k') return '昇腿 High Kick (K / Gキャンセル可)';
      if (moveId === 'ck') return 'ローキック Low Kick (↓+K)';
      if (moveId === 'lowDown') return '槍下炮 Ground Punch (↘+P ダウン中)';
      if (moveId === 'pk') return '連捶派生 K止め (→→+P+K, K)';
      if (moveId === 'ppk') return '連捶派生 PK止め (→→+P+K, P, K)';
    }
    if (moveId === 'bp') return fl.bp;
    if (moveId === 'bk') return fl.bk;
    if (moveId === 'dfP') return fl.dfP;
    if (moveId === 'dfK') return fl.dfK;
    if (moveId === 'dashP') return fl.dashP;
    if (moveId === 'dashK') return fl.dashK;
    if (moveId === 'sigPK') return fl.sigPK;
    if (moveId === 'sigKG') return fl.sigKG;
    if (moveId === 'lowKG' && fl.lowKG) return fl.lowKG;
    if (moveId === 'pppk') return fl.pppk;
    if (moveId === 'throw') return fl.throwLabel;
    if (moveId === 'pounce') return fl.pounce;
  }
  return VF1_MOVES[moveId].label;
}

/**
 * 100% V60 ROM-Exact Per-Fighter Combo Chain Resolver!
 * Extracted directly from epr-16080.4+81.5 move script chain records (offset +29..):
 *   AKIRA  : P-P (B2#169), P-K (B1#99)
 *   PAI    : P-P-P-K (B2#525), P-P-P-↓+K (B2#131), P-P-K (B2#132), P-K (B2#64)
 *   LAU    : P-P-P-K (B2#98),  P-P-P-↓+K (B2#131), P-P-K (B2#391), P-K (B2#64)
 *   JACKY  : P-P-P (B2#154), P-P-K (B1#103), P-P-←+P-K (B2#199->B2#64), P-K (B2#274), K-K (B2#225)
 *   SARAH  : P-P-P-K (B2#266), P-P-P-↓+K (B2#538), P-P-K (B1#103), P-K (B1#95), K-K / →+K-K (B2#632)
 *   KAGE   : P-P-P-K (B1#101), P-P-K (B1#103), P-K (B1#99)
 *   WOLF   : P-P-P (B2#164), P-K (B1#99)
 *   JEFFRY : P-P-P (B2#418), P-K (B1#99)
 *   DURAL  : P-P-P-K (B1#101), P-P-K (B1#103), P-K (B1#99)
 */
export function getFighterComboNext(
  fighterId: string,
  curMove: MoveId,
  press: 'p' | 'k',
  dir: { down: boolean; back: boolean; up?: boolean }
): MoveId | null {
  const base = fighterId.replace(/-2p$/, '');
  const key = base.startsWith('akira') ? 'akira' : base;

  if (curMove === 'p1') {
    return press === 'p' ? 'p2' : 'pk';
  }

  // Exact V60 ROM Akira Special Punch (→→+P+K, B1#131) -> 連捶派生 5-route combo tree!
  if (key === 'akira') {
    if (curMove === 'spP' || curMove === 'sigPK') {
      return press === 'p' ? 'spPP' : 'pk';
    }
    if (curMove === 'spPP') {
      return press === 'p' ? 'spPPP' : 'ppk';
    }
    if (curMove === 'spPPP') {
      return press === 'k' ? 'spPPPK' : null;
    }
    if (curMove === 'dashK') {
      return press === 'k' ? 'dashKK' : null;
    }
  }

  if (curMove === 'p2') {
    if (key === 'akira') return null; // Akira ends at P-P in VF1 ROM!
    if (press === 'p') {
      if (key === 'jacky' && dir.back) return 'ppbp'; // Jacky P-P-←+P Beat Backfist!
      return 'p3';
    }
    // press === 'k'
    if (key === 'wolf' || key === 'jeffry') return null; // Wolf & Jeffry have no P-P-K in VF1 ROM!
    if (key === 'sarah' && (dir.back || dir.up)) return 'somersault'; // Sarah P-P-←+K コンボサマーソルト!
    return 'ppk';
  }

  if (curMove === 'p3') {
    if (press === 'k') {
      if (key === 'sarah' && (dir.up || dir.back)) {
        // Authentic 1993 VF1 Sarah Combo Somersault (V60 B2#262 slot[0xD] P-P-P-←+K / P-P-P-↖+K)!
        return 'somersault';
      }
      if ((key === 'pai' || key === 'lau') && dir.up) {
        // Authentic 1993 VF1 Pai/Lau Combo Backflip Kick (V60 Pai P3 0xFC5428 & Lau P3 0xFC13C4 -> vid=66 B1#65)!
        return 'pppBackflip';
      }
      if (key === 'pai' || key === 'lau' || key === 'sarah' || key === 'dural') {
        return dir.down ? 'pppkLow' : 'pppk';
      }
      if (key === 'kage') {
        return 'pppk';
      }
    }
    return null;
  }

  if (curMove === 'ppbp') {
    return press === 'k' && key === 'jacky' ? 'ppbpK' : null;
  }

  if (curMove === 'k') {
    // V60 ROM verified: Jacky has K-K (B2#225), whereas Sarah has K-P (B2#632 ハイキックストレート, NOT K-K!)
    if (key === 'sarah') return press === 'p' ? 'kk' : null;
    return press === 'k' && key === 'jacky' ? 'kk' : null;
  }

  // Exact V60 ROM Sarah Mirage Kick 3-hit chain (0x1A0[R17] v613 B2#371 -> v634 B2#392 -> v669 B2#427)!
  if (key === 'sarah') {
    if (curMove === 'dfK') return press === 'k' ? 'mirage2' : null;
    if (curMove === 'mirage2') return press === 'k' ? 'mirage3' : null;
  }

  if (curMove === 'fp' || (curMove === 'dashP' && key === 'sarah')) {
    // V60 ROM verified: Sarah →+P (0x234[R17] vid=57 B1#56) chains on K (bit 22) to Knee (ダブルジョイントバット)!
    return press === 'k' && key === 'sarah' ? 'fk' : null;
  }

  return null;
}

const FIGHTER_COMBO_SUMMARY: Record<string, string> = {
  akira: 'P-P (連拳) · →→+K, K (連環腿) · →→+P+K, P, P, K (連捶背旋腿・各P/K派生)',
  pai: 'P-P-P-K · P-P-P-↓+K · P-P-P-↖+K · P-P-K · P-K',
  lau: 'P-P-P-K · P-P-P-↓+K · P-P-P-↖+K · P-P-K · P-K',
  jacky: 'P-P-P · P-P-K · P-P-←+P-K · P-K · K-K',
  sarah: '↘長押し+K-K-K (ミラージュキック) · P-P-P-K · P-P-P-←+K (コンボサマー) · P-P-P-↓+K · P-P-K · P-K · K-P · →+P-K',
  kage: 'P-P-P-K · P-P-K · P-K',
  wolf: 'P-P-P (3連打) · P-K',
  jeffry: 'P-P-P (3連打) · P-K',
  dural: 'P-P-P-K · P-P-K · P-K',
};

export function hasFighterLowKG(fighterId: string): boolean {
  const base = fighterId.replace(/-2p$/, '');
  const key = base.startsWith('akira') ? 'akira' : base;
  return !!FIGHTER_MOVE_FLAVOR[key]?.lowKG;
}

/** Authentic V60 ROM Cmd[22] (standing low down attack ↓+P vs downed foe) exists ONLY on Akira (B2#503), Pai (B2#595), Dural (B2#595). */
export function hasFighterLowDown(fighterId: string): boolean {
  const base = fighterId.replace(/-2p$/, '');
  const key = base.startsWith('akira') ? 'akira' : base;
  return key === 'akira' || key === 'pai' || key === 'dural';
}

export function hasFighterSomersault(fighterId: string): boolean {
  const base = fighterId.replace(/-2p$/, '');
  const key = base.startsWith('akira') ? 'akira' : base;
  return key === 'sarah' || key === 'pai' || key === 'lau' || key === 'jacky' || key === 'kage' || key === 'dural';
}

export function getFighterCommandList(fighterId: string): Array<[string, string]> {
  const base = fighterId.replace(/-2p$/, '');
  const key = base.startsWith('akira') ? 'akira' : base;
  if (key === 'akira') {
    return [
      ['Move / Jump', 'A D W S (or ← → ↑ ↓) · Double-tap Dash'],
      ['P / P, P', '冲拳 / 連拳 Double Punch (上)'],
      ['↓ + P', '掃冲拳 Low Punch (下)'],
      ['→ + P', '上歩頂肘 Elbow (中)'],
      ['→→ + P', '裡門頂肘 Dashing Elbow (中・ガード中可)'],
      ['↓(長押し)→+P', '猛虎硬爬山 Single Palm (中・立ち途中/ガード中可)'],
      ['K (発生前G)', '昇腿 High Kick (上・Gキャンセル可)'],
      ['↓ + K / ↘ + K', 'ローキック (下) / 側腿 Side Kick (中)'],
      ['→→ + K (, K)', '連環腿 Single / Double Jumping Kick (中・ガード中可)'],
      ['← → → + P + K', '鉄山靠 Body Check (中・ガード中可)'],
      ['→→ + P + K', 'スペシャルパンチ (上) → K / P / P,K / P,P / P,P,K(連捶背旋腿)'],
      ['→→ + K + G→G離', '独歩頂膝 Knee (中・投げ間合い限定)'],
      ['← + P (ガード中)', '引っ掛け Trip (崩し・P+G通常投げなし)'],
      ['↙ → + P (ガード中)', '心意把 Push-Out (崩し)'],
      ['← ↘ + P+K (ガード中)', '鷂子穿林 Reverse Body Check (崩し)'],
      ['↘ + P / ↑ + P', 'ダウン攻撃: 槍下炮 / 撃崩捶 (相手ダウン中)'],
    ];
  }
  const fl = FIGHTER_MOVE_FLAVOR[key] ?? FIGHTER_MOVE_FLAVOR.akira;
  const combos = FIGHTER_COMBO_SUMMARY[key] ?? FIGHTER_COMBO_SUMMARY.akira;
  const rows: Array<[string, string]> = [
    ['Move / Jump', 'A D W S (or ← → ↑ ↓) · Double-tap Dash'],
    ['ROM Combos', combos],
    ...(key === 'sarah' ? [
      ['→ + P', 'ライジングエルボー Rising Elbow (中・K派生でダブルジョイントバット)'] as [string, string],
      ['↘ + K (同時)', 'ジャックナイフキック Jackknife Kick (中・V60 Cmd[37] B2#625)'] as [string, string],
    ] : []),
    ...(key === 'pai' ? [
      ['立ち上がり中 K', '腿登裏旋脚 Rising Spin Kick (中・しゃがみ→立ち上がり中にK)'] as [string, string],
    ] : []),
    ...(key === 'lau' ? [
      ['立ち上がり中 K', '虎燕立ち上がり蹴り Rising Kick (中・しゃがみ→立ち上がり中にK)'] as [string, string],
    ] : []),
    ['↘ + P', fl.dfP],
    [key === 'sarah' ? '↘(長押し)+K,K,K' : '↘ + K', fl.dfK],
    ['← + P', fl.bp],
    ...(key !== 'wolf' && key !== 'jeffry' ? [['← + K', fl.bk] as [string, string]] : []),
    ['→→ + P', fl.dashP],
    ['→→ + K', fl.dashK],
    ['P + K (or I)', fl.sigPK],
    ...(key !== 'wolf' ? [['K + G (or O)', fl.sigKG] as [string, string]] : []),
  ];
  if (fl.lowKG) {
    rows.push(['↓ + K + G', fl.lowKG]);
  }
  if (hasFighterSomersault(key)) {
    rows.push([
      '↖ + K (後上+K)',
      key === 'pai' || key === 'lau'
        ? 'バック宙蹴り Backflip Kick (P-P-P-↖+K 連携可)'
        : 'サマーソルトキック Somersault Kick',
    ]);
  }
  rows.push(
    [hasFighterLowDown(key) ? '↑+P / ↓+P' : '↑ + P', `ダウン攻撃: ${fl.pounce} (相手ダウン中)`],
    key === 'akira'
      ? ['→ + P+G', '倒身捜腿 (コマンド投げ・P+G単体投げなし)']
      : ['P + G (or U)', fl.throwLabel]
  );
  const cmdThrows = FIGHTER_CMD_THROWS[key];
  if (cmdThrows) {
    for (const id of ['throwF', 'throwB', 'throwBF'] as const) {
      const desc = cmdThrows[id];
      if (desc) rows.push([desc.cmd, desc.label]);
    }
  }
  return rows;
}

export function getMoveTotalFrames(spec: MoveSpec): number {
  return spec.startup + spec.active + spec.recovery;
}

/**
 * 100% V60 ROM-Exact Per-Fighter Attack & Combo Frame Timings (60Hz ticks = 2 × native 30Hz)!
 * Extracted directly from epr-16080.4 + 16081.5 move scripts (dur30=b[4], hit=[b[10]..b[11]], chain30=b[29]):
 * Guarantees combos play at authentic 1:1 30Hz Model 1 speed (zero 2x fast-forward!) and chain on exact ROM frames.
 */
export interface FighterMoveTiming {
  /** 60Hz frame when active hitbox starts */
  startup60: number;
  /** 60Hz frame (exclusive) when active hitbox ends */
  activeEnd60: number;
  /** 60Hz total native animation duration (dur30 * 2) */
  total60: number;
  /** 60Hz frame when buffered combo follow-up cancels out of this move */
  chain60: number;
}

// Tuple: [dur30, hitStart30, hitEnd30, chain30] directly from V60 move script bytes [b4, b10, b11, b29]!
type RomTiming30 = readonly [number, number, number, number];

const V60_COMBO_TIMINGS_30: Record<string, Partial<Record<MoveId, RomTiming30>>> = {
  akira: {
    p1: [12, 5, 6, 6],
    p2: [15, 5, 6, 0],
    spP: [16, 5, 6, 6],
    spPP: [15, 5, 6, 6],
    spPPP: [16, 6, 7, 7],
    spPPPK: [33, 9, 10, 0],
    pk: [23, 7, 8, 0],
    ppk: [28, 8, 9, 0],
    k: [25, 8, 9, 0],
    fk: [25, 8, 9, 0],
    fp: [20, 6, 7, 0],
    cp: [14, 5, 6, 0],
    ck: [25, 8, 9, 0],
    bp: [30, 6, 7, 0],        // B2#4 鉄山靠 (V60 exact hit=6..7!)
    bk: [25, 8, 9, 0],        // B1#5
    dfP: [21, 6, 7, 0],       // B2#1 猛虎硬爬山
    dfK: [28, 8, 9, 0],       // B1#86 側腿
    dashP: [18, 5, 6, 0],     // B1#240 裡門頂肘
    dashK: [43, 6, 7, 7],     // B2#454 連環腿1 -> chains to dashKK (B2#455) at f30=7!
    dashKK: [37, 7, 8, 0],    // B2#455 連環腿2
    sigPK: [16, 5, 6, 6],     // B1#131 Special Punch
    sigKG: [35, 8, 9, 0],     // B2#37 独歩頂膝
    lowDown: [25, 9, 10, 0],  // B2#503 槍下炮
    pounce: [36, 22, 23, 0],  // B2#196 撃崩捶
  },
  pai: {
    p1: [15, 3, 6, 6],
    p2: [18, 3, 6, 7],       // B2#332 peaks f4 -> active [6..14]@60Hz, chains at 14!
    p3: [15, 4, 7, 7],
    pk: [30, 7, 11, 0],
    ppk: [28, 7, 11, 0],
    pppk: [37, 8, 14, 0],    // B2#525 sweeps wide at f9..12 (18..24@60Hz)!
    pppkLow: [38, 8, 12, 0], // B2#131 V60 chain (v373) exact ROM Pai P-P-P-↓+K low sweep (peaks f30=9.0)!
    bp: [20, 4, 9, 0],       // B1#4 燕青裏掌
    bk: [30, 6, 11, 0],      // B1#198 高蹴腿
    wsK: [30, 8, 9, 0],      // B1#198 / B2#581 V60 0x170/0x174[R17] 腿登裏旋脚 (dur30=30, hit=8..9)
    dfP: [24, 5, 11, 0],     // B2#317 燕青崩拳
    dfK: [34, 9, 14, 0],     // B2#524 旋裁腿
    dashP: [40, 14, 23, 0],  // B2#449 翻身掌 (peaks f18..21!)
    dashK: [35, 9, 14, 0],   // B2#523 旋風脚
    sigPK: [33, 8, 13, 0],   // B1#8 燕青連脚 (kick!)
    sigKG: [30, 6, 11, 0],   // B1#193 燕青脚
    k: [24, 7, 10, 0],
    fk: [24, 7, 10, 0],
    lowDown: [25, 9, 13, 0],
    pounce: [41, 19, 21, 0],   // B2#246 V60 ROM (dur30=41, hit=19..21)
    somersault: [30, 10, 11, 0], // B2#528 V60 0x250[R17] v770 Pai Backflip Kick!
    pppBackflip: [22, 2, 4, 0],  // B1#65 V60 P3 chain v66 Pai P-P-P-↖+K!
  },
  lau: {
    p1: [16, 4, 6, 6],
    p2: [19, 3, 7, 7],       // B2#80 peaks f5 -> active [6..16]@60Hz, chains at 14!
    p3: [20, 5, 8, 8],
    pk: [30, 7, 11, 0],
    ppk: [30, 7, 11, 0],
    pppk: [38, 9, 15, 0],    // B2#98 peaks f11..13!
    pppkLow: [38, 8, 12, 0], // B2#131 V60 chain (v373) exact ROM Lau P-P-P-↓+K low sweep (peaks f30=9.0)!
    somersault: [30, 10, 11, 0], // B2#528 V60 0x250[R17] v770 Lau Backflip Kick!
    pppBackflip: [22, 2, 4, 0],  // B1#65 V60 P3 chain v66 Lau P-P-P-↖+K!
    bp: [25, 6, 11, 0],      // B2#229 斜上掌
    bk: [36, 10, 15, 0],     // B2#582 虎燕旋風脚 (peaks f12!)
    wsK: [30, 8, 9, 0],      // B1#198 / B1#193 V60 0x170/0x174[R17] 虎燕立ち上がり蹴り (dur30=30, hit=8..9)
    dfP: [25, 5, 10, 0],     // B2#230 虎砲
    dfK: [36, 10, 15, 0],    // B2#180 地掃腿
    dashP: [24, 5, 11, 0],   // B2#601 虎燕突き
    dashK: [25, 9, 15, 0],   // B2#587 虎燕飛び蹴り
    sigPK: [40, 14, 23, 0],  // B2#449 虎燕双掌 (peaks f20!)
    sigKG: [30, 6, 11, 0],   // B1#193 虎燕脚
    k: [25, 7, 11, 0],
    fk: [25, 7, 11, 0],
    pounce: [35, 19, 25, 0],   // B2#139 ROM (35f, rY peak 2.12m, min@20)
  },
  jacky: {
    p1: [12, 4, 6, 6],
    p2: [15, 4, 7, 7],
    p3: [16, 3, 7, 0],       // B2#154 peaks f4!
    ppbp: [20, 5, 8, 8],
    ppbpK: [30, 7, 11, 0],
    pk: [28, 7, 10, 0],
    ppk: [28, 7, 11, 0],
    bp: [24, 6, 11, 0],      // B2#226 スピンバックナックル
    bk: [25, 8, 13, 0],      // B2#628 スピンヒールキック (peaks f11!)
    dfP: [24, 5, 11, 0],     // B2#317 ライトニングアッパー
    dfK: [30, 7, 11, 0],     // B2#272 サイドキック
    dashP: [20, 5, 10, 0],   // B2#199 フラッシュピストン
    dashK: [36, 10, 15, 0],  // B2#177 ハイスピンキック (peaks f12!)
    sigPK: [28, 6, 11, 0],   // B2#411 ライトニングキック
    sigKG: [27, 8, 13, 0],   // B2#70 スピンサイドキック (peaks f10!)
    k: [24, 7, 10, 9],
    fk: [35, 8, 11, 0],      // B2#213 23C[R17] Jacky Rising Knee (dur30=35, hit=8..9, kbIdx=1)!
    kk: [32, 9, 14, 0],
    pounce: [43, 19, 20, 0],   // B2#228 V60 ROM (dur30=43, hit=19..20)
    somersault: [30, 4, 12, 0],
  },
  sarah: {
    p1: [11, 3, 5, 5],
    p2: [15, 4, 6, 6],
    p3: [16, 2, 7, 7],       // B2#262 peaks early f2..6!
    pk: [23, 6, 10, 0],
    ppk: [28, 7, 11, 0],
    pppk: [40, 5, 12, 0],    // B2#266 rising kick!
    pppkLow: [38, 11, 18, 0],// B2#630 low spin sweep (peaks f15!)
    bp: [24, 6, 11, 0],      // B2#226 スピンバックナックル (hit30=8..9)
    bk: [28, 6, 9, 0],       // B2#39 k=24 スピンハイキック (yaw=172->0°, AR y=1.28m, HIGH, dmg=36)
    dfP: [24, 6, 10, 0],     // B2#317 Cmd[0] アッパーカット (hit30=6..8, MID, dmg=20)
    dfK: [27, 7, 8, 9],      // B2#371 0x1A0[R17] ミラージュキック1段目 (hit30=7..8, chain@f9 -> mirage2!)
    jackknife: [25, 6, 8, 0],// B2#625 Cmd[37] ジャックナイフキック (hit30=6..8, MID, dmg=30!)
    mirage2: [25, 5, 6, 6],  // B2#392 v634 ミラージュキック2段目 (hit30=5..6, chain@f6 -> mirage3!)
    mirage3: [29, 9, 10, 0], // B2#427 v669 ミラージュキック3段目 (hit30=9..10, high, dmg=30!)
    lowKG: [30, 9, 12, 0],   // B2#272 Cmd[18] レッグスライサー (hit30=9..10, LOW, dmg=26)
    dashP: [20, 6, 7, 7],    // B1#56 234[R17] ライジングエルボー Rising Elbow (hit30=6..7, chains on K!)
    dashK: [34, 7, 11, 0],   // B2#463 Cmd[31] ダッシュニー / フライングキック (hit30=7..9, MID, dmg=30)
    sigPK: [24, 7, 10, 0],   // B2#373 k=13 ハイステップキック (hit30=7..8, AL y=1.42m, HIGH, dmg=24)
    sigKG: [27, 10, 13, 0],  // B2#529 Cmd[36] スピンサイドキック (hit30=10..11, MID, dmg=24)
    k: [24, 6, 9, 8],
    fp: [20, 6, 8, 7],       // B1#56 234[R17] Sarah Forward Elbow -> chains on K to Double Joint Butt!
    fk: [35, 8, 11, 0],      // B2#215 23C[R17] Sarah Rising Knee (dur30=35, hit=8..9, kbIdx=1)!
    kk: [21, 2, 11, 0],      // B2#632 peaks early f2..8!
    pounce: [43, 19, 20, 0],   // B2#228 V60 ROM (dur30=43, hit=19..20)
    somersault: [30, 4, 12, 0],
  },
  kage: {
    p1: [11, 3, 5, 5],
    p2: [14, 3, 6, 6],
    p3: [15, 2, 7, 7],       // B2#325 peaks f3..5!
    pk: [23, 6, 10, 0],
    ppk: [28, 7, 11, 0],
    pppk: [33, 8, 13, 0],
    bp: [40, 12, 20, 0],     // B2#268 霞掌打 (peaks f16!)
    bk: [30, 6, 11, 0],      // B2#580 弧月蹴り
    dfP: [24, 5, 11, 0],     // B2#317 水月掌
    dfK: [39, 11, 17, 0],    // B2#276 影すくい
    dashP: [23, 4, 11, 0],   // B2#393 影滑り前転 (peaks f5!)
    dashK: [60, 10, 18, 0],  // B2#270 龍尾閃
    sigPK: [58, 9, 18, 0],   // B2#506 葉隠疾風連撃 (kick peaks f12!)
    sigKG: [40, 5, 13, 0],   // B2#258 踵落とし
    k: [24, 6, 10, 0],
    fk: [24, 6, 10, 0],
    pounce: [45, 25, 26, 0],   // B2#508 V60 ROM (all 3 tiers 0x35A/0x2EE/0x1B7 share hit=25..26!)
    somersault: [30, 6, 13, 0],
  },
  wolf: {
    p1: [13, 5, 7, 8],
    p2: [16, 5, 8, 8],
    p3: [25, 4, 11, 0],
    pk: [23, 6, 10, 0],
    bp: [35, 6, 14, 0],      // B2#446 ショートラリアット
    bk: [26, 9, 10, 0],      // B2#385 1993 VF1 ROM: Wolf has no ←+K Sobat (dispatches normal High Boot K)
    dfP: [25, 4, 10, 0],     // B2#164 ボディブロー
    dfK: [29, 9, 10, 0],     // B2#386 0x1A0[R17] サイドキック
    dashP: [44, 12, 22, 0],  // B2#31 ショートラリアット
    dashK: [30, 6, 13, 0],   // B2#144 ドロップキック
    sigPK: [24, 7, 8, 0],    // B2#162 エルボーバット
    sigKG: [29, 9, 10, 0],   // B2#386 1993 VF1 ROM: Wolf has no K+G Flying Heel Kick
    k: [26, 7, 11, 0],
    fk: [26, 7, 11, 0],
    pounce: [37, 18, 19, 0],   // B2#227 V60 ROM (dur30=37, hit=18..19)
  },
  jeffry: {
    p1: [13, 5, 7, 8],
    p2: [16, 5, 8, 8],
    p3: [25, 4, 11, 0],
    pk: [23, 6, 10, 0],
    bp: [25, 6, 11, 0],      // B2#161 ハンマーパンチ
    bk: [26, 9, 10, 0],      // B2#380 1993 VF1 ROM: Jeffry has no ←+K special (dispatches normal High Kick)
    dfP: [25, 4, 10, 0],     // B2#160 アッパーカット
    dfK: [29, 9, 10, 0],     // B2#381 0x1A0[R17] サイドキック
    dashP: [23, 9, 10, 0],   // B2#433 ダッシュエルボー
    dashK: [30, 6, 13, 0],   // B2#144 ドロップキック
    sigPK: [37, 14, 16, 0],  // B2#441 ダブルハンマー
    sigKG: [27, 8, 13, 0],   // B2#541 ケンカキック (peaks f10!)
    k: [26, 7, 11, 0],
    fk: [26, 7, 11, 0],
    pounce: [56, 15, 16, 0],   // B2#504 V60 ROM (dur30=56, hit=15..16)
  },
  dural: {
    p1: [12, 4, 6, 6],
    p2: [15, 4, 7, 7],
    p3: [16, 4, 7, 7],
    pk: [23, 6, 10, 0],
    ppk: [28, 7, 11, 0],
    pppk: [33, 8, 13, 0],
    pppkLow: [35, 9, 14, 0],
    bp: [25, 6, 11, 0],      // B2#229 クローム斜上掌
    bk: [43, 5, 13, 0],      // B2#454 クローム連環腿
    dfP: [21, 5, 10, 0],     // B2#1 クローム猛虎硬爬山
    dfK: [39, 11, 17, 0],    // B2#276 クローム影すくい
    dashP: [44, 12, 22, 0],  // B2#31 クロームショートラリアット (Wolf Short Lariat!)
    dashK: [35, 9, 14, 0],   // B2#523 クローム旋風脚
    sigPK: [30, 8, 16, 0],   // B2#4 クローム鉄山靠 (shoulder lunge!)
    sigKG: [27, 8, 13, 0],   // B2#70 クロームスピンキック
    k: [25, 7, 11, 0],
    fk: [35, 8, 11, 0],      // B2#213 23C[R17] Jacky Rising Knee (dur30=35, hit=8..9, kbIdx=1)!
    lowDown: [25, 9, 13, 0],
    pounce: [65, 25, 26, 0],   // B2#197 V60 ROM (dur30=65, hit=25..26)
    somersault: [30, 4, 12, 0],
  },
};

export function getFighterMoveTiming(fighterId: string, moveId: MoveId): FighterMoveTiming {
  const base = fighterId.replace(/-2p$/, '');
  const key = base.startsWith('akira') ? 'akira' : base;
  const romData = getV60RomMoveData(key, moveId);
  const combo = (V60_COMBO_TIMINGS_30[key] ?? V60_COMBO_TIMINGS_30.akira)?.[moveId];
  // Single source of truth: ALWAYS derive dur30 & hitA30..hitB30 directly from V60_ROM_MOVE_DATA
  // so active windows NEVER drift out of sync with the actual ROM animation clip!
  // V60 0xFEE071 b[10]=hitA30..b[11]=hitB30 are 1-based V60 frames AND TGP #24000000 sweeps
  // from clip[f30-1]..clip[f30], so the active window opens at clip[hitA30-1] = (hitA30-1)*2!
  if (romData && romData.dur30 > 0) {
    const dur30 = romData.dur30;
    const hStart30 = romData.hitA30;
    const hEnd30 = Math.max(romData.hitA30, romData.hitB30);
    const chain30 = combo ? combo[3] : 0;
    const startup60 = Math.max(2, (hStart30 - 1) * 2);
    const activeEnd60 = Math.max(startup60 + 4, hEnd30 * 2 + 1);
    const total60 = Math.max(activeEnd60 + 6, dur30 * 2);
    const chain60 = chain30 > 0 ? Math.max(startup60 + 2, chain30 * 2) : activeEnd60;
    return { startup60, activeEnd60, total60, chain60 };
  }
  if (combo) {
    const [dur30, hStart30, hEnd30, chain30] = combo;
    const startup60 = Math.max(2, (hStart30 - 1) * 2);
    const activeEnd60 = Math.max(startup60 + 4, hEnd30 * 2 + 1);
    const total60 = Math.max(activeEnd60 + 6, dur30 * 2);
    const chain60 = chain30 > 0 ? Math.max(startup60 + 2, chain30 * 2) : activeEnd60;
    return { startup60, activeEnd60, total60, chain60 };
  }
  const spec = VF1_MOVES[moveId];
  return {
    startup60: spec.startup,
    activeEnd60: spec.startup + spec.active,
    total60: getMoveTotalFrames(spec),
    chain60: spec.startup + spec.active,
  };
}
