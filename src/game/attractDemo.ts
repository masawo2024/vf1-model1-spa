import type { PoseInputState } from './combatPose';
import type { MoveId } from './moves';

export interface AttractShowcaseEntry {
  fighterId: string;
  name: string;
  style: string;
  country: string;
  stageRingId: string;
  moveId: MoveId;
  /** Orbit start yaw (radians), sweep delta, camera distance, and camera height */
  camStartYaw: number;
  camSweepYaw: number;
  camDist: number;
  camHeight: number;
}

export const ATTRACT_SHOWCASE_ROSTER: AttractShowcaseEntry[] = [
  {
    fighterId: 'akira',
    name: 'AKIRA YUKI',
    style: 'BAJIQUAN / 八極拳',
    country: 'JAPAN',
    stageRingId: 'akira',
    moveId: 'bp',
    camStartYaw: -0.55,
    camSweepYaw: 1.15,
    camDist: 2.35,
    camHeight: 1.15,
  },
  {
    fighterId: 'pai',
    name: 'PAI CHAN',
    style: 'MIZONGQUAN / 燕青拳',
    country: 'HONG KONG',
    stageRingId: 'pai',
    moveId: 'pppk',
    camStartYaw: 0.65,
    camSweepYaw: -1.25,
    camDist: 2.45,
    camHeight: 1.12,
  },
  {
    fighterId: 'lau',
    name: 'LAU CHAN',
    style: 'KOEN-KEN / 虎燕拳',
    country: 'CHINA',
    stageRingId: 'lau',
    moveId: 'p3',
    camStartYaw: -0.7,
    camSweepYaw: 1.3,
    camDist: 2.4,
    camHeight: 1.18,
  },
  {
    fighterId: 'wolf',
    name: 'WOLF HAWKFIELD',
    style: 'PRO WRESTLING / プロレス',
    country: 'CANADA',
    stageRingId: 'wolf',
    moveId: 'dashK',
    camStartYaw: 0.55,
    camSweepYaw: -1.15,
    camDist: 2.65,
    camHeight: 1.22,
  },
  {
    fighterId: 'jeffry',
    name: 'JEFFRY McWILD',
    style: 'PANKRATION / パンクラチオン',
    country: 'AUSTRALIA',
    stageRingId: 'jeffry',
    moveId: 'sigKG',
    camStartYaw: -0.6,
    camSweepYaw: 1.2,
    camDist: 2.55,
    camHeight: 1.22,
  },
  {
    fighterId: 'kage',
    name: 'KAGE-MARU',
    style: 'HAGAKURE-RYU / 葉隠流柔術',
    country: 'JAPAN',
    stageRingId: 'kage',
    moveId: 'somersault',
    camStartYaw: 0.7,
    camSweepYaw: -1.35,
    camDist: 2.65,
    camHeight: 1.2,
  },
  {
    fighterId: 'sarah',
    name: 'SARAH BRYANT',
    style: 'MARTIAL ARTS / マーシャルアーツ',
    country: 'U.S.A.',
    stageRingId: 'sarah',
    moveId: 'somersault',
    camStartYaw: -0.65,
    camSweepYaw: 1.3,
    camDist: 2.55,
    camHeight: 1.16,
  },
  {
    fighterId: 'jacky',
    name: 'JACKY BRYANT',
    style: 'JEET KUNE DO / 截拳道',
    country: 'U.S.A.',
    stageRingId: 'jacky',
    moveId: 'bk',
    camStartYaw: 0.6,
    camSweepYaw: -1.2,
    camDist: 2.45,
    camHeight: 1.16,
  },
];

export type AttractAct = 'title_kata' | 'roster_showcase' | 'demo_bout';

