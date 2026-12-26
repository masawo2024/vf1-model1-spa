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
  start30: number;
  end30: number;
  camCue30: number;
  p1Id: string;
  p2Id: string;
  stageRingId: string;
  p1Start: [number, number];
  p2Start: [number, number];
  p1Name: string;
  p2Name: string;
  subtitle: string;
  /** Synchronized clash reaction for Actor 1 when Actor 0's ROM strike connects */
  p2React: 'hitstun' | 'guard' | 'knockdown' | 'throw_down';
  /** 30Hz impact delay matching the active ROM clip's real strike peak */
  hitDelay30: number;
  /** Per-cut Model 1 camera profile: [distBefore, distAfter, camYBefore, camYAfter, yawBefore, yawAfter] */
  camProfile: [number, number, number, number, number, number];
}

export interface V60ChoreoEvent {
  frame30: number;
  actor: 0 | 1;
  bank: 1 | 2;
  id: number;
  flags: number;
}

/**
 * 1993 Sega Model 1 Virtua Fighter 1 Opening Attract Demo (ROM 0x122d7..0x124af).
 *   - 7 fighter pairs       @ 0x122d7 / 0x1234e
 *   - 22 motion events      @ 0x123cc..0x1244f
 *   - 8 camera beat cues    @ 0x12450..0x1245f
 *   - 10 clash/voice cues   @ 0x12460..0x124af ([110,111,194,282,360,440,528,591,592,682])
 */
export const V60_OPENING_CAM_CUES_30 = [100, 193, 281, 359, 439, 528, 590, 681] as const;

export const V60_OPENING_CUTS: AttractCutSpec[] = [
  {
    id: 'cut1_sarah_vs_kage',
    start30: 82,
    end30: 150,
    camCue30: 100,
    p1Id: 'sarah',
    p2Id: 'kage',
    stageRingId: 'jacky', // Stage 1 Beach (bright sky & clouds, NOT Sarah's dark night city!)
    p1Start: [-0.62, 0.0],
    p2Start: [0.62, 0.0],
    p1Name: 'SARAH BRYANT',
    p2Name: 'KAGE-MARU',
    subtitle: 'MARTIAL ARTS vs HAGAKURE-RYU',
    p2React: 'knockdown',
    hitDelay30: 11,
    camProfile: [3.45, 2.65, 1.02, 0.86, -0.26, 0.22],
  },
  {
    id: 'cut2_pai_vs_jacky',
    start30: 194,
    end30: 262,
    camCue30: 213,
    p1Id: 'pai',
    p2Id: 'jacky-2p',
    stageRingId: 'pai',
    p1Start: [-0.62, 0.0],
    p2Start: [0.48, 0.0],
    p1Name: 'PAI CHAN',
    p2Name: 'JACKY BRYANT',
    subtitle: 'MIZONGQUAN vs JEET KUNE DO',
    p2React: 'hitstun',
    hitDelay30: 10,
    camProfile: [2.85, 2.55, 0.88, 0.80, 0.24, -0.18],
  },
  {
    id: 'cut3_jeffry_vs_wolf',
    start30: 270,
    end30: 348,
    camCue30: 281,
    p1Id: 'jeffry',
    p2Id: 'wolf',
    stageRingId: 'wolf',
    p1Start: [-0.56, 0.0],
    p2Start: [0.54, 0.0],
    p1Name: 'JEFFRY McWILD',
    p2Name: 'WOLF HAWKFIELD',
    subtitle: 'PANKRATION vs PRO WRESTLING',
    p2React: 'knockdown',
    hitDelay30: 10,
    camProfile: [3.25, 2.85, 0.74, 0.90, -0.22, 0.20],
  },
  {
    id: 'cut4_sarah_vs_lau',
    start30: 360,
    end30: 408,
    camCue30: 378,
    p1Id: 'sarah',
    p2Id: 'lau',
    stageRingId: 'lau',
    p1Start: [-0.58, 0.0],
    p2Start: [0.56, 0.0],
    p1Name: 'SARAH BRYANT',
    p2Name: 'LAU CHAN',
    subtitle: 'MARTIAL ARTS vs KOEN-KEN',
    p2React: 'knockdown',
    hitDelay30: 9,
    camProfile: [2.95, 2.60, 0.94, 0.82, 0.26, -0.22],
  },
  {
    id: 'cut5_kage_vs_sarah',
    start30: 416,
    end30: 478,
    camCue30: 439,
    p1Id: 'kage',
    p2Id: 'sarah',
    stageRingId: 'kage',
    p1Start: [-0.58, 0.0],
    p2Start: [0.56, 0.0],
    p1Name: 'KAGE-MARU',
    p2Name: 'SARAH BRYANT',
    subtitle: 'HAGAKURE-RYU vs MARTIAL ARTS',
    p2React: 'throw_down',
    hitDelay30: 12,
    camProfile: [3.35, 2.90, 0.80, 1.08, -0.25, 0.16],
  },
  {
    id: 'cut6_jacky_vs_jeffry',
    start30: 500,
    end30: 572,
    camCue30: 528,
    p1Id: 'jacky',
    p2Id: 'jeffry',
    stageRingId: 'jacky',
    p1Start: [-0.62, 0.0],
    p2Start: [0.56, 0.0],
    p1Name: 'JACKY BRYANT',
    p2Name: 'JEFFRY McWILD',
    subtitle: 'JEET KUNE DO vs PANKRATION',
    p2React: 'knockdown',
    hitDelay30: 11,
    camProfile: [3.40, 2.75, 0.98, 0.84, 0.22, -0.24],
  },
  {
    id: 'cut7_akira_vs_lau',
    start30: 680,
    end30: 785,
    camCue30: 726,
    p1Id: 'akira',
    p2Id: 'lau',
    stageRingId: 'akira',
    p1Start: [-0.70, 0.0],
    p2Start: [0.42, 0.10],
    p1Name: 'AKIRA YUKI',
    p2Name: 'LAU CHAN',
    subtitle: 'BAJIQUAN — VIRTUA FIGHTER (1993)',
    p2React: 'knockdown',
    hitDelay30: 7,
    camProfile: [3.05, 2.38, 0.84, 1.08, -0.28, 0.18],
  },
];

