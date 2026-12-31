import * as THREE from 'three';
import { decodeModel1Object, type PolyCatalog, type PolyObjectMeta } from './polyParser';
import type { Model1RomSet } from './romLoader';
import type { Model1PalettePreset } from './palettes';
import {
  sampleRomMotionFrame,
  VF1_BANK1_MOTIONS,
  VF1_MOTION_CHANNELS,
  type DecodedRomMotion,
  type RomMotionCatalog,
} from './motionDecoder';
import {
  parseV60FaceDef,
  createV60FaceRigState,
  stepV60FaceRig,
  type V60FaceRigState,
} from './v60FaceRig';

export type FighterPoseMode = 'stance' | 'punch' | 'kick' | 'guard' | 'tpose';

export interface HairChainDef {
  /** Which skeleton joint anchors this chain (default 'head', or 'pelvis' for Akira's black belt!) */
  attachTo?: 'head' | 'pelvis';
  /** Attachment point in M2-style anchor space (X=left, Y=up, Z=forward) */
  anchor: [number, number, number];
  /** Initial pitch backward (radians) */
  basePitchX: number;
  /** Initial yaw (radians) */
  baseYawY?: number;
  /** ROM object indices (in Bank 0) chained sequentially from root to tip */
  objectIds: number[];
  /** Exact per-link step distances in meters from NEC V60 ROM hair table (overrides segSpacingScale when present!) */
  stepLengths?: number[];
  /** Spacing multiplier between consecutive links (default 0.88; smaller for compact overlapping ponytails) */
  segSpacingScale?: number;
  /** Uniform visual scale for each link mesh (default 1.0) */
  meshScale?: number;
  /** If true, hide this chain whenever headProp detaches (e.g. Kage's headband tails!) */
  detachWithHeadProp?: boolean;
  /** Optional RGB hex tint override when 2P shares a 1P sub-object (e.g. Akira 2P headband tail). */
  colorOverride?: number;
  /** Physical hair/cloth tuning (stiffness, damping, inertia) */
  stiffness?: number;
  damping?: number;
  inertia?: number;
  /** Upward-springing hair tuft (e.g. Jeffry's 3x ROM B0#89 dreadlock crest tufts) */
  springUp?: boolean;
}

export interface HandMorphDef {
  /** Bank 1 object index for Right hand closed fist (frame 0) */
  rightStart: number;
  /** Bank 1 object index for Left hand closed fist (frame 0) */
  leftStart: number;
  /** Total ROM morph frames per hand (16 or 32, closed fist -> open spread fingers) */
  frameCount: number;
  /** Override Model 1 chrome bit (for Dural metallic hands) */
  forceChrome?: boolean;
}

export interface HeadPropDef {
  /** ROM Bank 0 object index for rigid headwear (e.g. Pai Chan's Chinese cap #210) */
  objectId: number;
  /** Position in M2-style Head anchor space (X=left, Y=up, Z=forward) */
  pos: [number, number, number];
  /** Rotation [rx, ry, rz] in radians */
  rot: [number, number, number];
  /** Scale multiplier (Pai #210 is stored at 0.1x scale in ROM -> 10.0x!) */
  scale: number;
  /** Optional non-uniform scale [sx, sy, sz] (e.g. oval depth elongation on 1P Pai hat #210!) */
  scaleVec?: [number, number, number];
}

export interface FighterBlockDef {
  id: string;
  name: string;
  bankIndex: number;
  baseObjectIndex: number;
  defaultPaletteId: string;
  description: string;
  /** Optional fallback bank+object indices for any part scaled abnormally tiny in ROM (e.g. Pai hands) */
  partFallback?: Partial<Record<number, { bank: number; obj: number }>>;
  neckYScale?: number;
  headZOffset?: number;
  /** Rigid headwear attached to Head (e.g. Pai Chan's iconic blue Chinese hat #210) */
  headProp?: HeadPropDef;
  /** Secondary articulated hair / ponytail / braid / scarf chains attached to Head */
  hairChains?: HairChainDef[];
  /** Verified Sega Model 1 Bank 1 animated hand/finger morph sequences (closed fist -> spread fingers) */
  handMorphBank1?: HandMorphDef;
  /** Default fighting-stance finger openness [0=tight fist .. 1=open palm] */
  stanceHandOpen?: [number, number];
}

/**
 * Complete verified Virtua Fighter 1 (1993 Sega Model 1) ROM fighter roster!
 * Identified via true per-polygon RGB555 ROM colors (mpr-16090+91 -> epr-16082+83 @ 0x0d963c).
 * Every block follows the identical 16-object Model 1 humanoid part layout (+0..+15):
 *   +0/+1 Foot R/L, +2 marker, +3/+4 Shin R/L, +5 Head,
 *   +6/+7 UpperArm R/L, +8 Pelvis, +9/+10 Thigh R/L, +11 Torso,
 *   +12/+13 Hand R/L, +14/+15 Forearm R/L
 * Plus exact Bank 1 (mpr-16098+99) animated finger morphs matched by RGB555 palette indices!
 */
