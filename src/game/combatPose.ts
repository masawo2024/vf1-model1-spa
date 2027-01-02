import * as THREE from 'three';
import {
  applyRomChannelsToRig,
  setRigHandOpenness,
  stepFighterHairPhysics,
  updateRigFacialExpression,
  type FighterRig,
} from '../model1/fighterAssembler';
import {
  sampleRomMotionFrame,
  VF1_BANK1_MOTIONS,
  VF1_MOTION_CHANNELS,
  type DecodedRomMotion,
  type RomMotionCatalog,
} from '../model1/motionDecoder';
import { getMoveTotalFrames, VF1_MOVES, type AttackLimb, type MoveId } from './moves';

export type FighterActionState =
  | 'idle'
  | 'char_select'
  | 'walk_fwd'
  | 'walk_back'
  | 'dash_fwd'
  | 'backstep'
  | 'crouch'
  | 'guard_high'
  | 'guard_low'
  | 'jump'
  | 'attack'
  | 'throw_exec'
  | 'thrown'
  | 'hitstun'
  | 'juggle'
  | 'knockdown'
  | 'getup'
  | 'ringout'
  | 'ko'
  | 'victory';

export type ThrowSlotId = 'throw' | 'throwF' | 'throwB' | 'throwBF';
export type GetupKind = 'normal' | 'midKick' | 'lowKick' | 'rollFwd' | 'rollBack' | 'rollLeft' | 'rollRight';

export interface PoseInputState {
  fighterId?: string;
  state: FighterActionState;
  stateFrame: number;
  moveId: MoveId | null;
  moveFrame: number;
  hitstunLow: boolean;
  victoryVariant?: 0 | 1 | 2;
  /** Wake-up recovery variant (K mid kick B1#119, ↓+K low sweep B1#115, → roll B1#136, ← roll B1#128, G/↑ dodge B1#28) */
  getupKind?: GetupKind;
  /** Attacker fighterId when this fighter is in the synchronized ROM 'thrown' state */
  throwAttackerId?: string;
  /** Which throw slot ('throw' | 'throwF' | 'throwB' | 'throwBF') is currently executing */
  activeThrowSlot?: ThrowSlotId;
  /** True when entering knockdown/ko directly from a synchronized ROM throw (already lying flat on the mat!) */
  postThrowDown?: boolean;
  /** True when entering knockdown from an airborne juggle fall (plays B1#26 f=19..29 real mat bounce on impact!) */
  airLandBounce?: boolean;
  /** Remaining 60Hz frames of physical mat-bounce recoil after taking a down attack */
  downHitReactFrames?: number;
  /** High-leap pounce (V60 278[R17] + 0xFECE4E) sync metadata so landing pose never plays early in mid-air */
  pounceIsHigh?: boolean;
  pounceLandedAtFrame?: number;
  pounceHitFrame60?: number;
  pounceHold66F?: number;
  pounceImpact670?: number;
  /** V60 0xFE9D1B..0xFEA009 jump attack variant */
  jumpAttackKind?: 'short' | 'shortBack' | 'highRise' | 'highFwd' | 'highBack' | 'highMid' | 'highLow';
  /** Optional direct Bank 1/2 ROM clip override (used by V60 Attract Demo exact choreography playback!) */
  directRomMotion?: {
    bank: 1 | 2;
    id: number;
    frameFloat: number;
    loop?: boolean;
    useRomY?: boolean;
    /** Preserve exact ROM root X/Z translation (required for synchronized Opening Demo throws!) */
    useRomXZ?: boolean;
  };
  /** V60 0xFEAA08: true when standing P (p1) was launched at dist > 1.50m (0x0C[R17] stepping punch!) */
  p1IsFar?: boolean;
  /** V60 0xFFB752..0xFFB75E (FD8D19 -> 0xE0000): active Bank 1 guard-deflect/parry clip ID (166..176, 188) */
  guardBlockClipId?: number;
  /** Remaining 60Hz frames of active guard-deflect/parry animation */
  guardBlockFrames?: number;
  /** Total 60Hz frames of active guard-deflect/parry animation */
  guardBlockTotal?: number;
  /** Ring-Out exit mode: grounded slip (B2#590/B1#72), supine overhang drop (B1#83/B1#73), or airborne fall */
  ringoutKind?: 'fwd' | 'back' | 'downFwd' | 'downBack' | 'air' | 'landStand';
  vx: number;
  vy: number;
  vz: number;
  y: number;
}

const _romSample = new Float32Array(VF1_MOTION_CHANNELS);

interface MotionRef {
  bank: 1 | 2;
  id: number;
}

export interface PairedThrowMeta {
  /** Native 30Hz total throw duration max(atk.frameCount, def.frameCount) */
  total30: number;
  /** Native 30Hz frame when victim slams onto the ring floor (or takes body-check impact per V60 0xFE/0xF4) */
  slam30: number;
  /** True when V60 impact uses strike hit SFX (0xF4 0x0F, e.g. Akira B2#244 鷂子穿林 @ f30=13) instead of mat slam (0xF4 0x05) */
  impactIsStrike?: boolean;
  /** True when V60 defender clip ends standing upright (b[9]=0x78, y=1.00m, e.g. Akira B2#244 鷂子穿林) instead of knockdown */
  defEndsStanding?: boolean;
  /** Optional native 30Hz frame for a follow-up strike inside the throw (e.g. Akira punch!) */
  extraHit30?: number;
  /** Optional ROM follow-up punch clip spliced cleanly after slam (Akira B2#572 + B2#503 downward ground punch!) */
  followUpClip?: {
    ref: MotionRef;
    start30: number;
    dur30: number;
    /** Added to the follow-up clip's native ROM (ch[0], ch[2]) so Akira steps/drops cleanly over the downed opponent */
    addOffsetXZ: [number, number];
  };
  /** Final attacker root (X, Z) in ROM throw coordinates */
  atkEnd: [number, number];
  /** Final defender root (X, Z) in ROM throw coordinates */
  defEnd: [number, number];
  /** Exact yaw offset (radians) added to throwYaw so B1#117 knockdown matches throwDef's final head direction! */
  defEndKdYawOffset: number;
  /** Exact yaw offset (radians) added to throwYaw so B1#27 getup matches throwAtk's final lying head direction when atkEndsGrounded! */
  atkEndKdYawOffset?: number;
  /** True for suplex/brainbuster throws where attacker ends lying on the mat */
  atkEndsGrounded: boolean;
  /** Optional 30Hz frame where attacker finishes their throw motion early while victim is still airborne (e.g. Kage Tenfoot Toss B2#78=45f vs B2#79=70f -> juggle follow-up!) */
  atkFree30?: number;
  /** Throw damage dealt across slam (and follow-up strike if present) */
  damage: number;
}

export interface CommandThrowPair {
  atk: MotionRef;
  def: MotionRef;
  meta: PairedThrowMeta;
}

export interface FighterV60MotionTable {
  idle: MotionRef;
  walkFwd: MotionRef;
  walkBack: MotionRef;
  p1: MotionRef;
  /** V60 0x0C[R17] far/mid-range (> 1.50m, #3FC00000) stepping punch that advances +0.40..0.60m! */
  p1Far: MotionRef;
  p2: MotionRef;
  p3: MotionRef;
  /** V60 0x1AC[R17] Special Punch & 連捶派生 chain (Akira →→+P+K -> P -> P -> K) */
  spP?: MotionRef;
  spPP?: MotionRef;
  spPPP?: MotionRef;
  spPPPK?: MotionRef;
  pk: MotionRef;
  k: MotionRef;
  fk: MotionRef;
  fp: MotionRef;
  ppk: MotionRef;
  cp: MotionRef;
  ck: MotionRef;
  bp: MotionRef;
  bk: MotionRef;
  /** Exact V60 ROM 0x174[R17] / 0x170[R17] While-Standing Rising Kick (Pai 腿登裏旋脚 B1#198 close / B2#581 far!) */
  wsK?: MotionRef;
  wsKFar?: MotionRef;
  /** Authentic 1993 VF1 ↘+P (Down-Forward + P: Akira 猛虎硬爬山, Lau 虎砲, Wolf/Jeffry Upper, etc.) */
  dfP: MotionRef;
  /** Authentic 1993 VF1 ↘+K (Down-Forward + K: Pai 旋裁腿, Lau 地掃腿, Kage 影すくい, Sarah ミラージュキック1段目, etc.) */
  dfK: MotionRef;
  /** Exact V60 ROM Sarah Cmd[37] (0xFE8F6A..0xFE8FBE, simultaneous ↘+K) Jackknife Kick (B2#625, v867)! */
  jackknife?: MotionRef;
  /** Exact V60 ROM Sarah Mirage Kick 2nd & 3rd hits (0x1A0[R17] B2#371 -> B2#392 -> B2#427)! */
  mirage2?: MotionRef;
  mirage3?: MotionRef;
  dashP: MotionRef;
  /** Authentic 1993 VF1 →→+K (Dash Kick: Akira 連環腿 B2#454, Wolf Dropkick, Pai 旋風脚, Kage 龍尾閃, etc.) */
  dashK: MotionRef;
  /** Authentic 1993 VF1 →→+K, K (Akira 連環腿2段目 B2#455) */
  dashKK?: MotionRef;
  sigPK: MotionRef;
  sigKG: MotionRef;
  /** Authentic 1993 VF1 ↓+K+G (e.g. Sarah Leg Slicer / Shin Slicer B2#272 Cmd[18], hitLevel=LOW) */
  lowKG?: MotionRef;
  /** Authentic VF1 ↖+K (Back-Up + K) Somersault Kick */
  somersault?: MotionRef;
  /** Exact V60 ROM Pai/Lau P-P-P-↖+K combo backflip kick (vid=66, B1#65)! */
  pppBackflip?: MotionRef;
  pppk: MotionRef;
  pppkLow?: MotionRef;
  ppbp?: MotionRef;
  ppbpK?: MotionRef;
  kk: MotionRef;
  throwAtk: MotionRef;
  /** Exact V60 paired victim thrown motion (u16@+13 in attacker's 0x11 move script!) */
  throwDef: MotionRef;
  throwMeta: PairedThrowMeta;
  /** V60 ROM 0x1b820 directional command throws (Giant Swing, Splash Mountain, Tenfoot Toss, etc.) */
  cmdThrows?: Partial<Record<'throwF' | 'throwB' | 'throwBF', CommandThrowPair>>;
  pounce: MotionRef;
  /** Authentic V60 Cmd[22] (0x12 0x48 flag) standing down attack (↓+P vs downed foe) */
  lowDown?: MotionRef;
  victoryA: MotionRef;
  victoryB: MotionRef;
}

/**
 * 100% ROM-VERIFIED NEC V60 Per-Fighter Motion & Command Table!
 * Extracted directly from:
 *  1) Base motion translation table (0x7000 + slot * 0x2ec, 187 entries/fighter)
 *  2) Character Special Move & Throw Command Table (0x1b820 -> 12 x 50 x 7-byte blocks!)
 *     - Throws come from each character's real throw command slots (Slot 39/46/16/8/40)
 *     - Down Attacks (Pounce) come from each character's k=130 entry!
 *     - Victory A/B come from each character's k=118 / k=119 entries!
 */