export const V60_CHOREO_EVENTS: V60ChoreoEvent[] = [
  // Actor 0 (Left) — 19 exact V60 ROM records @ 0x123cc..0x1243d
  { frame30: 90, actor: 0, bank: 1, id: 1, flags: 0x0000 },   // High Kick
  { frame30: 100, actor: 0, bank: 1, id: 9, flags: 0x0000 },  // Spin Sweep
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
  { frame30: 728, actor: 0, bank: 2, id: 1, flags: 0x0000 },  // Akira Mouko Kouhazan
  // Actor 1 (Right) — 3 exact V60 ROM records @ 0x1243e..0x1244f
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

const CUT_DURATIONS_60 = V60_OPENING_CUTS.map((c) => Math.max(2, (c.end30 - c.start30) * 2));
const ACT1_FRAMES = CUT_DURATIONS_60.reduce((a, b) => a + b, 0);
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

export class Vf1AttractDemoDirector {
  public active = false;
  private tick = 0;
  private lastSceneKey = '';
  private lastCamCueKey = '';
  private lastSfxEventKey = '';

  public start(): void {
    this.active = true;
    this.tick = 0;
    this.lastSceneKey = '';
    this.lastCamCueKey = '';
    this.lastSfxEventKey = '';
  }

  public stop(): void {
    this.active = false;
    this.tick = 0;
    this.lastSceneKey = '';
    this.lastCamCueKey = '';
    this.lastSfxEventKey = '';
  }

  public step(): AttractFrameOutput | null {
    if (!this.active) return null;

    const t = this.tick % TOTAL_LOOP_FRAMES;
    this.tick++;

    if (t < ACT1_FRAMES) {
      let rem = t;
      let cutIdx = 0;
      while (cutIdx < V60_OPENING_CUTS.length - 1 && rem >= CUT_DURATIONS_60[cutIdx]) {
        rem -= CUT_DURATIONS_60[cutIdx];
        cutIdx++;
      }
      const cut = V60_OPENING_CUTS[cutIdx];
      const dur60 = CUT_DURATIONS_60[cutIdx];
      const local60 = rem;
      const localP = Math.min(1, local60 / Math.max(1, dur60));
      const f30 = cut.start30 + local60 * 0.5;

      const sceneKey = `v60:${cut.id}`;
      const swapped = sceneKey !== this.lastSceneKey;
      this.lastSceneKey = sceneKey;

      const pastCue = f30 >= cut.camCue30 ? 1 : 0;
      const camCueKey = `${sceneKey}:${pastCue}`;
      const camHardCut = swapped || camCueKey !== this.lastCamCueKey;
      this.lastCamCueKey = camCueKey;

      const sfxEvents: CombatSfxEvent[] = [];
      const dx0 = cut.p2Start[0] - cut.p1Start[0];
      const dz0 = cut.p2Start[1] - cut.p1Start[1];
      const yaw1 = Math.atan2(dx0, dz0);
      const yaw2 = yaw1 + Math.PI;

      // Advance fighters smoothly into crisp contact range (≈0.92m gap at strike impact!)
      const closeIn = Math.min(1, localP * 2.5) * 0.14;
      const p1 = makeActor(cut.p1Id, cut.p1Start[0] + closeIn, cut.p1Start[1], yaw1);
      const p2 = makeActor(cut.p2Id, cut.p2Start[0] - closeIn * 0.4, cut.p2Start[1], yaw2);

      const ev0 = findActiveChoreoEvent(0, cut.start30, f30);
      const ev1 = findActiveChoreoEvent(1, cut.start30, f30);
      const hitDelay = cut.hitDelay30;

      if (ev0) {
        const age30 = Math.max(0, f30 - ev0.frame30);
        p1.directRomMotion = {
          bank: ev0.bank,
          id: ev0.id,
          frameFloat: age30,
          loop: false,
          useRomY: true,
        };
        const sfxKey = `0:${ev0.frame30}:${ev0.bank}:${ev0.id}`;
        if (age30 >= hitDelay && sfxKey !== this.lastSfxEventKey) {
          this.lastSfxEventKey = sfxKey;
          sfxEvents.push({
            kind: ev0.flags === 0x000f || cutIdx === 6 ? 'hitCounter' : 'hitHeavy',
            whooshTier: ev0.bank === 2 ? 'heavy' : 'medium',
            fighterId: cut.p1Id,
          });
        }
      } else {
        p1.state = 'walk_fwd';
        p1.stateFrame = local60;
      }

      // Drive Actor 1 with its exact ROM event if active, OR smooth impact-synced hit/knockdown response!
      if (ev1 && f30 - ev1.frame30 < hitDelay) {
        p2.directRomMotion = {
          bank: ev1.bank,
          id: ev1.id,
          frameFloat: Math.max(0, f30 - ev1.frame30),
          loop: false,
          useRomY: true,
        };
      } else if (ev0 && f30 - ev0.frame30 >= hitDelay) {
        const reactAge60 = Math.floor((f30 - ev0.frame30 - hitDelay) * 2);
        const knockEase = 1 - Math.exp(-reactAge60 / 12);
        if (cut.p2React === 'knockdown' || cut.p2React === 'throw_down') {
          p2.state = 'knockdown';
          p2.stateFrame = reactAge60;
          p2.x += knockEase * 0.92;
          p2.postThrowDown = cut.p2React === 'throw_down';
        } else if (cut.p2React === 'guard') {
          p2.state = 'guard_high';
          p2.stateFrame = reactAge60;
        } else {
          p2.state = 'hitstun';
          p2.stateFrame = reactAge60;
          p2.x += knockEase * 0.36;
        }
      } else {
        p2.state = 'idle';
        p2.stateFrame = local60;
      }

      // Distinct per-cut Model 1 broadcast camera angles (staying forward-facing so the ROM panorama fills behind!)
      const showTitle = cutIdx === 6 && f30 >= 736;
      const midX = (p1.x + p2.x) * 0.5;
      const midZ = (p1.z + p2.z) * 0.5;
      const [d0, d1, y0, y1, yawA, yawB] = cut.camProfile;
      const camEase = pastCue ? Math.min(1, (f30 - cut.camCue30) / Math.max(1, cut.end30 - cut.camCue30)) : localP * 0.5;
      const camDist = showTitle ? 2.48 : d0 + (d1 - d0) * camEase;
      const camY = showTitle ? 1.04 : y0 + (y1 - y0) * camEase;
      const camYaw = yawA + (yawB - yawA) * localP;
      const camPos: [number, number, number] = [
        midX + Math.sin(camYaw) * camDist,
        camY,
        midZ + Math.cos(camYaw) * camDist,
      ];
      const camLook: [number, number, number] = [midX, showTitle ? 1.22 : 1.12, midZ];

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
        sfxEvents,
        ui: {
          showTitle,
          profileName: showTitle ? '' : `${cut.p1Name} vs ${cut.p2Name}`,
          profileStyle: showTitle ? '' : cut.subtitle,
          profileCountry: '',
          showDemoBadge: false,
        },
      };
    }

    // === ACT 2: LIVE 1V1 CPU-VS-CPU ARCADE DEMO BOUT (AKIRA vs JACKY on STAGE 1 BEACH!) ===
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