export const VF1_FIGHTER_BLOCKS: FighterBlockDef[] = [
  {
    id: 'akira',
    name: 'Akira Yuki (結城 晶)',
    bankIndex: 0,
    baseObjectIndex: 449,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #449–#464 + 白鉢巻(#465)・黒帯(#466–#467) — 八極拳',
    hairChains: [
      {
        attachTo: 'head',
        anchor: [0.016, 0.138, -0.106],
        basePitchX: 0.38,
        baseYawY: 0.24,
        objectIds: [465, 465, 465],
        stiffness: 13,
        damping: 1.75,
        inertia: 5.4,
      },
      {
        attachTo: 'head',
        anchor: [-0.016, 0.138, -0.106],
        basePitchX: 0.3,
        baseYawY: -0.24,
        objectIds: [465, 465, 465],
        stiffness: 14,
        damping: 1.85,
        inertia: 5.2,
      },
      {
        attachTo: 'pelvis',
        anchor: [0.03, -0.018, 0.116],
        basePitchX: -0.14,
        baseYawY: 0.18,
        objectIds: [466, 466, 466],
        stiffness: 14,
        damping: 1.85,
        inertia: 5.2,
      },
      {
        attachTo: 'pelvis',
        anchor: [-0.03, -0.018, 0.116],
        basePitchX: -0.1,
        baseYawY: -0.18,
        objectIds: [466, 467],
        stiffness: 15,
        damping: 1.9,
        inertia: 5.0,
      },
    ],
    handMorphBank1: { rightStart: 0, leftStart: 32, frameCount: 32 },
    stanceHandOpen: [0.75, 0.75],
  },
  {
    id: 'pai',
    name: 'Pai Chan (パイ・チェン)',
    bankIndex: 0,
    baseObjectIndex: 194,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #194–#209 + 帽子(#210) + 髪飾り房(#212–#221) — 燕青拳',
    partFallback: {
      12: { bank: 0, obj: 133 },
      13: { bank: 0, obj: 134 },
    },
    headProp: {
      // Exact V60 ROM 1:1 hat: while attached, faceRig B3#67 already renders Pai's exact 1:1 ROM hat!
      // B0#210 (0.1x scale in ROM -> exact uniform 10.0x!) is shown ONLY when knocked off (V60 0xFF8888)!
      objectId: 210,
      pos: [0, 0.180, -0.005],
      rot: [Math.PI, 0, 0],
      scale: 10.0,
    },
    hairChains: [
      {
        attachTo: 'head',
        anchor: [0.082, 0.115, -0.048],
        basePitchX: 0.22,
        baseYawY: 0.28,
        objectIds: [212, 214, 216, 218, 220],
        stiffness: 13,
        damping: 1.8,
        inertia: 5.2,
      },
      {
        attachTo: 'head',
        anchor: [-0.082, 0.115, -0.048],
        basePitchX: 0.22,
        baseYawY: -0.28,
        objectIds: [213, 215, 217, 219, 221],
        stiffness: 13,
        damping: 1.8,
        inertia: 5.2,
      },
    ],
    handMorphBank1: { rightStart: 598, leftStart: 614, frameCount: 16 },
    stanceHandOpen: [0.85, 0.85],
  },
  {
    id: 'lau',
    name: 'Lau Chan (ラウ・チェン)',
    bankIndex: 0,
    baseObjectIndex: 51,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #51–#66 + 辮髪チェーン(#67×5+#72) — 虎燕拳',
    hairChains: [
      {
        attachTo: 'head',
        // Anchored right at Lau Head #56's hairline root after stripping its rigid 3-ball rear stub (cx < -0.108)
        // so the ENTIRE braid swings fluidly from the very root (ROM 0x1aa68 uses B0#67 links + small yellow tip #72)!
        anchor: [0, 0.145, -0.105],
        basePitchX: 0.34,
        objectIds: [67, 67, 67, 67, 67, 72],
        segSpacingScale: 0.86,
        stiffness: 14,
        damping: 1.85,
        inertia: 5.2,
      },
    ],
    handMorphBank1: { rightStart: 0, leftStart: 32, frameCount: 32 },
    stanceHandOpen: [0.9, 0.9],
  },
  {
    id: 'wolf',
    name: 'Wolf Hawkfield (ウルフ)',
    bankIndex: 0,
    baseObjectIndex: 158,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #158–#173 + 後ろ髪(#176×2+#177) — プロレス',
    hairChains: [
      {
        attachTo: 'head',
        // Exact V60 ROM 0x1b1c0 3-link ponytail (#176, #176, #177) anchored right at Wolf Head #163's red hair-tie
        // after stripping its rigid static brown stub (cx < -0.108 && !isRedBand) so it swings from the very root!
        anchor: [0, 0.148, -0.106],
        basePitchX: 0.36,
        objectIds: [176, 176, 177],
        segSpacingScale: 0.92,
        meshScale: 1.05,
        stiffness: 16,
        damping: 2.0,
        inertia: 4.8,
      },
    ],
    handMorphBank1: { rightStart: 374, leftStart: 406, frameCount: 32 },
    stanceHandOpen: [0.75, 0.75],
  },
  {
    id: 'jeffry',
    name: 'Jeffry McWild (ジェフリー)',
    bankIndex: 0,
    baseObjectIndex: 73,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #73–#88 + ドレッド房(#89×3) — 褐色肌・髭・パンクラチオン',
    // Exact V60 ROM 0x1b262 / 0x1b288 / 0x1b2ae 3-tuft dynamic dreadlock crest (Bank 0 #89 x 3),
    // with static baked hair tufts stripped from B0#78 so hair is NOT doubled!
    hairChains: [
      {
        attachTo: 'head',
        anchor: [0, 0.152, -0.075],
        basePitchX: 2.05,
        objectIds: [89],
        meshScale: 0.8,
        springUp: true,
        stiffness: 42,
        damping: 0.84,
        inertia: 0.4,
      },
      {
        attachTo: 'head',
        anchor: [0, 0.207, -0.04],
        basePitchX: 2.48,
        objectIds: [89],
        meshScale: 0.8,
        springUp: true,
        stiffness: 44,
        damping: 0.84,
        inertia: 0.4,
      },
      {
        attachTo: 'head',
        anchor: [0, 0.242, -0.005],
        basePitchX: 2.86,
        objectIds: [89],
        meshScale: 0.8,
        springUp: true,
        stiffness: 46,
        damping: 0.84,
        inertia: 0.4,
      },
    ],
    handMorphBank1: { rightStart: 502, leftStart: 534, frameCount: 32 },
    stanceHandOpen: [0.2, 0.2],
  },
  {
    id: 'kage',
    name: 'Kage-Maru (影丸)',
    bankIndex: 0,
    baseObjectIndex: 90,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #90–#105 + 素顔頭部(#108) + 着脱額当て(#107) + 垂れ(#110–#120) — 葉隠流柔術',
    // Use bare head #108 (335p, no headband) + detachable metal headband #107 (102p) so it falls off on knockdown!
    partFallback: {
      5: { bank: 0, obj: 108 },
    },
    headProp: {
      // Exact vertex-diff alignment vs #95-#108: front metal plate at +Z=0.1225, vertical Y=0.160..0.194
      objectId: 107,
      pos: [0, 0.16, 0.108],
      rot: [Math.PI, 0, 0],
      scale: 0.85,
    },
    hairChains: [
      {
        attachTo: 'head',
        anchor: [0.022, 0.165, -0.118],
        basePitchX: 0.42,
        baseYawY: 0.22,
        objectIds: [110, 111, 112, 113, 114],
        detachWithHeadProp: true,
        stiffness: 11,
        damping: 1.55,
        inertia: 6.2,
      },
      {
        attachTo: 'head',
        anchor: [-0.022, 0.165, -0.118],
        basePitchX: 0.32,
        baseYawY: -0.22,
        objectIds: [116, 117, 118, 119, 120],
        detachWithHeadProp: true,
        stiffness: 12,
        damping: 1.65,
        inertia: 6.0,
      },
    ],
    handMorphBank1: { rightStart: 64, leftStart: 96, frameCount: 32 },
    stanceHandOpen: [0.8, 0.8],
  },
  {
    id: 'sarah',
    name: 'Sarah Bryant (サラ)',
    bankIndex: 0,
    baseObjectIndex: 121,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #121–#136 + ポニーテール(#137–#141×6節 V60 ROM準拠) — マーシャルアーツ',
    hairChains: [
      {
        attachTo: 'head',
        // 100% NEC V60 ROM-EXACT 6-link ponytail table (@0x1b35d: nLinks=6, total step length = 0.416m!):
        //   B0#137(0.050) -> #138(0.064) -> #139(0.074) -> #140(0.076) -> #140(0.076) -> #141(0.076)
        anchor: [0, 0.194, -0.112],
        basePitchX: 0.62,
        objectIds: [137, 138, 139, 140, 140, 141],
        stepLengths: [0.050, 0.064, 0.074, 0.076, 0.076, 0.076],
        meshScale: 0.96,
        stiffness: 11.0,
        damping: 0.89,
        inertia: 1.0,
      },
    ],
    handMorphBank1: { rightStart: 566, leftStart: 582, frameCount: 16 },
    stanceHandOpen: [0.55, 0.55],
  },
  {
    id: 'jacky',
    name: 'Jacky Bryant (ジャッキー)',
    bankIndex: 0,
    baseObjectIndex: 142,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #142–#157 — 逆立て金髪・黒タンクトップ・截拳道',
    handMorphBank1: { rightStart: 438, leftStart: 470, frameCount: 32 },
    stanceHandOpen: [0.35, 0.35],
  },
  {
    id: 'dural',
    name: 'Dural (デュラル)',
    bankIndex: 0,
    baseObjectIndex: 222,
    defaultPaletteId: 'dural-chrome',
    description: 'Bank 0 #222–#237 — 全身クローム金属シェーディング（bit 18 / 0x105）',
    handMorphBank1: { rightStart: 598, leftStart: 614, frameCount: 16, forceChrome: true },
    stanceHandOpen: [0.85, 0.85],
  },
  {
    id: 'akira-2p',
    name: 'Akira Yuki 2P (結城 晶 2P)',
    bankIndex: 0,
    baseObjectIndex: 468,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #468–#483 + 白鉢巻(B3#202)・赤黒リストバンド — 2P カラー衣装',
    hairChains: [
      {
        attachTo: 'head',
        anchor: [0.016, 0.138, -0.106],
        basePitchX: 0.38,
        baseYawY: 0.24,
        // Exact V60 72[R13] B3#202 2P Akira headband is WHITE (#ffffff) matching B0#465!
        objectIds: [465, 465, 465],
        stiffness: 13,
        damping: 1.75,
        inertia: 5.4,
      },
      {
        attachTo: 'head',
        anchor: [-0.016, 0.138, -0.106],
        basePitchX: 0.3,
        baseYawY: -0.24,
        objectIds: [465, 465, 465],
        stiffness: 14,
        damping: 1.85,
        inertia: 5.2,
      },
      {
        attachTo: 'pelvis',
        anchor: [0.03, -0.018, 0.116],
        basePitchX: -0.14,
        baseYawY: 0.18,
        objectIds: [466, 466, 466],
        stiffness: 14,
        damping: 1.85,
        inertia: 5.2,
      },
      {
        attachTo: 'pelvis',
        anchor: [-0.03, -0.018, 0.116],
        basePitchX: -0.1,
        baseYawY: -0.18,
        objectIds: [466, 467],
        stiffness: 15,
        damping: 1.9,
        inertia: 5.0,
      },
    ],
    handMorphBank1: { rightStart: 0, leftStart: 32, frameCount: 32 },
    stanceHandOpen: [0.75, 0.75],
  },
  {
    id: 'pai-2p',
    name: 'Pai Chan 2P (パイ・チェン 2P)',
    bankIndex: 0,
    baseObjectIndex: 365,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #365–#382 — 2P ピンク＆イエロー衣装 + 2P帽子(B3#182 / #368) + 髪飾り房',
    // Bank 0 2P Pai has real 2P hat (#368, 1.0x scale) and bare 2P head (#378, 0.1x scale -> auto 10x in buildMeshHolder!)
    partFallback: {
      3: { bank: 0, obj: 369 },
      4: { bank: 0, obj: 370 },
      5: { bank: 0, obj: 378 },
      6: { bank: 0, obj: 372 },
      7: { bank: 0, obj: 373 },
      8: { bank: 0, obj: 374 },
      9: { bank: 0, obj: 375 },
      10: { bank: 0, obj: 376 },
      11: { bank: 0, obj: 377 },
      12: { bank: 0, obj: 379 },
      13: { bank: 0, obj: 380 },
      14: { bank: 0, obj: 381 },
      15: { bank: 0, obj: 382 },
    },
    headProp: {
      // Exact V60 ROM 1:1 hat: while attached, faceRig B3#182 already renders 2P Pai's exact 1:1 ROM hat!
      // B0#368 (exact 1.0x scale in ROM!) is shown ONLY when knocked off (V60 0xFF8888)!
      objectId: 368,
      pos: [0, 0.180, -0.005],
      rot: [Math.PI, 0, 0],
      scale: 1.0,
    },
    hairChains: [
      {
        attachTo: 'head',
        anchor: [0.082, 0.115, -0.048],
        basePitchX: 0.22,
        baseYawY: 0.28,
        objectIds: [212, 214, 216, 218, 220],
        stiffness: 13,
        damping: 1.8,
        inertia: 5.2,
      },
      {
        attachTo: 'head',
        anchor: [-0.082, 0.115, -0.048],
        basePitchX: 0.22,
        baseYawY: -0.28,
        objectIds: [213, 215, 217, 219, 221],
        stiffness: 13,
        damping: 1.8,
        inertia: 5.2,
      },
    ],
    handMorphBank1: { rightStart: 598, leftStart: 614, frameCount: 16 },
    stanceHandOpen: [0.85, 0.85],
  },
  {
    id: 'lau-2p',
    name: 'Lau Chan 2P (ラウ・チェン 2P)',
    bankIndex: 0,
    baseObjectIndex: 383,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #383–#398 — 2P ゴールド＆ブラック衣装 + 辮髪チェーン',
    hairChains: [
      {
        attachTo: 'head',
        anchor: [0, 0.145, -0.105],
        basePitchX: 0.34,
        objectIds: [67, 67, 67, 67, 67, 72],
        segSpacingScale: 0.86,
        stiffness: 14,
        damping: 1.85,
        inertia: 5.2,
      },
    ],
    handMorphBank1: { rightStart: 0, leftStart: 32, frameCount: 32 },
    stanceHandOpen: [0.9, 0.9],
  },
  {
    id: 'wolf-2p',
    name: 'Wolf Hawkfield 2P (ウルフ 2P)',
    bankIndex: 0,
    baseObjectIndex: 270,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #270–#285 — 2P ブラック＆シルバー衣装 + 後ろ髪',
    hairChains: [
      {
        attachTo: 'head',
        anchor: [0, 0.148, -0.106],
        basePitchX: 0.36,
        objectIds: [176, 176, 177],
        segSpacingScale: 0.92,
        meshScale: 1.05,
        stiffness: 16,
        damping: 2.0,
        inertia: 4.8,
      },
    ],
    handMorphBank1: { rightStart: 374, leftStart: 406, frameCount: 32 },
    stanceHandOpen: [0.75, 0.75],
  },
  {
    id: 'jeffry-2p',
    name: 'Jeffry McWild 2P (ジェフリー 2P)',
    bankIndex: 0,
    baseObjectIndex: 302,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #302–#317 — 2P ダークグリーンパンツ衣装 + ドレッド房',
    hairChains: [
      {
        attachTo: 'head',
        anchor: [0, 0.152, -0.075],
        basePitchX: 2.05,
        objectIds: [89],
        meshScale: 0.8,
        springUp: true,
        stiffness: 42,
        damping: 0.84,
        inertia: 0.4,
      },
      {
        attachTo: 'head',
        anchor: [0, 0.207, -0.04],
        basePitchX: 2.48,
        objectIds: [89],
        meshScale: 0.8,
        springUp: true,
        stiffness: 44,
        damping: 0.84,
        inertia: 0.4,
      },
      {
        attachTo: 'head',
        anchor: [0, 0.242, -0.005],
        basePitchX: 2.86,
        objectIds: [89],
        meshScale: 0.8,
        springUp: true,
        stiffness: 46,
        damping: 0.84,
        inertia: 0.4,
      },
    ],
    handMorphBank1: { rightStart: 502, leftStart: 534, frameCount: 32 },
    stanceHandOpen: [0.2, 0.2],
  },
  {
    id: 'kage-2p',
    name: 'Kage-Maru 2P (影丸 2P)',
    bankIndex: 0,
    baseObjectIndex: 334,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #334–#364 + 黒頭巾(B3#125)・漆黒忍装束 + 着脱額当て(#337) + 黒垂れ(#353–#363)',
    // Bank 0 2P Kage has inserted headband (#337) and bare head (#347)!
    partFallback: {
      3: { bank: 0, obj: 338 },
      4: { bank: 0, obj: 339 },
      5: { bank: 0, obj: 347 },
      6: { bank: 0, obj: 341 },
      7: { bank: 0, obj: 342 },
      8: { bank: 0, obj: 343 },
      9: { bank: 0, obj: 344 },
      10: { bank: 0, obj: 345 },
      11: { bank: 0, obj: 346 },
      12: { bank: 0, obj: 348 },
      13: { bank: 0, obj: 349 },
      14: { bank: 0, obj: 350 },
      15: { bank: 0, obj: 351 },
    },
    headProp: {
      // Bank 0 #337 (Kage 2P metal headband) is stored at 0.1x scale in ROM (10.00x ratio vs 1P #107 -> 8.5)!
      objectId: 337,
      pos: [0, 0.16, 0.108],
      rot: [Math.PI, 0, 0],
      scale: 8.5,
    },
    hairChains: [
      {
        attachTo: 'head',
        anchor: [0.022, 0.165, -0.118],
        basePitchX: 0.42,
        baseYawY: 0.22,
        // B0#352 is #ffff00 yellow (off-by-1!); real 2P Kage black headband tails are B0#353..#357 (#000000)!
        objectIds: [353, 354, 355, 356, 357],
        detachWithHeadProp: true,
        stiffness: 11,
        damping: 1.55,
        inertia: 6.2,
      },
      {
        attachTo: 'head',
        anchor: [-0.022, 0.165, -0.118],
        basePitchX: 0.32,
        baseYawY: -0.22,
        // Twin real 2P Kage black headband tails: B0#359..#363 (#000000)!
        objectIds: [359, 360, 361, 362, 363],
        detachWithHeadProp: true,
        stiffness: 12,
        damping: 1.65,
        inertia: 6.0,
      },
    ],
    handMorphBank1: { rightStart: 64, leftStart: 96, frameCount: 32 },
    stanceHandOpen: [0.8, 0.8],
  },
  {
    id: 'sarah-2p',
    name: 'Sarah Bryant 2P (サラ 2P)',
    bankIndex: 0,
    baseObjectIndex: 318,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #318–#333 — 2P ダークネイビー＆ブラック衣装 + ポニーテール(6節 V60 ROM準拠)',
    hairChains: [
      {
        attachTo: 'head',
        anchor: [0, 0.194, -0.112],
        basePitchX: 0.62,
        objectIds: [137, 138, 139, 140, 140, 141],
        stepLengths: [0.050, 0.064, 0.074, 0.076, 0.076, 0.076],
        meshScale: 0.96,
        stiffness: 11.0,
        damping: 0.89,
        inertia: 1.0,
      },
    ],
    handMorphBank1: { rightStart: 566, leftStart: 582, frameCount: 16 },
    stanceHandOpen: [0.55, 0.55],
  },
  {
    id: 'jacky-2p',
    name: 'Jacky Bryant 2P (ジャッキー 2P)',
    bankIndex: 0,
    baseObjectIndex: 286,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #286–#301 — 2P ダーククリムゾン衣装',
    handMorphBank1: { rightStart: 438, leftStart: 470, frameCount: 32 },
    stanceHandOpen: [0.35, 0.35],
  },
  {
    id: 'dural-2p',
    name: 'Dural 2P (デュラル 2P)',
    bankIndex: 0,
    baseObjectIndex: 222,
    defaultPaletteId: 'dural-2p-chrome',
    description: 'Bank 0 #222–#237 — 2P ライトクローム金属シェーディング（同キャラ対戦用）',
    handMorphBank1: { rightStart: 598, leftStart: 614, frameCount: 16, forceChrome: true },
    stanceHandOpen: [0.85, 0.85],
  },
  {
    id: 'siba-unused',
    name: '[未実装] Siba (シバ・アラビア拳法)',
    bankIndex: 0,
    baseObjectIndex: 178,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 0 #178–#193 — 開発終盤でアキラと差し替えられた幻のボツキャラ',
    handMorphBank1: { rightStart: 310, leftStart: 342, frameCount: 32 },
    stanceHandOpen: [0.55, 0.45],
  },
  {
    id: 'beta-b1-278',
    name: '[試作] Beta Fighter A (Bank 1 #278)',
    bankIndex: 1,
    baseObjectIndex: 278,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 1 #278–#293 — ROM内に残存する試作モデルA',
    handMorphBank1: { rightStart: 0, leftStart: 32, frameCount: 32 },
    stanceHandOpen: [0.5, 0.5],
  },
  {
    id: 'beta-b1-294',
    name: '[試作] Beta Fighter B (Bank 1 #294)',
    bankIndex: 1,
    baseObjectIndex: 294,
    defaultPaletteId: 'vf1-arcade',
    description: 'Bank 1 #294–#309 — 胸傷のある試作モデルB',
    handMorphBank1: { rightStart: 0, leftStart: 32, frameCount: 32 },
    stanceHandOpen: [0.5, 0.5],
  },
];