export const V60_FIGHTER_MOTIONS: Record<string, FighterV60MotionTable> = {
  // Slot 9 (Desc[11] @ 0x13f73, Cmd @ 0x1c7aa) — AKIRA YUKI (八極拳)
  // V60 Combo Script Chains: P(B2#166) -> P-P(B2#169) / P-K(B1#99)
  akira: {
    idle: { bank: 2, id: 138 },      // k=0   (33f) Akira Bajiquan stance
    walkFwd: { bank: 2, id: 546 },   // 268[R17] (14f, dZ=+0.550m true forward walk!)
    walkBack: { bank: 1, id: 32 },   // 124[R17] @0xFEB46A (16f, dZ=-0.238m true upright walk-back!)
    p1: { bank: 2, id: 166 },        // k=4   (12f) 冲拳 Akira Jab (P, close <=1.50m)
    p1Far: { bank: 2, id: 167 },     // 0x0C[R17] (16f, dZ=+0.56m) Akira Stepping Jab (P, >1.50m)!
    p2: { bank: 2, id: 169 },        // V60 chain (15f) 連拳 Double Punch (P, P)
    p3: { bank: 2, id: 168 },        // k=5   (16f) Akira Far Punch
    spP: { bank: 1, id: 131 },       // 0x1AC[R17] k=107 (16f) スペシャルパンチ Special Punch (→→+P+K)!
    spPP: { bank: 1, id: 59 },       // V60 chain 132->60 (15f) 連捶派生 P止め (→→+P+K, P)
    spPPP: { bank: 1, id: 60 },      // V60 chain 60->61 (16f) 連捶派生 PP止め (→→+P+K, P, P)
    spPPPK: { bank: 1, id: 101 },    // V60 chain 61->102 (33f) 連捶背旋腿 (→→+P+K, P, P, K)!
    pk: { bank: 1, id: 99 },         // V60 chain 132->100 / 408->100 (23f) 連捶派生 K止め
    k: { bank: 1, id: 1 },           // k=11  (25f) 昇腿 High Kick (Gキャンセル可!)
    fk: { bank: 1, id: 3 },          // 23C[R17] (25f) High Kick
    fp: { bank: 2, id: 206 },        // 234[R17] @0xFEA4A2 (20f, limb=3, dmg=20) 上歩頂肘 Elbow (→+P)!
    ppk: { bank: 1, id: 103 },       // V60 chain 60->104 (28f) 連捶派生 PK止め (→→+P+K, P, K)!
    cp: { bank: 1, id: 6 },          // k=26  (14f) 掃冲拳 Low Punch (↓+P)
    ck: { bank: 1, id: 7 },          // k=28  (25f) ローキック Low Kick (↓+K)
    bp: { bank: 2, id: 4 },          // Cmd[28] (30f, dmg=80) 鉄山靠 Body Check (←→→+P+K)!
    bk: { bank: 1, id: 5 },          // k=24  (25f) High Spin Kick
    dfP: { bank: 2, id: 1 },         // 0x160[R17] k=88 (21f, dmg=65) 猛虎硬爬山 Single Palm (↓長押し→+P)!
    dfK: { bank: 1, id: 86 },        // 0x178[R17] k=94 (28f, dmg=24) 側腿 Side Kick (↘+K)!
    dashP: { bank: 1, id: 240 },     // Cmd[9]  (18f, dmg=40) 裡門頂肘 Dashing Elbow (→→+P)!
    dashK: { bank: 2, id: 454 },     // Cmd[31] (43f, dmg=30) 連環腿 Single Jumping Kick (→→+K)!
    dashKK: { bank: 2, id: 455 },    // V60 chain 696->697 (37f, dmg=30) 連環腿 Double Jumping Kick (→→+K, K)!
    sigPK: { bank: 1, id: 131 },     // 0x1AC[R17] (16f) スペシャルパンチ Special Punch (→→+P+K)
    sigKG: { bank: 2, id: 37 },      // Cmd[6]  (35f, dmg=30) 独歩頂膝 Knee (→→+K+G→G離し, 投げ間合い限定)!
    pppk: { bank: 1, id: 101 },      // V60 chain 61->102 (33f) 連捶背旋腿
    kk: { bank: 1, id: 3 },          // k=109   (25f) Kick
    throwAtk: { bank: 2, id: 572 },  // Cmd[34] (32f, dmg=50, cond[2]=opponent guarding!) 引っ掛け Trip (←+P ガード中)!
    throwDef: { bank: 2, id: 573 },  // Paired victim motion (V60 u16@13 = vid 815)
    throwMeta: {
      total30: 32,
      slam30: 19, // V60 B2#573 (vid=815): 13 f4 05 / 13 f4 0b (f30=19)
      atkEnd: [0.21, -0.02],
      defEnd: [-0.25, 0.85],
      defEndKdYawOffset: -1.222,
      atkEndsGrounded: false,
      damage: 50,
    },
    cmdThrows: {
      throwB: {
        atk: { bank: 2, id: 243 }, // Cmd[46] (42f, dmg=30, cond[2]=guarding!) 鷂子穿林 Reverse Body Check (←↘+P+K)!
        def: { bank: 2, id: 244 }, // Paired victim (47f, V60 vid=486: 0d fe 1f | 0d f4 0f @ f30=13, b[9]=0x78 ends standing!)
        meta: {
          total30: 47,
          slam30: 13,
          impactIsStrike: true,
          defEndsStanding: true,
          atkEnd: [0.10, 0.33],
          defEnd: [-1.48, 1.62],
          defEndKdYawOffset: -2.279,
          atkEndsGrounded: false,
          damage: 30,
        },
      },
      throwBF: {
        atk: { bank: 2, id: 178 }, // Cmd[47] (55f, dmg=50, cond[2]=guarding!) 心意把 Push-Out (↙→+P)!
        def: { bank: 2, id: 179 }, // Paired victim (44f, V60 vid=421: 26 f4 05 @ f30=38, launched -2.54m back!)
        meta: { total30: 55, slam30: 38, atkEnd: [0.00, 0.21], defEnd: [0.00, -2.54], defEndKdYawOffset: 0.0, atkEndsGrounded: false, damage: 50 },
      },
    },
    pounce: { bank: 2, id: 196 },    // k=130   (36f) 撃崩捶 Jumping Punch (↑+P 相手ダウン中)!
    lowDown: { bank: 2, id: 503 },   // Cmd[22] (25f) 槍下炮 Ground Punch (↘+P 相手ダウン中)!
    victoryA: { bank: 1, id: 90 },   // k=118   (89f) Akira Victory A ("十年早いんだよ！")
    victoryB: { bank: 2, id: 56 },   // k=119   (97f) Akira Victory B
  },
  // Slot 7 (Desc[7] @ 0x1398b, Cmd @ 0x1c232) — PAI CHAN (燕青拳)
  // V60 Combo Script Chains: P(B2#329)->PP(B2#332)->PPP(B2#336)->PPPK(B2#525)/PPP↓K(B2#131), PPK(B2#132), PK(B2#64)
  pai: {
    idle: { bank: 2, id: 128 },      // k=0   (34f) Pai Ensei-ken stance
    walkFwd: { bank: 2, id: 473 },   // 268[R17] (12f, dZ=+0.547m true forward walk!)
    walkBack: { bank: 1, id: 32 },   // 124[R17] @0xFEB46A (16f, dZ=-0.238m true upright walk-back!)
    p1: { bank: 2, id: 329 },        // k=4   (15f) Pai Jab (P, close <=1.50m)
    p1Far: { bank: 2, id: 330 },     // 0x0C[R17] (15f, dZ=+0.55m) Pai Stepping Jab (P, >1.50m)!
    p2: { bank: 2, id: 332 },        // V60 chain (18f) Pai P-P
    p3: { bank: 2, id: 336 },        // V60 chain (15f) Pai P-P-P
    pk: { bank: 2, id: 64 },         // V60 chain (30f) Pai P-K!
    k: { bank: 2, id: 375 },         // k=11  (24f) Pai High Kick
    fk: { bank: 2, id: 378 },        // 23C[R17] (24f) Pai Mid Kick
    fp: { bank: 2, id: 331 },        // 234[R17] @0xFEA4A2 (15f) True Pai Forward Palm Strike!
    ppk: { bank: 2, id: 132 },       // V60 chain (28f) Pai P-P-K!
    cp: { bank: 2, id: 355 },        // k=26  (13f) Pai Low Punch
    ck: { bank: 2, id: 374 },        // k=28  (24f) Pai Low Sweep
    bp: { bank: 2, id: 331 },        // k=5     (15f) 燕青裏掌 Ensei Back Palm (replaces turn-around k=23 B1#4)!
    bk: { bank: 1, id: 198 },        // k=97    (30f) 高蹴腿 High Crescent Kick (footY=1.45m)!
    wsK: { bank: 1, id: 198 },       // 0x174[R17] (30f, vid=199) 腿登裏旋脚 While-Standing Rising Spin Kick (close <=1.50m)!
    wsKFar: { bank: 2, id: 581 },    // 0x170[R17] (30f, vid=823) 腿登裏旋脚 While-Standing Rising Spin Kick (far >1.50m)!
    dfP: { bank: 2, id: 317 },       // Cmd[0]  (24f) 燕青崩拳 Ensei Upper Palm (↘+P)!
    dfK: { bank: 2, id: 524 },       // Cmd[4]  (34f) 旋裁腿 Deep Crouching 410° Low Spin Sweep (↘+K)!
    lowKG: { bank: 2, id: 524 },     // Cmd[18] (34f) 旋裁腿 Low Spin Sweep (↓+K+G, LOW, dmg=30)!
    dashP: { bank: 2, id: 601 },     // (24f)   翻身掌 Hanshinsho Palm Strike (→→+P, replaces air-landing k=44 B2#449)!
    dashK: { bank: 2, id: 523 },     // Cmd[2]  (35f) 旋風脚 Senpukyaku High Spin Kick (→→+K)!
    sigPK: { bank: 1, id: 8 },       // k=134   (33f) 燕青連脚 Ensei Spin Kick (P+K)!
    sigKG: { bank: 1, id: 193 },     // k=94    (30f) 燕青脚 Ensei Rising Kick (K+G)!
    somersault: { bank: 2, id: 528 }, // Exact V60 0x250[R17] k=148 v770 (30f, Y=0.79..1.16, Z=-0.75..0, hit=10..11, dmg=40) Pai unique Backflip Kick!
    pppBackflip: { bank: 1, id: 65 }, // Exact V60 Pai P3 0xFC5428 chain v66 (22f, hit=2..4, dmg=40) P-P-P-↖+K Combo Backflip Kick!
    pppk: { bank: 2, id: 525 },      // V60 chain @0xFC5428 slot[0xB] (37f) Pai P-P-P-K High 360° Spin Kick Finisher!
    pppkLow: { bank: 2, id: 131 },   // V60 chain @0xFC5428 slot[0xE] (38f, v373) Exact ROM Pai P-P-P-↓+K Low Sweep Finisher!
    kk: { bank: 2, id: 376 },        // k=104   (27f) Pai Mid Kick (replaces air-landing k=44 B2#449)!
    throwAtk: { bank: 2, id: 6 },    // Cmd[39] (60f) 背負い投げ Pai Standing Throw!
    throwDef: { bank: 2, id: 7 },    // Paired victim motion (V60 u16@13 = vid 249)
    throwMeta: { total30: 60, slam30: 37, atkEnd: [0.10, 0.00], defEnd: [-1.00, 0.20], defEndKdYawOffset: -0.782, atkEndsGrounded: false, damage: 50 },
    cmdThrows: {
      throwF: {
        atk: { bank: 2, id: 42 },  // Cmd[42] (47f) 旋風投げ
        def: { bank: 2, id: 43 },  // Paired victim (47f)
        meta: { total30: 47, slam30: 34, atkEnd: [-0.34, 0.07], defEnd: [0.00, 1.50], defEndKdYawOffset: -0.007, atkEndKdYawOffset: -3.132, atkEndsGrounded: true, damage: 60 },
      },
      throwB: {
        atk: { bank: 2, id: 570 }, // Cmd[48] (30f) 燕青返し
        def: { bank: 2, id: 571 }, // Paired victim (39f)
        meta: { total30: 39, slam30: 20, atkEnd: [-0.45, 1.21], defEnd: [-0.75, 1.74], defEndKdYawOffset: -1.939, atkEndsGrounded: false, damage: 50 },
      },
      throwBF: {
        atk: { bank: 2, id: 496 }, // Cmd[10] (60f) 燕青大車輪
        def: { bank: 2, id: 497 }, // Paired victim (60f)
        meta: { total30: 60, slam30: 21, atkEnd: [-0.38, 4.45], defEnd: [-0.38, 2.53], defEndKdYawOffset: 3.140, atkEndsGrounded: false, damage: 60 },
      },
    },
    pounce: { bank: 2, id: 246 },    // k=130   (41f) 燕青追い討ち Down Attack!
    lowDown: { bank: 2, id: 595 },   // Cmd[22] (25f, 0x12 0x48 flag) 燕青下段追い討ち!
    victoryA: { bank: 2, id: 60 },   // k=118   (73f) Pai Victory A ("キャハハハ！")
    victoryB: { bank: 2, id: 109 },  // k=119   (65f) Pai Victory B
  },
  // Slot 1 (Desc[0] @ 0x12f49, Cmd @ 0x1b8a0) — LAU CHAN (虎燕拳)
  // V60 Combo Script Chains: P(B2#61)->PP(B2#80)->PPP(B2#81)->PPPK(B2#98)/PPP↓K(B2#131), PPK(B2#391), PK(B2#64)
  lau: {
    idle: { bank: 1, id: 217 },      // k=0   (38f) Lau Koen-ken stance
    walkFwd: { bank: 2, id: 471 },   // 268[R17] (14f, dZ=+0.550m true forward walk!)
    walkBack: { bank: 1, id: 32 },   // 124[R17] @0xFEB46A (16f, dZ=-0.238m true upright walk-back!)
    p1: { bank: 2, id: 61 },         // k=4   (16f) Lau Jab (P, close <=1.50m)
    p1Far: { bank: 2, id: 62 },      // 0x0C[R17] (16f) Lau Stepping Jab (P, >1.50m)!
    p2: { bank: 2, id: 80 },         // V60 chain (19f) Lau P-P
    p3: { bank: 2, id: 81 },         // V60 chain (20f) Lau Shajousho P-P-P!
    pk: { bank: 2, id: 64 },         // V60 chain (30f) Lau P-K!
    k: { bank: 1, id: 1 },           // k=11  (25f) Lau High Kick
    fk: { bank: 1, id: 3 },          // 23C[R17] (25f) Lau Mid Kick
    fp: { bank: 2, id: 205 },        // 234[R17] @0xFEA4A2 (20f, limb=3, dmg=20) True Lau Forward Elbow!
    ppk: { bank: 2, id: 391 },       // V60 chain (30f) Lau P-P-K!
    cp: { bank: 1, id: 6 },          // k=26  (14f) Lau Low Punch
    ck: { bank: 1, id: 7 },          // k=28  (25f) Lau Low Sweep
    bp: { bank: 2, id: 229 },        // k=100   (25f) 斜上掌 Shajousho!
    bk: { bank: 2, id: 582 },        // Cmd[2]  (36f) 虎燕旋風脚 High Spin Kick!
    wsK: { bank: 1, id: 198 },       // 0x174[R17] (30f, vid=199) 虎燕立ち上がり蹴り (close <=1.50m)!
    wsKFar: { bank: 1, id: 193 },    // 0x170[R17] (30f, vid=194) 虎燕立ち上がり蹴り (far >1.50m)!
    dfP: { bank: 2, id: 230 },       // k=101   (25f) 虎砲 Kohou Upper Palm (↘+P)!
    dfK: { bank: 2, id: 180 },       // Cmd[4]  (36f) 地掃腿 Deep Crouching 410° Low Spin Sweep (↘+K)!
    lowKG: { bank: 2, id: 180 },     // Cmd[18] (36f) 地掃腿 Low Spin Sweep (↓+K+G, LOW, dmg=35)!
    dashP: { bank: 2, id: 601 },     // k=136   (24f) 虎燕突き Koen Thrust Palm (→→+P, true strike)!
    dashK: { bank: 2, id: 587 },     // k=48    (25f) 虎燕飛び蹴り Koen Jumping Kick (→→+K)!
    sigPK: { bank: 1, id: 8 },       // k=134   (33f) 虎燕連脚 Koen Spin Kick (P+K, replaces air-landing k=44 B2#449)!
    sigKG: { bank: 1, id: 193 },     // k=94    (30f) 虎燕脚 Koen Crescent Kick (K+G)!
    somersault: { bank: 2, id: 528 }, // Exact V60 0x250[R17] v770 (30f, hit=10..11, dmg=40) Lau Backflip Kick!
    pppBackflip: { bank: 1, id: 65 }, // Exact V60 Lau P3 0xFC13C4 chain v66 (22f, hit=2..4, dmg=40) P-P-P-↖+K Combo Backflip Kick!
    pppk: { bank: 2, id: 98 },       // V60 chain slot[0xB] (38f) Lau P-P-P-K Finisher!
    pppkLow: { bank: 2, id: 131 },   // V60 chain slot[0xE] (38f, v373) Exact ROM Lau P-P-P-↓+K Low Sweep Finisher!
    kk: { bank: 1, id: 86 },         // k=104   (28f) Lau Mid Kick (replaces air-landing k=44 B2#449)!
    throwAtk: { bank: 2, id: 247 },  // Cmd[39] (58f) 虎燕投げ Lau Standing Throw!
    throwDef: { bank: 2, id: 248 },  // Paired victim motion (V60 u16@13 = vid 490)
    throwMeta: { total30: 64, slam30: 45, atkEnd: [-0.08, 0.86], defEnd: [-0.16, -0.41], defEndKdYawOffset: 2.586, atkEndsGrounded: false, damage: 40 },
    cmdThrows: {
      throwB: {
        atk: { bank: 2, id: 94 },  // Cmd[34] (50f) 虎燕巴投げ
        def: { bank: 2, id: 95 },  // Paired victim (50f)
        meta: { total30: 50, slam30: 37, atkEnd: [0.00, 0.46], defEnd: [0.00, -1.16], defEndKdYawOffset: -3.140, atkEndKdYawOffset: -0.002, atkEndsGrounded: true, damage: 60 },
      },
      throwBF: {
        atk: { bank: 2, id: 19 },  // Cmd[10] (83f) 虎燕大車輪
        def: { bank: 2, id: 20 },  // Paired victim (82f, yMax=2.1m!)
        meta: { total30: 83, slam30: 50, atkEnd: [1.20, 0.70], defEnd: [0.00, 0.10], defEndKdYawOffset: 2.606, atkEndsGrounded: false, damage: 80 },
      },
    },
    pounce: { bank: 2, id: 139 },    // k=130   (33f) 虎燕追い討ち Down Attack!
    victoryA: { bank: 2, id: 59 },   // k=118   (81f) Lau Victory A
    victoryB: { bank: 2, id: 58 },   // k=119   (89f) Lau Victory B
  },
  // Slot 4 (Desc[4] @ 0x13529, Cmd @ 0x1be18) — WOLF HAWKFIELD (プロレス)
  // V60 Combo Script Chains: P(B2#340)->PP(B2#343)->PPP(B2#164 Heavy Finisher!), PK(B1#99)
  wolf: {
    idle: { bank: 1, id: 211 },      // k=0   (22f) Wolf Pro-Wrestling stance
    walkFwd: { bank: 2, id: 469 },   // 268[R17] (16f, dZ=+0.454m true forward walk!)
    walkBack: { bank: 1, id: 32 },   // 124[R17] @0xFEB46A (16f, dZ=-0.238m true upright walk-back!)
    p1: { bank: 2, id: 340 },        // k=4   (13f) Wolf Punch (P, close <=1.50m)
    p1Far: { bank: 2, id: 341 },     // 0x0C[R17] (16f) Wolf Stepping Punch (P, >1.50m)!
    p2: { bank: 2, id: 343 },        // V60 chain (16f) Wolf P-P
    p3: { bank: 2, id: 164 },        // V60 chain (25f) Wolf P-P-P Heavy Finisher!
    pk: { bank: 1, id: 99 },         // V60 chain (23f) Wolf P-K!
    k: { bank: 2, id: 385 },         // k=11  (26f) Wolf Boot Kick
    fk: { bank: 1, id: 57 },         // 23C[R17] @0xFEA5AA (35f, limb=8, dmg=30, kbIdx=1) True Wolf Launching Knee!
    fp: { bank: 2, id: 341 },        // 234[R17] @0xFEA4A2 (17f) True Wolf Forward Stepping Punch!
    ppk: { bank: 1, id: 103 },       // fallback (Wolf has no P-P-K in VF1 ROM)
    cp: { bank: 2, id: 357 },        // k=26  (15f) Wolf Low Punch
    ck: { bank: 2, id: 384 },        // k=28  (26f) Wolf Low Kick
    bp: { bank: 2, id: 446 },        // Cmd[10] (35f, limb=1 shldrR, dmg=70) ショルダータックル Shoulder Tackle (←→+P / ←+P)!
    bk: { bank: 2, id: 385 },        // 1993 VF1 ROM: Wolf has NO ←+K Rolling Sobat (VF2 move); ←+K dispatches standing High Boot K (B2#385)!
    dfP: { bank: 2, id: 164 },       // k=100   (25f) ボディブロー / アッパー (↘+P)!
    dfK: { bank: 2, id: 386 },       // 0x1A0[R17] v628 (29f, dZ=+0.87m, dmg=28, legR) サイドキック Side Kick (↘+K)!
    dashP: { bank: 2, id: 31 },      // Cmd[9]  (44f, limb=23 armL, dmg=40) ショートラリアット Short Lariat (→→+P)!
    dashK: { bank: 2, id: 144 },     // k=41    (30f) ドロップキック True Flying Dropkick (→→+K, pelY=1.85m)!
    sigPK: { bank: 2, id: 162 },     // 0x224[R17] k=137 (24f, limb=4 elbL, dmg=20) エルボーバット Elbow Butt (↓長押し→+P / P+K)!
    sigKG: { bank: 2, id: 386 },     // 1993 VF1 ROM: Wolf has NO K+G Flying Heel Kick (VF2 move; B2#521 is High-Jump ←+K only!)
    pppk: { bank: 1, id: 57 },       // k=110   (35f) Wolf Power Combo
    kk: { bank: 2, id: 388 },        // k=109   (26f) Wolf Boot
    throwAtk: { bank: 2, id: 207 },  // Cmd[39] (70f) フロントスープレックス / ボディスラム Wolf Normal P+G Throw!
    throwDef: { bank: 2, id: 208 },  // Paired victim motion (V60 u16@13 = vid 450)
    throwMeta: { total30: 70, slam30: 57, atkEnd: [0.25, 1.00], defEnd: [0.00, -0.20], defEndKdYawOffset: -3.142, atkEndKdYawOffset: 0.002, atkEndsGrounded: true, damage: 70 },
    cmdThrows: {
      throwF: {
        atk: { bank: 2, id: 145 }, // Cmd[5]  (90f) パワーボム Powerbomb!
        def: { bank: 2, id: 146 }, // Paired victim (90f)
        meta: { total30: 90, slam30: 57, atkEnd: [0.00, 0.26], defEnd: [-0.11, 1.60], defEndKdYawOffset: 0.0, atkEndsGrounded: false, damage: 50 },
      },
      throwB: {
        atk: { bank: 2, id: 50 },  // Cmd[27] (92f) ダブルアームスープレックス!
        def: { bank: 2, id: 51 },  // Paired victim (91f)
        meta: { total30: 92, slam30: 58, atkEnd: [0.00, 1.35], defEnd: [0.00, -0.08], defEndKdYawOffset: -3.129, atkEndsGrounded: false, damage: 60 },
      },
      throwBF: {
        atk: { bank: 2, id: 237 }, // Cmd[16] (114f, 1000° spin!) ジャイアントスイング GIANT SWING!
        def: { bank: 2, id: 238 }, // Paired victim (130f, 1593° spin, flung -3.77m across the ring!)
        meta: { total30: 130, slam30: 104, atkEnd: [0.00, 1.88], defEnd: [0.00, -3.77], defEndKdYawOffset: 0.011, atkEndsGrounded: false, damage: 100 },
      },
    },
    pounce: { bank: 2, id: 227 },    // k=130   (37f) エルボードロップ追い討ち Down Attack!
    victoryA: { bank: 2, id: 54 },   // k=118   (105f) Wolf Victory A ("AWOOOO!")
    victoryB: { bank: 2, id: 53 },   // k=119   (65f)  Wolf Victory B
  },
  // Slot 8 (Desc[8] @ 0x13b09, Cmd @ 0x1c390) — JEFFRY McWILD (パンクラチオン)
  // V60 Combo Script Chains: P(B2#347)->PP(B2#350)->PPP(B2#418 Heavy Hammer!), PK(B1#99)
  jeffry: {
    idle: { bank: 1, id: 227 },      // k=0   (21f) Jeffry Pankration stance
    walkFwd: { bank: 2, id: 489 },   // 268[R17] (16f, dZ=+0.473m true forward walk!)
    walkBack: { bank: 1, id: 229 },  // 124[R17] (16f, dZ=-0.238m true backward walk!)
    p1: { bank: 2, id: 347 },        // k=4   (13f) Jeffry Heavy Jab (P, close <=1.50m)
    p1Far: { bank: 2, id: 348 },     // 0x0C[R17] (16f) Jeffry Stepping Punch (P, >1.50m)!
    p2: { bank: 2, id: 350 },        // V60 chain (16f) Jeffry P-P
    p3: { bank: 2, id: 418 },        // V60 chain (25f) Jeffry P-P-P Heavy Upper/Hammer!
    pk: { bank: 1, id: 99 },         // V60 chain (23f) Jeffry P-K!
    k: { bank: 2, id: 380 },         // k=11  (26f) Jeffry Kenka Kick
    fk: { bank: 1, id: 57 },         // 23C[R17] @0xFEA5AA (35f, limb=8, dmg=30, kbIdx=1) True Jeffry Heavy Knee!
    fp: { bank: 2, id: 348 },        // 234[R17] @0xFEA4A2 (17f) True Jeffry Forward Punch!
    ppk: { bank: 1, id: 103 },       // fallback (Jeffry has no P-P-K in VF1 ROM)
    cp: { bank: 2, id: 358 },        // k=26  (15f) Jeffry Low Punch
    ck: { bank: 2, id: 379 },        // k=28  (26f) Jeffry Low Kick
    bp: { bank: 2, id: 161 },        // k=101   (25f) ハンマーパンチ Hammer!
    bk: { bank: 2, id: 380 },        // 1993 VF1 ROM: Jeffry has NO ←+K special; ←+K dispatches standing High Kick (B2#380)!
    dfP: { bank: 2, id: 160 },       // k=100   (25f) アッパーカット Uppercut (↘+P)!
    dfK: { bank: 2, id: 381 },       // 0x1A0[R17] v623 (29f, dmg=28, legR) サイドキック Side Kick (↘+K)!
    dashP: { bank: 2, id: 433 },     // Cmd[9]  (23f, limb=3 elbR, dmg=20) ダッシュエルボー Dash Elbow (→→+P)!
    dashK: { bank: 2, id: 144 },     // k=41    (30f, limb=9 legR, dmg=50) ドロップキック Dropkick (→→+K)!
    sigPK: { bank: 2, id: 441 },     // Cmd[38] -> v683 (37f, limb=13 bothHands, dmg=30) ダブルハンマー Double Hammer (←→+P / P+K)!
    sigKG: { bank: 2, id: 541 },     // Cmd[36] (27f) ケンカキック Power Spin Kick (K+G)!
    pppk: { bank: 1, id: 57 },       // k=110   (35f) Jeffry Finisher
    kk: { bank: 2, id: 383 },        // k=109   (26f) Jeffry Kick
    throwAtk: { bank: 2, id: 48 },   // Cmd[39] (89f) バックドロップ / スープレックス Jeffry Normal P+G Throw!
    throwDef: { bank: 2, id: 49 },   // Paired victim motion (V60 u16@13 = vid 291)
    throwMeta: { total30: 89, slam30: 58, atkEnd: [0.00, 1.19], defEnd: [0.00, 0.00], defEndKdYawOffset: 1.585, atkEndKdYawOffset: 0.016, atkEndsGrounded: true, damage: 60 },
    cmdThrows: {
      throwF: {
        atk: { bank: 2, id: 526 }, // Cmd[20] (127f) パワーボム Powerbomb!
        def: { bank: 2, id: 527 }, // Paired victim (127f, yMax=2.14m!)
        meta: { total30: 127, slam30: 114, atkEnd: [0.00, 0.71], defEnd: [2.96, 0.87], defEndKdYawOffset: -1.562, atkEndsGrounded: false, damage: 50 },
      },
      throwB: {
        atk: { bank: 2, id: 46 },  // Cmd[5]  (80f) バックブリーカー Backbreaker!
        def: { bank: 2, id: 47 },  // Paired victim (73f)
        meta: { total30: 80, slam30: 36, atkEnd: [-0.72, 1.29], defEnd: [0.11, 0.11], defEndKdYawOffset: 2.639, atkEndsGrounded: false, damage: 50 },
      },
      throwBF: {
        atk: { bank: 2, id: 25 },  // Cmd[15] (125f) スプラッシュマウンテン SPLASH MOUNTAIN!
        def: { bank: 2, id: 26 },  // Paired victim (125f, pitch=500° high lift slam!)
        meta: { total30: 125, slam30: 78, atkEnd: [0.06, -0.04], defEnd: [-0.25, 0.98], defEndKdYawOffset: 2.513, atkEndsGrounded: false, damage: 100 },
      },
    },
    pounce: { bank: 2, id: 504 },    // k=130   (53f) ボディスタンプ追い討ち Down Attack!
    victoryA: { bank: 2, id: 105 },  // k=118   (73f) Jeffry Victory A ("I WIN!!")
    victoryB: { bank: 2, id: 55 },   // k=119   (81f) Jeffry Victory B
  },
  // Slot 2 (Desc[2] @ 0x13235, Cmd @ 0x1bb5c) — KAGE-MARU (葉隠流柔術)
  // V60 Combo Script Chains: P(B2#318)->PP(B2#321)->PPP(B2#325)->PPPK(B1#101), PPK(B1#103), PK(B1#99)
  kage: {
    idle: { bank: 1, id: 232 },      // k=0   (32f) Kage Hagakure Ninja stance
    walkFwd: { bank: 2, id: 491 },   // 268[R17] (true continuous forward walk loop!)
    walkBack: { bank: 1, id: 32 },   // 124[R17] @0xFEB46A (16f, dZ=-0.238m true upright walk-back!)
    p1: { bank: 2, id: 318 },        // k=4   (11f) Kage Jab (P, close <=1.50m)
    p1Far: { bank: 2, id: 319 },     // 0x0C[R17] (15f) Kage Stepping Jab (P, >1.50m)!
    p2: { bank: 2, id: 321 },        // V60 chain (14f) Kage P-P
    p3: { bank: 2, id: 325 },        // V60 chain (15f) Kage P-P-P
    pk: { bank: 1, id: 99 },         // V60 chain (23f) Kage P-K!
    k: { bank: 2, id: 365 },         // k=11  (24f) Kage High Kick
    fk: { bank: 2, id: 368 },        // 23C[R17] (24f) Kage Mid Kick
    fp: { bank: 2, id: 203 },        // 234[R17] @0xFEA4A2 (20f, limb=3, dmg=20) True Kage Ninja Elbow!
    ppk: { bank: 1, id: 103 },       // V60 chain (28f) Kage P-P-K!
    cp: { bank: 2, id: 356 },        // k=26  (13f) Kage Low Punch
    ck: { bank: 2, id: 364 },        // k=28  (24f) Kage Low Sweep
    bp: { bank: 2, id: 320 },        // k=5     (15f) 裏拳 / 強手刀 (replaces air-landing k=44 B2#268)!
    bk: { bank: 2, id: 580 },        // Cmd[18] (30f) 弧月蹴り Kogetsu High Kick!
    dfP: { bank: 2, id: 317 },       // Cmd[0]  (24f) 水月掌 Suigetsu Palm (↘+P)!
    dfK: { bank: 2, id: 276 },       // Cmd[31] (39f) 影すくい Deep Crouching 361° Low Sweep (↘+K, pelY=0.48m, footY=0.32m)!
    lowKG: { bank: 2, id: 580 },     // Cmd[18] (30f) 弧月蹴り Kogetsu High Kick (↓+K+G, MID, dmg=35)!
    dashP: { bank: 2, id: 393 },     // Cmd[23] (23f) 影滑り・前転突進 Forward Ninja Roll (→→+P)!
    dashK: { bank: 2, id: 270 },     // Cmd[14] (60f) 龍尾閃 720° Flying Dragon Roll Kick (→→+K)!
    sigPK: { bank: 2, id: 506 },     // Cmd[32] (58f) 葉隠疾風連撃 Shippu Multi-Spin (P+K)!
    sigKG: { bank: 2, id: 258 },     // k=94    (40f) 踵落とし Heel Drop (K+G)!
    somersault: { bank: 2, id: 528 }, // Cmd[35] (30f) バック宙蹴り True Kage Backflip Somersault (footY=1.97m, spin=360°)!
    pppk: { bank: 1, id: 101 },      // V60 chain (33f) Kage P-P-P-K Finisher!
    kk: { bank: 2, id: 276 },        // Cmd[31] (39f) Kage Double Kick
    throwAtk: { bank: 1, id: 36 },   // Cmd[39] (40f) 葉隠投げ / 肩車 Kage Standing Throw!
    throwDef: { bank: 1, id: 37 },   // Paired victim motion (V60 u16@13 = vid 38)
    throwMeta: { total30: 40, slam30: 29, atkEnd: [-0.11, 0.96], defEnd: [0.55, 0.49], defEndKdYawOffset: -2.354, atkEndsGrounded: false, damage: 60 },
    cmdThrows: {
      throwF: {
        atk: { bank: 2, id: 186 }, // Cmd[10] (50f) 巴投げ Tomoe Throw!
        def: { bank: 2, id: 187 }, // Paired victim (49f)
        meta: { total30: 50, slam30: 28, atkEnd: [0.01, 1.23], defEnd: [-0.12, 2.42], defEndKdYawOffset: -1.016, atkEndsGrounded: false, damage: 50 },
      },
      throwB: {
        atk: { bank: 2, id: 78 },  // Cmd[34] (45f) 十尺投げ TENFOOT TOSS!
        def: { bank: 2, id: 79 },  // Paired victim (70f, launched 3.51m high -> Kage recovers at f45 to juggle!)
        meta: { total30: 70, slam30: 59, atkFree30: 45, atkEnd: [0.00, 1.51], defEnd: [0.00, -0.58], defEndKdYawOffset: 3.140, atkEndsGrounded: false, damage: 40 },
      },
      throwBF: {
        atk: { bank: 2, id: 92 },  // Cmd[19] (46f) 葉隠返し Hagakure Throw!
        def: { bank: 2, id: 93 },  // Paired victim (46f)
        meta: { total30: 46, slam30: 29, atkEnd: [0.00, 0.76], defEnd: [0.20, 1.83], defEndKdYawOffset: -0.776, atkEndsGrounded: false, damage: 50 },
      },
    },
    pounce: { bank: 2, id: 508 },    // k=130   (43f) 忍法追い討ち Down Attack!
    victoryA: { bank: 2, id: 112 },  // k=118   (65f) Kage Victory A ("南無ーー！")
    victoryB: { bank: 2, id: 110 },  // k=119   (97f) Kage Victory B
  },
  // Slot 6 (Desc[6] @ 0x13815, Cmd @ 0x1c0d4) — SARAH BRYANT (マーシャルアーツ)
  // V60 Combo Script Chains: P(B2#307)->PP(B2#261)->PPP(B2#262)->PPPK(B2#266)/PPP↓K(B2#538), PPK(B1#103), PK(B1#95), K-K & →K-K(B2#632)
  sarah: {
    idle: { bank: 1, id: 212 },      // k=0   (40f) Sarah Martial Arts stance
    walkFwd: { bank: 2, id: 485 },   // 268[R17] (12f, dZ=+0.547m true forward walk!)
    walkBack: { bank: 1, id: 214 },  // 124[R17] (14f, dZ=-0.391m true backward walk!)
    p1: { bank: 2, id: 307 },        // k=4   (11f) Sarah Jab (P, close <=1.50m)
    p1Far: { bank: 2, id: 308 },     // 0x0C[R17] (15f, dZ=+0.54m) Sarah Stepping Jab (P, >1.50m)!
    p2: { bank: 2, id: 261 },        // V60 chain (15f) Sarah P-P
    p3: { bank: 2, id: 262 },        // V60 chain (16f) Sarah P-P-P
    pk: { bank: 1, id: 95 },         // V60 chain (23f) Sarah P-K!
    k: { bank: 2, id: 370 },         // k=11  (24f) Sarah High Kick (AL y=1.42m, HIGH, dmg=30)
    fk: { bank: 2, id: 215 },        // 23C[R17] @0xFEA5AA (35f, limb=8, dmg=30, kbIdx=1) True Sarah Rising Knee!
    fp: { bank: 1, id: 56 },         // 234[R17] @0xFEA4A2 (20f, limb=3, dmg=12) True Sarah Forward Elbow!
    ppk: { bank: 1, id: 103 },       // V60 chain (28f) Sarah P-P-K!
    cp: { bank: 2, id: 354 },        // k=26  (13f) Sarah Low Punch
    ck: { bank: 2, id: 369 },        // k=28  (24f) Sarah Low Sweep (AL y=0.61m, LOW, dmg=8)
    bp: { bank: 2, id: 226 },        // (24f)   スピンバックナックル Spin Backfist (yaw=0->-133->0°)!
    bk: { bank: 2, id: 39 },         // k=24    (28f) スピンハイキック Spin High Kick (yaw=172->0°, AR y=1.28m, HIGH, dmg=36)!
    dfP: { bank: 2, id: 317 },       // Cmd[0]  (24f) アッパーカット Uppercut (↘+P, MID, dmg=20)!
    dfK: { bank: 2, id: 371 },       // 0x1A0[R17] v613 (27f, dZ=+0.85m, MID, dmg=10) サイドキック / ミラージュキック1段目 (↘長押し+K)!
    jackknife: { bank: 2, id: 625 }, // Cmd[37] @0xFE8FB7 v867 (25f, hit=6..8, MID, dmg=30, yaw=-76..0°) ジャックナイフキック Jackknife Kick (↘+K同時押し)!
    mirage2: { bank: 2, id: 392 },   // V60 chain v613->v634 (25f, HIGH, dmg=20) ミラージュキック2段目 (↘長押し+K, K)!
    mirage3: { bank: 2, id: 427 },   // V60 chain v634->v669 (29f, HIGH, dmg=30) ミラージュキック3段目 (↘長押し+K, K, K)!
    lowKG: { bank: 2, id: 272 },     // Cmd[18] (30f) レッグスライサー Leg Slicer (↓+K+G, pelY=0.73..0.77, AR y=0.79m, LOW, dmg=26)!
    dashP: { bank: 1, id: 56 },      // 234[R17] vid=57 (20f, limb=3, MID, dmg=12) ライジングエルボー Rising Elbow (was mistakenly B2#309 straight punch!)
    dashK: { bank: 2, id: 463 },     // Cmd[31] (34f) ダッシュニー / フライングキック Flying Kick (→→+K, dZ:+1.96m, MID, dmg=30)!
    sigPK: { bank: 2, id: 254 },     // 0x0A4[R17] k=41/147 (30f, limb=9 legR, MID, dmg=40, y=0.23..1.99m) ステップジャンプキック Step Jump Kick (P+K, replaces duplicate plain K B2#373)!
    sigKG: { bank: 2, id: 529 },     // Cmd[36] (27f) スピンサイドキック Spin Side Kick (K+G, yaw=-77°, AL y=1.13m, MID, dmg=24)!
    somersault: { bank: 2, id: 538 }, // V60 chain @0x2639 (30f) サマーソルトキック True Backflip Somersault (footY=2.44m, spin=360°)!
    pppk: { bank: 2, id: 266 },      // V60 chain @0x262f (40f) Sarah P-P-P-K (jumping kick, dZ=1.43m)!
    pppkLow: { bank: 2, id: 630 },   // V60 @0x4a27 (38f) Sarah P-P-P-↓+K TRUE Deep Crouching Low Spin Sweep (pelY=0.62m, footY=0.40m)!
    kk: { bank: 2, id: 632 },        // V60 chain @0x4a5e (21f) Sarah K-K / →+K-K Double Kick!
    throwAtk: { bank: 1, id: 237 },  // Cmd[39] (57f) ネックブリーカー Sarah Standing Throw!
    throwDef: { bank: 1, id: 238 },  // Paired victim motion (V60 u16@13 = vid 239)
    throwMeta: { total30: 57, slam30: 26, atkEnd: [-0.10, 0.90], defEnd: [0.75, 0.39], defEndKdYawOffset: -2.354, atkEndsGrounded: false, damage: 50 },
    cmdThrows: {
      throwF: {
        atk: { bank: 2, id: 13 },  // Cmd[9] (45f) ニーストライク投げ!
        def: { bank: 2, id: 14 },  // Paired victim (47f)
        meta: { total30: 47, slam30: 31, atkEnd: [0.29, 2.91], defEnd: [-0.03, 1.92], defEndKdYawOffset: -3.037, atkEndKdYawOffset: 0.510, atkEndsGrounded: true, damage: 50 },
      },
    },
    pounce: { bank: 2, id: 228 },    // k=130   (42f) ジャンピングスタンプ Down Attack!
    victoryA: { bank: 2, id: 108 },  // k=118   (73f) Sarah Victory A ("ヤッホー！")
    victoryB: { bank: 2, id: 107 },  // k=119   (65f) Sarah Victory B
  },
  // Slot 5 (Desc[1] @ 0x130bf, Cmd @ 0x1b9fe) — JACKY BRYANT (截拳道)
  // V60 Combo Script Chains: P(B2#147)->PP(B2#150)->PPP(B2#154) / PP←P(B2#199)->K(B2#64) / PPK(B1#103), PK(B2#274), K-K(B2#225)
  jacky: {
    idle: { bank: 1, id: 212 },      // k=0   (40f) Jacky Jeet Kune Do stance
    walkFwd: { bank: 2, id: 453 },   // 268[R17] (13f, dZ=+0.547m true forward walk!)
    walkBack: { bank: 1, id: 214 },  // 124[R17] (14f, dZ=-0.391m true backward walk!)
    p1: { bank: 2, id: 147 },        // k=4   (12f) Jacky Jab (P, close <=1.50m)
    p1Far: { bank: 2, id: 148 },     // 0x0C[R17] (16f, dZ=+0.56m) Jacky Stepping Jab (P, >1.50m)!
    p2: { bank: 2, id: 150 },        // V60 chain (15f) Jacky P-P
    p3: { bank: 2, id: 154 },        // V60 chain (16f) Jacky P-P-P
    pk: { bank: 2, id: 274 },        // V60 chain (28f) Jacky P-K!
    k: { bank: 2, id: 416 },         // k=11  (24f) Jacky High Kick (-> K-K B2#225!)
    fk: { bank: 2, id: 213 },        // 23C[R17] @0xFEA5AA (35f, limb=8, dmg=30, kbIdx=1) True Jacky Rising Knee!
    fp: { bank: 2, id: 199 },        // 234[R17] @0xFEA4A2 (20f, limb=3, dmg=20) True Jacky Forward Elbow!
    ppk: { bank: 1, id: 103 },       // V60 chain (28f) Jacky P-P-K!
    ppbp: { bank: 2, id: 199 },      // V60 chain (20f, Bank1#56 alias @ 0x10fb3c) Jacky P-P-←+P Beat Backfist!
    ppbpK: { bank: 2, id: 64 },      // V60 chain (30f) Jacky P-P-←+P-K Spin Kick Finisher!
    cp: { bank: 1, id: 6 },          // k=26  (14f) Jacky Low Punch
    ck: { bank: 1, id: 7 },          // k=28  (25f) Jacky Low Sweep
    bp: { bank: 2, id: 226 },        // k=7     (24f) スピンバックナックル Spin Backfist!
    bk: { bank: 2, id: 628 },        // Cmd[31] (25f) スピンヒールキック Spin Heel Kick (footY=1.45m)!
    dfP: { bank: 2, id: 317 },       // Cmd[0]  (24f) ライトニングアッパー Uppercut (↘+P)!
    dfK: { bank: 2, id: 411 },       // 0x1A0[R17] k=104 (28f, limb=9 legR, MID, dmg=24) サイドキック Side Kick (↘+K)!
    lowKG: { bank: 2, id: 272 },     // Cmd[18] (30f) レッグスライサー Leg Slicer (↓+K+G, LOW, dmg=26)!
    dashP: { bank: 2, id: 199 },     // (20f)   ビートバックナックル Beat Backfist (→→+P, true strike)!
    dashK: { bank: 2, id: 177 },     // Cmd[2]  (36f) ハイスピンキック High Spin Kick (→→+K)!
    sigPK: { bank: 2, id: 411 },     // k=94    (28f) ライトニングキック Lightning Side Kick (P+K)!
    sigKG: { bank: 2, id: 70 },      // Cmd[36] (27f) スピンサイドキック Spin Side Kick (K+G)!
    somersault: { bank: 2, id: 538 }, // ↖+K   (30f) サマーソルトキック True Backflip Somersault (footY=2.44m, spin=360°)!
    pppk: { bank: 2, id: 64 },       // Spin Kick
    kk: { bank: 2, id: 225 },        // V60 chain (32f) Jacky K-K Spinning Back Kick!
    throwAtk: { bank: 2, id: 33 },   // Cmd[39] (78f) ブレーンバスター Jacky Normal P+G Throw!
    throwDef: { bank: 2, id: 34 },   // Paired victim motion (V60 u16@13 = vid 276)
    throwMeta: { total30: 80, slam30: 61, atkEnd: [-0.45, 0.92], defEnd: [-0.63, 2.00], defEndKdYawOffset: 0.207, atkEndKdYawOffset: -2.170, atkEndsGrounded: true, damage: 60 },
    cmdThrows: {
      throwF: {
        atk: { bank: 2, id: 13 },  // Cmd[9] (45f) ニーストライク投げ!
        def: { bank: 2, id: 14 },  // Paired victim (47f)
        meta: { total30: 47, slam30: 31, atkEnd: [0.29, 2.91], defEnd: [-0.03, 1.92], defEndKdYawOffset: -3.037, atkEndKdYawOffset: 0.510, atkEndsGrounded: true, damage: 50 },
      },
    },
    pounce: { bank: 2, id: 228 },    // k=130   (42f) ジャンピングスタンプ Down Attack!
    victoryA: { bank: 2, id: 57 },   // k=118   (65f) Jacky Victory A ("YEAH!!")
    victoryB: { bank: 2, id: 111 },  // k=119   (73f) Jacky Victory B
  },
  // Slot 0 (Desc[5] @ 0x1369f, Cmd @ 0x1bf76) — DURAL (ボス・全格闘技ハイブリッド)
  // V60 Combo Script Chains: P(B1#0)->PP(B1#59)->PPP(B1#60)->PPPK(B1#101), PPK(B1#103), PK(B1#99)
  dural: {
    idle: { bank: 1, id: 18 },       // k=0   (29f) Dural Idle stance
    walkFwd: { bank: 1, id: 30 },    // 120[R17] (16f, dZ=+0.305m)
    walkBack: { bank: 1, id: 32 },   // 124[R17] (16f, dZ=-0.238m true backward walk!)
    p1: { bank: 1, id: 0 },          // k=4   (12f) Dural Jab (P, close <=1.50m)
    p1Far: { bank: 1, id: 132 },     // 0x0C[R17] (16f) Dural Stepping Jab (P, >1.50m)!
    p2: { bank: 1, id: 59 },         // V60 chain (16f) Dural P-P
    p3: { bank: 1, id: 60 },         // V60 chain (16f) Dural P-P-P
    pk: { bank: 1, id: 99 },         // V60 chain (23f) Dural P-K!
    k: { bank: 1, id: 1 },           // k=11  (25f) Dural High Kick
    fk: { bank: 1, id: 57 },         // 23C[R17] @0xFEA5AA (35f, limb=8, dmg=30, kbIdx=1) True Dural Launching Knee!
    fp: { bank: 1, id: 56 },         // 234[R17] @0xFEA4A2 (20f, limb=3, dmg=12) True Dural Forward Elbow!
    ppk: { bank: 1, id: 103 },       // V60 chain (28f) Dural P-P-K!
    cp: { bank: 1, id: 6 },          // k=26  (14f) Dural Low Punch
    ck: { bank: 1, id: 7 },          // k=28  (25f) Dural Low Sweep
    bp: { bank: 2, id: 229 },        // k=100   (25f) クローム斜上掌 Chrome Shajousho!
    bk: { bank: 2, id: 454 },        // Cmd[31] (43f) クローム連環腿 Chrome Spin Kick!
    dfP: { bank: 2, id: 1 },         // k=88    (21f) クローム猛虎硬爬山 Chrome Mouko (↘+P)!
    dfK: { bank: 2, id: 276 },       // Cmd[31] (39f) クローム影すくい Chrome Low Spin Sweep (↘+K)!
    dashP: { bank: 2, id: 31 },      // Cmd[9]  (44f) クロームボディプレス Chrome Body Charge (→→+P)!
    dashK: { bank: 2, id: 523 },     // Cmd[2]  (35f) クローム旋風脚 Chrome High Spin Kick (→→+K)!
    sigPK: { bank: 2, id: 4 },       // Cmd[28] (30f) クローム鉄山靠 Chrome Tetsuzanko (P+K)!
    sigKG: { bank: 2, id: 70 },      // Cmd[36] (27f) クロームスピンキック Chrome Spin Kick (K+G)!
    somersault: { bank: 2, id: 538 }, // ↖+K   (30f) クロームサマーソルト True Backflip Somersault!
    pppk: { bank: 1, id: 101 },      // V60 chain (33f) Dural P-P-P-K Finisher!
    pppkLow: { bank: 1, id: 9 },     // k=135   (35f) Dural P-P-P-↓+K Deep Crouching Low Spin Sweep!
    kk: { bank: 1, id: 3 },          // k=109   (25f) Dural Kick
    throwAtk: { bank: 2, id: 207 },  // Cmd[39] (70f) Chrome Front Suplex Normal P+G Throw!
    throwDef: { bank: 2, id: 208 },  // Paired victim motion (V60 u16@13 = vid 450)
    throwMeta: { total30: 70, slam30: 57, atkEnd: [0.25, 1.00], defEnd: [0.00, -0.20], defEndKdYawOffset: -3.142, atkEndKdYawOffset: 0.002, atkEndsGrounded: true, damage: 70 },
    cmdThrows: {
      throwF: {
        atk: { bank: 2, id: 25 },  // Cmd[15] (125f) Chrome Splash Mountain!
        def: { bank: 2, id: 26 },
        meta: { total30: 125, slam30: 78, atkEnd: [0.06, -0.04], defEnd: [-0.25, 0.98], defEndKdYawOffset: 2.513, atkEndsGrounded: false, damage: 100 },
      },
      throwB: {
        atk: { bank: 2, id: 94 },  // Cmd[34] (50f) Chrome Tomoe Throw!
        def: { bank: 2, id: 95 },
        meta: { total30: 50, slam30: 37, atkEnd: [0.00, 0.46], defEnd: [0.00, -1.16], defEndKdYawOffset: -3.140, atkEndKdYawOffset: -0.002, atkEndsGrounded: true, damage: 60 },
      },
      throwBF: {
        atk: { bank: 2, id: 237 }, // Cmd[16] (114f) Chrome Giant Swing!
        def: { bank: 2, id: 238 },
        meta: { total30: 130, slam30: 104, atkEnd: [0.00, 1.88], defEnd: [0.00, -3.77], defEndKdYawOffset: 0.011, atkEndsGrounded: false, damage: 100 },
      },
    },
    pounce: { bank: 2, id: 197 },    // k=130   (65f) Chrome Down Attack!
    lowDown: { bank: 2, id: 595 },   // Cmd[22] (25f, 0x12 0x48 flag) Chrome Low Down Attack!
    victoryA: { bank: 1, id: 90 },   // k=118   (89f) Dural Victory A
    victoryB: { bank: 1, id: 90 },   // k=119   (89f) Dural Victory B
  },
};

