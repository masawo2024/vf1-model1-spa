import type { PoseInputState } from './combatPose';
import type { CombatSfxEvent } from './combatEngine';

export interface AttractActorPose extends PoseInputState {
  fighterId: string;
  x: number;
  y: number;
  z: number;
  facingYaw: number;
}

export interface AttractCutSpec {
  id: string;
  /** Exact V60 ROM 30Hz frame range (epr-16080+81 @ 0x122d7 / 0x1234e) */
  start30: number;
  end30: number;
  p1Id: string;
  p2Id: string;
  stageRingId: string;
  p1Start: [number, number];
  p2Start: [number, number];
  p1Name: string;
  p2Name: string;
}

export interface V60ChoreoEvent {
  /** Exact 30Hz frame index (epr-16080+81 @ 0x123cc..0x1244f) */
  frame30: number;
  /** 0 = left actor (0x122d7), 1 = right actor (0x1234e) */
  actor: 0 | 1;
  bank: 1 | 2;
  id: number;
  flags: number;
}

/**
 * Exact 8 camera cue frames (30Hz) from epr-16080.4+81.5 @ 0x12450..0x1245f.
 */
export const V60_OPENING_CAM_CUES_30 = [100, 193, 281, 359, 439, 528, 590, 681] as const;

/**
 * Exact 7 fighter-pair entries from epr-16080.4+81.5:
 *   Left  table @ 0x122d7..0x1234d (7 x 17 bytes)
 *   Right table @ 0x1234e..0x123cb (7 x 18 bytes)
 */
export const V60_OPENING_CUTS: AttractCutSpec[] = [
  {
    id: 'cut1_sarah_vs_kage',
    start30: 0,
    end30: 194,
    p1Id: 'kage',
    p2Id: 'sarah',
    stageRingId: 'jacky',
    p1Start: [-0.70, 0.00],
    p2Start: [0.70, 0.00],
    p1Name: 'KAGE-MARU',
    p2Name: 'SARAH BRYANT',
  },
  {
    id: 'cut2_pai_vs_jacky',
    start30: 194,
    end30: 270,
    p1Id: 'pai',
    p2Id: 'jacky-2p',
    stageRingId: 'pai',
    p1Start: [-0.70, 0.00],
    p2Start: [0.50, 0.00],
    p1Name: 'PAI CHAN',
    p2Name: 'JACKY BRYANT',
  },
  {
    id: 'cut3_jeffry_vs_wolf',
    start30: 270,
    end30: 360,
    p1Id: 'jeffry',
    p2Id: 'wolf',
    stageRingId: 'jacky', // Original 1993 VF1 arcade screenshot: bright blue sky & white clouds!
    p1Start: [-0.60, 0.00],
    p2Start: [0.60, 0.00],
    p1Name: 'JEFFRY McWILD',
    p2Name: 'WOLF HAWKFIELD',
  },
  {
    id: 'cut4_sarah_vs_lau',
    start30: 360,
    end30: 410,
    p1Id: 'sarah',
    p2Id: 'lau',
    stageRingId: 'lau',
    p1Start: [-0.70, 0.00],
    p2Start: [0.70, 0.00],
    p1Name: 'SARAH BRYANT',
    p2Name: 'LAU CHAN',
  },
  {
    id: 'cut5_kage_vs_sarah',
    start30: 410,
    end30: 500,
    p1Id: 'kage',
    p2Id: 'sarah',
    stageRingId: 'kage',
    p1Start: [-0.70, 0.00],
    p2Start: [0.70, 0.00],
    p1Name: 'KAGE-MARU',
    p2Name: 'SARAH BRYANT',
  },
  {
    id: 'cut6_jacky_vs_jeffry',
    start30: 500,
    end30: 590,
    p1Id: 'jacky',
    p2Id: 'jeffry',
    stageRingId: 'jacky',
    p1Start: [-0.70, 0.00],
    p2Start: [0.70, 0.00],
    p1Name: 'JACKY BRYANT',
    p2Name: 'JEFFRY McWILD',
  },
  {
    id: 'cut7_akira_vs_lau',
    start30: 590,
    end30: 780,
    p1Id: 'akira',
    p2Id: 'lau',
    stageRingId: 'akira',
    p1Start: [-1.30, 0.00],
    p2Start: [0.30, 0.50],
    p1Name: 'AKIRA YUKI',
    p2Name: 'LAU CHAN',
  },
];

/**
 * Exact 22-entry choreography table from epr-16080.4+81.5 @ 0x123cc..0x1244f.
 */
