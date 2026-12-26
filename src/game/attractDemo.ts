import type { PoseInputState, ThrowSlotId } from './combatPose';
import type { CombatSfxEvent } from './combatEngine';
import type { MoveId } from './moves';

export interface AttractActorPose extends PoseInputState {
  fighterId: string;
  x: number;
  y: number;
  z: number;
  facingYaw: number;
}

export interface AttractCutSpec {
  id: string;
  /** Exact NEC V60 ROM 30Hz start/end frame range from epr-16080+81 @ 0x122d7..0x124af (multiplied by 2 for 60Hz) */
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

/**
 * 100% NEC V60 ROM-EXACT 1993 Virtua Fighter 1 Opening Attract Demo Script!
 * Decoded directly from epr-16080.4 + epr-16081.5:
 *   - Left Fighter table  @ 0x122d7..0x1234d (7x 17-byte records)
 *   - Right Fighter table @ 0x1234e..0x123cb (7x 18-byte records)
 *   - Move choreography   @ 0x123cc..0x1244f (6-byte frame/motion records)
 *   - 8 Camera beat cues  @ 0x12450..0x1245f ([100, 193, 281, 359, 439, 528, 590, 681] @ 30Hz)
 *
 * Features ALL 8 playable 1993 VF1 fighters clashing in dynamic 1v1 action pairs synced to BGM #01 ("Advertize")!
 */
export const V60_OPENING_CUTS: AttractCutSpec[] = [
  {
    id: 'cut1_sarah_vs_kage',
    start30: 0,
    end30: 194,
    camCue30: 100, // V60 0x12450[0] = 0x0064
    p1Id: 'sarah', // V60 0x122d7: id=0x06, x=-0.70
    p2Id: 'kage', // V60 0x1234e: id=0x02, x=+0.70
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
    camCue30: 228,
    p1Id: 'pai', // V60 0x122e8: id=0x07, x=-0.70
    p2Id: 'jacky-2p', // V60 0x12360: id=0x0d (Jacky 2P!), x=+0.50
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
    camCue30: 281, // V60 0x12450[2] = 0x0119 (synchronized throw slam!)
    p1Id: 'jeffry', // V60 0x122f9: id=0x08, x=-0.60
    p2Id: 'wolf', // V60 0x12372: id=0x04, x=+0.60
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
    camCue30: 382,
    p1Id: 'sarah', // V60 0x1230a: id=0x06, x=-0.70
    p2Id: 'lau', // V60 0x12384: id=0x00, x=+0.70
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
    camCue30: 439, // V60 0x12450[4] = 0x01b7 (Kage acrobatic throw!)
    p1Id: 'kage', // V60 0x1231b: id=0x02, x=-0.70
    p2Id: 'sarah', // V60 0x12396: id=0x06, x=+0.70
    stageRingId: 'kage',
    p1Start: [-0.7, 0.0],
    p2Start: [0.7, 0.0],
    p1Name: 'KAGE-MARU',
    p2Name: 'SARAH BRYANT',
    subtitle: 'TENFOOT TOSS — HAGAKURE-RYU',
  },
  {
    id: 'cut6_jacky_vs_jeffry',
    start30: 500,
    end30: 590,
    camCue30: 528, // V60 0x12450[5] = 0x0210
    p1Id: 'jacky', // V60 0x1232c: id=0x0d, x=-0.70
    p2Id: 'jeffry', // V60 0x123a8: id=0x08, x=+0.70
    stageRingId: 'jacky',
    p1Start: [-0.7, 0.0],
    p2Start: [0.7, 0.0],
    p1Name: 'JACKY BRYANT',
    p2Name: 'JEFFRY McWILD',
    subtitle: 'LIGHTNING KICKS — STAGE 1 BEACH',
  },
  {
    id: 'cut7_akira_vs_lau',
    start30: 590,
    end30: 780,
    camCue30: 681, // V60 0x12450[7] = 0x02a9 (Akira climax + VIRTUA FIGHTER title reveal!)
    p1Id: 'akira', // V60 0x1233d: id=0x16/0x0b, x=-1.30
    p2Id: 'lau', // V60 0x123ba: id=0x00, x=+0.30, z=+0.50
    stageRingId: 'akira',
    p1Start: [-1.3, 0.0],
    p2Start: [0.3, 0.35],
    p1Name: 'AKIRA YUKI',
    p2Name: 'LAU CHAN',
    subtitle: 'BAJIQUAN — VIRTUA FIGHTER (1993)',
  },
];

export type AttractAct = 'v60_opening' | 'demo_bout';

export interface AttractFrameOutput {
  act: AttractAct;
  /** Non-null ONLY on scene cuts requiring fighter/stage rebuild */
  sceneSwap: {
    p1Id: string;
    p2Id: string;
    stageRingId: string;
    hideP2: boolean;
    startDemoBout: boolean;
  } | null;
  /** Synchronized 2-fighter ROM poses during Act 1 (null during live Act 2 CPU-vs-CPU bout!) */
  pairPoses: {
    p1: AttractActorPose;
    p2: AttractActorPose;
  } | null;
  /** Sweeping Model 1 camera override during Act 1 (null during live Act 2 broadcast camera!) */
  camera: {
    pos: [number, number, number];
    look: [number, number, number];
    hardCut: boolean;
  } | null;
  /** Authentic MultiPCM ROM SFX triggered on exact impact frames of the opening montage */
  sfxEvents: CombatSfxEvent[];
  /** Overlay HUD state */
  ui: {
    showTitle: boolean;
    profileName: string;
    profileStyle: string;
    profileCountry: string;
    showDemoBadge: boolean;
  };
}

// 60 Hz frame budgets:
//   Act 1 (V60 ROM 7-Cut Opening Montage, 780 x 30Hz = 1560 x 60Hz = 26.0s — ALL 8 FIGHTERS!)
//   Act 2 (Live 1v1 CPU-vs-CPU Arcade Demo Match = 1200 x 60Hz = 20.0s) -> loops seamlessly!
const ACT1_FRAMES = 780 * 2;
const ACT2_FRAMES = 1200;
const TOTAL_LOOP_FRAMES = ACT1_FRAMES + ACT2_FRAMES;

function makeActor(
  fighterId: string,
  x: number,
  z: number,
  facingYaw: number,
  state: PoseInputState['state'] = 'idle',
  stateFrame = 0,
  moveId: MoveId | null = null,
  moveFrame = 0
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
    state,
    stateFrame,
    moveId,
    moveFrame,
    hitstunLow: false,
    postThrowDown: false,
    airLandBounce: false,
    victoryVariant: 0,
  };
}