function getMotion(catalog: RomMotionCatalog, ref: MotionRef): DecodedRomMotion | undefined {
  return ref.bank === 2
    ? (catalog.bank2.get(ref.id) ?? catalog.bank1.get(VF1_BANK1_MOTIONS.p3))
    : catalog.bank1.get(ref.id);
}

export function normalizeFighterBaseId(fighterId?: string): string {
  if (!fighterId) return 'akira';
  const stripped = fighterId.replace(/-2p$/, '');
  if (stripped.startsWith('akira')) return 'akira';
  // Prototype / unused ROM fighters (siba-unused, beta-b1-278, beta-b1-294) share Akira's complete V60 move/pounce tables
  // so pounce physics, timing, and motion clips stay 100% synchronized with zero mid-motion freezes!
  return stripped in V60_FIGHTER_MOTIONS ? stripped : 'akira';
}

export function getFighterMotionTable(fighterId?: string): FighterV60MotionTable {
  const key = normalizeFighterBaseId(fighterId);
  return V60_FIGHTER_MOTIONS[key] ?? V60_FIGHTER_MOTIONS.akira;
}

export function getFighterThrowPair(
  fighterId?: string,
  slot: ThrowSlotId = 'throw'
): CommandThrowPair {
  const tbl = getFighterMotionTable(fighterId);
  if (slot !== 'throw' && tbl.cmdThrows?.[slot]) {
    return tbl.cmdThrows[slot]!;
  }
  return { atk: tbl.throwAtk, def: tbl.throwDef, meta: tbl.throwMeta };
}