export interface AttractFrameOutput {
  act: AttractAct;
  /** When scene needs to rebuild fighters/stage (returns non-null only on scene cut!) */
  sceneSwap: {
    p1Id: string;
    p2Id: string;
    stageRingId: string;
    hideP2: boolean;
    startDemoBout: boolean;
  } | null;
  /** Solo pose override during Act 1 & Act 2 (null during Act 3 live CPU-vs-CPU bout!) */
  soloPose: (PoseInputState & { x: number; y: number; z: number; facingYaw: number }) | null;
  /** Camera override during Act 1 & Act 2 (null during Act 3 broadcast camera!) */
  camera: {
    pos: [number, number, number];
    look: [number, number, number];
    hardCut: boolean;
  } | null;
  /** Overlay HUD state */
  ui: {
    showTitle: boolean;
    profileName: string;
    profileStyle: string;
    profileCountry: string;
    showDemoBadge: boolean;
  };
}

// 60 Hz frame budgets for authentic 1993 VF1 Attract Demo pacing:
//   Act 1 (Title + Akira Kata) : 450 frames (7.5s)
//   Act 2 (8 Fighters × 150f)  : 1200 frames (20.0s)
//   Act 3 (Live CPU-vs-CPU)    : 1200 frames (20.0s) -> loops smoothly back to Act 1!
const ACT1_FRAMES = 450;
const ROSTER_SLOT_FRAMES = 150;
const ACT2_FRAMES = ATTRACT_SHOWCASE_ROSTER.length * ROSTER_SLOT_FRAMES;
const ACT3_FRAMES = 1200;
const TOTAL_LOOP_FRAMES = ACT1_FRAMES + ACT2_FRAMES + ACT3_FRAMES;

/**
 * Authentic 1993 Sega Model 1 Virtua Fighter 1 Opening Attract Demo Director.
 * Pure 60Hz deterministic state machine driving real Bank 0 fighters, real ROM stages,
 * real Bank 1/2 AM2 martial arts motions, sweeping Model 1 camera cuts, and ROM BGM #01!
 */
export class Vf1AttractDemoDirector {
  public active = false;
  private tick = 0;
  private lastSceneKey = '';

  public start(): void {
    this.active = true;
    this.tick = 0;
    this.lastSceneKey = '';
  }

  public stop(): void {
    this.active = false;
    this.tick = 0;
    this.lastSceneKey = '';
  }

