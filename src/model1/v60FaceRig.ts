import * as THREE from 'three';
import type { Model1RomSet } from './romLoader';
import type { PolyCatalog, PolyObjectMeta } from './polyParser';

/**
 * Authentic 1993 Sega Model 1 Virtua Fighter 1 Facial Expression Engine
 * 1:1 port of NEC V60 ROM functions:
 *   - 0xFF06AC..0xFF06FE : 30Hz facial expression timeline sequencer (16E5/16E6 -> 9 part indices)
 *   - 0xFF06FF..0xFF0787 : 9-part animated head renderer (part 0..3 static skull/ears/nose,
 *                          part 4..7 left/right eyes & eyebrows [17 morphs], part 8 mouth/jaw [49 morphs])
 *   - 0xFD2E8F           : Master character table R13 -> 72[R13] facial descriptor (1P & 2P!)
 *   - 0xFEDD97 (op 0xF8) : Move/Victory script expression trigger
 *   - 0xFEB65E           : Pain/Hitstun/KO grimace trigger (expr 3)
 *   - 0xFEACFD           : Odd->Even reverse closing transition (1->2, 3->4, 5->6)
 *
 * ZERO hardcoded copyrighted polygon or timeline data: all descriptors, Bank 2/3 morph object refs,
 * and 16-frame expression scripts are parsed live from the user's loaded ROM set!
 */

const V60_BASE = 0x00fc0000;
const MB2_BASE = 0x00200000;
const MASTER_R13_TABLE = 0x00fd2e8f;

const FIGHTER_TO_R13_SLOT: Record<string, number> = {
  lau: 0,
  jacky: 1,
  kage: 2,
  'siba-unused': 3,
  wolf: 4,
  sarah: 6,
  pai: 7,
  jeffry: 8,
  akira: 11,
  'lau-2p': 12,
  'jacky-2p': 13,
  'kage-2p': 14,
  'wolf-2p': 16,
  'sarah-2p': 17,
  'pai-2p': 18,
  'jeffry-2p': 19,
  'akira-2p': 22,
};

export interface V60FacePartRef {
  bankIdx: number;
  meta: PolyObjectMeta;
}

export interface V60FaceTrack {
  partIdx: number;
  frames: Uint8Array;
}

export interface V60FaceExprScript {
  id: number;
  length: number;
  tracks: V60FaceTrack[];
}

export interface V60FaceDef {
  fighterId: string;
  slot: number;
  /** 9 facial part arrays (part 0..3: static 1 variant; 4..7: up to 17 variants; 8: up to 49 mouth variants) */
  parts: (V60FacePartRef[] | null)[];
  /** Expression timeline scripts indexed by V60 exprId (1..7) */
  scripts: Map<number, V60FaceExprScript>;
}

export type FaceMeshBuilder = (bankIdx: number, meta: PolyObjectMeta) => THREE.Group;

export interface V60FaceRigState {
  def: V60FaceDef;
  staticHead: THREE.Group | null;
  faceRoot: THREE.Group;
  buildMesh: FaceMeshBuilder;
  /** Lazy-cached Three.js holder per part[0..8] keyed by variant index */
  partHolders: Map<number, THREE.Group>[];
  /** Currently visible variant index per part (-1 = none) */
  activeVariants: Int16Array;
  /** Current 9-byte V60 facial part frame array (0[R14]..8[R14]) */
  partFrameIdx: Uint8Array;
  /** V60 16E5[R25] (bits 0..6 = exprId, bit 7 = completed/holding) */
  exprCmd: number;
  /** V60 16E6[R25] (30Hz frame cursor 0..length) */
  exprFrame30: number;
  /** Sub-frame accumulator to step V60 0xFF06AC at exact 30Hz */
  stepAccum30: number;
  /** Last triggered mode key to avoid re-triggering every frame */
  lastModeKey: string;
  /** Hold timer after completing an odd victory shout before smoothly playing even close script */
  victoryHoldSec: number;
  /** Whether the 9-part animated face is currently swapped in over staticHead */
  isFaceActive: boolean;
}

/**
 * Parse a fighter's V60 72[R13] facial animation table directly from the loaded ROM buffers.
 * Returns null for fighters without facial animation (e.g. Dural, where 72[R13] == 0).
 */