/**
 * Resolve the exact DecodedRomMotion clip for any grounded attack move (including V60 0x0C[R17] far P),
 * shared by both combatPose.ts (rendering) and combatEngine.ts (exact V60 0xFED337 per-frame root-XZ advance!).
 */
export function resolveAttackRomClip(
  catalog: RomMotionCatalog,
  fighterId: string | undefined,
  moveId: MoveId,
  p1IsFar = false
): DecodedRomMotion | undefined {
  const tbl = getFighterMotionTable(fighterId);
  if (moveId === 'p1') return getMotion(catalog, p1IsFar ? tbl.p1Far : tbl.p1);
  if (moveId === 'p2') return getMotion(catalog, tbl.p2);
  if (moveId === 'p3') return getMotion(catalog, tbl.p3);
  if (moveId === 'spP') return getMotion(catalog, tbl.spP ?? tbl.sigPK);
  if (moveId === 'spPP') return getMotion(catalog, tbl.spPP ?? tbl.p2);
  if (moveId === 'spPPP') return getMotion(catalog, tbl.spPPP ?? tbl.p3);
  if (moveId === 'spPPPK') return getMotion(catalog, tbl.spPPPK ?? tbl.pppk);
  if (moveId === 'k') return getMotion(catalog, tbl.k);
  if (moveId === 'pk') return getMotion(catalog, tbl.pk);
  if (moveId === 'fk') return getMotion(catalog, tbl.fk);
  if (moveId === 'fp') return getMotion(catalog, tbl.fp);
  if (moveId === 'ppk') return getMotion(catalog, tbl.ppk);
  if (moveId === 'cp') return getMotion(catalog, tbl.cp);
  if (moveId === 'ck') return getMotion(catalog, tbl.ck);
  if (moveId === 'bp') return getMotion(catalog, tbl.bp);
  if (moveId === 'bk') return getMotion(catalog, tbl.bk);
  if (moveId === 'wsK') return getMotion(catalog, (p1IsFar && tbl.wsKFar) ? tbl.wsKFar : (tbl.wsK ?? tbl.bk));
  if (moveId === 'dfP') return getMotion(catalog, tbl.dfP);
  if (moveId === 'dfK') return getMotion(catalog, tbl.dfK);
  if (moveId === 'jackknife') return getMotion(catalog, tbl.jackknife ?? tbl.dfK);
  if (moveId === 'mirage2') return getMotion(catalog, tbl.mirage2 ?? tbl.k);
  if (moveId === 'mirage3') return getMotion(catalog, tbl.mirage3 ?? tbl.k);
  if (moveId === 'dashP') return getMotion(catalog, tbl.dashP);
  if (moveId === 'dashK') return getMotion(catalog, tbl.dashK);
  if (moveId === 'dashKK') return getMotion(catalog, tbl.dashKK ?? tbl.dashK);
  if (moveId === 'sigPK') return getMotion(catalog, tbl.sigPK);
  if (moveId === 'sigKG') return getMotion(catalog, tbl.sigKG);
  if (moveId === 'lowKG') return getMotion(catalog, tbl.lowKG ?? tbl.ck);
  if (moveId === 'somersault') return getMotion(catalog, tbl.somersault ?? tbl.sigKG);
  if (moveId === 'pppBackflip') return getMotion(catalog, tbl.pppBackflip ?? tbl.somersault ?? tbl.sigKG);
  if (moveId === 'pppk') return getMotion(catalog, tbl.pppk);
  if (moveId === 'pppkLow') return getMotion(catalog, tbl.pppkLow ?? tbl.pppk);
  if (moveId === 'ppbp') return getMotion(catalog, tbl.ppbp ?? tbl.p3);
  if (moveId === 'ppbpK') return getMotion(catalog, tbl.ppbpK ?? tbl.ppk);
  if (moveId === 'kk') return getMotion(catalog, tbl.kk);
  if (moveId === 'lowDown') return getMotion(catalog, tbl.lowDown ?? tbl.cp);
  if (moveId === 'turnP') {
    // Exact V60 0xFEA3D0 -> 0x5C[R17] Turn-Around Punch (when opponent is behind, bit #1E of 156D[R19])
    const baseId = normalizeFighterBaseId(fighterId);
    if (baseId === 'pai' || baseId === 'lau' || baseId === 'dural') return catalog.bank1.get(4);
    if (baseId === 'kage') return catalog.bank2.get(36) ?? catalog.bank1.get(4);
    return catalog.bank2.get(35) ?? catalog.bank1.get(4);
  }
  if (moveId === 'turnK') {
    // Exact V60 0xFEA522 -> 0x60[R17] Turn-Around Spin Kick (振り向き回し蹴り when opponent is behind!)
    const baseId = normalizeFighterBaseId(fighterId);
    if (baseId === 'sarah' || baseId === 'jacky') return catalog.bank2.get(39) ?? catalog.bank1.get(5);
    if (baseId === 'wolf' || baseId === 'jeffry') return catalog.bank2.get(522) ?? catalog.bank1.get(5);
    return catalog.bank1.get(5);
  }
  return undefined;
}

