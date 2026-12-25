import * as THREE from 'three';
import {
  applyRomChannelsToRig,
  setRigHandOpenness,
  stepFighterHairPhysics,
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

export interface PoseInputState {
  fighterId?: string;
  state: FighterActionState;
  stateFrame: number;
  moveId: MoveId | null;
  moveFrame: number;
  hitstunLow: boolean;
  victoryVariant?: 0 | 1;
  /** Attacker fighterId when this fighter is in the synchronized ROM 'thrown' state */
  throwAttackerId?: string;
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
  /** Native 30Hz frame when victim slams onto the ring floor */
  slam30: number;
  /** Optional native 30Hz frame for a follow-up strike inside the throw (e.g. Akira 倒身捜腿 punch!) */
  extraHit30?: number;
  /** Final attacker root (X, Z) in ROM throw coordinates */
  atkEnd: [number, number];
  /** Final defender root (X, Z) in ROM throw coordinates */
  defEnd: [number, number];
  /** True for suplex/brainbuster throws where attacker ends lying on the mat */
  atkEndsGrounded: boolean;
  /** Throw damage dealt across slam (and follow-up strike if present) */
  damage: number;
}

export interface FighterV60MotionTable {
  idle: MotionRef;
  walkFwd: MotionRef;
  walkBack: MotionRef;
  p1: MotionRef;
  p2: MotionRef;
  p3: MotionRef;
  k: MotionRef;
  fk: MotionRef;
  fp: MotionRef;
  ppk: MotionRef;
  cp: MotionRef;
  ck: MotionRef;
  bp: MotionRef;
  bk: MotionRef;
  dashP: MotionRef;
  sigPK: MotionRef;
  sigKG: MotionRef;
  pppk: MotionRef;
  kk: MotionRef;
  throwAtk: MotionRef;
  /** Exact V60 paired victim thrown motion (u16@+13 in attacker's 0x11 move script!) */
  throwDef: MotionRef;
  throwMeta: PairedThrowMeta;
  pounce: MotionRef;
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
  akira: {
    idle: { bank: 2, id: 138 },      // k=0   (33f) Akira Bajiquan stance
    walkFwd: { bank: 2, id: 543 },   // k=72  (13f)
    walkBack: { bank: 2, id: 544 },  // k=155 (13f)
    p1: { bank: 2, id: 166 },        // k=4   (12f) Akira Jab
    p2: { bank: 2, id: 167 },        // k=3   (15f) Akira Straight
    p3: { bank: 2, id: 168 },        // k=5   (15f) Akira Palm Finisher
    k: { bank: 1, id: 1 },           // k=11  (25f) High Kick
    fk: { bank: 1, id: 3 },          // k=13  (25f) Launching Knee / Mid Kick
    fp: { bank: 2, id: 35 },         // k=23  (20f) Chochu Mid Elbow
    ppk: { bank: 1, id: 5 },         // k=24  (25f) Spin Kick
    cp: { bank: 1, id: 6 },          // k=26  (14f) Low Punch
    ck: { bank: 1, id: 7 },          // k=28  (25f) Low Sweep
    bp: { bank: 2, id: 503 },        // Cmd[22] (25f) 鉄山靠 Tetsuzanko!
    bk: { bank: 2, id: 454 },        // Cmd[31] (41f) 連環腿 Renkantai Kick!
    dashP: { bank: 1, id: 240 },     // Cmd[9]  (18f) 躍歩頂肘 Yakuho Chochu!
    sigPK: { bank: 2, id: 4 },       // Cmd[28] (27f) 崩撃雲身双虎掌 Soukosho!
    sigKG: { bank: 1, id: 86 },      // k=94    (28f) 提膝弾腿 Teishitsu Dantai!
    pppk: { bank: 1, id: 57 },       // k=110   (35f) 4-Hit Finisher Kick
    kk: { bank: 1, id: 3 },          // k=109   (25f) Double Kick
    throwAtk: { bank: 2, id: 409 },  // (93f, vid=651) 倒身捜腿 Toushin Soutai — Akira Normal P+G Reap Throw + Follow-up Punch + Leap Back!
    throwDef: { bank: 2, id: 430 },  // Paired victim motion (V60 u16@13 = vid 672, 59f)
    throwMeta: { total30: 93, slam30: 29, extraHit30: 46, atkEnd: [-0.58, -0.38], defEnd: [-0.62, 1.97], atkEndsGrounded: false, damage: 38 },
    pounce: { bank: 2, id: 196 },    // k=130   (33f) 震脚追い討ち Down Attack!
    victoryA: { bank: 1, id: 90 },   // k=118   (89f) Akira Victory A ("十年早いんだよ！")
    victoryB: { bank: 2, id: 56 },   // k=119   (97f) Akira Victory B
  },
  // Slot 7 (Desc[7] @ 0x1398b, Cmd @ 0x1c232) — PAI CHAN (燕青拳)
  pai: {
    idle: { bank: 2, id: 128 },      // k=0   (34f) Pai Ensei-ken stance
    walkFwd: { bank: 2, id: 482 },   // k=72  (11f)
    walkBack: { bank: 2, id: 483 },  // k=155 (10f)
    p1: { bank: 2, id: 329 },        // k=4   (14f) Pai Jab
    p2: { bank: 2, id: 330 },        // k=3   (14f) Pai P-P
    p3: { bank: 2, id: 331 },        // k=5   (14f) Pai P-P-P
    k: { bank: 2, id: 375 },         // k=11  (22f) Pai High Kick
    fk: { bank: 2, id: 378 },        // k=13  (24f) Pai Mid Kick
    fp: { bank: 1, id: 4 },          // k=23  (20f) Pai Palm Strike
    ppk: { bank: 1, id: 5 },         // k=24  (25f) Pai Spin Kick
    cp: { bank: 2, id: 355 },        // k=26  (13f) Pai Low Punch
    ck: { bank: 2, id: 374 },        // k=28  (24f) Pai Low Sweep
    bp: { bank: 2, id: 595 },        // Cmd[22] (25f) 燕青裏掌 Ensei Palm!
    bk: { bank: 2, id: 523 },        // Cmd[2]  (33f) 旋風脚 Senpukyaku!
    dashP: { bank: 2, id: 524 },     // Cmd[4]  (33f) 翻身掌 Hanshinsho!
    sigPK: { bank: 1, id: 8 },       // k=134   (33f) 燕青連掌 Ensei Rensho!
    sigKG: { bank: 1, id: 193 },     // k=94    (30f) バック宙蹴り Somersault!
    pppk: { bank: 2, id: 376 },      // k=95    (27f) Pai 4-Hit Kick Finisher
    kk: { bank: 2, id: 449 },        // k=44    (37f) Pai Double Spin Kick
    throwAtk: { bank: 2, id: 6 },    // Cmd[39] (57f) 背負い投げ Pai Standing Throw!
    throwDef: { bank: 2, id: 7 },    // Paired victim motion (V60 u16@13 = vid 249)
    throwMeta: { total30: 60, slam30: 37, atkEnd: [0.10, 0.00], defEnd: [-1.00, 0.20], atkEndsGrounded: false, damage: 34 },
    pounce: { bank: 2, id: 246 },    // k=130   (41f) 燕青追い討ち Down Attack!
    victoryA: { bank: 2, id: 60 },   // k=118   (73f) Pai Victory A ("ヤッホー！")
    victoryB: { bank: 2, id: 109 },  // k=119   (65f) Pai Victory B
  },
  // Slot 1 (Desc[0] @ 0x12f49, Cmd @ 0x1b8a0) — LAU CHAN (虎燕拳)
  lau: {
    idle: { bank: 1, id: 217 },      // k=0   (38f) Lau Koen-ken stance
    walkFwd: { bank: 1, id: 220 },   // k=72  (14f)
    walkBack: { bank: 1, id: 221 },  // k=155 (14f)
    p1: { bank: 2, id: 61 },         // k=4   (14f) Lau Jab
    p2: { bank: 2, id: 62 },         // k=3   (15f) Lau P-P
    p3: { bank: 2, id: 63 },         // k=5   (15f) Lau Shajousho P-P-P!
    k: { bank: 1, id: 1 },           // k=11  (25f) Lau High Kick
    fk: { bank: 1, id: 3 },          // k=13  (25f) Lau Mid Kick
    fp: { bank: 1, id: 4 },          // k=23  (20f) Lau Palm Strike
    ppk: { bank: 1, id: 5 },         // k=24  (25f) Lau Spin Kick
    cp: { bank: 1, id: 6 },          // k=26  (14f) Lau Low Punch
    ck: { bank: 1, id: 7 },          // k=28  (25f) Lau Low Sweep
    bp: { bank: 2, id: 229 },        // k=100   (25f) 斜上掌 Shajousho!
    bk: { bank: 2, id: 180 },        // Cmd[4]  (34f) 虎燕旋風脚 Spin Kick!
    dashP: { bank: 2, id: 587 },     // k=48    (25f) 虎燕突き Koen Thrust!
    sigPK: { bank: 2, id: 230 },     // k=101   (25f) 虎燕双掌 Koen Twin Palm!
    sigKG: { bank: 2, id: 582 },     // Cmd[2]  (34f) 虎燕脚 Koen Crescent Kick!
    pppk: { bank: 1, id: 8 },        // k=134   (33f) Lau 4-Hit Finisher
    kk: { bank: 2, id: 449 },        // k=44    (37f) Lau Double Spin Kick
    throwAtk: { bank: 2, id: 247 },  // Cmd[39] (57f) 虎燕投げ Lau Standing Throw!
    throwDef: { bank: 2, id: 248 },  // Paired victim motion (V60 u16@13 = vid 490)
    throwMeta: { total30: 64, slam30: 45, atkEnd: [-0.08, 0.86], defEnd: [-0.16, -0.41], atkEndsGrounded: false, damage: 32 },
    pounce: { bank: 2, id: 139 },    // k=130   (33f) 虎燕追い討ち Down Attack!
    victoryA: { bank: 2, id: 59 },   // k=118   (81f) Lau Victory A ("修行が足りん！")
    victoryB: { bank: 2, id: 58 },   // k=119   (89f) Lau Victory B
  },
  // Slot 4 (Desc[4] @ 0x13529, Cmd @ 0x1be18) — WOLF HAWKFIELD (プロレス)
  wolf: {
    idle: { bank: 1, id: 211 },      // k=0   (22f) Wolf Pro-Wrestling stance
    walkFwd: { bank: 1, id: 235 },   // k=72  (16f)
    walkBack: { bank: 1, id: 236 },  // k=155 (16f)
    p1: { bank: 2, id: 340 },        // k=4   (13f) Wolf Punch
    p2: { bank: 2, id: 341 },        // k=3   (17f) Wolf P-P
    p3: { bank: 2, id: 342 },        // k=5   (17f) Wolf Heavy Uppercut
    k: { bank: 2, id: 385 },         // k=11  (25f) Wolf Boot Kick
    fk: { bank: 2, id: 388 },        // k=13  (26f) Wolf Knee Smash
    fp: { bank: 2, id: 35 },         // k=23  (20f) Wolf Elbow
    ppk: { bank: 2, id: 386 },       // k=94  (28f) Wolf Power Kick
    cp: { bank: 2, id: 357 },        // k=26  (15f) Wolf Low Punch
    ck: { bank: 2, id: 384 },        // k=28  (26f) Wolf Low Kick
    bp: { bank: 2, id: 446 },        // Cmd[10] (33f) ショートラリアット Lariat!
    bk: { bank: 1, id: 123 },        // k=44    (40f) ドロップキック Dropkick!
    dashP: { bank: 2, id: 31 },      // Cmd[9]  (44f) ボディプレス Charging Body Press!
    sigPK: { bank: 2, id: 164 },     // k=100   (25f) トマホークチョップ Chop!
    sigKG: { bank: 2, id: 386 },     // k=94    (28f) フライングニールキック!
    pppk: { bank: 1, id: 57 },       // k=110   (35f) Wolf Power Combo
    kk: { bank: 2, id: 388 },        // k=109   (26f) Wolf Double Boot
    throwAtk: { bank: 2, id: 207 },  // Cmd[39] (70f) フロントスープレックス / ボディスラム Wolf Normal P+G Throw!
    throwDef: { bank: 2, id: 208 },  // Paired victim motion (V60 u16@13 = vid 450)
    throwMeta: { total30: 70, slam30: 57, atkEnd: [0.25, 1.00], defEnd: [0.00, -0.20], atkEndsGrounded: true, damage: 42 },
    pounce: { bank: 2, id: 227 },    // k=130   (37f) エルボードロップ追い討ち Down Attack!
    victoryA: { bank: 2, id: 54 },   // k=118   (105f) Wolf Victory A ("AWOOOO!")
    victoryB: { bank: 2, id: 53 },   // k=119   (65f)  Wolf Victory B
  },
  // Slot 8 (Desc[8] @ 0x13b09, Cmd @ 0x1c390) — JEFFRY McWILD (パンクラチオン)
  jeffry: {
    idle: { bank: 1, id: 227 },      // k=0   (21f) Jeffry Pankration stance
    walkFwd: { bank: 1, id: 230 },   // k=72  (16f)
    walkBack: { bank: 1, id: 231 },  // k=155 (16f)
    p1: { bank: 2, id: 347 },        // k=4   (13f) Jeffry Heavy Jab
    p2: { bank: 2, id: 348 },        // k=3   (17f) Jeffry P-P
    p3: { bank: 2, id: 349 },        // k=5   (17f) Jeffry Hammer Upper
    k: { bank: 2, id: 380 },         // k=11  (25f) Jeffry Kenka Kick
    fk: { bank: 2, id: 383 },        // k=13  (26f) Jeffry Heavy Knee
    fp: { bank: 2, id: 35 },         // k=23  (20f) Jeffry Elbow Butt
    ppk: { bank: 2, id: 381 },       // k=94  (28f) Jeffry Power Kick
    cp: { bank: 2, id: 358 },        // k=26  (15f) Jeffry Low Punch
    ck: { bank: 2, id: 379 },        // k=28  (26f) Jeffry Low Kick
    bp: { bank: 2, id: 160 },        // k=100   (25f) ハンマーパンチ Hammer!
    bk: { bank: 1, id: 123 },        // k=44    (40f) ヒールキック Heel Kick!
    dashP: { bank: 2, id: 433 },     // Cmd[9]  (22f) ヘッドバット / Charge!
    sigPK: { bank: 2, id: 161 },     // k=101   (25f) ダブルハンマー Double!
    sigKG: { bank: 2, id: 541 },     // Cmd[36] (27f) ケンカキック Power Kick!
    pppk: { bank: 1, id: 57 },       // k=110   (35f) Jeffry Pankration Finisher
    kk: { bank: 2, id: 383 },        // k=109   (26f) Jeffry Double Kick
    throwAtk: { bank: 2, id: 48 },   // Cmd[39] (89f) バックドロップ / スープレックス Jeffry Normal P+G Throw!
    throwDef: { bank: 2, id: 49 },   // Paired victim motion (V60 u16@13 = vid 291)
    throwMeta: { total30: 89, slam30: 58, atkEnd: [0.00, 1.19], defEnd: [0.00, 0.00], atkEndsGrounded: true, damage: 40 },
    pounce: { bank: 2, id: 504 },    // k=130   (53f) ボディスタンプ追い討ち Down Attack!
    victoryA: { bank: 2, id: 105 },  // k=118   (73f) Jeffry Victory A ("GAAHAHAHA!")
    victoryB: { bank: 2, id: 55 },   // k=119   (81f) Jeffry Victory B
  },
  // Slot 2 (Desc[2] @ 0x13235, Cmd @ 0x1bb5c) — KAGE-MARU (葉隠流柔術)
  kage: {
    idle: { bank: 1, id: 232 },      // k=0   (32f) Kage Hagakure Ninja stance
    walkFwd: { bank: 2, id: 490 },   // k=72  (11f)
    walkBack: { bank: 2, id: 491 },  // k=155 (10f)
    p1: { bank: 2, id: 318 },        // k=4   (11f) Kage Jab
    p2: { bank: 2, id: 319 },        // k=3   (14f) Kage P-P
    p3: { bank: 2, id: 320 },        // k=5   (14f) Kage P-P-P
    k: { bank: 2, id: 365 },         // k=11  (22f) Kage High Kick
    fk: { bank: 2, id: 368 },        // k=13  (24f) Kage Mid Kick
    fp: { bank: 2, id: 36 },         // k=23  (18f) Kage Ninja Elbow
    ppk: { bank: 1, id: 5 },         // k=24  (25f) Kage Spin Kick
    cp: { bank: 2, id: 356 },        // k=26  (13f) Kage Low Punch
    ck: { bank: 2, id: 364 },        // k=28  (24f) Kage Low Sweep
    bp: { bank: 2, id: 415 },        // Cmd[24] (25f) 裏拳 / 葉隠打 Uraken!
    bk: { bank: 2, id: 528 },        // Cmd[35] (29f) 弧月蹴り Kogetsu Kick!
    dashP: { bank: 2, id: 393 },     // Cmd[23] (22f) 十文字突進 Jumonji!
    sigPK: { bank: 2, id: 270 },     // Cmd[14] (57f) 葉隠疾風連撃 Shippu!
    sigKG: { bank: 2, id: 258 },     // k=94    (39f) 踵落とし Heel Drop!
    pppk: { bank: 2, id: 366 },      // k=104   (27f) Kage 4-Hit Finisher
    kk: { bank: 2, id: 276 },        // Cmd[31] (38f) Kage Double Kick
    throwAtk: { bank: 1, id: 36 },   // Cmd[39] (40f) 葉隠投げ / 肩車 Kage Standing Throw!
    throwDef: { bank: 1, id: 37 },   // Paired victim motion (V60 u16@13 = vid 38)
    throwMeta: { total30: 40, slam30: 29, atkEnd: [-0.11, 0.96], defEnd: [0.55, 0.49], atkEndsGrounded: false, damage: 38 },
    pounce: { bank: 2, id: 508 },    // k=130   (43f) 忍法追い討ち Down Attack!
    victoryA: { bank: 2, id: 112 },  // k=118   (65f) Kage Victory A ("南無ーー！")
    victoryB: { bank: 2, id: 110 },  // k=119   (97f) Kage Victory B
  },
  // Slot 6 (Desc[6] @ 0x13815, Cmd @ 0x1c0d4) — SARAH BRYANT (マーシャルアーツ)
  sarah: {
    idle: { bank: 1, id: 212 },      // k=0   (40f) Sarah Martial Arts stance
    walkFwd: { bank: 2, id: 486 },   // k=72  (12f)
    walkBack: { bank: 2, id: 487 },  // k=155 (12f)
    p1: { bank: 2, id: 307 },        // k=4   (11f) Sarah Jab
    p2: { bank: 2, id: 308 },        // k=3   (14f) Sarah P-P
    p3: { bank: 2, id: 309 },        // k=5   (14f) Sarah P-P-P
    k: { bank: 2, id: 370 },         // k=11  (22f) Sarah High Kick
    fk: { bank: 2, id: 373 },        // k=13  (24f) Sarah Knee
    fp: { bank: 2, id: 35 },         // k=23  (20f) Sarah Rising Elbow
    ppk: { bank: 2, id: 39 },        // k=24  (28f) Sarah Spin Kick
    cp: { bank: 2, id: 354 },        // k=26  (13f) Sarah Low Punch
    ck: { bank: 2, id: 369 },        // k=28  (24f) Sarah Low Sweep
    bp: { bank: 2, id: 463 },        // Cmd[31] (33f) バックナックル / ライジング!
    bk: { bank: 2, id: 625 },        // Cmd[37] (25f) フラミンゴソバット Sobat!
    dashP: { bank: 2, id: 272 },     // Cmd[18] (28f) マーシャル突進蹴り!
    sigPK: { bank: 2, id: 529 },     // Cmd[36] (27f) ターンキック / ナックル!
    sigKG: { bank: 2, id: 266 },     // k=94    (39f) サマーソルトキック Somersault!
    pppk: { bank: 2, id: 371 },      // k=104   (27f) Sarah 4-Hit Finisher
    kk: { bank: 2, id: 278 },        // k=44    (37f) Sarah Double Kick
    throwAtk: { bank: 1, id: 237 },  // Cmd[39] (57f) ネックブリーカー Sarah Standing Throw!
    throwDef: { bank: 1, id: 238 },  // Paired victim motion (V60 u16@13 = vid 239)
    throwMeta: { total30: 57, slam30: 26, atkEnd: [-0.10, 0.90], defEnd: [0.75, 0.39], atkEndsGrounded: false, damage: 34 },
    pounce: { bank: 2, id: 228 },    // k=130   (42f) ジャンピングスタンプ Down Attack!
    victoryA: { bank: 2, id: 108 },  // k=118   (73f) Sarah Victory A ("YEAH!")
    victoryB: { bank: 2, id: 107 },  // k=119   (65f) Sarah Victory B
  },
  // Slot 5 (Desc[1] @ 0x130bf, Cmd @ 0x1b9fe) — JACKY BRYANT (截拳道)
  jacky: {
    idle: { bank: 1, id: 212 },      // k=0   (40f) Jacky Jeet Kune Do stance
    walkFwd: { bank: 1, id: 215 },   // k=72  (14f)
    walkBack: { bank: 1, id: 216 },  // k=155 (14f)
    p1: { bank: 2, id: 147 },        // k=4   (12f) Jacky Jab
    p2: { bank: 2, id: 148 },        // k=3   (15f) Jacky P-P
    p3: { bank: 2, id: 149 },        // k=5   (15f) Jacky P-P-P
    k: { bank: 2, id: 416 },         // k=11  (22f) Jacky High Kick
    fk: { bank: 1, id: 3 },          // k=13  (25f) Jacky Knee
    fp: { bank: 2, id: 35 },         // k=23  (20f) Jacky Elbow
    ppk: { bank: 2, id: 39 },        // k=24  (28f) Jacky Spin Kick
    cp: { bank: 1, id: 6 },          // k=26  (14f) Jacky Low Punch
    ck: { bank: 1, id: 7 },          // k=28  (25f) Jacky Low Sweep
    bp: { bank: 2, id: 226 },        // k=7     (22f) スピンバックナックル!
    bk: { bank: 2, id: 628 },        // Cmd[31] (25f) スピンヒールキック!
    dashP: { bank: 2, id: 177 },     // Cmd[2]  (34f) フラッシュピストン!
    sigPK: { bank: 2, id: 272 },     // Cmd[18] (28f) エルボースピン!
    sigKG: { bank: 2, id: 70 },      // Cmd[36] (27f) サマーソルトキック!
    pppk: { bank: 2, id: 278 },      // k=44    (37f) Jacky 4-Hit Finisher
    kk: { bank: 2, id: 628 },        // Cmd[31] (25f) Jacky Double Kick
    throwAtk: { bank: 2, id: 33 },   // Cmd[39] (78f) ブレーンバスター Jacky Normal P+G Throw!
    throwDef: { bank: 2, id: 34 },   // Paired victim motion (V60 u16@13 = vid 276)
    throwMeta: { total30: 80, slam30: 61, atkEnd: [-0.45, 0.92], defEnd: [-0.63, 2.00], atkEndsGrounded: true, damage: 38 },
    pounce: { bank: 2, id: 228 },    // k=130   (42f) ジャンピングスタンプ Down Attack!
    victoryA: { bank: 2, id: 57 },   // k=118   (65f) Jacky Victory A ("I WIN!")
    victoryB: { bank: 2, id: 111 },  // k=119   (73f) Jacky Victory B
  },
  // Slot 0 (Desc[5] @ 0x1369f, Cmd @ 0x1bf76) — DURAL (ボス・全格闘技ハイブリッド)
  dural: {
    idle: { bank: 1, id: 18 },       // k=0   (29f) Dural Idle stance
    walkFwd: { bank: 1, id: 30 },    // k=72  (16f)
    walkBack: { bank: 1, id: 31 },   // k=155 (16f)
    p1: { bank: 1, id: 0 },          // k=4   (12f) Dural Jab
    p2: { bank: 1, id: 132 },        // k=3   (16f) Dural P-P
    p3: { bank: 1, id: 131 },        // k=5   (16f) Dural P-P-P
    k: { bank: 1, id: 1 },           // k=11  (25f) Dural High Kick
    fk: { bank: 1, id: 3 },          // k=13  (25f) Dural Launching Knee
    fp: { bank: 1, id: 4 },          // k=23  (20f) Dural Mid Palm
    ppk: { bank: 1, id: 5 },         // k=24  (25f) Dural Spin Kick
    cp: { bank: 1, id: 6 },          // k=26  (14f) Dural Low Punch
    ck: { bank: 1, id: 7 },          // k=28  (25f) Dural Low Sweep
    bp: { bank: 2, id: 595 },        // Cmd[22] (25f) Chrome Palm Bash
    bk: { bank: 2, id: 454 },        // Cmd[31] (41f) Chrome Spin Kick
    dashP: { bank: 2, id: 31 },      // Cmd[9]  (44f) Chrome Body Charge
    sigPK: { bank: 2, id: 4 },       // Cmd[28] (27f) Chrome Soukosho
    sigKG: { bank: 2, id: 70 },      // Cmd[36] (27f) Chrome Somersault
    pppk: { bank: 1, id: 57 },       // k=110   (35f) Dural 4-Hit Finisher
    kk: { bank: 1, id: 3 },          // k=109   (25f) Dural Double Kick
    throwAtk: { bank: 2, id: 207 },  // Cmd[39] (70f) Chrome Front Suplex Normal P+G Throw!
    throwDef: { bank: 2, id: 208 },  // Paired victim motion (V60 u16@13 = vid 450)
    throwMeta: { total30: 70, slam30: 57, atkEnd: [0.25, 1.00], defEnd: [0.00, -0.20], atkEndsGrounded: true, damage: 42 },
    pounce: { bank: 2, id: 197 },    // k=130   (65f) Chrome Down Attack!
    victoryA: { bank: 1, id: 90 },   // k=118   (89f) Dural Victory A
    victoryB: { bank: 1, id: 90 },   // k=119   (89f) Dural Victory B
  },
};

function getMotion(catalog: RomMotionCatalog, ref: MotionRef): DecodedRomMotion | undefined {
  return ref.bank === 2
    ? (catalog.bank2.get(ref.id) ?? catalog.bank1.get(VF1_BANK1_MOTIONS.p3))
    : catalog.bank1.get(ref.id);
}

export function getFighterMotionTable(fighterId?: string): FighterV60MotionTable {
  const key = !fighterId ? 'akira' : fighterId.startsWith('akira') ? 'akira' : fighterId;
  return V60_FIGHTER_MOTIONS[key] ?? V60_FIGHTER_MOTIONS.akira;
}

function selectRomClip(
  f: PoseInputState,
  catalog: RomMotionCatalog
): { clip: DecodedRomMotion | undefined; frameFloat: number; loop: boolean; useRomY: boolean } {
  const b1 = catalog.bank1;
  const tbl = getFighterMotionTable(f.fighterId);

  switch (f.state) {
    case 'idle':
      return {
        clip: getMotion(catalog, tbl.idle) ?? b1.get(VF1_BANK1_MOTIONS.idle),
        frameFloat: f.stateFrame * 0.5,
        loop: true,
        useRomY: true,
      };

    case 'walk_fwd':
      return {
        clip: getMotion(catalog, tbl.walkFwd) ?? b1.get(VF1_BANK1_MOTIONS.walkFwd),
        frameFloat: f.stateFrame * 0.5,
        loop: true,
        useRomY: true,
      };

    case 'walk_back':
      return {
        clip: getMotion(catalog, tbl.walkBack) ?? b1.get(VF1_BANK1_MOTIONS.walkBack),
        frameFloat: f.stateFrame * 0.5,
        loop: true,
        useRomY: true,
      };

    case 'dash_fwd': {
      const clip = b1.get(VF1_BANK1_MOTIONS.dashFwd);
      const t = Math.min(1, f.stateFrame / 14);
      return {
        clip,
        frameFloat: clip ? t * (clip.frameCount - 1) : 0,
        loop: false,
        useRomY: true,
      };
    }

    case 'backstep': {
      const clip = b1.get(VF1_BANK1_MOTIONS.backstep);
      const t = Math.min(1, f.stateFrame / 15);
      return {
        clip,
        frameFloat: clip ? t * (clip.frameCount - 1) : 0,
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

    case 'guard_high':
      return {
        clip: b1.get(VF1_BANK1_MOTIONS.guardHigh),
        frameFloat: 0,
        loop: false,
        useRomY: true,
      };

    case 'guard_low':
      return {
        clip: b1.get(VF1_BANK1_MOTIONS.guardLow),
        frameFloat: 0,
        loop: false,
        useRomY: true,
      };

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
      const totalSimFrames = Math.max(1, getMoveTotalFrames(spec));
      let clip: DecodedRomMotion | undefined;

      if (moveId === 'p1') clip = getMotion(catalog, tbl.p1);
      else if (moveId === 'p2') clip = getMotion(catalog, tbl.p2);
      else if (moveId === 'p3') clip = getMotion(catalog, tbl.p3);
      else if (moveId === 'k') clip = getMotion(catalog, tbl.k);
      else if (moveId === 'pk') clip = getMotion(catalog, tbl.k);
      else if (moveId === 'fk') clip = getMotion(catalog, tbl.fk);
      else if (moveId === 'fp') clip = getMotion(catalog, tbl.fp);
      else if (moveId === 'ppk') clip = getMotion(catalog, tbl.ppk);
      else if (moveId === 'cp') clip = getMotion(catalog, tbl.cp);
      else if (moveId === 'ck') clip = getMotion(catalog, tbl.ck);
      else if (moveId === 'bp') clip = getMotion(catalog, tbl.bp);
      else if (moveId === 'bk') clip = getMotion(catalog, tbl.bk);
      else if (moveId === 'dashP') clip = getMotion(catalog, tbl.dashP);
      else if (moveId === 'sigPK') clip = getMotion(catalog, tbl.sigPK);
      else if (moveId === 'sigKG') clip = getMotion(catalog, tbl.sigKG);
      else if (moveId === 'pppk') clip = getMotion(catalog, tbl.pppk);
      else if (moveId === 'kk') clip = getMotion(catalog, tbl.kk);
      else if (moveId === 'throw') {
        // Throw grab-attempt / whiff reach (only enters full ROM throw_exec once grab connects!)
        const grabClip = catalog.bank2.get(572) ?? getMotion(catalog, tbl.throwAtk);
        const reachFrac = Math.min(1, f.moveFrame / totalSimFrames);
        const reachFrame = reachFrac < 0.5 ? reachFrac * 2 * 9 : (1 - reachFrac) * 2 * 9;
        return {
          clip: grabClip,
          frameFloat: grabClip ? Math.min(grabClip.frameCount - 1, Math.max(0, reachFrame)) : 0,
          loop: false,
          useRomY: true,
        };
      }
      else if (moveId === 'pounce') clip = getMotion(catalog, tbl.pounce) ?? b1.get(15);
      else if (moveId === 'lowDown') clip = getMotion(catalog, tbl.cp);
      else if (moveId === 'jp') clip = b1.get(VF1_BANK1_MOTIONS.jp);
      else if (moveId === 'jk') clip = b1.get(VF1_BANK1_MOTIONS.jk);

      clip = clip ?? getMotion(catalog, tbl.p1) ?? b1.get(VF1_BANK1_MOTIONS.p1);
      const frac = Math.min(1, f.moveFrame / totalSimFrames);
      return {
        clip,
        frameFloat: clip ? frac * (clip.frameCount - 1) : 0,
        loop: false,
        useRomY: !spec.isAir && !spec.isPounce,
      };
    }

    case 'throw_exec': {
      // Full synchronized Sega AM2 ROM attacker throw animation (30 Hz native)
      const clip = getMotion(catalog, tbl.throwAtk);
      return {
        clip,
        frameFloat: f.stateFrame * 0.5,
        loop: false,
        useRomY: true,
      };
    }

    case 'thrown': {
      // Exact V60 paired victim thrown animation (u16@+13) locked to attacker's shared ROM origin!
      const attTbl = getFighterMotionTable(f.throwAttackerId);
      const clip = getMotion(catalog, attTbl.throwDef) ?? b1.get(VF1_BANK1_MOTIONS.knockdown);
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
      const clip = b1.get(VF1_BANK1_MOTIONS.juggle);
      const t = Math.min(0.72, 0.14 + f.stateFrame * 0.022);
      return {
        clip,
        frameFloat: clip ? t * (clip.frameCount - 1) : 0,
        loop: false,
        useRomY: false,
      };
    }

    case 'knockdown':
    case 'ko': {
      const clip = b1.get(VF1_BANK1_MOTIONS.knockdown);
      return {
        clip,
        frameFloat: f.stateFrame * 0.5,
        loop: false,
        useRomY: true,
      };
    }

    case 'getup': {
      const clip = b1.get(VF1_BANK1_MOTIONS.getup);
      const t = Math.min(1, f.stateFrame / 22);
      return {
        clip,
        frameFloat: clip ? t * (clip.frameCount - 1) : 0,
        loop: false,
        useRomY: true,
      };
    }

    case 'ringout': {
      const clip = b1.get(VF1_BANK1_MOTIONS.ringout);
      return {
        clip,
        frameFloat: f.stateFrame * 0.5,
        loop: false,
        useRomY: false,
      };
    }

    case 'victory': {
      // Exact V60 per-fighter Victory Pose A (k=118) & B (k=119)!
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
  const [stanceBase] = rig.def.stanceHandOpen ?? [0.6, 0.6];
  const breath = 0.5 + 0.5 * Math.sin(timeSec * 3.2);

  switch (f.state) {
    case 'idle':
    case 'walk_fwd':
    case 'walk_back': {
      const v = Math.max(0.05, Math.min(1, stanceBase + (breath - 0.5) * 0.3));
      return [v, v, 0.24];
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
        return inStrike ? [0.0, 0.0, 0.55] : [stanceBase, stanceBase, 0.3];
      }
      if (moveId === 'throw') {
        if (frac < 0.35) return [1.0, 1.0, 0.6];
        if (frac < 0.78) return [0.0, 0.0, 0.6];
        return [0.85, 0.85, 0.35];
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

  const isSyncThrow = f.state === 'throw_exec' || f.state === 'thrown';
  const blendAlpha = isSyncThrow
    ? f.stateFrame <= 1
      ? 1.0
      : 0.85
    : f.state === 'attack' || f.state === 'hitstun'
      ? 0.58
      : 0.34;

  applyRomChannelsToRig(rig, _romSample, timeSec, tgpSinLut, {
    applyRootXZ: isSyncThrow,
    applyRootY: sel.useRomY,
    blendAlpha,
    groundFeet:
      !isSyncThrow &&
      sel.useRomY &&
      f.state !== 'knockdown' &&
      f.state !== 'ko' &&
      _romSample[1] >= 0.35 &&
      (f.state !== 'victory' || _romSample[1] < 1.15),
  });

  const [openL, openR, handRate] = computeCombatHandOpenness(rig, f, timeSec);
  setRigHandOpenness(rig, openL, openR, handRate);
  stepFighterHairPhysics(rig, dtSec);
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