export function parseV60FaceDef(
  romSet: Model1RomSet,
  catalog: PolyCatalog,
  fighterId: string
): V60FaceDef | null {
  const slot = FIGHTER_TO_R13_SLOT[fighterId];
  if (slot === undefined) return null;
  const v60 = romSet.mainCpuRom;
  const mb2 = romSet.motionBank2;
  if (!v60 || !mb2) return null;

  const v60View = new DataView(v60.buffer, v60.byteOffset, v60.byteLength);
  const mb2View = new DataView(mb2.buffer, mb2.byteOffset, mb2.byteLength);
  const v60End = V60_BASE + v60.byteLength;
  const mb2End = MB2_BASE + mb2.byteLength;

  const readU32 = (va: number): number => {
    if (va >= V60_BASE && va + 4 <= v60End) return v60View.getUint32(va - V60_BASE, true);
    if (va >= MB2_BASE && va + 4 <= mb2End) return mb2View.getUint32(va - MB2_BASE, true);
    return 0;
  };
  const readU8 = (va: number): number => {
    if (va >= V60_BASE && va < v60End) return v60[va - V60_BASE];
    if (va >= MB2_BASE && va < mb2End) return mb2[va - MB2_BASE];
    return 0;
  };

  const r13 = readU32(MASTER_R13_TABLE + slot * 4);
  if (r13 < V60_BASE || r13 >= v60End) return null;
  const ft = readU32(r13 + 0x72);
  if (ft < V60_BASE || ft >= v60End) return null;

  // Build fast dwordOffset -> PolyObjectMeta map per bank (Bank 2 & Bank 3 hold facial morphs)
  const findObjByW2 = (w2: number): V60FacePartRef | null => {
    const bankIdx = (w2 >>> 20) & 3;
    const dw = w2 & 0xfffff;
    const arr = catalog.byBank[bankIdx];
    if (!arr) return null;
    // Binary search by dwordOffset (catalog objects are sorted by ascending dwordOffset)
    let lo = 0;
    let hi = arr.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >>> 1;
      const diff = arr[mid].dwordOffset - dw;
      if (Math.abs(diff) <= 6) {
        return { bankIdx, meta: arr[mid] };
      }
      if (diff < 0) lo = mid + 1;
      else hi = mid - 1;
    }
    return null;
  };

  const parts: (V60FacePartRef[] | null)[] = [];
  let nonNullParts = 0;
  for (let p = 0; p < 9; p++) {
    const arrPtr = readU32(ft + p * 4);
    if (!arrPtr || arrPtr < V60_BASE || arrPtr >= v60End) {
      parts.push(null);
      continue;
    }
    const maxV = p < 4 ? 1 : p < 8 ? 17 : 49;
    const variants: V60FacePartRef[] = [];
    for (let v = 0; v < maxV; v++) {
      const vp = readU32(arrPtr + v * 4);
      if (vp < MB2_BASE || vp + 12 > mb2End) break;
      const w2 = readU32(vp + 8);
      const ref = findObjByW2(w2);
      if (!ref) break;
      variants.push(ref);
    }
    if (variants.length > 0) {
      parts.push(variants);
      nonNullParts++;
    } else {
      parts.push(null);
    }
  }
  if (nonNullParts < 4) return null;

  const scripts = new Map<number, V60FaceExprScript>();
  for (let eid = 1; eid <= 7; eid++) {
    const sp = readU32(ft + 0x20 + eid * 4);
    if (sp < V60_BASE || sp + 2 >= v60End) continue;
    const length = readU8(sp);
    if (length === 0 || length > 64) continue;
    const tracks: V60FaceTrack[] = [];
    let cursor = sp + 1;
    for (let guard = 0; guard < 12 && cursor < v60End; guard++) {
      const ch = readU8(cursor);
      if (ch >= 0x80 || ch >= 9) break;
      const frames = new Uint8Array(length);
      for (let t = 0; t < length && cursor + 1 + t < v60End; t++) {
        frames[t] = readU8(cursor + 1 + t);
      }
      tracks.push({ partIdx: ch, frames });
      cursor += 1 + length;
    }
    if (tracks.length > 0) {
      scripts.set(eid, { id: eid, length, tracks });
    }
  }

  return { fighterId, slot, parts, scripts };
}

export function createV60FaceRigState(
  def: V60FaceDef,
  staticHead: THREE.Group | null,
  headJoint: THREE.Group,
  buildMesh: FaceMeshBuilder
): V60FaceRigState {
  const faceRoot = new THREE.Group();
  faceRoot.name = 'v60-face-rig';
  // V60 0xFF06FF renders the 9-part ROM head (Bank 2/3) CONTINUOUSLY from frame 0!
  // This ensures exact 2P colors (Kage-2P black hood B3#125, Akira-2P white headband B3#202,
  // Jacky-2P blonde B3#107, Wolf-2P brown B3#137) and 1:1 Pai 1P/2P hat (B3#67 / B3#182) at all times!
  faceRoot.visible = true;
  if (staticHead) {
    staticHead.visible = false;
  }
  headJoint.add(faceRoot);

  const rig: V60FaceRigState = {
    def,
    staticHead,
    faceRoot,
    buildMesh,
    partHolders: Array.from({ length: 9 }, () => new Map<number, THREE.Group>()),
    activeVariants: new Int16Array(9).fill(-1),
    partFrameIdx: new Uint8Array(9),
    exprCmd: 0,
    exprFrame30: 0,
    stepAccum30: 0,
    lastModeKey: '',
    victoryHoldSec: 0,
    isFaceActive: true,
  };
  applyAllFaceParts(rig);
  return rig;
}