export function selectRomClip(
  f: PoseInputState,
  catalog: RomMotionCatalog
): {
  clip: DecodedRomMotion | undefined;
  frameFloat: number;
  loop: boolean;
  useRomY: boolean;
  addRootXZ?: [number, number];
  /** Allow ROM rootY < 0 for grounded Ring-Out edge-drop animations (B2#590 / B1#72) */
  allowNegativeRootY?: boolean;
} {
  const b1 = catalog.bank1;
  const tbl = getFighterMotionTable(f.fighterId);

  if (f.directRomMotion) {
    const dm = f.directRomMotion;
    const clip = getMotion(catalog, { bank: dm.bank, id: dm.id });
    if (clip) {
      return {
        clip,
        frameFloat: dm.loop ? dm.frameFloat : Math.min(clip.frameCount - 1, Math.max(0, dm.frameFloat)),
        loop: !!dm.loop,
        useRomY: dm.useRomY !== false,
      };
    }
  }

  switch (f.state) {
    case 'idle':
    case 'char_select':
      return {
        clip: getMotion(catalog, tbl.idle) ?? b1.get(VF1_BANK1_MOTIONS.idle),
        frameFloat: f.stateFrame * 0.5,
        loop: true,
        useRomY: true,
      };

    case 'walk_fwd': {
      const clip = getMotion(catalog, tbl.walkFwd) ?? b1.get(VF1_BANK1_MOTIONS.walkFwd);
      // Native 1.0x V60 30Hz playback rate synchronized 1:1 with ROM_WALK_SCALE = 1.00!
      return {
        clip,
        frameFloat: f.stateFrame * 0.5,
        loop: true,
        useRomY: true,
      };
    }

    case 'walk_back': {
      const clip = getMotion(catalog, tbl.walkBack) ?? b1.get(VF1_BANK1_MOTIONS.walkBack);
      return {
        clip,
        frameFloat: f.stateFrame * 0.5,
        loop: true,
        useRomY: true,
      };
    }

    case 'dash_fwd': {
      // Exact V60 0xFEB284..0xFEB2DC forward sprint (→→ hold):
      //   0x25C[R17] = B2#558 (13f launch, dZ=+2.82m, torso pitch 0° -> -40°)
      //   0x260[R17] / 0x264[R17] = alternating B2#559 (6f) & B2#561 (6f) sprint stride loop!
      const f30 = f.stateFrame * 0.5;
      if (f30 < 13) {
        const startClip = catalog.bank2.get(558) ?? b1.get(VF1_BANK1_MOTIONS.dashFwd);
        return {
          clip: startClip,
          frameFloat: startClip ? Math.min(startClip.frameCount - 1, f30) : 0,
          loop: false,
          useRomY: true,
        };
      }
      const stride12 = (f30 - 13) % 12;
      const runClip =
        stride12 < 6
          ? catalog.bank2.get(559) ?? catalog.bank2.get(561) ?? b1.get(VF1_BANK1_MOTIONS.dashFwd)
          : catalog.bank2.get(561) ?? catalog.bank2.get(559) ?? b1.get(VF1_BANK1_MOTIONS.dashFwd);
      return {
        clip: runClip,
        frameFloat: stride12 < 6 ? stride12 : stride12 - 6,
        loop: false,
        useRomY: true,
      };
    }

    case 'backstep': {
      // Authentic V60 k=111 upright backstep (B1#130, 20f at native 30Hz — NEVER backflip B1#34!)
      const clip = b1.get(VF1_BANK1_MOTIONS.backstep);
      return {
        clip,
        frameFloat: clip ? Math.min(clip.frameCount - 1, f.stateFrame * 0.5) : 0,
        loop: false,
        useRomY: true,
      };
    }

    case 'crouch':
      return {
        clip: b1.get(VF1_BANK1_MOTIONS.crouch),
        frameFloat: f.stateFrame * 0.5,
        loop: true,
        useRomY: true,
      };

    case 'guard_high': {
      // V60 0xFFB752..0xFFB75E (FD8D19 -> 0xE0000): actively play Bank 1 guard parry/deflect motion on block!
      if (f.guardBlockFrames && f.guardBlockFrames > 0 && f.guardBlockClipId) {
        const gClip = b1.get(f.guardBlockClipId) ?? b1.get(VF1_BANK1_MOTIONS.guardHigh);
        const total = Math.max(1, f.guardBlockTotal ?? 20);
        const elapsed = Math.max(0, total - f.guardBlockFrames);
        return {
          clip: gClip,
          frameFloat: gClip ? Math.min(gClip.frameCount - 1, elapsed * 0.5) : 0,
          loop: false,
          useRomY: true,
        };
      }
      return {
        clip: b1.get(VF1_BANK1_MOTIONS.guardHigh),
        frameFloat: 0,
        loop: false,
        useRomY: true,
      };
    }

    case 'guard_low': {
      // V60 0xFFB752..0xFFB75E (FD8D19 -> 0xE0000): crouch guard low-sweep/low-kick deflection clip (B1#175/176)!
      if (f.guardBlockFrames && f.guardBlockFrames > 0 && f.guardBlockClipId) {
        const gClip = b1.get(f.guardBlockClipId) ?? b1.get(VF1_BANK1_MOTIONS.guardLow);
        const total = Math.max(1, f.guardBlockTotal ?? 20);
        const elapsed = Math.max(0, total - f.guardBlockFrames);
        return {
          clip: gClip,
          frameFloat: gClip ? Math.min(gClip.frameCount - 1, elapsed * 0.5) : 0,
          loop: false,
          useRomY: true,
        };
      }
      return {
        clip: b1.get(VF1_BANK1_MOTIONS.guardLow),
        frameFloat: 0,
        loop: false,
        useRomY: true,
      };
    }

    case 'jump': {
      const clip = b1.get(VF1_BANK1_MOTIONS.jump);
      const progress = Math.max(0.12, Math.min(0.88, 0.5 - f.vy / 17.5));
      return {
        clip,
        frameFloat: clip ? progress * (clip.frameCount - 1) : 0,
        loop: false,
        useRomY: false,
      };
    }

    case 'attack': {
      const moveId = f.moveId ?? 'p1';
      const spec = VF1_MOVES[moveId];
      let clip: DecodedRomMotion | undefined;

      if (moveId === 'throw' || moveId === 'throwF' || moveId === 'throwB' || moveId === 'throwBF') {
        // Authentic 1993 VF1 V60 ROM (0x2ab5d): VF1 has NO separate throw-whiff clip in Bank 1/2;
        // out-of-range P+G falls through to normal Standing Punch (k=4) in combatEngine!
        clip = getMotion(catalog, tbl.p1) ?? b1.get(VF1_BANK1_MOTIONS.p1);
      }
      else if (moveId === 'pounce') {
        // Exact V60 0xFF5F6F 208[R17] (short) vs 278[R17] (high-leap) clips:
        // Jeffry 278=0x147 (B2#85, 50f), Kage 278=0x1b7 (B2#197, 65f, maxY=2.49m);
        // others share identical dur30 & sec[2] between 208 and 278.
        const baseId = (f.fighterId ?? '').replace(/-2p$/, '');
        if (f.pounceIsHigh && baseId === 'jeffry') {
          clip = catalog.bank2.get(85) ?? getMotion(catalog, tbl.pounce) ?? b1.get(15);
        } else if (f.pounceIsHigh && baseId === 'kage') {
          clip = catalog.bank2.get(197) ?? getMotion(catalog, tbl.pounce) ?? b1.get(15);
        } else {
          clip = getMotion(catalog, tbl.pounce) ?? b1.get(15);
        }
      }
      else if (moveId === 'jp') {
        // Exact V60 0xFE9D93 / 0xFEA1D4 / 0xFEA254 Jump Punch clips across ALL 9 fighters:
        //   - Descending High Jump P (0xB4[R17], jumpAttackKind === 'highLow'): ALL 9 fighters -> B1#124 (vid=125, dur=33, fist)
        //   - Short-Hop P / Rising High Jump P (0xB0[R17]):
        //       Lau/Pai -> B2#449, Jacky/Sarah -> B2#278 (Jumping Elbow!), Kage -> B2#268, Akira/Wolf/Jeffry/Dural -> B1#123
        const baseId = normalizeFighterBaseId(f.fighterId);
        if (f.jumpAttackKind === 'highLow') {
          clip = b1.get(124) ?? b1.get(123) ?? b1.get(VF1_BANK1_MOTIONS.jp);
        } else if (baseId === 'lau' || baseId === 'pai') {
          clip = catalog.bank2.get(449) ?? b1.get(123);
        } else if (baseId === 'jacky' || baseId === 'sarah') {
          clip = catalog.bank2.get(278) ?? b1.get(123);
        } else if (baseId === 'kage') {
          clip = catalog.bank2.get(268) ?? b1.get(123);
        } else {
          clip = b1.get(123) ?? b1.get(VF1_BANK1_MOTIONS.jp);
        }
      }
      else if (moveId === 'jk') {
        // Exact V60 0xFE9D1B..0xFEA009 Jump Kick clips:
        //   short     (0xC0[R17]):  Lau B2#587, Pai/Sarah/Kage B2#516, Wolf/Jeffry B2#517, Akira/Jacky/Dural B1#51
        //   shortBack (0x250[R17]): Sarah B2#612, Jacky B2#614, Kage B2#617 (back-jump somersault!)
        //   highRise  (0x98[R17]):  Kage B2#481, Wolf/Jeffry B2#520, Others B1#12 (vid=13, 35f!)
        //   highFwd   (0xA4[R17]):  Akira/Lau/Jacky/Kage B2#599, Wolf/Jeffry B2#144, Sarah B2#254, Pai B2#125
        //   highBack  (0xA8[R17]):  Wolf/Jeffry B2#521, Others B1#15 (30f landing/descending back-kick!)
        //   highMid   (0x9C[R17]):  B1#13 (20f)
        //   highLow   (0xA0[R17]):  B1#14 (15f)
        const baseId = normalizeFighterBaseId(f.fighterId);
        if (f.jumpAttackKind === 'short') {
          if (baseId === 'lau') clip = catalog.bank2.get(587);
          else if (baseId === 'pai' || baseId === 'sarah' || baseId === 'kage') clip = catalog.bank2.get(516);
          else if (baseId === 'wolf' || baseId === 'jeffry') clip = catalog.bank2.get(517);
          else clip = b1.get(51);
        } else if (f.jumpAttackKind === 'shortBack') {
          if (baseId === 'sarah') clip = catalog.bank2.get(612);
          else if (baseId === 'jacky') clip = catalog.bank2.get(614);
          else if (baseId === 'kage') clip = catalog.bank2.get(617);
          else if (baseId === 'pai' || baseId === 'lau') clip = catalog.bank2.get(528);
          else clip = b1.get(51);
        } else if (f.jumpAttackKind === 'highFwd') {
          if (baseId === 'akira' || baseId === 'lau' || baseId === 'jacky' || baseId === 'kage') clip = catalog.bank2.get(599);
          else if (baseId === 'wolf' || baseId === 'jeffry') clip = catalog.bank2.get(144);
          else if (baseId === 'sarah') clip = catalog.bank2.get(254);
          else if (baseId === 'pai') clip = catalog.bank2.get(125);
          else clip = b1.get(12);
        } else if (f.jumpAttackKind === 'highBack') {
          clip = baseId === 'wolf' || baseId === 'jeffry' ? catalog.bank2.get(521) : b1.get(15);
        } else if (f.jumpAttackKind === 'highMid') {
          clip = b1.get(13);
        } else if (f.jumpAttackKind === 'highLow') {
          clip = b1.get(14);
        } else {
          if (baseId === 'kage') clip = catalog.bank2.get(481);
          else if (baseId === 'wolf' || baseId === 'jeffry') clip = catalog.bank2.get(520);
          else clip = b1.get(12);
        }
        clip = clip ?? b1.get(12) ?? b1.get(VF1_BANK1_MOTIONS.jk);
      } else {
        // Single source of truth for all grounded attack moves (incl. spP/spPP/spPPP/spPPPK/dashKK/lowDown)
        clip = resolveAttackRomClip(catalog, f.fighterId, moveId, !!f.p1IsFar);
      }

      clip = clip ?? getMotion(catalog, tbl.p1) ?? b1.get(VF1_BANK1_MOTIONS.p1);
      // Play ALL Sega AM2 attack, combo, jump-kick & down-attack clips at exact 1:1 NATIVE 30Hz (0.5 ROM frames/tick)!
      // V60 0xFFB73C..0xFFB827: normal strikes are NEVER halted or reversed on guard — attacker completes full ROM motion!
      // V60 0xFECE35..0xFECE76: during high-leap pounce (278[R17]), hold clip at sec[2] 66F while airborne so the
      // attacker's ground-impact frame (670) & post-hit reaction trigger on the EXACT touchdown/hit frame!
      const isGroundedLandingAir =
        (moveId === 'jk' && f.jumpAttackKind === 'highBack' && f.y <= 0.05) ||
        (moveId === 'jp' && f.y <= 0.05);
      let frameFloat = clip ? Math.min(clip.frameCount - 1, f.moveFrame * 0.5) : 0;
      if (clip && moveId === 'pounce' && f.pounceIsHigh) {
        const hold66F = f.pounceHold66F ?? 18;
        const impact670 = f.pounceImpact670 ?? 19;
        if (f.pounceLandedAtFrame && f.pounceLandedAtFrame > 0) {
          const postLand30 = Math.max(0, (f.moveFrame - f.pounceLandedAtFrame) * 0.5);
          frameFloat = Math.min(clip.frameCount - 1, impact670 + postLand30);
        } else {
          const flightEnd60 = f.pounceHitFrame60 ?? impact670 * 2;
          const remaining30 = Math.max(0, (flightEnd60 - f.moveFrame) * 0.5);
          const airCap30 = Math.min(impact670 - 0.5, Math.max(hold66F, impact670 - remaining30));
          frameFloat = Math.min(clip.frameCount - 1, Math.min(f.moveFrame * 0.5, airCap30));
        }
      }
      return {
        clip,
        frameFloat,
        loop: false,
        useRomY: !spec.isAir || isGroundedLandingAir,
      };
    }

    case 'throw_exec': {
      // Full synchronized Sega AM2 ROM attacker throw animation (30 Hz native),
      // with optional spliced ROM follow-up downward punch clip (Akira B2#572 normal throw + B2#503 ground punch!)
      const f30 = f.stateFrame * 0.5;
      const tPair = getFighterThrowPair(f.fighterId, f.activeThrowSlot ?? 'throw');
      const fu = tPair.meta.followUpClip;
      if (fu && f30 >= fu.start30) {
        const fuClip = getMotion(catalog, fu.ref);
        const fuLocal = Math.min(
          (fuClip?.frameCount ?? fu.dur30) - 1,
          Math.max(0, f30 - fu.start30)
        );
        return {
          clip: fuClip,
          frameFloat: fuLocal,
          loop: false,
          useRomY: true,
          addRootXZ: fu.addOffsetXZ,
        };
      }
      const clip = getMotion(catalog, tPair.atk);
      return {
        clip,
        frameFloat: f30,
        loop: false,
        useRomY: true,
      };
    }

    case 'thrown': {
      // Exact V60 paired victim thrown animation (u16@+13) locked to attacker's shared ROM origin!
      const tPair = getFighterThrowPair(f.throwAttackerId, f.activeThrowSlot ?? 'throw');
      const clip = getMotion(catalog, tPair.def) ?? b1.get(VF1_BANK1_MOTIONS.knockdown);
      return {
        clip,
        frameFloat: f.stateFrame * 0.5,
        loop: false,
        useRomY: true,
      };
    }

    case 'hitstun': {
      const clip = b1.get(f.hitstunLow ? VF1_BANK1_MOTIONS.hitLow : VF1_BANK1_MOTIONS.hitHigh);
      return {
        clip,
        frameFloat: f.stateFrame * 0.5,
        loop: false,
        useRomY: true,
      };
    }

    case 'juggle': {
      // Smooth continuous airborne back-fall (B1#26 f=0..19 — start from f=0 so mid-combo hits NEVER snap
      // straight to horizontal; NEVER enter f=20..28 mat bounce in mid-air!).
      const clip = b1.get(VF1_BANK1_MOTIONS.juggle);
      const f30 = Math.min(19, f.stateFrame * 0.50);
      return {
        clip,
        frameFloat: clip ? Math.min(clip.frameCount - 1, f30) : 0,
        loop: false,
        useRomY: true,
      };
    }

    case 'knockdown':
    case 'ko': {
      // Authentic 1993 VF1 ROM supine down-hit reaction:
      // - Smoothly play B1#26 f=27..29 (micro mat settle, ZERO sit-up jump) -> B1#116 f=0..4 (exact ROM supine flinch).
      if (f.downHitReactFrames && f.downHitReactFrames > 0) {
        const elapsed = 26 - f.downHitReactFrames;
        if (elapsed < 6) {
          const clip = b1.get(26) ?? b1.get(VF1_BANK1_MOTIONS.knockdown);
          return {
            clip,
            frameFloat: clip ? Math.min(clip.frameCount - 1, 27 + elapsed * 0.35) : 0,
            loop: false,
            useRomY: true,
          };
        }
        const clip = b1.get(116) ?? b1.get(VF1_BANK1_MOTIONS.knockdown);
        return {
          clip,
          frameFloat: clip ? Math.min(clip.frameCount - 1, (elapsed - 6) * 0.25) : 0,
          loop: false,
          useRomY: true,
        };
      }
      if (f.postThrowDown) {
        const clip = b1.get(116) ?? b1.get(VF1_BANK1_MOTIONS.knockdown);
        return {
          clip,
          frameFloat: 0,
          loop: false,
          useRomY: true,
        };
      }
      const clip = b1.get(26) ?? b1.get(VF1_BANK1_MOTIONS.knockdown);
      if (f.airLandBounce) {
        return {
          clip,
          frameFloat: clip ? Math.min(clip.frameCount - 1, 19 + f.stateFrame * 0.5) : 0,
          loop: false,
          useRomY: true,
        };
      }
      return {
        clip,
        frameFloat: clip ? Math.min(clip.frameCount - 1, f.stateFrame * 0.5) : 0,
        loop: false,
        useRomY: true,
      };
    }

    case 'getup': {
      // 100% NEC V60 Base Table ROM wake-up motions (0x7000 + slot*0x2ec, k=53..70):
      //   - normal    (k53) : B1#27  (30f, dZ=+0.38m)
      //   - midKick         : B1#119 (36f, footPeakY=1.35m, rYaw=0°->0°) Wake-Up Mid Kick (K)
      //   - lowKick   (k68) : B1#115 (36f, footPeakY=0.41m, rYaw=0°->0°) Wake-Up Low Sweep (↓+K)
      //   - rollFwd   (k66) : B1#136 (40f, dZ=+2.05m) Forward Roll Get-Up (→)
      //   - rollBack  (k61) : B1#128 (30f, dZ=-1.08m) Back Roll Get-Up (←)
      //   - rollLeft  (k56) : B1#93  (35f, dX=-1.18m) Left Side-Roll Dodge (↑ / G)
      //   - rollRight (k58) : B1#92  (35f, dX=+1.19m) Right Side-Roll Dodge (↑ / G)
      const gk = f.getupKind ?? 'normal';
      const clipId =
        gk === 'midKick'
          ? 119
          : gk === 'lowKick'
            ? 115
            : gk === 'rollFwd'
              ? 136
              : gk === 'rollBack'
                ? 128
                : gk === 'rollLeft'
                  ? 93
                  : gk === 'rollRight'
                    ? 92
                    : VF1_BANK1_MOTIONS.getup;
      const clip = b1.get(clipId) ?? b1.get(VF1_BANK1_MOTIONS.getup);
      const dur =
        gk === 'midKick' || gk === 'lowKick'
          ? 36 * 2
          : gk === 'rollFwd'
            ? 40 * 2
            : gk === 'rollLeft' || gk === 'rollRight'
              ? 35 * 2
              : 30 * 2;
      const t = Math.min(1, f.stateFrame / dur);
      return {
        clip,
        frameFloat: clip ? t * (clip.frameCount - 1) : 0,
        loop: false,
        useRomY: true,
      };
    }

    case 'ringout': {
      // Authentic 1993 Sega AM2 V60 ROM Ring-Out animations (0xFED5C7..0xFED7C8):
      // - Grounded forward foot step-off  -> V60 0xFED5C7 (vid=0x4E = B1#77, 20f): steps down off ledge and lands
      //   STANDING ON BOTH FEET at outer ground (-0.50m, rY:+0.99->+0.47m, pelvisEnd=0°) — does NOT collapse!
      // - Grounded backward foot step-off -> V60 0xFED5DE (vid=0x49 = B1#72, 25f): stumbles backwards off ledge onto back!
      // - Jump landing outside ring       -> V60 0xFED710..0xFED79C ('landStand'): lands STANDING ON BOTH FEET at Y=-0.50m!
      // - Knocked-down/juggle/throw fall  -> ballistic fall to Y=-0.50m, then B1#116 flat supine pose!
      if (f.ringoutKind === 'fwd') {
        const clip = b1.get(77) ?? b1.get(VF1_BANK1_MOTIONS.ringout);
        return {
          clip,
          frameFloat: clip ? Math.min(clip.frameCount - 1, f.stateFrame * 0.5) : 0,
          loop: false,
          useRomY: true,
          allowNegativeRootY: true,
        };
      }
      if (f.ringoutKind === 'landStand') {
        // Exact V60 0xFED710..0xFED79C: standing landing on outer arena floor (f.y = -0.50m + idle rootY ~0.96m = +0.46m!)
        const clip = getMotion(catalog, tbl.idle) ?? b1.get(VF1_BANK1_MOTIONS.idle);
        return {
          clip,
          frameFloat: clip ? (f.stateFrame * 0.5) % Math.max(1, clip.frameCount) : 0,
          loop: true,
          useRomY: true,
        };
      }
      if (f.ringoutKind === 'back') {
        const clip = b1.get(VF1_BANK1_MOTIONS.ringout); // B1#72 (25f)
        return {
          clip,
          frameFloat: clip ? Math.min(clip.frameCount - 1, f.stateFrame * 0.5) : 0,
          loop: false,
          useRomY: true,
          allowNegativeRootY: true,
        };
      }
      if (f.ringoutKind === 'downFwd') {
        // V60 0xFED663 (vid=0x54 -> B1#83, 25f): supine overhang feet-first drop (rY 0.10->-0.41, rZ 0->+0.76m)
        const clip = b1.get(83) ?? b1.get(VF1_BANK1_MOTIONS.ringout);
        return {
          clip,
          frameFloat: clip ? Math.min(clip.frameCount - 1, f.stateFrame * 0.5) : 0,
          loop: false,
          useRomY: true,
          allowNegativeRootY: true,
        };
      }
      if (f.ringoutKind === 'downBack') {
        // V60 0xFED680 (vid=0x4A -> B1#73, 26f): supine overhang head-first drop (rY 0.10->-0.39, rZ 0->-0.76m)
        const clip = b1.get(73) ?? b1.get(VF1_BANK1_MOTIONS.ringout);
        return {
          clip,
          frameFloat: clip ? Math.min(clip.frameCount - 1, f.stateFrame * 0.5) : 0,
          loop: false,
          useRomY: true,
          allowNegativeRootY: true,
        };
      }
      // Airborne / Throw / Strike Ring-Out:
      // - If already lying flat from a throw (postThrowDown) on OUTER_GROUND_Y -> atomic B1#116 flat supine rest!
      // - If knocked out by an opponent's launch/juggle strike & landed on OUTER_GROUND_Y -> play authentic 1993 VF1
      //   B1#26 f19..29 mat-impact rebound animation smoothly before settling flat (NEVER snap mid-air -> frozen B1#116!)
      if (f.airLandBounce && f.y <= -0.48) {
        if (f.postThrowDown) {
          const kdClip = b1.get(116) ?? b1.get(VF1_BANK1_MOTIONS.knockdown);
          return {
            clip: kdClip,
            frameFloat: 0,
            loop: false,
            useRomY: true,
          };
        }
        const landClip = b1.get(26) ?? b1.get(VF1_BANK1_MOTIONS.knockdown);
        return {
          clip: landClip,
          frameFloat: landClip ? Math.min(landClip.frameCount - 1, 19 + f.stateFrame * 0.5) : 0,
          loop: false,
          useRomY: true,
        };
      }
      const clip = b1.get(26) ?? b1.get(VF1_BANK1_MOTIONS.juggle);
      const maxAirF = clip ? Math.min(clip.frameCount - 1, 19) : 0;
      const startAirF = f.postThrowDown ? 15 : 8;
      return {
        clip,
        frameFloat: clip ? Math.min(maxAirF, startAirF + f.stateFrame * 0.42) : 0,
        loop: false,
        useRomY: true,
      };
    }

    case 'victory': {
      // Exact V60 per-fighter Victory Pose A (k=118) & B (k=119) — variant 2 alternates back to WinA with 3rd voice!
      const vRef = f.victoryVariant === 1 ? tbl.victoryB : tbl.victoryA;
      const clip = getMotion(catalog, vRef) ?? b1.get(90);
      return {
        clip,
        frameFloat: f.stateFrame * 0.5,
        loop: false,
        useRomY: true,
      };
    }
  }
}

