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
  /** Exact NEC V60 ROM 30Hz start/end frame range from epr-16080+81 @ 0x122d7..0x124af */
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
  /** Exact 30Hz frame index from V60 ROM 0x123cc..0x1244f */
  frame30: number;
  /** 0 = left actor (0x122d7 table), 1 = right actor (0x1234e table) */
  actor: 0 | 1;
  /** Bank 1 (< 242) or Bank 2 (vid - 242) */
  bank: 1 | 2;
  id: number;
  /** Raw V60 flags field */
  flags: number;
}

/**
 * 100% NEC V60 ROM-EXACT 1993 Virtua Fighter 1 Opening Attract Demo Script!
 * Decoded directly from epr-16080.4 + epr-16081.5:
 *   - Left Fighter table  @ 0x122d7..0x1234d (7 x 17-byte records)
 *   - Right Fighter table @ 0x1234e..0x123cb (7 x 18-byte records)
 *   - Move choreography   @ 0x123cc..0x1244f (22 x 6-byte [frame:u16, vid:u16, flags:u16] records)
 *   - 8 Camera beat cues  @ 0x12450..0x1245f ([100, 193, 281, 359, 439, 528, 590, 681] @ 30Hz)
 */
export const V60_OPENING_CAM_CUES_30 = [100, 193, 281, 359, 439, 528, 590, 681] as const;

export const V60_OPENING_CUTS: AttractCutSpec[] = [
  {
    id: 'cut1_sarah_vs_kage',
    start30: 0,
    end30: 194,
    camCue30: 100, // 0x12450[0]
    p1Id: 'sarah', // L[0]: id=0x06, x=-0.70, z=0.00
    p2Id: 'kage', // R[0]: id=0x02, x=+0.70, z=0.00
    stageRingId: 'sarah',
    p1Start: [-0.7, 0.0],
    p2Start: [0.7, 0.0],
    p1Name: 'SARAH BRYANT',
    p2Name: 'KAGE-MARU',
    subtitle: 'MARTIAL ARTS vs HAGAKURE-RYU',
  },
  {
    id: 'cut2_pai_vs_jacky',
    start30: 194,
    end30: 270,
    camCue30: 193, // 0x12450[1]
    p1Id: 'pai', // L[1]: id=0x07, x=-0.70, z=0.00
    p2Id: 'jacky-2p', // R[1]: id=0x0d, x=+0.50, z=0.00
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
    end30: 360,
    camCue30: 281, // 0x12450[2]
    p1Id: 'jeffry', // L[2]: id=0x08, x=-0.60, z=0.00
    p2Id: 'wolf', // R[2]: id=0x04, x=+0.60, z=0.00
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
    end30: 410,
    camCue30: 359, // 0x12450[3]
    p1Id: 'sarah', // L[3]: id=0x06, x=-0.70, z=0.00
    p2Id: 'lau', // R[3]: id=0x00, x=+0.70, z=0.00
    stageRingId: 'lau',
    p1Start: [-0.7, 0.0],
    p2Start: [0.7, 0.0],
    p1Name: 'SARAH BRYANT',
    p2Name: 'LAU CHAN',
    subtitle: 'MARTIAL ARTS vs KOEN-KEN',
  },
  {
    id: 'cut5_kage_vs_sarah',
    start30: 410,
    end30: 500,
    camCue30: 439, // 0x12450[4]
    p1Id: 'kage', // L[4]: id=0x02, x=-0.70, z=0.00
    p2Id: 'sarah', // R[4]: id=0x06, x=+0.70, z=0.00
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
    end30: 590,
    camCue30: 528, // 0x12450[5]
    p1Id: 'jacky', // L[5]: id=0x0d, x=-0.70, z=0.00
    p2Id: 'jeffry', // R[5]: id=0x08, x=+0.70, z=0.00
    stageRingId: 'jacky',
    p1Start: [-0.7, 0.0],
    p2Start: [0.7, 0.0],
    p1Name: 'JACKY BRYANT',
    p2Name: 'JEFFRY McWILD',
    subtitle: 'JEET KUNE DO vs PANKRATION',
  },
  {
    id: 'cut7_akira_vs_lau',
    start30: 590,
    end30: 780,
    camCue30: 681, // 0x12450[7]
    p1Id: 'akira', // L[6]: id=0x16, x=-1.30, z=0.00
    p2Id: 'lau', // R[6]: id=0x00, x=+0.30, z=+0.50
    stageRingId: 'akira',
    p1Start: [-1.3, 0.0],
    p2Start: [0.3, 0.5],
    p1Name: 'AKIRA YUKI',
    p2Name: 'LAU CHAN',
    subtitle: 'BAJIQUAN — VIRTUA FIGHTER (1993)',
  },
];

/**
 * Exact 22-entry V60 ROM choreography table decoded from epr-16080.4+81.5 @ 0x123cc..0x1244f!
 * Entries [0..18] drive actor 0 (left); entries [19..21] drive actor 1 (right).
 */