export interface HairPhysicsLink {
  node: THREE.Group;
  parentNode: THREE.Object3D;
  /** Root anchor group (headHairAnchor or pelvisBeltAnchor) for natural rest orientation */
  anchorNode: THREE.Object3D;
  attachTo: 'head' | 'pelvis';
  detachWithHeadProp: boolean;
  basePitchX: number;
  baseYawY: number;
  linkIndex: number;
  chainId: number;
  /** Exact ROM segment length in meters */
  segLen: number;
  /** Natural rest direction in anchorNode space (unit vector) */
  restDirLocal: THREE.Vector3;
  /** World-space Verlet particle tip position & previous position */
  tipWorld: THREE.Vector3;
  prevTipWorld: THREE.Vector3;
  hasVerletInit: boolean;
  /** Legacy fields kept for compatibility */
  angleX: number;
  angleZ: number;
  velX: number;
  velZ: number;
  stiffness: number;
  damping: number;
  inertia: number;
  springUp: boolean;
}

export interface HandMorphSlot {
  holders: THREE.Group[];
  activeIdx: number;
  currentOpen: number;
}

export interface HeadPropState {
  mesh: THREE.Group;
  restParent: THREE.Group;
  restPos: THREE.Vector3;
  restRot: THREE.Euler;
  restScale: number;
  restScaleVec: THREE.Vector3;
  detached: boolean;
  worldPos: THREE.Vector3;
  worldVel: THREE.Vector3;
  angVel: THREE.Vector3;
  settled: boolean;
}

export interface FighterRig {
  def: FighterBlockDef;
  root: THREE.Group;
  /** Sega Model 1 motion root (Ry(PI) aligns ROM -Z forward to game +Z forward) */
  motionRoot: THREE.Group;
  /** Waist/root transform driven directly by ROM ch0..5 */
  rootPose: THREE.Group;
  joints: {
    pelvis: THREE.Group;
    torso: THREE.Group;
    head: THREE.Group;
    shoulderL: THREE.Group;
    elbowL: THREE.Group;
    wristL: THREE.Group;
    shoulderR: THREE.Group;
    elbowR: THREE.Group;
    wristR: THREE.Group;
    hipL: THREE.Group;
    kneeL: THREE.Group;
    ankleL: THREE.Group;
    hipR: THREE.Group;
    kneeR: THREE.Group;
    ankleR: THREE.Group;
  };
  /** Detachable headwear (e.g. Pai Chan's Bank 0 #210 blue Chinese cap that flies off when hit!) */
  headProp: HeadPropState | null;
  hairLinks: HairPhysicsLink[];
  hairPhysics: {
    prevHeadPos: THREE.Vector3;
    prevHeadVel: THREE.Vector3;
    prevHeadForward: THREE.Vector3;
    prevPelvisPos: THREE.Vector3;
    prevPelvisVel: THREE.Vector3;
    prevPelvisForward: THREE.Vector3;
    initialized: boolean;
  };
  /** Pre-decoded Bank 1 ROM animated hand morph slots (Left & Right) */
  handMorphL: HandMorphSlot | null;
  handMorphR: HandMorphSlot | null;
  /** Authentic V60 0xFF06AC / 0xFF06FF 9-part animated ROM facial expression rig (eyes, eyebrows, mouth!) */
  faceRig: V60FaceRigState | null;
  /** Reference waist height (meters) for proportional RootY scaling across fighters */
  basePelvisY: number;
  /** True when joint offsets were loaded 1:1 from NEC V60 ROM 0[R13] (0xFD2E8F -> TGP @ 0xFEAC62) */
  useRomSkeleton: boolean;
  /** Sole depth below ankle joint (meters) for floor contact alignment */
  footSoleDepth: number;
  /** Smooth true SO(3) Quaternion cross-fade state for all 12 3-DOF joints + 4 hinges + root XYZ */
  blendChannels: Float32Array;
  blendQuats: THREE.Quaternion[];
  hasBlendInit: boolean;
  totalTriangles: number;
  partCount: number;
  geometries: THREE.BufferGeometry[];
  wireMeshes: THREE.Mesh[];
  shadowMeshes: THREE.Mesh[];
  normalLines: THREE.LineSegments[];
  dispose: () => void;
}

const MAX_HAND_MORPH_STEPS = 32; // Decode ALL 16 or 32 real Bank 1 ROM keyframes per hand (ZERO decimation — 1:1 smooth fingers!)

/**
 * Exact NEC V60 Master Character Table (0xFD2E8F) slot mapping for 1P/2P fighters.
 * Each slot points to R13, whose 0[R13] pointer holds the exact 15-bone 3D skeleton
 * offset table (15 × 3 IEEE-754 float32 = 180 bytes) uploaded verbatim to Sega Model 1 TGP
 * hardware at 0xFEAC5B..0xFEAC7A:
 *   [0] torso     [1] head       [2] shoulderL  [3] elbowL   [4] wristL
 *   [5] shoulderR [6] elbowR     [7] wristR     [8] pelvis   [9] hipL
 *   [10] kneeL    [11] ankleL    [12] hipR      [13] kneeR   [14] ankleR
 */
const V60_CHAR_SLOT_BY_ID: Record<string, number> = {
  lau: 0,
  jacky: 1,
  kage: 2,
  'siba-unused': 3,
  wolf: 4,
  dural: 5,
  sarah: 6,
  pai: 7,
  jeffry: 8,
  akira: 11,
  'lau-2p': 12,
  'jacky-2p': 13,
  'kage-2p': 14,
  'wolf-2p': 16,
  'dural-2p': 5,
  'sarah-2p': 17,
  'pai-2p': 18,
  'jeffry-2p': 19,
  'akira-2p': 22,
};

const V60_ROM_BASE = 0xfc0000;
const V60_CHAR_TABLE_ADDR = 0xfd2e8f;

/**
 * Parse the authentic 1993 NEC V60 ROM 15-bone 3D skeleton offset table (0[R13]) directly
 * from `romSet.mainCpuRom` (`epr-16080.4 + epr-16081.5`).
 * Returns 15 `[x, y, z]` meter vectors in native Model 1 bone space, or `null` if unavailable.
 */
export function parseV60SkeletonOffsets(
  romSet: Model1RomSet,
  fighterId: string
): [number, number, number][] | null {
  const slot = V60_CHAR_SLOT_BY_ID[fighterId];
  if (slot === undefined) return null;
  const cpu = romSet.mainCpuRom;
  if (!cpu || cpu.byteLength < 0x40000) return null;

  const dv = new DataView(cpu.buffer, cpu.byteOffset, cpu.byteLength);
  const readU32 = (addr: number): number => {
    const off = addr - V60_ROM_BASE;
    if (off < 0 || off + 4 > cpu.byteLength) return 0;
    return dv.getUint32(off, true);
  };

  const r13 = readU32(V60_CHAR_TABLE_ADDR + slot * 4);
  if (r13 < V60_ROM_BASE) return null;
  const skelPtr = readU32(r13);
  const skelOff = skelPtr - V60_ROM_BASE;
  if (skelOff < 0 || skelOff + 15 * 12 > cpu.byteLength) return null;

  const bones: [number, number, number][] = [];
  for (let i = 0; i < 15; i++) {
    const o = skelOff + i * 12;
    const x = dv.getFloat32(o, true);
    const y = dv.getFloat32(o + 4, true);
    const z = dv.getFloat32(o + 8, true);
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return null;
    if (Math.abs(x) > 2.0 || Math.abs(y) > 2.0 || Math.abs(z) > 2.0) return null;
    bones.push([x, y, z]);
  }
  return bones;
}

/**
 * Assemble a complete 15-part Sega Model 1 fighter in the EXACT native AM2 skeletal
 * coordinate convention proved from mpr-16088+89 & epr-16082+83:
 *
 *   R_root(ch3, ch4, ch5)     = Ry(ch4) · Rx(ch3) · Rz(ch5)       (order 'YXZ')
 *   R_joint(c0, c1, c2)       = Rx(c0)  · Rz(-c2) · Ry(c1)        (order 'XZY')
 *   R_ankle(c0, c1, c2)       = Rx(c0)  · Ry(-c2) · Rz(c1)        (order 'XYZ' — flexion on Rz!)
 *   R_hinge(elbow / knee)     = Rz(-angle)
 *
 *   Every decoded bone (+3,+4,+6,+7,+8,+9,+10,+11,+12,+13,+14,+15) uses exact Rx(PI) at (0,0,0)
 *   to restore Model 1 native bone space (+X along bone, waist at Pelvis/Torso X=0).
 */