function computeCombatHandOpenness(
  rig: FighterRig,
  f: PoseInputState,
  timeSec: number
): [number, number, number] {
  const [stanceL, stanceR] = rig.def.stanceHandOpen ?? [0.6, 0.6];

  // Opening Attract Demo (`directRomMotion` active): drive smooth 16/32-frame Bank 1 ROM finger morphs
  // synchronized to punches (clenched fist), palm strikes/throws/knockdowns (spread fingers), & martial stances!
  if (f.directRomMotion) {
    const { bank, id } = f.directRomMotion;
    // Synchronized throws & airborne knockdowns: smoothly spread fingers wide open
    if (
      (bank === 1 && (id === 87 || id === 112 || id === 113 || id === 237 || id === 238)) ||
      (bank === 2 && (id === 78 || id === 79))
    ) {
      return [0.98, 0.98, 0.16];
    }
    // Akira palm strikes (B1#98 Upper Palm, B2#1 Mouko Kouhazan): open striking palm!
    if ((bank === 1 && id === 98) || (bank === 2 && id === 1)) {
      return [0.96, 1.0, 0.18];
    }
    // Punches & elbows (B1#0, B1#56, B1#59, B1#60, B1#132): smooth clench into fist
    if (bank === 1 && (id === 0 || id === 56 || id === 59 || id === 60 || id === 132)) {
      return [0.06, 0.04, 0.2];
    }
    // Kicks & step-ins: natural open guard balance
    return [0.85, 0.85, 0.16];
  }

  // Smooth full-range martial-arts finger breathing across ALL 16/32 Bank 1 ROM morph frames!
  const breathL = 0.5 + 0.5 * Math.sin(timeSec * 2.1);
  const breathR = 0.5 + 0.5 * Math.sin(timeSec * 2.1 + 0.55);

  switch (f.state) {
    case 'idle':
    case 'char_select':
    case 'walk_fwd':
    case 'walk_back': {
      const loL = Math.max(0.05, stanceL - 0.35);
      const hiL = Math.min(0.98, stanceL + 0.32);
      const loR = Math.max(0.05, stanceR - 0.35);
      const hiR = Math.min(0.98, stanceR + 0.32);
      return [loL + (hiL - loL) * breathL, loR + (hiR - loR) * breathR, 0.14];
    }

    case 'dash_fwd':
    case 'backstep':
      return [0.75, 0.75, 0.32];

    case 'crouch':
      return [0.35, 0.35, 0.25];

    case 'guard_high':
    case 'guard_low':
      return [0.15, 0.15, 0.4];

    case 'jump':
      return [0.9, 0.9, 0.3];

    case 'attack': {
      const moveId = f.moveId ?? 'p1';
      const spec = VF1_MOVES[moveId];
      const total = Math.max(1, getMoveTotalFrames(spec));
      const frac = Math.min(1, f.moveFrame / total);
      const inStrike = frac >= 0.12 && frac <= 0.72;

      if (moveId === 'p3' || moveId === 'fp' || moveId === 'bp' || moveId === 'sigPK') {
        return inStrike ? [1.0, 1.0, 0.55] : [0.15, 0.15, 0.35];
      }
      if (
        moveId === 'p1' ||
        moveId === 'p2' ||
        moveId === 'cp' ||
        moveId === 'jp' ||
        moveId === 'dashP' ||
        moveId === 'pounce' ||
        moveId === 'lowDown'
      ) {
        return inStrike ? [0.0, 0.0, 0.35] : [stanceL, stanceR, 0.18];
      }
      if (moveId === 'throw' || moveId === 'throwF' || moveId === 'throwB' || moveId === 'throwBF') {
        if (frac < 0.65) return [1.0, 1.0, 0.7];
        return [0.85, 0.85, 0.4];
      }
      return [0.95, 0.95, 0.4];
    }

    case 'throw_exec':
      return [0.05, 0.05, 0.55];

    case 'thrown':
    case 'hitstun':
    case 'juggle':
    case 'knockdown':
    case 'ringout':
    case 'ko':
      return [1.0, 1.0, 0.5];

    case 'getup':
      return [0.85, 0.85, 0.3];

    case 'victory':
      return [0.05, 0.05, 0.25];
  }
}