/** Exact V60 0xF8 victory expression trigger (verified from epr-16080.4 + epr-16081.5 R17+0x1D8/0x1DC) */
export function getVictoryExpressionCue(
  fighterId: string,
  victoryVariant: number
): { triggerFrame60: number; exprId: number } {
  const baseId = fighterId.replace(/-2p$/, '');
  // Matches combatPose.ts: variant 1 plays Victory B (0x1DC[R17]); variants 0 & 2 play Victory A (0x1D8[R17])!
  const isVarA = victoryVariant !== 1;
  if (baseId === 'akira' && isVarA) {
    // 0x5b (Akira Victory A "十年早いんだよ！"): 0x28 (40f @ 30Hz = 80f @ 60Hz) -> EXPR 1 (wide red shouting mouth!)
    return { triggerFrame60: 80, exprId: 1 };
  }
  if ((baseId === 'pai' || baseId === 'jeffry') && isVarA) {
    // 0x12e (Pai vicA) & 0x15b (Jeffry vicA): 0x19 (25f @ 30Hz = 50f @ 60Hz) -> EXPR 1
    return { triggerFrame60: 50, exprId: 1 };
  }
  // All other Victory A/B poses (0x127..0x12d, 0x15d..0x162): 0x19 (25f @ 30Hz = 50f @ 60Hz) -> EXPR 5
  return { triggerFrame60: 50, exprId: 5 };
}

function showPartVariant(rig: V60FaceRigState, partIdx: number, variantIdx: number): void {
  const variants = rig.def.parts[partIdx];
  if (!variants || variants.length === 0) return;
  const clamped = Math.max(0, Math.min(variants.length - 1, variantIdx));
  const prev = rig.activeVariants[partIdx];
  if (prev === clamped) return;

  const cache = rig.partHolders[partIdx];
  if (prev >= 0) {
    const oldHolder = cache.get(prev);
    if (oldHolder) oldHolder.visible = false;
  }
  let nextHolder = cache.get(clamped);
  if (!nextHolder) {
    const ref = variants[clamped];
    nextHolder = rig.buildMesh(ref.bankIdx, ref.meta);
    rig.faceRoot.add(nextHolder);
    cache.set(clamped, nextHolder);
  }
  nextHolder.visible = true;
  rig.activeVariants[partIdx] = clamped;
}

function setFaceActive(rig: V60FaceRigState, active: boolean): void {
  if (rig.isFaceActive === active) return;
  rig.isFaceActive = active;
  rig.faceRoot.visible = active;
  if (rig.staticHead) {
    rig.staticHead.visible = !active;
  }
}

function applyAllFaceParts(rig: V60FaceRigState, headPropDetached = false): void {
  // Exact 1:1 port of NEC V60 0xFF070B..0xFF073F:
  //   cmp.b #2, C[R13]        ; Kage (1P slot 2 / 2P slot 14)
  //   mov.w #200, R9          ; R9 = 0x0200 -> ONLY bit 9 (part 0 = skull/hood) may vary;
  //   ...                     ; parts 1..8 (eyes, brows, AND mouth part 8) are FORCED to variant 0
  //                           ; while Kage's ninja mask is on, so his masked mouth NEVER opens!
  const isKageMasked =
    (rig.def.fighterId === 'kage' || rig.def.fighterId === 'kage-2p') && !headPropDetached;
  for (let p = 0; p < 9; p++) {
    if (!rig.def.parts[p]) continue;
    const variantIdx = isKageMasked && p >= 1 ? 0 : rig.partFrameIdx[p];
    showPartVariant(rig, p, variantIdx);
  }
}

/**
 * Exact 1:1 port of V60 0xFF06AC (30Hz facial expression sequencer) + 0xFF06FF (9-part renderer)
 * + 0xFEACFD (odd->even reverse closing transition).
 */