export function buildFighterRig(
  romSet: Model1RomSet,
  catalog: PolyCatalog,
  def: FighterBlockDef,
  palette: Model1PalettePreset,
  mainMaterial: THREE.Material,
  shadowMaterial: THREE.Material,
  wireMaterial: THREE.Material,
  normalMaterial: THREE.Material,
  showWire: boolean,
  showShadow: boolean,
  showNormals: boolean
): FighterRig {
  const bankObjs = catalog.byBank[def.bankIndex];
  const base = def.baseObjectIndex;

  const geometries: THREE.BufferGeometry[] = [];
  const wireMeshes: THREE.Mesh[] = [];
  const shadowMeshes: THREE.Mesh[] = [];
  const normalLines: THREE.LineSegments[] = [];
  let totalTriangles = 0;
  let partCount = 0;

  const getPart = (offset: number): { bankIdx: number; meta: PolyObjectMeta } | null => {
    const fb = def.partFallback?.[offset];
    if (fb) {
      const m = catalog.byBank[fb.bank]?.[fb.obj];
      if (m) return { bankIdx: fb.bank, meta: m };
    }
    const idx = base + offset;
    const m = idx >= 0 && idx < bankObjs.length ? bankObjs[idx] : null;
    return m ? { bankIdx: def.bankIndex, meta: m } : null;
  };

  const romColorSrc = {
    polyColorIndices: romSet.polyColorIndices,
    romPaletteRgb555: romSet.romPaletteRgb555,
    useTrueRomColors: palette.id !== 'material-debug',
  };

  const buildMeshHolder = (
    bankIdx: number,
    meta: PolyObjectMeta,
    rotX: number,
    rotY: number,
    rotZ: number,
    posX = 0,
    posY = 0,
    posZ = 0,
    countStats = true,
    forceChrome = false,
    vertexScale = 1.0
  ): THREE.Group => {
    const partBank = romSet.polyBanks[bankIdx];
    const decoded = decodeModel1Object(partBank, meta, palette, romColorSrc);
    if (vertexScale !== 1.0) {
      const posAttr = decoded.geometry.getAttribute('position') as THREE.BufferAttribute;
      if (posAttr) {
        for (let i = 0; i < posAttr.count; i++) {
          posAttr.setXYZ(
            i,
            posAttr.getX(i) * vertexScale,
            posAttr.getY(i) * vertexScale,
            posAttr.getZ(i) * vertexScale
          );
        }
        posAttr.needsUpdate = true;
        decoded.geometry.computeBoundingBox();
        decoded.geometry.computeBoundingSphere();
      }
      const nPosAttr = decoded.normalLines.getAttribute('position') as THREE.BufferAttribute;
      if (nPosAttr) {
        for (let i = 0; i < nPosAttr.count; i++) {
          nPosAttr.setXYZ(
            i,
            nPosAttr.getX(i) * vertexScale,
            nPosAttr.getY(i) * vertexScale,
            nPosAttr.getZ(i) * vertexScale
          );
        }
        nPosAttr.needsUpdate = true;
      }
    }
    if (forceChrome) {
      const flags = decoded.geometry.getAttribute('aM1Flags') as THREE.BufferAttribute;
      const cols = decoded.geometry.getAttribute('color') as THREE.BufferAttribute;
      if (flags && cols) {
        for (let i = 0; i < flags.count; i++) {
          flags.setY(i, 1.0);
          cols.setXYZ(i, 0.96, 0.98, 1.0);
        }
        flags.needsUpdate = true;
        cols.needsUpdate = true;
      }
    }
    // Strip static/immobile fallback rear hair stubs baked into Bank 0 heads so articulated Verlet
    // chains swing cleanly from the hairline root with zero rigid upper half or doubled hair:
    //   - Sarah  Head #126: blonde rear stub (cx < -0.115 && !isBlueTie)
    //   - Lau    Head #56 : 3-ball rigid black braid stub (cx < -0.108)
    //   - Wolf   Head #163: rigid brown ponytail stub behind red tie (cx < -0.112)
    //   - Jeffry Head #78 : 2 static baked hair tufts (tris[380..727] & tris[1099..1834]), replaced by 3x dynamic B0#89!
    const isSarahStub =
      (def.id === 'sarah' && bankIdx === 0 && meta.objectIndex === 126) ||
      (def.id === 'sarah-2p' && bankIdx === 0 && meta.objectIndex === 323);
    const isLauStub =
      (def.id === 'lau' && bankIdx === 0 && meta.objectIndex === 56) ||
      (def.id === 'lau-2p' && bankIdx === 0 && meta.objectIndex === 388);
    const isWolfStub =
      (def.id === 'wolf' && bankIdx === 0 && meta.objectIndex === 163) ||
      (def.id === 'wolf-2p' && bankIdx === 0 && meta.objectIndex === 275);
    const isJeffryStub = def.id === 'jeffry' && bankIdx === 0 && meta.objectIndex === 78;
    // 2P Pai Head #378 has 2 static baked black pigtails (tris[740..1146], |Y|>0.098 or Z<0.095) in addition to
    // the 2 dynamic Verlet pigtail chains [212..220] & [213..221] — strip the baked ones so she has ONLY 2 swinging pigtails!
    const isPai2pStub = def.id === 'pai-2p' && bankIdx === 0 && meta.objectIndex === 378;
    if (isSarahStub || isLauStub || isWolfStub || isJeffryStub || isPai2pStub) {
      const geo = decoded.geometry;
      const posAttr = geo.getAttribute('position') as THREE.BufferAttribute;
      const normAttr = geo.getAttribute('normal') as THREE.BufferAttribute | undefined;
      const colAttr = geo.getAttribute('color') as THREE.BufferAttribute | undefined;
      const flagAttr = geo.getAttribute('aM1Flags') as THREE.BufferAttribute | undefined;
      if (posAttr && colAttr) {
        const triCount = Math.floor(posAttr.count / 3);
        const keepTris: number[] = [];
        for (let t = 0; t < triCount; t++) {
          const i0 = t * 3;
          const cx = (posAttr.getX(i0) + posAttr.getX(i0 + 1) + posAttr.getX(i0 + 2)) / 3;
          if (isSarahStub) {
            let isBlueTie = false;
            for (let k = 0; k < 3; k++) {
              const idx = i0 + k;
              if (colAttr.getZ(idx) > 0.7 && colAttr.getX(idx) < 0.65) isBlueTie = true;
            }
            if (cx < -0.115 && !isBlueTie) continue;
          } else if (isLauStub) {
            if (cx < -0.108) continue;
          } else if (isWolfStub) {
            // Wolf's reddish-brown hair shares high R with his red hair-tie; his red tie sits at cx >= -0.112
            // while the entire rigid brown ponytail stub sits strictly behind cx < -0.112!
            if (cx < -0.112) continue;
          } else if (isJeffryStub) {
            // Exact contiguous static tuft triangle blocks in Jeffry B0#78 (preserves smooth closed skull dome!)
            if ((t >= 380 && t <= 727) || t >= 1099) continue;
          } else if (isPai2pStub) {
            // Exact baked static pigtails on 2P Pai Head #378 (tris[740..1146], independent of RGB555 color!):
            // Face/ears end at t=699 and neck starts at t=1150; everything in tris[740..1146] extending past
            // the clean skull/bun silhouette (|cy|>0.095 or cz<0.095 or cx<-0.085) is the 2 baked pigtails!
            if (t >= 740 && t <= 1146) {
              const cy = (posAttr.getY(i0) + posAttr.getY(i0 + 1) + posAttr.getY(i0 + 2)) / 3;
              const cz = (posAttr.getZ(i0) + posAttr.getZ(i0 + 1) + posAttr.getZ(i0 + 2)) / 3;
              if (Math.abs(cy) > 0.095 || cz < 0.095 || cx < -0.085) continue;
            }
          }
          keepTris.push(t);
        }
        if (keepTris.length < triCount) {
          const nv = keepTris.length * 3;
          const newPos = new Float32Array(nv * 3);
          const newNorm = normAttr ? new Float32Array(nv * 3) : null;
          const newCol = new Float32Array(nv * 3);
          const newFlag = flagAttr ? new Float32Array(nv * flagAttr.itemSize) : null;
          const fSize = flagAttr ? flagAttr.itemSize : 0;
          for (let ti = 0; ti < keepTris.length; ti++) {
            const srcBase = keepTris[ti] * 3;
            const dstBase = ti * 3;
            for (let k = 0; k < 3; k++) {
              const s = srcBase + k;
              const d = dstBase + k;
              newPos[d * 3] = posAttr.getX(s);
              newPos[d * 3 + 1] = posAttr.getY(s);
              newPos[d * 3 + 2] = posAttr.getZ(s);
              if (newNorm && normAttr) {
                newNorm[d * 3] = normAttr.getX(s);
                newNorm[d * 3 + 1] = normAttr.getY(s);
                newNorm[d * 3 + 2] = normAttr.getZ(s);
              }
              newCol[d * 3] = colAttr.getX(s);
              newCol[d * 3 + 1] = colAttr.getY(s);
              newCol[d * 3 + 2] = colAttr.getZ(s);
              if (newFlag && flagAttr) {
                for (let c = 0; c < fSize; c++) {
                  newFlag[d * fSize + c] = flagAttr.array[s * fSize + c];
                }
              }
            }
          }
          geo.setAttribute('position', new THREE.BufferAttribute(newPos, 3));
          if (newNorm) geo.setAttribute('normal', new THREE.BufferAttribute(newNorm, 3));
          geo.setAttribute('color', new THREE.BufferAttribute(newCol, 3));
          if (newFlag) geo.setAttribute('aM1Flags', new THREE.BufferAttribute(newFlag, fSize));
          geo.computeBoundingSphere();
        }
      }
    }
    geometries.push(decoded.geometry, decoded.normalLines);
    if (countStats) {
      totalTriangles += decoded.emittedTriangles;
      partCount++;
    }

    const holder = new THREE.Group();
    holder.position.set(posX, posY, posZ);
    holder.rotation.set(rotX, rotY, rotZ);

    const mesh = new THREE.Mesh(decoded.geometry, mainMaterial);
    mesh.frustumCulled = false;
    holder.add(mesh);

    const wire = new THREE.Mesh(decoded.geometry, wireMaterial);
    wire.visible = showWire;
    wire.frustumCulled = false;
    wire.matrixAutoUpdate = false;
    holder.add(wire);
    wireMeshes.push(wire);

    const shadow = new THREE.Mesh(decoded.geometry, shadowMaterial);
    shadow.visible = showShadow;
    shadow.frustumCulled = false;
    holder.add(shadow);
    shadowMeshes.push(shadow);

    const nlines = new THREE.LineSegments(decoded.normalLines, normalMaterial);
    nlines.visible = showNormals;
    nlines.frustumCulled = false;
    nlines.matrixAutoUpdate = false;
    holder.add(nlines);
    normalLines.push(nlines);

    return holder;
  };

  const attachPart = (
    parent: THREE.Group,
    offset: number,
    rotX: number,
    rotY: number,
    rotZ: number,
    posX = 0,
    posY = 0,
    posZ = 0
  ): PolyObjectMeta | null => {
    const entry = getPart(offset);
    if (!entry) return null;
    // PROVED FROM BANK 0 ROM: All 7 non-Akira 2P heads (#378 Pai, #388 Lau, #275 Wolf, #307 Jeffry,
    // #347 Kage, #323 Sarah, #291 Jacky) are stored at exact 0.1x scale (maxDim ~ 0.028..0.042m vs 0.28..0.42m)!
    // Use Jacky 1P's real blonde head (#147) for jacky-2p (B0#291 is mismatched/10x-scaled)
    if (offset === 5 && def.id === 'jacky-2p' && catalog.byBank[0]?.[147]) {
      const realHead = catalog.byBank[0][147];
      const holder = buildMeshHolder(0, realHead, rotX, rotY, rotZ, posX, posY, posZ, true, false, 1.0);
      parent.add(holder);
      return realHead;
    }
    // Scale vertices by 10.0x BEFORE stub-stripping so every 2P head matches 1P proportion to 0.001m!
    const maxDim = Math.max(entry.meta.sizeX, entry.meta.sizeY, entry.meta.sizeZ);
    const vScale = offset === 5 && maxDim > 0 && maxDim < 0.08 ? 10.0 : 1.0;
    const holder = buildMeshHolder(
      entry.bankIdx,
      entry.meta,
      rotX,
      rotY,
      rotZ,
      posX,
      posY,
      posZ,
      true,
      false,
      vScale
    );
    parent.add(holder);
    return entry.meta;
  };

  /**
   * Build ALL real Bank 1 ROM animated finger morph frames (16 or 32 frames: closed fist -> spread open palm)
   * on a wrist joint, toggling visibility for zero runtime allocations & constant draw calls (1:1 ROM smoothness!).
   */
  const attachAnimatedHand = (
    wrist: THREE.Group,
    staticOffset: number,
    side: 'L' | 'R'
  ): HandMorphSlot | null => {
    const morphDef = def.handMorphBank1;
    const bank1Objs = catalog.byBank[1];
    if (morphDef && bank1Objs) {
      const startIdx = side === 'L' ? morphDef.leftStart : morphDef.rightStart;
      const totalSteps = Math.max(2, Math.min(MAX_HAND_MORPH_STEPS, morphDef.frameCount));
      const maxFrame = morphDef.frameCount - 1;
      const holders: THREE.Group[] = [];

      for (let s = 0; s < totalSteps; s++) {
        const frameOffset = Math.round((s / (totalSteps - 1)) * maxFrame);
        const meta = bank1Objs[startIdx + frameOffset];
        if (!meta) continue;
        const holder = buildMeshHolder(
          1,
          meta,
          Math.PI,
          0,
          0,
          0,
          0,
          0,
          s === 0, // Count triangles once since only 1 morph frame is visible at a time
          morphDef.forceChrome ?? false
        );
        holder.visible = s === 0;
        wrist.add(holder);
        holders.push(holder);
      }

      if (holders.length >= 2) {
        return { holders, activeIdx: 0, currentOpen: 0 };
      }
    }

    // Fallback to static Bank 0 hand if Bank 1 morph unavailable
    attachPart(wrist, staticOffset, Math.PI, 0, 0);
    return null;
  };

  // Exact 1:1 NEC V60 ROM 15-bone 3D skeleton offsets (0xFD2E8F -> 0[R13] -> TGP @ 0xFEAC62)
  // Fallback to Bank 0 bounding-box estimates ONLY for unused beta models not present in V60 table!
  const v60Bones = parseV60SkeletonOffsets(romSet, def.id);
  const useRomSkeleton = v60Bones !== null;

  const pelvisMeta = getPart(8)?.meta ?? null;
  const torsoMeta = getPart(11)?.meta ?? null;
  const thighMeta = getPart(9)?.meta ?? null;
  const shinMeta = getPart(3)?.meta ?? null;
  const footMeta = getPart(0)?.meta ?? null;
  const upperArmMeta = getPart(6)?.meta ?? null;
  const forearmMeta = getPart(14)?.meta ?? null;

  const fallbackHipDrop = pelvisMeta ? Math.max(0.11, pelvisMeta.maxX * 0.56) : 0.19;
  const fallbackTorsoTopY = torsoMeta ? torsoMeta.maxX : 0.39;
  const fallbackUaCapUp =
    upperArmMeta && upperArmMeta.minX < 0 && upperArmMeta.minX > -0.15
      ? upperArmMeta.minX
      : -0.075;
  const fallbackShoulderX = torsoMeta
    ? Math.max(
        fallbackTorsoTopY * 0.66,
        Math.min(fallbackTorsoTopY * 0.78, fallbackTorsoTopY * 0.92 + fallbackUaCapUp)
      )
    : 0.28;
  const fallbackShoulderHalfW = torsoMeta ? Math.max(0.14, torsoMeta.sizeZ * 0.44) : 0.185;
  const fallbackHipHalfW = pelvisMeta ? Math.max(0.085, pelvisMeta.sizeZ * 0.29) : 0.09;
  const fallbackThighLen = thighMeta ? Math.max(0.35, thighMeta.maxX * 0.90) : 0.39;
  const fallbackShinLen = shinMeta ? Math.max(0.38, shinMeta.maxX * 0.90) : 0.44;
  const fallbackFaCapUp =
    forearmMeta && forearmMeta.minX < 0 && forearmMeta.minX > -0.10
      ? forearmMeta.minX
      : -0.032;
  const fallbackUpperArmLen = upperArmMeta
    ? Math.max(0.22, Math.min(0.30, upperArmMeta.maxX + fallbackFaCapUp))
    : 0.26;
  const fallbackForearmLen = forearmMeta ? Math.max(0.18, forearmMeta.maxX * 0.88) : 0.21;

  const headOff: [number, number, number] = v60Bones
    ? v60Bones[1]
    : [fallbackTorsoTopY - 0.008, 0, 0];
  const shoulderLOff: [number, number, number] = v60Bones
    ? v60Bones[2]
    : [fallbackShoulderX, 0, -fallbackShoulderHalfW];
  const elbowLOff: [number, number, number] = v60Bones
    ? v60Bones[3]
    : [fallbackUpperArmLen, 0, 0];
  const wristLOff: [number, number, number] = v60Bones
    ? v60Bones[4]
    : [fallbackForearmLen, 0, 0];
  const shoulderROff: [number, number, number] = v60Bones
    ? v60Bones[5]
    : [fallbackShoulderX, 0, +fallbackShoulderHalfW];
  const elbowROff: [number, number, number] = v60Bones
    ? v60Bones[6]
    : [fallbackUpperArmLen, 0, 0];
  const wristROff: [number, number, number] = v60Bones
    ? v60Bones[7]
    : [fallbackForearmLen, 0, 0];
  const hipLOff: [number, number, number] = v60Bones
    ? v60Bones[9]
    : [fallbackHipDrop, 0, -fallbackHipHalfW];
  const kneeLOff: [number, number, number] = v60Bones
    ? v60Bones[10]
    : [fallbackThighLen, 0, 0];
  const ankleLOff: [number, number, number] = v60Bones
    ? v60Bones[11]
    : [fallbackShinLen, 0, 0];
  const hipROff: [number, number, number] = v60Bones
    ? v60Bones[12]
    : [fallbackHipDrop, 0, +fallbackHipHalfW];
  const kneeROff: [number, number, number] = v60Bones
    ? v60Bones[13]
    : [fallbackThighLen, 0, 0];
  const ankleROff: [number, number, number] = v60Bones
    ? v60Bones[14]
    : [fallbackShinLen, 0, 0];

  const footSoleDepth = footMeta ? Math.max(0.08, footMeta.maxY + 0.015) : 0.115;

  // Standing hip height (hipDrop + thigh + shin + sole): 1:1 ROM meters = 0.19 + 0.39 + 0.44 + sole
  const basePelvisY = hipLOff[0] + kneeLOff[0] + ankleLOff[0] + footSoleDepth;

  const root = new THREE.Group();

  // Model 1 motion space faces -Z; rotate 180° around Y so game world +Z is forward!
  const motionRoot = new THREE.Group();
  motionRoot.rotation.y = Math.PI;
  root.add(motionRoot);

  // Root waist transform driven by ROM ch0..5 (Euler order YXZ: Ry(ch4) · Rx(ch3) · Rz(ch5))
  const rootPose = new THREE.Group();
  rootPose.rotation.order = 'YXZ';
  rootPose.position.set(0, basePelvisY * 0.88, 0);
  motionRoot.add(rootPose);

  // Native Model 1 Foot orientation in motionRoot space:
  //   Decoded Foot (+0 Right / +1 Left) has +Y=SOLE, -Z=TOES, medial big toe on +X (+0) / -X (+1).
  //   Rotating by Rz(PI) gives -Y=SOLE (down), -Z=TOES (forward in motionRoot -> +Z forward in game!),
  //   and puts both big toes cleanly on the medial/inner side!
  const footMeshRotZ = Math.PI;

  // Native Hair anchor basis mapping M2 Head coords (+X=left, +Y=up, +Z=forward) -> Native Head (+X=forward, +Y=left, +Z=up)
  const mHairBasis = new THREE.Matrix4().makeBasis(
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0, 0, 1),
    new THREE.Vector3(1, 0, 0)
  );
  const eHairBasis = new THREE.Euler().setFromRotationMatrix(mHairBasis);

  // Native Pelvis belt anchor basis mapping (+X=left, +Y=up, +Z=forward) -> Native Pelvis (+X=down, +Y=front, +Z=right)
  const mPelvisBeltBasis = new THREE.Matrix4().makeBasis(
    new THREE.Vector3(0, 0, -1),
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, 1, 0)
  );
  const ePelvisBeltBasis = new THREE.Euler().setFromRotationMatrix(mPelvisBeltBasis);

  // === UPPER BODY SUBTREE (rootPose -> torso -> head, shoulderL, shoulderR) ===
  const torso = new THREE.Group();
  torso.rotation.order = 'XZY';
  rootPose.add(torso);
  // Decoded Torso (+11) has +X=UP (waist at 0, neck at maxX), +Y=FRONT, +Z=LEFT -> Rx(PI) gives native +X=UP, -Y=FRONT, +Z=RIGHT!
  attachPart(torso, 11, Math.PI, 0, 0, 0, 0, 0);

  // Head (+5) attached at exact V60 ROM 0[R13][1] offset along torso local frame
  const head = new THREE.Group();
  head.rotation.order = 'XZY';
  head.position.set(headOff[0], headOff[1], headOff[2]);
  torso.add(head);
  // Decoded Head (+5) already has +X=FACE, +Y=LEFT, +Z=UP = EXACT native Model 1 Head frame!
  attachPart(head, 5, 0, 0, 0, 0, 0, 0);
  const staticHeadHolder = (head.children[head.children.length - 1] as THREE.Group) ?? null;
  // For kage-2p, re-tint legacy Bank 0 #347 red hood polys (#ce0000) to true 2P black (#191919 from B3#125)
  // so even if his headband is knocked off and bare staticHead shows, his hood stays authentically BLACK!
  if (def.id === 'kage-2p' && staticHeadHolder) {
    staticHeadHolder.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.geometry) {
        const col = obj.geometry.getAttribute('color') as THREE.BufferAttribute | undefined;
        if (col) {
          for (let i = 0; i < col.count; i++) {
            if (col.getX(i) > 0.65 && col.getY(i) < 0.15 && col.getZ(i) < 0.15) {
              col.setXYZ(i, 0.10, 0.10, 0.10);
            }
          }
          col.needsUpdate = true;
        }
      }
    });
  }
  const v60FaceDef = parseV60FaceDef(romSet, catalog, def.id);
  const faceRig = v60FaceDef
    ? createV60FaceRigState(v60FaceDef, staticHeadHolder, head, (bIdx, meta) =>
        buildMeshHolder(bIdx, meta, 0, 0, 0, 0, 0, 0, false, false, 1.0)
      )
    : null;

  // Secondary articulated hair / ponytail / braid / headband / belt chains built after pelvis exists
  const hairLinks: HairPhysicsLink[] = [];
  const headHairAnchor = new THREE.Group();
  headHairAnchor.rotation.copy(eHairBasis);
  head.add(headHairAnchor);

  // Attach rigid ROM headwear if defined (e.g. Pai Chan's cap #210/#368, Kage's headband #107/#337)
  // When faceRig is active, Pai's 1:1 ROM hat (B3#67/#182) and Kage's metal headband (B3#55/#125)
  // are ALREADY built directly into facePart0 — keep headProp hidden until knocked off (V60 0xFF8888)!
  let headProp: HeadPropState | null = null;
  if (def.headProp) {
    const propMeta = catalog.byBank[0]?.[def.headProp.objectId];
    if (propMeta) {
      const holder = buildMeshHolder(
        0,
        propMeta,
        def.headProp.rot[0],
        def.headProp.rot[1],
        def.headProp.rot[2],
        def.headProp.pos[0],
        def.headProp.pos[1],
        def.headProp.pos[2],
        true,
        false
      );
      const sVec = def.headProp.scaleVec ?? [def.headProp.scale, def.headProp.scale, def.headProp.scale];
      holder.scale.set(sVec[0], sVec[1], sVec[2]);
      if (faceRig) {
        holder.visible = false;
      }
      headHairAnchor.add(holder);
      headProp = {
        mesh: holder,
        restParent: headHairAnchor,
        restPos: new THREE.Vector3(def.headProp.pos[0], def.headProp.pos[1], def.headProp.pos[2]),
        restRot: new THREE.Euler(def.headProp.rot[0], def.headProp.rot[1], def.headProp.rot[2]),
        restScale: def.headProp.scale,
        restScaleVec: new THREE.Vector3(sVec[0], sVec[1], sVec[2]),
        detached: false,
        worldPos: new THREE.Vector3(),
        worldVel: new THREE.Vector3(),
        angVel: new THREE.Vector3(),
        settled: false,
      };
    }
  }

  // LEFT ARM (ArmB, ch19..25): exact V60 ROM 0[R13][2..4] joint offsets
  const shoulderL = new THREE.Group();
  shoulderL.rotation.order = 'XZY';
  shoulderL.position.set(shoulderLOff[0], shoulderLOff[1], shoulderLOff[2]);
  torso.add(shoulderL);
  attachPart(shoulderL, 7, Math.PI, 0, 0);

  const elbowL = new THREE.Group();
  elbowL.position.set(elbowLOff[0], elbowLOff[1], elbowLOff[2]);
  shoulderL.add(elbowL);
  attachPart(elbowL, 15, Math.PI, 0, 0);

  const wristL = new THREE.Group();
  wristL.rotation.order = 'XZY';
  wristL.position.set(wristLOff[0], wristLOff[1], wristLOff[2]);
  elbowL.add(wristL);
  const handMorphL = attachAnimatedHand(wristL, 13, 'L');

  // RIGHT ARM (ArmA, ch12..18): exact V60 ROM 0[R13][5..7] joint offsets
  const shoulderR = new THREE.Group();
  shoulderR.rotation.order = 'XZY';
  shoulderR.position.set(shoulderROff[0], shoulderROff[1], shoulderROff[2]);
  torso.add(shoulderR);
  attachPart(shoulderR, 6, Math.PI, 0, 0);

  const elbowR = new THREE.Group();
  elbowR.position.set(elbowROff[0], elbowROff[1], elbowROff[2]);
  shoulderR.add(elbowR);
  attachPart(elbowR, 14, Math.PI, 0, 0);

  const wristR = new THREE.Group();
  wristR.rotation.order = 'XZY';
  wristR.position.set(wristROff[0], wristROff[1], wristROff[2]);
  elbowR.add(wristR);
  const handMorphR = attachAnimatedHand(wristR, 12, 'R');

  // === LOWER BODY SUBTREE (rootPose -> pelvis -> hipL, hipR) ===
  const pelvis = new THREE.Group();
  pelvis.rotation.order = 'XZY';
  rootPose.add(pelvis);
  // PROVED: Decoded Pelvis (+8) has +X=DOWN (waist/black-belt at X=0, crotch at +maxX) & -Y=FRONT (belt knot).
  // Exact Rx(PI) at (0,0,0) restores Model 1 native Pelvis (+X=DOWN, +Y=FRONT, +Z=RIGHT) seamlessly flush with Torso!
  attachPart(pelvis, 8, Math.PI, 0, 0, 0, 0, 0);

  const pelvisBeltAnchor = new THREE.Group();
  pelvisBeltAnchor.rotation.copy(ePelvisBeltBasis);
  pelvis.add(pelvisBeltAnchor);

  // Build ALL articulated secondary chains (ponytails, braids, headbands, scarves, AND Akira's black belt!)
  if (def.hairChains) {
    const bank0 = romSet.polyBanks[0];
    const bank0Objs = catalog.byBank[0];
    for (let chainIdx = 0; chainIdx < def.hairChains.length; chainIdx++) {
      const chain = def.hairChains[chainIdx];
      const attachTo = chain.attachTo ?? 'head';
      let parentNode: THREE.Group = attachTo === 'pelvis' ? pelvisBeltAnchor : headHairAnchor;

      for (let ci = 0; ci < chain.objectIds.length; ci++) {
        const objId = chain.objectIds[ci];
        const hMeta = bank0Objs[objId];
        if (!hMeta) continue;
        const decoded = decodeModel1Object(bank0, hMeta, palette, romColorSrc);
        geometries.push(decoded.geometry, decoded.normalLines);
        totalTriangles += decoded.emittedTriangles;
        partCount++;

        const linkPivot = new THREE.Group();
        linkPivot.rotation.order = 'YXZ';
        const basePitch = ci === 0 ? chain.basePitchX : 0.04;
        const baseYaw = ci === 0 ? (chain.baseYawY ?? 0) : 0;
        const spacingScale = chain.segSpacingScale ?? 0.88;
        const linkMeshScale = chain.meshScale ?? 1.0;
        if (ci === 0) {
          linkPivot.position.set(chain.anchor[0], chain.anchor[1], chain.anchor[2]);
          linkPivot.rotation.set(basePitch, baseYaw, 0);
        } else {
          const prevMeta = bank0Objs[chain.objectIds[ci - 1]];
          const explicitPrev = chain.stepLengths?.[ci - 1];
          const segLen =
            explicitPrev !== undefined
              ? explicitPrev
              : prevMeta
                ? Math.max(0.036, prevMeta.maxY * spacingScale * linkMeshScale)
                : 0.065;
          linkPivot.position.set(0, -segLen, 0);
        }
        parentNode.add(linkPivot);

        const holder = new THREE.Group();
        holder.rotation.set(Math.PI, 0, 0);
        if (linkMeshScale !== 1.0) holder.scale.setScalar(linkMeshScale);
        if (chain.colorOverride !== undefined) {
          const colAttr = decoded.geometry.getAttribute('color');
          if (colAttr) {
            const c = new THREE.Color(chain.colorOverride);
            for (let vi = 0; vi < colAttr.count; vi++) {
              colAttr.setXYZ(vi, c.r, c.g, c.b);
            }
            colAttr.needsUpdate = true;
          }
        }
        const hairMesh = new THREE.Mesh(decoded.geometry, mainMaterial);
        hairMesh.frustumCulled = false;
        holder.add(hairMesh);

        const wire = new THREE.Mesh(decoded.geometry, wireMaterial);
        wire.visible = showWire;
        wire.frustumCulled = false;
        wire.matrixAutoUpdate = false;
        holder.add(wire);
        wireMeshes.push(wire);

        // Skip redundant planar shadow mesh on tiny hair/ribbon sub-links (saves up to 20 draw calls/frame with zero visual loss!)

        const nlines = new THREE.LineSegments(decoded.normalLines, normalMaterial);
        nlines.visible = showNormals;
        nlines.frustumCulled = false;
        nlines.matrixAutoUpdate = false;
        holder.add(nlines);
        normalLines.push(nlines);

        linkPivot.add(holder);
        const anchorNode: THREE.Group = attachTo === 'pelvis' ? pelvisBeltAnchor : headHairAnchor;
        const explicitLen = chain.stepLengths?.[ci];
        const segLen =
          explicitLen !== undefined
            ? explicitLen
            : Math.max(0.036, (hMeta.maxY > 0.005 ? hMeta.maxY : 0.075) * spacingScale * linkMeshScale);
        const restDirLocal = new THREE.Vector3(0, -1, 0).applyEuler(
          new THREE.Euler(chain.basePitchX * (ci === 0 ? 1.0 : Math.pow(0.7, ci)), chain.baseYawY ?? 0, 0, 'YXZ')
        ).normalize();
        const rootStiff = chain.stiffness ?? 12;
        const rootDamp = chain.damping ?? 0.89;
        const rootInertia = chain.inertia ?? 1.0;
        hairLinks.push({
          node: linkPivot,
          parentNode,
          anchorNode,
          attachTo,
          detachWithHeadProp: chain.detachWithHeadProp ?? false,
          basePitchX: basePitch,
          baseYawY: baseYaw,
          linkIndex: ci,
          chainId: chainIdx,
          segLen,
          restDirLocal,
          tipWorld: new THREE.Vector3(),
          prevTipWorld: new THREE.Vector3(),
          hasVerletInit: false,
          angleX: basePitch,
          angleZ: 0,
          velX: 0,
          velZ: 0,
          stiffness: rootStiff,
          damping: rootDamp,
          inertia: rootInertia,
          springUp: chain.springUp ?? false,
        });
        parentNode = linkPivot;
      }
    }
  }

  // LEFT LEG (LegB, ch36..42): exact V60 ROM 0[R13][9..11] joint offsets (hip=0.190, knee=0.390, ankle=0.440)
  const hipL = new THREE.Group();
  hipL.rotation.order = 'XZY';
  hipL.position.set(hipLOff[0], hipLOff[1], hipLOff[2]);
  pelvis.add(hipL);
  attachPart(hipL, 10, Math.PI, 0, 0);

  const kneeL = new THREE.Group();
  kneeL.position.set(kneeLOff[0], kneeLOff[1], kneeLOff[2]);
  hipL.add(kneeL);
  attachPart(kneeL, 4, Math.PI, 0, 0);

  // PROVED: Ankle channels (ch33..35, ch40..42) are absolute motionRoot-space 'XZY' orientations!
  // We apply ankle.quaternion = inv(q_knee_in_motionRoot) * q_foot_motionRoot, with Foot mesh at Rz(PI).
  const ankleL = new THREE.Group();
  ankleL.rotation.order = 'XZY';
  ankleL.position.set(ankleLOff[0], ankleLOff[1], ankleLOff[2]);
  kneeL.add(ankleL);
  attachPart(ankleL, 1, 0, 0, footMeshRotZ);

  // RIGHT LEG (LegA, ch29..35): exact V60 ROM 0[R13][12..14] joint offsets (hip=0.190, knee=0.390, ankle=0.440)
  const hipR = new THREE.Group();
  hipR.rotation.order = 'XZY';
  hipR.position.set(hipROff[0], hipROff[1], hipROff[2]);
  pelvis.add(hipR);
  attachPart(hipR, 9, Math.PI, 0, 0);

  const kneeR = new THREE.Group();
  kneeR.position.set(kneeROff[0], kneeROff[1], kneeROff[2]);
  hipR.add(kneeR);
  attachPart(kneeR, 3, Math.PI, 0, 0);

  const ankleR = new THREE.Group();
  ankleR.rotation.order = 'XZY';
  ankleR.position.set(ankleROff[0], ankleROff[1], ankleROff[2]);
  kneeR.add(ankleR);
  attachPart(ankleR, 0, 0, 0, footMeshRotZ);

  return {
    def,
    root,
    motionRoot,
    rootPose,
    joints: {
      pelvis,
      torso,
      head,
      shoulderL,
      elbowL,
      wristL,
      shoulderR,
      elbowR,
      wristR,
      hipL,
      kneeL,
      ankleL,
      hipR,
      kneeR,
      ankleR,
    },
    headProp,
    hairLinks,
    hairPhysics: {
      prevHeadPos: new THREE.Vector3(),
      prevHeadVel: new THREE.Vector3(),
      prevHeadForward: new THREE.Vector3(0, 0, 1),
      prevPelvisPos: new THREE.Vector3(),
      prevPelvisVel: new THREE.Vector3(),
      prevPelvisForward: new THREE.Vector3(0, 0, 1),
      initialized: false,
    },
    handMorphL,
    handMorphR,
    faceRig,
    basePelvisY,
    useRomSkeleton,
    footSoleDepth,
    blendChannels: new Float32Array(VF1_MOTION_CHANNELS),
    blendQuats: Array.from({ length: 12 }, () => new THREE.Quaternion()),
    hasBlendInit: false,
    totalTriangles,
    partCount,
    geometries,
    wireMeshes,
    shadowMeshes,
    normalLines,
    dispose: () => {
      for (const g of geometries) g.dispose();
    },
  };
}