/**
 * Drive all 15 ROM hierarchical joints + animated Bank 1 hand/finger morphs +
 * 3D spring-pendulum hair/ponytail/belt physics directly from Bank 1 & Bank 2 ROM motions!
 */
export function applyCombatRigPose(
  rig: FighterRig,
  f: PoseInputState,
  timeSec: number,
  tgpSinLut: Float32Array | null,
  motionCatalog?: RomMotionCatalog | null,
  dtSec = 1 / 60
): void {
  if (!motionCatalog || motionCatalog.bank1.size === 0) return;

  const sel = selectRomClip(f, motionCatalog);
  const clip = sel.clip ?? motionCatalog.bank1.get(VF1_BANK1_MOTIONS.idle);
  if (!clip) return;

  sampleRomMotionFrame(clip, sel.frameFloat, sel.loop, _romSample);

  // Character Select 1P portrait pose: preserve EVERY fighter's original ROM fighting stance (hands visible!),
  // and ONLY lower Jeffry's raised guard hands slightly so they stay visible while never obscuring his face!
  if (f.state === 'char_select' && (f.fighterId === 'jeffry' || f.fighterId === 'jeffry-2p')) {
    _romSample[14] += 0.58; // Lower Right Arm slightly below bearded chin while keeping fist in frame
    _romSample[15] += 0.28; // Relax Right Elbow gently
    _romSample[21] -= 0.30; // Lower Left Arm slightly below chin
  }
  if (sel.addRootXZ) {
    _romSample[0] += sel.addRootXZ[0];
    _romSample[2] += sel.addRootXZ[1];
  }
  const isRomRollGetup =
    f.state === 'getup' &&
    (f.getupKind === 'rollFwd' ||
      f.getupKind === 'rollBack' ||
      f.getupKind === 'rollLeft' ||
      f.getupKind === 'rollRight');
  // CRITICAL: Bank 1 wake-up roll clips (e.g. B1#136 starts at rZ=-2.00m!) have baked origin offsets.
  // Subtract frame-0 (rX0, rZ0) so EVERY roll begins smoothly at the fighter's exact lying position with ZERO teleport!
  if (isRomRollGetup && clip) {
    const fc = clip.frameCount;
    _romSample[0] -= clip.channels[0];
    _romSample[2] -= clip.channels[2 * fc];
  }
  // During airborne juggle, f.y ALREADY owns the parabolic gravity arc!
  // Smoothly collapse B1#26's standing pelvis height (0.85 -> 0.10m) monotonically as the body tilts supine
  // and approaches the floor (f.vy <= 0), so there is ZERO mid-air hover, ZERO upward stall, and ZERO floor snap!
  if (f.state === 'juggle') {
    // Smoothly tilt B1#26 pelvis height (0.88 -> 0.12m) over 24 frames (0.40s) so light launches/KOs
    // NEVER snap instantaneously to the floor!
    const tiltProgress = Math.min(1, f.stateFrame / 24);
    let targetRootY = 0.88 * (1 - tiltProgress) + 0.12 * tiltProgress;
    if (f.vy <= 0 && f.y < 0.55) {
      const floorProximity = Math.max(0, Math.min(1, f.y / 0.55));
      targetRootY = Math.min(targetRootY, 0.12 + floorProximity * 0.24);
    }
    _romSample[1] = targetRootY;
  }

  // Zero baked root XZ lunge during pounce so standoff stays accurate, while preserving each fighter's
  // authentic ROM landing height (Wolf B2#227 minY=0.10m, Jeffry B2#504 minY=0.07m — NEVER float at 0.72m!).
  if (f.state === 'attack' && f.moveId === 'pounce') {
    _romSample[0] = 0;
    // On high-leap pounce (f.y > 0.05), keep the 1.00m standing pelvis baseline (never crush it to 0.08m!),
    // capping at 1.00m so the short-hop rY peak isn't double-added on top of V60 state 0x13's f.y!
    _romSample[1] = f.y > 0.05 ? Math.max(0.08, Math.min(1.00, _romSample[1])) : Math.max(0.08, _romSample[1]);
    _romSample[2] = 0;
  }
  const isSyncThrow = f.state === 'throw_exec' || f.state === 'thrown' || !!f.directRomMotion?.useRomXZ;
  const isGroundedRingOut =
    f.state === 'ringout' &&
    (f.ringoutKind === 'fwd' ||
      f.ringoutKind === 'back' ||
      f.ringoutKind === 'downFwd' ||
      f.ringoutKind === 'downBack');
  const isAtomicThrowHandoff =
    ((f.state === 'knockdown' || f.state === 'ko') &&
      (!!f.postThrowDown || !!f.airLandBounce) &&
      f.stateFrame <= 2) ||
    (f.state === 'getup' && f.stateFrame <= 1);
  const isFastSpinSweep =
    f.state === 'attack' && (f.moveId === 'pppkLow' || f.moveId === 'dfK' || f.moveId === 'pppk');
  const isKnockdownFall = f.state === 'knockdown' || f.state === 'ko';
  const blendAlpha = isSyncThrow
    ? f.stateFrame <= 1
      ? 1.0
      : sel.addRootXZ
        ? 0.62
        : 0.88
    : isAtomicThrowHandoff || isFastSpinSweep || sel.allowNegativeRootY || (isRomRollGetup && f.stateFrame <= 1)
      ? 1.0
      : isKnockdownFall
        ? f.stateFrame <= 1
          ? 0.72
          : 1.0
        : f.state === 'juggle'
          ? 0.85
          : f.state === 'attack'
            ? f.moveFrame <= 1
              ? 0.82
              : 0.95
            : f.state === 'hitstun'
              ? 0.65
              : 0.36;

  const didGroundFeet =
    !isSyncThrow &&
    !isGroundedRingOut &&
    !sel.allowNegativeRootY &&
    sel.useRomY &&
    f.state !== 'knockdown' &&
    f.state !== 'ko' &&
    f.state !== 'juggle' &&
    _romSample[1] >= 0.35 &&
    (f.state !== 'victory' || _romSample[1] < 1.15);

  applyRomChannelsToRig(rig, _romSample, timeSec, tgpSinLut, {
    // Getup rolls now integrate root X/Z per-frame directly into logical (f.x, f.z) in combatEngine.ts
    // (eliminates double-ownership visual/logical desync & end-of-roll warps!).
    applyRootXZ: isSyncThrow || isGroundedRingOut,
    applyRootY: sel.useRomY,
    allowNegativeRootY: !!sel.allowNegativeRootY,
    blendAlpha,
    groundFeet: didGroundFeet,
  });

  const [openL, openR, handRate] = computeCombatHandOpenness(rig, f, timeSec);
  setRigHandOpenness(rig, openL, openR, handRate);
  updateRigFacialExpression(rig, f.state, f.stateFrame, f.victoryVariant ?? 0, dtSec > 0 ? dtSec : 1 / 60);
  if (dtSec > 0) {
    // When groundFeet already refreshed rig.root.matrixWorld, skip redundant second full-hierarchy update!
    stepFighterHairPhysics(rig, dtSec, didGroundFeet && Math.abs(rig.rootPose.position.y) > 0);
  }
}

const _tmpForward = new THREE.Vector3();

export function getRigLimbWorldPos(
  rig: FighterRig,
  limb: AttackLimb,
  reachOffset: number,
  facingYaw: number,
  out: THREE.Vector3
): THREE.Vector3 {
  const node = rig.joints[limb];
  node.getWorldPosition(out);
  if (reachOffset !== 0) {
    _tmpForward.set(Math.sin(facingYaw), 0, Math.cos(facingYaw));
    out.addScaledVector(_tmpForward, reachOffset);
  }
  return out;
}