  public step(): AttractFrameOutput | null {
    if (!this.active) return null;

    const t = this.tick % TOTAL_LOOP_FRAMES;
    this.tick++;

    // === ACT 1: ICONIC 1993 VIRTUA FIGHTER TITLE + AKIRA SOLO KATA ===
    if (t < ACT1_FRAMES) {
      const sceneKey = 'act1:akira';
      const swapped = sceneKey !== this.lastSceneKey;
      this.lastSceneKey = sceneKey;

      // Choreographed Akira kata sequence using real ROM Bank 1/2 motions!
      let state: PoseInputState['state'] = 'idle';
      let stateFrame = t;
      let moveId: MoveId | null = null;
      let moveFrame = 0;

      if (t < 70) {
        state = 'idle';
        stateFrame = t;
      } else if (t < 130) {
        state = 'attack';
        moveId = 'fp';
        moveFrame = t - 70;
      } else if (t < 205) {
        state = 'attack';
        moveId = 'bp'; // 鉄山靠!
        moveFrame = t - 130;
      } else if (t < 270) {
        state = 'attack';
        moveId = 'dfP'; // 猛虎硬爬山!
        moveFrame = t - 205;
      } else {
        state = 'victory';
        stateFrame = t - 270;
      }

      const p = t / ACT1_FRAMES;
      // Dramatic 1993 Sega Model 1 360° swooping low-to-hero-closeup camera!
      const yaw = -Math.PI * 0.85 + p * Math.PI * 1.45;
      const dist = 3.7 - Math.sin(p * Math.PI * 0.85) * 1.55;
      const height = 0.78 + p * 0.68;

      return {
        act: 'title_kata',
        sceneSwap: swapped
          ? {
              p1Id: 'akira',
              p2Id: 'jacky',
              stageRingId: 'akira',
              hideP2: true,
              startDemoBout: false,
            }
          : null,
        soloPose: {
          fighterId: 'akira',
          state,
          stateFrame,
          moveId,
          moveFrame,
          hitstunLow: false,
          victoryVariant: 0,
          x: 0,
          y: 0,
          z: 0,
          vx: 0,
          vy: 0,
          vz: 0,
          facingYaw: 0,
        },
        camera: {
          pos: [Math.sin(yaw) * dist, height, Math.cos(yaw) * dist],
          look: [0, 1.08, 0],
          hardCut: swapped,
        },
        ui: {
          showTitle: true,
          profileName: '',
          profileStyle: '',
          profileCountry: '',
          showDemoBadge: false,
        },
      };
    }

    // === ACT 2: FULL 8-FIGHTER 3D ROSTER SHOWCASE ===
    if (t < ACT1_FRAMES + ACT2_FRAMES) {
      const local = t - ACT1_FRAMES;
      const idx = Math.floor(local / ROSTER_SLOT_FRAMES);
      const sub = local % ROSTER_SLOT_FRAMES;
      const entry = ATTRACT_SHOWCASE_ROSTER[idx] ?? ATTRACT_SHOWCASE_ROSTER[0];
      const sceneKey = `act2:${entry.fighterId}`;
      const swapped = sceneKey !== this.lastSceneKey;
      this.lastSceneKey = sceneKey;

      // 20f stance -> signature ROM martial arts technique -> stance/victory flourish!
      let state: PoseInputState['state'] = 'idle';
      let stateFrame = sub;
      let moveId: MoveId | null = null;
      let moveFrame = 0;

      if (sub < 18) {
        state = 'idle';
        stateFrame = sub;
      } else if (sub < 104) {
        state = 'attack';
        moveId = entry.moveId;
        moveFrame = sub - 18;
      } else {
        state = 'victory';
        stateFrame = sub - 104;
      }

      const p = sub / ROSTER_SLOT_FRAMES;
      const yaw = entry.camStartYaw + entry.camSweepYaw * p;
      const dist = entry.camDist - p * 0.28;
      const height = entry.camHeight + (p - 0.5) * 0.24;

      return {
        act: 'roster_showcase',
        sceneSwap: swapped
          ? {
              p1Id: entry.fighterId,
              p2Id: 'dural',
              stageRingId: entry.stageRingId,
              hideP2: true,
              startDemoBout: false,
            }
          : null,
        soloPose: {
          fighterId: entry.fighterId,
          state,
          stateFrame,
          moveId,
          moveFrame,
          hitstunLow: false,
          victoryVariant: 0,
          x: 0,
          y: 0,
          z: 0,
          vx: 0,
          vy: 0,
          vz: 0,
          facingYaw: 0,
        },
        camera: {
          pos: [Math.sin(yaw) * dist, height, Math.cos(yaw) * dist],
          look: [0, 1.06, 0],
          hardCut: swapped,
        },
        ui: {
          showTitle: false,
          profileName: entry.name,
          profileStyle: entry.style,
          profileCountry: entry.country,
          showDemoBadge: false,
        },
      };
    }

    // === ACT 3: LIVE 1V1 CPU-VS-CPU ARCADE DEMO BOUT (AKIRA vs JACKY on STAGE 1 BEACH!) ===
    const sceneKey = 'act3:demo_bout';
    const swapped = sceneKey !== this.lastSceneKey;
    this.lastSceneKey = sceneKey;

    return {
      act: 'demo_bout',
      sceneSwap: swapped
        ? {
            p1Id: 'akira',
            p2Id: 'jacky',
            stageRingId: 'jacky', // Iconic Stage 1 Beach!
            hideP2: false,
            startDemoBout: true,
          }
        : null,
      soloPose: null,
      camera: null,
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