export function stepV60FaceRig(
  rig: V60FaceRigState,
  state: string,
  stateFrame: number,
  victoryVariant: number,
  dtSec: number,
  headPropDetached = false
): void {
  // V60 0xFF8888: If Pai's hat or Kage's headband was knocked off, display the bare head (staticHead)!
  if (headPropDetached) {
    setFaceActive(rig, false);
    return;
  }

  // 1. Determine V60 0xF8 / 0xFEB65E / 0xFEACFD expression transitions
  if (state === 'victory') {
    const cue = getVictoryExpressionCue(rig.def.fighterId, victoryVariant);
    const key = `vic:${victoryVariant}`;
    if (rig.lastModeKey !== key && stateFrame < cue.triggerFrame60) {
      // Entering victory pose before 0xF8 trigger: reset to neutral closed expression (variant 0)
      rig.lastModeKey = key;
      rig.exprCmd = 0;
      rig.exprFrame30 = 0;
      rig.victoryHoldSec = 0;
      rig.partFrameIdx.fill(0);
    }
    if (stateFrame >= cue.triggerFrame60 && rig.lastModeKey !== `${key}:fired`) {
      // Fire exact V60 opcode 0xF8 (0xFEDD97): 16E5 = exprId, 16E6 = 0!
      rig.lastModeKey = `${key}:fired`;
      rig.exprCmd = cue.exprId;
      rig.exprFrame30 = 0;
      rig.stepAccum30 = 0;
      rig.victoryHoldSec = 0;
      rig.partFrameIdx.fill(0);
    }
    // After finishing the odd opening script (bit 7 set) and holding during the victory shout (~1.25s),
    // execute V60 0xFEACFD odd->even reverse closing script (1->2, 5->6) so the mouth closes cleanly!
    if ((rig.exprCmd & 0x80) !== 0) {
      const baseId = rig.exprCmd & 0x7f;
      if (baseId > 0 && (baseId & 1) === 1) {
        rig.victoryHoldSec += dtSec;
        if (rig.victoryHoldSec >= 1.25 && rig.def.scripts.has(baseId + 1)) {
          rig.exprCmd = baseId + 1;
          rig.exprFrame30 = 0;
          rig.victoryHoldSec = 0;
        }
      }
    }
  } else if (state === 'hitstun' || state === 'juggle' || state === 'ko') {
    // V60 0xFEB65E: mov.b #3, 16E5[R25] (wincing / gritted-teeth expression!)
    if (rig.lastModeKey !== 'pain') {
      rig.lastModeKey = 'pain';
      rig.exprCmd = 3;
      rig.exprFrame30 = 0;
      rig.stepAccum30 = 0;
      rig.victoryHoldSec = 0;
      rig.partFrameIdx.fill(0);
    }
  } else {
    // Returning to normal combat / idle: V60 0xFEACFD odd->even closing transition!
    if (rig.lastModeKey !== 'neutral') {
      rig.lastModeKey = 'neutral';
      const baseId = rig.exprCmd & 0x7f;
      if (baseId > 0 && (baseId & 1) === 1 && rig.def.scripts.has(baseId + 1)) {
        rig.exprCmd = baseId + 1;
        rig.exprFrame30 = 0;
        rig.stepAccum30 = 0;
      } else if (baseId === 0) {
        rig.partFrameIdx.fill(0);
      }
    }
  }

  // 2. Step V60 0xFF06AC at exact 30Hz (33.33ms per step)
  const activeId = rig.exprCmd & 0x7f;
  const done = (rig.exprCmd & 0x80) !== 0;

  if (activeId > 0) {
    const script = rig.def.scripts.get(activeId);
    if (!script) {
      rig.exprCmd = 0;
      rig.partFrameIdx.fill(0);
    } else if (!done) {
      rig.stepAccum30 += Math.max(0, Math.min(0.1, dtSec));
      const STEP_30HZ = 1 / 30;
      if (rig.exprFrame30 === 0) {
        rig.stepAccum30 = Math.max(rig.stepAccum30, STEP_30HZ);
      }
      while (rig.stepAccum30 >= STEP_30HZ && (rig.exprCmd & 0x80) === 0) {
        rig.stepAccum30 -= STEP_30HZ;
        let nextF = rig.exprFrame30 + 1;
        if (nextF >= script.length) {
          rig.exprCmd |= 0x80; // V60 ff06d8: set1 #7, 9[R14]
          nextF = script.length;
        }
        rig.exprFrame30 = nextF;
        const sampleIdx = Math.max(0, Math.min(script.length - 1, nextF - 1));
        for (const tr of script.tracks) {
          rig.partFrameIdx[tr.partIdx] = tr.frames[sampleIdx];
        }
      }
    } else if ((activeId & 1) === 0) {
      // Even (closing) script completed back to neutral -> hold neutral variant 0 on the 9-part ROM head!
      rig.exprCmd = 0;
      rig.partFrameIdx.fill(0);
    }
  }

  // 3. Always render the 9-part ROM head (V60 0xFF06FF) so 1P/2P colors & Pai's hat stay 100% authentic!
  setFaceActive(rig, true);
  applyAllFaceParts(rig, headPropDetached);
}