function updateHandSlot(slot: HandMorphSlot | null, targetOpen: number, rate: number): void {
  if (!slot || slot.holders.length < 2) return;
  const clamped = Math.max(0, Math.min(1, targetOpen));
  slot.currentOpen += (clamped - slot.currentOpen) * rate;
  const nextIdx = Math.round(slot.currentOpen * (slot.holders.length - 1));
  if (nextIdx !== slot.activeIdx) {
    slot.holders[slot.activeIdx].visible = false;
    slot.holders[nextIdx].visible = true;
    slot.activeIdx = nextIdx;
  }
}

/**
 * Smoothly morph Left & Right ROM Bank 1 hands between clenched fist (0.0) and spread open fingers (1.0).
 */
export function setRigHandOpenness(
  rig: FighterRig,
  targetLeftOpen: number,
  targetRightOpen: number,
  smoothRate = 0.28
): void {
  updateHandSlot(rig.handMorphL, targetLeftOpen, smoothRate);
  updateHandSlot(rig.handMorphR, targetRightOpen, smoothRate);
}

/**
 * Advance authentic V60 0xFF06AC / 0xFF06FF 9-part facial expression & mouth animation (Bank 2/3 ROM morphs).
 */
export function updateRigFacialExpression(
  rig: FighterRig,
  state: string,
  stateFrame: number,
  victoryVariant: number,
  dtSec: number
): void {
  if (!rig.faceRig) return;
  stepV60FaceRig(rig.faceRig, state, stateFrame, victoryVariant, dtSec, !!rig.headProp?.detached);
}