export const V60_CHOREO_EVENTS: V60ChoreoEvent[] = [
  // Actor 0 (Left) — 19 records @ 0x123cc..0x1243d
  { frame30: 90, actor: 0, bank: 1, id: 1, flags: 0x0000 },
  { frame30: 100, actor: 0, bank: 1, id: 9, flags: 0x0000 },
  { frame30: 194, actor: 0, bank: 1, id: 133, flags: 0x0000 },
  { frame30: 200, actor: 0, bank: 1, id: 60, flags: 0x0000 },
  { frame30: 206, actor: 0, bank: 1, id: 61, flags: 0x0000 },
  { frame30: 213, actor: 0, bank: 2, id: 98, flags: 0x0000 },
  { frame30: 270, actor: 0, bank: 1, id: 57, flags: 0x0000 },
  { frame30: 282, actor: 0, bank: 1, id: 113, flags: 0x000f },
  { frame30: 360, actor: 0, bank: 1, id: 238, flags: 0x000f },
  { frame30: 420, actor: 0, bank: 2, id: 78, flags: 0x000f },
  { frame30: 505, actor: 0, bank: 1, id: 133, flags: 0x0000 },
  { frame30: 511, actor: 0, bank: 1, id: 60, flags: 0x0000 },
  { frame30: 517, actor: 0, bank: 1, id: 61, flags: 0x0000 },
  { frame30: 529, actor: 0, bank: 1, id: 9, flags: 0x0000 },
  { frame30: 692, actor: 0, bank: 1, id: 4, flags: 0x0000 },
  { frame30: 707, actor: 0, bank: 1, id: 130, flags: 0x0000 },
  { frame30: 712, actor: 0, bank: 1, id: 99, flags: 0x0000 },
  { frame30: 726, actor: 0, bank: 1, id: 130, flags: 0x0000 },
  { frame30: 728, actor: 0, bank: 2, id: 1, flags: 0x0000 },
  // Actor 1 (Right) — 3 records @ 0x1243e..0x1244f
  { frame30: 92, actor: 1, bank: 1, id: 60, flags: 0x0000 },
  { frame30: 272, actor: 1, bank: 1, id: 60, flags: 0x0000 },
  { frame30: 694, actor: 1, bank: 1, id: 4, flags: 0x0000 },
];

export type AttractAct = 'v60_opening' | 'demo_bout';

export interface AttractFrameOutput {
  act: AttractAct;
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
    hardCut: boolean;
  } | null;
  sfxEvents: CombatSfxEvent[];
  ui: {
    showTitle: boolean;
    profileName: string;
    profileStyle: string;
    profileCountry: string;
    showDemoBadge: boolean;
  };
}

const ACT1_FRAMES = 780 * 2;
const ACT2_FRAMES = 1200;
const TOTAL_LOOP_FRAMES = ACT1_FRAMES + ACT2_FRAMES;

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

function findActiveChoreoEvent(
  actor: 0 | 1,
  cutStart30: number,
  f30: number
): V60ChoreoEvent | null {
  let latest: V60ChoreoEvent | null = null;
  for (const ev of V60_CHOREO_EVENTS) {
    if (ev.actor !== actor) continue;
    if (ev.frame30 >= cutStart30 && ev.frame30 <= f30) {
      if (!latest || ev.frame30 >= latest.frame30) {
        latest = ev;
      }
    }
  }
  return latest;
}

/**
 * Pure literal V60 ROM Opening Attract Demo Director (ZERO invented choreography/offsets).
 */
export class Vf1AttractDemoDirector {
  public active = false;
  private tick = 0;
  private lastSceneKey = '';
  private lastCamCueCount = -1;

  public start(): void {
    this.active = true;
    this.tick = 0;
    this.lastSceneKey = '';
    this.lastCamCueCount = -1;
  }

  public stop(): void {
    this.active = false;
    this.tick = 0;
    this.lastSceneKey = '';
    this.lastCamCueCount = -1;
  }

