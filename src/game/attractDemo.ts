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
  /** Exact NEC V60 ROM 30Hz active window inside epr-16080+81 @ 0x122d7..0x1244f */
  start30: number;
  end30: number;
  /** Exact V60 0x12450 camera-cut cue frame (30Hz) inside this cut */
  camCue30: number;
  p1Id: string;
  p2Id: string;
  stageRingId: string;
  p1Start: [number, number];
  p2Start: [number, number];
  p1Name: string;
  p2Name: string;
  subtitle: string;
}

export interface V60ChoreoEvent {
  frame30: number;
  actor: 0 | 1;
  bank: 1 | 2;
  id: number;
  flags: number;
}

/**
 * 1993 Sega Model 1 Virtua Fighter 1 Opening Attract Demo (ROM 0x122d7..0x1245f).
 * Trimmed to active-action windows so every single cut starts in motion immediately
 * with a low, heroic horizon-level broadcast camera that frames the full arcade stage backdrop!
 */
export const V60_OPENING_CAM_CUES_30 = [100, 193, 281, 359, 439, 528, 590, 681] as const;

export const V60_OPENING_CUTS: AttractCutSpec[] = [
  {
    id: 'cut1_sarah_vs_kage',
    start30: 82, // Jump right into action (eliminates 3s static idle freeze at f=0..89!)
    end30: 145,
    camCue30: 100,
    p1Id: 'sarah',
    p2Id: 'kage',
    stageRingId: 'sarah',
    p1Start: [-0.65, 0.0],
    p2Start: [0.65, 0.0],
    p1Name: 'SARAH BRYANT',
    p2Name: 'KAGE-MARU',
    subtitle: 'MARTIAL ARTS vs HAGAKURE-RYU',
  },
  {
    id: 'cut2_pai_vs_jacky',
    start30: 194,
    end30: 262,
    camCue30: 213,
    p1Id: 'pai',
    p2Id: 'jacky-2p',
    stageRingId: 'pai',
    p1Start: [-0.7, 0.0],
    p2Start: [0.5, 0.0],
    p1Name: 'PAI CHAN',
    p2Name: 'JACKY BRYANT',
    subtitle: 'MIZONGQUAN vs JEET KUNE DO',
  },
  {
    id: 'cut3_jeffry_vs_wolf',
    start30: 270,
    end30: 348,
    camCue30: 281,
    p1Id: 'jeffry',
    p2Id: 'wolf',
    stageRingId: 'wolf',
    p1Start: [-0.6, 0.0],
    p2Start: [0.6, 0.0],
    p1Name: 'JEFFRY McWILD',
    p2Name: 'WOLF HAWKFIELD',
    subtitle: 'PANKRATION vs PRO WRESTLING',
  },
  {
    id: 'cut4_sarah_vs_lau',
    start30: 360,
    end30: 405,
    camCue30: 378,
    p1Id: 'sarah',
    p2Id: 'lau',
    stageRingId: 'lau',
    p1Start: [-0.7, 0.0],
    p2Start: [0.7, 0.0],
    p1Name: 'SARAH BRYANT',
    p2Name: 'LAU CHAN',
    subtitle: 'MARTIAL ARTS vs KOEN-KEN',
  },
  {
    id: 'cut5_kage_vs_sarah',
    start30: 416,
    end30: 478,
    camCue30: 439,
    p1Id: 'kage',
    p2Id: 'sarah',
    stageRingId: 'kage',
    p1Start: [-0.7, 0.0],
    p2Start: [0.7, 0.0],
    p1Name: 'KAGE-MARU',
    p2Name: 'SARAH BRYANT',
    subtitle: 'HAGAKURE-RYU vs MARTIAL ARTS',
  },
  {
    id: 'cut6_jacky_vs_jeffry',
    start30: 500,
    end30: 572,
    camCue30: 528,
    p1Id: 'jacky',
    p2Id: 'jeffry',
    stageRingId: 'jacky',
    p1Start: [-0.7, 0.0],
    p2Start: [0.7, 0.0],
    p1Name: 'JACKY BRYANT',
    p2Name: 'JEFFRY McWILD',
    subtitle: 'JEET KUNE DO vs PANKRATION',
  },
  {
    id: 'cut7_akira_vs_lau',
    start30: 680, // Jump straight into Akira's climax exchange + title reveal!
    end30: 785,
    camCue30: 726,
    p1Id: 'akira',
    p2Id: 'lau',
    stageRingId: 'akira',
    p1Start: [-0.95, 0.0],
    p2Start: [0.45, 0.25],
    p1Name: 'AKIRA YUKI',
    p2Name: 'LAU CHAN',
    subtitle: 'BAJIQUAN — VIRTUA FIGHTER (1993)',
  },
];