export const V60_CHOREO_EVENTS: V60ChoreoEvent[] = [
  // Actor 0 (Left) — 19 records @ 0x123cc..0x1243d
  { frame30: 90, actor: 0, bank: 1, id: 1, flags: 0x0000 },   // B1#1   (25f) High Kick
  { frame30: 100, actor: 0, bank: 1, id: 9, flags: 0x0000 },  // B1#9   (35f) Spin Sweep
  { frame30: 194, actor: 0, bank: 1, id: 133, flags: 0x0000 },// B1#133 (98f)
  { frame30: 200, actor: 0, bank: 1, id: 60, flags: 0x0000 }, // B1#60  (16f)
  { frame30: 206, actor: 0, bank: 1, id: 61, flags: 0x0000 }, // B1#61  (30f)
  { frame30: 213, actor: 0, bank: 2, id: 98, flags: 0x0000 }, // B2#98  (38f) vid=340
  { frame30: 270, actor: 0, bank: 1, id: 57, flags: 0x0000 }, // B1#57  (35f) Jump Kick
  { frame30: 282, actor: 0, bank: 1, id: 113, flags: 0x000f },// B1#113 (80f)
  { frame30: 360, actor: 0, bank: 1, id: 238, flags: 0x000f },// B1#238 (37f)
  { frame30: 420, actor: 0, bank: 2, id: 78, flags: 0x000f }, // B2#78  (45f) vid=320
  { frame30: 505, actor: 0, bank: 1, id: 133, flags: 0x0000 },// B1#133 (98f)
  { frame30: 511, actor: 0, bank: 1, id: 60, flags: 0x0000 }, // B1#60  (16f)
  { frame30: 517, actor: 0, bank: 1, id: 61, flags: 0x0000 }, // B1#61  (30f)
  { frame30: 529, actor: 0, bank: 1, id: 9, flags: 0x0000 },  // B1#9   (35f) Spin Sweep
  { frame30: 692, actor: 0, bank: 1, id: 4, flags: 0x0000 },  // B1#4   (20f) Palm
  { frame30: 707, actor: 0, bank: 1, id: 130, flags: 0x0000 },// B1#130 (20f)
  { frame30: 712, actor: 0, bank: 1, id: 99, flags: 0x0000 }, // B1#99  (23f)
  { frame30: 726, actor: 0, bank: 1, id: 130, flags: 0x0000 },// B1#130 (20f)
  { frame30: 728, actor: 0, bank: 2, id: 1, flags: 0x0000 },  // B2#1   (21f) vid=243 Akira Mouko Kouhazan!
  // Actor 1 (Right) — 3 records @ 0x1243e..0x1244f
  { frame30: 92, actor: 1, bank: 1, id: 60, flags: 0x0000 },  // B1#60  (16f)
  { frame30: 272, actor: 1, bank: 1, id: 60, flags: 0x0000 }, // B1#60  (16f)
  { frame30: 694, actor: 1, bank: 1, id: 4, flags: 0x0000 },  // B1#4   (20f)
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

// 60 Hz frame budgets:
//   Act 1 (V60 ROM 7-Cut Opening Montage, 780 x 30Hz = 1560 x 60Hz = 26.0s)
//   Act 2 (Live 1v1 CPU-vs-CPU Arcade Demo Match = 1200 x 60Hz = 20.0s)
const ACT1_FRAMES = 780 * 2;
const ACT2_FRAMES = 1200;
const TOTAL_LOOP_FRAMES = ACT1_FRAMES + ACT2_FRAMES;

function makeActor(
  fighterId: string,
  x: number,
  z: number,
  facingYaw: number
): AttractActorPose {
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
 * 100% V60 ROM-Driven 1993 Sega Model 1 Virtua Fighter 1 Opening Attract Demo Director.
 * Plays the exact 22 Bank 1 / Bank 2 motion events from epr-16080.4+81.5 @ 0x123cc..0x1244f
 * on the exact 7 fighter pairs (0x122d7 / 0x1234e) with the exact 8 camera cues (0x12450).
 */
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

    // === ACT 1: V60 ROM 7-CUT ALL-8-FIGHTERS OPENING MONTAGE (0x122d7..0x1245f) ===
    if (t < ACT1_FRAMES) {
      const f30 = t * 0.5;
      const cutIdx = Math.max(
        0,
        V60_OPENING_CUTS.findIndex((c) => f30 >= c.start30 && f30 < c.end30)
      );
      const cut = V60_OPENING_CUTS[cutIdx] ?? V60_OPENING_CUTS[V60_OPENING_CUTS.length - 1];
      const local60 = t - cut.start30 * 2;
      const dur60 = (cut.end30 - cut.start30) * 2;
      const localP = Math.min(1, local60 / Math.max(1, dur60));
      const sceneKey = `v60:${cut.id}`;
      const swapped = sceneKey !== this.lastSceneKey;
      this.lastSceneKey = sceneKey;

      const pastCue = V60_OPENING_CAM_CUES_30.filter((c) => c <= f30).length;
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

      // Drive BOTH actors directly from the exact V60 ROM choreography records @ 0x123cc..0x1244f!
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

      // Sweeping Model 1 camera switching cleanly on the 8 exact V60 camera beat cues @ 0x12450!
      const showTitle = cutIdx === 6 && f30 >= 681;
      let camPos: [number, number, number];
      let camLook: [number, number, number] = [
        (cut.p1Start[0] + cut.p2Start[0]) * 0.5,
        1.05,
        (cut.p1Start[1] + cut.p2Start[1]) * 0.5,
      ];
      if (showTitle) {
        const tp = Math.min(1, (f30 - 681) / 99);
        const yaw = -0.55 + tp * 1.1;
        const dist = 2.65 - tp * 0.25;
        camPos = [Math.sin(yaw) * dist, 1.18 + tp * 0.2, Math.cos(yaw) * dist];
        camLook = [cut.p1Start[0] * 0.4, 1.1, 0];
      } else {
        const side = pastCue % 2 === 0 ? 1 : -1;
        const yaw = side * (0.45 - localP * 0.9);
        const dist = pastCue % 2 === 0 ? 3.25 : 2.75;
        camPos = [
          camLook[0] + Math.sin(yaw) * dist,
          pastCue % 2 === 0 ? 1.42 : 1.16,
          camLook[2] + Math.cos(yaw) * dist,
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
          profileCountry: showTitle ? '' : `V60 OPENING CUT ${cutIdx + 1}/7 · 0x123cc ROM SCRIPT`,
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