const _tmpHeadQuat = new THREE.Quaternion();
const _tmpParentQuat = new THREE.Quaternion();
const _tmpAnkleLPos = new THREE.Vector3();
const _tmpAnkleRPos = new THREE.Vector3();
const _tmpPropQuat = new THREE.Quaternion();
const _tmpPropScale = new THREE.Vector3();
const _tmpDeltaQ = new THREE.Quaternion();
const _tmpDeltaE = new THREE.Euler();

/**
 * Knock off detachable headwear (e.g. Pai Chan's Bank 0 #210 blue Chinese cap!)
 * into world-space 3D ballistic tumble + ring floor bounce until next round!
 */
export function knockOffHeadProp(
  rig: FighterRig,
  worldContainer: THREE.Object3D,
  impX: number,
  impY: number,
  impZ: number
): void {
  const hp = rig.headProp;
  if (!hp || hp.detached) return;

  rig.root.updateMatrixWorld(true);
  hp.mesh.getWorldPosition(hp.worldPos);
  hp.mesh.getWorldQuaternion(_tmpPropQuat);
  hp.mesh.getWorldScale(_tmpPropScale);

  // Detach from headHairAnchor into arena world space cleanly & reveal flying headwear mesh!
  hp.mesh.visible = true;
  worldContainer.add(hp.mesh);
  hp.mesh.position.copy(hp.worldPos);
  hp.mesh.quaternion.copy(_tmpPropQuat);
  hp.mesh.scale.copy(_tmpPropScale);

  hp.worldVel.set(impX, impY, impZ);
  hp.angVel.set(
    (Math.random() > 0.5 ? 1 : -1) * (8.5 + Math.random() * 5.0),
    (Math.random() - 0.5) * 9.0,
    (Math.random() > 0.5 ? 1 : -1) * (6.5 + Math.random() * 4.5)
  );
  hp.detached = true;
  hp.settled = false;
  // V60 0xFF8888: Swap head to bare head immediately upon hat/headband knock-off!
  if (rig.faceRig) {
    stepV60FaceRig(rig.faceRig, 'knockdown', 0, 0, 0, true);
  }

  // Hide headband tails attached to the fallen headwear (e.g. Kage's #110-#120 headband tails)
  for (const hl of rig.hairLinks) {
    if (hl.detachWithHeadProp && hl.linkIndex === 0) {
      hl.node.visible = false;
    }
  }
}

/** Re-seat Pai's cap / Kage's headband cleanly back onto the head at the start of a new round! */
export function resetHeadProp(rig: FighterRig): void {
  const hp = rig.headProp;
  if (!hp) return;
  if (hp.mesh.parent !== hp.restParent) {
    hp.restParent.add(hp.mesh);
  }
  hp.mesh.position.copy(hp.restPos);
  hp.mesh.rotation.copy(hp.restRot);
  hp.mesh.scale.copy(hp.restScaleVec);
  hp.mesh.visible = !rig.faceRig;
  hp.detached = false;
  hp.settled = false;
  hp.worldVel.set(0, 0, 0);
  hp.angVel.set(0, 0, 0);
  if (rig.faceRig) {
    stepV60FaceRig(rig.faceRig, 'idle', 0, 0, 0, false);
  }

  for (const hl of rig.hairLinks) {
    if (hl.detachWithHeadProp && hl.linkIndex === 0) {
      hl.node.visible = true;
    }
  }
}

/** Step 3D rigid-body ballistic flight, spin, and ring-deck bounce for knocked-off headwear! */
export function stepHeadPropPhysics(rig: FighterRig, dtSec: number, ringHalfExtent = 4.05): void {
  const hp = rig.headProp;
  if (!hp || !hp.detached || hp.settled) return;

  const dt = Math.min(Math.max(dtSec, 1 / 240), 1 / 30);
  hp.worldVel.y -= 14.8 * dt; // Authentic VF1 gravity
  hp.worldPos.addScaledVector(hp.worldVel, dt);

  // Spin in 3D space
  _tmpDeltaE.set(hp.angVel.x * dt, hp.angVel.y * dt, hp.angVel.z * dt);
  _tmpDeltaQ.setFromEuler(_tmpDeltaE);
  hp.mesh.quaternion.premultiply(_tmpDeltaQ).normalize();

  // Ring deck bounce (top of ring is Y=0; outside ringHalfExtent edge, bounce on V60 outer ground Y=-0.50m!)
  const onRing =
    Math.abs(hp.worldPos.x) < ringHalfExtent && Math.abs(hp.worldPos.z) < ringHalfExtent;
  const floorY = onRing ? 0.05 : -0.50;

  if (hp.worldPos.y <= floorY) {
    hp.worldPos.y = floorY;
    if (Math.abs(hp.worldVel.y) > 0.55) {
      hp.worldVel.y = -hp.worldVel.y * 0.44;
      hp.worldVel.x *= 0.68;
      hp.worldVel.z *= 0.68;
      hp.angVel.multiplyScalar(0.55);
    } else {
      hp.worldVel.y = 0;
      hp.worldVel.x *= 0.78;
      hp.worldVel.z *= 0.78;
      hp.angVel.multiplyScalar(0.7);
      if (hp.worldVel.lengthSq() < 0.008 && hp.angVel.lengthSq() < 0.04) {
        hp.settled = true;
      }
    }
  }

  hp.mesh.position.copy(hp.worldPos);
}