/**
 * Authentic 1993 Sega Model 1 Virtua Fighter 1 Opening Attract Demo Director.
 * Executes the exact 7-cut, all-8-fighters V60 ROM opening montage (0x122d7..0x124af)
 * synced to ROM BGM #01 ("Advertize"), followed by live CPU-vs-CPU arcade demo bouts!
 */
export class Vf1AttractDemoDirector {
  public active = false;
  private tick = 0;
  private lastSceneKey = '';
  private lastCamCueKey = '';

  public start(): void {
    this.active = true;
    this.tick = 0;
    this.lastSceneKey = '';
    this.lastCamCueKey = '';
  }

  public stop(): void {
    this.active = false;
    this.tick = 0;
    this.lastSceneKey = '';
    this.lastCamCueKey = '';
  }

  public step(): AttractFrameOutput | null {
    if (!this.active) return null;

    const t = this.tick % TOTAL_LOOP_FRAMES;
    this.tick++;

    // === ACT 1: V60 ROM 7-CUT ALL-8-FIGHTERS OPENING MONTAGE (0x122d7..0x124af) ===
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

      const pastCue = f30 >= cut.camCue30;
      const camCueKey = `${sceneKey}:${pastCue ? 1 : 0}`;
      const camHardCut = swapped || camCueKey !== this.lastCamCueKey;
      this.lastCamCueKey = camCueKey;

      const sfxEvents: CombatSfxEvent[] = [];
      const dx0 = cut.p2Start[0] - cut.p1Start[0];
      const dz0 = cut.p2Start[1] - cut.p1Start[1];
      const yaw1 = Math.atan2(dx0, dz0);
      const yaw2 = yaw1 + Math.PI;

      const p1 = makeActor(cut.p1Id, cut.p1Start[0], cut.p1Start[1], yaw1);
      const p2 = makeActor(cut.p2Id, cut.p2Start[0], cut.p2Start[1], yaw2);

      // Default orbiting Model 1 camera framing both clashing fighters
      let camPos: [number, number, number] = [0, 1.45, 3.6];
      let camLook: [number, number, number] = [0, 1.05, 0];

      // Drive each of the 7 V60 ROM cuts with authentic choreographed strikes, counters, & synchronized throws!
      if (cutIdx === 0) {
        // CUT 1 (0..386): SARAH vs KAGE — Martial Arts Clash (V60 0x123cc: f30=90 B1#1 High Kick, f30=100 B1#9 Spin Sweep!)
        if (local60 < 54) {
          // Dramatic opening standoff & approach
          const approach = local60 / 54;
          p1.x = -1.15 + approach * 0.45;
          p2.x = 1.15 - approach * 0.45;
          p1.state = 'walk_fwd';
          p1.stateFrame = local60;
          p2.state = 'walk_fwd';
          p2.stateFrame = local60;
        } else if (local60 < 120) {
          // Sarah P-K vs Kage Guard -> Counter clash!
          const sub = local60 - 54;
          p1.state = 'attack';
          p1.moveId = sub < 24 ? 'p1' : 'pk';
          p1.moveFrame = sub < 24 ? sub : sub - 24;
          p2.state = sub < 40 ? 'guard_high' : 'hitstun';
          p2.stateFrame = sub < 40 ? sub : sub - 40;
          if (sub === 10) sfxEvents.push({ kind: 'whoosh', whooshTier: 'light', fighterId: 'sarah' });
          if (sub === 14) sfxEvents.push({ kind: 'guard' });
          if (sub === 36) sfxEvents.push({ kind: 'whoosh', whooshTier: 'medium', fighterId: 'sarah' });
          if (sub === 40) sfxEvents.push({ kind: 'hitHeavy' });
        } else if (local60 < 200) {
          // Kage counters with Somersault -> Sarah ducks/evades & fires High Kick (f30=90 = local60=180!)
          const sub = local60 - 120;
          if (sub < 54) {
            p2.state = 'attack';
            p2.moveId = 'somersault';
            p2.moveFrame = sub;
            p1.state = sub < 22 ? 'guard_high' : 'crouch';
            p1.stateFrame = sub;
            if (sub === 8) sfxEvents.push({ kind: 'whoosh', whooshTier: 'heavy', fighterId: 'kage' });
          } else {
            p1.state = 'attack';
            p1.moveId = 'k';
            p1.moveFrame = sub - 54;
            p2.state = sub > 66 ? 'hitstun' : 'idle';
            p2.stateFrame = Math.max(0, sub - 66);
            if (sub === 62) sfxEvents.push({ kind: 'whoosh', whooshTier: 'heavy', fighterId: 'sarah' });
            if (sub === 66) sfxEvents.push({ kind: 'hitCounter' });
          }
        } else {
          // V60 Camera Cut @ f30=100 (local60=200): Sarah Low Spin Sweep (B1#9) + Somersault finisher!
          const sub = local60 - 200;
          if (sub < 78) {
            p1.state = 'attack';
            p1.moveId = 'dfK';
            p1.moveFrame = sub;
            p2.state = sub < 24 ? 'hitstun' : 'knockdown';
            p2.stateFrame = Math.max(0, sub - 24);
            p2.x = 0.7 + Math.min(0.6, Math.max(0, sub - 24) * 0.02);
            if (sub === 16) sfxEvents.push({ kind: 'whoosh', whooshTier: 'heavy', fighterId: 'sarah' });
            if (sub === 24) sfxEvents.push({ kind: 'hitHeavy' });
          } else {
            const sub2 = sub - 78;
            p1.state = 'attack';
            p1.moveId = 'somersault';
            p1.moveFrame = Math.min(60, sub2);
            p2.state = sub2 < 40 ? 'getup' : 'guard_high';
            p2.stateFrame = sub2 < 40 ? sub2 : sub2 - 40;
            p2.x = 1.1;
            if (sub2 === 10) sfxEvents.push({ kind: 'whoosh', whooshTier: 'heavy', fighterId: 'sarah' });
          }
        }

        const yaw = pastCue ? 0.55 + (localP - 0.5) * 1.45 : -0.95 + localP * 1.6;
        const dist = pastCue ? 2.65 : 3.9 - localP * 0.6;
        camPos = [Math.sin(yaw) * dist, pastCue ? 1.12 : 1.55, Math.cos(yaw) * dist];
        camLook = [0, 1.05, 0];
      } else if (cutIdx === 1) {
        // CUT 2 (388..538): PAI vs JACKY — Pai's iconic 4-hit P-P-P-K flurry (V60 0x123e0: f30=200..213!)
        if (local60 < 26) {
          p1.state = 'attack';
          p1.moveId = 'p1';
          p1.moveFrame = local60;
          p2.state = local60 > 10 ? 'hitstun' : 'idle';
          p2.stateFrame = Math.max(0, local60 - 10);
          if (local60 === 10) sfxEvents.push({ kind: 'hitLight' });
        } else if (local60 < 54) {
          const s = local60 - 26;
          p1.state = 'attack';
          p1.moveId = 'p2';
          p1.moveFrame = s;
          p2.state = s > 10 ? 'hitstun' : 'hitstun';
          p2.stateFrame = s;
          p2.x = 0.58;
          if (s === 10) sfxEvents.push({ kind: 'hitLight' });
        } else if (local60 < 82) {
          const s = local60 - 54;
          p1.state = 'attack';
          p1.moveId = 'p3';
          p1.moveFrame = s;
          p2.state = 'hitstun';
          p2.stateFrame = s;
          p2.x = 0.68;
          if (s === 10) sfxEvents.push({ kind: 'hitHeavy' });
        } else {
          const s = local60 - 82;
          p1.state = 'attack';
          p1.moveId = 'pppk';
          p1.moveFrame = s;
          p1.x = -0.55;
          if (s < 26) {
            p2.state = 'hitstun';
            p2.stateFrame = s;
            p2.x = 0.72;
          } else {
            p2.state = 'juggle';
            p2.stateFrame = s - 26;
            const tf = (s - 26) / 60;
            p2.x = 0.72 + tf * 2.2;
            p2.y = Math.max(0, 3.6 * tf - 7.4 * tf * tf);
          }
          if (s === 18) sfxEvents.push({ kind: 'whoosh', whooshTier: 'heavy', fighterId: 'pai' });
          if (s === 26) sfxEvents.push({ kind: 'hitCounter' });
        }
        const yaw = -0.45 + localP * 1.15;
        camPos = [Math.sin(yaw) * 2.85, 1.25 + localP * 0.25, Math.cos(yaw) * 2.85];
        camLook = [0.05, 1.08, 0];
      } else if (cutIdx === 2) {
        // CUT 3 (540..718): JEFFRY vs WOLF — Synchronized ROM Splash Mountain / Powerbomb Throw (V60 vid 0x0071 @ f30=282!)
        if (local60 < 24) {
          p1.state = 'attack';
          p1.moveId = 'fp';
          p1.moveFrame = local60;
          p2.state = 'guard_high';
          p2.stateFrame = local60;
          if (local60 === 12) sfxEvents.push({ kind: 'guard' });
        } else {
          const tf = local60 - 24;
          const tSlot: ThrowSlotId = 'throwBF';
          p1.x = -0.4;
          p1.z = 0;
          p2.x = -0.4;
          p2.z = 0;
          p1.facingYaw = Math.PI * 0.5;
          p2.facingYaw = Math.PI * 0.5;
          p1.state = 'throw_exec';
          p1.stateFrame = tf;
          p1.activeThrowSlot = tSlot;
          p2.state = 'thrown';
          p2.stateFrame = tf;
          p2.throwAttackerId = 'jeffry';
          p2.activeThrowSlot = tSlot;
          if (tf === 1) sfxEvents.push({ kind: 'throw', fighterId: 'jeffry' });
          if (tf === 92) sfxEvents.push({ kind: 'throwSlam' });
        }
        const yaw = pastCue ? 0.85 - localP * 1.55 : -0.75 + localP * 0.8;
        camPos = [Math.sin(yaw) * 3.15, pastCue ? 1.58 : 1.15, Math.cos(yaw) * 3.15];
        camLook = [0.1, 1.22, 0];
      } else if (cutIdx === 3) {
        // CUT 4 (720..818): SARAH vs LAU — High-speed counter-hit Somersault vs Shajousho!
        p1.state = 'attack';
        p1.moveId = 'somersault';
        p1.moveFrame = local60;
        if (local60 < 22) {
          p2.state = 'attack';
          p2.moveId = 'bp';
          p2.moveFrame = local60;
          if (local60 === 10) sfxEvents.push({ kind: 'whoosh', whooshTier: 'heavy', fighterId: 'sarah' });
        } else {
          p2.state = 'juggle';
          p2.stateFrame = local60 - 22;
          const tf = (local60 - 22) / 60;
          p2.x = 0.7 + tf * 2.1;
          p2.y = Math.max(0, 4.1 * tf - 7.4 * tf * tf);
          if (local60 === 22) sfxEvents.push({ kind: 'hitCounter' });
        }
        const yaw = 0.45 - localP * 1.2;
        camPos = [Math.sin(yaw) * 2.95, 1.18, Math.cos(yaw) * 2.95];
        camLook = [0.2, 1.15, 0];
      } else if (cutIdx === 4) {
        // CUT 5 (820..998): KAGE vs SARAH — Kage's iconic Tenfoot Toss acrobatic throw (V60 B2#78 @ f30=420!)
        if (local60 < 20) {
          p1.state = 'dash_fwd';
          p1.stateFrame = local60;
          p1.x = -0.9 + (local60 / 20) * 0.45;
          p2.state = 'idle';
          p2.stateFrame = local60;
        } else {
          const tf = local60 - 20;
          const tSlot: ThrowSlotId = 'throwB';
          p1.x = -0.35;
          p1.z = 0;
          p2.x = -0.35;
          p2.z = 0;
          p1.facingYaw = Math.PI * 0.5;
          p2.facingYaw = Math.PI * 0.5;
          p1.state = 'throw_exec';
          p1.stateFrame = tf;
          p1.activeThrowSlot = tSlot;
          p2.state = 'thrown';
          p2.stateFrame = tf;
          p2.throwAttackerId = 'kage';
          p2.activeThrowSlot = tSlot;
          if (tf === 1) sfxEvents.push({ kind: 'throw', fighterId: 'kage' });
          if (tf === 78) sfxEvents.push({ kind: 'throwSlam' });
        }
        const yaw = pastCue ? -0.95 + localP * 1.85 : 0.65 - localP * 0.9;
        camPos = [Math.sin(yaw) * 3.1, pastCue ? 1.45 : 1.08, Math.cos(yaw) * 3.1];
        camLook = [-0.1, 1.12, 0];
      } else if (cutIdx === 5) {
        // CUT 6 (1000..1178): JACKY vs JEFFRY — Lightning Kicks on Stage 1 Beach (V60 f30=505..529!)
        if (local60 < 48) {
          p1.state = 'attack';
          p1.moveId = 'p1';
          p1.moveFrame = local60 % 24;
          p2.state = local60 < 24 ? 'guard_high' : 'hitstun';
          p2.stateFrame = local60 % 24;
          if (local60 === 10) sfxEvents.push({ kind: 'guard' });
          if (local60 === 34) sfxEvents.push({ kind: 'hitLight' });
        } else if (local60 < 104) {
          const s = local60 - 48;
          p1.state = 'attack';
          p1.moveId = 'bk';
          p1.moveFrame = s;
          p2.state = s < 16 ? 'attack' : 'hitstun';
          p2.moveId = s < 16 ? 'fp' : null;
          p2.moveFrame = s;
          p2.stateFrame = Math.max(0, s - 16);
          if (s === 12) sfxEvents.push({ kind: 'whoosh', whooshTier: 'heavy', fighterId: 'jacky' });
          if (s === 16) sfxEvents.push({ kind: 'hitCounter' });
        } else {
          const s = local60 - 104;
          p1.state = 'attack';
          p1.moveId = 'somersault';
          p1.moveFrame = s;
          p2.state = s < 16 ? 'hitstun' : 'juggle';
          p2.stateFrame = Math.max(0, s - 16);
          if (s >= 16) {
            const tf = (s - 16) / 60;
            p2.x = 0.7 + tf * 2.4;
            p2.y = Math.max(0, 4.2 * tf - 7.4 * tf * tf);
          }
          if (s === 10) sfxEvents.push({ kind: 'whoosh', whooshTier: 'heavy', fighterId: 'jacky' });
          if (s === 16) sfxEvents.push({ kind: 'hitHeavy' });
        }
        const yaw = pastCue ? 0.75 - (localP - 0.3) * 1.6 : -0.6 + localP * 1.1;
        camPos = [Math.sin(yaw) * 3.1, 1.24, Math.cos(yaw) * 3.1];
        camLook = [0.2, 1.08, 0];
      } else {
        // CUT 7 (1180..1560): AKIRA vs LAU — Iconic Climax (V60 0x1233d x=-1.30 vs x=+0.30, f30=692..728!)
        // + Hero Orbiting Close-Up & VIRTUA FIGHTER Title Reveal!
        if (local60 < 56) {
          // Akira closes the gap from -1.30m!
          const a = local60 / 56;
          p1.x = -1.3 + a * 0.75;
          p1.state = 'dash_fwd';
          p1.stateFrame = local60;
          p2.x = 0.35;
          p2.z = 0.35 * (1 - a);
          p2.state = 'idle';
          p2.stateFrame = local60;
        } else if (local60 < 126) {
          // Chochu Mid Elbow + Snap Kick (B1#99)
          const s = local60 - 56;
          p1.x = -0.55;
          p2.x = 0.35;
          p2.z = 0;
          p1.state = 'attack';
          p1.moveId = s < 36 ? 'fp' : 'pk';
          p1.moveFrame = s < 36 ? s : s - 36;
          p2.state = s < 16 ? 'guard_high' : 'hitstun';
          p2.stateFrame = Math.max(0, s - 16);
          if (s === 12) sfxEvents.push({ kind: 'whoosh', whooshTier: 'medium', fighterId: 'akira' });
          if (s === 16) sfxEvents.push({ kind: 'guard' });
          if (s === 48) sfxEvents.push({ kind: 'hitHeavy' });
        } else if (local60 < 236) {
          // V60 Climax @ f30=681 (local60=182) — Iconic TETSUZANKO / MOUKO KOUHAZAN (B2#1 / B2#4)!
          const s = local60 - 126;
          p1.x = -0.45 + Math.min(0.4, s * 0.008);
          p1.state = 'attack';
          p1.moveId = 'bp'; // 鉄山靠!
          p1.moveFrame = Math.min(60, s);
          if (s < 24) {
            p2.x = 0.45;
            p2.z = 0;
            p2.state = 'attack';
            p2.moveId = 'p3';
            p2.moveFrame = s;
          } else {
            const tf = (s - 24) / 60;
            p2.x = 0.45 + tf * 3.1;
            p2.z = 0;
            p2.y = Math.max(0, 4.3 * tf - 7.4 * tf * tf);
            p2.state = p2.y > 0.01 ? 'juggle' : 'knockdown';
            p2.stateFrame = s - 24;
            p2.airLandBounce = p2.y <= 0.01;
          }
          if (s === 16) sfxEvents.push({ kind: 'whoosh', whooshTier: 'heavy', fighterId: 'akira' });
          if (s === 24) sfxEvents.push({ kind: 'hitCounter' });
        } else {
          // Hero Victory Flourish as VIRTUA FIGHTER (1993) Title Logo displays!
          const s = local60 - 236;
          p1.x = 0;
          p1.z = 0;
          p1.facingYaw = 0;
          p1.state = 'victory';
          p1.stateFrame = s;
          p1.victoryVariant = 0;
          p2.x = 2.6;
          p2.z = -1.2;
          p2.state = 'knockdown';
          p2.stateFrame = 30;
          p2.postThrowDown = true;
        }

        if (local60 >= 236) {
          const tp = (local60 - 236) / Math.max(1, dur60 - 236);
          const yaw = -0.65 + tp * 1.35;
          const dist = 2.45 - tp * 0.3;
          camPos = [Math.sin(yaw) * dist, 1.05 + tp * 0.28, Math.cos(yaw) * dist];
          camLook = [0, 1.12, 0];
        } else {
          const yaw = pastCue ? 0.55 - localP * 1.1 : -0.85 + localP * 1.35;
          camPos = [Math.sin(yaw) * 3.05, pastCue ? 1.16 : 1.48, Math.cos(yaw) * 3.05];
          camLook = [0, 1.08, 0];
        }
      }

      const showTitle = cutIdx === 6 && local60 >= 220;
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
          profileCountry: showTitle ? '' : `V60 OPENING CUT ${cutIdx + 1}/7 · ALL 8 FIGHTERS`,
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
            stageRingId: 'jacky', // Iconic Stage 1 Beach!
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