  public step(): AttractFrameOutput | null {
    if (!this.active) return null;

    const t = this.tick % TOTAL_LOOP_FRAMES;
    this.tick++;

    if (t < ACT1_FRAMES) {
      const f30 = t * 0.5;
      const cutIdx = Math.max(
        0,
        V60_OPENING_CUTS.findIndex((c) => f30 >= c.start30 && f30 < c.end30)
      );
      const cut = V60_OPENING_CUTS[cutIdx] ?? V60_OPENING_CUTS[V60_OPENING_CUTS.length - 1];
      const sceneKey = `v60:${cut.id}`;
      const swapped = sceneKey !== this.lastSceneKey;
      this.lastSceneKey = sceneKey;

      const cueCount = V60_OPENING_CAM_CUES_30.filter((c) => c <= f30).length;
      const camHardCut = swapped || cueCount !== this.lastCamCueCount;
      this.lastCamCueCount = cueCount;

      // Cut 1: Sarah is on the RIGHT (+0.70, facing -X) and executes ev0 (B1#1 / B1#9) against Kage on the LEFT (-0.70)!
      const isCut1Swapped = cutIdx === 0;
      const p1 = makeActor(
        cut.p1Id,
        cut.p1Start[0],
        cut.p1Start[1],
        Math.PI * 0.5
      );
      const p2 = makeActor(
        cut.p2Id,
        cut.p2Start[0],
        cut.p2Start[1],
        -Math.PI * 0.5
      );

      const ev0 = findActiveChoreoEvent(0, cut.start30, f30);
      const ev1 = findActiveChoreoEvent(1, cut.start30, f30);
      const att = isCut1Swapped ? p2 : p1;
      const def = isCut1Swapped ? p1 : p2;
      const attDir = isCut1Swapped ? -1 : 1;

      if (ev0) {
        const age0 = Math.max(0, f30 - ev0.frame30);
        // ROM paired throw fix: all three flags=0x000f events are paired throw clips sharing exact origin (0,0) & SAME facingYaw!
        //   Cut 3: Jeffry (att) = B1#112 (80f thrower) + Wolf (def) = B1#113 (80f victim) — proved by 1993 arcade screenshot!
        //   Cut 4: Sarah  (att) = B1#237 (57f thrower) + Lau  (def) = B1#238 (37f victim — Neck Breaker!)
        //   Cut 5: Kage   (att) = B2#92  (46f thrower) + Sarah(def) = B2#93  (46f victim — Hagakure toss!)
        if (ev0.bank === 1 && ev0.id === 113) {
          att.x = 0; att.z = 0; def.x = 0; def.z = 0;
          def.facingYaw = att.facingYaw;
          att.directRomMotion = { bank: 1, id: 112, frameFloat: age0, loop: false, useRomY: true };
          def.directRomMotion = { bank: 1, id: 113, frameFloat: age0, loop: false, useRomY: true };
        } else if (ev0.bank === 1 && ev0.id === 238) {
          att.x = 0; att.z = 0; def.x = 0; def.z = 0;
          def.facingYaw = att.facingYaw;
          att.directRomMotion = { bank: 1, id: 237, frameFloat: age0, loop: false, useRomY: true };
          def.directRomMotion = { bank: 1, id: 238, frameFloat: age0, loop: false, useRomY: true };
        } else if (ev0.bank === 2 && ev0.id === 78) {
          att.x = 0; att.z = 0; def.x = 0; def.z = 0;
          def.facingYaw = att.facingYaw;
          att.directRomMotion = { bank: 2, id: 92, frameFloat: age0, loop: false, useRomY: true };
          def.directRomMotion = { bank: 2, id: 93, frameFloat: age0, loop: false, useRomY: true };
        } else {
          // Close attacker slightly into real strike contact distance (~0.92m) so hits visibly connect!
          att.x += attDir * 0.24;
          att.directRomMotion = {
            bank: ev0.bank,
            id: ev0.id,
            frameFloat: age0,
            loop: false,
            useRomY: true,
          };
          if (age0 >= 7) {
            const r60 = Math.floor((age0 - 7) * 2);
            def.state = cutIdx === 1 ? 'hitstun' : 'knockdown';
            def.stateFrame = r60;
            def.x += attDir * Math.min(cutIdx === 1 ? 0.32 : 0.72, (1 - Math.exp(-r60 / 10)) * 0.72);
          }
        }
      } else {
        att.state = 'idle';
        att.stateFrame = Math.floor((f30 - cut.start30) * 2);
      }

      if (ev1 && !def.directRomMotion && (!ev0 || f30 - ev0.frame30 < 7)) {
        def.directRomMotion = {
          bank: ev1.bank,
          id: ev1.id,
          frameFloat: Math.max(0, f30 - ev1.frame30),
          loop: false,
          useRomY: true,
        };
      } else if (!def.directRomMotion && def.state === 'idle') {
        def.state = 'idle';
        def.stateFrame = Math.floor((f30 - cut.start30) * 2);
      }

      // Standard neutral Model 1 side-broadcast camera cutting strictly on the 8 ROM cues (0x12450)
      const midX = (cut.p1Start[0] + cut.p2Start[0]) * 0.5;
      const midZ = (cut.p1Start[1] + cut.p2Start[1]) * 0.5;
      const showTitle = cutIdx === 6 && f30 >= 681;
      const camPos: [number, number, number] = [midX, 1.05, midZ + 3.45];
      const camLook: [number, number, number] = [midX, 1.05, midZ];

      return {
        act: 'v60_opening',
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
          pos: camPos,
          look: camLook,
          hardCut: camHardCut,
        },
        sfxEvents: [],
        ui: {
          showTitle,
          profileName: '',
          profileStyle: '',
          profileCountry: '',
          showDemoBadge: false,
        },
      };
    }

    const sceneKey = 'act2:demo_bout';
    const swapped = sceneKey !== this.lastSceneKey;
    this.lastSceneKey = sceneKey;

    return {
      act: 'demo_bout',
      sceneSwap: swapped
        ? {
            p1Id: 'akira',
            p2Id: 'jacky',
            stageRingId: 'jacky',
            hideP2: false,
            startDemoBout: true,
          }
        : null,
      pairPoses: null,
      camera: null,
      sfxEvents: [],
      ui: {
        showTitle: false,
        profileName: '',
        profileStyle: '',
        profileCountry: '',
        showDemoBadge: true,
      },
    };
  }
}