const _DOWN_Y = new THREE.Vector3(0, -1, 0);
const _UP_Y = new THREE.Vector3(0, 1, 0);
const _vSocketW = new THREE.Vector3();
const _vRestDirW = new THREE.Vector3();
const _vVelW = new THREE.Vector3();
const _vDirW = new THREE.Vector3();
const _vDirLocal = new THREE.Vector3();
const _vHeadSphereW = new THREE.Vector3();
const _vNeckSphereW = new THREE.Vector3();
const _vTorsoMidSphereW = new THREE.Vector3();
const _vTorsoLowSphereW = new THREE.Vector3();
const _vPelvisSphereW = new THREE.Vector3();
const _vPush = new THREE.Vector3();
const _qAnchorW = new THREE.Quaternion();
const _qSwing = new THREE.Quaternion();
const _qTwist = new THREE.Quaternion();

function pushOutOfSphere(point: THREE.Vector3, center: THREE.Vector3, radius: number): void {
  _vPush.subVectors(point, center);
  const dSq = _vPush.lengthSq();
  if (dSq < radius * radius) {
    if (dSq < 1e-6) {
      point.set(center.x, center.y, center.z - radius);
    } else {
      _vPush.multiplyScalar(radius / Math.sqrt(dSq));
      point.copy(center).add(_vPush);
    }
  }
}

/**
 * Authentic 1993 Sega Model 1 VF1 World-Space Verlet Pendulum Chain Physics for:
 * - Sarah's 5-link blonde ponytail (#137-#141)
 * - Pai's twin 5-link ribbons/braids (#212-#221)
 * - Lau's 5-link braid (#68-#72)
 * - Akira's white headband (#465) & black belt (#466-#467)
 * - Wolf's back hair (#176-#177)
 * - Kage's twin 5-link headband tails (#110-#120)
 * Simulates true world-space point-mass chains under gravity + inertia + air drag + head/neck/torso
 * collision exclusion, with quaternion swing-twist orientation (zero gimbal lock, zero skull clipping,
 * zero corkscrewing!).
 */
export function stepFighterHairPhysics(
  rig: FighterRig,
  dtSec: number,
  skipRootMatrixUpdate = false
): void {
  if (rig.hairLinks.length === 0) return;
  const dt = Math.min(Math.max(dtSec, 1 / 240), 1 / 30);

  if (!skipRootMatrixUpdate) {
    rig.root.updateMatrixWorld(true);
  }

  // Compute world-space collision capsule (Head + 3-sphere Torso/Back + Pelvis)
  // so Lau's braid, Sarah's ponytail, Pai's ribbons, and Kage's tails NEVER clip into the torso/back!
  rig.joints.head.getWorldPosition(_vHeadSphereW);
  rig.joints.head.getWorldQuaternion(_tmpHeadQuat);
  // Head native +Z is UP (+0.095m puts sphere right at center of cranium!)
  _vPush.set(0.0, 0.0, 0.095).applyQuaternion(_tmpHeadQuat);
  _vHeadSphereW.add(_vPush);

  rig.joints.torso.getWorldPosition(_vNeckSphereW);
  rig.joints.torso.getWorldQuaternion(_tmpParentQuat);
  // Torso native +X is UP: build 3 overlapping spheres covering upper back (+0.26), mid back (+0.15), lower back (+0.04)
  _vTorsoMidSphereW.copy(_vNeckSphereW);
  _vTorsoLowSphereW.copy(_vNeckSphereW);
  _vPush.set(0.26, 0.0, 0.0).applyQuaternion(_tmpParentQuat);
  _vNeckSphereW.add(_vPush);
  _vPush.set(0.15, 0.0, 0.0).applyQuaternion(_tmpParentQuat);
  _vTorsoMidSphereW.add(_vPush);
  _vPush.set(0.04, 0.0, 0.0).applyQuaternion(_tmpParentQuat);
  _vTorsoLowSphereW.add(_vPush);

  rig.joints.pelvis.getWorldPosition(_vPelvisSphereW);

  // During Ring-Out, the fighter drops off the 50cm pedestal to outer ground Y=-0.50m while rig.root.position.y
  // stays at 0.00m for grounded Ring-Out animations (B2#590 / B1#72). Never clamp hair to +0.03m above a fallen head!
  const isBelowDeck = _vPelvisSphereW.y < 0.0 || _vHeadSphereW.y < 0.05;
  const floorY = isBelowDeck ? -0.49 : rig.root.position.y + 0.02;
  const isSupineNearFloor = _vHeadSphereW.y - floorY < 0.42;
  // Frame-rate independent heavy air damping (~0.76 per 60Hz frame — slow, silky-smooth Model 1 follow-through,
  // zero wild thrashing on Sarah's ponytail, Pai's twin braids, or Lau's braid!)
  const stepDamp = Math.pow(0.76, dt * 60);
  const dtSq = dt * dt;
  const maxDisp = 0.065 * (dt * 60);
  const maxDispSq = maxDisp * maxDisp;

  for (let i = 0; i < rig.hairLinks.length; i++) {
    const hl = rig.hairLinks[i];
    const isRoot = hl.linkIndex === 0;
    const isBelt = hl.attachTo === 'pelvis';

    // Exact socket world position from parentNode's live matrixWorld
    _vSocketW.copy(hl.node.position).applyMatrix4(hl.parentNode.matrixWorld);

    // Natural rest direction in world space (follows fighter facing & head/pelvis tilt!)
    hl.anchorNode.getWorldQuaternion(_qAnchorW);
    _vRestDirW.copy(hl.restDirLocal).applyQuaternion(_qAnchorW).normalize();

    if (!hl.hasVerletInit || _vSocketW.distanceToSquared(hl.tipWorld) > 2.25) {
      hl.tipWorld.copy(_vSocketW).addScaledVector(_vRestDirW, hl.segLen);
      hl.prevTipWorld.copy(hl.tipWorld);
      hl.hasVerletInit = true;
    } else {
      // Damped Verlet integration: momentum + true gravity + gentle structural rest posture
      _vVelW.subVectors(hl.tipWorld, hl.prevTipWorld).multiplyScalar(stepDamp);
      const vLenSq = _vVelW.lengthSq();
      if (vLenSq > maxDispSq) {
        _vVelW.multiplyScalar(maxDisp / Math.sqrt(vLenSq));
      }
      hl.prevTipWorld.copy(hl.tipWorld);
      hl.tipWorld.add(_vVelW);

      // Gravity & elastic rest posture (springUp tufts like Jeffry's 3x B0#89 dreadlocks bounce upright!)
      if (hl.springUp) {
        hl.tipWorld.y -= 2.2 * dtSq;
        hl.tipWorld.addScaledVector(_vRestDirW, 48.0 * dtSq);
      } else {
        const grav = isBelt ? 15.0 : 13.5;
        hl.tipWorld.y -= grav * dtSq;

        // Smooth elastic pull toward natural rest silhouette; calm, damped motion from the scalp downward
        // (relax strongly when lying supine so hair drapes smoothly onto the floor!).
        const restScale = isSupineNearFloor ? 0.15 : 1.0;
        const restPull = (isRoot ? 5.5 : 3.2) * restScale;
        hl.tipWorld.addScaledVector(_vRestDirW, restPull * dtSq);
      }
    }

    // 1) Enforce exact link length from socket
    _vDirW.subVectors(hl.tipWorld, _vSocketW);
    const len1 = _vDirW.length();
    if (len1 > 1e-5) {
      _vDirW.multiplyScalar(1 / len1);
    } else {
      _vDirW.copy(_vRestDirW);
    }
    hl.tipWorld.copy(_vSocketW).addScaledVector(_vDirW, hl.segLen);

    // 2) Convert world direction to parentNode local space & clamp joint bend angle (zero kinks/corkscrews!)
    hl.parentNode.getWorldQuaternion(_tmpParentQuat);
    _tmpParentQuat.invert();
    _vDirLocal.copy(_vDirW).applyQuaternion(_tmpParentQuat).normalize();

    if (hl.springUp) {
      // Clamp upward dreadlock tufts tightly around their ROM rest direction (max ±28° elastic bounce)
      const cosR = Math.max(-1, Math.min(1, _vDirLocal.dot(hl.restDirLocal)));
      const angR = Math.acos(cosR);
      const maxTuftBend = 0.48;
      if (angR > maxTuftBend) {
        const blend = maxTuftBend / angR;
        _vDirLocal.lerpVectors(hl.restDirLocal, _vDirLocal, blend).normalize();
        hl.parentNode.getWorldQuaternion(_qAnchorW);
        _vDirW.copy(_vDirLocal).applyQuaternion(_qAnchorW).normalize();
        hl.tipWorld.copy(_vSocketW).addScaledVector(_vDirW, hl.segLen);
      }
    } else {
      const maxBend = isRoot ? (isSupineNearFloor ? 2.35 : 1.48) : isSupineNearFloor ? 1.15 : 0.78; // radians from parent's -Y hang axis
      const cosAng = Math.max(-1, Math.min(1, -_vDirLocal.y));
      const ang = Math.acos(cosAng);
      if (ang > maxBend) {
        const sinM = Math.sin(maxBend);
        const cosM = Math.cos(maxBend);
        const horizLen = Math.hypot(_vDirLocal.x, _vDirLocal.z);
        if (horizLen > 1e-5) {
          _vDirLocal.set(
            (_vDirLocal.x / horizLen) * sinM,
            -cosM,
            (_vDirLocal.z / horizLen) * sinM
          );
        } else {
          _vDirLocal.set(0, -cosM, -sinM);
        }
        hl.parentNode.getWorldQuaternion(_qAnchorW);
        _vDirW.copy(_vDirLocal).applyQuaternion(_qAnchorW).normalize();
        hl.tipWorld.copy(_vSocketW).addScaledVector(_vDirW, hl.segLen);
      }
    }

    // 3) Torso-capsule / Head / Pelvis / Floor collision exclusion (3 PBD relaxation passes — NEVER clips skull or torso!)
    if (!hl.springUp) {
      for (let iter = 0; iter < 3; iter++) {
        if (!isBelt) {
          pushOutOfSphere(hl.tipWorld, _vPelvisSphereW, 0.122);
          pushOutOfSphere(hl.tipWorld, _vTorsoLowSphereW, 0.128);
          pushOutOfSphere(hl.tipWorld, _vTorsoMidSphereW, 0.132);
          pushOutOfSphere(hl.tipWorld, _vNeckSphereW, 0.124);
          pushOutOfSphere(hl.tipWorld, _vHeadSphereW, 0.12);
        } else {
          pushOutOfSphere(hl.tipWorld, _vPelvisSphereW, 0.105);
        }
        if (hl.tipWorld.y < floorY) {
          hl.tipWorld.y = floorY;
        }
        // Re-enforce exact link length after collision push
        _vDirW.subVectors(hl.tipWorld, _vSocketW);
        const len2 = _vDirW.length();
        if (len2 > 1e-5) {
          _vDirW.multiplyScalar(1 / len2);
        } else {
          _vDirW.copy(_vRestDirW);
        }
        hl.tipWorld.copy(_vSocketW).addScaledVector(_vDirW, hl.segLen);
      }
    }

    // 4) Direct quaternion swing-twist alignment from final collision-free world direction (ZERO gimbal lock!)
    _vDirLocal.copy(_vDirW).applyQuaternion(_tmpParentQuat).normalize();
    _qSwing.setFromUnitVectors(_DOWN_Y, _vDirLocal);
    if (hl.baseYawY !== 0) {
      _qTwist.setFromAxisAngle(_UP_Y, hl.baseYawY);
      hl.node.quaternion.copy(_qSwing).multiply(_qTwist);
    } else {
      hl.node.quaternion.copy(_qSwing);
    }
    hl.node.updateMatrixWorld(false);
  }
}

const _sampleBuf = new Float32Array(VF1_MOTION_CHANNELS);
const _targetEuler = new THREE.Euler();
const _targetQuat = new THREE.Quaternion();
const _kneeWorldQ = new THREE.Quaternion();
const _kneeInvQ = new THREE.Quaternion();

function blendQuatSlot(
  slot: THREE.Quaternion,
  ex: number,
  ey: number,
  ez: number,
  order: THREE.EulerOrder,
  alpha: number,
  hasInit: boolean
): void {
  _targetEuler.set(ex, ey, ez, order);
  _targetQuat.setFromEuler(_targetEuler);
  if (hasInit && alpha < 0.999) {
    slot.slerp(_targetQuat, alpha);
  } else {
    slot.copy(_targetQuat);
  }
}

function applyBlendedQuat(
  targetObj: THREE.Object3D,
  slot: THREE.Quaternion,
  ex: number,
  ey: number,
  ez: number,
  order: THREE.EulerOrder,
  alpha: number,
  hasInit: boolean
): void {
  blendQuatSlot(slot, ex, ey, ez, order, alpha, hasInit);
  targetObj.quaternion.copy(slot);
}

/**
 * Apply a decoded 43-channel Sega AM2 ROM pose directly onto the native Model 1 FighterRig!
 * Uses true SO(3) Quaternion SLERP across every 3-DOF joint so clip transitions and
 * gimbal-lock crossings (e.g. B1 #7 Crouching Kick Pelvis -90° ↔ +90°) NEVER flip backwards!
 */