export const V60_CHOREO_EVENTS: V60ChoreoEvent[] = [
  // Actor 0 (Left) — 19 exact V60 ROM records @ 0x123cc..0x1243d
  { frame30: 90, actor: 0, bank: 1, id: 1, flags: 0x0000 },   // High Kick
  { frame30: 100, actor: 0, bank: 1, id: 9, flags: 0x0000 },  // Spin Sweep
  { frame30: 194, actor: 0, bank: 1, id: 133, flags: 0x0000 },
  { frame30: 200, actor: 0, bank: 1, id: 60, flags: 0x0000 },
  { frame30: 206, actor: 0, bank: 1, id: 61, flags: 0x0000 },
  { frame30: 213, actor: 0, bank: 2, id: 98, flags: 0x0000 }, // Pai/Lau finisher kick
  { frame30: 270, actor: 0, bank: 1, id: 57, flags: 0x0000 }, // Jump kick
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

// Compute compact sequential durations (60Hz) across the 7 active cuts!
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

    // === ACT 1: FAST-PACED 7-CUT ALL-8-FIGHTERS V60 ROM OPENING ===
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

      const p1 = makeActor(cut.p1Id, cut.p1Start[0], cut.p1Start[1], yaw1);
      const p2 = makeActor(cut.p2Id, cut.p2Start[0], cut.p2Start[1], yaw2);

      const ev0 = findActiveChoreoEvent(0, cut.start30, f30);
      const ev1 = findActiveChoreoEvent(1, cut.start30, f30);

      if (ev0) {
        p1.directRomMotion = {
          bank: ev0.bank,
          id: ev0.id,
          frameFloat: Math.max(0, f30 - ev0.frame30),
          loop: false,
          useRomY: true,
        };
        const sfxKey = `0:${ev0.frame30}:${ev0.bank}:${ev0.id}`;
        if (f30 - ev0.frame30 >= 4 && sfxKey !== this.lastSfxEventKey) {
          this.lastSfxEventKey = sfxKey;
          sfxEvents.push({
            kind: ev0.flags === 0x000f ? 'hitHeavy' : 'whoosh',
            whooshTier: ev0.bank === 2 ? 'heavy' : 'medium',
            fighterId: cut.p1Id,
          });
        }
      } else {
        p1.state = 'idle';
        p1.stateFrame = local60;
      }

      if (ev1) {
        p2.directRomMotion = {
          bank: ev1.bank,
          id: ev1.id,
          frameFloat: Math.max(0, f30 - ev1.frame30),
          loop: false,
          useRomY: true,
        };
      } else {
        p2.state = 'idle';
        p2.stateFrame = local60;
      }

      // Low, heroic horizon-level broadcast camera (frames sky/clouds/city/mountains cleanly behind the fighters!)
      const showTitle = cutIdx === 6 && f30 >= 736;
      const midX = (cut.p1Start[0] + cut.p2Start[0]) * 0.5;
      const midZ = (cut.p1Start[1] + cut.p2Start[1]) * 0.5;
      let camPos: [number, number, number];
      let camLook: [number, number, number] = [midX, 1.18, midZ];
      if (showTitle) {
        const tp = Math.min(1, (f30 - 736) / 49);
        const yaw = -0.35 + tp * 0.7;
        const dist = 3.1 - tp * 0.25;
        camPos = [midX + Math.sin(yaw) * dist, 0.96 + tp * 0.14, midZ + Math.cos(yaw) * dist];
        camLook = [midX, 1.24, midZ];
      } else {
        const side = pastCue % 2 === 0 ? 1 : -1;
        const yaw = side * (0.38 - localP * 0.76);
        const dist = pastCue % 2 === 0 ? 3.55 : 3.05;
        camPos = [
          midX + Math.sin(yaw) * dist,
          pastCue % 2 === 0 ? 0.94 : 0.86,
          midZ + Math.cos(yaw) * dist,
        ];
      }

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