export function applyRomChannelsToRig(
  rig: FighterRig,
  ch: Float32Array,
  _timeSec: number,
  _tgpSinLut: Float32Array | null,
  options?: {
    /** Apply horizontal X/Z root displacement from the motion (false in combat where physics owns X/Z) */
    applyRootXZ?: boolean;
    /** Apply vertical Y root height from the motion (true for grounded/crouch/kd, false when physics owns jump Y) */
    applyRootY?: boolean;
    /** Blend factor [0..1] for smooth AM2 transition between clips (1.0 = exact raw ROM frame) */
    blendAlpha?: number;
    /** Keep grounded feet flush with floor plane Y=0 (prevents foot sink/hover across differing fighter proportions) */
    groundFeet?: boolean;
    /** Allow ROM root Y below 0 (used for authentic Ring-Out edge-drop animations B2#590 / B1#72!) */
    allowNegativeRootY?: boolean;
  }
): void {
  const applyRootXZ = options?.applyRootXZ ?? false;
  const applyRootY = options?.applyRootY ?? true;
  const allowNegY = options?.allowNegativeRootY ?? false;
  const alpha = options?.blendAlpha ?? 1.0;
  const hasInit = rig.hasBlendInit;

  // Smooth root XYZ (ch 0..2) and 1-DOF hinges (elbowL 15, elbowR 22, kneeR 32, kneeL 39)
  const b = rig.blendChannels;
  if (hasInit && alpha < 0.999) {
    for (let i = 0; i < 3; i++) {
      b[i] += (ch[i] - b[i]) * alpha;
    }
    for (const hi of [15, 22, 32, 39]) {
      let diff = ch[hi] - b[hi];
      if (diff > Math.PI) diff -= Math.PI * 2;
      else if (diff < -Math.PI) diff += Math.PI * 2;
      b[hi] += diff * alpha;
    }
  } else {
    b.set(ch);
  }

  // With 1:1 NEC V60 ROM 0[R13] skeleton offsets, ROM rootY (ch[1]) is already in true Model 1 meters (1.0x)!
  const heightScale = rig.useRomSkeleton ? 1.0 : rig.basePelvisY / 1.15;
  const rxPos = applyRootXZ ? b[0] : 0;
  const ryPos = applyRootY
    ? allowNegY
      ? b[1] * heightScale
      : Math.max(0.08, b[1] * heightScale)
    : rig.basePelvisY * 0.84;
  // Note: ROM +Z moves fighter forward; inside motionRoot (Ry=PI), -Z is forward!
  const rzPos = applyRootXZ ? -b[2] : 0;

  rig.rootPose.position.set(rxPos, ryPos, rzPos);

  const bq = rig.blendQuats;
  const j = rig.joints;

  // R_root = Ry(ch4) · Rx(ch3) · Rz(-ch5) (order = 'YXZ')
  // Proved by angular-continuity sweep across all 10 paired throw clips (Lau/Jeffry/Sarah/Jacky):
  // negating ch5 matches -c2 on every other joint and cuts max frame jump from 180° -> 64.5°!
  applyBlendedQuat(rig.rootPose, bq[0], ch[3], ch[4], -ch[5], 'YXZ', alpha, hasInit);

  // Every 3-DOF body joint uses the proved Model 1 formula: R_j(c0, c1, c2) = Rx(c0) · Rz(-c2) · Ry(c1) (order = 'XZY')
  applyBlendedQuat(j.torso, bq[1], ch[6], ch[7], -ch[8], 'XZY', alpha, hasInit);
  applyBlendedQuat(j.head, bq[2], ch[9], ch[10], -ch[11], 'XZY', alpha, hasInit);

  // PROVED FROM ROM ACROSS ALL POSES (Idle/Jab/Guard/Dural Win/Wolf Win):
  //   ArmA (ch12..18) = RIGHT ARM (+Z shoulderR, UpperArm +6, Forearm +14, Hand +12 / #598)
  //   ArmB (ch19..25) = LEFT ARM  (-Z shoulderL, UpperArm +7, Forearm +15, Hand +13 / #614)
  applyBlendedQuat(j.shoulderR, bq[3], ch[12], ch[13], -ch[14], 'XZY', alpha, hasInit);
  j.elbowR.rotation.set(0, 0, -b[15]);
  applyBlendedQuat(j.wristR, bq[4], ch[16], ch[17], -ch[18], 'XZY', alpha, hasInit);

  applyBlendedQuat(j.shoulderL, bq[5], ch[19], ch[20], -ch[21], 'XZY', alpha, hasInit);
  j.elbowL.rotation.set(0, 0, -b[22]);
  applyBlendedQuat(j.wristL, bq[6], ch[23], ch[24], -ch[25], 'XZY', alpha, hasInit);

  // Pelvis & Legs (ch26..42) — true Quaternion SLERP completely eliminates B1 #7 pelvis flip!
  applyBlendedQuat(j.pelvis, bq[7], ch[26], ch[27], -ch[28], 'XZY', alpha, hasInit);

  // Right Leg (LegA, ch29..35)
  applyBlendedQuat(j.hipR, bq[8], ch[29], ch[30], -ch[31], 'XZY', alpha, hasInit);
  j.kneeR.rotation.set(0, 0, -b[32]);

  // Left Leg (LegB, ch36..42)
  applyBlendedQuat(j.hipL, bq[10], ch[36], ch[37], -ch[38], 'XZY', alpha, hasInit);
  j.kneeL.rotation.set(0, 0, -b[39]);

  // PROVED FROM ROM (20.59/24 vs 10.42/24 across Idle, Walk, Down B1#117, Back-Spin B1#5, Kick B1#1, Dural Win B2#60):
  // Sega Model 1 stores Ankle rotations (ch33..35, ch40..42) as ABSOLUTE motionRoot-space 'XZY' orientations!
  // Convert to shin-local via ankle.quaternion = inv(q_knee_in_motionRoot) * q_foot_motionRoot.
  blendQuatSlot(bq[9], ch[33], ch[34], -ch[35], 'XZY', alpha, hasInit);
  _kneeWorldQ.copy(rig.rootPose.quaternion).multiply(j.pelvis.quaternion).multiply(j.hipR.quaternion).multiply(j.kneeR.quaternion);
  _kneeInvQ.copy(_kneeWorldQ).invert();
  j.ankleR.quaternion.copy(_kneeInvQ).multiply(bq[9]);

  blendQuatSlot(bq[11], ch[40], ch[41], -ch[42], 'XZY', alpha, hasInit);
  _kneeWorldQ.copy(rig.rootPose.quaternion).multiply(j.pelvis.quaternion).multiply(j.hipL.quaternion).multiply(j.kneeL.quaternion);
  _kneeInvQ.copy(_kneeWorldQ).invert();
  j.ankleL.quaternion.copy(_kneeInvQ).multiply(bq[11]);

  rig.hasBlendInit = true;

  // Exact floor-contact alignment for grounded motions (keeps soles squarely on Y=0 across all fighter heights)
  const shouldGround = (options?.groundFeet ?? true) && applyRootY && b[1] > 0.52 && b[1] < 1.35;
  if (shouldGround) {
    rig.root.updateMatrixWorld(true);
    j.ankleL.getWorldPosition(_tmpAnkleLPos);
    j.ankleR.getWorldPosition(_tmpAnkleRPos);
    const lowestSoleRel =
      Math.min(_tmpAnkleLPos.y, _tmpAnkleRPos.y) - rig.footSoleDepth - rig.root.position.y;
    if (Math.abs(lowestSoleRel) < 0.35) {
      rig.rootPose.position.y -= lowestSoleRel;
    }
  }
}

/**
 * Apply an authentic AM2 ROM motion clip at a given time (30 Hz native AM2 frame rate,
 * smoothly interpolated to 60/120 Hz)!
 */
export function applyRomMotionClip(
  rig: FighterRig,
  motion: DecodedRomMotion,
  timeSec: number,
  tgpSinLut: Float32Array | null,
  loop = true,
  applyRootXZ = false,
  blendAlpha = 1.0
): void {
  const frameFloat = timeSec * 30.0;
  sampleRomMotionFrame(motion, frameFloat, loop, _sampleBuf);
  applyRomChannelsToRig(rig, _sampleBuf, timeSec, tgpSinLut, {
    applyRootXZ,
    applyRootY: true,
    blendAlpha,
    groundFeet: true,
  });
}

/**
 * Evaluate Fighter Arena showcase poses using the REAL decoded ROM motions
 * + animated Bank 1 hand/finger morphs + hair physics!
 */
export function applyFighterPose(
  rig: FighterRig,
  pose: FighterPoseMode,
  timeSec: number,
  tgpSinLut: Float32Array | null,
  motionCatalog?: RomMotionCatalog | null,
  customMotion?: DecodedRomMotion | null,
  dtSec = 1 / 60
): void {
  const [stanceL] = rig.def.stanceHandOpen ?? [0.6, 0.6];

  if (pose === 'tpose') {
    const j = rig.joints;
    rig.rootPose.position.set(0, rig.basePelvisY * 0.92, 0);
    rig.rootPose.rotation.set(0, 0, 0);
    // Stand upright in native Model 1 coordinates (+X up for torso, +X down for pelvis/legs)
    j.torso.rotation.set(Math.PI * 0.5, Math.PI * 0.5, 0, 'XZY');
    j.head.rotation.set(-Math.PI * 0.5, Math.PI * 0.5, 0, 'XZY');
    j.pelvis.rotation.set(-Math.PI * 0.5, Math.PI * 0.5, 0, 'XZY');
    j.shoulderL.rotation.set(0, -Math.PI * 0.5, 0, 'XZY');
    j.elbowL.rotation.set(0, 0, 0);
    j.wristL.rotation.set(0, 0, 0);
    j.shoulderR.rotation.set(0, Math.PI * 0.5, 0, 'XZY');
    j.elbowR.rotation.set(0, 0, 0);
    j.wristR.rotation.set(0, 0, 0);
    j.hipL.rotation.set(0, 0, 0);
    j.kneeL.rotation.set(0, 0, 0);
    // Align world-space Foot (+0/+1 at Rz(PI)) flat on floor in T-pose (undo pelvis rotation)
    _kneeInvQ.copy(j.pelvis.quaternion).invert();
    j.ankleL.quaternion.copy(_kneeInvQ);
    j.hipR.rotation.set(0, 0, 0);
    j.kneeR.rotation.set(0, 0, 0);
    j.ankleR.quaternion.copy(_kneeInvQ);
    // Demo animated finger open/close cycle even in T-Pose for inspection
    const wave = 0.5 + 0.5 * Math.sin(timeSec * 2.6);
    setRigHandOpenness(rig, wave, wave, 0.35);
    stepFighterHairPhysics(rig, dtSec);
    return;
  }

  if (customMotion) {
    applyRomMotionClip(rig, customMotion, timeSec, tgpSinLut, true, false, 1.0);
    const open = 0.5 + 0.5 * Math.sin(timeSec * 3.0);
    setRigHandOpenness(rig, open, open, 0.28);
    stepFighterHairPhysics(rig, dtSec);
    return;
  }

  if (motionCatalog && motionCatalog.bank1.size > 0) {
    const V60_IDLE_BY_ID: Record<string, [1 | 2, number]> = {
      akira: [2, 138],
      'akira-2p': [2, 138],
      pai: [2, 128],
      lau: [1, 217],
      wolf: [1, 211],
      jeffry: [1, 227],
      kage: [1, 232],
      sarah: [1, 212],
      jacky: [1, 212],
      dural: [1, 18],
      'dural-2p': [1, 18],
    };
    let clip: DecodedRomMotion | undefined;
    if (pose === 'stance') {
      const ref = V60_IDLE_BY_ID[rig.def.id];
      if (ref) {
        clip = ref[0] === 2 ? motionCatalog.bank2.get(ref[1]) : motionCatalog.bank1.get(ref[1]);
      }
    }
    if (!clip) {
      const id =
        pose === 'punch'
          ? VF1_BANK1_MOTIONS.p1
          : pose === 'kick'
            ? VF1_BANK1_MOTIONS.k
            : pose === 'guard'
              ? VF1_BANK1_MOTIONS.guardHigh
              : VF1_BANK1_MOTIONS.idle;
      clip = motionCatalog.bank1.get(id) ?? motionCatalog.bank1.get(VF1_BANK1_MOTIONS.idle);
    }
    if (clip) {
      applyRomMotionClip(rig, clip, timeSec, tgpSinLut, true, false, 1.0);
      const breath = 0.5 + 0.5 * Math.sin(timeSec * 3.2);
      if (pose === 'punch') {
        const phase = ((timeSec * 30) % clip.frameCount) / clip.frameCount;
        const val = phase > 0.12 && phase < 0.72 ? 0.0 : stanceL;
        setRigHandOpenness(rig, val, val, 0.45);
      } else if (pose === 'kick') {
        setRigHandOpenness(rig, 0.95, 0.95, 0.35);
      } else if (pose === 'guard') {
        setRigHandOpenness(rig, 0.15, 0.15, 0.3);
      } else {
        // Synchronized martial-arts finger breathing across both hands
        const open = Math.max(0.05, Math.min(1, stanceL + (breath - 0.5) * 0.35));
        setRigHandOpenness(rig, open, open, 0.24);
      }
      stepFighterHairPhysics(rig, dtSec);
      return;
    }
  }
}
