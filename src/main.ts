declare const __VF1_BUILD_TIME__: string;

import './style.css';
import { loadModel1RomZip, tgpSin, type Model1RomSet } from './model1/romLoader';
import { clearCachedRom, loadCachedRom, saveCachedRom } from './model1/romCache';
import {
  decodeModel1Object,
  indexPolygonBanks,
  type PolyCatalog,
  type PolyObjectMeta,
  type MorphSequence,
} from './model1/polyParser';
import {
  parseMultiPcmCatalog,
  decodeMultiPcmSample,
  MultiPcmAudioEngine,
  type MultiPcmCatalog,
  type MultiPcmSampleMeta,
} from './model1/multipcm';
import { SegaModel1BgmPlayer } from './model1/segaModel1Bgm';
import {
  VF1_FIGHTER_BLOCKS,
  type FighterPoseMode,
} from './model1/fighterAssembler';
import {
  CURATED_ROM_MOTIONS,
  decodeAllRomMotions,
  type RomMotionCatalog,
} from './model1/motionDecoder';
import { MODEL1_PALETTES, type Model1PalettePreset } from './model1/palettes';
import type { Model1ShadingMode } from './model1/model1Shader';
import {
  Model1Viewer,
  type AxisOrientation,
  type GraphicsQualityPreset,
} from './viewer/Model1Viewer';
import { VF1_ARCADE_STAGES } from './viewer/arcadeStageBackdrop';
import {
  createEmptyInput,
  Vf1CombatEngine,
  type CombatRenderFrame,
  type CombatSfxEvent,
  type CpuDifficulty,
  type FighterInput,
  type MatchHudSnapshot,
  type ReplayFrame,
} from './game/combatEngine';
import { getFighterCommandList } from './game/moves';
import {
  GAMEPAD_BUTTON_OPTIONS,
  readGamepadState,
  Vf1InputController,
  type GamepadActionKey,
  type VpadMacroCombo,
} from './game/inputController';
import { formatInputGlyphs, MoveTestController } from './game/moveTester';
import { Vf1AttractDemoDirector } from './game/attractDemo';
import { computeRankingInsertionIndex, Vf1NameEntryController } from './game/nameEntry';
import {
  createRotating3dSegaLogoRenderer,
  decodeRomAm2LogoDataUrl,
  decodeRomOpeningSegaLogoDataUrl,
  decodeRomTitleLogoDataUrl,
  type Rotating3dSegaLogoHandle,
} from './model1/titleLogoDecoder';
import {
  applyNetFighter,
  DEFAULT_NET_ROOM_CODE,
  DEFAULT_NET_SERVER_URL,
  NET_INPUT_EDGE_MASK,
  NET_PLAYER_NAME_STORAGE_KEY,
  NET_SERVER_URL_STORAGE_KEY,
  normalizeRoomCodeInput,
  normalizeServerHttpUrl,
  packFighterInputMask,
  unpackFighterInputMask,
  VersusNetClient,
  type NetCtrlMessage,
  type NetFramePacket,
  type NetMatchConfig,
  type NetQueueEntry,
  type NetRole,
  type NetSpectatorEntry,
  type NetStatusSnapshot,
} from './net/versusNet';
import { Vf1RomFontRenderer, type Vf1CalloutKind } from './model1/romFontRenderer';
import {
  CHAR_SELECT_HEIGHT,
  CHAR_SELECT_WIDTH,
  hitTestCharSelectPortrait,
  V60_1P_WINDOW_RECT,
  V60_CHAR_SELECT_HEAD_POSE,
  VF1_CHAR_SELECT_IDS,
  Vf1RomCharSelectRenderer,
} from './model1/charSelectDecoder';
import * as THREE from 'three';

type BuiltinVPadWidgetId = 'stick' | 'g' | 'p' | 'k' | 'editBtn';
type VPadWidgetId = string;
type RingSizeMode = '8' | '12' | '13' | '14' | '15' | '16' | 'inf';
type CustomVPadColorKey = 'cyan' | 'violet' | 'magenta' | 'blue' | 'indigo';

interface VPadWidgetGeom {
  x: number;     // % from left (2..98)
  y: number;     // % from bottom (2..95)
  scale: number; // 0.35..3.00
}

type VPadLayout = Record<BuiltinVPadWidgetId, VPadWidgetGeom>;

interface CustomVPadButtonDef {
  id: string;
  combo: VpadMacroCombo;
  /** Optional facing-aware lever+button command macro (e.g. `→→+P`, `←→→+P+K`, `P, P, ←+K`) */
  macroExpr?: string;
  /** Optional short display label on the virtual button (e.g. `鉄山靠`, `サマー`, `ネック`, `P+G`) */
  shortLabel?: string;
  color: CustomVPadColorKey;
  portrait: VPadWidgetGeom;
  landscape: VPadWidgetGeom;
}

interface InputHudPos {
  x: number; // % from left (2..95)
  y: number; // % from bottom (2..92)
}

interface ArcadeClearRecord {
  name: string;
  fighter: string;
  timeMs: number;
  stagesCleared: number;
  isPlayer?: boolean;
}

interface ArcadeStageReplayRecord {
  stageNum: number;
  stageRingId: string;
  p1Id: string;
  p2Id: string;
  p1Name: string;
  p2Name: string;
  clip: ReplayFrame[];
}

const VPAD_WIDGET_IDS: BuiltinVPadWidgetId[] = ['stick', 'g', 'p', 'k', 'editBtn'];
const VPAD_LAYOUT_STORAGE_KEY = 'vf1_vpad_layout_v2';
const VPAD_LAYOUT_PORTRAIT_KEY = 'vf1_vpad_layout_portrait_v2';
const VPAD_LAYOUT_LANDSCAPE_KEY = 'vf1_vpad_layout_landscape_v2';
const CUSTOM_VPAD_STORAGE_KEY = 'vf1_custom_vpad_v1';
const QUALITY_STORAGE_KEY = 'vf1_graphics_quality_v1';
const ARCADE_DIFF_STORAGE_KEY = 'vf1_arcade_cpu_level_v1';
const ARCADE_ROUNDS_STORAGE_KEY = 'vf1_arcade_rounds_v1';
const ARCADE_RING_SIZE_STORAGE_KEY = 'vf1_arcade_ring_size_v1';
const CLEAR_RANKING_STORAGE_KEY = 'vf1_clear_ranking_v1';
type ArcadeCpuLevel = 'very_easy' | 'easy' | 'normal' | 'hard' | 'very_hard';
const FULLSCREEN_ASPECT_STORAGE_KEY = 'vf1_fullscreen_aspect_v1';
const TOUCH_PAD_STORAGE_KEY = 'vf1_show_touch_pad_v1';
const MOVE_HUD_STORAGE_KEY = 'vf1_show_move_input_hud_v1';
const TOP_MOVE_HUD_STORAGE_KEY = 'vf1_show_top_move_hud_v1';
const BOTTOM_INPUT_HUD_STORAGE_KEY = 'vf1_show_bottom_input_hud_v1';
const INPUT_HUD_POS_STORAGE_KEY = 'vf1_input_hud_pos_v1';

function suggestShortMoveLabel(moveName: string, cmd: string): string {
  const cleanName = (moveName || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/（[^）]*）/g, '')
    .trim();
  // Prefer compact Japanese title before English slash/space
  const jpPart = cleanName.split(/[\/\s・]+/)[0]?.trim() ?? '';
  if (jpPart && jpPart.length >= 2 && /[^\x00-\x7F]/.test(jpPart)) {
    return jpPart.length <= 4 ? jpPart : jpPart.slice(0, 4);
  }
  if (cleanName && cleanName.length <= 5) return cleanName;
  const compactCmd = (cmd || '').replace(/\s+/g, '').replace(/\([^)]*\)/g, '');
  return compactCmd.slice(0, 5) || 'CMD';
}

const CUSTOM_VPAD_COMBO_LABELS: Record<VpadMacroCombo, string> = {
  pg: 'P+G',
  pk: 'P+K',
  kg: 'K+G',
  pkg: 'P+K+G',
  g: 'G',
  p: 'P',
  k: 'K',
};

const CUSTOM_VPAD_COLORS: ReadonlyArray<{ key: CustomVPadColorKey; label: string }> = [
  { key: 'cyan', label: 'シアン (Cyan)' },
  { key: 'violet', label: 'パープル (Violet)' },
  { key: 'magenta', label: 'マゼンタ (Magenta)' },
  { key: 'blue', label: 'ブルー (Blue)' },
  { key: 'indigo', label: 'インディゴ (Indigo)' },
];

/** Exact 18 official 1993 SEGA AM2 VF1 ROM default Ranking entries (epr-16080.4+81.5 @ 0xFD24F8, 3 pages x 6 rows!) */
const DEFAULT_CLEAR_RANKING: ReadonlyArray<ArcadeClearRecord> = [
  { name: 'YU.', fighter: 'LAU',    timeMs: (3 * 60 + 0)  * 1000, stagesCleared: 8 },
  { name: 'ISI', fighter: 'JACKY',  timeMs: (3 * 60 + 15) * 1000, stagesCleared: 8 },
  { name: 'IKE', fighter: 'KAGE',   timeMs: (3 * 60 + 30) * 1000, stagesCleared: 8 },
  { name: 'TUK', fighter: 'AKIRA',  timeMs: (3 * 60 + 45) * 1000, stagesCleared: 8 },
  { name: 'NAK', fighter: 'WOLF',   timeMs: (4 * 60 + 0)  * 1000, stagesCleared: 8 },
  { name: 'SIN', fighter: 'JEFFRY', timeMs: (4 * 60 + 15) * 1000, stagesCleared: 8 },
  { name: 'KEN', fighter: 'SARAH',  timeMs: (4 * 60 + 30) * 1000, stagesCleared: 8 },
  { name: 'MIU', fighter: 'PAI',    timeMs: (4 * 60 + 45) * 1000, stagesCleared: 8 },
  { name: 'YAM', fighter: 'LAU',    timeMs: (5 * 60 + 0)  * 1000, stagesCleared: 8 },
  { name: 'OTA', fighter: 'JACKY',  timeMs: (5 * 60 + 15) * 1000, stagesCleared: 8 },
  { name: 'FYB', fighter: 'KAGE',   timeMs: (5 * 60 + 30) * 1000, stagesCleared: 8 },
  { name: 'KAK', fighter: 'AKIRA',  timeMs: (5 * 60 + 45) * 1000, stagesCleared: 8 },
  { name: 'KUN', fighter: 'WOLF',   timeMs: (6 * 60 + 0)  * 1000, stagesCleared: 8 },
  { name: 'KAT', fighter: 'JEFFRY', timeMs: (6 * 60 + 15) * 1000, stagesCleared: 8 },
  { name: 'INO', fighter: 'SARAH',  timeMs: (6 * 60 + 30) * 1000, stagesCleared: 8 },
  { name: 'ASA', fighter: 'PAI',    timeMs: (6 * 60 + 45) * 1000, stagesCleared: 8 },
  { name: 'AOC', fighter: 'LAU',    timeMs: (7 * 60 + 0)  * 1000, stagesCleared: 8 },
  { name: 'TOM', fighter: 'JACKY',  timeMs: (7 * 60 + 15) * 1000, stagesCleared: 8 },
];

const VF1_ENDING_CREDITS: ReadonlyArray<readonly [string, string]> = [
  ['PRODUCER / DIRECTOR', 'YU SUZUKI'],
  ['MAIN PROGRAMMER', 'SEIICHI ISHII'],
  ['PROGRAMMERS', 'DAISUKE HOSAKA · HIROSHI KATAOKA'],
  ['', 'MASAHIRO SUGIYAMA · TAKASHI KOMIYA'],
  ['CHARACTER DESIGN', 'YOSHIOKI OGAWA · HIDEO NAKAMURA'],
  ['MOTION CAPTURE & ANIMATION', 'SEGA AM2 R&D DEPT.'],
  ['SOUND COMPOSER', 'TAKENOBU MITSUYOSHI · TAKAYUKI NAKAMURA'],
  ['SOUND PROGRAMMER', 'KAZUHIKO NAGAI'],
  ['HARDWARE SYSTEM', 'SEGA MODEL 1 (NEC V60 + TGP + MULTIPCM)'],
  ['PRESENTED BY', 'SEGA ENTERPRISES, LTD. AM2 (1993)'],
];

function formatClearTime(ms: number): string {
  const safe = Math.max(0, Math.floor(ms));
  const mins = Math.floor(safe / 60000);
  const secs = Math.floor((safe % 60000) / 1000);
  const cs = Math.floor((safe % 1000) / 10);
  return `${String(mins).padStart(2, '0')}'${String(secs).padStart(2, '0')}"${String(cs).padStart(2, '0')}`;
}

function ringSizeToVisualScale(mode: RingSizeMode): number {
  if (mode === 'inf') return 2.5;
  const meters = Number(mode) || 12;
  return Number((meters / 8).toFixed(3));
}

const ARCADE_STAGE_LADDER = ['jacky', 'jeffry', 'sarah', 'kage', 'pai', 'wolf', 'lau', 'akira', 'dural'] as const;
const VPAD_X_MIN = 2;
const VPAD_X_MAX = 98;
const VPAD_Y_MIN = 2;
const VPAD_Y_MAX = 95;
const VPAD_SCALE_MIN = 0.35;
const VPAD_SCALE_MAX = 3.0;
const DEFAULT_VPAD_LAYOUT_PORTRAIT: VPadLayout = {
  stick: { x: 15, y: 20, scale: 1.0 },
  g: { x: 71, y: 15, scale: 1.0 },
  p: { x: 81, y: 21, scale: 1.0 },
  k: { x: 91, y: 17, scale: 1.0 },
  editBtn: { x: 50, y: 4, scale: 1.0 },
};
const DEFAULT_VPAD_LAYOUT_LANDSCAPE: VPadLayout = {
  stick: { x: 10, y: 28, scale: 0.9 },
  g: { x: 85, y: 18, scale: 0.9 },
  p: { x: 90, y: 38, scale: 0.9 },
  k: { x: 95, y: 22, scale: 0.9 },
  editBtn: { x: 92, y: 4, scale: 1.0 },
};

function cloneDefaultVPadLayout(orient: 'portrait' | 'landscape' = 'portrait'): VPadLayout {
  const src = orient === 'landscape' ? DEFAULT_VPAD_LAYOUT_LANDSCAPE : DEFAULT_VPAD_LAYOUT_PORTRAIT;
  return {
    stick: { ...src.stick },
    g: { ...src.g },
    p: { ...src.p },
    k: { ...src.k },
    editBtn: { ...src.editBtn },
  };
}

interface QuickPreset {
  title: string;
  meta: string;
  bank: number;
  objectIndex: number;
  paletteId?: string;
  orientation?: AxisOrientation;
  playMorph?: boolean;
}

const QUICK_PRESETS: QuickPreset[] = [
  { title: 'Stage Ring Floor', meta: 'Bank 0 #0 (True ROM Color)', bank: 0, objectIndex: 0, paletteId: 'vf1-arcade', orientation: 'model1-ydown' },
  { title: 'Stage Ring Platform', meta: 'Bank 0 #1 (8m×8m)', bank: 0, objectIndex: 1, paletteId: 'vf1-arcade', orientation: 'model1-ydown' },
  { title: 'Akira Head (499p)', meta: 'Bank 0 #454 (白鉢巻・本番)', bank: 0, objectIndex: 454, paletteId: 'vf1-arcade', orientation: 'bone-zup' },
  { title: 'Akira Gi Torso (431p)', meta: 'Bank 0 #460 (白道着・黒帯)', bank: 0, objectIndex: 460, paletteId: 'vf1-arcade', orientation: 'bone-xup' },
  { title: 'Kage-Maru Head (433p)', meta: 'Bank 0 #95 (甲額当て)', bank: 0, objectIndex: 95, paletteId: 'vf1-arcade', orientation: 'bone-zup' },
  { title: 'Fist/Hand Morph 64f', meta: 'Bank 1 #0 (143p×64)', bank: 1, objectIndex: 0, paletteId: 'vf1-arcade', orientation: 'model1-ydown', playMorph: true },
  { title: 'AM2 Palm Logo', meta: 'Bank 3 #789 (3098p)', bank: 3, objectIndex: 789, paletteId: 'vf1-arcade', orientation: 'raw-yup' },
  { title: '3D Emblem / Logo B', meta: 'Bank 3 #790 (2801p)', bank: 3, objectIndex: 790, paletteId: 'vf1-arcade', orientation: 'raw-yup' },
];

const STAGE_RINGS = VF1_ARCADE_STAGES;

class Vf1ViewerApp {
  private romSet: Model1RomSet | null = null;
  private catalog: PolyCatalog | null = null;
  private pcmCatalog: MultiPcmCatalog | null = null;
  private motionCatalog: RomMotionCatalog | null = null;
  private audio = new MultiPcmAudioEngine();
  private bgm = new SegaModel1BgmPlayer();
  private viewer!: Model1Viewer;
  private combat = new Vf1CombatEngine('AKIRA', 'DURAL');
  private input = new Vf1InputController();
  private moveTester = new MoveTestController();
  private attractDemo = new Vf1AttractDemoDirector();
  private attractSavedBgmSlot = 4;
  private lastAttractUiKey = '';
  private lastAttractAct = '';
  private openingBgmPlayedThisCycle = false;
  private waitingInitialTap = false;
  private romTitleLogoUrl: string | null = null;
  private romOpeningSegaLogoUrl: string | null = null;
  private romAm2LogoUrl: string | null = null;
  private sega3dLogoRenderer: Rotating3dSegaLogoHandle | null = null;
  private sega3dAngleRad = 0;
  private romFont: Vf1RomFontRenderer | null = null;
  private charSelectRenderer: Vf1RomCharSelectRenderer | null = null;
  private charSelectActive = false;
  private charSelectIdx = 0;
  private charSelectTimerFrames = 20 * 60;
  private charSelectConfirmed = false;
  private charSelectConfirmFrames = 0;
  private charSelectUse2PColor = false;
  private charSelectConfirmed2P = false;
  private charSelectUpKeyHeld = false;
  private charSelectLastDrawnKey = '';
  private charSelectPadCooldown = 0;
  private readonly tmpHeadPos = new THREE.Vector3();
  private arcadeModeActive = false;
  private arcadeStageIdx = 0;
  private arcadeAdvanceTimer = 0;
  private roundsToWin = 2;
  private ringSizeMode: RingSizeMode = '12';
  private arcadeElapsedFrames = 0;
  private lastArcadeFooterKey = '';
  private clearRanking: ArcadeClearRecord[] = [];
  private arcadeStageReplays: ArcadeStageReplayRecord[] = [];
  private arcadeStageReplayCaptured = -1;
  private arcadeClearRecorded = false;
  private endingActive = false;
  private endingReplayIdx = 0;
  private endingTotalTicks = 0;
  private endingInFinale = false;
  private endingFinaleTicks = 0;
  private endingClearTimeMs = 0;
  private nameEntry = new Vf1NameEntryController();
  private nameEntryPadCooldown = 0;
  private pendingArcadeClear: { fighter: string; timeMs: number; stagesCleared: number } | null = null;
  private customVpadButtons: CustomVPadButtonDef[] = [];
  private fullScreenAspect = false;
  private showTopMoveHud = true;
  private showInputMonitor = true;
  private inputHudPos: { portrait: InputHudPos | null; landscape: InputHudPos | null } = {
    portrait: null,
    landscape: null,
  };
  private lastInputHudKey = '';
  private wasAutoTesting = false;

  // Playable 1v1 state (Milestone 3) — MUST start false until ROM is loaded & enterPlayMode runs!
  private isPlayMode = false;
  private romCachedInBrowser = false;
  private cpuDifficulty: CpuDifficulty = 'normal';
  private arcadeCpuLevel: ArcadeCpuLevel = 'normal';
  private p1CpuEnabled = false;
  private spectateMode = false;
  private spectateNextTimer = 0;
  private playSfxEnabled = true;
  private playBgmEnabled = true;
  private victoryFanfareActive = false;
  private audioUserMuted = false;
  private isPaused = false;
  private connectedGamepadCount = 0;
  private selectedBgmSlot = 4; // Stage 8: Akira (Dawn) — matches default 'akira' stage!
  private showTouchPad = false;
  private vpadEditMode = false;
  private vpadEditTarget: VPadWidgetId = 'stick';
  private vpadOrientation: 'portrait' | 'landscape' =
    typeof window !== 'undefined' && window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
  private vpadLayout: VPadLayout = cloneDefaultVPadLayout(
    typeof window !== 'undefined' && window.innerWidth > window.innerHeight ? 'landscape' : 'portrait'
  );
  private allowAppExit = false;
  private lastHudKey = '';
  private lastVsScoreKey = '';

  // Local 2P Versus + Online Wi-Fi/Internet Versus & Spectate state
  private localVersusActive = false;
  private vsSetupOpen = false;
  private vsWinsP1 = 0;
  private vsWinsP2 = 0;
  private vsStreakP1 = 0;
  private vsStreakP2 = 0;
  private vsMatchCounted = false;
  private localPlayerName = '';
  private localPreferredFighterId = 'akira';
  private p1PlayerName = '';
  private p2PlayerName = '';
  private net!: VersusNetClient;
  private netRole: NetRole = 'offline';
  private netStatus: NetStatusSnapshot = {
    connected: false,
    role: 'offline',
    roomCode: '',
    peerId: '',
    hasHost: false,
    hasGuest: false,
    spectatorCount: 0,
    transport: 'connecting',
    pingMs: null,
    errorText: '',
  };
  private netGuestInputSeq = 0;
  private netLastP1FacingRight = true;
  private netLatestFrame: NetFramePacket | null = null;
  private netFrameQueue: NetFramePacket[] = [];
  private netLastReceivedSeq = 0;
  private netMissedFrameStreak = 0;
  private netLastRemoteHud: MatchHudSnapshot | null = null;
  private lastNetStatusUiKey = '';
  private netLoadedMatchKey = '';
  private netGuestReady = false;
  private netGuestJoinedSfxPlayed = false;
  private netGuestAcceptedSfxPlayed = false;
  private netPendingAutoStart = false;
  private netAutoStartTimer: number | null = null;
  private netServerUrl = DEFAULT_NET_SERVER_URL;
  private netNoticeOpen = false;
  private netNoticeAction: (() => void) | null = null;
  private netNoticeAutoTimer: number | null = null;
  private netLeaveConfirmOpen = false;
  private netLeaveConfirmStep: 1 | 2 = 1;
  private netLeaveConfirmAction: (() => void) | null = null;
  private onlineLobbyHidden = false;
  private vsSetupMode: 'local' | 'host' | 'guest' | 'join' | 'host_create' = 'local';
  private spectatorWatchActive = false;
  private spectatorWatchRoom = DEFAULT_NET_ROOM_CODE;
  private spectatorReconnectTimer: number | null = null;
  // Compute-Host vs 1P/2P Player-Slot Separation, Waiting Queue, Per-Pair Records, Streaks & Wake Lock
  private activeP1PeerId = 'host';
  private activeP2PeerId = '';
  private hostPeerInputs = new Map<string, { mask: number; edgeAccum: number; buf: FighterInput }>();
  private hostPeerProfiles = new Map<
    string,
    { peerId: string; name: string; fighterId: string; wantsQueue: boolean; anonIdx: number }
  >();
  private hostNextAnonIdx = 2;
  private hostWaitQueue: string[] = [];
  private hostPendingTurnPeerId = '';
  private hostPendingTurnSlot: 1 | 2 = 2;
  private hostRematchReadyPeers = new Set<string>();
  private hostPendingRematchFighters = new Map<1 | 2, string>();
  private hostAutoRotateTimer: number | null = null;
  private hostMatchRevision = 0;
  private hostPairRecords = new Map<string, { aKey: string; aWins: number; bWins: number }>();
  private hostStreakPeerId = '';
  private hostStreakCount = 0;
  private netWantsQueue = false;
  private netHelloSentPeerId = '';
  private netQueueList: NetQueueEntry[] = [];
  private netSpectatorList: NetSpectatorEntry[] = [];
  private netPendingTurnPeerId = '';
  private netPendingTurnSlot: 1 | 2 = 2;
  private netAwaitingTurnStart = false;
  private netRematchReadyPeers: string[] = [];
  private netLastMatchRevision = -1;
  private turnModalOpen = false;
  private turnModalMode: 'turn' | 'rematch_char' = 'turn';
  private lastSpectatorOverlayKey = '';
  private wakeLockSentinel: { release: () => Promise<void> } | null = null;
  private wakeLockWanted = false;
  private lastHudTimerKey = '';
  private matchEndFocusIdx = 0;
  private matchEndWasVisible = false;
  private uiNavCooldownFrames = 0;
  private gamepadCaptureAction: GamepadActionKey | null = null;
  private gamepadMacroCaptureTarget: 'new' | string | null = null;
  private triggerHudRematchFn: (() => void) | null = null;
  private triggerHudRematchCharFn: (() => void) | null = null;
  private triggerHudYieldQueueFn: (() => void) | null = null;
  private triggerHudExitDemoFn: (() => void) | null = null;
  private safeInsetProbeEl: HTMLDivElement | null = null;

  // Arena / Fighter state
  private arenaVersus = true;
  private p1FighterId = 'akira';
  private p2FighterId = 'dural';
  private stageRingId = 'akira';
  private p1Pose: FighterPoseMode = 'stance';
  private p2Pose: FighterPoseMode = 'stance';

  // Single-object state
  private selectedBank = 0;
  private selectedObjIdx = 1;
  private selectedPalette: Model1PalettePreset = MODEL1_PALETTES[0];
  private minPolysFilter = 0;

  // Morph animation state
  private morphPlaying = false;
  private activeMorphSeq: MorphSequence | null = null;
  private morphFrameFloat = 0;
  private morphFps = 12;

  // MultiPCM audio state
  private selectedPcmChip = 1; // Chip 1 = Voices / Combat SFX
  private selectedSampleIdx = 0;
  private pcmSampleRate = 32000;
  private pcmPitch = 0;
  private pcmLoop = false;

  constructor() {
    this.renderShell();
    this.audio.setVolume(0.5);
    this.bgm.setVolume(1.0);
    this.viewer = new Model1Viewer(this.el('viewport'));
    this.bindEvents();
    this.tryAutoLoadDevRom();
  }

  private el<T extends HTMLElement = HTMLElement>(id: string): T {
    const node = document.getElementById(id);
    if (!node) throw new Error(`Missing element #${id}`);
    return node as T;
  }

  private renderShell(): void {
    const app = document.getElementById('app')!;
    app.innerHTML = `
      <div id="app-layout" class="layout">
        <div id="sidebar-backdrop" class="sidebar-backdrop"></div>
        <aside id="sidebar" class="sidebar">
          <div class="brand">
            <div>
              <h1>VF1 / SEGA MODEL 1</h1>
              <div class="sub">M3: Playable 1v1 + Real ROM Engine</div>
              <div class="sidebar-build-ts" id="sidebar-build-ts">v195 · ${__VF1_BUILD_TIME__}</div>
            </div>
            <span class="badge" id="rom-badge">NO ROM</span>
          </div>

          <div class="tabs">
            <button class="tab-btn tab-play active" data-tab="play">▶ Play</button>
            <button class="tab-btn" data-tab="fighter">Fighter</button>
            <button class="tab-btn" data-tab="sound">Sound</button>
            <button class="tab-btn" data-tab="browse">Objects</button>
            <button class="tab-btn" data-tab="render">GPU</button>
            <button class="tab-btn" data-tab="rom">ROM</button>
          </div>

          <!-- TAB 0: PLAYABLE 1v1 ARCADE MODE (MILESTONE 3) -->
          <div id="tab-play" class="tab-panel active">
            <div class="section">
              <div class="section-title">
                <span>1v1 Arcade Match (60Hz Sim)</span>
                <button id="btn-open-rom-play" class="btn secondary btn-sm">Load ZIP</button>
              </div>

              <div class="row">
                <button id="btn-play-restart" class="btn amber" style="flex:1">▶ Restart Match</button>
                <button id="btn-play-fullscreen" class="btn" style="flex:1">⛶ Fullscreen</button>
              </div>
              <div class="row" style="margin-top:6px;">
                <button id="btn-attract-demo" class="btn secondary" style="flex:1">🕹 アーケードモード</button>
                <button id="btn-app-reload" class="btn secondary" style="flex:0 0 auto" title="アプリを再読み込み（最新版を反映）">↻ リロード</button>
              </div>
            </div>

            <div class="section versus-section">
              <div class="section-title">
                <span>⚔ 2P 対戦 / Wi-Fi・ネット・観戦</span>
                <span id="vs-mode-badge" class="gp-status-badge">1P</span>
              </div>

              <div class="vs-subblock">
                <div class="vs-subhead">
                  <span>ローカル 2P（物理パッド2本 / キーボード）</span>
                </div>
                <div id="vs-local-pad-status" class="vs-pad-status">未接続（物理パッド2本 または キーボード1P/2P可）</div>
                <div class="row" style="margin-top:6px;">
                  <button type="button" id="btn-vs-local-open" class="btn amber btn-sm" style="flex:1">⚔ ローカル2P対戦</button>
                  <button type="button" id="btn-vs-swap-pads" class="btn secondary btn-sm" title="1Pと2Pの物理コントローラを入れ替え">⇄ 1P/2P入替</button>
                  <button type="button" id="btn-vs-reset-score" class="btn secondary btn-sm" title="勝ち星を 0 - 0 にリセット">↺ 0-0</button>
                </div>
              </div>

              <div class="vs-subblock" style="margin-top:8px;">
                <div class="vs-subhead">
                  <span>Wi-Fi / インターネット対戦・観戦 (Cloudflare)</span>
                </div>
                <label class="field" style="margin-top:4px;">
                  サーバー URL (Cloudflare Workers)
                  <input id="net-server-url" type="url" class="text-input" value="https://vf1-versus-relay.musicawa.workers.dev/" placeholder="https://vf1-versus-relay.musicawa.workers.dev/" />
                </label>
                <div class="row" style="margin-top:4px;align-items:center;">
                  <input id="net-room-code" type="text" class="text-input" style="flex:1;text-transform:uppercase;font-family:var(--font-mono);font-weight:700;" maxlength="16" value="VF-1234" placeholder="ルーム番号 (既定: VF-1234)" />
                  <button type="button" id="btn-net-host" class="btn btn-sm" style="flex:0 0 auto;">🏠 ルーム作成</button>
                </div>
                <div class="row" style="margin-top:6px;">
                  <button type="button" id="btn-net-join" class="btn amber btn-sm" style="flex:1">🎮 対戦/観戦参加(2P)</button>
                  <button type="button" id="btn-net-spectate" class="btn secondary btn-sm" style="flex:1">👁 観戦参加</button>
                </div>
                <div id="net-status-box" class="net-status-box" style="display:none;">
                  <div class="net-status-top">
                    <strong id="net-status-room">VF-0000</strong>
                    <span id="net-status-pill" class="net-pill">接続中</span>
                  </div>
                  <div id="net-status-detail" class="net-status-detail">待機中…</div>
                  <div class="row" style="margin-top:6px;">
                    <button type="button" id="btn-net-copy-invite" class="btn secondary btn-sm" style="flex:1">📋 番号/招待URLコピー</button>
                    <button type="button" id="btn-net-lobby-open" class="btn secondary btn-sm">⚙ キャラ選択</button>
                    <button type="button" id="btn-net-leave" class="btn danger btn-sm">⏹ 退出</button>
                  </div>
                </div>
                <div id="net-error-msg" class="net-error-msg"></div>
              </div>
            </div>

            <div class="section">
              <div class="section-title">
                <span>対戦・デバッグ設定</span>
              </div>

              <label class="field">
                1P Fighter (Player / CPU)
                <select id="play-p1-select"></select>
              </label>

              <label class="field">
                1P Mode (手動 / CPU観戦)
                <select id="play-p1-mode-select">
                  <option value="human" selected>1P — Player (手動操作)</option>
                  <option value="cpu">1P — CPU (CPU同士バトル観戦)</option>
                </select>
              </label>

              <label class="field">
                2P Fighter (Opponent)
                <select id="play-p2-select"></select>
              </label>

              <label class="field">
                アーケード CPU 強さ (Arcade Difficulty)
                <select id="arcade-diff-select">
                  <option value="very_easy">とても弱い (Very Easy)</option>
                  <option value="easy">弱い (Easy)</option>
                  <option value="normal" selected>ふつう (Normal — Arcade標準)</option>
                  <option value="hard">強い (Hard)</option>
                  <option value="very_hard">最強 (Very Hard)</option>
                </select>
              </label>

              <label class="field">
                Opponent AI / Mode (デバッグ / フリー対戦)
                <select id="play-diff-select">
                  <option value="very_easy">CPU — Very Easy (とても弱い)</option>
                  <option value="easy">CPU — Easy (弱い)</option>
                  <option value="normal" selected>CPU — Normal (Arcade)</option>
                  <option value="hard">CPU — Hard (強い)</option>
                  <option value="very_hard">CPU — Very Hard (最強)</option>
                  <option value="dummy">Dummy — 棒立ち (Debug)</option>
                  <option value="debug_down">Dummy — ダウン状態 (Debug)</option>
                  <option value="debug_guard_high">Dummy — 立ちガード (Debug)</option>
                  <option value="debug_crouch">Dummy — しゃがみ (Debug)</option>
                  <option value="debug_guard_low">Dummy — しゃがみガード (Debug)</option>
                  <option value="debug_punch">Dummy — 一定間隔P (Counter)</option>
                  <option value="debug_kick">Dummy — 一定間隔K (Counter)</option>
                  <option value="human">2P Local Keyboard (Versus)</option>
                </select>
              </label>

              <label class="field">
                Stage Ring (8m×8m Ring Out)
                <select id="play-ring-select"></select>
              </label>

              <label class="field">
                バトル時間 (Round Timer)
                <select id="play-timer-select">
                  <option value="30" selected>30秒 (Arcade VF1)</option>
                  <option value="45">45秒</option>
                  <option value="60">60秒</option>
                  <option value="99">99秒</option>
                  <option value="0">∞ (無制限)</option>
                </select>
              </label>

              <label class="field">
                勝利ラウンド数 (Win Rounds — Arcade / VS)
                <select id="play-rounds-select">
                  <option value="1">1本先取 (1 Round)</option>
                  <option value="2" selected>2本先取 (2 Rounds — Arcade標準)</option>
                  <option value="3">3本先取 (3 Rounds)</option>
                  <option value="4">4本先取 (4 Rounds)</option>
                  <option value="5">5本先取 (5 Rounds)</option>
                </select>
              </label>

              <label class="field">
                ステージサイズ (Ring Size — V60 DIP準拠)
                <select id="play-ring-size-select">
                  <option value="8">8m×8m (Sudden Death)</option>
                  <option value="12" selected>12m×12m (DIP標準)</option>
                  <option value="13">13m×13m (DIP)</option>
                  <option value="14">14m×14m (DIP)</option>
                  <option value="15">15m×15m (DIP)</option>
                  <option value="16">16m×16m (大)</option>
                  <option value="inf">∞ (リングアウトなし)</option>
                </select>
              </label>

              <label class="field">
                画質 / パフォーマンス (Quality / FPS)
                <select id="play-quality-select">
                  <option value="high">高画質 (High — DPR 2.0x / 実影)</option>
                  <option value="balanced" selected>標準・高効率 (Balanced — 高画質維持・軽量)</option>
                  <option value="low">軽量・60FPS優先 (Low — 自動DPR・影軽量化)</option>
                  <option value="ultra">超軽量 60FPS優先 (低スペックタブレット向け · 自動DPR)</option>
                </select>
              </label>

              <div class="toggle-grid">
                <label class="toggle"><input id="chk-play-sfx" type="checkbox" checked /> MultiPCM SFX</label>
                <label class="toggle"><input id="chk-play-bgm" type="checkbox" checked /> ROM BGM</label>
                <label class="toggle"><input id="chk-touch-pad" type="checkbox" /> 仮想パッド表示</label>
                <label class="toggle"><input id="chk-play-30fps" type="checkbox" /> 30 FPS VF1</label>
                <label class="toggle" style="grid-column: span 2;"><input id="chk-play-top-move-hud" type="checkbox" checked /> 画面上部の技名表示 (体力ゲージ下)</label>
                <label class="toggle" style="grid-column: span 2;"><input id="chk-play-bottom-input-hud" type="checkbox" checked /> 画面下部の操作・技名表示 (長押しで移動可)</label>
                <label class="toggle" style="grid-column: span 2;"><input id="chk-fullscreen-aspect" type="checkbox" /> 全画面比率表示 (OFF時は縦長画面で4:3上部表示)</label>
                <label class="toggle" style="grid-column: span 2;"><input id="chk-spectate-mode" type="checkbox" /> 観戦モード (ランダムCPU連続バトル)</label>
              </div>

              <label class="field">
                ROM Stage BGM (68k epr-16120+21 → MultiPCM)
                <select id="play-bgm-select"></select>
              </label>

              <div class="row" style="align-items:center;margin-top:4px;">
                <label class="field" style="flex:1;margin:0;">
                  SFX Vol: <span id="play-vol-val">50%</span>
                  <input id="play-vol-slider" type="range" min="0" max="100" value="50" />
                </label>
                <label class="field" style="flex:1;margin:0;">
                  BGM Vol: <span id="play-bgm-vol-val">100%</span>
                  <input id="play-bgm-vol-slider" type="range" min="0" max="100" value="100" />
                </label>
                <button id="btn-test-sfx" class="btn secondary btn-sm" style="margin-top:12px;">🔊 Test</button>
              </div>

              <div class="row" style="align-items:center;margin-top:6px;gap:6px;">
                <label class="field" style="flex:1;margin:0;">
                  ステージ画面位置 (上下): <span id="play-stage-y-val">0%</span>
                  <input id="play-stage-y-slider" type="range" min="-30" max="35" step="1" value="0" />
                </label>
                <button type="button" id="btn-stage-y-down" class="btn secondary btn-sm" style="margin-top:12px;" title="下へ">−</button>
                <button type="button" id="btn-stage-y-up" class="btn secondary btn-sm" style="margin-top:12px;" title="上へ">+</button>
                <button type="button" id="btn-stage-y-reset" class="btn secondary btn-sm" style="margin-top:12px;" title="中央に戻す">↺</button>
              </div>
            </div>

            <div class="section">
              <div class="section-title">
                <span>操作設定（アストロシティ仮想パッド）</span>
                <button id="btn-vpad-edit" class="btn secondary btn-sm">⚙ スワイプ配置</button>
              </div>
              <div id="vpad-opt-tabs" class="vpad-opt-tabs">
                <button type="button" class="btn btn-sm active-pose" data-vpad-select="stick">🕹</button>
                <button type="button" class="btn btn-sm secondary" data-vpad-select="g">G</button>
                <button type="button" class="btn btn-sm secondary" data-vpad-select="p">P</button>
                <button type="button" class="btn btn-sm secondary" data-vpad-select="k">K</button>
                <button type="button" class="btn btn-sm secondary" data-vpad-select="editBtn">⚙配置</button>
              </div>
              <div class="vpad-fine-grid">
                <span class="vf-lbl">横位置 (X)</span>
                <div class="vf-step">
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="x:-1">−</button>
                  <span id="vpad-opt-x-val" class="vf-val">15%</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="x:1">+</button>
                </div>
                <span class="vf-lbl">縦位置 (Y)</span>
                <div class="vf-step">
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="y:-1">−</button>
                  <span id="vpad-opt-y-val" class="vf-val">20%</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="y:1">+</button>
                </div>
                <span class="vf-lbl">サイズ</span>
                <div class="vf-step">
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="scale:-0.05">−</button>
                  <span id="vpad-opt-scale-val" class="vf-val">100%</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="scale:0.05">+</button>
                </div>
              </div>
              <div class="vpad-custom-adder">
                <div class="vpad-ca-title">カスタムボタン追加（技リスト / 任意コマンド / 同時押し）</div>
                <label class="vpad-ca-field">
                  <span>技リスト・同時押しから選択</span>
                  <select id="vpad-add-move-preset" class="vpad-ca-sel"></select>
                </label>
                <div class="vpad-ca-row">
                  <input id="vpad-add-cmd" type="text" class="vpad-ca-input" placeholder="コマンド (例: →→+P / ←→→+P+K / P,P,←+K)" value="P+G" />
                  <button type="button" id="btn-vpad-cmd-bs" class="btn secondary btn-sm" title="1文字削除">⌫</button>
                </div>
                <div id="vpad-token-pad" class="vpad-token-pad">
                  <button type="button" class="vtp-btn" data-vtp="←">←</button>
                  <button type="button" class="vtp-btn" data-vtp="→">→</button>
                  <button type="button" class="vtp-btn" data-vtp="↑">↑</button>
                  <button type="button" class="vtp-btn" data-vtp="↓">↓</button>
                  <button type="button" class="vtp-btn" data-vtp="↘">↘</button>
                  <button type="button" class="vtp-btn" data-vtp="↙">↙</button>
                  <button type="button" class="vtp-btn" data-vtp="↖">↖</button>
                  <button type="button" class="vtp-btn" data-vtp="↗">↗</button>
                  <button type="button" class="vtp-btn vtp-act" data-vtp="G">G</button>
                  <button type="button" class="vtp-btn vtp-act" data-vtp="P">P</button>
                  <button type="button" class="vtp-btn vtp-act" data-vtp="K">K</button>
                  <button type="button" class="vtp-btn" data-vtp="+">+</button>
                  <button type="button" class="vtp-btn" data-vtp=",">,</button>
                  <button type="button" class="vtp-btn vtp-clr" data-vtp="CLR">C</button>
                </div>
                <div class="vpad-ca-row">
                  <input id="vpad-add-label" type="text" class="vpad-ca-input" maxlength="6" placeholder="省略名 (例: 鉄山靠)" value="P+G" />
                  <select id="vpad-add-color" class="vpad-ca-sel" style="flex:0 0 112px;">
                    <option value="cyan">シアン (Cyan)</option>
                    <option value="violet">パープル (Violet)</option>
                    <option value="magenta">マゼンタ (Magenta)</option>
                    <option value="blue">ブルー (Blue)</option>
                    <option value="indigo">インディゴ (Indigo)</option>
                  </select>
                  <button type="button" id="btn-vpad-add-custom" class="btn btn-sm">＋ 追加</button>
                </div>
                <div id="vpad-custom-list" class="vpad-custom-list"></div>
              </div>
              <div class="row" style="margin-top:8px;">
                <button type="button" id="btn-vpad-reset" class="btn secondary btn-sm" style="flex:1;">↺ 初期配置に戻す</button>
              </div>
              <div style="font-size:10px;color:var(--muted);line-height:1.45;">
                「⚙ スワイプ配置」ON中、レバー・G/P/K・追加ボタンを1つずつスワイプ移動＆⤢サイズ変更できます（縦/横それぞれ自動保存）。
              </div>
            </div>

            <div class="section" id="gamepad-map-section">
              <div class="section-title">
                <span>物理コントローラ設定 (Gamepad)</span>
                <span id="gp-status-badge" class="gp-status-badge">未接続</span>
              </div>
              <div id="gp-map-grid" class="gp-map-grid"></div>
              <div class="row" style="margin-top:8px;">
                <button type="button" id="btn-gp-reset" class="btn secondary btn-sm" style="flex:1;">↺ デフォルトに戻す</button>
              </div>
              <div id="gp-capture-hint" style="font-size:10px;color:var(--muted);line-height:1.45;">
                各ボタンをプルダウン選択、または「割当」押下後にコントローラのボタンを押して変更できます（自動保存）。
              </div>
              <div class="vpad-custom-adder" style="margin-top:8px;">
                <div class="vpad-ca-title">物理コントローラ任意コマンド割当（技リスト / 任意コマンド）</div>
                <label class="vpad-ca-field">
                  <span>技リスト・同時押しから選択</span>
                  <select id="gp-macro-preset" class="vpad-ca-sel"></select>
                </label>
                <div class="vpad-ca-row">
                  <input id="gp-macro-cmd" type="text" class="vpad-ca-input" placeholder="コマンド (例: →→+P / ←→→+P+K / ↘+K,K,K)" value="→→+P" />
                  <button type="button" id="btn-gp-macro-bs" class="btn secondary btn-sm" title="1文字削除">⌫</button>
                </div>
                <div id="gp-macro-token-pad" class="vpad-token-pad">
                  <button type="button" class="vtp-btn" data-gpmt="←">←</button>
                  <button type="button" class="vtp-btn" data-gpmt="→">→</button>
                  <button type="button" class="vtp-btn" data-gpmt="↑">↑</button>
                  <button type="button" class="vtp-btn" data-gpmt="↓">↓</button>
                  <button type="button" class="vtp-btn" data-gpmt="↘">↘</button>
                  <button type="button" class="vtp-btn" data-gpmt="↙">↙</button>
                  <button type="button" class="vtp-btn" data-gpmt="↖">↖</button>
                  <button type="button" class="vtp-btn" data-gpmt="↗">↗</button>
                  <button type="button" class="vtp-btn vtp-act" data-gpmt="G">G</button>
                  <button type="button" class="vtp-btn vtp-act" data-gpmt="P">P</button>
                  <button type="button" class="vtp-btn vtp-act" data-gpmt="K">K</button>
                  <button type="button" class="vtp-btn" data-gpmt="+">+</button>
                  <button type="button" class="vtp-btn" data-gpmt=",">,</button>
                  <button type="button" class="vtp-btn vtp-clr" data-gpmt="CLR">C</button>
                </div>
                <div class="vpad-ca-row">
                  <input id="gp-macro-label" type="text" class="vpad-ca-input" maxlength="8" placeholder="名前 (例: 鉄山靠)" value="→→+P" />
                  <select id="gp-macro-btn-sel" class="vpad-ca-sel" style="flex:0 0 116px;"></select>
                  <button type="button" id="btn-gp-macro-capture" class="btn secondary btn-sm gp-listen-btn" title="物理ボタン押下で取得">割当</button>
                  <button type="button" id="btn-gp-macro-add" class="btn btn-sm">＋ 追加</button>
                </div>
                <div id="gp-macro-list" class="vpad-custom-list"></div>
              </div>
            </div>

            <div class="section">
              <div class="section-title">
                <span>技・コンボ検証 (自動 / 手動)</span>
                <label class="toggle" style="font-size:10px;gap:4px;"><input id="chk-input-hud" type="checkbox" checked /> 入力表示</label>
              </div>
              <div class="row">
                <button type="button" id="btn-mt-run-all" class="btn btn-sm" style="flex:1;">▶ 全技一括テスト</button>
                <button type="button" id="btn-mt-stop" class="btn secondary btn-sm">■ 停止</button>
              </div>
              <div id="mt-summary" class="mt-summary">自動: 0/0 · 手動: 0/0 (2P棒立ち推奨)</div>
              <div id="mt-list" class="mt-list"></div>
            </div>

            <div class="section">
              <div class="section-title"><span id="cmd-list-title">VF1 Command List (P / K / G)</span></div>
              <div id="play-cmd-list" class="cmd-list"></div>
            </div>

            <div class="section">
              <div class="section-title"><span>Active ROM Simulation</span></div>
              <div id="play-kv" class="kv-grid"></div>
            </div>
          </div>

          <!-- TAB 1: FIGHTER HIERARCHY & ARENA -->
          <div id="tab-fighter" class="tab-panel">
            <div class="section">
              <div class="section-title">
                <span>15-Part ROM Fighter Assembly</span>
                <button id="btn-open-rom-2" class="btn secondary btn-sm">Load ZIP</button>
              </div>

              <div class="row">
                <button id="btn-mode-versus" class="btn active-pose" style="flex:1">1v1 Ring Arena</button>
                <button id="btn-mode-solo" class="btn secondary" style="flex:1">Solo Fighter</button>
              </div>

              <label class="field">
                1P Fighter (16-Object ROM Block)
                <select id="p1-fighter-select"></select>
              </label>

              <label class="field" id="p2-fighter-wrap">
                2P Opponent
                <select id="p2-fighter-select"></select>
              </label>

              <label class="field">
                ROM Stage Ring (Bank 0)
                <select id="stage-ring-select"></select>
              </label>
            </div>

            <div class="section">
              <div class="section-title"><span>Authentic AM2 ROM Motions (43-ch)</span></div>
              <div class="pose-grid">
                <button class="btn btn-sm active-pose" data-pose="stance">Stance</button>
                <button class="btn btn-sm secondary" data-pose="punch">Punch (P)</button>
                <button class="btn btn-sm secondary" data-pose="kick">Kick (K)</button>
                <button class="btn btn-sm secondary" data-pose="guard">Guard (G)</button>
                <button class="btn btn-sm secondary" data-pose="tpose">T-Pose</button>
                <button id="btn-reset-arena-cam" class="btn btn-sm secondary">Cam Reset</button>
              </div>
              <label class="field">
                Curated AM2 ROM Clips (mpr-16088+89)
                <select id="rom-motion-preset"></select>
              </label>
              <div class="row">
                <select id="rom-motion-bank" style="width:92px;">
                  <option value="1">Bank 1</option>
                  <option value="2">Bank 2</option>
                </select>
                <input id="rom-motion-id" type="number" min="0" max="640" value="18" />
                <button id="btn-motion-prev" class="btn secondary btn-sm">◀</button>
                <button id="btn-motion-next" class="btn secondary btn-sm">▶</button>
              </div>
              <div style="font-size:10px;color:var(--muted);line-height:1.45;">
                mpr-16088+89 (237種) / epr-16082+83 (593種) の実 ROM 43ch ビットマスク・キーフレームを直接復号し、R = Rx·Rz(-c2)·Ry 階層で駆動しています。
              </div>
            </div>

            <div class="section">
              <div class="section-title"><span>Assembled Scene Telemetry</span></div>
              <div id="arena-kv" class="kv-grid"></div>
            </div>
          </div>

          <!-- TAB 2: MULTIPCM AUDIO -->
          <div id="tab-sound" class="tab-panel">
            <div class="section">
              <div class="section-title">
                <span>Yamaha YMW-258-F (MultiPCM ×2)</span>
                <span id="pcm-count-label" style="font-family:var(--font-mono)">0 samples</span>
              </div>

              <label class="field">
                Sound ROM Chip (8 MB Total)
                <select id="pcm-chip-select">
                  <option value="1">MultiPCM #2 — Voices / Combat SFX (mpr-16124+125)</option>
                  <option value="0">MultiPCM #1 — SFX / BGM Instruments (mpr-16122+123)</option>
                </select>
              </label>

              <canvas id="wave-canvas" class="wave-canvas" width="300" height="76"></canvas>

              <div class="row">
                <button id="btn-pcm-play" class="btn" style="flex:1">▶ Play Sample</button>
                <button id="btn-pcm-stop" class="btn secondary">■ Stop</button>
                <label class="toggle"><input id="chk-pcm-loop" type="checkbox" /> Loop</label>
              </div>

              <div class="row">
                <label class="field" style="flex:1">
                  Sample Rate
                  <select id="pcm-rate">
                    <option value="22050">22.05 kHz</option>
                    <option value="32000" selected>32.0 kHz (Arcade)</option>
                    <option value="44100">44.1 kHz (Native)</option>
                  </select>
                </label>
                <label class="field" style="flex:1">
                  Pitch: <span id="pcm-pitch-val">0 st</span>
                  <input id="pcm-pitch" type="range" min="-12" max="12" value="0" />
                </label>
              </div>

              <div id="pcm-kv" class="kv-grid"></div>
            </div>

            <div class="section">
              <div class="section-title"><span>Sample Bank (Click to Play)</span></div>
              <div id="pcm-list" class="obj-list" style="max-height:240px;"></div>
            </div>
          </div>

          <!-- TAB 3: RAW POLYGON OBJECTS -->
          <div id="tab-browse" class="tab-panel">
            <div class="section">
              <div class="section-title">
                <span>Quick Jump Presets</span>
                <button id="btn-open-rom" class="btn secondary btn-sm">Load ZIP</button>
              </div>
              <div class="preset-grid" id="preset-grid"></div>
            </div>

            <div class="section" id="morph-box" style="display:none;">
              <div class="section-title">
                <span>AM2 Pre-Baked Joint Morph</span>
                <span id="morph-frame-label" style="color:var(--accent);font-family:var(--font-mono)"></span>
              </div>
              <div class="row">
                <button id="btn-morph-play" class="btn amber btn-sm">▶ Play Morph</button>
                <input id="morph-slider" type="range" min="0" max="10" value="0" />
              </div>
            </div>

            <div class="section">
              <div class="section-title">
                <span>Polygon ROM Browser (16 MB)</span>
                <span id="bank-count" style="font-family:var(--font-mono)">0 objs</span>
              </div>

              <label class="field">
                Polygon Bank (mpr-16096..16103)
                <select id="bank-select"></select>
              </label>

              <div class="row">
                <button id="btn-prev-obj" class="btn secondary btn-sm">◀ Prev</button>
                <input id="obj-index-input" type="number" min="0" value="0" />
                <button id="btn-next-obj" class="btn secondary btn-sm">Next ▶</button>
              </div>

              <label class="field">
                Min Polygons Filter: <span id="filter-val">0</span>
                <input id="min-polys-slider" type="range" min="0" max="500" step="10" value="0" />
              </label>

              <div id="obj-list" class="obj-list"></div>
            </div>

            <div class="section">
              <div class="section-title"><span>Selected Object Telemetry</span></div>
              <div id="obj-kv" class="kv-grid"></div>
            </div>
          </div>

          <!-- TAB 4: MODEL 1 GPU -->
          <div id="tab-render" class="tab-panel">
            <div class="section">
              <div class="section-title"><span>Model 1 Shading Pipeline</span></div>
              <label class="field">
                Shading Algorithm
                <select id="shading-mode">
                  <option value="model1-rgb555">Model 1 Hardware (5-bit LUT + RGB555)</option>
                  <option value="flat-24bit">Modern Smooth Flat (24-bit)</option>
                  <option value="normals">ROM Face Normals (Debug RGB)</option>
                </select>
              </label>

              <label class="field">
                Single-Object Palette (link[20:17])
                <select id="palette-select"></select>
              </label>

              <label class="field">
                Frame Pacing (Arcade 30 FPS vs Modern 60 FPS)
                <select id="fps-cap">
                  <option value="0">Native Display Refresh (60 / 120 FPS)</option>
                  <option value="30">1993 Arcade VF1 Authentic (30 FPS)</option>
                </select>
              </label>

              <label class="field">
                Single-Object Axis Orientation
                <select id="axis-orient">
                  <option value="model1-ydown">Model 1 World (Y-Down → Y-Up)</option>
                  <option value="raw-yup">Raw ROM Y-Up (AM2 Logos / 2D)</option>
                  <option value="bone-xup">Bone Local +X Up</option>
                  <option value="bone-zup">Bone Local +Z Up (Heads)</option>
                </select>
              </label>

              <label class="field">
                Resolution DPR Cap (Mobile Perf Test)
                <select id="dpr-cap">
                  <option value="2">Balanced (Max 2.0x — Recommended)</option>
                  <option value="1.5">Mobile Eco (Max 1.5x)</option>
                  <option value="1">Low-End Mobile (1.0x)</option>
                  <option value="0">Native Uncapped</option>
                </select>
              </label>
            </div>

            <div class="section">
              <div class="section-title"><span>Geometry &amp; TGP Lighting</span></div>
              <div class="toggle-grid">
                <label class="toggle"><input id="chk-rotate" type="checkbox" /> Auto Rotate</label>
                <label class="toggle"><input id="chk-shadow" type="checkbox" checked /> Planar Shadow</label>
                <label class="toggle"><input id="chk-wire" type="checkbox" /> Wireframe</label>
                <label class="toggle"><input id="chk-normals" type="checkbox" /> Face Normals</label>
                <label class="toggle"><input id="chk-double" type="checkbox" checked /> Double-Sided</label>
                <label class="toggle"><input id="chk-grid" type="checkbox" /> Floor Grid</label>
              </div>

              <label class="field">
                Light Azimuth (TGP opr14742/43 LUT): <span id="light-az-val">35°</span>
                <input id="light-az" type="range" min="0" max="360" value="35" />
              </label>
              <label class="field">
                Light Elevation: <span id="light-el-val">52°</span>
                <input id="light-el" type="range" min="10" max="88" value="52" />
              </label>

              <button id="btn-reset-cam" class="btn secondary">Reset Camera</button>
            </div>
          </div>

          <!-- TAB 5: ROM / TGP -->
          <div id="tab-rom" class="tab-panel">
            <div class="section">
              <div class="section-title">
                <span>Verified Sega Model 1 ROM Set</span>
                <button id="btn-clear-rom-cache" class="btn secondary btn-sm">保存ROM削除</button>
              </div>
              <div id="rom-summary-kv" class="kv-grid"></div>
            </div>

            <div class="section">
              <div class="section-title"><span>TGP Math LUT Check (opr14742+43)</span></div>
              <div id="tgp-lut-kv" class="kv-grid"></div>
            </div>

            <div class="section">
              <div class="section-title">
                <span>All 34 ROM Chips</span>
                <span id="chip-total-size" style="font-family:var(--font-mono)"></span>
              </div>
              <div id="chip-list" class="chip-list"></div>
            </div>
          </div>
        </aside>

        <main id="viewport-wrap" class="viewport-wrap">
          <div id="game-screen" class="game-screen">
            <div id="viewport" style="width:100%;height:100%;"></div>

            <!-- Transparent Top HUD Utility Overlay:
                 Left-aligned above 1P HP: FPS only
                 Immediately left of TIME: Sound icon
                 Right-aligned above 2P HP: Pause & Controls / Exit Fullscreen -->
            <div id="hud-utility-bar" class="hud-utility-bar">
              <div class="hud-util-left">
                <span class="hud-fps" id="hud-fps">-- FPS</span>
                <button id="btn-audio-pill" class="audio-pill active" title="音声 ON / OFF 切替">🔊</button>
              </div>
              <div class="hud-util-center"></div>
              <div class="hud-util-right">
                <button id="btn-hud-pause" class="hud-pause-pill" title="一時停止 / 再開">⏸</button>
                <button id="btn-exit-fs" class="btn btn-sm btn-exit-fs">☰ Setup / Exit</button>
                <button id="btn-mobile-menu" class="btn btn-sm mobile-toggle">☰ Controls</button>
              </div>
            </div>

            <!-- 1993 VIRTUA FIGHTER 1 ARCADE HUD (Exact 1993 Model 1 Layout) -->
            <div id="arcade-hud" class="arcade-hud">
              <div class="vf-topbar">
                <div class="vf-side p1">
                  <div class="vf-hp-frame">
                    <div id="hud-p1-trail" class="vf-hp-trail" style="width:100%"></div>
                    <div id="hud-p1-fill" class="vf-hp-fill" style="width:100%"></div>
                  </div>
                  <div class="vf-name-row">
                    <div class="vf-name-group">
                      <span id="hud-p1-name" class="vf-name">AKIRA</span>
                      <span id="hud-p1-player" class="vf-player-name" style="display:none;"></span>
                    </div>
                    <div class="vf-win-wrap">
                      <span class="vf-win-tag">WIN</span>
                      <div class="vf-pips">
                        <span id="hud-p1-pip-0" class="vf-pip"></span>
                        <span id="hud-p1-pip-1" class="vf-pip"></span>
                        <span id="hud-p1-pip-2" class="vf-pip" style="display:none;"></span>
                        <span id="hud-p1-pip-3" class="vf-pip" style="display:none;"></span>
                        <span id="hud-p1-pip-4" class="vf-pip" style="display:none;"></span>
                      </div>
                    </div>
                  </div>
                  <div class="vf-sub-row">
                    <span id="hud-p1-move" class="vf-move-tag"></span>
                    <span id="hud-p1-callout" class="vf-callout"></span>
                  </div>
                </div>

                <div class="vf-timer-wrap">
                  <span class="vf-time-tag">TIME</span>
                  <div class="vf-timer-box">
                    <div id="hud-timer" class="vf-timer">
                      <canvas id="hud-timer-canvas" class="rom-font-canvas vf-timer-canvas" width="48" height="24" style="display:none;"></canvas>
                      <span id="hud-timer-sec" class="vf-timer-sec">30</span><span id="hud-timer-cs-wrap" class="vf-timer-cs-wrap"><span class="vf-timer-quote">"</span><span id="hud-timer-cs" class="vf-timer-cs">00</span></span>
                    </div>
                  </div>
                  <span id="hud-room-host-badge" class="vf-room-host-badge" style="display:none;">ROOM HOST</span>
                </div>

                <div class="vf-side p2">
                  <div class="vf-hp-frame">
                    <div id="hud-p2-trail" class="vf-hp-trail" style="width:100%"></div>
                    <div id="hud-p2-fill" class="vf-hp-fill" style="width:100%"></div>
                  </div>
                  <div class="vf-name-row">
                    <div class="vf-name-group">
                      <span id="hud-p2-name" class="vf-name">DURAL</span>
                      <span id="hud-p2-player" class="vf-player-name" style="display:none;"></span>
                    </div>
                    <div class="vf-win-wrap">
                      <span class="vf-win-tag">WIN</span>
                      <div class="vf-pips">
                        <span id="hud-p2-pip-0" class="vf-pip"></span>
                        <span id="hud-p2-pip-1" class="vf-pip"></span>
                        <span id="hud-p2-pip-2" class="vf-pip" style="display:none;"></span>
                        <span id="hud-p2-pip-3" class="vf-pip" style="display:none;"></span>
                        <span id="hud-p2-pip-4" class="vf-pip" style="display:none;"></span>
                      </div>
                    </div>
                  </div>
                  <div class="vf-sub-row">
                    <span id="hud-p2-move" class="vf-move-tag"></span>
                    <span id="hud-p2-callout" class="vf-callout"></span>
                  </div>
                  <!-- Online Top-Right Translucent Spectator Badge ("観戦中" / Spectator Name List) directly below 2P move HUD! -->
                  <div id="hud-spectator-box" class="vf-spectator-box" aria-live="polite"></div>
                </div>
              </div>

              <div id="hud-replay-badge" class="vf-replay-badge">
                <canvas id="hud-replay-canvas" class="rom-font-canvas rom-font-replay"></canvas>
              </div>

              <div id="hud-banner" class="vf-banner">
                <canvas id="hud-banner-canvas" class="rom-font-canvas rom-font-banner"></canvas>
                <div id="hud-banner-title" class="vf-banner-title" style="display:none;">ROUND 1</div>
                <div id="hud-banner-sub" class="vf-banner-sub" style="display:none;"></div>
              </div>
              <!-- Authentic 1993 VF1 Arcade Mode Bottom Footer (Exact V60 ROM Bitmap Fonts: Bottom-Left STAGE N / BONUS STAGE, Bottom-Right Clear Time!) -->
              <div id="hud-arcade-footer" class="vf-arcade-footer">
                <canvas id="hud-arcade-stage-canvas" class="rom-font-canvas rom-font-arc-stage"></canvas>
                <canvas id="hud-arcade-time-canvas" class="rom-font-canvas rom-font-arc-time"></canvas>
              </div>
              <!-- 2P Versus / Online / Spectator Bottom-Center Win Tally + Streak (NO Round or Elapsed Time during 2P Versus!) -->
              <div id="hud-vs-score" class="vf-vs-score" aria-live="polite">
                <div id="hud-vs-net-tag" class="vf-vs-net-tag"></div>
                <div class="vf-vs-score-bar">
                  <span id="hud-vs-p1-streak" class="vf-vs-streak p1" style="display:none;"></span>
                  <span id="hud-vs-p1-name" class="vf-vs-name p1">AKIRA</span>
                  <span class="vf-vs-star p1">★</span>
                  <span id="hud-vs-p1-wins" class="vf-vs-num p1">0</span>
                  <span class="vf-vs-sep">VS</span>
                  <span id="hud-vs-p2-wins" class="vf-vs-num p2">0</span>
                  <span class="vf-vs-star p2">★</span>
                  <span id="hud-vs-p2-name" class="vf-vs-name p2">JACKY</span>
                  <span id="hud-vs-p2-streak" class="vf-vs-streak p2" style="display:none;"></span>
                </div>
              </div>
              <!-- 1993 VF1 Opening Attract Demo & Runtime ROM Title Logo / Ranking / ROM Logos Overlay -->
              <div id="attract-overlay" class="attract-overlay">
                <div id="attract-title-box" class="attract-title-box">
                  <div class="attract-title-main">VIRTUA FIGHTER</div>
                  <div class="attract-title-sub">SEGA AM2 · MODEL 1 (1993)</div>
                </div>
                <div id="attract-full-logo" class="attract-full-logo">
                  <img id="attract-rom-logo-img" class="attract-rom-logo-img" alt="Virtua Fighter 1993 ROM Title Logo" />
                  <canvas id="title-sega3d-canvas" class="title-sega3d-canvas" width="280" height="104"></canvas>
                </div>
                <div id="attract-ranking-overlay" class="attract-ranking-overlay">
                  <canvas id="attract-ranking-canvas" class="rom-font-canvas attract-ranking-canvas" width="496" height="384"></canvas>
                </div>
                <div id="attract-profile-box" class="attract-profile-box">
                  <div id="attract-prof-name" class="attract-prof-name">AKIRA YUKI</div>
                  <div id="attract-prof-style" class="attract-prof-style">BAJIQUAN / 八極拳</div>
                  <div id="attract-prof-country" class="attract-prof-country">JAPAN</div>
                </div>
                <div id="attract-demo-badge" class="attract-demo-badge">
                  <canvas id="attract-demo-canvas" class="rom-font-canvas rom-font-demo"></canvas>
                </div>
                <img id="attract-sega-logo" class="attract-sega-logo" alt="© SEGA 1993" />
                <img id="attract-am2-logo" class="attract-am2-logo" alt="SEGA AM2" />
                <div class="attract-footer">
                  <canvas id="attract-press-start-canvas" class="rom-font-canvas rom-font-press-start"></canvas>
                </div>
              </div>
              <!-- 1993 VF1 Arcade Clear Ending Overlay (Per-Stage Replays + 1993 SEGA AM2 Staff Roll + Congratulations Finale) -->
              <div id="ending-overlay" class="ending-overlay">
                <div class="ending-top">
                  <div class="ending-congrats">CONGRATULATIONS!</div>
                  <div id="ending-summary" class="ending-summary">ALL CLEAR · TIME 00'00"00</div>
                  <div id="ending-stage-tag" class="ending-stage-tag">STAGE 1 REPLAY</div>
                </div>
                <div id="ending-credits-mask" class="ending-credits-mask">
                  <div id="ending-credits-track" class="ending-credits-track"></div>
                </div>
                <div id="ending-finale-box" class="ending-finale-box">
                  <div class="ef-congrats">CONGRATULATIONS!!</div>
                  <div id="ef-fighter-line" class="ef-fighter-line">AKIRA — CHAMPION</div>
                  <div id="ef-time-line" class="ef-time-line">CLEAR TIME 00'00"00</div>
                  <div class="ef-thanks">THANK YOU FOR PLAYING VIRTUA FIGHTER</div>
                </div>
                <div class="ending-skip-hint">PRESS START / TAP TO CONTINUE</div>
              </div>
              <!-- 1:1 1993 VF1 ROM Name Entry Overlay (V60 0xFE3782..0xFE38E2 & 0xFF77B4..0xFF7C04) -->
              <div id="name-entry-overlay" class="name-entry-overlay">
                <canvas id="name-entry-canvas" class="rom-font-canvas name-entry-canvas" width="496" height="384"></canvas>
                <div id="name-entry-touch-bar" class="name-entry-touch-bar">
                  <button type="button" id="btn-ne-left" class="ne-btn">◀</button>
                  <button type="button" id="btn-ne-right" class="ne-btn">▶</button>
                  <button type="button" id="btn-ne-bs" class="ne-btn ne-btn-bs">BS</button>
                  <button type="button" id="btn-ne-ok" class="ne-btn ne-btn-ok">決定 / END</button>
                </div>
              </div>
              <!-- 1:1 1993 VF1 ROM Character Select Overlay (496x384 live decoded from ROM + live 3D ROM Head!) -->
              <div id="char-select-overlay" class="char-select-overlay">
                <div id="cs-rom-stage" class="cs-rom-stage">
                  <canvas id="cs-fg-canvas" class="cs-fg-canvas" width="496" height="384"></canvas>
                  <div id="cs-dural-name" class="cs-dural-name" aria-hidden="true">DURAL</div>
                  <div id="cs-dural-profile" class="cs-dural-profile" aria-hidden="true">
                    <span>Dural</span>
                    <span>Unknown</span>
                    <span>???</span>
                    <span>Female</span>
                    <span>Cyborg</span>
                    <span>???</span>
                    <span>???</span>
                  </div>
                  <div id="cs-2p-badge" class="cs-2p-badge" aria-hidden="true">
                    <span class="cs-2p-badge-text">2P COLOR</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Live Lever & Button Input Monitor (direct child of #viewport-wrap so it can be long-press dragged
               ANYWHERE on screen — including outside the 4:3 game screen into the lower virtual-pad area!) -->
          <div id="input-monitor-hud" class="input-monitor-hud">
            <span id="im-mode" class="im-badge manual">MANUAL</span>
            <span id="im-arrow" class="im-arrow">●</span>
            <span id="im-btn-g" class="im-btn">G</span>
            <span id="im-btn-p" class="im-btn">P</span>
            <span id="im-btn-k" class="im-btn">K</span>
            <span id="im-move" class="im-move">READY</span>
          </div>

          <button id="btn-vpad-quick-edit" class="vpad-quick-edit-pill" title="仮想パッドの位置・サイズをスワイプ＆−/＋で調整">⚙ 配置</button>

          <!-- 2P Local & Online Versus Setup / Lobby / Join Menu Modal -->
          <div id="vs-setup-overlay" class="vs-setup-overlay">
            <div class="vs-setup-card">
              <div class="vs-setup-head">
                <div>
                  <h3 id="vs-setup-title">⚔ 2P VERSUS SETUP</h3>
                  <div id="vs-setup-sub" class="vs-setup-sub">ローカル2P対戦（物理コントローラ2本 / キーボード対応）</div>
                </div>
                <button type="button" id="btn-vs-setup-close" class="btn secondary btn-sm">✕</button>
              </div>

              <div id="vs-lobby-room-bar" class="vs-lobby-room-bar" style="display:none;">
                <div>
                  <span class="vs-lobby-lbl">ROOM CODE</span>
                  <strong id="vs-lobby-code" class="vs-lobby-code">VF-1234</strong>
                </div>
                <div class="vs-lobby-right">
                  <span id="vs-lobby-peer-badge" class="net-pill">2P待機中</span>
                  <button type="button" id="btn-vs-lobby-copy" class="btn secondary btn-sm">📋 コピー</button>
                </div>
              </div>

              <!-- Join Menu Box (opened from Sidebar "対戦参加 (2P)" or after Host leaves) -->
              <div id="vs-join-form" class="vs-join-form" style="display:none;">
                <label class="field" style="margin:0;">
                  ルーム番号 (ROOM CODE)
                  <input id="vs-join-room-input" type="text" class="text-input" style="text-transform:uppercase;font-family:var(--font-mono);font-size:15px;font-weight:800;letter-spacing:0.08em;" maxlength="16" value="VF-1234" placeholder="VF-1234" />
                </label>
                <label class="field" style="margin:8px 0 0;">
                  プレイヤー名（任意）
                  <input id="vs-join-player-input" type="text" class="text-input" maxlength="16" placeholder="プレイヤー名を入力" />
                </label>
                <label class="field" style="margin:8px 0 0;">
                  2P FIGHTER（使用キャラ）
                  <select id="vs-join-p2-select" class="vs-select"></select>
                </label>
                <div id="vs-join-error" class="net-error-msg"></div>
              </div>

              <div id="vs-fighter-pick-area">
                <div class="vs-setup-grid">
                  <div class="vs-setup-col p1">
                    <div class="vs-col-tag p1">1P FIGHTER <span id="vs-p1-role-note"></span></div>
                    <input id="vs-p1-player-input" type="text" class="text-input vs-player-input" maxlength="16" placeholder="1P プレイヤー名（任意）" />
                    <select id="vs-p1-select" class="vs-select"></select>
                  </div>
                  <div class="vs-setup-col p2">
                    <div class="vs-col-tag p2">2P FIGHTER <span id="vs-p2-role-note"></span></div>
                    <input id="vs-p2-player-input" type="text" class="text-input vs-player-input" maxlength="16" placeholder="2P プレイヤー名（任意）" />
                    <select id="vs-p2-select" class="vs-select"></select>
                  </div>
                </div>

                <div class="vs-setup-stage-row" style="margin-top:10px;">
                  <label class="field" style="flex:1;margin:0;">
                    STAGE
                    <select id="vs-stage-select"></select>
                  </label>
                  <div class="vs-score-mini">
                    <span>勝ち星</span>
                    <strong id="vs-setup-score-text">0 - 0</strong>
                  </div>
                </div>
              </div>

              <div id="vs-setup-hint" class="vs-setup-hint">1P/2P それぞれのコントローラまたはタップでキャラを選び「対戦スタート」を押してください。</div>

              <div class="vs-setup-actions">
                <button type="button" id="btn-vs-join-connect" class="btn amber" style="display:none;flex:1;">🎮 対戦/観戦参加(2P)</button>
                <button type="button" id="btn-vs-host-reopen" class="btn amber" style="display:none;flex:1;">🏠 ルーム作成 (1P)</button>
                <button type="button" id="btn-vs-guest-ready" class="btn amber" style="display:none;flex:1;">✓ 準備OK (2P READY)</button>
                <button type="button" id="btn-vs-start-match" class="btn amber" style="flex:1;">▶ 対戦スタート (FIGHT!)</button>
                <button type="button" id="btn-vs-setup-leave" class="btn secondary" style="display:none;">⏹ ルーム退出</button>
              </div>
            </div>
          </div>

          <!-- Spectator Auto-Reconnect / Match-Wait Overlay (Opaque: NO play screen behind it until match starts!) -->
          <div id="net-spectate-wait-overlay" class="net-spectate-wait-overlay">
            <div class="net-notice-card spectate-wait-card">
              <div class="spec-wait-badge">👁 SPECTATOR MODE</div>
              <h3 id="spec-wait-title">観戦待機中</h3>
              <div class="spec-wait-room" id="spec-wait-room">ROOM: VF-1234</div>
              <p id="spec-wait-body">ルームの回復・対戦開始を自動検知しています…</p>
              <button type="button" id="btn-spec-wait-leave" class="btn secondary" style="width:100%;">⏹ 観戦を終了</button>
            </div>
          </div>

          <!-- Online Opponent-Left / Room Notice Confirmation Modal -->
          <div id="net-notice-overlay" class="net-notice-overlay">
            <div class="net-notice-card">
              <h3 id="net-notice-title">対戦相手が退出しました</h3>
              <p id="net-notice-body">確認後、ルーム画面で 2P 参加待ち状態に戻ります。</p>
              <button type="button" id="btn-net-notice-ok" class="btn amber" style="width:100%;">OK（2P参加待ちへ）</button>
            </div>
          </div>

          <!-- Online Leave Room Confirmation Modal -->
          <div id="net-leave-confirm-overlay" class="net-notice-overlay" style="z-index:66;">
            <div class="net-notice-card">
              <h3 id="net-leave-confirm-title">ルームから退出しますか？</h3>
              <p id="net-leave-confirm-body">現在のルームから退出します。よろしいですか？</p>
              <div class="vs-setup-actions" style="margin-top:4px;">
                <button type="button" id="btn-net-leave-cancel" class="btn secondary" style="flex:1;">キャンセル</button>
                <button type="button" id="btn-net-leave-confirm" class="btn amber" style="flex:1;">退出する</button>
              </div>
            </div>
          </div>

          <!-- Queued Challenger Turn-Ready & Character-Change Rematch Modal -->
          <div id="vs-turn-overlay" class="vs-turn-overlay">
            <div class="net-notice-card vs-turn-card">
              <div id="vs-turn-badge" class="spec-wait-badge">🪙 YOUR TURN</div>
              <h3 id="vs-turn-title">あなたの順番です！</h3>
              <p id="vs-turn-sub">プレイヤー名と使用キャラを選んで対戦を開始してください。</p>
              <label id="vs-turn-name-wrap" class="field" style="text-align:left;margin:0;">
                プレイヤー名（任意）
                <input id="vs-turn-name-input" type="text" class="text-input" maxlength="16" placeholder="プレイヤー名を入力" />
              </label>
              <label class="field" style="text-align:left;margin:0;">
                使用キャラ (FIGHTER)
                <select id="vs-turn-fighter-select" class="vs-select"></select>
              </label>
              <div class="vs-setup-actions" style="margin-top:4px;">
                <button type="button" id="btn-vs-turn-confirm" class="btn amber" style="flex:1;">▶ 対戦開始！</button>
                <button type="button" id="btn-vs-turn-cancel" class="btn secondary">キャンセル</button>
              </div>
            </div>
          </div>

          <!-- Top-level Match End / Game Over Actions (above virtual pad & outside 4:3 overflow clipping!) -->
          <div id="hud-match-end-actions" class="vf-match-end-actions">
            <div id="hud-match-end-status" class="vf-match-end-status" style="display:none;"></div>
            <div class="vf-match-end-btn-row">
              <button type="button" id="btn-hud-rematch" class="vf-rematch-btn">▶ REMATCH</button>
              <button type="button" id="btn-hud-rematch-char" class="vf-exit-demo-btn vf-char-rematch-btn">👤 キャラ変更再戦</button>
              <button type="button" id="btn-hud-yield-queue" class="vf-exit-demo-btn vf-yield-btn" style="display:none;">👁 対戦待ち観戦</button>
              <button type="button" id="btn-hud-exit-demo" class="vf-exit-demo-btn">⏹ 終了してデモへ</button>
            </div>
          </div>

          <!-- Startup TAP TO PLAY banner for mobile/browser Web Audio unlock -->
          <div id="tap-to-play-overlay" class="tap-to-play-overlay">
            <button type="button" id="btn-tap-to-play" class="tap-to-play-btn">
              <span class="ttp-icon">🔊</span>
              <span class="ttp-title">TAP TO PLAY</span>
              <span class="ttp-sub">タップして音声ONで開始</span>
            </button>
          </div>

          <!-- SEGA ASTRO CITY 8-WAY ARCADE STICK & MULTI-TOUCH 3-BUTTON PAD -->
          <div id="virtual-pad" class="virtual-pad">
            <!-- Floating On-Screen Fine-Tune Bar (visible during Swipe Layout Edit Mode) -->
            <div id="vpad-edit-toolbar" class="vpad-edit-toolbar">
              <div class="vpad-et-head">
                <span class="vpad-et-title">⚙ 個別配置（スワイプ移動 / ⤢サイズ / −＋微調整）</span>
                <div class="vpad-et-head-btns">
                  <div id="vpad-et-tabs" class="vpad-et-tabs">
                    <button type="button" class="btn btn-sm active-pose" data-vpad-select="stick">🕹</button>
                    <button type="button" class="btn btn-sm secondary" data-vpad-select="g">G</button>
                    <button type="button" class="btn btn-sm secondary" data-vpad-select="p">P</button>
                    <button type="button" class="btn btn-sm secondary" data-vpad-select="k">K</button>
                    <button type="button" class="btn btn-sm secondary" data-vpad-select="editBtn">⚙配置</button>
                  </div>
                  <button type="button" id="btn-et-reset" class="btn btn-sm secondary">↺ 初期化</button>
                  <button type="button" id="btn-et-done" class="btn btn-sm">✓ 完了</button>
                </div>
              </div>
              <div class="vpad-et-steps">
                <div class="vpad-et-cell">
                  <span>X</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="x:-1">−</button>
                  <strong id="vpad-et-x-val">15%</strong>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="x:1">+</button>
                </div>
                <div class="vpad-et-cell">
                  <span>Y</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="y:-1">−</button>
                  <strong id="vpad-et-y-val">20%</strong>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="y:1">+</button>
                </div>
                <div class="vpad-et-cell">
                  <span>SIZE</span>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="scale:-0.05">−</button>
                  <strong id="vpad-et-scale-val">100%</strong>
                  <button type="button" class="btn secondary btn-sm" data-vpad-step="scale:0.05">+</button>
                </div>
              </div>
            </div>

            <!-- Astro City 8-Way Sanwa Joystick Widget -->
            <div id="vpad-stick-zone" class="vpad-widget vpad-stick-widget" data-vpad-widget="stick">
              <div class="vpad-edit-tag">🕹 8方向レバー</div>
              <div class="vpad-resize-handle" data-vpad-resize="stick" title="スワイプでサイズ変更">⤢</div>
              <div id="vpad-stick-gate" class="astro-stick-base">
                <div class="astro-stick-ring"></div>
                <span class="astro-dir-dot d-n" data-stick-dir="n"></span>
                <span class="astro-dir-dot d-ne" data-stick-dir="ne"></span>
                <span class="astro-dir-dot d-e" data-stick-dir="e"></span>
                <span class="astro-dir-dot d-se" data-stick-dir="se"></span>
                <span class="astro-dir-dot d-s" data-stick-dir="s"></span>
                <span class="astro-dir-dot d-sw" data-stick-dir="sw"></span>
                <span class="astro-dir-dot d-w" data-stick-dir="w"></span>
                <span class="astro-dir-dot d-nw" data-stick-dir="nw"></span>
                <div class="astro-dust-washer"></div>
                <div id="vpad-stick-shaft" class="astro-stick-shaft"></div>
                <div id="vpad-stick-ball" class="astro-stick-ball"></div>
              </div>
            </div>

            <!-- Individually Positionable & Resizable Multi-Touch Action Buttons (G / P / K / P+G) -->
            <div id="vpad-btn-g" class="vpad-widget vpad-btn-widget" data-vpad-widget="g" data-vpad-btn-zone="g">
              <div class="vpad-edit-tag">G</div>
              <div class="vpad-resize-handle" data-vpad-resize="g" title="スワイプでサイズ変更">⤢</div>
              <button type="button" class="vbtn round btn-g" data-vbtn="g">G</button>
            </div>

            <div id="vpad-btn-p" class="vpad-widget vpad-btn-widget" data-vpad-widget="p" data-vpad-btn-zone="p">
              <div class="vpad-edit-tag">P</div>
              <div class="vpad-resize-handle" data-vpad-resize="p" title="スワイプでサイズ変更">⤢</div>
              <button type="button" class="vbtn round btn-p" data-vbtn="p">P</button>
            </div>

            <div id="vpad-btn-k" class="vpad-widget vpad-btn-widget" data-vpad-widget="k" data-vpad-btn-zone="k">
              <div class="vpad-edit-tag">K</div>
              <div class="vpad-resize-handle" data-vpad-resize="k" title="スワイプでサイズ変更">⤢</div>
              <button type="button" class="vbtn round btn-k" data-vbtn="k">K</button>
            </div>
          </div>

          <div class="hud-bottom-bar" id="hud-bottom">
            Move: A/D/W/S · P: J/X · K: K/C · G: L/Z · Throw: U/Space
          </div>

          <div id="drop-overlay" class="drop-overlay hidden">
            <div id="drop-card" class="drop-card">
              <h2>Virtua Fighter 1 (Sega Model 1)</h2>
              <p>
                実アーケード ROM ZIP のポリゴン・RGB555カラー・V60モーション・MultiPCM音声/BGMをブラウザ内（外部送信なし）でリアルタイム復号して 1v1 対戦できます。<br />
                初回に読み込んだ ZIP はブラウザ内（IndexedDB）に自動保存され、次回からはドラッグ不要で自動起動します。
              </p>
              <div id="load-status" class="status-line">保存済み ROM を確認中...</div>
              <div class="row" style="justify-content:center;margin-top:6px;">
                <button id="btn-pick-file" class="btn">ZIPファイルを選択</button>
                <button id="btn-retry-dev" class="btn secondary" style="display:none;">ローカルROMを再読込</button>
              </div>
              <input id="file-input" type="file" accept=".zip" style="display:none;" />
            </div>
          </div>
          <div id="exit-confirm-overlay" class="exit-confirm-overlay">
            <div class="exit-confirm-card">
              <h3>アプリを終了しますか？</h3>
              <p>現在のプレイを終了して前の画面に戻ります。</p>
              <div class="exit-confirm-btns">
                <button type="button" id="btn-exit-cancel" class="btn secondary">キャンセル</button>
                <button type="button" id="btn-exit-confirm" class="btn">終了する</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    `;

    // Populate fighter selectors (both Play tab, Fighter tab, and 2P Versus Setup modal)
    const p1Sel = this.el<HTMLSelectElement>('p1-fighter-select');
    const p2Sel = this.el<HTMLSelectElement>('p2-fighter-select');
    const playP1Sel = this.el<HTMLSelectElement>('play-p1-select');
    const playP2Sel = this.el<HTMLSelectElement>('play-p2-select');
    const vsP1Sel = this.el<HTMLSelectElement>('vs-p1-select');
    const vsP2Sel = this.el<HTMLSelectElement>('vs-p2-select');
    const vsJoinP2Sel = this.el<HTMLSelectElement>('vs-join-p2-select');
    const vsTurnSel = this.el<HTMLSelectElement>('vs-turn-fighter-select');
    for (const f of VF1_FIGHTER_BLOCKS) {
      for (const sel of [p1Sel, p2Sel, playP1Sel, playP2Sel, vsP1Sel, vsP2Sel, vsJoinP2Sel, vsTurnSel]) {
        const opt = document.createElement('option');
        opt.value = f.id;
        opt.textContent = f.name;
        sel.appendChild(opt);
      }
    }
    p1Sel.value = this.p1FighterId;
    p2Sel.value = this.p2FighterId;
    playP1Sel.value = this.p1FighterId;
    playP2Sel.value = this.p2FighterId;
    vsP1Sel.value = this.p1FighterId;
    vsP2Sel.value = this.p2FighterId;
    vsJoinP2Sel.value = this.p2FighterId;
    vsTurnSel.value = this.p1FighterId;

    // Populate stage ring selectors
    const ringSel = this.el<HTMLSelectElement>('stage-ring-select');
    const playRingSel = this.el<HTMLSelectElement>('play-ring-select');
    const vsStageSel = this.el<HTMLSelectElement>('vs-stage-select');
    for (const r of STAGE_RINGS) {
      for (const sel of [ringSel, playRingSel, vsStageSel]) {
        const opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = r.label;
        sel.appendChild(opt);
      }
    }
    vsStageSel.value = this.stageRingId;

    // Show virtual Astro City stick & buttons by default (persisted in localStorage; user can toggle OFF anytime!)
    try {
      const savedPad = window.localStorage.getItem(TOUCH_PAD_STORAGE_KEY);
      this.showTouchPad = savedPad === null ? true : savedPad === '1';
    } catch {
      this.showTouchPad = true;
    }
    this.el<HTMLInputElement>('chk-touch-pad').checked = this.showTouchPad;
    this.el('virtual-pad').classList.toggle('visible', this.showTouchPad);
    this.el('btn-vpad-quick-edit').classList.toggle('visible', this.showTouchPad);
    this.vpadOrientation = this.detectVPadOrientation();
    this.vpadLayout = this.loadVPadLayout(this.vpadOrientation);
    this.customVpadButtons = this.loadCustomVPadButtons();
    this.clearRanking = this.loadClearRanking();
    this.renderRankingTable();
    this.renderCustomVPadDom();
    this.applyVPadLayout();
    this.input.bindVirtualPad(this.el('virtual-pad'));
    this.bindVPadLayoutEditor();
    this.bindCustomVPadEditor();
    this.initVersusAndOnline();
    this.renderGamepadMapEditor();

    // Load split Top Move HUD & Bottom Input/Move HUD visibility preferences + saved Bottom HUD position
    try {
      const legacy = window.localStorage.getItem(MOVE_HUD_STORAGE_KEY);
      const savedTop = window.localStorage.getItem(TOP_MOVE_HUD_STORAGE_KEY);
      const savedBot = window.localStorage.getItem(BOTTOM_INPUT_HUD_STORAGE_KEY);
      this.showTopMoveHud = savedTop !== null ? savedTop === '1' : legacy === null ? true : legacy === '1';
      this.showInputMonitor = savedBot !== null ? savedBot === '1' : legacy === null ? true : legacy === '1';
    } catch {
      this.showTopMoveHud = true;
      this.showInputMonitor = true;
    }
    this.el<HTMLInputElement>('chk-play-top-move-hud').checked = this.showTopMoveHud;
    this.el<HTMLInputElement>('chk-play-bottom-input-hud').checked = this.showInputMonitor;
    this.el<HTMLInputElement>('chk-input-hud').checked = this.showInputMonitor;
    this.el('viewport-wrap').classList.toggle('hide-top-move-hud', !this.showTopMoveHud);
    this.el('input-monitor-hud').classList.toggle('hidden', !this.showInputMonitor);
    this.loadInputHudPos();
    this.applyInputHudPos();
    this.bindInputHudLongPressDrag();
    this.populateCustomMovePresetOptions();

    // Populate palette dropdown
    const palSel = this.el<HTMLSelectElement>('palette-select');
    for (const p of MODEL1_PALETTES) {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.name;
      palSel.appendChild(opt);
    }

    // Populate quick presets
    const presetGrid = this.el('preset-grid');
    for (const preset of QUICK_PRESETS) {
      const btn = document.createElement('button');
      btn.className = 'preset-btn';
      btn.innerHTML = `<span class="p-title">${preset.title}</span><span class="p-meta">${preset.meta}</span>`;
      btn.addEventListener('click', () => this.applyPreset(preset));
      presetGrid.appendChild(btn);
    }

    // Load Full-Screen aspect toggle (default OFF -> authentic 4:3 pinned at top on narrow/portrait screens!)
    try {
      this.fullScreenAspect = window.localStorage.getItem(FULLSCREEN_ASPECT_STORAGE_KEY) === '1';
    } catch {
      this.fullScreenAspect = false;
    }
    this.el<HTMLInputElement>('chk-fullscreen-aspect').checked = this.fullScreenAspect;

    // Populate curated AM2 ROM Motion presets
    const motPresetSel = this.el<HTMLSelectElement>('rom-motion-preset');
    for (const cm of CURATED_ROM_MOTIONS) {
      const opt = document.createElement('option');
      opt.value = `${cm.bank}:${cm.id}`;
      opt.textContent = cm.label;
      motPresetSel.appendChild(opt);
    }
  }

  private bindEvents(): void {
    // Tabs
    document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab!;
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        this.el(`tab-${target}`).classList.add('active');

        if (target === 'play' && this.romSet) {
          this.enterPlayMode(true);
        } else {
          this.exitPlayMode();
          if (target === 'fighter' && this.romSet) {
            this.rebuildArena(false);
          } else if (target === 'browse' && this.romSet) {
            this.selectObject(this.selectedBank, this.selectedObjIdx, true);
          }
        }
      });
    });

    // Play Mode Controls (Milestone 3)
    this.el('btn-open-rom-play').addEventListener('click', () =>
      this.el<HTMLInputElement>('file-input').click()
    );
    this.el('btn-play-restart').addEventListener('click', () => {
      void this.audio.unlock().then((ok) => {
        if (ok) this.startPlayBgmIfReady();
        this.updateAudioPillUi();
      });
      this.enterPlayMode(true);
    });
    this.el('btn-app-reload').addEventListener('click', () => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker
          .getRegistration()
          .then((reg) => reg?.update().catch(() => {}))
          .catch(() => {})
          .finally(() => window.location.reload());
      } else {
        window.location.reload();
      }
    });
    let lastMatchEndActionAt = 0;
    const triggerHudRematch = () => {
      const now = performance.now();
      if (now - lastMatchEndActionAt < 300) return;
      lastMatchEndActionAt = now;
      const mySlot = this.getMyActivePlayerSlot();
      if (this.netRole !== 'offline' && mySlot === 0) return;
      if (this.netRole !== 'offline' && this.netRole !== 'host') {
        const myPeerId = this.getMyOnlinePeerId();
        if (myPeerId && !this.netRematchReadyPeers.includes(myPeerId)) {
          this.netRematchReadyPeers = [...this.netRematchReadyPeers, myPeerId];
        }
        this.net.sendCtrl({ kind: 'rematch_req' });
        return;
      }
      if (this.netRole === 'host') {
        this.markHostRematchReady('host');
        return;
      }
      this.el('hud-match-end-actions').classList.remove('visible');
      this.matchEndWasVisible = false;
      if (this.isPaused) this.togglePauseState();
      void this.audio.unlock().then((ok) => {
        if (ok) this.startPlayBgmIfReady();
        this.updateAudioPillUi();
      });
      this.lastHudKey = '';
      this.vsMatchCounted = false;
      this.combat.resetMatch();
    };
    const triggerHudRematchChar = () => {
      const now = performance.now();
      if (now - lastMatchEndActionAt < 300) return;
      lastMatchEndActionAt = now;
      const mySlot = this.getMyActivePlayerSlot();
      if (this.netRole !== 'offline' && mySlot === 0) return;
      this.el('hud-match-end-actions').classList.remove('visible');
      this.matchEndWasVisible = false;
      if (this.netRole === 'offline' && this.localVersusActive) {
        this.openVersusSetupModal('local');
        return;
      }
      this.openTurnOrRematchModal('rematch_char');
    };
    const triggerHudYieldQueue = () => {
      const now = performance.now();
      if (now - lastMatchEndActionAt < 300) return;
      lastMatchEndActionAt = now;
      if (this.netRole === 'offline') return;
      const mySlot = this.getMyActivePlayerSlot();
      if (mySlot === 0 || this.netQueueList.length === 0) return;
      const activeHud = this.netRole === 'host' ? this.combat.getHudSnapshot() : (this.netLastRemoteHud ?? this.combat.getHudSnapshot());
      const isLoser =
        (mySlot === 1 && activeHud.p1.wins < activeHud.p2.wins) ||
        (mySlot === 2 && activeHud.p2.wins < activeHud.p1.wins);
      if (!isLoser) return;
      this.el('hud-match-end-actions').classList.remove('visible');
      this.matchEndWasVisible = false;
      if (this.netRole === 'host') {
        if (this.hostWaitQueue.length > 0) {
          this.rotateHostSlotToNextInQueue(mySlot, 'host', true);
        }
        return;
      }
      this.net.sendCtrl({ kind: 'yield_to_queue' });
    };
    const triggerHudExitDemo = () => {
      const now = performance.now();
      if (now - lastMatchEndActionAt < 300) return;
      lastMatchEndActionAt = now;
      const doExit = () => {
        this.el('hud-match-end-actions').classList.remove('visible');
        this.matchEndWasVisible = false;
        if (this.isPaused) this.togglePauseState();
        if (this.netRole !== 'offline') {
          this.leaveOnlineRoom(false, false);
        }
        this.localVersusActive = false;
        this.arcadeModeActive = false;
        this.spectateMode = false;
        this.el<HTMLInputElement>('chk-spectate-mode').checked = false;
        this.startAttractDemo(false);
      };
      if (this.netRole !== 'offline') {
        this.requestLeaveOnlineConfirm(doExit);
        return;
      }
      doExit();
    };
    this.triggerHudRematchFn = triggerHudRematch;
    this.triggerHudRematchCharFn = triggerHudRematchChar;
    this.triggerHudYieldQueueFn = triggerHudYieldQueue;
    this.triggerHudExitDemoFn = triggerHudExitDemo;
    const wireMatchEndBtn = (id: string, fn: () => void) => {
      const btn = this.el(id);
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        fn();
      });
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        fn();
      });
    };
    wireMatchEndBtn('btn-hud-rematch', triggerHudRematch);
    wireMatchEndBtn('btn-hud-rematch-char', triggerHudRematchChar);
    wireMatchEndBtn('btn-hud-yield-queue', triggerHudYieldQueue);
    wireMatchEndBtn('btn-hud-exit-demo', triggerHudExitDemo);
    this.el('btn-play-fullscreen').addEventListener('click', () => {
      void this.audio.unlock().then((ok) => {
        if (ok) this.startPlayBgmIfReady();
        this.updateAudioPillUi();
      });
      this.el('app-layout').classList.add('fullscreen-play');
      this.el('sidebar').classList.remove('open');
      this.viewer.triggerResize();
    });
    // Reliable cross-device tap binder (touchstart/touchend + pointerup + mouse/keyboard click with 320ms dedupe;
    // guarantees 1st-tap activation on iPadOS Safari / PWA landscape even near the top edge!)
    const bindReliableTap = (el: HTMLElement | null, handler: () => void) => {
      if (!el) return;
      let lastFired = 0;
      let touchStartX = 0;
      let touchStartY = 0;
      let touchActive = false;
      const fire = () => {
        const now = performance.now();
        if (now - lastFired < 320) return;
        lastFired = now;
        handler();
      };
      el.addEventListener(
        'touchstart',
        (e) => {
          e.stopPropagation();
          const t = e.changedTouches[0];
          if (t) {
            touchStartX = t.clientX;
            touchStartY = t.clientY;
            touchActive = true;
          }
        },
        { passive: true }
      );
      el.addEventListener(
        'touchend',
        (e) => {
          e.stopPropagation();
          if (!touchActive) return;
          touchActive = false;
          const t = e.changedTouches[0];
          if (t && Math.hypot(t.clientX - touchStartX, t.clientY - touchStartY) > 36) return;
          if (e.cancelable) e.preventDefault();
          fire();
        },
        { passive: false }
      );
      el.addEventListener(
        'touchcancel',
        () => {
          touchActive = false;
        },
        { passive: true }
      );
      el.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
      });
      el.addEventListener('pointerup', (e) => {
        if (e.pointerType === 'mouse') return;
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
        fire();
      });
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        fire();
      });
    };

    bindReliableTap(this.el('btn-exit-fs'), () => {
      this.el('app-layout').classList.remove('fullscreen-play');
      this.viewer.triggerResize();
    });
    this.el('btn-attract-demo').addEventListener('click', () => {
      if (!this.romSet) return;
      if (this.attractDemo.active || this.charSelectActive || this.arcadeModeActive || this.endingActive) {
        this.enterDebugMode();
      } else {
        void this.audio.unlock().then(() => {
          this.startAttractDemo();
        });
      }
    });
    this.el('cs-fg-canvas').addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (!this.charSelectActive || this.charSelectConfirmed) return;
      const canvas = this.el<HTMLCanvasElement>('cs-fg-canvas');
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
      const hitIdx = hitTestCharSelectPortrait(nx, ny);
      if (hitIdx >= 0) {
        if (hitIdx === this.charSelectIdx) {
          this.confirmCharSelect();
        } else {
          this.selectCharCursor(hitIdx);
        }
      } else if (ny < 0.72) {
        // Tapping the 1P portrait window / profile confirms the highlighted fighter!
        this.confirmCharSelect();
      }
    });
    this.el<HTMLInputElement>('chk-fullscreen-aspect').addEventListener('change', (e) => {
      this.fullScreenAspect = (e.target as HTMLInputElement).checked;
      try {
        window.localStorage.setItem(FULLSCREEN_ASPECT_STORAGE_KEY, this.fullScreenAspect ? '1' : '0');
      } catch {
        // ignore
      }
      this.applyViewportAspectLayout();
    });
    window.addEventListener('resize', () => this.applyViewportAspectLayout());
    window.addEventListener('orientationchange', () => {
      window.setTimeout(() => this.applyViewportAspectLayout(), 60);
    });
    this.applyViewportAspectLayout();

    // Hardware / browser Back button exit confirmation guard (prevents accidental PWA exit!)
    try {
      window.history.pushState({ vf1ExitGuard: true }, '');
    } catch {
      // ignore
    }
    window.addEventListener('popstate', () => {
      if (this.allowAppExit) return;
      if (this.el('sidebar').classList.contains('open')) {
        this.setSidebarOpen(false);
        try {
          window.history.pushState({ vf1ExitGuard: true }, '');
        } catch {
          // ignore
        }
        return;
      }
      const exitOverlay = this.el('exit-confirm-overlay');
      if (exitOverlay.classList.contains('visible')) {
        exitOverlay.classList.remove('visible');
        try {
          window.history.pushState({ vf1ExitGuard: true }, '');
        } catch {
          // ignore
        }
        return;
      }
      exitOverlay.classList.add('visible');
      try {
        window.history.pushState({ vf1ExitGuard: true }, '');
      } catch {
        // ignore
      }
    });
    this.el('btn-exit-cancel').addEventListener('click', () => {
      this.el('exit-confirm-overlay').classList.remove('visible');
    });
    this.el('btn-exit-confirm').addEventListener('click', () => {
      this.allowAppExit = true;
      this.bgm.stop();
      this.el('exit-confirm-overlay').classList.remove('visible');
      window.history.go(-2);
      window.setTimeout(() => {
        try {
          window.close();
        } catch {
          // ignore if browser blocks window.close()
        }
      }, 120);
    });

    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (this.waitingInitialTap && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        this.beginOpeningDemoAfterInitialTap();
        return;
      }
      if (this.matchEndWasVisible && !this.turnModalOpen && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'a') {
          e.preventDefault();
          this.stepMatchEndFocus(-1);
          return;
        }
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'd') {
          e.preventDefault();
          this.stepMatchEndFocus(1);
          return;
        }
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.activateFocusedMatchEndButton();
          return;
        }
      }
      if (this.nameEntry.active && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (this.nameEntry.phase === 'post_ranking') {
          e.preventDefault();
          if (this.nameEntry.confirm() === 'skip_ranking') this.finishNameEntry();
          return;
        }
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
          e.preventDefault();
          this.handleNameEntryMove(-1);
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          e.preventDefault();
          this.handleNameEntryMove(1);
        } else if (e.key === 'Backspace') {
          e.preventDefault();
          if (this.nameEntry.backspace()) {
            this.playCombatSfx({ kind: 'whoosh', fighterId: this.p1FighterId, whooshTier: 'light' });
          }
        } else if (e.key === 'Enter' || e.key === ' ' || e.key === 'j' || e.key === 'J' || e.key === 'k' || e.key === 'K' || e.key === 'l' || e.key === 'L') {
          e.preventDefault();
          this.handleNameEntryConfirm();
        }
        return;
      }
      if (this.endingActive && this.endingTotalTicks >= 90 && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        this.finishArcadeEnding();
        return;
      }
      if (this.attractDemo.active && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        void this.audio.unlock().then(() => this.openCharSelectFromAttract());
        return;
      }
      if (this.charSelectActive && !this.charSelectConfirmed && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
          e.preventDefault();
          this.charSelectUpKeyHeld = true;
        } else if ((e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') && this.charSelectIdx === 8) {
          e.preventDefault();
          this.selectCharCursor(7);
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          e.preventDefault();
          this.selectCharCursor((this.charSelectIdx + 1) % VF1_CHAR_SELECT_IDS.length);
        } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
          e.preventDefault();
          this.selectCharCursor((this.charSelectIdx + VF1_CHAR_SELECT_IDS.length - 1) % VF1_CHAR_SELECT_IDS.length);
        } else if (e.key === 'Enter' || e.key === ' ' || e.key === 'j' || e.key === 'J' || e.key === 'k' || e.key === 'K' || e.key === 'l' || e.key === 'L') {
          e.preventDefault();
          this.confirmCharSelect();
        }
      }
    });
    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        this.charSelectUpKeyHeld = false;
      }
    });
    window.addEventListener('blur', () => {
      this.charSelectUpKeyHeld = false;
    });
    // Startup TAP TO PLAY overlay: unlocks Web Audio AND starts the Opening Demo from frame 0!
    this.el('tap-to-play-overlay').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.beginOpeningDemoAfterInitialTap();
    });

    // Name Entry on-screen touch / click controls
    this.el('btn-ne-left').addEventListener('click', (e) => {
      e.stopPropagation();
      this.handleNameEntryMove(-1);
    });
    this.el('btn-ne-right').addEventListener('click', (e) => {
      e.stopPropagation();
      this.handleNameEntryMove(1);
    });
    this.el('btn-ne-bs').addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.nameEntry.backspace()) {
        this.playCombatSfx({ kind: 'whoosh', fighterId: this.p1FighterId, whooshTier: 'light' });
      }
    });
    this.el('btn-ne-ok').addEventListener('click', (e) => {
      e.stopPropagation();
      this.handleNameEntryConfirm();
    });
    this.el('name-entry-canvas').addEventListener('pointerdown', (e) => {
      if (!this.nameEntry.active) return;
      e.preventDefault();
      e.stopPropagation();
      if (this.nameEntry.phase === 'post_ranking') {
        if (this.nameEntry.confirm() === 'skip_ranking') this.finishNameEntry();
        return;
      }
      const rect = this.el('name-entry-canvas').getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      if (nx < 0.36) {
        this.handleNameEntryMove(-1);
      } else if (nx > 0.64) {
        this.handleNameEntryMove(1);
      } else {
        this.handleNameEntryConfirm();
      }
    });

    // Virtual pad P/K/G buttons work cleanly to start from Opening Demo or confirm on Character Select / Name Entry (when NOT in layout edit mode!)
    this.el('virtual-pad').addEventListener('pointerdown', (e) => {
      if (this.vpadEditMode) return;
      const btn = (e.target as HTMLElement)?.closest('[data-vbtn], [data-vbtn-combo], [data-vbtn-macro]');
      if (!btn) return;
      if (this.waitingInitialTap) {
        this.beginOpeningDemoAfterInitialTap();
        return;
      }
      if (this.nameEntry.active) {
        this.handleNameEntryConfirm();
        return;
      }
      if (this.endingActive && this.endingTotalTicks >= 90) {
        this.finishArcadeEnding();
        return;
      }
      if (this.attractDemo.active) {
        void this.audio.unlock().then(() => this.openCharSelectFromAttract());
        return;
      }
      if (this.charSelectActive && !this.charSelectConfirmed) {
        this.confirmCharSelect();
      }
    });

    this.el('game-screen').addEventListener('pointerdown', (e) => {
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('#char-select-overlay, #name-entry-overlay, #hud-utility-bar, #btn-mobile-menu, button, a, input, select, #input-monitor-hud')) {
        return;
      }
      if (this.el('sidebar').classList.contains('open')) {
        this.setSidebarOpen(false);
        return;
      }
      if (this.vpadEditMode) return;
      if (this.waitingInitialTap) {
        this.beginOpeningDemoAfterInitialTap();
        return;
      }
      if (this.endingActive && this.endingTotalTicks >= 90) {
        this.finishArcadeEnding();
        return;
      }
      if (this.attractDemo.active) {
        void this.audio.unlock().then(() => this.openCharSelectFromAttract());
      }
    });

    this.el<HTMLSelectElement>('play-p1-select').addEventListener('change', (e) => {
      this.p1FighterId = (e.target as HTMLSelectElement).value;
      this.setLocalPreferredFighter(this.p1FighterId);
      this.el<HTMLSelectElement>('p1-fighter-select').value = this.p1FighterId;
      this.enterPlayMode(true);
    });
    this.el<HTMLSelectElement>('play-p1-mode-select').addEventListener('change', (e) => {
      this.p1CpuEnabled = (e.target as HTMLSelectElement).value === 'cpu';
      if (!this.p1CpuEnabled && !this.moveTester.isAutoRunning) {
        this.input.resetExternalPadState();
        this.wasAutoTesting = false;
      }
    });
    this.el<HTMLSelectElement>('play-p2-select').addEventListener('change', (e) => {
      this.p2FighterId = (e.target as HTMLSelectElement).value;
      this.el<HTMLSelectElement>('p2-fighter-select').value = this.p2FighterId;
      this.enterPlayMode(true);
    });
    const arcadeDiffSel = this.el<HTMLSelectElement>('arcade-diff-select');
    try {
      const savedArcDiff = window.localStorage.getItem(ARCADE_DIFF_STORAGE_KEY);
      if (
        savedArcDiff === 'very_easy' ||
        savedArcDiff === 'easy' ||
        savedArcDiff === 'normal' ||
        savedArcDiff === 'hard' ||
        savedArcDiff === 'very_hard'
      ) {
        this.arcadeCpuLevel = savedArcDiff;
        arcadeDiffSel.value = savedArcDiff;
      }
    } catch {
      // ignore
    }
    arcadeDiffSel.addEventListener('change', (e) => {
      const lv = (e.target as HTMLSelectElement).value as ArcadeCpuLevel;
      this.arcadeCpuLevel = lv;
      try {
        window.localStorage.setItem(ARCADE_DIFF_STORAGE_KEY, lv);
      } catch {
        // ignore
      }
      if (this.arcadeModeActive) {
        const mapped = this.resolveArcadeStageDifficulty(this.arcadeStageIdx);
        this.cpuDifficulty = mapped;
        this.combat.setDifficulty(mapped);
        this.el<HTMLSelectElement>('play-diff-select').value = mapped;
      }
    });
    this.el<HTMLSelectElement>('play-diff-select').addEventListener('change', (e) => {
      this.cpuDifficulty = (e.target as HTMLSelectElement).value as CpuDifficulty;
      this.combat.setDifficulty(this.cpuDifficulty);
      this.input.setLocal2P(this.cpuDifficulty === 'human');
    });
    this.el<HTMLSelectElement>('play-timer-select').addEventListener('change', (e) => {
      const sec = Number((e.target as HTMLSelectElement).value);
      this.combat.setRoundTimeLimit(Number.isFinite(sec) ? sec : 30);
    });
    const roundsSel = this.el<HTMLSelectElement>('play-rounds-select');
    try {
      const savedRounds = Number(window.localStorage.getItem(ARCADE_ROUNDS_STORAGE_KEY));
      if (Number.isInteger(savedRounds) && savedRounds >= 1 && savedRounds <= 5) {
        this.roundsToWin = savedRounds;
        roundsSel.value = String(savedRounds);
      }
    } catch {
      // ignore
    }
    this.combat.setRoundsToWin(this.roundsToWin);
    roundsSel.addEventListener('change', (e) => {
      const n = Math.max(1, Math.min(5, Math.round(Number((e.target as HTMLSelectElement).value) || 2)));
      this.roundsToWin = n;
      this.combat.setRoundsToWin(n);
      this.lastHudKey = '';
      try {
        window.localStorage.setItem(ARCADE_ROUNDS_STORAGE_KEY, String(n));
      } catch {
        // ignore
      }
    });

    const ringSizeSel = this.el<HTMLSelectElement>('play-ring-size-select');
    try {
      const savedRing = window.localStorage.getItem(ARCADE_RING_SIZE_STORAGE_KEY) as RingSizeMode | null;
      if (
        savedRing === '8' ||
        savedRing === '12' ||
        savedRing === '13' ||
        savedRing === '14' ||
        savedRing === '15' ||
        savedRing === '16' ||
        savedRing === 'inf'
      ) {
        this.ringSizeMode = savedRing;
        ringSizeSel.value = savedRing;
      }
    } catch {
      // ignore
    }
    ringSizeSel.addEventListener('change', (e) => {
      const mode = (e.target as HTMLSelectElement).value as RingSizeMode;
      this.ringSizeMode = mode;
      try {
        window.localStorage.setItem(ARCADE_RING_SIZE_STORAGE_KEY, mode);
      } catch {
        // ignore
      }
      const ringSpec = STAGE_RINGS.find((r) => r.id === this.stageRingId);
      this.combat.setRingSizeMode(mode, ringSpec?.ringIds !== null);
      this.viewer.setStageRingScale(ringSizeToVisualScale(mode));
    });
    this.el<HTMLSelectElement>('play-ring-select').addEventListener('change', (e) => {
      this.stageRingId = (e.target as HTMLSelectElement).value;
      this.el<HTMLSelectElement>('stage-ring-select').value = this.stageRingId;
      // Sync stage BGM to the exact V60 ROM BGM slot for this arcade stage!
      const ringSpec = STAGE_RINGS.find((r) => r.id === this.stageRingId);
      if (ringSpec) {
        this.selectedBgmSlot = ringSpec.bgmSlot;
        const bgmSel = this.el<HTMLSelectElement>('play-bgm-select');
        if (Array.from(bgmSel.options).some((o) => Number(o.value) === ringSpec.bgmSlot)) {
          bgmSel.value = String(ringSpec.bgmSlot);
        }
      }
      this.enterPlayMode(true);
    });
    const applyQuality = (q: GraphicsQualityPreset, persist = true) => {
      this.viewer.setQualityPreset(q);
      this.el<HTMLSelectElement>('play-quality-select').value = q;
      this.el('app-layout').classList.toggle('low-gpu-mode', q === 'low' || q === 'ultra');
      const dpr = q === 'high' ? 2 : q === 'balanced' ? 1.5 : 1;
      const dprSel = this.el<HTMLSelectElement>('dpr-cap');
      if (Array.from(dprSel.options).some((o) => Number(o.value) === dpr)) {
        dprSel.value = String(dpr);
      }
      if (persist) {
        try {
          window.localStorage.setItem(QUALITY_STORAGE_KEY, q);
        } catch {
          // ignore
        }
      }
    };
    this.el<HTMLSelectElement>('play-quality-select').addEventListener('change', (e) => {
      const q = (e.target as HTMLSelectElement).value as GraphicsQualityPreset;
      applyQuality(q, true);
    });
    try {
      const savedQ = window.localStorage.getItem(QUALITY_STORAGE_KEY);
      if (savedQ === 'high' || savedQ === 'balanced' || savedQ === 'low' || savedQ === 'ultra') {
        applyQuality(savedQ, false);
      }
    } catch {
      // ignore
    }
    this.el<HTMLInputElement>('chk-play-sfx').addEventListener('change', (e) => {
      this.playSfxEnabled = (e.target as HTMLInputElement).checked;
      this.updateAudioPillUi();
    });
    this.el<HTMLInputElement>('chk-play-bgm').addEventListener('change', (e) => {
      this.playBgmEnabled = (e.target as HTMLInputElement).checked;
      void this.audio.unlock().then(() => {
        this.bgm.setEnabled(this.playBgmEnabled && this.isPlayMode, this.audio.getContext());
        if (this.playBgmEnabled && this.isPlayMode) {
          this.bgm.playTrack(this.selectedBgmSlot, this.audio.getContext());
        }
        this.updateAudioPillUi();
      });
    });
    this.el<HTMLSelectElement>('play-bgm-select').addEventListener('change', (e) => {
      this.selectedBgmSlot = Number((e.target as HTMLSelectElement).value) || 10;
      void this.audio.unlock().then(() => {
        if (this.playBgmEnabled) {
          this.bgm.playTrack(this.selectedBgmSlot, this.audio.getContext());
        }
        this.updateAudioPillUi();
      });
    });
    this.el<HTMLInputElement>('play-vol-slider').addEventListener('input', (e) => {
      const pct = Number((e.target as HTMLInputElement).value);
      this.el('play-vol-val').textContent = `${pct}%`;
      this.audio.setVolume(pct / 100);
    });
    this.el<HTMLInputElement>('play-bgm-vol-slider').addEventListener('input', (e) => {
      const pct = Number((e.target as HTMLInputElement).value);
      this.el('play-bgm-vol-val').textContent = `${pct}%`;
      this.bgm.setVolume(pct / 100);
    });

    // Mobile-friendly vertical stage screen position (-30% .. +35%, persisted in localStorage)
    // Works in BOTH Full-Screen AND Portrait 4:3 mode!
    const STAGE_Y_STORAGE_KEY = 'vf1_stage_voffset_pct';
    const applyStageYOffset = (pct: number, save = true) => {
      const clamped = Math.max(-30, Math.min(35, Math.round(pct)));
      this.el('viewport-wrap').style.setProperty('--stage-y-pct', String(clamped));
      const inPortrait43 = this.el('viewport-wrap').classList.contains('portrait-43');
      // In portrait 4:3, negative values slide the 4:3 screen cleanly downward; positive values shift the 3D view up!
      this.viewer.setStageVerticalOffset(inPortrait43 && clamped < 0 ? 0 : clamped);
      this.el<HTMLInputElement>('play-stage-y-slider').value = String(clamped);
      this.el('play-stage-y-val').textContent = `${clamped > 0 ? '+' : ''}${clamped}%`;
      if (save) {
        try {
          localStorage.setItem(STAGE_Y_STORAGE_KEY, String(clamped));
        } catch {
          // ignore storage quota errors
        }
      }
    };
    let initialStageY = 0;
    try {
      const saved = localStorage.getItem(STAGE_Y_STORAGE_KEY);
      if (saved !== null && Number.isFinite(Number(saved))) {
        initialStageY = Number(saved);
      }
    } catch {
      // ignore
    }
    applyStageYOffset(initialStageY, false);
    this.el<HTMLInputElement>('play-stage-y-slider').addEventListener('input', (e) => {
      applyStageYOffset(Number((e.target as HTMLInputElement).value));
    });
    this.el('btn-stage-y-down').addEventListener('click', () => {
      const cur = Number(this.el<HTMLInputElement>('play-stage-y-slider').value) || 0;
      applyStageYOffset(cur - 2);
    });
    this.el('btn-stage-y-up').addEventListener('click', () => {
      const cur = Number(this.el<HTMLInputElement>('play-stage-y-slider').value) || 0;
      applyStageYOffset(cur + 2);
    });
    this.el('btn-stage-y-reset').addEventListener('click', () => {
      applyStageYOffset(0);
    });
    this.el('btn-test-sfx').addEventListener('click', () => {
      void this.audio.unlock().then((ok) => {
        if (ok) {
          this.playCombatSfx({ kind: 'victory', fighterId: this.p1FighterId });
          this.startPlayBgmIfReady();
        }
        this.updateAudioPillUi();
      });
    });
    bindReliableTap(this.el('btn-audio-pill'), () => {
      const isActuallyPlaying =
        this.audio.isRunning() &&
        !this.audioUserMuted &&
        (this.playSfxEnabled || this.playBgmEnabled);
      if (isActuallyPlaying) {
        // Toggle OFF
        this.audioUserMuted = true;
        this.playSfxEnabled = false;
        this.playBgmEnabled = false;
        this.el<HTMLInputElement>('chk-play-sfx').checked = false;
        this.el<HTMLInputElement>('chk-play-bgm').checked = false;
        this.bgm.setEnabled(false, this.audio.getContext());
        this.updateAudioPillUi();
      } else {
        // Toggle ON & unlock Web Audio + re-enable BGM explicitly!
        this.audioUserMuted = false;
        this.playSfxEnabled = true;
        this.playBgmEnabled = true;
        this.el<HTMLInputElement>('chk-play-sfx').checked = true;
        this.el<HTMLInputElement>('chk-play-bgm').checked = true;
        void this.audio.unlock().then((ok) => {
          if (ok) {
            this.bgm.setEnabled(true, this.audio.getContext());
            this.startPlayBgmIfReady();
            this.playCombatSfx({ kind: 'roundGo' });
          }
          this.updateAudioPillUi();
        });
      }
    });
    bindReliableTap(document.getElementById('btn-hud-pause'), () => {
      this.togglePauseState();
    });
    this.input.onPauseShortcut(() => {
      if (!this.isPlayMode || this.attractDemo.active || this.waitingInitialTap || this.nameEntry.active) return;
      if (this.combat.phase === 'match_end' || this.matchEndWasVisible) return; // match-end UI navigation handles Start!
      this.togglePauseState();
    });
    this.input.onGamepadAnyPress(() => {
      if (this.gamepadCaptureAction !== null || this.gamepadMacroCaptureTarget !== null) return;
      if (this.waitingInitialTap || this.uiNavCooldownFrames > 0) return;
      if (!this.audioUserMuted) {
        void this.audio.unlock().then((ok) => {
          if (ok) this.startPlayBgmIfReady();
          this.updateAudioPillUi();
        });
      }
      if (this.attractDemo.active) {
        this.openCharSelectFromAttract();
      }
    });
    this.input.onGamepadChange((count) => {
      this.connectedGamepadCount = count;
      this.updateGamepadStatusUi();
      this.updatePlayBottomHint();
    });
    this.el<HTMLInputElement>('chk-touch-pad').addEventListener('change', (e) => {
      this.showTouchPad = (e.target as HTMLInputElement).checked;
      try {
        window.localStorage.setItem(TOUCH_PAD_STORAGE_KEY, this.showTouchPad ? '1' : '0');
      } catch {
        // ignore
      }
      this.el('virtual-pad').classList.toggle('visible', this.showTouchPad);
      this.el('btn-vpad-quick-edit').classList.toggle('visible', this.showTouchPad);
      this.input.setVisualPadVisible(this.showTouchPad);
      if (!this.showTouchPad && this.vpadEditMode) {
        this.setVPadEditMode(false);
      }
      this.updatePlayBottomHint();
    });
    this.el<HTMLInputElement>('chk-play-top-move-hud').addEventListener('change', (e) => {
      this.showTopMoveHud = (e.target as HTMLInputElement).checked;
      try {
        window.localStorage.setItem(TOP_MOVE_HUD_STORAGE_KEY, this.showTopMoveHud ? '1' : '0');
      } catch {
        // ignore
      }
      this.el('viewport-wrap').classList.toggle('hide-top-move-hud', !this.showTopMoveHud);
      this.lastHudKey = '';
    });
    const setBottomInputHudVisible = (vis: boolean) => {
      this.showInputMonitor = vis;
      try {
        window.localStorage.setItem(BOTTOM_INPUT_HUD_STORAGE_KEY, vis ? '1' : '0');
      } catch {
        // ignore
      }
      this.el<HTMLInputElement>('chk-play-bottom-input-hud').checked = vis;
      this.el<HTMLInputElement>('chk-input-hud').checked = vis;
      this.el('input-monitor-hud').classList.toggle('hidden', !vis);
      this.updatePlayBottomHint();
    };
    this.el<HTMLInputElement>('chk-play-bottom-input-hud').addEventListener('change', (e) => {
      setBottomInputHudVisible((e.target as HTMLInputElement).checked);
    });
    this.el<HTMLInputElement>('chk-play-30fps').addEventListener('change', (e) => {
      const cap = (e.target as HTMLInputElement).checked ? 30 : 0;
      this.el<HTMLSelectElement>('fps-cap').value = String(cap);
      this.viewer.updateOptions({ fpsCap: cap });
    });
    this.el<HTMLInputElement>('chk-spectate-mode').addEventListener('change', (e) => {
      const enabled = (e.target as HTMLInputElement).checked;
      this.spectateMode = enabled;
      this.spectateNextTimer = 0;
      if (enabled) {
        if (this.cpuDifficulty === 'human' || this.cpuDifficulty.startsWith('debug_')) {
          this.cpuDifficulty = 'normal';
          this.el<HTMLSelectElement>('play-diff-select').value = 'normal';
          this.input.setLocal2P(false);
        }
        this.p1CpuEnabled = true;
        this.el<HTMLSelectElement>('play-p1-mode-select').value = 'cpu';
        this.startRandomSpectateBout();
      } else {
        this.input.resetExternalPadState();
        this.wasAutoTesting = false;
      }
    });

    this.input.onRematchShortcut(() => {
      if (this.isPlayMode && this.combat.phase === 'match_end') {
        this.combat.resetMatch();
      }
    });

    // Unlock Web Audio cleanly on the first user gesture (never call ctx.resume() before a gesture during init!)
    const unlockAudioHandler = () => {
      if (this.audioUserMuted) return;
      if (this.audio.isRunning()) {
        window.removeEventListener('pointerdown', unlockAudioHandler, true);
        window.removeEventListener('keydown', unlockAudioHandler, true);
        window.removeEventListener('touchstart', unlockAudioHandler, true);
        window.removeEventListener('click', unlockAudioHandler, true);
        return;
      }
      void this.audio.unlock().then((ok) => {
        if (ok && !this.audioUserMuted) {
          this.startPlayBgmIfReady();
          window.removeEventListener('pointerdown', unlockAudioHandler, true);
          window.removeEventListener('keydown', unlockAudioHandler, true);
          window.removeEventListener('touchstart', unlockAudioHandler, true);
          window.removeEventListener('click', unlockAudioHandler, true);
        }
        this.updateAudioPillUi();
      });
    };
    window.addEventListener('pointerdown', unlockAudioHandler, true);
    window.addEventListener('keydown', unlockAudioHandler, true);
    window.addEventListener('touchstart', unlockAudioHandler, true);
    window.addEventListener('click', unlockAudioHandler, true);

    this.audio.onStatusChange(() => {
      this.startPlayBgmIfReady();
      this.updateAudioPillUi();
    });
    // Expose lightweight debug telemetry for automated audio/FPS verification
    (window as unknown as Record<string, unknown>).__vf1AudioDebug = () => ({
      state: this.audio.getState(),
      running: this.audio.isRunning(),
      voicesPlayed: this.audio.getVoicesPlayed(),
      volume: this.audio.getVolume(),
      sfxEnabled: this.playSfxEnabled,
      bgmPlaying: this.bgm.isPlaying(),
      bgmSlot: this.bgm.getCurrentSlotId(),
      bgmNotes: this.bgm.getNotesTriggered(),
      bgmTracks: this.bgm.tracks.length,
    });

    // Move & Combo Auto/Manual Verification UI bindings
    // Defer off-screen sidebar DOM rebuilds on mobile/tablet while sidebar drawer is closed (zero frame hitch on moves!)
    this.moveTester.onStatusChange = () => {
      const isDrawerLayout =
        window.innerWidth <= 820 ||
        this.el('app-layout').classList.contains('landscape-43') ||
        this.el('app-layout').classList.contains('landscape-169');
      if (isDrawerLayout && !this.el('sidebar').classList.contains('open')) return;
      this.renderMoveTesterList();
    };
    this.el<HTMLInputElement>('chk-input-hud').addEventListener('change', (e) => {
      const vis = (e.target as HTMLInputElement).checked;
      this.showInputMonitor = vis;
      this.el<HTMLInputElement>('chk-play-bottom-input-hud').checked = vis;
      try {
        window.localStorage.setItem(BOTTOM_INPUT_HUD_STORAGE_KEY, vis ? '1' : '0');
      } catch {
        // ignore
      }
      this.el('input-monitor-hud').classList.toggle('hidden', !vis);
    });
    const isDebugDummyMode = (d: CpuDifficulty) =>
      d === 'dummy' || d.startsWith('debug_');

    this.el('btn-mt-run-all').addEventListener('click', () => {
      if (!this.isPlayMode) return;
      // Preserve user-selected Debug 2P modes (e.g. crouch guard, standing guard, crouch, downed);
      // only auto-switch to Standing Dummy if 2P was an active CPU or Local 2P!
      if (!isDebugDummyMode(this.cpuDifficulty)) {
        this.cpuDifficulty = 'dummy';
        this.el<HTMLSelectElement>('play-diff-select').value = 'dummy';
        this.combat.setDifficulty('dummy');
      }
      this.input.setLocal2P(false);
      if (!this.showTouchPad) {
        this.showTouchPad = true;
        this.el<HTMLInputElement>('chk-touch-pad').checked = true;
        this.el('virtual-pad').classList.add('visible');
        this.el('btn-vpad-quick-edit').classList.add('visible');
        this.input.setVisualPadVisible(true);
        this.updatePlayBottomHint();
      }
      this.moveTester.runAll(this.combat);
    });
    this.el('btn-mt-stop').addEventListener('click', () => {
      this.moveTester.stopAuto();
      this.input.resetExternalPadState();
      this.wasAutoTesting = false;
    });

    // Fixed 60 Hz VF1 combat simulation tick driven by Model1Viewer
    this.viewer.onCombatStep(() => {
      if (!this.isPlayMode) return null;

      // Always poll connected Xbox / Android / iOS gamepads & Virtual Pad UI nav
      const gpSys = this.input.pollGamepadSystem();
      const vpNav = this.input.pollVirtualPadUiNav();
      if (this.uiNavCooldownFrames > 0) {
        this.uiNavCooldownFrames--;
      }

      // Interactive Settings button-remap capture: bind the first physical button pressed!
      if (this.gamepadCaptureAction !== null) {
        if (gpSys.rawPressedButtonIdx >= 0) {
          const action = this.gamepadCaptureAction;
          this.input.setGamepadMap({ [action]: gpSys.rawPressedButtonIdx });
          this.setGamepadCaptureAction(null);
          this.syncGamepadMapUi();
          this.uiNavCooldownFrames = 18;
        }
      } else if (this.gamepadMacroCaptureTarget !== null) {
        if (gpSys.rawPressedButtonIdx >= 0) {
          const target = this.gamepadMacroCaptureTarget;
          if (target === 'new') {
            const btnSel = document.getElementById('gp-macro-btn-sel') as HTMLSelectElement | null;
            if (btnSel) btnSel.value = String(gpSys.rawPressedButtonIdx);
          } else {
            this.input.updateGamepadCustomMacro(target, { buttonIdx: gpSys.rawPressedButtonIdx });
            this.renderGamepadCustomMacroList();
          }
          this.setGamepadMacroCaptureTarget(null);
          this.uiNavCooldownFrames = 18;
        }
      }

      // Physical & virtual controller support for startup TAP TO PLAY overlay!
      if (this.waitingInitialTap) {
        document
          .getElementById('btn-tap-to-play')
          ?.classList.toggle('gp-focused', gpSys.count > 0);
        if (
          this.gamepadCaptureAction === null &&
          this.gamepadMacroCaptureTarget === null &&
          this.uiNavCooldownFrames === 0 &&
          (gpSys.anyPressed || gpSys.confirmPressed || gpSys.startPressed || vpNav.confirmPressed)
        ) {
          this.uiNavCooldownFrames = 22;
          this.beginOpeningDemoAfterInitialTap();
        }
      }

      // Physical & virtual controller D-pad / Stick navigation & selection on REMATCH / キャラ変更 / 対戦待ち観戦 / 終了してデモへ!
      if (this.matchEndWasVisible && !this.turnModalOpen && this.gamepadCaptureAction === null && this.gamepadMacroCaptureTarget === null) {
        const navPrev = gpSys.leftPressed || gpSys.upPressed || vpNav.leftPressed || vpNav.upPressed;
        const navNext = gpSys.rightPressed || gpSys.downPressed || vpNav.rightPressed || vpNav.downPressed;
        const navConfirm = gpSys.confirmPressed || gpSys.startPressed || vpNav.confirmPressed;
        if (navPrev || navNext) {
          this.stepMatchEndFocus(navNext ? 1 : -1);
          this.playCombatSfx({ kind: 'whoosh', fighterId: this.p1FighterId, whooshTier: 'light' });
        } else if (this.uiNavCooldownFrames === 0 && navConfirm) {
          this.uiNavCooldownFrames = 20;
          this.activateFocusedMatchEndButton();
        }
      }

      // === 1:1 1993 VF1 ROM NAME ENTRY SCREEN (V60 0xFE3782..0xFE38E2 & 0xFF77B4..0xFF7C04) ===
      if (this.nameEntry.active) {
        if (this.isPaused) {
          return this.combat.getRenderFrame();
        }
        if (this.nameEntryPadCooldown > 0) this.nameEntryPadCooldown--;
        if (this.gamepadCaptureAction === null && this.gamepadMacroCaptureTarget === null) {
          if (this.nameEntry.phase === 'post_ranking') {
            if (gpSys.confirmPressed || gpSys.startPressed || vpNav.confirmPressed) {
              if (this.nameEntry.confirm() === 'skip_ranking') {
                this.finishNameEntry();
                return null;
              }
            }
          } else {
            if (gpSys.confirmPressed || gpSys.startPressed) {
              this.nameEntryPadCooldown = 14;
              this.handleNameEntryConfirm();
            } else if (this.nameEntryPadCooldown === 0) {
              const vpIn = !this.vpadEditMode ? this.input.sampleP1(true) : null;
              if (gpSys.rightPressed || vpNav.rightPressed || vpIn?.forward) {
                this.nameEntryPadCooldown = 10;
                this.handleNameEntryMove(1);
              } else if (gpSys.leftPressed || vpNav.leftPressed || vpIn?.back) {
                this.nameEntryPadCooldown = 10;
                this.handleNameEntryMove(-1);
              }
            }
          }
        }
        const neEv = this.nameEntry.step();
        if (neEv === 'timeout_committed') {
          this.commitNameEntryAndShowRanking();
        } else if (neEv === 'finished') {
          this.finishNameEntry();
          return null;
        }
        if (this.nameEntry.phase === 'entry' && this.romFont) {
          const canvas = document.getElementById('name-entry-canvas') as HTMLCanvasElement | null;
          if (canvas) {
            this.romFont.drawNameEntryScreenToCanvas(canvas, this.nameEntry.getRenderState());
          }
        }
        this.combat.p1.state = 'victory';
        this.combat.p1.stateFrame++;
        return {
          p1: this.combat.p1,
          p2: this.combat.p2,
          phase: 'round_end',
          cameraShake: 0,
          hideP2: true,
          customCamera: null,
        };
      }

      // === 1993 VF1 ARCADE MODE CLEAR ENDING (PER-STAGE REPLAYS + STAFF ROLL + CONGRATULATIONS FINALE) ===
      if (this.endingActive) {
        if (this.isPaused) {
          return this.combat.getRenderFrame();
        }
        this.endingTotalTicks++;
        if (
          this.endingTotalTicks >= 90 &&
          this.gamepadCaptureAction === null &&
          this.gamepadMacroCaptureTarget === null &&
          (gpSys.confirmPressed || gpSys.startPressed || vpNav.confirmPressed)
        ) {
          this.finishArcadeEnding();
          return null;
        }

        // Phase 2: Celebratory CONGRATULATIONS! Afterglow Finale — linger cleanly while player's fighter holds
        // victory pose and BGM #19 finishes + 8 full seconds (480f) of calm afterglow!
        if (this.endingInFinale) {
          this.endingFinaleTicks++;
          this.combat.p1.state = 'victory';
          this.combat.p1.stateFrame++;
          // Wait until BGM #19 finishes naturally PLUS 8 full seconds (480f) of afterglow!
          if (!this.bgm.isPlaying() && this.endingFinaleTicks >= 480) {
            this.finishArcadeEnding();
            return null;
          }
          // Safety ceiling (~14s in finale if BGM disabled/muted)
          if (!this.playBgmEnabled && this.endingFinaleTicks >= 480) {
            this.finishArcadeEnding();
            return null;
          }
          return {
            p1: this.combat.p1,
            p2: this.combat.p2,
            phase: 'round_end',
            cameraShake: 0,
            hideP2: true,
            customCamera: null,
          };
        }

        // Phase 1: Per-Stage Replays + Smooth Scrolling 1993 SEGA AM2 Staff Roll
        const track = document.getElementById('ending-credits-track');
        if (track) {
          const scrollPx = Math.max(0, (this.endingTotalTicks / 60) * 24);
          track.style.transform = `translate3d(0, ${-scrollPx.toFixed(1)}px, 0)`;
        }
        const clipDone = this.combat.stepEndingReplay();
        for (const sfx of this.combat.consumeSfx()) {
          this.playCombatSfx(sfx);
        }
        if (clipDone) {
          this.endingReplayIdx++;
          if (this.endingReplayIdx < this.arcadeStageReplays.length) {
            this.loadEndingReplayStage(this.endingReplayIdx);
          } else if (this.endingTotalTicks >= 1650 || this.arcadeStageReplays.length === 0) {
            // Enter smooth CONGRATULATIONS! Finale instead of cutting abruptly!
            this.enterEndingCongratulationsFinale();
            return null;
          } else {
            this.endingReplayIdx = 0;
            this.loadEndingReplayStage(0);
          }
        }
        return this.combat.getRenderFrame();
      }

      // === 1:1 1993 VF1 ROM CHARACTER SELECT SCREEN (0xFCE3AE..0xFCEFFF) ===
      if (this.charSelectActive) {
        if (!this.charSelectConfirmed) {
          this.pollCharSelectGamepad();
          // Sample virtual stick + gamepad + keyboard Up for live 2P color preview & navigation!
          const vpIn = this.input.sampleP1(true);
          const upHeldNow =
            this.charSelectUpKeyHeld ||
            (!this.vpadEditMode && vpIn.up) ||
            this.isAnyGamepadUpHeld();
          if (upHeldNow !== this.charSelectUse2PColor) {
            this.charSelectUse2PColor = upHeldNow;
            this.selectCharCursor(this.charSelectIdx, false);
          }
          // Also allow virtual stick Left/Right (and Down from '?' to Jacky) when not editing pad layout!
          if (!this.vpadEditMode && this.charSelectPadCooldown === 0) {
            if (vpIn.forward) {
              this.charSelectPadCooldown = 14;
              this.selectCharCursor((this.charSelectIdx + 1) % VF1_CHAR_SELECT_IDS.length);
            } else if (vpIn.back) {
              this.charSelectPadCooldown = 14;
              this.selectCharCursor((this.charSelectIdx + VF1_CHAR_SELECT_IDS.length - 1) % VF1_CHAR_SELECT_IDS.length);
            } else if (vpIn.down && this.charSelectIdx === 8) {
              this.charSelectPadCooldown = 14;
              this.selectCharCursor(7);
            }
          }
          if (this.charSelectTimerFrames > 0) {
            this.charSelectTimerFrames--;
          } else {
            this.confirmCharSelect();
          }
        } else {
          this.charSelectConfirmFrames++;
          if (this.charSelectConfirmFrames >= 45) {
            this.finishCharSelectIntoArcade();
            return null;
          }
        }
        const timerSec = Math.ceil(this.charSelectTimerFrames / 60);
        this.drawCharSelectRomCanvas(timerSec);
        this.syncCharSelectHeadWindowOffset();

        // Upright unobstructed arms-down Character Select pose (fixes Jeffry's hand blocking face!)
        this.combat.p1.state = this.charSelectConfirmed ? 'victory' : 'char_select';
        this.combat.p1.stateFrame++;
        const rigs = this.viewer.getRigs();
        let headX = 0;
        let headY = 1.46;
        let headZ = 0;
        if (rigs.p1) {
          rigs.p1.root.updateMatrixWorld(true);
          rigs.p1.joints.head.getWorldPosition(this.tmpHeadPos);
          headX = this.tmpHeadPos.x;
          headY = this.tmpHeadPos.y;
          headZ = this.tmpHeadPos.z;
        }
        const hp = V60_CHAR_SELECT_HEAD_POSE[this.charSelectIdx] ?? V60_CHAR_SELECT_HEAD_POSE[0];
        // Frame full head (hair/headband/hat, face, chin & upper shoulders) naturally inside the 1P cutout window
        const dist = Math.max(1.32, hp.z * 1.48);
        const yaw = hp.yawOffset * 0.85;
        return {
          p1: this.combat.p1,
          p2: this.combat.p2,
          phase: 'fighting',
          cameraShake: 0,
          hideP2: true,
          customCamera: {
            pos: [
              headX + Math.sin(yaw) * dist,
              headY + 0.14,
              headZ + Math.cos(yaw) * dist,
            ],
            look: [headX, headY + 0.11, headZ],
            fov: 40,
            hardCut: true,
          },
        };
      }

      // === 1993 VF1 OPENING ATTRACT DEMO MODE ===
      if (this.attractDemo.active) {
        // Hold Opening Demo cleanly at Cut 0 frame 0 until user performs the initial TAP TO PLAY!
        if (this.waitingInitialTap) {
          return {
            p1: this.combat.p1,
            p2: this.combat.p2,
            phase: 'fighting',
            cameraShake: 0,
            hideP2: false,
            customCamera: {
              pos: [2.0, 1.0, 9.0],
              look: [0.0, 1.0, 0.0],
              fov: 44,
              hardCut: true,
            },
          };
        }
        if (this.isPaused) {
          return {
            p1: this.combat.p1,
            p2: this.combat.p2,
            phase: 'fighting',
            cameraShake: 0,
            hideP2: false,
            customCamera: null,
          };
        }
        const af = this.attractDemo.step();
        if (!af) return null;
        this.lastAttractAct = af.act;
        if (af.restartOpeningBgm) {
          this.openingBgmPlayedThisCycle = false;
          this.startOpeningAttractBgm();
        }
        if (af.sceneSwap && this.romSet && this.catalog) {
          this.loadAttractScene(af.sceneSwap);
        }
        this.renderAttractUi(af.ui);

        // Play authentic MultiPCM ROM SFX triggered on exact impact frames of the V60 opening montage
        for (const sfx of af.sfxEvents) {
          this.playCombatSfx(sfx);
        }

        if (af.act === 'title_logo') {
          if (this.sega3dLogoRenderer) {
            // Exact V60 0xFCF91A rotation rate: +0x2D8 turns/f @ 30Hz = +120°/sec (2.094395 rad/s)
            this.sega3dAngleRad = (this.sega3dAngleRad + (2.094395 / 60)) % (Math.PI * 2);
            const segaCanvas = document.getElementById('title-sega3d-canvas') as HTMLCanvasElement | null;
            if (segaCanvas) {
              this.sega3dLogoRenderer.renderFrame(segaCanvas, this.sega3dAngleRad);
            }
          }
          return {
            p1: this.combat.p1,
            p2: this.combat.p2,
            phase: 'fighting',
            cameraShake: 0,
            hideP2: true,
            customCamera: null,
          };
        }

        if (af.act === 'ranking' || af.act === 'demo_bout') {
          // Exact V60 0xFE09BC -> br FE0A44 / 0xFE09FD: Live CPU vs CPU Play Demo runs BOTH behind
          // the transparent ROM Ranking overlay AND seamlessly into the Play Demo act (SILENT BGM, SFX only)!
          if (this.bgm.isPlaying()) {
            this.bgm.stop();
          }
          const rigs = this.viewer.getRigs();
          this.combat.replayEnabled = false;
          const aiP1 = this.combat.computeAttractP1Input();
          this.combat.step(aiP1, null, rigs.p1, rigs.p2);
          this.combat.consumeSparks();
          for (const sfx of this.combat.consumeSfx()) {
            this.playCombatSfx(sfx);
          }
          if (af.act === 'demo_bout') {
            this.renderArcadeHud(this.combat.getHudSnapshot());
          }
          return this.combat.getRenderFrame();
        }

        // Act 1: V60 ROM 7-Cut All-8-Fighters Opening Montage (both P1 & P2 live in the ring!)
        if (af.pairPoses) {
          const applyAttractActor = (
            dst: typeof this.combat.p1,
            src: typeof af.pairPoses.p1
          ) => {
            dst.fighterId = src.fighterId;
            dst.x = src.x;
            dst.y = src.y;
            dst.z = src.z;
            dst.vx = src.vx;
            dst.vy = src.vy;
            dst.vz = src.vz;
            dst.facingYaw = src.facingYaw;
            dst.state = src.state;
            dst.stateFrame = src.stateFrame;
            dst.moveId = src.moveId;
            dst.moveFrame = src.moveFrame;
            dst.hitstunLow = src.hitstunLow;
            dst.postThrowDown = !!src.postThrowDown;
            dst.airLandBounce = !!src.airLandBounce;
            dst.throwAttackerId = src.throwAttackerId;
            dst.activeThrowSlot = src.activeThrowSlot;
            dst.victoryVariant = src.victoryVariant ?? 0;
            dst.directRomMotion = src.directRomMotion;
            dst.hatKnockedOff = !!src.hatKnockedOff;
            dst.hatKnockImpulse = src.hatKnockImpulse ?? null;
          };
          applyAttractActor(this.combat.p1, af.pairPoses.p1);
          applyAttractActor(this.combat.p2, af.pairPoses.p2);
        }
        return {
          p1: this.combat.p1,
          p2: this.combat.p2,
          phase: 'fighting',
          cameraShake: 0,
          hideP2: false,
          customCamera: af.camera,
        };
      }

      // === 1993 VF1 ARCADE MODE STAGE PROGRESSION, CLEAR TIME & ENDING TRANSITION ===
      // Stages 1..8 auto-advance on victory; Stage 8 (Akira) victory records Clear Time and advances to Bonus Stage 9 (Dural);
      // Stage 9 (Dural) completion (win OR lose, authentic 1993 VF1 Bonus Stage rule!) transitions into the Per-Stage Replay Ending!
      if (this.arcadeModeActive && this.combat.phase === 'match_end') {
        const playerWonMatch = this.combat.p1.wins >= this.combat.p2.wins;
        const isBonusDural = this.arcadeStageIdx >= ARCADE_STAGE_LADDER.length - 1;
        // Capture stage replay once per cleared/final stage for the Arcade Clear Ending!
        if ((playerWonMatch || isBonusDural) && this.arcadeStageReplayCaptured !== this.arcadeStageIdx) {
          this.arcadeStageReplayCaptured = this.arcadeStageIdx;
          const clip = this.combat.getLastReplayClip();
          if (clip.length >= 16) {
            this.arcadeStageReplays.push({
              stageNum: this.arcadeStageIdx + 1,
              stageRingId: this.stageRingId,
              p1Id: this.p1FighterId,
              p2Id: this.p2FighterId,
              p1Name: this.shortFighterName(this.p1FighterId),
              p2Name: this.shortFighterName(this.p2FighterId),
              clip,
            });
          }
          // Stage 8 Akira clear -> save provisional 8-Stage Clear Time (committed after Ending + Name Entry!)
          if (this.arcadeStageIdx === ARCADE_STAGE_LADDER.length - 2 && playerWonMatch && !this.arcadeClearRecorded) {
            this.arcadeClearRecorded = true;
            this.pendingArcadeClear = {
              fighter: this.shortFighterName(this.p1FighterId),
              timeMs: this.getArcadeElapsedMs(),
              stagesCleared: 8,
            };
          } else if (isBonusDural && playerWonMatch) {
            // Defeating Bonus Stage 9 Dural upgrades provisional clear to 9/9 ALL+DURAL!
            this.pendingArcadeClear = {
              fighter: this.shortFighterName(this.p1FighterId),
              timeMs: this.getArcadeElapsedMs(),
              stagesCleared: 9,
            };
          }
        }
        if (playerWonMatch && !isBonusDural) {
          this.arcadeAdvanceTimer++;
          // Advance promptly right as the 3.42s BGM #07 Victory Fanfare finishes (2.80s round_end + 0.65s = 3.45s!)
          if (this.arcadeAdvanceTimer >= 39) {
            this.arcadeAdvanceTimer = 0;
            this.startArcadeStage(this.arcadeStageIdx + 1);
          }
        } else if (isBonusDural) {
          this.arcadeAdvanceTimer++;
          if (this.arcadeAdvanceTimer >= 42) {
            this.arcadeAdvanceTimer = 0;
            this.startArcadeEnding();
            return null;
          }
        }
      } else {
        this.arcadeAdvanceTimer = 0;
      }

      // Tick authentic Arcade Clear Time strictly while actively fighting in Arcade Mode!
      if (this.arcadeModeActive && !this.endingActive && !this.isPaused && this.combat.phase === 'fighting') {
        this.arcadeElapsedFrames++;
      }

      if (this.spectateMode && this.combat.phase === 'match_end') {
        this.spectateNextTimer++;
        if (this.spectateNextTimer >= 48) {
          this.spectateNextTimer = 0;
          this.startRandomSpectateBout();
        }
      } else {
        this.spectateNextTimer = 0;
      }

      // === ONLINE OPPONENT-LEFT NOTICE MODAL CONTROLLER SUPPORT ===
      if (this.netNoticeOpen) {
        if (gpSys.confirmPressed || gpSys.startPressed) {
          this.confirmNetNoticeModal();
        }
        return null;
      }

      // === 2P VERSUS SETUP / ONLINE LOBBY CONTROLLER SUPPORT ===
      if (this.vsSetupOpen) {
        this.stepVersusSetupGamepadNav(gpSys);
      }

      // Do NOT simulate or display the play screen while waiting in Online Lobby / Join Menu / Spectator Wait!
      if (this.onlineLobbyHidden) {
        return null;
      }

      // === ONLINE REMOTE CLIENT (ACTIVE PLAYER 1P/2P OR SPECTATOR/QUEUED WATCHER) ===
      if (this.netRole === 'guest' || this.netRole === 'spectator') {
        const mySlot = this.getMyActivePlayerSlot();
        if (mySlot !== 0 && !this.vsSetupOpen && !this.turnModalOpen && !this.netLeaveConfirmOpen) {
          const facingRight = mySlot === 1 ? this.netLastP1FacingRight : !this.netLastP1FacingRight;
          const localIn = this.input.sampleP1(facingRight);
          const mask = packFighterInputMask(localIn);
          this.net.sendPlayerInput(mask, ++this.netGuestInputSeq);
          this.renderInputMonitorHud(localIn, facingRight);
        }
        // Adaptive 1-frame jitter buffer: drains 1 monotonic packet per 60Hz tick (eliminates freeze-then-skip-2 beat!)
        let pkt: NetFramePacket | null = null;
        if (this.netFrameQueue.length > 0) {
          // If burst > 2 frames, trim oldest so latency never drifts above 1-2 frames!
          while (this.netFrameQueue.length > 2) {
            this.netFrameQueue.shift();
          }
          pkt = this.netFrameQueue.shift()!;
          this.netLatestFrame = pkt;
          this.netMissedFrameStreak = 0;
        } else if (this.netLatestFrame) {
          pkt = this.netLatestFrame;
          this.netMissedFrameStreak++;
        }
        if (pkt) {
          this.netLastP1FacingRight = pkt.f1r === 1;
          this.vsWinsP1 = pkt.w1;
          this.vsWinsP2 = pkt.w2;
          if (pkt.s1 !== undefined) this.vsStreakP1 = pkt.s1;
          if (pkt.s2 !== undefined) this.vsStreakP2 = pkt.s2;
          if (this.netMissedFrameStreak === 0) {
            applyNetFighter(this.combat.p1, pkt.p1);
            applyNetFighter(this.combat.p2, pkt.p2);
          } else if (this.netMissedFrameStreak === 1 && this.netLastRemoteHud?.phase === 'fighting') {
            // 1-tick micro-extrapolation bridges a 2-5ms Wi-Fi arrival jitter without freezing motion!
            const stepdt = 1 / 60;
            for (const f of [this.combat.p1, this.combat.p2]) {
              f.x += f.vx * stepdt;
              f.y = Math.max(-0.5, f.y + f.vy * stepdt);
              f.z += f.vz * stepdt;
              f.stateFrame++;
              if (f.moveId) f.moveFrame++;
            }
          }
          if (pkt.hud) {
            this.netLastRemoteHud = pkt.hud;
          } else if (this.netLastRemoteHud) {
            this.netLastRemoteHud.timerSec = pkt.ts;
            this.netLastRemoteHud.timerCentis = pkt.tc;
          }
          const activeHud = this.netLastRemoteHud ?? this.combat.getHudSnapshot();
          this.renderArcadeHud(activeHud);
          const remoteFrame: CombatRenderFrame = {
            p1: this.combat.p1,
            p2: this.combat.p2,
            phase: activeHud.phase,
            cameraShake: pkt.sh ?? 0,
            replayProgress: pkt.rp ?? 0,
            replayWinnerSlot: pkt.rw ?? -1,
            introProgress: pkt.ip ?? 1,
            roundNumber: pkt.rn,
          };
          return remoteFrame;
        }
        return this.combat.getRenderFrame();
      }

      const rigs = this.viewer.getRigs();
      // Compute left/right facing strictly in CAMERA SCREEN SPACE (right vector = (+cos(camYaw), -sin(camYaw)))
      // so controls NEVER invert when fighters circle around the 3D ring!
      const camYaw = this.viewer.getPlayCameraYaw();
      const screenDx =
        (this.combat.p2.x - this.combat.p1.x) * Math.cos(camYaw) -
        (this.combat.p2.z - this.combat.p1.z) * Math.sin(camYaw);
      const p1FacingRight = screenDx >= 0;
      const isFighting = this.combat.phase === 'fighting';
      const isOnlineHost = this.netRole === 'host';
      const autoIn = isFighting && !isOnlineHost ? this.moveTester.produceAutoInput(this.combat) : null;
      const cpuP1In =
        isFighting && !isOnlineHost && !autoIn && (this.p1CpuEnabled || this.spectateMode)
          ? this.combat.computeAttractP1Input()
          : null;

      let manualIn: FighterInput | null = null;
      let p1In: FighterInput;
      let p2In: FighterInput | null = null;

      if (isOnlineHost) {
        // Compute-Host separated from 1P/2P player slots:
        // Host device ALWAYS runs 60Hz authoritative sim, even when Host lost and is spectating in queue!
        const hostCanDrive = isFighting && !this.turnModalOpen && !this.vsSetupOpen && !this.hostPendingTurnPeerId;
        if (this.activeP1PeerId === 'host') {
          manualIn = hostCanDrive ? this.input.sampleP1(p1FacingRight) : createEmptyInput();
          p1In = manualIn;
        } else {
          p1In = isFighting ? this.consumeHostPeerInput(this.activeP1PeerId) : createEmptyInput();
        }
        if (this.activeP2PeerId === 'host') {
          manualIn = hostCanDrive ? this.input.sampleP1(!p1FacingRight) : createEmptyInput();
          p2In = manualIn;
        } else if (this.activeP2PeerId) {
          p2In = isFighting ? this.consumeHostPeerInput(this.activeP2PeerId) : createEmptyInput();
        } else {
          p2In = createEmptyInput();
        }
      } else {
        manualIn = autoIn || cpuP1In ? null : this.input.sampleP1(p1FacingRight);
        p1In = autoIn ?? cpuP1In ?? manualIn!;
        if (isFighting && this.cpuDifficulty === 'human' && !autoIn) {
          p2In = this.input.sampleP2(!p1FacingRight);
        }
      }

      if (autoIn || cpuP1In) {
        this.input.renderExternalPadState(p1In, p1FacingRight);
        this.wasAutoTesting = true;
      } else if (this.wasAutoTesting) {
        this.input.resetExternalPadState();
        this.wasAutoTesting = false;
      }

      if (this.isPaused) {
        const pausedFrame = this.combat.getRenderFrame();
        if (isOnlineHost) {
          this.net.broadcastFrame(
            pausedFrame,
            this.combat.getHudSnapshot(),
            p1FacingRight,
            this.vsWinsP1,
            this.vsWinsP2,
            this.vsStreakP1,
            this.vsStreakP2
          );
        }
        return pausedFrame;
      }
      this.combat.replayEnabled = !this.moveTester.isAutoRunning;
      this.combat.step(p1In, p2In, rigs.p1, rigs.p2);
      this.moveTester.observeAfterStep(this.combat.p1, manualIn, this.combat.p2);

      // Accumulate 2P Versus cumulative pair win stars & win streaks exactly once per match_end!
      if (this.isVersusSessionActive()) {
        if (this.combat.phase === 'match_end') {
          if (!this.vsMatchCounted) {
            this.vsMatchCounted = true;
            if (isOnlineHost) {
              this.handleHostMatchEnd();
            } else {
              if (this.combat.p1.wins > this.combat.p2.wins) {
                this.vsWinsP1++;
                this.vsStreakP1++;
                this.vsStreakP2 = 0;
              } else if (this.combat.p2.wins > this.combat.p1.wins) {
                this.vsWinsP2++;
                this.vsStreakP2++;
                this.vsStreakP1 = 0;
              }
            }
          }
        } else {
          this.vsMatchCounted = false;
        }
      }

      // Authentic 1993 VF1 has NO 3D starburst hit sparks — drain queue without rendering sparks
      this.combat.consumeSparks();
      const sfxBatch = this.combat.consumeSfx();
      const hudSnap = this.combat.getHudSnapshot();
      const renderFrame = this.combat.getRenderFrame();

      // TX-FIRST on Host: flush 60Hz frame & SFX packets IMMEDIATELY before local DOM/audio work to minimize jitter!
      if (isOnlineHost) {
        this.net.broadcastFrame(
          renderFrame,
          hudSnap,
          p1FacingRight,
          this.vsWinsP1,
          this.vsWinsP2,
          this.vsStreakP1,
          this.vsStreakP2
        );
        if (sfxBatch.length > 0) {
          this.net.sendCtrl({ kind: 'sfx', events: sfxBatch });
        }
      }

      for (const sfx of sfxBatch) {
        this.playCombatSfx(sfx);
      }

      this.renderArcadeHud(hudSnap);
      if (!isOnlineHost || this.activeP1PeerId === 'host') {
        this.renderInputMonitorHud(p1In, p1FacingRight);
      } else if (this.activeP2PeerId === 'host' && p2In) {
        this.renderInputMonitorHud(p2In, !p1FacingRight);
      }
      return renderFrame;
    });

    // Mobile drawer + tap outside sidebar to close when overlapping viewport
    bindReliableTap(this.el('btn-mobile-menu'), () => {
      this.setSidebarOpen(!this.el('sidebar').classList.contains('open'));
    });
    this.el('sidebar-backdrop').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.setSidebarOpen(false);
    });

    // File picker & Drag/Drop
    const fileInput = this.el<HTMLInputElement>('file-input');
    this.el('btn-pick-file').addEventListener('click', () => fileInput.click());
    this.el('btn-open-rom').addEventListener('click', () => fileInput.click());
    this.el('btn-open-rom-2').addEventListener('click', () => fileInput.click());
    this.el('btn-retry-dev').addEventListener('click', () => this.tryAutoLoadDevRom());
    this.el('btn-clear-rom-cache').addEventListener('click', async () => {
      await clearCachedRom();
      this.romCachedInBrowser = false;
      this.bgm.stop();
      this.populateRomInspector();
      this.el('load-status').textContent =
        'ブラウザ保存済み ROM キャッシュを削除しました。新しい ROM ZIP をドラッグ＆ドロップまたは選択してください。';
      this.el('drop-overlay').classList.remove('hidden');
    });

    fileInput.addEventListener('change', async () => {
      const file = fileInput.files?.[0];
      if (file) await this.loadFromBlob(file, file.name);
      fileInput.value = '';
    });

    const dropCard = this.el('drop-card');
    window.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropCard.classList.add('dragover');
    });
    window.addEventListener('dragleave', () => {
      dropCard.classList.remove('dragover');
    });
    window.addEventListener('drop', async (e) => {
      e.preventDefault();
      dropCard.classList.remove('dragover');
      const file = e.dataTransfer?.files?.[0];
      if (file) await this.loadFromBlob(file, file.name);
    });

    // Fighter Arena controls
    this.el('btn-mode-versus').addEventListener('click', () => {
      this.arenaVersus = true;
      this.el('btn-mode-versus').className = 'btn active-pose';
      this.el('btn-mode-solo').className = 'btn secondary';
      this.el('p2-fighter-wrap').style.display = 'flex';
      this.rebuildArena(true);
    });
    this.el('btn-mode-solo').addEventListener('click', () => {
      this.arenaVersus = false;
      this.el('btn-mode-solo').className = 'btn active-pose';
      this.el('btn-mode-versus').className = 'btn secondary';
      this.el('p2-fighter-wrap').style.display = 'none';
      this.rebuildArena(true);
    });

    this.el<HTMLSelectElement>('p1-fighter-select').addEventListener('change', (e) => {
      this.p1FighterId = (e.target as HTMLSelectElement).value;
      this.el<HTMLSelectElement>('play-p1-select').value = this.p1FighterId;
      this.rebuildArena(false);
    });
    this.el<HTMLSelectElement>('p2-fighter-select').addEventListener('change', (e) => {
      this.p2FighterId = (e.target as HTMLSelectElement).value;
      this.el<HTMLSelectElement>('play-p2-select').value = this.p2FighterId;
      this.rebuildArena(false);
    });
    this.el<HTMLSelectElement>('stage-ring-select').addEventListener('change', (e) => {
      this.stageRingId = (e.target as HTMLSelectElement).value;
      this.el<HTMLSelectElement>('play-ring-select').value = this.stageRingId;
      this.rebuildArena(false);
    });

    document.querySelectorAll<HTMLButtonElement>('[data-pose]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pose = btn.dataset.pose as FighterPoseMode;
        this.p1Pose = pose;
        this.p2Pose = pose === 'punch' || pose === 'kick' ? 'guard' : pose;
        this.viewer.setCustomArenaMotion(null);
        this.viewer.setPoses(this.p1Pose, this.p2Pose);

        document.querySelectorAll<HTMLButtonElement>('[data-pose]').forEach((b) => {
          b.className = b === btn ? 'btn btn-sm active-pose' : 'btn btn-sm secondary';
        });

        // Trigger authentic MultiPCM combat SFX when striking!
        if ((pose === 'punch' || pose === 'kick') && this.romSet && this.pcmCatalog) {
          const bank = this.romSet.multiPcmBanks[1];
          const samples = this.pcmCatalog.byChip[1];
          if (bank && samples && samples.length > 6) {
            const sample = pose === 'punch' ? samples[3] : samples[5];
            void this.audio.unlock().then((ok) => {
              if (ok) this.audio.triggerOneShot(bank.data, sample, 32000);
            });
          }
        }
      });
    });

    const applyCustomRomMotion = (bankNum: 1 | 2, motionId: number) => {
      if (!this.motionCatalog) return;
      const map = bankNum === 1 ? this.motionCatalog.bank1 : this.motionCatalog.bank2;
      const clip = map.get(motionId);
      if (clip) {
        this.p1Pose = 'stance';
        this.viewer.setCustomArenaMotion(clip);
        this.el<HTMLSelectElement>('rom-motion-bank').value = String(bankNum);
        this.el<HTMLInputElement>('rom-motion-id').value = String(motionId);
      }
    };

    this.el<HTMLSelectElement>('rom-motion-preset').addEventListener('change', (e) => {
      const [bStr, idStr] = (e.target as HTMLSelectElement).value.split(':');
      applyCustomRomMotion(Number(bStr) === 2 ? 2 : 1, Number(idStr));
    });
    const stepRomMotion = (delta: number) => {
      if (!this.motionCatalog) return;
      const bankNum: 1 | 2 = Number(this.el<HTMLSelectElement>('rom-motion-bank').value) === 2 ? 2 : 1;
      const map = bankNum === 1 ? this.motionCatalog.bank1 : this.motionCatalog.bank2;
      const ids = Array.from(map.keys()).sort((a, b) => a - b);
      if (ids.length === 0) return;
      const cur = Number(this.el<HTMLInputElement>('rom-motion-id').value) || 0;
      const pos = ids.indexOf(cur);
      const nextIdx = pos >= 0 ? (pos + delta + ids.length) % ids.length : 0;
      applyCustomRomMotion(bankNum, ids[nextIdx]);
    };
    this.el('btn-motion-prev').addEventListener('click', () => stepRomMotion(-1));
    this.el('btn-motion-next').addEventListener('click', () => stepRomMotion(1));
    this.el<HTMLInputElement>('rom-motion-id').addEventListener('change', (e) => {
      const bankNum: 1 | 2 = Number(this.el<HTMLSelectElement>('rom-motion-bank').value) === 2 ? 2 : 1;
      applyCustomRomMotion(bankNum, Number((e.target as HTMLInputElement).value) || 0);
    });
    this.el<HTMLSelectElement>('rom-motion-bank').addEventListener('change', () => {
      const bankNum: 1 | 2 = Number(this.el<HTMLSelectElement>('rom-motion-bank').value) === 2 ? 2 : 1;
      applyCustomRomMotion(bankNum, bankNum === 1 ? 18 : 1);
    });

    this.el('btn-reset-arena-cam').addEventListener('click', () => this.viewer.resetCameraView());

    // MultiPCM Audio controls
    this.el<HTMLSelectElement>('pcm-chip-select').addEventListener('change', (e) => {
      this.selectedPcmChip = Number((e.target as HTMLSelectElement).value);
      this.selectedSampleIdx = 0;
      this.rebuildPcmList();
      this.previewSelectedSample(false);
    });

    this.el('btn-pcm-play').addEventListener('click', () => this.previewSelectedSample(true));
    this.el('btn-pcm-stop').addEventListener('click', () => this.audio.stop());
    this.el<HTMLInputElement>('chk-pcm-loop').addEventListener('change', (e) => {
      this.pcmLoop = (e.target as HTMLInputElement).checked;
    });
    this.el<HTMLSelectElement>('pcm-rate').addEventListener('change', (e) => {
      this.pcmSampleRate = Number((e.target as HTMLSelectElement).value);
      this.previewSelectedSample(true);
    });
    this.el<HTMLInputElement>('pcm-pitch').addEventListener('input', (e) => {
      this.pcmPitch = Number((e.target as HTMLInputElement).value);
      this.el('pcm-pitch-val').textContent = `${this.pcmPitch > 0 ? '+' : ''}${this.pcmPitch} st`;
    });

    // Bank & object navigation
    this.el<HTMLSelectElement>('bank-select').addEventListener('change', (e) => {
      this.stopMorph();
      this.selectedBank = Number((e.target as HTMLSelectElement).value);
      this.selectedObjIdx = 0;
      this.rebuildObjectList();
      this.selectObject(this.selectedBank, 0, true);
    });

    this.el('btn-prev-obj').addEventListener('click', () => this.stepObject(-1));
    this.el('btn-next-obj').addEventListener('click', () => this.stepObject(1));

    this.el<HTMLInputElement>('obj-index-input').addEventListener('change', (e) => {
      this.stopMorph();
      const idx = Math.max(0, Number((e.target as HTMLInputElement).value) || 0);
      this.selectObject(this.selectedBank, idx, true);
    });

    this.el<HTMLInputElement>('min-polys-slider').addEventListener('input', (e) => {
      this.minPolysFilter = Number((e.target as HTMLInputElement).value);
      this.el('filter-val').textContent = String(this.minPolysFilter);
      this.rebuildObjectList();
    });

    // Morph controls
    this.el('btn-morph-play').addEventListener('click', () => {
      this.morphPlaying = !this.morphPlaying;
      this.updateMorphUi();
    });

    this.el<HTMLInputElement>('morph-slider').addEventListener('input', (e) => {
      if (!this.activeMorphSeq) return;
      this.morphPlaying = false;
      const offset = Number((e.target as HTMLInputElement).value);
      this.morphFrameFloat = offset;
      this.selectObject(
        this.activeMorphSeq.bankIndex,
        this.activeMorphSeq.startObjectIndex + offset,
        false
      );
      this.updateMorphUi();
    });

    // GPU controls
    this.el<HTMLSelectElement>('shading-mode').addEventListener('change', (e) => {
      this.viewer.updateOptions({
        shadingMode: (e.target as HTMLSelectElement).value as Model1ShadingMode,
      });
    });

    this.el<HTMLSelectElement>('palette-select').addEventListener('change', (e) => {
      const id = (e.target as HTMLSelectElement).value;
      const found = MODEL1_PALETTES.find((p) => p.id === id);
      if (found) {
        this.selectedPalette = found;
        this.viewer.applyPalette(found, 'p1');
        if (this.el('tab-browse').classList.contains('active')) {
          this.selectObject(this.selectedBank, this.selectedObjIdx, false);
        }
      }
    });

    this.el<HTMLSelectElement>('fps-cap').addEventListener('change', (e) => {
      const val = Number((e.target as HTMLSelectElement).value) === 30 ? 30 : 0;
      this.el<HTMLInputElement>('chk-play-30fps').checked = val === 30;
      this.viewer.updateOptions({ fpsCap: val });
    });

    this.el<HTMLSelectElement>('axis-orient').addEventListener('change', (e) => {
      this.viewer.updateOptions({
        orientation: (e.target as HTMLSelectElement).value as AxisOrientation,
      });
      this.viewer.resetCameraView();
    });

    this.el<HTMLSelectElement>('dpr-cap').addEventListener('change', (e) => {
      this.viewer.updateOptions({ dprCap: Number((e.target as HTMLSelectElement).value) });
    });

    this.el<HTMLInputElement>('chk-rotate').addEventListener('change', (e) =>
      this.viewer.updateOptions({ autoRotate: (e.target as HTMLInputElement).checked })
    );
    this.el<HTMLInputElement>('chk-shadow').addEventListener('change', (e) =>
      this.viewer.updateOptions({ showShadow: (e.target as HTMLInputElement).checked })
    );
    this.el<HTMLInputElement>('chk-wire').addEventListener('change', (e) =>
      this.viewer.updateOptions({ wireframe: (e.target as HTMLInputElement).checked })
    );
    this.el<HTMLInputElement>('chk-normals').addEventListener('change', (e) =>
      this.viewer.updateOptions({ showNormals: (e.target as HTMLInputElement).checked })
    );
    this.el<HTMLInputElement>('chk-double').addEventListener('change', (e) =>
      this.viewer.updateOptions({ doubleSided: (e.target as HTMLInputElement).checked })
    );
    this.el<HTMLInputElement>('chk-grid').addEventListener('change', (e) =>
      this.viewer.updateOptions({ showGrid: (e.target as HTMLInputElement).checked })
    );

    const updateLight = () => {
      const az = Number(this.el<HTMLInputElement>('light-az').value);
      const el = Number(this.el<HTMLInputElement>('light-el').value);
      this.el('light-az-val').textContent = `${az}°`;
      this.el('light-el-val').textContent = `${el}°`;
      this.viewer.setLightAngle(az, el);
    };
    this.el('light-az').addEventListener('input', updateLight);
    this.el('light-el').addEventListener('input', updateLight);
    this.el('btn-reset-cam').addEventListener('click', () => this.viewer.resetCameraView());

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (this.el('tab-browse').classList.contains('active')) {
        if (e.key === 'ArrowRight') this.stepObject(1);
        else if (e.key === 'ArrowLeft') this.stepObject(-1);
        else if (e.key === ' ' && this.activeMorphSeq) {
          e.preventDefault();
          this.morphPlaying = !this.morphPlaying;
          this.updateMorphUi();
        }
      }
    });

    // Live FPS telemetry (FPS ONLY, aligned directly above the left edge of 1P health bar)
    this.viewer.onTelemetry((stats) => {
      const fpsEl = this.el('hud-fps');
      fpsEl.textContent = `${stats.fps.toFixed(1)} FPS`;
      fpsEl.classList.toggle('warn', stats.fps < 28);
    });

    // Morph animation tick
    this.viewer.onMorphTick((dtSec) => {
      if (!this.morphPlaying || !this.activeMorphSeq) return;
      this.morphFrameFloat = (this.morphFrameFloat + dtSec * this.morphFps) % this.activeMorphSeq.length;
      const frameIdx = Math.floor(this.morphFrameFloat);
      const targetObjIdx = this.activeMorphSeq.startObjectIndex + frameIdx;
      if (targetObjIdx !== this.selectedObjIdx) {
        this.selectObject(this.activeMorphSeq.bankIndex, targetObjIdx, false);
      }
      this.el<HTMLInputElement>('morph-slider').value = String(frameIdx);
      this.el('morph-frame-label').textContent = `${frameIdx + 1} / ${this.activeMorphSeq.length}`;
    });
  }

  private async tryAutoLoadDevRom(): Promise<void> {
    const status = this.el('load-status');

    // 1. Check browser-local IndexedDB cache silently — NEVER show the ROM upload card when already cached!
    const cached = await loadCachedRom();
    if (cached) {
      try {
        this.romCachedInBrowser = true;
        this.ingestRomBuffer(cached.buffer, cached.name);
        return;
      } catch {
        await clearCachedRom();
        this.romCachedInBrowser = false;
      }
    }

    // 2. Production SPA (e.g. GitHub Pages): no cached ROM yet — show upload overlay once
    if (!import.meta.env.DEV) {
      this.el('drop-overlay').classList.remove('hidden');
      status.textContent =
        '初回のみお手持ちの VF1 ROM ZIP をドラッグ＆ドロップまたは選択してください（ブラウザ内に自動保存され、次回から自動起動します）。';
      return;
    }

    // 3. Local Vite dev server middleware fallback
    try {
      const listRes = await fetch('/__dev_rom/list');
      if (!listRes.ok) throw new Error('Dev ROM middleware unavailable');
      const { files } = (await listRes.json()) as { files: string[] };
      if (!files || files.length === 0) {
        this.el('drop-overlay').classList.remove('hidden');
        status.textContent = 'ZIPファイルをドラッグ＆ドロップするか選択してください。';
        return;
      }
      const target = files[0];
      const romRes = await fetch(`/__dev_rom/${encodeURIComponent(target)}`);
      if (!romRes.ok) throw new Error(`HTTP ${romRes.status}`);
      const buf = await romRes.arrayBuffer();
      this.ingestRomBuffer(buf, target);
    } catch {
      this.el('drop-overlay').classList.remove('hidden');
      status.textContent = 'ZIPファイルをここにドラッグ＆ドロップするか、「ZIPファイルを選択」を押してください。';
      this.el('btn-retry-dev').style.display = 'inline-block';
    }
  }

  private async loadFromBlob(blob: Blob, name: string): Promise<void> {
    const status = this.el('load-status');
    this.el('drop-overlay').classList.remove('hidden');
    status.textContent = `解凍・解析中: ${name} (${(blob.size / 1024 / 1024).toFixed(2)} MB)...`;
    try {
      const buf = await blob.arrayBuffer();
      this.ingestRomBuffer(buf, name);
      // Persist validated ROM ZIP strictly inside local browser IndexedDB for zero-drag future launches
      const saved = await saveCachedRom(name, buf);
      this.romCachedInBrowser = saved;
      this.populateRomInspector();
    } catch (err) {
      status.textContent = `読込エラー: ${err instanceof Error ? err.message : String(err)}`;
    }
  }

  private ingestRomBuffer(buf: ArrayBuffer, name: string): void {
    const romSet = loadModel1RomZip(buf, name);
    const catalog = indexPolygonBanks(romSet.polyBanks);
    const pcmCatalog = parseMultiPcmCatalog(romSet.multiPcmBanks);
    const motionCatalog = decodeAllRomMotions(romSet);

    this.romSet = romSet;
    this.catalog = catalog;
    this.pcmCatalog = pcmCatalog;
    this.motionCatalog = motionCatalog;
    this.bgm.loadFromRom(romSet, pcmCatalog);

    // Populate authentic 68k ROM BGM selector
    const bgmSel = this.el<HTMLSelectElement>('play-bgm-select');
    bgmSel.innerHTML = '';
    for (const t of this.bgm.tracks) {
      const opt = document.createElement('option');
      opt.value = String(t.slotId);
      opt.textContent = t.label;
      bgmSel.appendChild(opt);
    }
    if (this.bgm.tracks.length > 0) {
      const defStage = STAGE_RINGS.find((r) => r.id === this.stageRingId) ?? STAGE_RINGS[0];
      const matchTrack = this.bgm.tracks.find((t) => t.slotId === defStage.bgmSlot);
      this.selectedBgmSlot = matchTrack ? matchTrack.slotId : this.bgm.tracks[0].slotId;
      bgmSel.value = String(this.selectedBgmSlot);
    }

    this.viewer.setTgpSinLut(romSet.tgpSinLut);
    this.viewer.setMotionCatalog(motionCatalog);
    this.combat.setMotionCatalog(motionCatalog);
    this.viewer.setLightAngle(35, 52);

    this.el('drop-overlay').classList.add('hidden');
    this.el('rom-badge').textContent = `${catalog.objects.length.toLocaleString()} MESH · ${motionCatalog.totalDecoded} MOT`;

    // Populate bank selector
    const bankSel = this.el<HTMLSelectElement>('bank-select');
    bankSel.innerHTML = '';
    for (const bank of romSet.polyBanks) {
      const opt = document.createElement('option');
      opt.value = String(bank.bankIndex);
      opt.textContent = `${bank.label} (${catalog.byBank[bank.bankIndex].length})`;
      bankSel.appendChild(opt);
    }

    // Decode authentic 496x384 1993 VF1 Title Logo, Opening © SEGA 1993 Logo, Rotating 3D SEGA Logo,
    // Play Demo/Ranking AM2 Logo, Character Select, & 16x24 Bitmap Fonts at runtime from loaded ROM!
    this.romTitleLogoUrl = decodeRomTitleLogoDataUrl(romSet);
    const logoImg = document.getElementById('attract-rom-logo-img') as HTMLImageElement | null;
    if (logoImg && this.romTitleLogoUrl) {
      logoImg.src = this.romTitleLogoUrl;
    }
    this.romOpeningSegaLogoUrl = decodeRomOpeningSegaLogoDataUrl(romSet);
    const openSegaImg = document.getElementById('attract-sega-logo') as HTMLImageElement | null;
    if (openSegaImg && this.romOpeningSegaLogoUrl) {
      openSegaImg.src = this.romOpeningSegaLogoUrl;
    }
    this.romAm2LogoUrl = decodeRomAm2LogoDataUrl(romSet);
    const am2Img = document.getElementById('attract-am2-logo') as HTMLImageElement | null;
    if (am2Img && this.romAm2LogoUrl) {
      am2Img.src = this.romAm2LogoUrl;
    }
    this.sega3dLogoRenderer = createRotating3dSegaLogoRenderer(romSet, catalog);
    this.sega3dAngleRad = 0;
    this.romFont = Vf1RomFontRenderer.create(romSet);
    if (this.romFont) {
      this.romFont.drawToCanvas(
        this.el<HTMLCanvasElement>('attract-press-start-canvas'),
        ['PRESS START'],
        'yellow'
      );
      this.romFont.drawToCanvas(
        this.el<HTMLCanvasElement>('attract-demo-canvas'),
        ['DEMO PLAY'],
        'yellow'
      );
      const replayCanvas = this.el<HTMLCanvasElement>('hud-replay-canvas');
      if (!this.romFont.drawCalloutToCanvas(replayCanvas, 'replay')) {
        this.romFont.drawToCanvas(replayCanvas, ['REPLAY'], 'yellow');
      }
    }
    this.charSelectRenderer = Vf1RomCharSelectRenderer.create(romSet);

    this.populateRomInspector();
    this.rebuildObjectList();
    this.rebuildPcmList();
    this.previewSelectedSample(false);

    // Authentic 1993 Arcade Cabinet Boot: wait for initial TAP TO PLAY when audio is locked, then start Opening Demo!
    this.applyViewportAspectLayout();
    this.startAttractDemo(true);
  }

  /**
   * Exact 1993 VF1 V60 ROM short fighter name under HP bar (0xFD25AC..0xFD25EB):
   * FIRST NAME ONLY — NEVER full name or 2P suffix!
   */
  private shortFighterName(idOrName: string): string {
    const base = idOrName.toLowerCase().replace(/-2p$/, '');
    const V60_SHORT: Record<string, string> = {
      akira: 'AKIRA',
      pai: 'PAI',
      lau: 'LAU',
      wolf: 'WOLF',
      jeffry: 'JEFFRY',
      kage: 'KAGE',
      sarah: 'SARAH',
      jacky: 'JACKY',
      dural: 'DURAL',
    };
    if (V60_SHORT[base]) return V60_SHORT[base];
    const firstWord = idOrName
      .replace(/^\[[^\]]+\]\s*/, '')
      .replace(/\s*\([^)]*\)/g, '')
      .trim()
      .split(/\s+/)[0];
    return (firstWord || 'AKIRA').toUpperCase();
  }

  private enterPlayMode(resetMatch: boolean): void {
    if (!this.romSet || !this.catalog) return;
    this.isPlayMode = true;
    this.arenaVersus = true;
    this.el('viewport-wrap').classList.remove('attract-mode', 'attract-solo', 'attract-ranking-bg');
    this.el('viewport-wrap').classList.add('playing');
    this.input.setEnabled(true);
    this.input.setLocal2P(this.cpuDifficulty === 'human');

    const p1Def =
      VF1_FIGHTER_BLOCKS.find((f) => f.id === this.p1FighterId) ?? VF1_FIGHTER_BLOCKS[0];
    let p2Def =
      VF1_FIGHTER_BLOCKS.find((f) => f.id === this.p2FighterId) ?? VF1_FIGHTER_BLOCKS[8];
    // Authentic 1993 VF1 mirror match: automatically swap 2P to their real Bank 0 2P (or 1P) ROM costume!
    if (p2Def.id === p1Def.id) {
      const altId = p1Def.id.endsWith('-2p')
        ? p1Def.id.replace(/-2p$/, '')
        : `${p1Def.id}-2p`;
      const altDef = VF1_FIGHTER_BLOCKS.find((f) => f.id === altId);
      if (altDef) p2Def = altDef;
    }
    const p1Pal = this.getPalette(p1Def.defaultPaletteId);
    const p2Pal =
      p2Def.id === p1Def.id
        ? this.getPalette('akira-2p')
        : this.getPalette(p2Def.defaultPaletteId);
    const ringSpec = STAGE_RINGS.find((r) => r.id === this.stageRingId) ?? STAGE_RINGS[0];

    const stats = this.viewer.displayFighterArena(
      this.romSet,
      this.catalog,
      p1Def,
      p1Pal,
      p2Def,
      p2Pal,
      ringSpec.ringIds,
      this.getPalette('vf1-arcade'),
      false,
      ringSpec.id
    );

    this.combat.setRoundsToWin(this.roundsToWin);
    this.combat.setRingSizeMode(this.ringSizeMode, ringSpec.ringIds !== null);
    this.viewer.setStageRingScale(ringSizeToVisualScale(this.ringSizeMode));
    this.combat.setDifficulty(this.cpuDifficulty);
    if (resetMatch) {
      this.victoryFanfareActive = false;
      this.combat.resetMatch(
        this.shortFighterName(p1Def.id),
        this.shortFighterName(p2Def.id),
        p1Def.id,
        p2Def.id
      );
    }

    // Update dynamic character-specific command list in Play tab + Custom VPad Move Picker
    this.el('cmd-list-title').textContent = `${this.shortFighterName(p1Def.name)} — Command List`;
    const cmdRows = getFighterCommandList(p1Def.id);
    this.el('play-cmd-list').innerHTML = cmdRows
      .map(([k, v]) => `<span class="ck">${k}</span><span class="cv">${v}</span>`)
      .join('');
    this.populateCustomMovePresetOptions();
    if (this.moveTester.fighterId !== p1Def.id || this.moveTester.cases.length === 0) {
      this.moveTester.setFighter(p1Def.id);
    } else {
      this.moveTester.stopAuto();
    }

    this.viewer.setPlayMode(true);
    this.el('hud-match-end-actions').classList.remove('visible');
    this.matchEndWasVisible = false;
    this.lastHudKey = '';
    this.renderArcadeHud(this.combat.getHudSnapshot());
    this.startPlayBgmIfReady();
    this.updateAudioPillUi();

    this.el('play-kv').innerHTML = `
      <span class="k">Matchup</span><span class="v">${this.shortFighterName(p1Def.name)} vs ${this.shortFighterName(p2Def.name)}</span>
      <span class="k">ROM Motions</span><span class="v">${this.motionCatalog?.totalDecoded ?? 0} AM2 Clips (43-ch ROM)</span>
      <span class="k">ROM Audio</span><span class="v">${this.bgm.tracks.length} 68k BGM + ${this.pcmCatalog?.totalSamples ?? 0} MultiPCM</span>
      <span class="k">ROM Tris</span><span class="v">${stats.totalTriangles.toLocaleString()} tris (${stats.partCount} parts)</span>
      <span class="k">Ring Out</span><span class="v">${ringSpec.ringIds ? 'Active (8m×8m Edge)' : 'Off (No Ring)'}</span>
    `;
    this.updatePlayBottomHint();
  }

  private setSidebarOpen(open: boolean): void {
    this.el('sidebar').classList.toggle('open', open);
    this.el('sidebar-backdrop').classList.toggle('visible', open);
    if (open) {
      this.renderMoveTesterList();
      this.syncGamepadMapUi();
      this.renderGamepadCustomMacroList();
    } else {
      if (this.gamepadCaptureAction !== null) this.setGamepadCaptureAction(null);
      if (this.gamepadMacroCaptureTarget !== null) this.setGamepadMacroCaptureTarget(null);
    }
  }

  private detectVPadOrientation(): 'portrait' | 'landscape' {
    return window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
  }

  private probeSafeAreaHorizontalInsets(): { left: number; right: number } {
    if (typeof document === 'undefined') return { left: 0, right: 0 };
    if (!this.safeInsetProbeEl) {
      const el = document.createElement('div');
      el.style.cssText =
        'position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px);';
      document.body.appendChild(el);
      this.safeInsetProbeEl = el;
    }
    const cs = window.getComputedStyle(this.safeInsetProbeEl);
    return {
      left: Number.parseFloat(cs.paddingLeft) || 0,
      right: Number.parseFloat(cs.paddingRight) || 0,
    };
  }

  private applyViewportAspectLayout(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isPortrait = h > w;
    const isPortraitNarrow = h > w * 1.05;
    // Compact smartphone landscape (height <= 600px) or notched camera phone in landscape
    const isLandscapePhone = w > h * 1.1 && h <= 600;
    const safeH = this.probeSafeAreaHorizontalInsets();
    const hasCameraSideInset = safeH.left > 1 || safeH.right > 1;
    const isWideCameraPhone = !isPortrait && (hasCameraSideInset || (isLandscapePhone && w / Math.max(1, h) > 1.79));
    const usePortrait43 = isPortraitNarrow && !this.fullScreenAspect;
    const useLandscape43 = isLandscapePhone && !this.fullScreenAspect;
    const useLandscape169 = this.fullScreenAspect && isWideCameraPhone;

    const wrap = this.el('viewport-wrap');
    const layout = this.el('app-layout');
    wrap.classList.toggle('is-portrait', isPortrait);
    wrap.classList.toggle('is-landscape', !isPortrait);
    layout.classList.toggle('is-portrait', isPortrait);
    layout.classList.toggle('is-landscape', !isPortrait);
    wrap.classList.toggle('portrait-43', usePortrait43);
    layout.classList.toggle('portrait-43', usePortrait43);
    wrap.classList.toggle('landscape-43', useLandscape43);
    layout.classList.toggle('landscape-43', useLandscape43);
    wrap.classList.toggle('landscape-169', useLandscape169);
    layout.classList.toggle('landscape-169', useLandscape169);

    // Automatically swap between saved Portrait and Landscape virtual pad & input HUD layouts on orientation change!
    const nextOrient = this.detectVPadOrientation();
    if (nextOrient !== this.vpadOrientation) {
      this.vpadOrientation = nextOrient;
      this.vpadLayout = this.loadVPadLayout(nextOrient);
      this.applyVPadLayout();
      this.applyInputHudPos();
    }

    // Re-sync vertical stage position offset between portrait 4:3, landscape 4:3, and full-screen modes
    const curY = Number(this.el<HTMLInputElement>('play-stage-y-slider').value) || 0;
    this.el('viewport-wrap').style.setProperty('--stage-y-pct', String(curY));
    this.viewer.setStageVerticalOffset(usePortrait43 && curY < 0 ? 0 : curY);
    this.input.invalidatePadRects();
    this.viewer.triggerResize();
    requestAnimationFrame(() => {
      this.viewer.triggerResize();
      this.input.invalidatePadRects();
      if (this.charSelectActive) this.syncCharSelectHeadWindowOffset();
    });
  }

  private updateArcadeDebugButtonLabel(): void {
    const inArcadeFlow =
      this.attractDemo.active ||
      this.charSelectActive ||
      this.arcadeModeActive ||
      this.endingActive ||
      this.nameEntry.active;
    this.el('btn-attract-demo').textContent = inArcadeFlow
      ? '🛠 デバッグモード'
      : '🕹 アーケードモード';
  }

  private startOpeningAttractBgm(): void {
    if (!this.playBgmEnabled || this.audioUserMuted) return;
    const ctx = this.audio.getContext();
    if (!ctx || ctx.state !== 'running') return;
    // Exact V60 0xFE0969 Opening Demo BGM command (#AE1013 -> Slot #19 Advertize / Opening, 32.98s, ONE-SHOT NO LOOP!)
    const attractTrack =
      this.bgm.tracks.find((t) => t.slotId === 19) ??
      this.bgm.tracks.find((t) => t.slotId === 6) ??
      this.bgm.tracks[0];
    if (attractTrack) {
      this.openingBgmPlayedThisCycle = true;
      this.bgm.playTrack(attractTrack.slotId, ctx, false);
    }
  }

  private startPlayBgmIfReady(): void {
    if (!this.isPlayMode || !this.playBgmEnabled || this.audioUserMuted) return;
    const ctx = this.audio.getContext();
    if (!ctx || ctx.state !== 'running') return;
    if (this.nameEntry.active) {
      const neTrack = this.bgm.tracks.find((t) => t.slotId === 11) ?? this.bgm.tracks[0];
      if (neTrack && (!this.bgm.isPlaying() || this.bgm.getCurrentSlotId() !== neTrack.slotId)) {
        this.bgm.playTrack(neTrack.slotId, ctx, true);
      }
      return;
    }
    if (this.endingActive) {
      const endTrack = this.bgm.tracks.find((t) => t.slotId === 19) ?? this.bgm.tracks[0];
      if (endTrack && (!this.bgm.isPlaying() || this.bgm.getCurrentSlotId() !== endTrack.slotId)) {
        this.bgm.playTrack(endTrack.slotId, ctx, true);
      }
      return;
    }
    if (this.attractDemo.active) {
      // Act 2 Demo Play & Ranking are SILENT in 1993 VF1 arcade cabinet (SFX only, zero BGM!)
      if (this.lastAttractAct === 'demo_bout' || this.lastAttractAct === 'ranking') {
        if (this.bgm.isPlaying()) this.bgm.stop();
        return;
      }
      // During Opening Montage / Title Logo: play BGM #19 ONCE; once it finishes during Title Logo, do NOT loop!
      if (!this.openingBgmPlayedThisCycle && this.lastAttractAct === 'v60_opening') {
        this.startOpeningAttractBgm();
      }
      return;
    }
    if (this.charSelectActive) {
      const selTrack = this.bgm.tracks.find((t) => t.slotId === 1) ?? this.bgm.tracks[0];
      if (selTrack && (!this.bgm.isPlaying() || this.bgm.getCurrentSlotId() !== selTrack.slotId)) {
        this.bgm.playTrack(selTrack.slotId, ctx);
      }
      return;
    }
    if (this.victoryFanfareActive) {
      return;
    }
    if (!this.bgm.isPlaying() || this.bgm.getCurrentSlotId() !== this.selectedBgmSlot) {
      this.bgm.playTrack(this.selectedBgmSlot, ctx);
    }
  }

  private beginOpeningDemoAfterInitialTap(): void {
    this.audioUserMuted = false;
    const wasWaiting = this.waitingInitialTap;
    this.waitingInitialTap = false;
    void this.audio.unlock().then((ok) => {
      if (ok) {
        this.bgm.setEnabled(this.playBgmEnabled, this.audio.getContext());
        if (wasWaiting && this.attractDemo.active) {
          this.attractDemo.start();
          this.lastAttractUiKey = '';
          this.lastAttractAct = 'v60_opening';
          this.openingBgmPlayedThisCycle = false;
          this.startOpeningAttractBgm();
        } else if (this.attractDemo.active && this.lastAttractAct !== 'demo_bout' && !this.openingBgmPlayedThisCycle) {
          this.startOpeningAttractBgm();
        } else {
          this.startPlayBgmIfReady();
        }
      }
      this.updateAudioPillUi();
    });
  }

  private startAttractDemo(waitForTapIfLocked = false): void {
    if (!this.romSet || !this.catalog) return;
    if (this.isPaused) this.togglePauseState();
    this.charSelectActive = false;
    this.charSelectConfirmed = false;
    this.charSelectUse2PColor = false;
    this.charSelectConfirmed2P = false;
    this.charSelectUpKeyHeld = false;
    this.arcadeModeActive = false;
    this.endingActive = false;
    this.nameEntry.stop();
    this.pendingArcadeClear = null;
    this.el('ending-overlay').classList.remove('visible');
    this.el('name-entry-overlay').classList.remove('visible');
    this.el('hud-arcade-footer').classList.remove('visible');
    this.el('hud-vs-score').classList.remove('visible');
    this.lastVsScoreKey = '';
    this.closeVersusSetupModal();
    this.el('viewport-wrap').classList.remove('ending-mode', 'name-entry-mode');
    this.viewer.setCharSelectView(false);
    this.el('char-select-overlay').classList.remove('visible');
    this.el('hud-match-end-actions').classList.remove('visible');
    this.matchEndWasVisible = false;
    if (!this.isPlayMode || !this.viewer.getRigs().p1) {
      this.enterPlayMode(false);
    }
    this.moveTester.stopAuto();
    this.input.setEnabled(false);
    this.attractSavedBgmSlot = this.selectedBgmSlot;
    this.attractDemo.start();
    this.lastAttractUiKey = '';
    this.lastAttractAct = 'v60_opening';
    this.openingBgmPlayedThisCycle = false;
    this.waitingInitialTap = waitForTapIfLocked && !this.audio.isRunning() && !this.audioUserMuted;
    this.el('viewport-wrap').classList.add('playing', 'attract-mode');
    this.el('viewport-wrap').classList.remove('char-select-mode');
    this.el('attract-overlay').classList.add('visible');
    this.setSidebarOpen(false);
    // Immediately load Cut 0 (Sarah vs Kage) and guarantee viewer.sceneMode === 'play' so frame 0 renders!
    this.loadAttractScene({
      p1Id: 'sarah',
      p2Id: 'kage',
      stageRingId: 'jacky',
      hideP2: false,
      startDemoBout: false,
    });
    this.viewer.setPlayMode(true);
    this.updateArcadeDebugButtonLabel();
    if (!this.waitingInitialTap) {
      this.startOpeningAttractBgm();
    } else {
      this.bgm.stop();
    }
    this.updateAudioPillUi();
  }

  private openCharSelectFromAttract(): void {
    if (!this.romSet || !this.catalog) return;
    this.attractDemo.stop();
    this.combat.p1.directRomMotion = undefined;
    this.combat.p2.directRomMotion = undefined;
    this.charSelectActive = true;
    this.charSelectConfirmed = false;
    this.charSelectConfirmFrames = 0;
    this.charSelectUse2PColor = false;
    this.charSelectConfirmed2P = false;
    this.charSelectUpKeyHeld = false;
    this.charSelectTimerFrames = 20 * 60;
    this.charSelectLastDrawnKey = '';
    this.arcadeModeActive = false;
    this.charSelectPadCooldown = 14;
    this.isPlayMode = true;
    this.el('attract-overlay').classList.remove('visible');
    this.el('attract-full-logo').classList.remove('visible');
    this.el('hud-match-end-actions').classList.remove('visible');
    this.matchEndWasVisible = false;
    this.el('viewport-wrap').classList.remove('attract-mode', 'attract-solo', 'attract-ranking-bg');
    this.el('viewport-wrap').classList.add('playing', 'char-select-mode');
    this.el('char-select-overlay').classList.add('visible');
    this.input.setEnabled(false);
    this.updateArcadeDebugButtonLabel();

    // Play authentic 1993 VF1 arcade Coin Insert chime (V60 0xFE47F8 #9E0A7F -> 68k 0x582c Chip 1 #11 @ 24kHz)!
    this.playCombatSfx({ kind: 'coin' });

    // Play authentic V60 BGM #01 (Fighter Select)
    if (this.playBgmEnabled && !this.audioUserMuted) {
      const ctx = this.audio.getContext();
      if (ctx && ctx.state === 'running') {
        const selTrack = this.bgm.tracks.find((t) => t.slotId === 1) ?? this.bgm.tracks[0];
        if (selTrack) this.bgm.playTrack(selTrack.slotId, ctx);
      }
    }
    this.selectCharCursor(this.charSelectIdx, false);
    this.drawCharSelectRomCanvas(20);
    requestAnimationFrame(() => this.syncCharSelectHeadWindowOffset());
  }

  private getActiveCharSelectFighterId(baseId: string, use2P: boolean): string {
    if (!use2P) return baseId;
    const altId = `${baseId}-2p`;
    return VF1_FIGHTER_BLOCKS.some((f) => f.id === altId) ? altId : baseId;
  }

  private isAnyGamepadUpHeld(): boolean {
    if (typeof navigator === 'undefined' || !navigator.getGamepads) return false;
    const pads = navigator.getGamepads();
    const gpMap = this.input.getGamepadMap();
    for (let i = 0; i < pads.length; i++) {
      const gp = pads[i];
      if (!gp || !gp.connected) continue;
      if (readGamepadState(gp, gpMap).up) return true;
    }
    return false;
  }

  private drawCharSelectRomCanvas(timerSec: number): void {
    if (!this.charSelectRenderer) return;
    const use2P = this.charSelectConfirmed ? this.charSelectConfirmed2P : this.charSelectUse2PColor;
    const isDural = this.charSelectIdx === 8;
    const badgeEl = document.getElementById('cs-2p-badge');
    if (badgeEl) badgeEl.classList.toggle('visible', use2P);
    const duralNameEl = document.getElementById('cs-dural-name');
    if (duralNameEl) duralNameEl.classList.toggle('visible', isDural);
    const duralProfEl = document.getElementById('cs-dural-profile');
    if (duralProfEl) duralProfEl.classList.toggle('visible', isDural);
    const key = `${this.charSelectIdx}|${timerSec}|${this.charSelectConfirmed ? 1 : 0}|${use2P ? 1 : 0}`;
    if (key === this.charSelectLastDrawnKey) return;
    this.charSelectLastDrawnKey = key;
    const canvas = document.getElementById('cs-fg-canvas') as HTMLCanvasElement | null;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const rgba = this.charSelectRenderer.renderForeground(
      this.charSelectIdx,
      timerSec,
      this.charSelectConfirmed,
      false
    );
    ctx.putImageData(new ImageData(new Uint8ClampedArray(rgba), CHAR_SELECT_WIDTH, CHAR_SELECT_HEIGHT), 0, 0);
  }

  private syncCharSelectHeadWindowOffset(): void {
    if (!this.charSelectActive) return;
    const vp = this.el('viewport');
    const fg = this.el('cs-fg-canvas');
    const vpRect = vp.getBoundingClientRect();
    const fgRect = fg.getBoundingClientRect();
    if (vpRect.width < 10 || fgRect.width < 10) return;
    // Center of exact V60 1P window cutout (x=24..216, y=48..248 in 496x384)
    const winCx = fgRect.left + fgRect.width * ((V60_1P_WINDOW_RECT.x + V60_1P_WINDOW_RECT.w * 0.5) / CHAR_SELECT_WIDTH);
    const winCy = fgRect.top + fgRect.height * ((V60_1P_WINDOW_RECT.y + V60_1P_WINDOW_RECT.h * 0.5) / CHAR_SELECT_HEIGHT);
    const vpCx = vpRect.left + vpRect.width * 0.5;
    const vpCy = vpRect.top + vpRect.height * 0.5;
    const offsetX = vpCx - winCx;
    const offsetY = vpCy - winCy;
    this.viewer.setCharSelectView(
      true,
      this.charSelectRenderer?.skyRgba,
      this.charSelectRenderer?.skyWidth ?? 512,
      this.charSelectRenderer?.skyHeight ?? 224,
      [offsetX, offsetY]
    );
  }

  private selectCharCursor(idx: number, playTick = true): void {
    const n = VF1_CHAR_SELECT_IDS.length;
    this.charSelectIdx = ((idx % n) + n) % n;
    const baseId = VF1_CHAR_SELECT_IDS[this.charSelectIdx];
    const use2P = this.charSelectConfirmed ? this.charSelectConfirmed2P : this.charSelectUse2PColor;
    const previewId = this.getActiveCharSelectFighterId(baseId, use2P);
    this.charSelectLastDrawnKey = '';
    if (playTick) {
      this.playCombatSfx({ kind: 'whoosh', fighterId: previewId, whooshTier: 'light' });
    }
    // Live 3D ROM Head preview inside the exact 1P window cutout (shows 2P color live while holding Up!)
    if (this.romSet && this.catalog) {
      const p1Def = VF1_FIGHTER_BLOCKS.find((f) => f.id === previewId) ?? VF1_FIGHTER_BLOCKS[0];
      this.viewer.displayFighterArena(
        this.romSet,
        this.catalog,
        p1Def,
        this.getPalette(p1Def.defaultPaletteId),
        null,
        this.getPalette(p1Def.defaultPaletteId),
        null,
        this.getPalette('vf1-arcade'),
        false,
        'none'
      );
      this.viewer.setPlayMode(true);
      this.combat.p1.fighterId = p1Def.id;
      this.combat.p1.x = 0;
      this.combat.p1.y = 0;
      this.combat.p1.z = 0;
      this.combat.p1.facingYaw = 0;
      this.combat.p1.state = 'idle';
      this.combat.p1.stateFrame = 0;
      this.syncCharSelectHeadWindowOffset();
    }
  }

  private pollCharSelectGamepad(): void {
    if (this.charSelectPadCooldown > 0) {
      this.charSelectPadCooldown--;
      return;
    }
    if (typeof navigator === 'undefined' || !navigator.getGamepads) return;
    const pads = navigator.getGamepads();
    const gpMap = this.input.getGamepadMap();
    for (let i = 0; i < pads.length; i++) {
      const gp = pads[i];
      if (!gp || !gp.connected) continue;
      const s = readGamepadState(gp, gpMap);
      if (s.confirmButton) {
        this.charSelectPadCooldown = 20;
        this.confirmCharSelect();
        return;
      }
      if (s.right) {
        this.charSelectPadCooldown = 12;
        this.selectCharCursor(this.charSelectIdx + 1);
        return;
      }
      if (s.left) {
        this.charSelectPadCooldown = 12;
        this.selectCharCursor(this.charSelectIdx - 1);
        return;
      }
      if (s.down && this.charSelectIdx === 8) {
        this.charSelectPadCooldown = 12;
        this.selectCharCursor(7);
        return;
      }
    }
  }

  private confirmCharSelect(): void {
    if (this.charSelectConfirmed) return;
    const upNow =
      this.charSelectUse2PColor ||
      this.charSelectUpKeyHeld ||
      this.isAnyGamepadUpHeld() ||
      (!this.vpadEditMode && this.input.sampleP1(true).up);
    this.charSelectConfirmed2P = upNow;
    if (upNow !== this.charSelectUse2PColor) {
      this.charSelectUse2PColor = upNow;
      this.selectCharCursor(this.charSelectIdx, false);
    }
    this.charSelectConfirmed = true;
    this.charSelectConfirmFrames = 0;
    this.charSelectLastDrawnKey = '';
    const baseId = VF1_CHAR_SELECT_IDS[this.charSelectIdx];
    const chosenId = this.getActiveCharSelectFighterId(baseId, this.charSelectConfirmed2P);
    this.playCombatSfx({ kind: 'roundGo', fighterId: chosenId });
    this.drawCharSelectRomCanvas(Math.ceil(this.charSelectTimerFrames / 60));
  }

  private finishCharSelectIntoArcade(): void {
    const baseId = VF1_CHAR_SELECT_IDS[this.charSelectIdx];
    const chosenId = this.getActiveCharSelectFighterId(baseId, this.charSelectConfirmed2P);
    this.charSelectActive = false;
    this.charSelectConfirmed = false;
    this.charSelectUse2PColor = false;
    this.charSelectConfirmed2P = false;
    this.charSelectUpKeyHeld = false;
    this.viewer.setCharSelectView(false);
    this.el('char-select-overlay').classList.remove('visible');
    this.el('viewport-wrap').classList.remove('char-select-mode');
    this.startArcadeMode(chosenId);
  }

  private startArcadeMode(playerFighterId: string): void {
    this.p1FighterId = playerFighterId;
    this.el<HTMLSelectElement>('play-p1-select').value = playerFighterId;
    this.el<HTMLSelectElement>('p1-fighter-select').value = playerFighterId;
    this.p1CpuEnabled = false;
    this.el<HTMLSelectElement>('play-p1-mode-select').value = 'human';
    this.spectateMode = false;
    this.el<HTMLInputElement>('chk-spectate-mode').checked = false;
    this.arcadeModeActive = true;
    this.endingActive = false;
    this.arcadeStageIdx = 0;
    this.arcadeAdvanceTimer = 0;
    this.arcadeElapsedFrames = 0;
    this.lastArcadeFooterKey = '';
    this.arcadeStageReplays = [];
    this.arcadeStageReplayCaptured = -1;
    this.arcadeClearRecorded = false;
    this.pendingArcadeClear = null;
    this.nameEntry.stop();
    this.el('ending-overlay').classList.remove('visible');
    this.el('name-entry-overlay').classList.remove('visible');
    this.el('viewport-wrap').classList.remove('ending-mode', 'name-entry-mode');
    this.updateArcadeDebugButtonLabel();
    this.startArcadeStage(0);
  }

  private getArcadeElapsedMs(): number {
    return Math.round((this.arcadeElapsedFrames / 60) * 1000);
  }

  private loadClearRanking(): ArcadeClearRecord[] {
    try {
      const raw = window.localStorage.getItem(CLEAR_RANKING_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ArcadeClearRecord>[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          const valid = parsed
            .filter((r) => typeof r.fighter === 'string' && typeof r.timeMs === 'number' && Number.isFinite(r.timeMs))
            .map((r, i) => ({
              name: typeof r.name === 'string' && r.name.trim() ? r.name.trim().toUpperCase().slice(0, 3) : (r.isPlayer ? 'YOU' : DEFAULT_CLEAR_RANKING[i % 18].name),
              fighter: r.fighter!.toUpperCase(),
              timeMs: r.timeMs!,
              stagesCleared: typeof r.stagesCleared === 'number' ? r.stagesCleared : 8,
              isPlayer: !!r.isPlayer,
            }));
          // Backfill up to full 18 official 1993 VF1 entries (3 pages x 6 rows) if older 8-entry save existed
          const merged: ArcadeClearRecord[] = [...valid];
          for (const def of DEFAULT_CLEAR_RANKING) {
            if (merged.length >= 18) break;
            if (!merged.some((m) => m.name === def.name && m.fighter === def.fighter && m.timeMs === def.timeMs)) {
              merged.push({ ...def });
            }
          }
          return merged
            .sort((a, b) => (b.stagesCleared - a.stagesCleared) || (a.timeMs - b.timeMs))
            .slice(0, 18);
        }
      }
    } catch {
      // ignore
    }
    return DEFAULT_CLEAR_RANKING.map((r) => ({ ...r }));
  }

  private recordClearTime(fighter: string, timeMs: number, stagesCleared: number, playerName = 'YOU'): void {
    const cleanMs = Math.max(1000, Math.round(timeMs));
    const cleanName = (playerName || 'YOU').toUpperCase().padEnd(3, ' ').slice(0, 3);
    const list = this.clearRanking.map((r) => ({ ...r, isPlayer: false }));
    list.push({ name: cleanName, fighter: fighter.toUpperCase(), timeMs: cleanMs, stagesCleared, isPlayer: true });
    list.sort((a, b) => (b.stagesCleared - a.stagesCleared) || (a.timeMs - b.timeMs));
    this.clearRanking = list.slice(0, 18);
    try {
      window.localStorage.setItem(CLEAR_RANKING_STORAGE_KEY, JSON.stringify(this.clearRanking));
    } catch {
      // ignore
    }
    this.renderRankingTable(0);
  }

  private renderRankingTable(pageIdx = 0): void {
    const canvas = document.getElementById('attract-ranking-canvas') as HTMLCanvasElement | null;
    if (!canvas || !this.romFont) return;
    const all = this.clearRanking.length >= 18 ? this.clearRanking : DEFAULT_CLEAR_RANKING;
    const p = Math.max(0, Math.min(2, pageIdx));
    const startIdx = p * 6;
    const pageRows = all.slice(startIdx, startIdx + 6).map((r, i) => ({
      rank: startIdx + i + 1,
      name: r.name || 'YOU',
      timeStr: formatClearTime(r.timeMs),
      fighter: r.fighter,
      highlight: !!r.isPlayer,
    }));
    this.romFont.drawRankingPageToCanvas(canvas, pageRows);
  }

  private startArcadeEnding(): void {
    if (!this.romSet || !this.catalog) return;
    this.endingActive = true;
    this.endingInFinale = false;
    this.endingFinaleTicks = 0;
    this.endingReplayIdx = 0;
    this.endingTotalTicks = 0;
    this.endingClearTimeMs = this.getArcadeElapsedMs();
    this.victoryFanfareActive = false;
    this.el('hud-match-end-actions').classList.remove('visible');
    this.matchEndWasVisible = false;
    this.el('hud-arcade-footer').classList.remove('visible');
    this.el('hud-vs-score').classList.remove('visible');
    this.lastVsScoreKey = '';
    this.closeVersusSetupModal();
    this.el('viewport-wrap').classList.add('ending-mode');
    this.el('ending-finale-box').classList.remove('visible');
    this.el('ending-credits-mask').style.display = '';

    const summaryEl = this.el('ending-summary');
    const fighterName = this.shortFighterName(this.p1FighterId);
    summaryEl.textContent = `${fighterName} ALL CLEAR · CLEAR TIME ${formatClearTime(this.endingClearTimeMs)}`;

    // Populate authentic 1993 SEGA AM2 Staff Roll
    const trackEl = this.el('ending-credits-track');
    trackEl.style.transform = 'translate3d(0, 0, 0)';
    trackEl.innerHTML =
      VF1_ENDING_CREDITS.map(
        ([role, name]) =>
          `<div class="ec-block">${role ? `<div class="ec-role">${role}</div>` : ''}<div class="ec-name">${name}</div></div>`
      ).join('') +
      `<div class="ec-block ec-fin"><div class="ec-role">THANK YOU FOR PLAYING</div><div class="ec-name">VIRTUA FIGHTER (1993)</div></div>`;

    this.el('ending-overlay').classList.add('visible');

    // Start authentic ROM Ending BGM (#19 Advertize / Ending, plays full 32.98s cleanly without premature cutoff!)
    if (this.playBgmEnabled && !this.audioUserMuted) {
      const ctx = this.audio.getContext();
      if (ctx && ctx.state === 'running') {
        const endTrack = this.bgm.tracks.find((t) => t.slotId === 19) ?? this.bgm.tracks[0];
        if (endTrack) this.bgm.playTrack(endTrack.slotId, ctx, false);
      }
    }

    if (this.arcadeStageReplays.length > 0) {
      this.loadEndingReplayStage(0);
    } else {
      this.enterEndingCongratulationsFinale();
    }
  }

  private enterEndingCongratulationsFinale(): void {
    if (!this.romSet || !this.catalog) return;
    this.endingInFinale = true;
    this.endingFinaleTicks = 0;
    this.el('ending-credits-mask').style.display = 'none';
    this.el('ending-stage-tag').textContent = 'CHAMPION — ALL STAGE CLEAR';
    const fighterName = this.shortFighterName(this.p1FighterId);
    this.el('ef-fighter-line').textContent = `${fighterName} — WORLD CHAMPION`;
    this.el('ef-time-line').textContent = `CLEAR TIME  ${formatClearTime(this.endingClearTimeMs)}`;
    this.el('ending-finale-box').classList.add('visible');

    // Show champion fighter in celebratory victory pose on Dawn stage during afterglow!
    const p1Def = VF1_FIGHTER_BLOCKS.find((f) => f.id === this.p1FighterId) ?? VF1_FIGHTER_BLOCKS[0];
    const ringSpec = STAGE_RINGS.find((r) => r.id === 'akira') ?? STAGE_RINGS[0];
    this.viewer.displayFighterArena(
      this.romSet,
      this.catalog,
      p1Def,
      this.getPalette(p1Def.defaultPaletteId),
      null,
      this.getPalette(p1Def.defaultPaletteId),
      ringSpec.ringIds,
      this.getPalette('vf1-arcade'),
      false,
      ringSpec.id
    );
    this.viewer.setPlayMode(true);
    this.viewer.setStageRingScale(ringSizeToVisualScale(this.ringSizeMode));
    this.combat.p1.fighterId = p1Def.id;
    this.combat.p1.x = 0;
    this.combat.p1.y = 0;
    this.combat.p1.z = 0;
    this.combat.p1.facingYaw = 0;
    this.combat.p1.state = 'victory';
    this.combat.p1.stateFrame = 0;
    this.combat.p1.victoryVariant = 0;
  }

  private loadEndingReplayStage(idx: number): void {
    const rec = this.arcadeStageReplays[idx];
    if (!rec || !this.romSet || !this.catalog) return;
    const p1Def = VF1_FIGHTER_BLOCKS.find((f) => f.id === rec.p1Id) ?? VF1_FIGHTER_BLOCKS[0];
    let p2Def = VF1_FIGHTER_BLOCKS.find((f) => f.id === rec.p2Id) ?? VF1_FIGHTER_BLOCKS[8];
    if (p2Def.id === p1Def.id) {
      const altId = p1Def.id.endsWith('-2p') ? p1Def.id.replace(/-2p$/, '') : `${p1Def.id}-2p`;
      const altDef = VF1_FIGHTER_BLOCKS.find((f) => f.id === altId);
      if (altDef) p2Def = altDef;
    }
    const ringSpec = STAGE_RINGS.find((r) => r.id === rec.stageRingId) ?? STAGE_RINGS[0];
    this.viewer.displayFighterArena(
      this.romSet,
      this.catalog,
      p1Def,
      this.getPalette(p1Def.defaultPaletteId),
      p2Def,
      this.getPalette(p2Def.defaultPaletteId),
      ringSpec.ringIds,
      this.getPalette('vf1-arcade'),
      false,
      ringSpec.id
    );
    this.viewer.setPlayMode(true);
    this.viewer.setStageRingScale(ringSizeToVisualScale(this.ringSizeMode));
    this.combat.startEndingReplayClip(rec.clip, rec.p1Name, rec.p2Name, rec.p1Id, rec.p2Id);
    const stageLbl = rec.stageNum >= 9 ? 'BONUS STAGE' : `STAGE ${rec.stageNum}`;
    this.el('ending-stage-tag').textContent = `${stageLbl} REPLAY — ${rec.p1Name} VS ${rec.p2Name}`;
  }

  private finishArcadeEnding(): void {
    this.endingActive = false;
    this.endingInFinale = false;
    this.endingFinaleTicks = 0;
    this.arcadeModeActive = false;
    this.el('ending-overlay').classList.remove('visible');
    this.el('ending-finale-box').classList.remove('visible');
    this.el('viewport-wrap').classList.remove('ending-mode');

    // Exact V60 0xFE3782..0xFE37A1: If player's clear time qualifies for Top 18, enter authentic 1993 VF1 Name Entry!
    const pending = this.pendingArcadeClear;
    this.pendingArcadeClear = null;
    if (pending) {
      const rankIdx = computeRankingInsertionIndex(this.clearRanking, pending.timeMs, pending.stagesCleared);
      if (rankIdx >= 0) {
        this.startNameEntry(rankIdx, pending);
        return;
      }
    }
    this.startAttractDemo(false);
  }

  private startNameEntry(
    rankIdx: number,
    pending: { fighter: string; timeMs: number; stagesCleared: number }
  ): void {
    this.nameEntry.start(
      rankIdx,
      pending.fighter,
      pending.timeMs,
      formatClearTime(pending.timeMs),
      pending.stagesCleared
    );
    this.nameEntryPadCooldown = 16;
    this.el('viewport-wrap').classList.add('name-entry-mode');
    this.el('name-entry-overlay').classList.add('visible');
    this.el('name-entry-touch-bar').classList.remove('hidden');

    // Exact V60 0xFF77F1 (#AE100B): Play authentic ROM BGM #11 (Name Entry)!
    if (this.playBgmEnabled && !this.audioUserMuted) {
      const ctx = this.audio.getContext();
      if (ctx && ctx.state === 'running') {
        const neTrack = this.bgm.tracks.find((t) => t.slotId === 11) ?? this.bgm.tracks[0];
        if (neTrack) this.bgm.playTrack(neTrack.slotId, ctx, true);
      }
    }

    const canvas = document.getElementById('name-entry-canvas') as HTMLCanvasElement | null;
    if (canvas && this.romFont) {
      this.romFont.drawNameEntryScreenToCanvas(canvas, this.nameEntry.getRenderState());
    }
  }

  private handleNameEntryMove(delta: number): void {
    if (this.nameEntry.phase !== 'entry') return;
    this.nameEntry.moveWheel(delta);
    this.playCombatSfx({ kind: 'whoosh', fighterId: this.p1FighterId, whooshTier: 'light' });
  }

  private handleNameEntryConfirm(): void {
    const res = this.nameEntry.confirm();
    if (res === 'char') {
      this.playCombatSfx({ kind: 'guard' });
    } else if (res === 'bs') {
      this.playCombatSfx({ kind: 'whoosh', fighterId: this.p1FighterId, whooshTier: 'light' });
    } else if (res === 'committed') {
      this.commitNameEntryAndShowRanking();
    } else if (res === 'skip_ranking') {
      this.finishNameEntry();
    }
  }

  private commitNameEntryAndShowRanking(): void {
    this.recordClearTime(
      this.nameEntry.fighter,
      this.nameEntry.timeMs,
      this.nameEntry.stagesCleared,
      this.nameEntry.committedName
    );
    this.playCombatSfx({ kind: 'coin' });
    this.el('name-entry-touch-bar').classList.add('hidden');
    // Exact V60 0xFE383D..0xFE38E1: Display the 6-row Ranking page containing the newly registered record!
    const canvas = document.getElementById('name-entry-canvas') as HTMLCanvasElement | null;
    if (canvas && this.romFont) {
      const all = this.clearRanking.length >= 18 ? this.clearRanking : DEFAULT_CLEAR_RANKING;
      const p = Math.max(0, Math.min(2, this.nameEntry.pageIdx));
      const startIdx = p * 6;
      const pageRows = all.slice(startIdx, startIdx + 6).map((r, i) => ({
        rank: startIdx + i + 1,
        name: r.name || 'YOU',
        timeStr: formatClearTime(r.timeMs),
        fighter: r.fighter,
        highlight: !!r.isPlayer,
      }));
      this.romFont.drawRankingPageToCanvas(canvas, pageRows);
    }
  }

  private finishNameEntry(): void {
    this.nameEntry.stop();
    this.el('name-entry-overlay').classList.remove('visible');
    this.el('name-entry-touch-bar').classList.remove('hidden');
    this.el('viewport-wrap').classList.remove('name-entry-mode');
    this.startAttractDemo(false);
  }

  private resolveArcadeStageDifficulty(stageIdx: number): CpuDifficulty {
    switch (this.arcadeCpuLevel) {
      case 'very_easy':
        return stageIdx >= 7 ? 'easy' : 'very_easy';
      case 'easy':
        return stageIdx >= 8 ? 'normal' : stageIdx >= 5 ? 'easy' : 'very_easy';
      case 'normal':
        return stageIdx >= 6 ? 'hard' : stageIdx >= 2 ? 'normal' : 'easy';
      case 'hard':
        return stageIdx >= 4 ? 'very_hard' : 'hard';
      case 'very_hard':
        return 'very_hard';
    }
  }

  private startArcadeStage(stageIdx: number): void {
    this.victoryFanfareActive = false;
    this.arcadeStageIdx = Math.max(0, Math.min(ARCADE_STAGE_LADDER.length - 1, stageIdx));
    const oppBase = ARCADE_STAGE_LADDER[this.arcadeStageIdx];
    const oppId = oppBase === this.p1FighterId ? `${oppBase}-2p` : oppBase;
    this.p2FighterId = oppId;
    this.stageRingId = oppBase;
    const ringSpec = STAGE_RINGS.find((r) => r.id === oppBase) ?? STAGE_RINGS[0];
    this.selectedBgmSlot = ringSpec.bgmSlot;
    this.cpuDifficulty = this.resolveArcadeStageDifficulty(this.arcadeStageIdx);

    this.el<HTMLSelectElement>('play-p2-select').value = oppId;
    this.el<HTMLSelectElement>('p2-fighter-select').value = oppId;
    this.el<HTMLSelectElement>('play-ring-select').value = oppBase;
    this.el<HTMLSelectElement>('stage-ring-select').value = oppBase;
    this.el<HTMLSelectElement>('play-diff-select').value = this.cpuDifficulty;
    const bgmSel = this.el<HTMLSelectElement>('play-bgm-select');
    if (Array.from(bgmSel.options).some((o) => Number(o.value) === ringSpec.bgmSlot)) {
      bgmSel.value = String(ringSpec.bgmSlot);
    }
    this.enterPlayMode(true);
    this.startPlayBgmIfReady();
  }

  private enterDebugMode(): void {
    this.attractDemo.stop();
    this.charSelectActive = false;
    this.charSelectConfirmed = false;
    this.charSelectUse2PColor = false;
    this.charSelectConfirmed2P = false;
    this.charSelectUpKeyHeld = false;
    this.arcadeModeActive = false;
    this.endingActive = false;
    this.nameEntry.stop();
    this.pendingArcadeClear = null;
    this.viewer.setCharSelectView(false);
    this.combat.p1.directRomMotion = undefined;
    this.combat.p2.directRomMotion = undefined;
    this.el('viewport-wrap').classList.remove('attract-mode', 'attract-solo', 'attract-ranking-bg', 'char-select-mode', 'ending-mode', 'name-entry-mode');
    this.el('attract-overlay').classList.remove('visible');
    this.el('attract-full-logo').classList.remove('visible');
    this.el('attract-ranking-overlay').classList.remove('visible');
    this.el('ending-overlay').classList.remove('visible');
    this.el('name-entry-overlay').classList.remove('visible');
    this.el('hud-arcade-footer').classList.remove('visible');
    this.el('hud-vs-score').classList.remove('visible');
    this.lastVsScoreKey = '';
    this.closeVersusSetupModal();
    this.el('char-select-overlay').classList.remove('visible');
    this.selectedBgmSlot = this.attractSavedBgmSlot;
    this.updateArcadeDebugButtonLabel();
    this.enterPlayMode(true);
  }

  private loadAttractScene(swap: {
    p1Id: string;
    p2Id: string;
    stageRingId: string;
    hideP2: boolean;
    startDemoBout: boolean;
  }): void {
    if (!this.romSet || !this.catalog) return;
    const p1Def = VF1_FIGHTER_BLOCKS.find((f) => f.id === swap.p1Id) ?? VF1_FIGHTER_BLOCKS[0];
    const p2Def = VF1_FIGHTER_BLOCKS.find((f) => f.id === swap.p2Id) ?? VF1_FIGHTER_BLOCKS[7];
    const ringSpec = STAGE_RINGS.find((r) => r.id === swap.stageRingId) ?? STAGE_RINGS[0];
    this.viewer.displayFighterArena(
      this.romSet,
      this.catalog,
      p1Def,
      this.getPalette(p1Def.defaultPaletteId),
      p2Def,
      this.getPalette(p2Def.defaultPaletteId),
      ringSpec.ringIds,
      this.getPalette('vf1-arcade'),
      false,
      ringSpec.id
    );
    this.viewer.setPlayMode(true);
    this.viewer.setStageRingScale(ringSizeToVisualScale(this.ringSizeMode));
    this.combat.setRingSizeMode(this.ringSizeMode, ringSpec.ringIds !== null);
    this.combat.setDifficulty('hard');
    if (swap.startDemoBout) {
      // Act 2/3 Play Demo & Ranking background bout is SILENT (no BGM, no FIGHT!/announcer voices, no fanfare!)
      this.victoryFanfareActive = false;
      this.bgm.stop();
      this.combat.resetMatch(
        this.shortFighterName(p1Def.id),
        this.shortFighterName(p2Def.id),
        p1Def.id,
        p2Def.id
      );
      // Flush queued roundStart ("FIGHT!") SFX from resetMatch so Play Demo NEVER shouts "FIGHT!" on start!
      this.combat.consumeSfx();
      this.combat.phase = 'fighting';
      this.combat.phaseFrame = 0;
      this.combat.bannerTitle = '';
      this.combat.bannerSub = '';
      this.el('viewport-wrap').classList.remove('attract-solo');
    } else {
      this.el('viewport-wrap').classList.add('attract-solo');
    }
  }

  private renderAttractUi(ui: {
    showTitle: boolean;
    showFullTitleLogo: boolean;
    showOpeningSegaLogo: boolean;
    showRankingScreen: boolean;
    rankingPageIdx: number;
    showAm2Logo: boolean;
    profileName: string;
    profileStyle: string;
    profileCountry: string;
    showDemoBadge: boolean;
  }): void {
    const key = [
      ui.showTitle ? 1 : 0,
      ui.showFullTitleLogo ? 1 : 0,
      ui.showOpeningSegaLogo ? 1 : 0,
      ui.showRankingScreen ? 1 : 0,
      ui.rankingPageIdx,
      ui.showAm2Logo ? 1 : 0,
      ui.profileName,
      ui.showDemoBadge ? 1 : 0,
    ].join('|');
    if (key === this.lastAttractUiKey) return;
    this.lastAttractUiKey = key;
    this.el('attract-title-box').classList.toggle('visible', ui.showTitle && !ui.showFullTitleLogo);
    this.el('attract-full-logo').classList.toggle('visible', ui.showFullTitleLogo);
    this.el('attract-ranking-overlay').classList.toggle('visible', ui.showRankingScreen);
    this.el('viewport-wrap').classList.toggle('attract-ranking-bg', ui.showRankingScreen);
    if (ui.showRankingScreen) {
      this.renderRankingTable(ui.rankingPageIdx);
    }
    this.el('attract-sega-logo').classList.toggle(
      'visible',
      ui.showOpeningSegaLogo && !!this.romOpeningSegaLogoUrl
    );
    this.el('attract-am2-logo').classList.toggle(
      'visible',
      ui.showAm2Logo && !!this.romAm2LogoUrl
    );
    const profBox = this.el('attract-profile-box');
    profBox.classList.toggle('visible', ui.profileName.length > 0 && !ui.showFullTitleLogo && !ui.showRankingScreen);
    if (ui.profileName.length > 0) {
      this.el('attract-prof-name').textContent = ui.profileName;
      this.el('attract-prof-style').textContent = ui.profileStyle;
      this.el('attract-prof-country').textContent = ui.profileCountry;
    }
    this.el('attract-demo-badge').classList.toggle('visible', ui.showDemoBadge);
  }

  private exitPlayMode(): void {
    if (this.attractDemo.active || this.charSelectActive || this.arcadeModeActive || this.endingActive || this.nameEntry.active) {
      this.attractDemo.stop();
      this.charSelectActive = false;
      this.charSelectConfirmed = false;
      this.arcadeModeActive = false;
      this.endingActive = false;
      this.nameEntry.stop();
      this.pendingArcadeClear = null;
      this.viewer.setCharSelectView(false);
      this.el('viewport-wrap').classList.remove('attract-mode', 'attract-solo', 'attract-ranking-bg', 'char-select-mode', 'ending-mode', 'name-entry-mode');
      this.el('attract-overlay').classList.remove('visible');
      this.el('attract-full-logo').classList.remove('visible');
      this.el('attract-ranking-overlay').classList.remove('visible');
      this.el('ending-overlay').classList.remove('visible');
      this.el('name-entry-overlay').classList.remove('visible');
      this.el('hud-arcade-footer').classList.remove('visible');
    this.el('hud-vs-score').classList.remove('visible');
    this.lastVsScoreKey = '';
    this.closeVersusSetupModal();
      this.el('char-select-overlay').classList.remove('visible');
      this.updateArcadeDebugButtonLabel();
    }
    this.isPlayMode = false;
    this.el('hud-vs-score').classList.remove('visible');
    this.lastVsScoreKey = '';
    this.closeVersusSetupModal();
    this.el('hud-match-end-actions').classList.remove('visible');
    this.matchEndWasVisible = false;
    this.moveTester.stopAuto();
    this.bgm.stop();
    this.input.setEnabled(false);
    this.el('viewport-wrap').classList.remove('playing');
    this.el('app-layout').classList.remove('fullscreen-play');
    this.el('hud-bottom').style.display = 'flex';
    this.viewer.setPlayMode(false);
    this.viewer.triggerResize();
    this.updateAudioPillUi();
  }

  private togglePauseState(fromRemote = false): void {
    this.isPaused = !this.isPaused;
    this.viewer.setPlayPaused(this.isPaused);
    this.el('viewport-wrap').classList.toggle('play-paused', this.isPaused);
    if (this.isPaused) {
      this.bgm.pause();
    } else {
      this.bgm.resume(this.audio.getContext());
    }
    const pBtn = document.getElementById('btn-hud-pause');
    if (pBtn) {
      pBtn.textContent = this.isPaused ? '▶' : '⏸';
      pBtn.classList.toggle('paused', this.isPaused);
      pBtn.title = this.isPaused ? '再開' : '一時停止';
    }
    if (!fromRemote && this.netRole === 'host') {
      this.net.sendCtrl({ kind: 'pause_state', paused: this.isPaused });
    }
  }

  private updatePlayBottomHint(): void {
    const bar = this.el('hud-bottom');
    const wrap = this.el('viewport-wrap');
    // Hide bottom hint bar when physical controller is connected, when virtual pad is active, or when Bottom HUD is OFF!
    if (!this.showInputMonitor || this.connectedGamepadCount > 0 || this.showTouchPad) {
      bar.style.display = 'none';
      wrap.classList.add('no-bottom-hint');
      return;
    }
    bar.style.display = 'flex';
    wrap.classList.remove('no-bottom-hint');
    bar.textContent =
      this.cpuDifficulty === 'human'
        ? '1P: WASD + J(P)/K(K)/L(G) · 投げ: J+L / U · 2P: Arrows + N/M/, · 投げ: N+, / .'
        : 'Move: A/D/W/S · P: J · K: K · G: L · 投げ: P+G (J+L / U) · ↖+K: サマーソルト · ダウン攻撃: ↑+P / ↓+P';
  }

  private getVisibleMatchEndButtons(): HTMLButtonElement[] {
    const ids = ['btn-hud-rematch', 'btn-hud-rematch-char', 'btn-hud-yield-queue', 'btn-hud-exit-demo'];
    const out: HTMLButtonElement[] = [];
    for (const id of ids) {
      const btn = document.getElementById(id) as HTMLButtonElement | null;
      if (btn && btn.style.display !== 'none') out.push(btn);
    }
    return out;
  }

  private stepMatchEndFocus(delta: number): void {
    const btns = this.getVisibleMatchEndButtons();
    if (btns.length === 0) return;
    this.matchEndFocusIdx = (this.matchEndFocusIdx + delta + btns.length) % btns.length;
    this.syncMatchEndFocusUi();
  }

  private activateFocusedMatchEndButton(): void {
    const btns = this.getVisibleMatchEndButtons();
    const target = btns[this.matchEndFocusIdx] ?? btns[0];
    if (!target) return;
    if (target.id === 'btn-hud-rematch') this.triggerHudRematchFn?.();
    else if (target.id === 'btn-hud-rematch-char') this.triggerHudRematchCharFn?.();
    else if (target.id === 'btn-hud-yield-queue') this.triggerHudYieldQueueFn?.();
    else if (target.id === 'btn-hud-exit-demo') this.triggerHudExitDemoFn?.();
  }

  private syncMatchEndFocusUi(): void {
    const btns = this.getVisibleMatchEndButtons();
    if (this.matchEndFocusIdx >= btns.length) this.matchEndFocusIdx = 0;
    const allIds = ['btn-hud-rematch', 'btn-hud-rematch-char', 'btn-hud-yield-queue', 'btn-hud-exit-demo'];
    const focusedId = btns[this.matchEndFocusIdx]?.id ?? '';
    for (const id of allIds) {
      document.getElementById(id)?.classList.toggle('gp-focused', id === focusedId);
    }
  }

  private updateGamepadStatusUi(): void {
    const badge = document.getElementById('gp-status-badge');
    const summary = this.input.getConnectedGamepadSummary();
    if (badge) {
      if (summary.count > 0) {
        const tag =
          summary.count >= 2
            ? `🎮 ${summary.p1Label} / ${summary.p2Label} (x${summary.count})`
            : `🎮 ${summary.p1Label} 接続中`;
        badge.textContent = tag;
        badge.classList.add('connected');
      } else {
        badge.textContent = '未接続';
        badge.classList.remove('connected');
      }
    }
    const vsPadEl = document.getElementById('vs-local-pad-status');
    if (vsPadEl) {
      if (summary.count >= 2) {
        vsPadEl.textContent = `🎮 物理パッド2本接続中 — 1P: ${summary.p1Label} / 2P: ${summary.p2Label}（ローカル対戦OK!）`;
        vsPadEl.classList.add('ready');
      } else if (summary.count === 1) {
        vsPadEl.textContent = `🎮 1本接続中 (1P: ${summary.p1Label}) · 2Pは2本目パッドまたはキーボードで操作可`;
        vsPadEl.classList.remove('ready');
      } else {
        vsPadEl.textContent = '未接続（物理パッド2本接続 または キーボード1P/2Pでローカル対戦可）';
        vsPadEl.classList.remove('ready');
      }
    }
    this.updateVersusModeBadge();
  }

  private setGamepadCaptureAction(action: GamepadActionKey | null): void {
    if (action !== null && this.gamepadMacroCaptureTarget !== null) {
      this.gamepadMacroCaptureTarget = null;
    }
    this.gamepadCaptureAction = action;
    this.input.setUiCaptureMode(action !== null || this.gamepadMacroCaptureTarget !== null);
    document.querySelectorAll<HTMLButtonElement>('[data-gp-listen]').forEach((btn) => {
      const isMe = action !== null && btn.dataset.gpListen === action;
      btn.className = isMe ? 'btn btn-sm active-pose' : 'btn secondary btn-sm';
      btn.textContent = isMe ? '入力待ち…' : '割当';
    });
    this.syncGamepadMacroCaptureButtons();
    const hint = document.getElementById('gp-capture-hint');
    if (hint) {
      hint.textContent = action
        ? 'コントローラの割り当てたいボタンを押してください（もう一度「入力待ち…」を押すとキャンセル）。'
        : '各ボタンをプルダウン選択、または「割当」押下後にコントローラのボタンを押して変更できます（自動保存）。';
    }
  }

  private setGamepadMacroCaptureTarget(target: 'new' | string | null): void {
    if (target !== null && this.gamepadCaptureAction !== null) {
      this.gamepadCaptureAction = null;
      document.querySelectorAll<HTMLButtonElement>('[data-gp-listen]').forEach((btn) => {
        btn.className = 'btn secondary btn-sm';
        btn.textContent = '割当';
      });
    }
    this.gamepadMacroCaptureTarget = target;
    this.input.setUiCaptureMode(target !== null || this.gamepadCaptureAction !== null);
    this.syncGamepadMacroCaptureButtons();
    const hint = document.getElementById('gp-capture-hint');
    if (hint) {
      hint.textContent = target
        ? 'コマンドを割り当てる物理コントローラのボタンを押してください（再押下でキャンセル）。'
        : '各ボタンをプルダウン選択、または「割当」押下後にコントローラのボタンを押して変更できます（自動保存）。';
    }
  }

  private syncGamepadMacroCaptureButtons(): void {
    const newBtn = document.getElementById('btn-gp-macro-capture') as HTMLButtonElement | null;
    if (newBtn) {
      const isNew = this.gamepadMacroCaptureTarget === 'new';
      newBtn.className = isNew ? 'btn btn-sm active-pose gp-listen-btn' : 'btn secondary btn-sm gp-listen-btn';
      newBtn.textContent = isNew ? '入力待ち…' : '割当';
    }
    document.querySelectorAll<HTMLButtonElement>('[data-gp-macro-listen]').forEach((btn) => {
      const isMe = this.gamepadMacroCaptureTarget !== null && btn.dataset.gpMacroListen === this.gamepadMacroCaptureTarget;
      btn.className = isMe ? 'btn btn-sm active-pose gp-listen-btn' : 'btn secondary btn-sm gp-listen-btn';
      btn.textContent = isMe ? '待機…' : '割当';
    });
  }

  private renderGamepadCustomMacroList(): void {
    const listEl = document.getElementById('gp-macro-list');
    if (!listEl) return;
    const macros = this.input.getGamepadCustomMacros();
    if (macros.length === 0) {
      listEl.innerHTML =
        '<div class="vpad-custom-empty">任意コマンド割当なし（Y/△ や LB/L1、L3/R3 等に必殺技・コンボを割当可）</div>';
      return;
    }
    listEl.innerHTML = '';
    for (const m of macros) {
      const row = document.createElement('div');
      row.className = 'vpad-custom-row gp-macro-row';

      const btnSel = document.createElement('select');
      btnSel.className = 'vpad-ca-sel gp-macro-btn-sel';
      for (const optDef of GAMEPAD_BUTTON_OPTIONS) {
        const opt = document.createElement('option');
        opt.value = String(optDef.index);
        opt.textContent = optDef.label.split(' ')[0] + (optDef.index >= 0 ? `(${optDef.index})` : '');
        btnSel.appendChild(opt);
      }
      btnSel.value = String(m.buttonIdx);
      btnSel.title = '割り当てる物理ボタン';
      btnSel.addEventListener('change', () => {
        this.input.updateGamepadCustomMacro(m.id, { buttonIdx: Number(btnSel.value) });
      });

      const capBtn = document.createElement('button');
      capBtn.type = 'button';
      capBtn.className = 'btn secondary btn-sm gp-listen-btn';
      capBtn.dataset.gpMacroListen = m.id;
      capBtn.textContent = '割当';
      capBtn.addEventListener('click', () => {
        if (this.gamepadMacroCaptureTarget === m.id) {
          this.setGamepadMacroCaptureTarget(null);
        } else {
          this.setGamepadMacroCaptureTarget(m.id);
        }
      });

      const cmdIn = document.createElement('input');
      cmdIn.type = 'text';
      cmdIn.className = 'vpad-ca-input vpad-cmd-in';
      cmdIn.value = m.macro;
      cmdIn.title = 'コマンド入力順（例: →→+P / ←→→+P+K / ↘+K,K,K）';
      cmdIn.addEventListener('change', () => {
        this.input.updateGamepadCustomMacro(m.id, { macro: cmdIn.value });
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn secondary btn-sm vpad-del-btn';
      delBtn.textContent = '×';
      delBtn.title = 'この割当を削除';
      delBtn.addEventListener('click', () => {
        if (this.gamepadMacroCaptureTarget === m.id) this.setGamepadMacroCaptureTarget(null);
        this.input.removeGamepadCustomMacro(m.id);
        this.renderGamepadCustomMacroList();
      });

      row.append(btnSel, capBtn, cmdIn, delBtn);
      listEl.appendChild(row);
    }
    this.syncGamepadMacroCaptureButtons();
  }

  private syncGamepadMapUi(): void {
    const map = this.input.getGamepadMap();
    document.querySelectorAll<HTMLSelectElement>('[data-gp-select]').forEach((sel) => {
      const key = sel.dataset.gpSelect as GamepadActionKey;
      if (key in map) {
        sel.value = String(map[key]);
      }
    });
  }

  private renderGamepadMapEditor(): void {
    const grid = document.getElementById('gp-map-grid');
    if (!grid) return;
    const rows: Array<{ key: GamepadActionKey; label: string }> = [
      { key: 'g', label: 'G (ガード)' },
      { key: 'p', label: 'P (パンチ)' },
      { key: 'k', label: 'K (キック)' },
      { key: 'thr', label: 'P+G (投げ)' },
      { key: 'pk', label: 'P+K' },
      { key: 'kg', label: 'K+G' },
      { key: 'start', label: 'Start / ポーズ' },
    ];
    const map = this.input.getGamepadMap();
    grid.innerHTML = '';
    for (const r of rows) {
      const lbl = document.createElement('span');
      lbl.className = 'gp-map-lbl';
      lbl.textContent = r.label;

      const sel = document.createElement('select');
      sel.className = 'gp-map-sel';
      sel.dataset.gpSelect = r.key;
      for (const optDef of GAMEPAD_BUTTON_OPTIONS) {
        const opt = document.createElement('option');
        opt.value = String(optDef.index);
        opt.textContent = optDef.label;
        sel.appendChild(opt);
      }
      sel.value = String(map[r.key]);
      sel.addEventListener('change', () => {
        const nextIdx = Number(sel.value);
        this.input.setGamepadMap({ [r.key]: Number.isFinite(nextIdx) ? nextIdx : -1 });
        if (this.gamepadCaptureAction === r.key) {
          this.setGamepadCaptureAction(null);
        }
      });

      const listenBtn = document.createElement('button');
      listenBtn.type = 'button';
      listenBtn.className = 'btn secondary btn-sm gp-listen-btn';
      listenBtn.dataset.gpListen = r.key;
      listenBtn.textContent = '割当';
      listenBtn.addEventListener('click', () => {
        if (this.gamepadCaptureAction === r.key) {
          this.setGamepadCaptureAction(null);
        } else {
          this.setGamepadCaptureAction(r.key);
        }
      });

      grid.append(lbl, sel, listenBtn);
    }

    document.getElementById('btn-gp-reset')?.addEventListener('click', () => {
      this.setGamepadCaptureAction(null);
      this.setGamepadMacroCaptureTarget(null);
      this.input.resetGamepadMap();
      this.input.resetGamepadCustomMacros();
      this.syncGamepadMapUi();
      this.renderGamepadCustomMacroList();
    });

    // Populate physical-button selector & bind custom command macro editor for Gamepad
    const gpBtnSel = document.getElementById('gp-macro-btn-sel') as HTMLSelectElement | null;
    if (gpBtnSel) {
      gpBtnSel.innerHTML = '';
      for (const optDef of GAMEPAD_BUTTON_OPTIONS) {
        const opt = document.createElement('option');
        opt.value = String(optDef.index);
        opt.textContent = optDef.label;
        gpBtnSel.appendChild(opt);
      }
      gpBtnSel.value = '3'; // Default to free Y / △ (Btn 3)!
    }
    const gpPreset = document.getElementById('gp-macro-preset') as HTMLSelectElement | null;
    const gpCmdIn = document.getElementById('gp-macro-cmd') as HTMLInputElement | null;
    const gpLblIn = document.getElementById('gp-macro-label') as HTMLInputElement | null;
    gpPreset?.addEventListener('change', () => {
      const [cmd, shortLbl] = gpPreset.value.split('\t');
      if (cmd && gpCmdIn) gpCmdIn.value = cmd;
      if (shortLbl && gpLblIn) gpLblIn.value = shortLbl.slice(0, 8);
    });
    document.getElementById('btn-gp-macro-bs')?.addEventListener('click', () => {
      if (!gpCmdIn) return;
      gpCmdIn.value = gpCmdIn.value.slice(0, -1);
      gpCmdIn.focus();
    });
    document.getElementById('gp-macro-token-pad')?.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-gpmt]');
      if (!btn || !gpCmdIn) return;
      const tok = btn.dataset.gpmt || '';
      if (tok === 'CLR') {
        gpCmdIn.value = '';
      } else {
        gpCmdIn.value += tok;
      }
      if (gpLblIn && (!gpLblIn.value.trim() || gpLblIn.value === '→→+P')) {
        gpLblIn.value = gpCmdIn.value.replace(/\s+/g, '').slice(0, 8);
      }
    });
    document.getElementById('btn-gp-macro-capture')?.addEventListener('click', () => {
      if (this.gamepadMacroCaptureTarget === 'new') {
        this.setGamepadMacroCaptureTarget(null);
      } else {
        this.setGamepadMacroCaptureTarget('new');
      }
    });
    document.getElementById('btn-gp-macro-add')?.addEventListener('click', () => {
      if (!gpCmdIn || !gpBtnSel) return;
      const cmd = gpCmdIn.value.trim();
      if (!cmd) return;
      const btnIdx = Number(gpBtnSel.value);
      const lbl = gpLblIn?.value.trim() || cmd.replace(/\s+/g, '').slice(0, 8);
      const added = this.input.addGamepadCustomMacro(Number.isFinite(btnIdx) ? btnIdx : -1, cmd, lbl);
      if (added) {
        // Advance selector to next free physical button (3 -> 4 -> 8 -> 10 -> 11)
        const freeCycle = [3, 4, 8, 10, 11];
        const used = new Set(this.input.getGamepadCustomMacros().map((x) => x.buttonIdx));
        const nextFree = freeCycle.find((b) => !used.has(b));
        if (nextFree !== undefined) gpBtnSel.value = String(nextFree);
        this.renderGamepadCustomMacroList();
      }
    });

    this.renderGamepadCustomMacroList();
    this.updateGamepadStatusUi();
  }

  private renderMoveTesterList(): void {
    const listEl = this.el('mt-list');
    const sumEl = this.el('mt-summary');
    const cases = this.moveTester.cases;
    let autoPass = 0;
    let autoFail = 0;
    let manPass = 0;
    for (const c of cases) {
      const r = this.moveTester.results.get(c.id);
      if (r?.auto === 'pass') autoPass++;
      if (r?.auto === 'fail') autoFail++;
      if (r?.manual) manPass++;
    }
    const failTxt = autoFail > 0 ? ` · NG:${autoFail}` : '';
    sumEl.textContent = `自動: ${autoPass}/${cases.length} PASS${failTxt} · 手動: ${manPass}/${cases.length} OK`;

    listEl.innerHTML = '';
    for (const c of cases) {
      const r = this.moveTester.results.get(c.id) ?? { auto: 'idle', manual: false, detail: '' };
      const row = document.createElement('div');
      row.className = `mt-row${r.auto === 'running' ? ' running' : ''}`;

      const info = document.createElement('div');
      info.className = 'mt-info';
      const title = document.createElement('div');
      title.className = 'mt-name';
      title.textContent = c.name;
      const cmd = document.createElement('div');
      cmd.className = 'mt-cmd';
      cmd.textContent = r.detail ? `${c.command} · ${r.detail}` : c.command;
      info.append(title, cmd);

      const badges = document.createElement('div');
      badges.className = 'mt-badges';

      const bAuto = document.createElement('span');
      bAuto.className = `mt-pill ${r.auto}`;
      bAuto.textContent =
        r.auto === 'pass' ? '自動✓' : r.auto === 'fail' ? '自動NG' : r.auto === 'running' ? '実行中' : '自動-';

      const bMan = document.createElement('span');
      bMan.className = `mt-pill ${r.manual ? 'pass' : 'idle'}`;
      bMan.textContent = c.expectNoThrow ? '仕様' : r.manual ? '手動✓' : '手動-';

      const runBtn = document.createElement('button');
      runBtn.type = 'button';
      runBtn.className = 'btn secondary btn-sm mt-run-btn';
      runBtn.textContent = '▶';
      runBtn.title = `${c.name} を自動入力テスト`;
      runBtn.addEventListener('click', () => {
        if (!this.isPlayMode) return;
        // Preserve user's chosen Debug 2P stance/guard (e.g. crouch guard debug_guard_low) instead of resetting to standing!
        if (!(this.cpuDifficulty === 'dummy' || this.cpuDifficulty.startsWith('debug_'))) {
          this.cpuDifficulty = 'dummy';
          this.el<HTMLSelectElement>('play-diff-select').value = 'dummy';
          this.combat.setDifficulty('dummy');
        }
        this.input.setLocal2P(false);
        if (!this.showTouchPad) {
          this.showTouchPad = true;
          this.el<HTMLInputElement>('chk-touch-pad').checked = true;
          this.el('virtual-pad').classList.add('visible');
          this.el('btn-vpad-quick-edit').classList.add('visible');
          this.updatePlayBottomHint();
        }
        this.moveTester.runSingle(c.id, this.combat);
      });

      badges.append(bAuto, bMan, runBtn);
      row.append(info, badges);
      listEl.appendChild(row);
    }
  }

  private renderInputMonitorHud(inp: import('./game/combatEngine').FighterInput, facingRight: boolean): void {
    const hud = this.el('input-monitor-hud');
    if (!this.showInputMonitor) {
      hud.classList.add('hidden');
      return;
    }
    hud.classList.remove('hidden');
    const { arrow } = formatInputGlyphs(inp, facingRight);
    const pOn = inp.p || inp.pPressed;
    const kOn = inp.k || inp.kPressed;
    const gOn = inp.g || inp.gPressed;
    const mode = this.moveTester.isAutoRunning
      ? 'AUTO'
      : this.p1CpuEnabled
        ? '1P CPU'
        : 'MANUAL';
    const moveTxt = this.moveTester.isAutoRunning
      ? this.moveTester.activeAutoLabel
      : this.combat.p1.lastMoveLabel || this.combat.p1.state.toUpperCase();
    const key = `${mode}|${arrow}|${pOn ? 1 : 0}${kOn ? 1 : 0}${gOn ? 1 : 0}|${moveTxt}`;
    if (key === this.lastInputHudKey) return;
    this.lastInputHudKey = key;

    const modeEl = this.el('im-mode');
    modeEl.textContent = mode;
    modeEl.className = `im-badge ${this.moveTester.isAutoRunning || this.p1CpuEnabled ? 'auto' : 'manual'}`;
    this.el('im-arrow').textContent = arrow;
    this.el('im-btn-p').classList.toggle('lit', pOn);
    this.el('im-btn-k').classList.toggle('lit', kOn);
    this.el('im-btn-g').classList.toggle('lit', gOn);
    this.el('im-move').textContent = moveTxt;
  }

  private startRandomSpectateBout(): void {
    this.victoryFanfareActive = false;
    const baseKey = (id: string) => {
      const s = id.replace(/-2p$/, '');
      return s.startsWith('akira') ? 'akira' : s;
    };
    const fighters = VF1_FIGHTER_BLOCKS;
    const p1Def = fighters[Math.floor(Math.random() * fighters.length)];
    const p2Candidates = fighters.filter((f) => baseKey(f.id) !== baseKey(p1Def.id));
    const p2Pool = p2Candidates.length > 0 ? p2Candidates : fighters;
    const p2Def = p2Pool[Math.floor(Math.random() * p2Pool.length)];

    const playableStages = STAGE_RINGS.filter((r) => r.ringIds !== null);
    const stagePool = playableStages.length > 0 ? playableStages : STAGE_RINGS;
    const otherStages = stagePool.filter((r) => r.id !== this.stageRingId);
    const stageCandidates = otherStages.length > 0 ? otherStages : stagePool;
    const ringSpec = stageCandidates[Math.floor(Math.random() * stageCandidates.length)];

    this.p1FighterId = p1Def.id;
    this.p2FighterId = p2Def.id;
    this.stageRingId = ringSpec.id;
    this.selectedBgmSlot = ringSpec.bgmSlot;

    this.el<HTMLSelectElement>('play-p1-select').value = p1Def.id;
    this.el<HTMLSelectElement>('play-p2-select').value = p2Def.id;
    this.el<HTMLSelectElement>('p1-fighter-select').value = p1Def.id;
    this.el<HTMLSelectElement>('p2-fighter-select').value = p2Def.id;
    this.el<HTMLSelectElement>('play-ring-select').value = ringSpec.id;
    this.el<HTMLSelectElement>('stage-ring-select').value = ringSpec.id;
    const bgmSel = this.el<HTMLSelectElement>('play-bgm-select');
    if (Array.from(bgmSel.options).some((o) => Number(o.value) === ringSpec.bgmSlot)) {
      bgmSel.value = String(ringSpec.bgmSlot);
    }

    this.p1CpuEnabled = true;
    this.el<HTMLSelectElement>('play-p1-mode-select').value = 'cpu';
    this.enterPlayMode(true);
    this.startPlayBgmIfReady();
  }

  private renderArcadeHud(snap: MatchHudSnapshot): void {
    const isArcadeGameOver =
      this.arcadeModeActive &&
      snap.phase === 'match_end' &&
      snap.p1.wins < snap.p2.wins &&
      this.arcadeStageIdx < ARCADE_STAGE_LADDER.length - 1;
    const isArcadeAutoAdvancing =
      this.arcadeModeActive &&
      snap.phase === 'match_end' &&
      (snap.p1.wins >= snap.p2.wins || this.arcadeStageIdx >= ARCADE_STAGE_LADDER.length - 1);
    // Always keep top-level REMATCH / キャラ変更 / 対戦待ち観戦 / 終了してデモへ overlay synchronized outside the HUD cache key!
    const isVsSession = this.isVersusSessionActive();
    const myOnlineSlot = this.getMyActivePlayerSlot();
    const pendingTurnActive = !!(this.netRole === 'host' ? this.hostPendingTurnPeerId : this.netPendingTurnPeerId);
    const showEndChoices =
      snap.phase === 'match_end' &&
      !isArcadeAutoAdvancing &&
      !this.endingActive &&
      !this.spectateMode &&
      !this.turnModalOpen &&
      !pendingTurnActive &&
      !this.netAwaitingTurnStart &&
      (this.netRole === 'offline' || myOnlineSlot !== 0) &&
      !this.attractDemo.active &&
      !this.charSelectActive;

    // Fast-path Authentic 1993 VF1 ROM Arcade Bottom Footer (STRICTLY hidden during 2P Versus / Online / Spectate!)
    const showArcFooter =
      this.arcadeModeActive &&
      !isVsSession &&
      !this.endingActive &&
      !this.attractDemo.active &&
      !this.charSelectActive;
    const arcFooterEl = this.el('hud-arcade-footer');
    const arcTimeStr = showArcFooter ? formatClearTime(this.getArcadeElapsedMs()) : '';
    const arcStageNum = this.arcadeStageIdx + 1;
    const arcFooterKey = showArcFooter ? `${arcStageNum}|${arcTimeStr}` : 'OFF';
    if (arcFooterKey !== this.lastArcadeFooterKey) {
      const prevStage = this.lastArcadeFooterKey.split('|')[0];
      this.lastArcadeFooterKey = arcFooterKey;
      arcFooterEl.classList.toggle('visible', showArcFooter);
      if (showArcFooter && this.romFont) {
        if (prevStage !== String(arcStageNum)) {
          this.romFont.drawArcadeStageBadgeToCanvas(
            this.el<HTMLCanvasElement>('hud-arcade-stage-canvas'),
            arcStageNum
          );
        }
        this.romFont.drawToCanvas(
          this.el<HTMLCanvasElement>('hud-arcade-time-canvas'),
          [arcTimeStr],
          'yellow'
        );
      }
    }

    // Fast-path 2P Versus / Online / Spectator Bottom-Center Win Tally + Streak (NO Round or Elapsed Time!)
    const showVsScore =
      isVsSession &&
      !this.endingActive &&
      !this.attractDemo.active &&
      !this.charSelectActive;
    const netTagText =
      this.netRole !== 'offline'
        ? this.formatOnlineHudTag()
        : '';
    const p1ScoreLabel =
      this.p1PlayerName.trim() || (this.netRole === 'offline' && isVsSession ? '名無し1' : snap.p1.name);
    const p2ScoreLabel =
      this.p2PlayerName.trim() || (this.netRole === 'offline' && isVsSession ? '名無し2' : snap.p2.name);
    const vsScoreKey = showVsScore
      ? `${p1ScoreLabel}|${p2ScoreLabel}|${this.vsWinsP1}|${this.vsWinsP2}|${this.vsStreakP1}|${this.vsStreakP2}|${netTagText}`
      : 'OFF';
    if (vsScoreKey !== this.lastVsScoreKey) {
      this.lastVsScoreKey = vsScoreKey;
      const vsEl = this.el('hud-vs-score');
      vsEl.classList.toggle('visible', showVsScore);
      if (showVsScore) {
        this.el('hud-vs-p1-name').textContent = p1ScoreLabel;
        this.el('hud-vs-p2-name').textContent = p2ScoreLabel;
        this.el('hud-vs-p1-wins').textContent = String(this.vsWinsP1);
        this.el('hud-vs-p2-wins').textContent = String(this.vsWinsP2);
        const s1El = this.el('hud-vs-p1-streak');
        const s2El = this.el('hud-vs-p2-streak');
        s1El.textContent = this.vsStreakP1 >= 1 ? `🔥${this.vsStreakP1}連勝` : '';
        s1El.style.display = this.vsStreakP1 >= 1 ? '' : 'none';
        s2El.textContent = this.vsStreakP2 >= 1 ? `🔥${this.vsStreakP2}連勝` : '';
        s2El.style.display = this.vsStreakP2 >= 1 ? '' : 'none';
        const tagEl = this.el('hud-vs-net-tag');
        tagEl.textContent = netTagText;
        tagEl.style.display = netTagText ? '' : 'none';
      }
    }

    const hostBadgeEl = document.getElementById('hud-room-host-badge');
    if (hostBadgeEl) {
      hostBadgeEl.style.display = this.netRole === 'host' ? '' : 'none';
    }

    // Bottom-Right Online Spectator Overlay:
    //  - Watching (spectator or queued): shows "👁 観戦中" (+ queue position if waiting!)
    //  - Active Player (1P or 2P): shows compact list of currently spectating player names!
    this.renderOnlineSpectatorOverlay();

    if (showEndChoices) {
      const isMySlotLoser =
        (myOnlineSlot === 1 && snap.p1.wins < snap.p2.wins) ||
        (myOnlineSlot === 2 && snap.p2.wins < snap.p1.wins);
      const showYieldBtn =
        this.netRole !== 'offline' &&
        myOnlineSlot !== 0 &&
        isMySlotLoser &&
        this.netQueueList.length > 0;
      const showCharRematchBtn = !this.arcadeModeActive;
      const showExitDemoBtn = this.netRole !== 'host';
      this.el('btn-hud-yield-queue').style.display = showYieldBtn ? '' : 'none';
      this.el('btn-hud-rematch-char').style.display = showCharRematchBtn ? '' : 'none';
      this.el('btn-hud-exit-demo').style.display = showExitDemoBtn ? '' : 'none';

      // Mutual online rematch status: BOTH active players must choose REMATCH or キャラ変更再戦!
      const statusEl = this.el('hud-match-end-status');
      const rematchBtn = this.el<HTMLButtonElement>('btn-hud-rematch');
      if (this.netRole !== 'offline') {
        const myPeerId = this.getMyOnlinePeerId();
        const oppPeerId = myOnlineSlot === 1 ? this.activeP2PeerId : this.activeP1PeerId;
        const iAmReady = !!myPeerId && this.netRematchReadyPeers.includes(myPeerId);
        const oppIsReady = !!oppPeerId && this.netRematchReadyPeers.includes(oppPeerId);
        rematchBtn.textContent = iAmReady ? '✓ 再戦OK (相手待ち…)' : '▶ REMATCH';
        rematchBtn.disabled = iAmReady;
        if (iAmReady && !oppIsReady) {
          statusEl.textContent = '⏳ 相手の選択を待っています…（両者が選ぶと再戦開始）';
          statusEl.className = 'vf-match-end-status waiting';
          statusEl.style.display = '';
        } else if (!iAmReady && oppIsReady) {
          statusEl.textContent = '⚡ 相手が再戦を希望しています！';
          statusEl.className = 'vf-match-end-status prompt';
          statusEl.style.display = '';
        } else {
          statusEl.textContent = '';
          statusEl.style.display = 'none';
        }
      } else {
        rematchBtn.textContent = '▶ REMATCH';
        rematchBtn.disabled = false;
        statusEl.textContent = '';
        statusEl.style.display = 'none';
      }
    }
    if (showEndChoices !== this.matchEndWasVisible) {
      if (showEndChoices) {
        this.matchEndFocusIdx = 0;
        this.uiNavCooldownFrames = 18;
        this.syncMatchEndFocusUi();
      }
      this.matchEndWasVisible = showEndChoices;
      this.el('hud-match-end-actions').classList.toggle('visible', showEndChoices);
    }

    const isInfTimer = this.moveTester.isAutoRunning || !!snap.timerUnlimited;
    // Fast-path 60Hz timer update (isolated from HP/names/banners so centisecond ticks do ZERO extra DOM work!)
    // Renders authentic 1993 VF1 V60 ROM bitmap digits (0x1C069D + 0x1C068F + 0x1C06E3) when ROM is loaded!
    const hasRomTimer = !!this.romFont && !isInfTimer;
    const timerKey = isInfTimer ? 'INF' : `${hasRomTimer ? 'R' : 'T'}:${snap.timerSec}:${snap.timerCentis}`;
    if (timerKey !== this.lastHudTimerKey) {
      this.lastHudTimerKey = timerKey;
      const timerEl = this.el('hud-timer');
      const timerCanvas = document.getElementById('hud-timer-canvas') as HTMLCanvasElement | null;
      const secEl = this.el('hud-timer-sec');
      const csWrap = this.el('hud-timer-cs-wrap');
      const csEl = this.el('hud-timer-cs');
      if (hasRomTimer && timerCanvas && this.romFont!.drawRoundTimerToCanvas(timerCanvas, snap.timerSec, snap.timerCentis)) {
        timerCanvas.style.display = 'block';
        secEl.style.display = 'none';
        csWrap.style.display = 'none';
      } else {
        if (timerCanvas) timerCanvas.style.display = 'none';
        secEl.style.display = '';
        if (isInfTimer) {
          secEl.textContent = '∞';
          csWrap.style.display = 'none';
        } else {
          secEl.textContent = String(snap.timerSec).padStart(2, '0');
          csEl.textContent = String(snap.timerCentis).padStart(2, '0');
          csWrap.style.display = '';
        }
      }
      timerEl.classList.toggle('low', !isInfTimer && snap.timerSec <= 9);
    }

    const p1Pct = Math.max(0, Math.min(100, (snap.p1.hp / snap.p1.maxHp) * 100));
    const p1Trail = Math.max(0, Math.min(100, (snap.p1.trailHp / snap.p1.maxHp) * 100));
    const p2Pct = Math.max(0, Math.min(100, (snap.p2.hp / snap.p2.maxHp) * 100));
    const p2Trail = Math.max(0, Math.min(100, (snap.p2.trailHp / snap.p2.maxHp) * 100));

    const key = [
      p1Pct.toFixed(1),
      p1Trail.toFixed(1),
      p2Pct.toFixed(1),
      p2Trail.toFixed(1),
      snap.p1.wins,
      snap.p2.wins,
      snap.roundsToWin,
      snap.roundNumber,
      snap.bannerTitle,
      snap.bannerSub,
      snap.calloutP1,
      snap.calloutP2,
      snap.p1.lastMove,
      snap.p2.lastMove,
      snap.phase,
      snap.isReplay ? 1 : 0,
      this.showTopMoveHud ? 1 : 0,
      this.arcadeModeActive ? 1 : 0,
      this.arcadeStageIdx,
      this.spectateMode ? 1 : 0,
      isVsSession ? this.p1PlayerName : '',
      isVsSession ? this.p2PlayerName : '',
    ].join('|');
    if (key === this.lastHudKey) return;
    this.lastHudKey = key;

    this.el('hud-p1-name').textContent = snap.p1.name;
    this.el('hud-p2-name').textContent = snap.p2.name;
    const p1PlEl = this.el('hud-p1-player');
    const p2PlEl = this.el('hud-p2-player');
    const p1Pl = isVsSession ? (this.p1PlayerName.trim() || '名無し1') : '';
    const p2Pl = isVsSession ? (this.p2PlayerName.trim() || '名無し2') : '';
    p1PlEl.textContent = p1Pl;
    p1PlEl.style.display = p1Pl ? '' : 'none';
    p2PlEl.textContent = p2Pl;
    p2PlEl.style.display = p2Pl ? '' : 'none';

    const p1Fill = this.el('hud-p1-fill');
    p1Fill.style.width = `${p1Pct}%`;
    p1Fill.classList.toggle('danger', p1Pct < 25);
    this.el('hud-p1-trail').style.width = `${p1Trail}%`;

    const p2Fill = this.el('hud-p2-fill');
    p2Fill.style.width = `${p2Pct}%`;
    p2Fill.classList.toggle('danger', p2Pct < 25);
    this.el('hud-p2-trail').style.width = `${p2Trail}%`;

    const maxPips = Math.max(1, Math.min(5, snap.roundsToWin || 2));
    for (let pi = 0; pi < 5; pi++) {
      const p1Pip = this.el(`hud-p1-pip-${pi}`);
      const p2Pip = this.el(`hud-p2-pip-${pi}`);
      p1Pip.style.display = pi < maxPips ? '' : 'none';
      p2Pip.style.display = pi < maxPips ? '' : 'none';
      p1Pip.classList.toggle('won', snap.p1.wins >= pi + 1);
      p2Pip.classList.toggle('won', snap.p2.wins >= pi + 1);
    }

    this.el('hud-replay-badge').classList.toggle('visible', snap.isReplay);

    this.el('hud-p1-move').textContent = this.showTopMoveHud ? snap.p1.lastMove : '';
    this.el('hud-p2-move').textContent = this.showTopMoveHud ? snap.p2.lastMove : '';
    this.el('hud-p1-callout').textContent = this.showTopMoveHud ? snap.calloutP1 : '';
    this.el('hud-p2-callout').textContent = this.showTopMoveHud ? snap.calloutP2 : '';

    const banner = this.el('hud-banner');
    const fallbackTitle = isArcadeGameOver
      ? 'GAME OVER'
      : snap.bannerTitle || (snap.phase === 'match_end' ? `${snap.p1.wins >= snap.p2.wins ? snap.p1.name : snap.p2.name} WINS` : '');
    const showBanner = fallbackTitle.length > 0 && !snap.isReplay;
    banner.classList.toggle('visible', showBanner);
    if (showBanner) {
      const displayTitle = fallbackTitle;
      const lines = snap.bannerSub ? [displayTitle, snap.bannerSub] : [displayTitle];
      const bannerCanvas = this.el<HTMLCanvasElement>('hud-banner-canvas');

      // Map combat banner state -> exact 1993 VF1 V60 Pack 1 tilemap artwork (0x1Cxxxx) & 496x384 vertical slot!
      let calloutKind: Vf1CalloutKind | null = null;
      let posClass: 'pos-set' | 'pos-center' | 'pos-bottom' = 'pos-center';
      let sizeClass: 'callout-set' | 'callout-set-ready' | 'callout-56' | 'callout-48' = 'callout-56';

      if (displayTitle.startsWith('SET ')) {
        calloutKind = snap.bannerSub === 'READY' ? 'set_ready' : 'set';
        posClass = 'pos-set';
        sizeClass = calloutKind === 'set_ready' ? 'callout-set-ready' : 'callout-set';
      } else if (displayTitle === 'K.O.' || displayTitle === 'EXCELLENT') {
        calloutKind = 'ko';
        posClass = 'pos-center';
        sizeClass = 'callout-56';
      } else if (displayTitle === 'RING OUT') {
        calloutKind = 'ringout';
        posClass = 'pos-center';
        sizeClass = 'callout-56';
      } else if (displayTitle === 'TIME OVER') {
        calloutKind = 'timeover';
        posClass = 'pos-center';
        sizeClass = 'callout-56';
      } else if (displayTitle === 'DRAW') {
        calloutKind = 'draw';
        posClass = 'pos-center';
        sizeClass = 'callout-56';
      } else if (displayTitle === 'GAME OVER') {
        calloutKind = 'gameover';
        posClass = 'pos-bottom';
        sizeClass = 'callout-48';
      } else if (displayTitle.endsWith('WINS')) {
        // Exact V60 0xFF93DE..0xFF942F: Arcade 1P loss displays YOU LOSE (#1C1B03) with BGM #08; win displays WINNER (#1C18FF) with BGM #07!
        const isArcadeDefeatBanner =
          this.arcadeModeActive && snap.p2.wins >= 2 && snap.p1.wins < snap.p2.wins;
        calloutKind = isArcadeDefeatBanner ? 'youlose' : 'winner';
        posClass = 'pos-bottom';
        sizeClass = 'callout-56';
      }

      banner.classList.toggle('pos-set', posClass === 'pos-set');
      banner.classList.toggle('pos-center', posClass === 'pos-center');
      banner.classList.toggle('pos-bottom', posClass === 'pos-bottom');

      const drewCallout =
        this.romFont && calloutKind !== null
          ? this.romFont.drawCalloutToCanvas(bannerCanvas, calloutKind, snap.roundNumber)
          : false;

      if (drewCallout) {
        bannerCanvas.classList.toggle('callout-set', sizeClass === 'callout-set');
        bannerCanvas.classList.toggle('callout-set-ready', sizeClass === 'callout-set-ready');
        bannerCanvas.classList.toggle('callout-56', sizeClass === 'callout-56');
        bannerCanvas.classList.toggle('callout-48', sizeClass === 'callout-48');
        bannerCanvas.classList.remove('banner-giant', 'banner-2line', 'banner-1line');
        bannerCanvas.style.display = 'block';
        this.el('hud-banner-title').style.display = 'none';
        this.el('hud-banner-sub').style.display = 'none';
      } else if (this.romFont && this.romFont.drawToCanvas(bannerCanvas, lines, 'yellow', 8)) {
        const isGiant = lines.length === 1 && displayTitle.length <= 4;
        const isTwoLine = lines.length >= 2;
        bannerCanvas.classList.remove('callout-set', 'callout-set-ready', 'callout-56', 'callout-48');
        bannerCanvas.classList.toggle('banner-giant', isGiant);
        bannerCanvas.classList.toggle('banner-2line', isTwoLine);
        bannerCanvas.classList.toggle('banner-1line', !isGiant && !isTwoLine);
        bannerCanvas.style.display = 'block';
        this.el('hud-banner-title').style.display = 'none';
        this.el('hud-banner-sub').style.display = 'none';
      } else {
        bannerCanvas.style.display = 'none';
        this.el('hud-banner-title').style.display = 'block';
        this.el('hud-banner-title').textContent = displayTitle;
        this.el('hud-banner-sub').style.display = snap.bannerSub ? 'block' : 'none';
        this.el('hud-banner-sub').textContent = snap.bannerSub;
      }
    }
  }

  private updateAudioPillUi(): void {
    const pill = document.getElementById('btn-audio-pill');
    const isActuallyPlaying =
      this.audio.isRunning() &&
      !this.audioUserMuted &&
      (this.playSfxEnabled || this.playBgmEnabled);
    if (pill) {
      if (!isActuallyPlaying) {
        pill.textContent = '🔇';
        pill.title = this.audioUserMuted ? '音声 OFF（タップで ON）' : 'タップで音声・BGM を有効化';
        pill.className = 'audio-pill locked';
      } else {
        pill.textContent = '🔊';
        pill.title = '音声 ON（タップで OFF）';
        pill.className = 'audio-pill active';
      }
    }
    const ttp = document.getElementById('tap-to-play-overlay');
    if (ttp) {
      // Show startup TAP TO PLAY banner whenever ROM is loaded and awaiting initial user tap / Web Audio unlock!
      const needTapUnlock =
        !!this.romSet && (this.waitingInitialTap || (!this.audio.isRunning() && !this.audioUserMuted));
      ttp.classList.toggle('visible', needTapUnlock);
    }
  }

  /**
   * Trigger 100% authentic MultiPCM Chip 1 (mpr-16124.4 + mpr-16125.5, 4 MB banked) ROM combat SFX & voices!
   * Exact NEC V60 hardware voice table proved from epr-16080.4 + epr-16081.5 @ 0x00fda6d7 (0x1a6f3..0x1a843)
   * indexed directly by [fighter + 0x0cb0] (0=LAU, 1=JACKY, 2=KAGE, 4=WOLF, 5=DURAL, 6=SARAH, 7=PAI, 8=JEFFRY, 11=AKIRA):
   *   Announcer: #184 "FIGHT" (V60 0xFF8F30 R0=0x19), #185..193 "1..9", #183 "READY" (0xFE2005), #206 "GO!" (0xFE2109),
   *              #165 "K.O.!", #178 "RING OUT!", #168 "TIME OVER!", #181 "EXCELLENT!", #176 "YOU WIN!"
   *   Victory Voices (V60 0x1a7b3 / 0x1a7e3):
   *     Akira #217 ("十年早いんだよ！"), Lau #223 ("ハッハッハッハッハ！"), Jacky #220 ("YEAH!!"),
   *     Kage #253 ("南無ーー！") / #252 ("修行が足りん！"), Wolf #209 ("アォーーーウ！"),
   *     Sarah #236 ("ヤッホー！"), Pai #229 ("キャハハハ！"), Jeffry #245 ("I WIN!!"), Dural silent (0x00)
   */
  private playCombatSfx(ev: CombatSfxEvent): void {
    // Exact V60 0xFF93DE..0xFF942F Stage Clear Victory Fanfare (BGM #07) / Arcade Defeat Jingle (BGM #08):
    // Driven by playBgmEnabled (NOT playSfxEnabled) so the authentic 1993 Model 1 fanfare plays alongside the victory pose & voice!
    // NEVER play victory fanfare during Attract Mode (Play Demo / Ranking)!
    if (ev.kind === 'stageClearFanfare') {
      if (this.attractDemo.active) return;
      if (this.playBgmEnabled && !this.audioUserMuted) {
        const ctx = this.audio.getContext();
        if (ctx && ctx.state === 'running') {
          const isArcadeLoss = this.arcadeModeActive && ev.winnerSlot === 1;
          const fanfareSlot = isArcadeLoss ? 8 : 7;
          const hasTrack = this.bgm.tracks.some((t) => t.slotId === fanfareSlot);
          if (hasTrack) {
            this.victoryFanfareActive = true;
            this.bgm.playTrack(fanfareSlot, ctx, false);
          }
        }
      }
      return;
    }
    if (!this.playSfxEnabled || !this.romSet || !this.pcmCatalog) return;

    const triggerChip1 = (sampleIdx: number, rate = 32000, gain = 0.85, pitch = 0) => {
      const bank = this.romSet!.multiPcmBanks[1];
      const list = this.pcmCatalog!.byChip[1];
      if (!bank || !list || list.length === 0) return;
      const meta = list.find((s) => s.sampleIndex === sampleIdx) ?? list[sampleIdx % list.length];
      if (meta) {
        this.audio.triggerOneShot(bank.data, meta, rate, gain, pitch);
      }
    };

    // 100% NEC V60 Hardware-Exact Per-Fighter Voice Matrix via 0xFDA6D7 row pointer table (rows 0..6):
    //   Row 0 (0xfda6f3): Throw / Grab kiai
    //   Row 1 (0xfda723): Special Strike / Pounce kiai (Akira Mouko/Rimon/Pounce #214, Wolf Shoulder/Pounce #207, Sarah/Jacky Pounce #233/#218...)
    //   Row 2 (0xfda753): Heavy Throw kiai (Wolf #208, Kage Tenfoot #255...)
    //   Row 3 (0xfda7e3): Victory B voice (Akira #212...)
    //   Row 4 (0xfda783): Power Finisher kiai (Akira Tetsuzanko #215, Pai/Lau PPPK #231/#224, Wolf Lariat #211...)
    //   Row 5 (0xfda7b3): Victory A voice (Akira "十年早いんだよ！" #217...)
    //   Row 6 (0xfda813): Victory C voice (Akira #216, Kage #251...)
    const V60_VOICE_ROWS_BY_FIGHTER: Record<string, (number | null)[]> = {
      akira:      [213, 214, 216, 212, 215, 217, 216],
      'akira-2p': [213, 214, 216, 212, 215, 217, 216],
      lau:        [226, 225, 222, 223, 224, 223, 223],
      jacky:      [221, 218, 221, 220, 219, 220, 220],
      kage:       [247, 249, 255, 253, 254, 252, 251],
      wolf:       [210, 207, 208, 209, 211, 209, 209],
      dural:      [null, null, null, null, null, null, null],
      sarah:      [235, 233, 232, 236, 234, 236, 236],
      pai:        [227, 230, 227, 229, 231, 229, 229],
      jeffry:     [246, 242, 244, 245, 243, 245, 245],
    };

    // EXACT Yamaha YMW-258-F Register 3 (b1) playback rates proved from epr-16120.7 DrumBank 2/3 (@0x5910/@0x5ad4):
    //   b1 = 0x00 (OCT=0,  FNS=0/16 -> 1.0000x): 24000 Hz (#165 K.O., #183 READY, #206 GO, all combat SFX)
    //   b1 = 0xF6 (OCT=-1, FNS=6/16 -> 0.6875x): 16500 Hz (#176 YOU WIN, #178 RING OUT, #168 TIME OVER, #184 FIGHT, #185+ ONE..NINE)
    //   b1 = 0xF5 (OCT=-1, FNS=5/16 -> 0.65625x): 15750 Hz (ALL Fighter Voices: Akira #217, Pai #229, Kage #252...)
    const RATE_REG3_00 = 24000;
    const RATE_REG3_F6 = 16500;
    const RATE_REG3_F5 = 15750;

    const triggerV60VoiceRow = (
      fighterId: string | undefined,
      voiceRow: number | undefined,
      gain = 0.78
    ) => {
      if (!fighterId || voiceRow === undefined) return;
      const baseFid = fighterId.replace(/-2p$/, '');
      const rows = V60_VOICE_ROWS_BY_FIGHTER[baseFid];
      if (!rows) return;
      const sampleIdx = rows[voiceRow];
      if (sampleIdx !== null && sampleIdx !== undefined) {
        triggerChip1(sampleIdx, RATE_REG3_F5, gain, 0);
      }
    };

    // Exact V60 0xFFB842..0xFFB915 + 68k 0x0582C Hit Impact Dispatcher:
    //   - Counter-Hit multiplies R16 damage by 1.5x (0xFFB847), and does NOT force #23 on light punches!
    //   - Custom FDA83F[hitSfxIdx]: Akira Mouko (#48+#53), Tetsuzanko/Rimon (#50+#53), Somersault (#41+#43)...
    //   - Normal damage tier (post-counter R16):
    //       Fist (limb 5/6 -> 0xFFBFD7): <20:#21, 20..39:#22, >=40:#23
    //       Non-fist / Kick / Elbow / Knee (0xFFBFCB): <20:#18, 20..39:#19, >=40:#20
    //     (So a 10..12 dmg counter jab = 15..18 < 20 stays crisp light #21, while a 30 dmg counter = 45 >= 40
    //      naturally hits Tier 2 #20/#23 heavy counter smash!)
    //   - Defender is Dural (0xFFB903 / 0xFFB8EE): Fist=#14 (#9E0E7F), Non-fist=#15 (#9E0F7F)!
    const triggerV60HitSfx = () => {
      const dmg = ev.damage ?? (ev.kind === 'hitHeavy' ? 24 : 12);
      const isKick = !!ev.isKick;
      const sfxIdx = ev.hitSfxIdx ?? 0;

      if (sfxIdx === 1) {
        triggerChip1(48, RATE_REG3_00, 0.96, 0);
        triggerChip1(53, RATE_REG3_00, 0.78, 0);
      } else if (sfxIdx === 2 || sfxIdx === 3) {
        triggerChip1(50, RATE_REG3_00, 0.96, 0);
        triggerChip1(53, RATE_REG3_00, 0.78, 0);
      } else if (sfxIdx === 9) {
        triggerChip1(41, RATE_REG3_00, 0.94, 0);
        triggerChip1(43, RATE_REG3_00, 0.78, 0);
      } else if (sfxIdx === 10 || sfxIdx === 6) {
        triggerChip1(39, RATE_REG3_00, 0.94, 0);
      } else if (sfxIdx === 4 || sfxIdx === 5 || sfxIdx === 8) {
        triggerChip1(20, RATE_REG3_00, 0.96, 0);
      } else {
        const tier = dmg >= 40 ? 2 : dmg >= 20 ? 1 : 0;
        // Exact V60 0xFFBFD7 (fist -> #21/#22/#23) vs 0xFFBFCB (kick/non-fist -> #18/#19/#20)
        const sampleIdx = isKick ? 18 + tier : 21 + tier;
        triggerChip1(sampleIdx, RATE_REG3_00, tier >= 1 ? 0.96 : 0.88, 0);
      }

      if (ev.defenderIsDural) {
        // Exact V60 0xFFB903 (fist -> #9E0E7F = #14) vs 0xFFB8EE (non-fist -> #9E0F7F = #15)
        triggerChip1(isKick ? 15 : 14, RATE_REG3_00, 0.82, 0);
      }
    };

    switch (ev.kind) {
      case 'whoosh': {
        // Authentic Chip 1 air-whoosh samples at native 24 kHz (#1 light, #2 medium, #3 heavy)
        // + 100% V60 ROM-exact 0xF7 voice row (ZERO Math.random kiai!)
        const tier = ev.whooshTier ?? 'medium';
        const sampleIdx = tier === 'light' ? 1 : tier === 'heavy' ? 3 : 2;
        const gain = tier === 'light' ? 0.44 : tier === 'heavy' ? 0.76 : 0.62;
        triggerChip1(sampleIdx, RATE_REG3_00, gain, 0);
        if (ev.voiceRow !== undefined) {
          triggerV60VoiceRow(ev.fighterId, ev.voiceRow, 0.78);
        }
        break;
      }
      case 'hitLight':
      case 'hitHeavy':
      case 'hitCounter':
        triggerV60HitSfx();
        break;
      case 'guard':
        // Exact V60 0xFFB7F3 (#9E077F) -> 68k 0x0582C + 7*4 = 0x05848 -> Chip 1 #8 (209ms, 1854Hz crisp guard block!)
        triggerChip1(8, RATE_REG3_00, 0.88, 0);
        break;
      case 'throw':
        // Exact V60 0xF7 throw kiai row (Akira/Pai/Lau/Sarah/Jacky/Kage row 0, Wolf/Jeffry normal row 2!)
        if (ev.voiceRow !== undefined) {
          triggerV60VoiceRow(ev.fighterId, ev.voiceRow, 0.88);
        }
        triggerChip1(32, RATE_REG3_00, 0.55, 0);
        break;
      case 'throwSlam': {
        // Exact V60 0xFF0CB6..0xFF0D19 + 0xFD171A/0xFD173E -> 0xFD1207[surface]:
        //   - Dural body (-4C[R25]==5) ALWAYS adds metallic clang #29 (0x9E1D7F)!
        //   - Outside ring (y < 0): outer earth slam #7 (0x9E067F)!
        //   - Stage deck surface: Lau(surface=2 metal) -> #29, Pai(surface=1 wood) -> #30,
        //     all other stages (surface=0 stone/concrete/brick/helipad) -> #7 (NO metallic "goin"!)
        if (ev.fighterId?.startsWith('dural')) {
          triggerChip1(29, RATE_REG3_00, 0.96, 0);
        }
        if (ev.isOutside) {
          triggerChip1(7, RATE_REG3_00, 0.96, 0);
        } else if (this.stageRingId === 'lau') {
          triggerChip1(29, RATE_REG3_00, 0.98, 0);
        } else if (this.stageRingId === 'pai') {
          triggerChip1(30, RATE_REG3_00, 0.96, 0);
        } else {
          triggerChip1(7, RATE_REG3_00, 0.96, 0);
        }
        break;
      }
      case 'matLand': {
        // Exact V60 0xFEC1A9..0xFEC1DD + 0xFF0CB6..0xFF0D19 -> 0xFD11FB[surface]:
        //   - Dural body -> metallic #29; Outside ring -> #7;
        //   - Soft landing inside ring: Lau(surface=2) -> #33, Pai(surface=1) -> #35, others(surface=0) -> #4!
        if (ev.fighterId?.startsWith('dural')) {
          triggerChip1(29, RATE_REG3_00, 0.55, 0);
        }
        if (ev.isOutside) {
          triggerChip1(7, RATE_REG3_00, 0.65, 0);
        } else if (this.stageRingId === 'lau') {
          triggerChip1(33, RATE_REG3_00, 0.52, 0);
        } else if (this.stageRingId === 'pai') {
          triggerChip1(35, RATE_REG3_00, 0.52, 0);
        } else {
          triggerChip1(4, RATE_REG3_00, 0.50, 0);
        }
        break;
      }
      case 'ko':
        // Strike KO plays heavy impact (#30); Throw KO already played throwSlam.
        // Exact V60 0xFE2499..0xFE24DF: Perfect HP plays ONLY Announcer "EXCELLENT!" (#181, Reg3=0xF6) —
        // NEVER plays "K.O.!" (#165) on an Excellent finish!
        // During Attract Play Demo, suppress ALL announcer voices cleanly!
        if (!ev.fromThrow) {
          triggerChip1(30, RATE_REG3_00, 1.0, 0);
        }
        if (!ev.suppressAnnouncer && !this.attractDemo.active) {
          if (ev.isExcellent) {
            triggerChip1(181, RATE_REG3_F6, 0.96, 0);
          } else {
            triggerChip1(165, RATE_REG3_00, 0.96, 0);
          }
        }
        break;
      case 'ringOut':
        // Authentic 1993 VF1 Ring Out: Announcer "RING OUT!" (#178, Reg3=0xF6) ONLY — suppressed in Attract Play Demo!
        if (this.attractDemo.active) break;
        triggerChip1(178, RATE_REG3_F6, 0.98, 0);
        break;
      case 'timeOver':
        // Authentic mpr-16125.5 Announcer "TIME OVER!" (#168, Reg3=0xF6) — suppressed in Attract Play Demo!
        if (this.attractDemo.active) break;
        triggerChip1(168, RATE_REG3_F6, 0.96, 0);
        break;
      case 'roundStart': {
        // Suppressed in Attract Play Demo (NO "FIGHT!" shout at demo start or between demo rounds!)
        if (this.attractDemo.active) break;
        // Restore stage BGM cleanly whenever a new match/rematch starts after a Stage Clear fanfare!
        if (this.victoryFanfareActive) {
          this.victoryFanfareActive = false;
          this.startPlayBgmIfReady();
        }
        // Exact V60 0xFF8F30 (R0=0x19 -> 0xFDA52D -> 68k 0xB3 -> Chip 1 #184 "FIGHT", Reg3=0xF6)
        triggerChip1(184, RATE_REG3_F6, 0.94, 0);
        break;
      }
      case 'roundNumber': {
        if (this.attractDemo.active) break;
        // Exact V60 0xFF8F9A (R0=0x1A+rn-1 -> 0xFDA535+ -> 68k 0xB4+ -> Chip 1 #185..193 "ONE..NINE", Reg3=0xF6)
        const rn = Math.max(1, Math.min(9, ev.roundNumber ?? 1));
        triggerChip1(184 + rn, RATE_REG3_F6, 0.94, 0);
        break;
      }
      case 'roundReady':
        if (this.attractDemo.active) break;
        // Exact V60 0xFE2005 (R0=0x2E -> 0xFDA5D5 -> 68k 0xB2 -> Chip 1 #183 "READY!", Reg3=0x00)
        triggerChip1(183, RATE_REG3_00, 0.95, 0);
        break;
      case 'coin':
        // Exact V60 0xFE47F8 / 0xFE4813 (#9E0A7F Coin Chute 1/2) -> 68k epr-16120.7 @ 0x582c n=0x0a -> Chip 1 #11 @ 24kHz!
        triggerChip1(11, RATE_REG3_00, 0.94, 0);
        break;
      case 'roundGo':
        if (this.attractDemo.active) break;
        // Exact V60 0xFE2109 (R0=0x2F -> 0xFDA5DD -> 68k 0xC9 -> Chip 1 #206 "GO!", Reg3=0x00)
        triggerChip1(206, RATE_REG3_00, 0.98, 0);
        break;
      case 'victory': {
        // Exact 1993 VF1 V60 ROM (0xFDA6D7 rows 5/3/6, Reg3=0xF5 -> 15750 Hz):
        // Fighter's own ROM victory voice ONLY — original VF1 arcade ROM has NO "YOU WIN" announcer voice here!
        // (Dural is completely silent on victory pose in the original ROM.)
        const fid = (ev.fighterId ?? 'akira').replace(/-2p$/, '');
        const rows = V60_VOICE_ROWS_BY_FIGHTER[fid] ?? V60_VOICE_ROWS_BY_FIGHTER.akira;
        const victoryRow = ev.victoryVariant === 1 ? 3 : ev.victoryVariant === 2 ? 6 : 5;
        const voiceIdx = rows[victoryRow];
        if (voiceIdx !== null && voiceIdx !== undefined) {
          triggerChip1(voiceIdx, RATE_REG3_F5, 0.98, 0);
        }
        break;
      }
    }
  }

  private getPalette(id: string): Model1PalettePreset {
    return MODEL1_PALETTES.find((p) => p.id === id) ?? MODEL1_PALETTES[0];
  }

  private rebuildArena(resetCamera: boolean): void {
    if (!this.romSet || !this.catalog) return;

    const p1Def =
      VF1_FIGHTER_BLOCKS.find((f) => f.id === this.p1FighterId) ?? VF1_FIGHTER_BLOCKS[0];
    let p2Def = this.arenaVersus
      ? (VF1_FIGHTER_BLOCKS.find((f) => f.id === this.p2FighterId) ?? VF1_FIGHTER_BLOCKS[1])
      : null;
    if (p2Def && p2Def.id === p1Def.id) {
      const altId = p1Def.id.endsWith('-2p')
        ? p1Def.id.replace(/-2p$/, '')
        : `${p1Def.id}-2p`;
      const altDef = VF1_FIGHTER_BLOCKS.find((f) => f.id === altId);
      if (altDef) p2Def = altDef;
    }

    const p1Pal = this.getPalette(p1Def.defaultPaletteId);
    // If mirror match, auto-assign 2P blue palette just like real Model 1 VF1!
    const p2Pal =
      p2Def && p2Def.id === p1Def.id
        ? this.getPalette('akira-2p')
        : this.getPalette(p2Def?.defaultPaletteId ?? 'dural-chrome');

    const ringSpec = STAGE_RINGS.find((r) => r.id === this.stageRingId) ?? STAGE_RINGS[0];
    const stagePal = this.getPalette('vf1-arcade');

    const stats = this.viewer.displayFighterArena(
      this.romSet,
      this.catalog,
      p1Def,
      p1Pal,
      p2Def,
      p2Pal,
      ringSpec.ringIds,
      stagePal,
      resetCamera,
      ringSpec.id
    );

    this.el('arena-kv').innerHTML = `
      <span class="k">1P Fighter</span><span class="v">${p1Def.name} (${stats.p1Triangles.toLocaleString()} tris)</span>
      <span class="k">2P Fighter</span><span class="v">${p2Def ? `${p2Def.name} (${stats.p2Triangles.toLocaleString()} tris)` : 'Solo Mode'}</span>
      <span class="k">Stage Ring</span><span class="v">${ringSpec.ringIds ? `${stats.stageTriangles.toLocaleString()} tris (Bank 0 #${ringSpec.ringIds.join('+#')})` : 'Disabled'}</span>
      <span class="k">Total Scene</span><span class="v">${stats.totalTriangles.toLocaleString()} tris (${stats.partCount} ROM parts)</span>
      <span class="k">Hierarchy</span><span class="v">Pelvis → Torso → Head/Arms &amp; Legs</span>
    `;

    this.el('hud-bottom').textContent = p2Def
      ? `1v1 Arena: ${p1Def.name} vs ${p2Def.name} · ${stats.totalTriangles.toLocaleString()} tris (Real ROM Meshes + Stage Ring)`
      : `Solo Fighter: ${p1Def.name} · ${stats.totalTriangles.toLocaleString()} tris (${stats.partCount} ROM parts)`;
  }

  private rebuildPcmList(): void {
    if (!this.pcmCatalog) return;
    const samples = this.pcmCatalog.byChip[this.selectedPcmChip] ?? [];
    this.el('pcm-count-label').textContent = `${samples.length} samples`;

    const list = this.el('pcm-list');
    list.innerHTML = '';

    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      const durMs = ((s.sampleCount / this.pcmSampleRate) * 1000).toFixed(0);
      const btn = document.createElement('button');
      btn.className = 'obj-item';
      if (i === this.selectedSampleIdx) btn.classList.add('selected');
      btn.innerHTML = `
        <span>#${s.sampleIndex} ${s.isLooped ? '⟳' : '♪'}</span>
        <span class="dim">0x${s.startAddr.toString(16)} · ${durMs}ms (${s.is12Bit ? '12b' : '8b'})</span>
      `;
      btn.addEventListener('click', () => {
        this.selectedSampleIdx = i;
        list.querySelectorAll('.obj-item').forEach((el, idx) => {
          el.classList.toggle('selected', idx === i);
        });
        this.previewSelectedSample(true);
      });
      list.appendChild(btn);
    }
  }

  private previewSelectedSample(playSound: boolean): void {
    if (!this.romSet || !this.pcmCatalog) return;
    const bank = this.romSet.multiPcmBanks[this.selectedPcmChip];
    const samples = this.pcmCatalog.byChip[this.selectedPcmChip];
    if (!bank || !samples || samples.length === 0) return;

    const meta: MultiPcmSampleMeta =
      samples[Math.max(0, Math.min(this.selectedSampleIdx, samples.length - 1))];

    const pcm = playSound
      ? this.audio.playSample(bank.data, meta, this.pcmSampleRate, this.pcmLoop, this.pcmPitch)
      : decodeMultiPcmSample(bank.data, meta);

    this.drawWaveform(pcm, meta);

    const durMs = ((meta.sampleCount / this.pcmSampleRate) * 1000).toFixed(1);
    this.el('pcm-kv').innerHTML = `
      <span class="k">Chip / Slot</span><span class="v">MultiPCM #${meta.chipIndex + 1} — Sample #${meta.sampleIndex}</span>
      <span class="k">ROM Offset</span><span class="v">0x${meta.startAddr.toString(16).padStart(6, '0')} (${meta.is12Bit ? '12-bit' : '8-bit signed'})</span>
      <span class="k">Length</span><span class="v">${meta.sampleCount.toLocaleString()} samples (${durMs} ms)</span>
      <span class="k">Loop Point</span><span class="v">${meta.loopPoint.toLocaleString()} (${meta.isLooped ? 'Looped' : 'One-Shot'})</span>
      <span class="k">ADSR Env</span><span class="v">0x${meta.envHex}</span>
    `;
  }

  private drawWaveform(pcm: Float32Array, meta: MultiPcmSampleMeta): void {
    const canvas = this.el<HTMLCanvasElement>('wave-canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = '#060a14';
    ctx.fillRect(0, 0, w, h);

    // Center line
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    // Waveform min/max envelope per pixel column
    const step = Math.max(1, Math.floor(pcm.length / w));
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const start = Math.floor((x / w) * pcm.length);
      let minV = 1,
        maxV = -1;
      for (let k = 0; k < step && start + k < pcm.length; k++) {
        const v = pcm[start + k];
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }
      const y1 = (0.5 - maxV * 0.45) * h;
      const y2 = (0.5 - minV * 0.45) * h;
      ctx.moveTo(x + 0.5, y1);
      ctx.lineTo(x + 0.5, Math.max(y2, y1 + 1));
    }
    ctx.stroke();

    // Loop marker
    if (meta.isLooped && meta.sampleCount > 0) {
      const lx = (meta.loopPoint / meta.sampleCount) * w;
      ctx.strokeStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(lx, 0);
      ctx.lineTo(lx, h);
      ctx.stroke();
    }
  }

  private populateRomInspector(): void {
    if (!this.romSet || !this.catalog || !this.pcmCatalog) return;
    const r = this.romSet;
    const c = this.catalog;

    this.el('rom-summary-kv').innerHTML = `
      <span class="k">Archive</span><span class="v">${r.archiveName}</span>
      <span class="k">Browser Cache</span><span class="v">${this.romCachedInBrowser ? 'IndexedDB 保存済（次回自動起動）' : '未保存（Dev/一時読込）'}</span>
      <span class="k">Uncompressed</span><span class="v">${(r.totalUncompressedSize / 1024 / 1024).toFixed(2)} MB (${r.chips.length} chips)</span>
      <span class="k">Decode + Index</span><span class="v">${(r.parseTimeMs + c.indexTimeMs).toFixed(0)} ms</span>
      <span class="k">3D Objects</span><span class="v">${c.objects.length.toLocaleString()} (${VF1_FIGHTER_BLOCKS.length} full rigs)</span>
      <span class="k">Poly Records</span><span class="v">${c.totalPolyRecords.toLocaleString()} (Q:${c.totalQuads.toLocaleString()} / T:${c.totalTris.toLocaleString()})</span>
      <span class="k">AM2 Motions</span><span class="v">${this.motionCatalog ? `${this.motionCatalog.totalDecoded} clips (B1:${this.motionCatalog.bank1.size} B2:${this.motionCatalog.bank2.size})` : 'N/A'}</span>
      <span class="k">MultiPCM Audio</span><span class="v">${this.pcmCatalog.totalSamples} samples (8 MB)</span>
      <span class="k">V60 Roster</span><span class="v">${r.detectedRoster.join(', ') || 'N/A'}</span>
      <span class="k">68k Sound Vec</span><span class="v">${r.soundCpuVectors ? `SSP 0x${r.soundCpuVectors.ssp.toString(16)} / PC 0x${r.soundCpuVectors.pc.toString(16)}` : 'N/A'}</span>
    `;

    const romSin30 = tgpSin(r.tgpSinLut, Math.PI / 6);
    const romSin45 = tgpSin(r.tgpSinLut, Math.PI / 4);
    const romSin90 = tgpSin(r.tgpSinLut, Math.PI / 2);
    const romSin270 = tgpSin(r.tgpSinLut, Math.PI * 1.5);
    this.el('tgp-lut-kv').innerHTML = `
      <span class="k">Quarter-Wave</span><span class="v">${r.tgpSinLut ? '16,384 float32 (0..90°)' : 'Missing'}</span>
      <span class="k">sin(30°)</span><span class="v">${romSin30.toFixed(6)} (err ${Math.abs(romSin30 - 0.5).toExponential(1)})</span>
      <span class="k">sin(45°)</span><span class="v">${romSin45.toFixed(6)} (err ${Math.abs(romSin45 - Math.SQRT1_2).toExponential(1)})</span>
      <span class="k">sin(90°)</span><span class="v">${romSin90.toFixed(6)} (err ${Math.abs(romSin90 - 1.0).toExponential(1)})</span>
      <span class="k">sin(270°)</span><span class="v">${romSin270.toFixed(6)} (err ${Math.abs(romSin270 + 1.0).toExponential(1)})</span>
    `;

    this.el('chip-total-size').textContent = `${(r.totalUncompressedSize / 1024 / 1024).toFixed(2)} MB`;
    const list = this.el('chip-list');
    list.innerHTML = '';
    for (const chip of r.chips) {
      const row = document.createElement('div');
      row.className = 'chip-row';
      row.innerHTML = `
        <span>${chip.name} <span class="sub-tag">${chip.subsystem}</span></span>
        <span style="color:var(--muted)">${(chip.size / 1024).toFixed(0)} KB</span>
      `;
      row.title = chip.role;
      list.appendChild(row);
    }
  }

  private rebuildObjectList(): void {
    if (!this.catalog) return;
    const bankObjs = this.catalog.byBank[this.selectedBank] ?? [];
    const filtered = bankObjs.filter((o) => o.polyRecords >= this.minPolysFilter);
    this.el('bank-count').textContent = `${filtered.length} / ${bankObjs.length} objs`;

    const list = this.el('obj-list');
    list.innerHTML = '';

    const visible = filtered.slice(0, 250);
    for (const meta of visible) {
      const btn = document.createElement('button');
      btn.className = 'obj-item';
      btn.dataset.idx = String(meta.objectIndex);
      if (meta.objectIndex === this.selectedObjIdx) btn.classList.add('selected');
      const tag = meta.morphGroupId !== null ? ' ⟳' : meta.isStageLike ? ' ◼' : '';
      btn.innerHTML = `
        <span>#${meta.objectIndex}${tag}</span>
        <span class="dim">${meta.polyRecords}p · ${meta.sizeX.toFixed(2)}×${meta.sizeY.toFixed(2)}</span>
      `;
      btn.addEventListener('click', () => {
        this.stopMorph();
        this.selectObject(meta.bankIndex, meta.objectIndex, true);
      });
      list.appendChild(btn);
    }
  }

  private applyPreset(preset: QuickPreset): void {
    if (!this.catalog) return;
    this.stopMorph();
    if (preset.paletteId) {
      const pal = MODEL1_PALETTES.find((p) => p.id === preset.paletteId);
      if (pal) {
        this.selectedPalette = pal;
        this.el<HTMLSelectElement>('palette-select').value = pal.id;
        this.viewer.applyPalette(pal, 'p1');
      }
    }
    if (preset.orientation) {
      this.el<HTMLSelectElement>('axis-orient').value = preset.orientation;
      this.viewer.updateOptions({ orientation: preset.orientation });
    }
    this.selectedBank = preset.bank;
    this.el<HTMLSelectElement>('bank-select').value = String(preset.bank);
    this.minPolysFilter = 0;
    this.el<HTMLInputElement>('min-polys-slider').value = '0';
    this.el('filter-val').textContent = '0';
    this.rebuildObjectList();
    this.selectObject(preset.bank, preset.objectIndex, true);

    if (preset.playMorph && this.activeMorphSeq) {
      this.morphPlaying = true;
      this.updateMorphUi();
    }
  }

  private stepObject(delta: number): void {
    if (!this.catalog) return;
    this.stopMorph();
    const list = this.catalog.byBank[this.selectedBank];
    if (!list || list.length === 0) return;
    const next = (this.selectedObjIdx + delta + list.length) % list.length;
    this.selectObject(this.selectedBank, next, true);
  }

  private selectObject(bankIdx: number, objIdx: number, resetCamera: boolean): void {
    if (!this.romSet || !this.catalog) return;
    const bankObjs = this.catalog.byBank[bankIdx];
    if (!bankObjs || bankObjs.length === 0) return;

    const clamped = Math.max(0, Math.min(objIdx, bankObjs.length - 1));
    const meta: PolyObjectMeta = bankObjs[clamped];
    this.selectedBank = bankIdx;
    this.selectedObjIdx = clamped;

    this.el<HTMLInputElement>('obj-index-input').value = String(clamped);

    document.querySelectorAll<HTMLButtonElement>('#obj-list .obj-item').forEach((btn) => {
      btn.classList.toggle('selected', Number(btn.dataset.idx) === clamped);
    });

    const decoded = decodeModel1Object(this.romSet.polyBanks[bankIdx], meta, this.selectedPalette, {
      polyColorIndices: this.romSet.polyColorIndices,
      romPaletteRgb555: this.romSet.romPaletteRgb555,
      useTrueRomColors: this.selectedPalette.id !== 'material-debug',
    });
    this.viewer.displayDecodedMesh(decoded, resetCamera);

    this.el('obj-kv').innerHTML = `
      <span class="k">Bank / ID</span><span class="v">Bank ${bankIdx} #${meta.objectIndex} (Global #${meta.globalId})</span>
      <span class="k">ROM Offset</span><span class="v">dw 0x${meta.dwordOffset.toString(16).padStart(6, '0')} (${(meta.dwordOffset * 4).toLocaleString()} B)</span>
      <span class="k">Records</span><span class="v">${meta.polyRecords} (Seeds: ${decoded.seedRecords})</span>
      <span class="k">Primitives</span><span class="v">${decoded.drawnQuads} Quads + ${decoded.drawnTris} Tris = ${decoded.emittedTriangles} GPU Tris</span>
      <span class="k">ROM Bounds</span><span class="v">${meta.sizeX.toFixed(3)} × ${meta.sizeY.toFixed(3)} × ${meta.sizeZ.toFixed(3)}</span>
      <span class="k">Mat Slots</span><span class="v">[${meta.materialSlots.join(', ')}]</span>
      <span class="k">Link Attrs</span><span class="v">${meta.rawAttrs.map((a) => '0x' + a.toString(16)).join(', ')}</span>
    `;

    this.el('hud-bottom').textContent =
      `Bank ${bankIdx} #${meta.objectIndex} · @0x${meta.dwordOffset.toString(16)} · ` +
      `${decoded.drawnQuads}Q + ${decoded.drawnTris}T (${decoded.emittedTriangles} tris) · Slots [${meta.materialSlots.join(',')}]`;

    const morphBox = this.el('morph-box');
    if (meta.morphGroupId !== null) {
      const seq = this.catalog.morphSequences[meta.morphGroupId];
      this.activeMorphSeq = seq;
      const offset = clamped - seq.startObjectIndex;
      this.morphFrameFloat = offset;
      morphBox.style.display = 'flex';
      const slider = this.el<HTMLInputElement>('morph-slider');
      slider.max = String(seq.length - 1);
      slider.value = String(offset);
      this.el('morph-frame-label').textContent = `${offset + 1} / ${seq.length}`;
      this.updateMorphUi();
    } else {
      this.activeMorphSeq = null;
      this.morphPlaying = false;
      morphBox.style.display = 'none';
    }
  }

  private stopMorph(): void {
    this.morphPlaying = false;
    this.updateMorphUi();
  }

  private updateMorphUi(): void {
    const btn = this.el('btn-morph-play');
    btn.textContent = this.morphPlaying ? '⏸ Pause Morph' : '▶ Play Morph';
  }

  // =========================================================
  // SEGA ASTRO CITY VIRTUAL PAD PER-BUTTON LAYOUT CUSTOMIZER (SWIPE + FINE -/+ + CUSTOM MACRO BUTTONS)
  // =========================================================
  private isBuiltinVPadId(id: string): id is BuiltinVPadWidgetId {
    return (VPAD_WIDGET_IDS as string[]).includes(id);
  }

  private getVPadWidgetGeom(id: VPadWidgetId): VPadWidgetGeom {
    if (this.isBuiltinVPadId(id)) {
      return this.vpadLayout[id];
    }
    const custom = this.customVpadButtons.find((b) => b.id === id);
    if (custom) {
      return this.vpadOrientation === 'landscape' ? custom.landscape : custom.portrait;
    }
    return this.vpadLayout.stick;
  }

  private getVPadWidgetElement(id: VPadWidgetId): HTMLElement | null {
    if (id === 'stick') return this.el('vpad-stick-zone');
    if (id === 'editBtn') return this.el('btn-vpad-quick-edit');
    if (this.isBuiltinVPadId(id)) return this.el(`vpad-btn-${id}`);
    return document.getElementById(`vpad-custom-${id}`);
  }

  private loadCustomVPadButtons(): CustomVPadButtonDef[] {
    try {
      const raw = window.localStorage.getItem(CUSTOM_VPAD_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as CustomVPadButtonDef[];
      if (!Array.isArray(parsed)) return [];
      const validCombos = new Set<VpadMacroCombo>(['pg', 'pk', 'kg', 'pkg', 'g', 'p', 'k']);
      const validColors = new Set<CustomVPadColorKey>(['cyan', 'violet', 'magenta', 'blue', 'indigo']);
      const clamp = (v: unknown, lo: number, hi: number, fb: number) =>
        typeof v === 'number' && Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : fb;
      return parsed
        .filter((b) => b && typeof b.id === 'string' && (validCombos.has(b.combo) || typeof b.macroExpr === 'string'))
        .slice(0, 8)
        .map((b, i) => ({
          id: b.id,
          combo: validCombos.has(b.combo) ? b.combo : 'pg',
          macroExpr: typeof b.macroExpr === 'string' && b.macroExpr.trim() ? b.macroExpr.trim() : undefined,
          shortLabel: typeof b.shortLabel === 'string' && b.shortLabel.trim() ? b.shortLabel.trim().slice(0, 6) : undefined,
          color: validColors.has(b.color) ? b.color : CUSTOM_VPAD_COLORS[i % CUSTOM_VPAD_COLORS.length].key,
          portrait: {
            x: clamp(b.portrait?.x, VPAD_X_MIN, VPAD_X_MAX, 76),
            y: clamp(b.portrait?.y, VPAD_Y_MIN, VPAD_Y_MAX, 33),
            scale: clamp(b.portrait?.scale, VPAD_SCALE_MIN, VPAD_SCALE_MAX, 1.0),
          },
          landscape: {
            x: clamp(b.landscape?.x, VPAD_X_MIN, VPAD_X_MAX, 78),
            y: clamp(b.landscape?.y, VPAD_Y_MIN, VPAD_Y_MAX, 34),
            scale: clamp(b.landscape?.scale, VPAD_SCALE_MIN, VPAD_SCALE_MAX, 0.9),
          },
        }));
    } catch {
      return [];
    }
  }

  private saveCustomVPadButtons(): void {
    try {
      window.localStorage.setItem(CUSTOM_VPAD_STORAGE_KEY, JSON.stringify(this.customVpadButtons));
    } catch {
      // ignore
    }
  }

  private getCustomBtnDisplayLabel(b: CustomVPadButtonDef): string {
    if (b.shortLabel && b.shortLabel.trim()) return b.shortLabel.trim().slice(0, 6);
    if (b.macroExpr && b.macroExpr.trim()) return b.macroExpr.trim().slice(0, 5);
    return CUSTOM_VPAD_COMBO_LABELS[b.combo] ?? 'P+G';
  }

  private renderCustomVPadDom(): void {
    const vpadRoot = this.el('virtual-pad');
    vpadRoot.querySelectorAll('.custom-vpad-widget').forEach((el) => el.remove());

    const escAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    for (const btnDef of this.customVpadButtons) {
      const label = this.getCustomBtnDisplayLabel(btnDef);
      const wrap = document.createElement('div');
      wrap.id = `vpad-custom-${btnDef.id}`;
      wrap.className = 'vpad-widget vpad-btn-widget custom-vpad-widget';
      wrap.dataset.vpadWidget = btnDef.id;
      wrap.dataset.vpadBtnZone = btnDef.id;
      const dataAttr = btnDef.macroExpr
        ? `data-vbtn-macro="${escAttr(btnDef.macroExpr)}"`
        : `data-vbtn-combo="${btnDef.combo}"`;
      const sizeCls = label.length >= 4 ? ' txt-xs' : label.length >= 3 ? ' txt-sm' : '';
      wrap.innerHTML = `
        <div class="vpad-edit-tag">${escAttr(label)}</div>
        <div class="vpad-resize-handle" data-vpad-resize="${btnDef.id}" title="スワイプでサイズ変更">⤢</div>
        <button type="button" class="vbtn round custom-vbtn cv-${btnDef.color}${sizeCls}" ${dataAttr}>${escAttr(label)}</button>
      `;
      vpadRoot.appendChild(wrap);
    }

    const rebuildTabs = (containerId: string) => {
      const box = document.getElementById(containerId);
      if (!box) return;
      const items: Array<{ id: string; label: string }> = [
        { id: 'stick', label: '🕹' },
        { id: 'g', label: 'G' },
        { id: 'p', label: 'P' },
        { id: 'k', label: 'K' },
        ...this.customVpadButtons.map((b) => ({
          id: b.id,
          label: this.getCustomBtnDisplayLabel(b),
        })),
        { id: 'editBtn', label: '⚙配置' },
      ];
      box.innerHTML = items
        .map(
          (it) =>
            `<button type="button" class="btn btn-sm ${it.id === this.vpadEditTarget ? 'active-pose' : 'secondary'}" data-vpad-select="${it.id}">${escAttr(it.label)}</button>`
        )
        .join('');
    };
    rebuildTabs('vpad-opt-tabs');
    rebuildTabs('vpad-et-tabs');

    const listEl = document.getElementById('vpad-custom-list');
    if (listEl) {
      if (this.customVpadButtons.length === 0) {
        listEl.innerHTML = '<div class="vpad-custom-empty">追加ボタンなし（上で技リスト選択またはコマンド入力して追加）</div>';
      } else {
        listEl.innerHTML = '';
        for (const b of this.customVpadButtons) {
          const row = document.createElement('div');
          row.className = 'vpad-custom-row';

          const dot = document.createElement('span');
          dot.className = `vpad-color-dot cv-${b.color}`;

          const lblIn = document.createElement('input');
          lblIn.type = 'text';
          lblIn.maxLength = 6;
          lblIn.className = 'vpad-ca-input vpad-lbl-in';
          lblIn.value = this.getCustomBtnDisplayLabel(b);
          lblIn.title = 'ボタン表示名（省略名）';
          lblIn.addEventListener('change', () => {
            b.shortLabel = lblIn.value.trim().slice(0, 6) || undefined;
            this.saveCustomVPadButtons();
            this.renderCustomVPadDom();
            this.applyVPadLayout();
          });

          const cmdIn = document.createElement('input');
          cmdIn.type = 'text';
          cmdIn.className = 'vpad-ca-input vpad-cmd-in';
          cmdIn.value = b.macroExpr || CUSTOM_VPAD_COMBO_LABELS[b.combo] || 'P+G';
          cmdIn.title = 'コマンド入力順（例: →→+P / ←→→+P+K / P+G）';
          cmdIn.addEventListener('change', () => {
            const parsed = this.classifyCommandExpr(cmdIn.value);
            b.combo = parsed.combo;
            b.macroExpr = parsed.macroExpr;
            this.saveCustomVPadButtons();
            this.renderCustomVPadDom();
            this.applyVPadLayout();
          });

          const colSel = document.createElement('select');
          colSel.className = 'vpad-ca-sel vpad-col-sel';
          for (const cDef of CUSTOM_VPAD_COLORS) {
            const opt = document.createElement('option');
            opt.value = cDef.key;
            opt.textContent = cDef.label.split(' ')[0];
            colSel.appendChild(opt);
          }
          colSel.value = b.color;
          colSel.addEventListener('change', () => {
            b.color = colSel.value as CustomVPadColorKey;
            this.saveCustomVPadButtons();
            this.renderCustomVPadDom();
            this.applyVPadLayout();
          });

          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'btn secondary btn-sm vpad-del-btn';
          delBtn.textContent = '×';
          delBtn.title = 'このボタンを削除';
          delBtn.addEventListener('click', () => {
            this.customVpadButtons = this.customVpadButtons.filter((x) => x.id !== b.id);
            if (this.vpadEditTarget === b.id) this.vpadEditTarget = 'stick';
            this.saveCustomVPadButtons();
            this.renderCustomVPadDom();
            this.applyVPadLayout();
          });

          row.append(dot, lblIn, cmdIn, colSel, delBtn);
          listEl.appendChild(row);
        }
      }
    }

    this.input.refreshVirtualPadButtons(vpadRoot);
  }

  /** Detect pure simultaneous chord (`P+G`, `P+K`, `K+G`, `P+K+G`, `P`, `K`, `G`) vs lever+button macro sequence. */
  private classifyCommandExpr(raw: string): { combo: VpadMacroCombo; macroExpr?: string } {
    const clean = (raw || '').trim().replace(/\s+/g, '').replace(/＋/g, '+').toUpperCase();
    const chordMap: Record<string, VpadMacroCombo> = {
      P: 'p',
      K: 'k',
      G: 'g',
      'P+G': 'pg',
      'G+P': 'pg',
      'P+K': 'pk',
      'K+P': 'pk',
      'K+G': 'kg',
      'G+K': 'kg',
      'P+K+G': 'pkg',
      'P+G+K': 'pkg',
      'G+P+K': 'pkg',
      'G+K+P': 'pkg',
      'K+P+G': 'pkg',
      'K+G+P': 'pkg',
    };
    if (chordMap[clean]) {
      return { combo: chordMap[clean], macroExpr: undefined };
    }
    return { combo: 'pg', macroExpr: raw.trim() || 'P+G' };
  }

  private populateCustomMovePresetOptions(): void {
    const targets = [
      document.getElementById('vpad-add-move-preset') as HTMLSelectElement | null,
      document.getElementById('gp-macro-preset') as HTMLSelectElement | null,
    ].filter((el): el is HTMLSelectElement => el !== null);
    if (targets.length === 0) return;

    const fName = this.shortFighterName(this.p1FighterId);
    const rows = getFighterCommandList(this.p1FighterId);
    const quickPresets: Array<[string, string, string]> = [
      ['P+G', 'P+G', 'P+G (投げ)'],
      ['P+K', 'P+K', 'P+K (同時押し)'],
      ['K+G', 'K+G', 'K+G (同時押し)'],
      ['P+K+G', 'P+K+G', 'P+K+G (3ボタン同時)'],
    ];

    for (const sel of targets) {
      const prevVal = sel.value;
      sel.innerHTML = '';

      const quickGroup = document.createElement('optgroup');
      quickGroup.label = '同時押し（ボタン単体 / コンボ）';
      for (const [cmd, lbl, desc] of quickPresets) {
        const opt = document.createElement('option');
        opt.value = `${cmd}\t${lbl}`;
        opt.textContent = desc;
        quickGroup.appendChild(opt);
      }
      sel.appendChild(quickGroup);

      const moveGroup = document.createElement('optgroup');
      moveGroup.label = `${fName} の技リストから選択`;
      for (const [cmd, label] of rows) {
        if (!/[PKG]/i.test(cmd)) continue;
        const shortLbl = suggestShortMoveLabel(label, cmd);
        const opt = document.createElement('option');
        opt.value = `${cmd}\t${shortLbl}`;
        opt.textContent = `${cmd} — ${label}`;
        moveGroup.appendChild(opt);
      }
      sel.appendChild(moveGroup);

      if (prevVal && Array.from(sel.options).some((o) => o.value === prevVal)) {
        sel.value = prevVal;
      }
    }
  }

  private bindCustomVPadEditor(): void {
    const addBtn = document.getElementById('btn-vpad-add-custom');
    const presetSel = document.getElementById('vpad-add-move-preset') as HTMLSelectElement | null;
    const cmdIn = document.getElementById('vpad-add-cmd') as HTMLInputElement | null;
    const lblIn = document.getElementById('vpad-add-label') as HTMLInputElement | null;
    const colorSel = document.getElementById('vpad-add-color') as HTMLSelectElement | null;
    if (!addBtn || !presetSel || !cmdIn || !lblIn || !colorSel) return;

    presetSel.addEventListener('change', () => {
      const [cmd, shortLbl] = presetSel.value.split('\t');
      if (cmd) cmdIn.value = cmd;
      if (shortLbl) lblIn.value = shortLbl.slice(0, 6);
    });

    document.getElementById('btn-vpad-cmd-bs')?.addEventListener('click', () => {
      cmdIn.value = cmdIn.value.slice(0, -1);
      cmdIn.focus();
    });

    document.getElementById('vpad-token-pad')?.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-vtp]');
      if (!btn) return;
      const tok = btn.dataset.vtp || '';
      if (tok === 'CLR') {
        cmdIn.value = '';
      } else {
        cmdIn.value += tok;
      }
      if (!lblIn.value.trim() || lblIn.value === 'P+G') {
        lblIn.value = cmdIn.value.replace(/\s+/g, '').slice(0, 5);
      }
    });

    addBtn.addEventListener('click', () => {
      if (this.customVpadButtons.length >= 8) return;
      const rawCmd = cmdIn.value.trim() || 'P+G';
      const { combo, macroExpr } = this.classifyCommandExpr(rawCmd);
      const shortLabel = (lblIn.value.trim() || rawCmd.replace(/\s+/g, '')).slice(0, 6);
      const color = (colorSel.value || 'cyan') as CustomVPadColorKey;
      const idx = this.customVpadButtons.length;
      const id = `c${Date.now().toString(36)}_${idx}`;
      const def: CustomVPadButtonDef = {
        id,
        combo,
        macroExpr,
        shortLabel,
        color,
        portrait: {
          x: Math.max(58, Math.min(92, 68 + (idx % 3) * 11)),
          y: Math.min(58, 33 + Math.floor(idx / 3) * 12),
          scale: 1.0,
        },
        landscape: {
          x: Math.max(66, Math.min(94, 74 + (idx % 3) * 8)),
          y: Math.min(70, 44 + Math.floor(idx / 3) * 16),
          scale: 0.9,
        },
      };
      this.customVpadButtons.push(def);
      this.vpadEditTarget = id;
      const nextColor = CUSTOM_VPAD_COLORS[(idx + 1) % CUSTOM_VPAD_COLORS.length].key;
      colorSel.value = nextColor;
      if (!this.showTouchPad) {
        this.showTouchPad = true;
        this.el<HTMLInputElement>('chk-touch-pad').checked = true;
        this.el('virtual-pad').classList.add('visible');
        this.el('btn-vpad-quick-edit').classList.add('visible');
        this.input.setVisualPadVisible(true);
      }
      this.saveCustomVPadButtons();
      this.renderCustomVPadDom();
      this.applyVPadLayout();
    });
  }

  // =========================================================
  // LONG-PRESS DRAGGABLE BOTTOM INPUT / MOVE MONITOR HUD
  // =========================================================
  private loadInputHudPos(): void {
    try {
      const raw = window.localStorage.getItem(INPUT_HUD_POS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { portrait?: InputHudPos | null; landscape?: InputHudPos | null };
      const cleanPos = (p: InputHudPos | null | undefined): InputHudPos | null =>
        p && typeof p.x === 'number' && typeof p.y === 'number' && Number.isFinite(p.x) && Number.isFinite(p.y)
          ? { x: Math.max(1, Math.min(94, p.x)), y: Math.max(1, Math.min(94, p.y)) }
          : null;
      this.inputHudPos = {
        portrait: cleanPos(parsed.portrait),
        landscape: cleanPos(parsed.landscape),
      };
    } catch {
      this.inputHudPos = { portrait: null, landscape: null };
    }
  }

  private saveInputHudPos(): void {
    try {
      window.localStorage.setItem(INPUT_HUD_POS_STORAGE_KEY, JSON.stringify(this.inputHudPos));
    } catch {
      // ignore
    }
  }

  private applyInputHudPos(): void {
    const hud = document.getElementById('input-monitor-hud');
    if (!hud) return;
    const pos = this.vpadOrientation === 'landscape' ? this.inputHudPos.landscape : this.inputHudPos.portrait;
    if (pos) {
      hud.style.left = `${pos.x.toFixed(1)}%`;
      hud.style.bottom = `${pos.y.toFixed(1)}%`;
      hud.classList.add('custom-pos');
    } else {
      hud.style.left = '';
      hud.style.bottom = '';
      hud.classList.remove('custom-pos');
    }
  }

  private bindInputHudLongPressDrag(): void {
    const hud = document.getElementById('input-monitor-hud');
    const wrapEl = document.getElementById('viewport-wrap');
    if (!hud || !wrapEl) return;

    let holdTimer = 0;
    let activePtrId: number | null = null;
    let isDragging = false;
    let startClientX = 0;
    let startClientY = 0;
    let startLeftPct = 2;
    let startBottomPct = 10;

    const cancelHold = () => {
      if (holdTimer) {
        window.clearTimeout(holdTimer);
        holdTimer = 0;
      }
    };

    hud.addEventListener(
      'pointerdown',
      (e) => {
        if (activePtrId !== null) return;
        e.stopPropagation();
        activePtrId = e.pointerId;
        isDragging = false;
        startClientX = e.clientX;
        startClientY = e.clientY;
        const sRect = wrapEl.getBoundingClientRect();
        const hRect = hud.getBoundingClientRect();
        startLeftPct = ((hRect.left - sRect.left) / Math.max(1, sRect.width)) * 100;
        startBottomPct = ((sRect.bottom - hRect.bottom) / Math.max(1, sRect.height)) * 100;

        cancelHold();
        holdTimer = window.setTimeout(() => {
          holdTimer = 0;
          if (activePtrId !== e.pointerId) return;
          isDragging = true;
          hud.classList.add('dragging');
          try {
            hud.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }, 380);
      },
      { passive: true }
    );

    window.addEventListener(
      'pointermove',
      (e) => {
        if (activePtrId !== e.pointerId) return;
        const moved = Math.hypot(e.clientX - startClientX, e.clientY - startClientY);
        if (!isDragging) {
          if (moved > 10) {
            cancelHold();
            activePtrId = null;
          }
          return;
        }
        const sRect = wrapEl.getBoundingClientRect();
        const hRect = hud.getBoundingClientRect();
        const maxLeftPct = Math.max(1, Math.min(94, ((sRect.width - hRect.width) / Math.max(1, sRect.width)) * 100 - 0.5));
        const maxBottomPct = Math.max(1, Math.min(94, ((sRect.height - hRect.height) / Math.max(1, sRect.height)) * 100 - 0.5));
        const dxPct = ((e.clientX - startClientX) / Math.max(1, sRect.width)) * 100;
        const dyPct = (-(e.clientY - startClientY) / Math.max(1, sRect.height)) * 100;
        const nextPos: InputHudPos = {
          x: Math.max(1, Math.min(maxLeftPct, Math.round((startLeftPct + dxPct) * 2) / 2)),
          y: Math.max(1, Math.min(maxBottomPct, Math.round((startBottomPct + dyPct) * 2) / 2)),
        };
        if (this.vpadOrientation === 'landscape') {
          this.inputHudPos.landscape = nextPos;
        } else {
          this.inputHudPos.portrait = nextPos;
        }
        this.applyInputHudPos();
      },
      { passive: true }
    );

    const endDrag = (e: PointerEvent) => {
      if (activePtrId !== e.pointerId) return;
      cancelHold();
      activePtrId = null;
      if (isDragging) {
        isDragging = false;
        hud.classList.remove('dragging');
        this.saveInputHudPos();
      }
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
  }

  private loadVPadLayout(orient: 'portrait' | 'landscape' = this.vpadOrientation): VPadLayout {
    const defaults = cloneDefaultVPadLayout(orient);
    const out = cloneDefaultVPadLayout(orient);
    const key = orient === 'landscape' ? VPAD_LAYOUT_LANDSCAPE_KEY : VPAD_LAYOUT_PORTRAIT_KEY;
    try {
      const raw =
        window.localStorage.getItem(key) ??
        (orient === 'portrait' ? window.localStorage.getItem(VPAD_LAYOUT_STORAGE_KEY) : null);
      if (!raw) return out;
      const parsed = JSON.parse(raw) as Partial<Record<BuiltinVPadWidgetId, Partial<VPadWidgetGeom>>>;
      const clamp = (v: unknown, lo: number, hi: number, fallback: number) =>
        typeof v === 'number' && Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : fallback;
      for (const id of VPAD_WIDGET_IDS) {
        const p = parsed[id];
        const d = defaults[id];
        if (p) {
          out[id] = {
            x: clamp(p.x, VPAD_X_MIN, VPAD_X_MAX, d.x),
            y: clamp(p.y, VPAD_Y_MIN, VPAD_Y_MAX, d.y),
            scale: clamp(p.scale, VPAD_SCALE_MIN, VPAD_SCALE_MAX, d.scale),
          };
        }
      }
    } catch {
      // ignore storage errors
    }
    return out;
  }

  private saveVPadLayout(): void {
    const key =
      this.vpadOrientation === 'landscape' ? VPAD_LAYOUT_LANDSCAPE_KEY : VPAD_LAYOUT_PORTRAIT_KEY;
    try {
      window.localStorage.setItem(key, JSON.stringify(this.vpadLayout));
    } catch {
      // ignore storage quota / private mode errors
    }
    this.saveCustomVPadButtons();
  }

  private applyVPadLayout(): void {
    const allIds: VPadWidgetId[] = [
      ...VPAD_WIDGET_IDS,
      ...this.customVpadButtons.map((b) => b.id),
    ];
    for (const id of allIds) {
      const g = this.getVPadWidgetGeom(id);
      const el = this.getVPadWidgetElement(id);
      if (!el) continue;
      el.style.left = `${g.x.toFixed(1)}%`;
      el.style.bottom = `${g.y.toFixed(1)}%`;
      el.style.transform = `translate3d(-50%, 50%, 0) scale(${g.scale.toFixed(2)})`;
      el.classList.toggle('selected', id === this.vpadEditTarget);
    }
    this.input.invalidatePadRects();

    const cur = this.getVPadWidgetGeom(this.vpadEditTarget);
    const xVal = `${cur.x.toFixed(0)}%`;
    const yVal = `${cur.y.toFixed(0)}%`;
    const scVal = `${Math.round(cur.scale * 100)}%`;

    this.el('vpad-opt-x-val').textContent = xVal;
    this.el('vpad-opt-y-val').textContent = yVal;
    this.el('vpad-opt-scale-val').textContent = scVal;
    this.el('vpad-et-x-val').textContent = xVal;
    this.el('vpad-et-y-val').textContent = yVal;
    this.el('vpad-et-scale-val').textContent = scVal;

    document.querySelectorAll<HTMLButtonElement>('[data-vpad-select]').forEach((btn) => {
      const isSel = btn.dataset.vpadSelect === this.vpadEditTarget;
      btn.className = isSel ? 'btn btn-sm active-pose' : 'btn btn-sm secondary';
    });
  }

  private setVPadEditMode(enabled: boolean): void {
    this.vpadEditMode = enabled;
    if (enabled && !this.showTouchPad) {
      this.showTouchPad = true;
      this.el<HTMLInputElement>('chk-touch-pad').checked = true;
      this.el('virtual-pad').classList.add('visible');
      this.el('btn-vpad-quick-edit').classList.add('visible');
      this.updatePlayBottomHint();
    }
    this.input.setEditMode(enabled);
    this.el('virtual-pad').classList.toggle('edit-mode', enabled);
    const sideBtn = this.el('btn-vpad-edit');
    sideBtn.textContent = enabled ? '✓ 配置完了' : '⚙ スワイプ配置';
    sideBtn.className = enabled ? 'btn btn-sm active-pose' : 'btn secondary btn-sm';
    const quickBtn = this.el('btn-vpad-quick-edit');
    quickBtn.classList.toggle('active', enabled);
    quickBtn.textContent = enabled ? '✓ 完了' : '⚙ 配置';
    this.applyVPadLayout();
  }

  private selectVPadEditTarget(target: VPadWidgetId): void {
    this.vpadEditTarget = target;
    this.applyVPadLayout();
  }

  private stepVPadProp(prop: 'x' | 'y' | 'scale', delta: number): void {
    const g = this.getVPadWidgetGeom(this.vpadEditTarget);
    if (prop === 'x') {
      g.x = Math.max(VPAD_X_MIN, Math.min(VPAD_X_MAX, Math.round((g.x + delta) * 10) / 10));
    } else if (prop === 'y') {
      g.y = Math.max(VPAD_Y_MIN, Math.min(VPAD_Y_MAX, Math.round((g.y + delta) * 10) / 10));
    } else if (prop === 'scale') {
      g.scale = Math.max(VPAD_SCALE_MIN, Math.min(VPAD_SCALE_MAX, Math.round((g.scale + delta) * 100) / 100));
    }
    this.applyVPadLayout();
    this.saveVPadLayout();
  }

  private bindVPadLayoutEditor(): void {
    let suppressQuickEditClick = false;
    this.el('btn-vpad-edit').addEventListener('click', () => this.setVPadEditMode(!this.vpadEditMode));
    this.el('btn-vpad-quick-edit').addEventListener('click', () => {
      if (suppressQuickEditClick) {
        suppressQuickEditClick = false;
        return;
      }
      this.setVPadEditMode(!this.vpadEditMode);
    });
    this.el('btn-et-done').addEventListener('click', () => this.setVPadEditMode(false));

    let resetArmed = false;
    let resetArmTimer = 0;
    const optResetBtn = this.el('btn-vpad-reset');
    const etResetBtn = this.el('btn-et-reset');
    const disarmReset = () => {
      resetArmed = false;
      if (resetArmTimer) {
        window.clearTimeout(resetArmTimer);
        resetArmTimer = 0;
      }
      optResetBtn.textContent = '↺ 初期配置に戻す';
      etResetBtn.textContent = '↺ 初期化';
    };
    const resetLayout = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      if (!resetArmed) {
        resetArmed = true;
        optResetBtn.textContent = '⚠ もう一度押すと初期化';
        etResetBtn.textContent = '⚠ 再押しで初期化';
        if (resetArmTimer) window.clearTimeout(resetArmTimer);
        resetArmTimer = window.setTimeout(disarmReset, 3000);
        return;
      }
      disarmReset();
      this.vpadLayout = cloneDefaultVPadLayout(this.vpadOrientation);
      this.applyVPadLayout();
      this.saveVPadLayout();
    };
    optResetBtn.addEventListener('click', resetLayout);
    etResetBtn.addEventListener('click', resetLayout);

    document.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-vpad-select]');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      disarmReset();
      const id = btn.dataset.vpadSelect;
      if (id) this.selectVPadEditTarget(id);
    });

    document.querySelectorAll<HTMLButtonElement>('[data-vpad-step]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        disarmReset();
        const [prop, deltaStr] = (btn.dataset.vpadStep ?? '').split(':');
        const delta = Number(deltaStr);
        if (!Number.isFinite(delta)) return;
        if (prop === 'x' || prop === 'y' || prop === 'scale') {
          if (!this.showTouchPad) {
            this.showTouchPad = true;
            this.el<HTMLInputElement>('chk-touch-pad').checked = true;
            this.el('virtual-pad').classList.add('visible');
            this.el('btn-vpad-quick-edit').classList.add('visible');
          }
          this.stepVPadProp(prop, delta);
        }
      });
    });

    const vpadRoot = this.el('virtual-pad');
    const quickEditEl = this.el('btn-vpad-quick-edit');
    let dragMode: null | {
      kind: 'move' | 'resize';
      target: VPadWidgetId;
      pointerId: number;
      startClientX: number;
      startClientY: number;
      startValX: number;
      startValY: number;
      startScale: number;
      centerClientX: number;
      centerClientY: number;
      startRadius: number;
      dirX: number;
      dirY: number;
      moved: boolean;
    } = null;

    const beginWidgetDrag = (e: PointerEvent, target: VPadWidgetId, widgetEl: HTMLElement) => {
      if (!this.vpadEditMode) return;
      if (target !== 'editBtn') {
        e.preventDefault();
      }
      e.stopPropagation();
      this.selectVPadEditTarget(target);
      try {
        widgetEl.setPointerCapture(e.pointerId);
      } catch {
        // ignore if synthetic/unsupported
      }

      const isResize = target !== 'editBtn' && !!(e.target as HTMLElement)?.closest('[data-vpad-resize]');
      const rect = widgetEl.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const g = this.getVPadWidgetGeom(target);
      const vx = e.clientX - cx;
      const vy = e.clientY - cy;
      const r0 = Math.max(20, Math.hypot(vx, vy));
      const len = Math.hypot(vx, vy);

      dragMode = {
        kind: isResize ? 'resize' : 'move',
        target,
        pointerId: e.pointerId,
        startClientX: e.clientX,
        startClientY: e.clientY,
        startValX: g.x,
        startValY: g.y,
        startScale: g.scale,
        centerClientX: cx,
        centerClientY: cy,
        startRadius: r0,
        dirX: len > 1 ? vx / len : Math.SQRT1_2,
        dirY: len > 1 ? vy / len : Math.SQRT1_2,
        moved: false,
      };
    };

    vpadRoot.addEventListener(
      'pointerdown',
      (e) => {
        if (!this.vpadEditMode) return;
        const widgetEl = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-vpad-widget]');
        if (!widgetEl) return;
        const target = widgetEl.dataset.vpadWidget;
        if (target) beginWidgetDrag(e, target, widgetEl);
      },
      { passive: false }
    );
    quickEditEl.addEventListener(
      'pointerdown',
      (e) => beginWidgetDrag(e, 'editBtn', quickEditEl),
      { passive: false }
    );

    window.addEventListener(
      'pointermove',
      (e) => {
        if (!dragMode || dragMode.pointerId !== e.pointerId) return;
        const distMoved = Math.hypot(e.clientX - dragMode.startClientX, e.clientY - dragMode.startClientY);
        if (dragMode.target === 'editBtn' && !dragMode.moved && distMoved < 6) {
          return;
        }
        if (distMoved >= 6) {
          dragMode.moved = true;
          if (dragMode.target === 'editBtn') {
            suppressQuickEditClick = true;
          }
        }
        const padRect = vpadRoot.getBoundingClientRect();
        const padW = Math.max(1, padRect.width);
        const padH = Math.max(1, padRect.height);
        const g = this.getVPadWidgetGeom(dragMode.target);

        if (dragMode.kind === 'move') {
          const dxPct = ((e.clientX - dragMode.startClientX) / padW) * 100;
          const dyPct = (-(e.clientY - dragMode.startClientY) / padH) * 100;
          g.x = Math.max(VPAD_X_MIN, Math.min(VPAD_X_MAX, Math.round((dragMode.startValX + dxPct) * 2) / 2));
          g.y = Math.max(VPAD_Y_MIN, Math.min(VPAD_Y_MAX, Math.round((dragMode.startValY + dyPct) * 2) / 2));
        } else {
          const signedProj =
            (e.clientX - dragMode.centerClientX) * dragMode.dirX +
            (e.clientY - dragMode.centerClientY) * dragMode.dirY;
          const ratio = signedProj / dragMode.startRadius;
          const nextScale = dragMode.startScale * ratio;
          g.scale = Math.max(
            VPAD_SCALE_MIN,
            Math.min(VPAD_SCALE_MAX, Math.round(nextScale * 100) / 100)
          );
        }
        this.applyVPadLayout();
      },
      { passive: true }
    );

    const endDrag = (e: PointerEvent) => {
      if (!dragMode || dragMode.pointerId !== e.pointerId) return;
      const wasEditDrag = dragMode.target === 'editBtn' && dragMode.moved;
      dragMode = null;
      this.saveVPadLayout();
      if (wasEditDrag) {
        window.setTimeout(() => {
          suppressQuickEditClick = false;
        }, 120);
      }
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
  }

  // =========================================================================
  // 2P LOCAL VERSUS & CLOUDFLARE WORKERS ONLINE VERSUS / SPECTATE SYSTEM
  // =========================================================================
  private isVersusSessionActive(): boolean {
    if (this.netRole !== 'offline') return true;
    return (
      (this.localVersusActive || this.cpuDifficulty === 'human') &&
      !this.arcadeModeActive &&
      !this.attractDemo.active &&
      !this.charSelectActive &&
      !this.endingActive &&
      !this.nameEntry.active
    );
  }

  private formatOnlineHudTag(): string {
    if (this.netRole === 'offline') return '';
    const mySlot = this.getMyActivePlayerSlot();
    const myPeerId = this.getMyOnlinePeerId();
    const qIdx = this.netQueueList.findIndex((q) => q.peerId === myPeerId);
    const roleLabel =
      mySlot === 1
        ? this.netRole === 'host'
          ? '1P HOST'
          : '1P PLAYER'
        : mySlot === 2
          ? this.netRole === 'host'
            ? '2P HOST'
            : '2P PLAYER'
          : qIdx >= 0
            ? `👁 観戦・順番待ち #${qIdx + 1}`
            : '👁 観戦中';
    const trLabel =
      this.netStatus.transport === 'p2p_lan'
        ? 'LAN直通'
        : this.netStatus.transport === 'p2p'
          ? 'P2P'
          : this.netStatus.transport === 'turn'
            ? 'TURN'
            : this.netStatus.transport === 'ws_relay'
              ? 'WS中継'
              : '接続中';
    const ping = this.netStatus.pingMs !== null ? ` ${this.netStatus.pingMs}ms` : '';
    const specs = this.netSpectatorList.length > 0 ? ` · 👁${this.netSpectatorList.length}` : '';
    return `${roleLabel} · ${this.netStatus.roomCode} · ${trLabel}${ping}${specs}`;
  }

  private getMyOnlinePeerId(): string {
    if (this.netRole === 'host') return 'host';
    return this.net.getPeerId() || this.netStatus.peerId || '';
  }

  private getMyActivePlayerSlot(): 1 | 2 | 0 {
    if (this.netRole === 'offline') return 1;
    const myId = this.getMyOnlinePeerId();
    if (!myId) return 0;
    if (myId === this.activeP1PeerId) return 1;
    if (myId === this.activeP2PeerId) return 2;
    return 0;
  }

  private async syncWakeLock(): Promise<void> {
    const want = this.netRole !== 'offline' || this.spectatorWatchActive;
    this.wakeLockWanted = want;
    const navAny = navigator as unknown as {
      wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void>; addEventListener?: (e: string, cb: () => void) => void }> };
    };
    if (!want) {
      if (this.wakeLockSentinel) {
        const s = this.wakeLockSentinel;
        this.wakeLockSentinel = null;
        try {
          await s.release();
        } catch {
          // ignore
        }
      }
      return;
    }
    if (!navAny.wakeLock || document.visibilityState !== 'visible' || this.wakeLockSentinel) return;
    try {
      const sentinel = await navAny.wakeLock.request('screen');
      if (!this.wakeLockWanted) {
        await sentinel.release().catch(() => {});
        return;
      }
      this.wakeLockSentinel = sentinel;
      sentinel.addEventListener?.('release', () => {
        if (this.wakeLockSentinel === sentinel) {
          this.wakeLockSentinel = null;
        }
      });
    } catch {
      // Browser may block wake lock on low battery / unsupported platform — continue cleanly
    }
  }

  private consumeHostPeerInput(peerId: string): FighterInput {
    let slot = this.hostPeerInputs.get(peerId);
    if (!slot) {
      slot = { mask: 0, edgeAccum: 0, buf: createEmptyInput() };
      this.hostPeerInputs.set(peerId, slot);
    }
    const combined = slot.mask | slot.edgeAccum;
    slot.edgeAccum = 0;
    return unpackFighterInputMask(combined, slot.buf);
  }

  private getHostPeerDisplayName(peerId: string): string {
    if (peerId === 'host') return this.localPlayerName.trim() || '名無し1';
    const prof = this.hostPeerProfiles.get(peerId);
    if (prof?.name.trim()) return prof.name.trim();
    return prof ? `名無し${prof.anonIdx}` : peerId;
  }

  private getHostPeerRawName(peerId: string): string {
    if (peerId === 'host') return this.localPlayerName.trim();
    return this.hostPeerProfiles.get(peerId)?.name.trim() || '';
  }

  private getHostPlayerIdentityKey(peerId: string): string {
    const raw = this.getHostPeerRawName(peerId).toLowerCase();
    return raw ? `name:${raw}` : `peer:${peerId}`;
  }

  private getHostPairRecord(p1PeerId: string, p2PeerId: string): { p1Wins: number; p2Wins: number } {
    if (!p1PeerId || !p2PeerId) return { p1Wins: 0, p2Wins: 0 };
    const k1 = this.getHostPlayerIdentityKey(p1PeerId);
    const k2 = this.getHostPlayerIdentityKey(p2PeerId);
    const [aKey, bKey] = k1 <= k2 ? [k1, k2] : [k2, k1];
    const rec = this.hostPairRecords.get(`${aKey}||${bKey}`);
    if (!rec) return { p1Wins: 0, p2Wins: 0 };
    return k1 === rec.aKey
      ? { p1Wins: rec.aWins, p2Wins: rec.bWins }
      : { p1Wins: rec.bWins, p2Wins: rec.aWins };
  }

  private incrementHostPairWin(winnerPeerId: string, loserPeerId: string): void {
    if (!winnerPeerId || !loserPeerId) return;
    const kw = this.getHostPlayerIdentityKey(winnerPeerId);
    const kl = this.getHostPlayerIdentityKey(loserPeerId);
    const [aKey, bKey] = kw <= kl ? [kw, kl] : [kl, kw];
    const pairKey = `${aKey}||${bKey}`;
    let rec = this.hostPairRecords.get(pairKey);
    if (!rec) {
      rec = { aKey, aWins: 0, bWins: 0 };
      this.hostPairRecords.set(pairKey, rec);
    }
    if (kw === rec.aKey) rec.aWins++;
    else rec.bWins++;

    if (this.hostStreakPeerId === winnerPeerId) {
      this.hostStreakCount++;
    } else {
      this.hostStreakPeerId = winnerPeerId;
      this.hostStreakCount = 1;
    }
    this.syncHostSlotNamesAndScores();
  }

  private buildHostQueueList(): NetQueueEntry[] {
    return this.hostWaitQueue.map((peerId) => ({
      peerId,
      name: this.getHostPeerDisplayName(peerId),
    }));
  }

  private buildHostSpectatorList(): NetSpectatorEntry[] {
    const out: NetSpectatorEntry[] = [];
    const seen = new Set<string>();
    const addIfWatcher = (peerId: string) => {
      if (!peerId || peerId === this.activeP1PeerId || peerId === this.activeP2PeerId) return;
      if (seen.has(peerId)) return;
      seen.add(peerId);
      out.push({
        peerId,
        name: this.getHostPeerDisplayName(peerId),
        queued: this.hostWaitQueue.includes(peerId),
      });
    };
    // Queue order first, then pure spectators
    for (const qid of this.hostWaitQueue) addIfWatcher(qid);
    if (this.activeP1PeerId !== 'host' && this.activeP2PeerId !== 'host') {
      addIfWatcher('host');
    }
    for (const pid of this.hostPeerProfiles.keys()) {
      addIfWatcher(pid);
    }
    return out;
  }

  private syncHostSlotNamesAndScores(): void {
    if (this.netRole !== 'host') return;
    this.p1PlayerName = this.activeP1PeerId ? this.getHostPeerDisplayName(this.activeP1PeerId) : '';
    this.p2PlayerName = this.activeP2PeerId ? this.getHostPeerDisplayName(this.activeP2PeerId) : '';
    const rec = this.getHostPairRecord(this.activeP1PeerId, this.activeP2PeerId);
    this.vsWinsP1 = rec.p1Wins;
    this.vsWinsP2 = rec.p2Wins;
    this.vsStreakP1 = this.hostStreakPeerId && this.hostStreakPeerId === this.activeP1PeerId ? this.hostStreakCount : 0;
    this.vsStreakP2 = this.hostStreakPeerId && this.hostStreakPeerId === this.activeP2PeerId ? this.hostStreakCount : 0;
    this.netQueueList = this.buildHostQueueList();
    this.netSpectatorList = this.buildHostSpectatorList();
    this.netPendingTurnPeerId = this.hostPendingTurnPeerId;
    this.netPendingTurnSlot = this.hostPendingTurnSlot;
    this.net.setActivePlayerPeerIds(this.activeP1PeerId, this.activeP2PeerId);
    this.syncSpectatorRenderRate();
    this.lastHudKey = '';
    this.lastVsScoreKey = '';
    this.lastSpectatorOverlayKey = '';
  }

  /**
   * Throttle ONLY WebGL rendering to 30FPS whenever THIS device is spectating (including Host when spectating!)
   * so Host's 60Hz sim + 60Hz broadcast gives both active remote players rock-solid 60FPS!
   */
  private syncSpectatorRenderRate(): void {
    const isOnlineWatching =
      this.netRole !== 'offline' &&
      !this.onlineLobbyHidden &&
      this.getMyActivePlayerSlot() === 0;
    this.viewer.setSpectatorRenderHalfRate(isOnlineWatching);
  }

  private clearHostAutoRotateTimer(): void {
    if (this.hostAutoRotateTimer !== null) {
      window.clearTimeout(this.hostAutoRotateTimer);
      this.hostAutoRotateTimer = null;
    }
  }

  private handleHostMatchEnd(): void {
    if (this.netRole !== 'host') return;
    this.hostRematchReadyPeers.clear();
    this.hostPendingRematchFighters.clear();
    this.netRematchReadyPeers = [];
    const p1Won = this.combat.p1.wins >= this.combat.p2.wins;
    const winnerSlot: 1 | 2 = p1Won ? 1 : 2;
    const loserSlot: 1 | 2 = p1Won ? 2 : 1;
    const winnerPeerId = winnerSlot === 1 ? this.activeP1PeerId : this.activeP2PeerId;
    const loserPeerId = loserSlot === 1 ? this.activeP1PeerId : this.activeP2PeerId;
    if (winnerPeerId && loserPeerId) {
      this.incrementHostPairWin(winnerPeerId, loserPeerId);
    }
    this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(true) });
  }

  /**
   * Authoritative mutual rematch handshake:
   * BOTH active players (activeP1PeerId & activeP2PeerId) must select REMATCH or キャラ変更再戦
   * before the online rematch actually starts!
   */
  private markHostRematchReady(peerId: string): void {
    if (this.netRole !== 'host') return;
    if (this.combat.phase !== 'match_end') return;
    if (!peerId || (peerId !== this.activeP1PeerId && peerId !== this.activeP2PeerId)) return;
    this.hostRematchReadyPeers.add(peerId);
    this.netRematchReadyPeers = Array.from(this.hostRematchReadyPeers);

    const bothReady =
      !!this.activeP1PeerId &&
      !!this.activeP2PeerId &&
      this.hostRematchReadyPeers.has(this.activeP1PeerId) &&
      this.hostRematchReadyPeers.has(this.activeP2PeerId);

    if (bothReady) {
      const nextP1 = this.hostPendingRematchFighters.get(1);
      const nextP2 = this.hostPendingRematchFighters.get(2);
      if (nextP1) {
        this.p1FighterId = nextP1;
        this.el<HTMLSelectElement>('play-p1-select').value = nextP1;
        this.el<HTMLSelectElement>('p1-fighter-select').value = nextP1;
        this.el<HTMLSelectElement>('vs-p1-select').value = nextP1;
      }
      if (nextP2) {
        this.p2FighterId = nextP2;
        this.el<HTMLSelectElement>('play-p2-select').value = nextP2;
        this.el<HTMLSelectElement>('p2-fighter-select').value = nextP2;
        this.el<HTMLSelectElement>('vs-p2-select').value = nextP2;
      }
      this.hostRematchReadyPeers.clear();
      this.hostPendingRematchFighters.clear();
      this.netRematchReadyPeers = [];
      this.startOnlineHostMatch();
      return;
    }

    // Only 1 of 2 players has chosen so far — broadcast updated ready list so both see status!
    this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(true) });
  }

  private rotateHostSlotToNextInQueue(
    vacatedSlot: 1 | 2,
    leavingPeerId: string,
    rejoinTail: boolean
  ): void {
    if (this.netRole !== 'host') return;
    this.clearHostAutoRotateTimer();
    this.hostRematchReadyPeers.clear();
    this.hostPendingRematchFighters.clear();
    this.netRematchReadyPeers = [];
    if (rejoinTail && leavingPeerId && !this.hostWaitQueue.includes(leavingPeerId)) {
      this.hostWaitQueue.push(leavingPeerId);
    }
    // Pull first still-connected peer from queue
    let nextPeerId = '';
    while (this.hostWaitQueue.length > 0) {
      const cand = this.hostWaitQueue.shift()!;
      if (cand === 'host' || this.hostPeerProfiles.has(cand)) {
        nextPeerId = cand;
        break;
      }
    }
    if (!nextPeerId) {
      this.syncHostSlotNamesAndScores();
      this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(true) });
      return;
    }
    if (vacatedSlot === 1) this.activeP1PeerId = nextPeerId;
    else this.activeP2PeerId = nextPeerId;
    this.hostPeerInputs.delete(nextPeerId);
    this.hostPendingTurnPeerId = nextPeerId;
    this.hostPendingTurnSlot = vacatedSlot;
    this.syncHostSlotNamesAndScores();
    this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(true) });
    if (nextPeerId === 'host') {
      void this.audio.unlock().then(() => this.playCombatSfx({ kind: 'coin' }));
      this.openTurnOrRematchModal('turn');
    }
  }

  private confirmHostTurnSelection(peerId: string, fighterId: string, name: string): void {
    if (this.netRole !== 'host' || !peerId || peerId !== this.hostPendingTurnPeerId) return;
    const cleanName = (name || '').trim().slice(0, 16);
    if (peerId === 'host') {
      this.localPlayerName = cleanName;
      try {
        window.localStorage.setItem(NET_PLAYER_NAME_STORAGE_KEY, cleanName);
      } catch {
        // ignore
      }
    } else {
      const prof = this.hostPeerProfiles.get(peerId);
      if (prof) {
        prof.name = cleanName;
        prof.fighterId = fighterId;
      }
    }
    if (this.hostPendingTurnSlot === 1) {
      this.p1FighterId = fighterId;
      this.el<HTMLSelectElement>('play-p1-select').value = fighterId;
      this.el<HTMLSelectElement>('p1-fighter-select').value = fighterId;
      this.el<HTMLSelectElement>('vs-p1-select').value = fighterId;
    } else {
      this.p2FighterId = fighterId;
      this.el<HTMLSelectElement>('play-p2-select').value = fighterId;
      this.el<HTMLSelectElement>('p2-fighter-select').value = fighterId;
      this.el<HTMLSelectElement>('vs-p2-select').value = fighterId;
    }
    this.hostPendingTurnPeerId = '';
    this.syncHostSlotNamesAndScores();
    this.startOnlineHostMatch();
  }

  private setLocalPreferredFighter(fid: string): void {
    if (!VF1_FIGHTER_BLOCKS.some((f) => f.id === fid)) return;
    this.localPreferredFighterId = fid;
    try {
      window.localStorage.setItem('vf1_preferred_fighter_v1', fid);
    } catch {
      // ignore
    }
  }

  private openTurnOrRematchModal(mode: 'turn' | 'rematch_char'): void {
    this.turnModalOpen = true;
    this.turnModalMode = mode;
    const badgeEl = this.el('vs-turn-badge');
    const titleEl = this.el('vs-turn-title');
    const subEl = this.el('vs-turn-sub');
    const nameWrap = this.el('vs-turn-name-wrap');
    const nameInput = this.el<HTMLInputElement>('vs-turn-name-input');
    const fighterSel = this.el<HTMLSelectElement>('vs-turn-fighter-select');
    const confirmBtn = this.el('btn-vs-turn-confirm');
    const cancelBtn = this.el('btn-vs-turn-cancel');

    const mySlot = mode === 'turn'
      ? (this.netRole === 'host' ? this.hostPendingTurnSlot : this.netPendingTurnSlot)
      : this.getMyActivePlayerSlot();
    // Always preserve the player's own chosen fighter (never overwritten by remote fighters during queue/spectate!)
    fighterSel.value = this.localPreferredFighterId;
    nameInput.value = this.localPlayerName;

    if (mode === 'turn') {
      const oppName = mySlot === 1
        ? (this.p2PlayerName.trim() || this.shortFighterName(this.p2FighterId))
        : (this.p1PlayerName.trim() || this.shortFighterName(this.p1FighterId));
      badgeEl.textContent = `🪙 YOUR TURN (${mySlot}P)`;
      titleEl.textContent = `あなたの順番です！ (${mySlot}P 枠)`;
      subEl.textContent = `対戦相手: ${oppName} — プレイヤー名と使用キャラを選んで開始してください`;
      nameWrap.style.display = '';
      confirmBtn.textContent = '▶ 対戦開始！ (FIGHT!)';
      cancelBtn.textContent = '⏹ 退出';
      cancelBtn.style.display = this.netRole === 'host' ? 'none' : '';
    } else {
      badgeEl.textContent = '👤 CHARACTER CHANGE';
      titleEl.textContent = 'キャラ変更して再戦';
      subEl.textContent = '新しい使用キャラを選んでください（勝ち星・連勝数は維持されます）';
      nameWrap.style.display = 'none';
      confirmBtn.textContent = '▶ このキャラで再戦！';
      cancelBtn.textContent = 'キャンセル';
      cancelBtn.style.display = '';
    }
    this.el('vs-turn-overlay').classList.add('visible');
  }

  private closeTurnOrRematchModal(): void {
    this.turnModalOpen = false;
    this.el('vs-turn-overlay').classList.remove('visible');
  }

  private renderOnlineSpectatorOverlay(): void {
    const box = document.getElementById('hud-spectator-box');
    if (!box) return;
    const activeOnline =
      this.netRole !== 'offline' &&
      !this.onlineLobbyHidden &&
      !this.attractDemo.active &&
      !this.charSelectActive &&
      !this.endingActive;
    if (!activeOnline) {
      if (this.lastSpectatorOverlayKey !== 'OFF') {
        this.lastSpectatorOverlayKey = 'OFF';
        box.classList.remove('visible');
        box.textContent = '';
      }
      return;
    }
    const mySlot = this.getMyActivePlayerSlot();
    const myPeerId = this.getMyOnlinePeerId();
    const list = this.netSpectatorList;
    const queue = this.netQueueList;
    const qPosMap = new Map<string, number>();
    for (let i = 0; i < queue.length; i++) {
      qPosMap.set(queue[i].peerId, i + 1);
    }

    const renderListInto = (target: HTMLElement) => {
      if (list.length === 0) return;
      const namesWrap = document.createElement('div');
      namesWrap.className = 'vf-spec-list-names';
      for (const s of list) {
        const row = document.createElement('div');
        row.className = 'vf-spec-list-item';
        if (s.peerId === myPeerId) row.classList.add('is-self');
        const nmSpan = document.createElement('span');
        nmSpan.textContent = s.peerId === myPeerId ? `${s.name} (自分)` : s.name;
        row.appendChild(nmSpan);
        const qPos = qPosMap.get(s.peerId);
        if (qPos !== undefined) {
          const qTag = document.createElement('span');
          qTag.className = 'vf-spec-qtag';
          qTag.textContent = `待#${qPos}`;
          row.appendChild(qTag);
        }
        namesWrap.appendChild(row);
      }
      target.appendChild(namesWrap);
    };

    const listSig = list.map((s) => `${s.peerId}:${s.name}:${qPosMap.get(s.peerId) ?? 0}`).join(',');
    if (mySlot === 0) {
      const myQPos = qPosMap.get(myPeerId) ?? 0;
      const key = `WATCH|${myQPos}|${queue.length}|${listSig}`;
      if (key === this.lastSpectatorOverlayKey) return;
      this.lastSpectatorOverlayKey = key;
      box.textContent = '';
      const mainEl = document.createElement('div');
      mainEl.className = 'vf-spec-badge-main';
      mainEl.textContent = '👁 観戦中';
      box.appendChild(mainEl);
      if (myQPos > 0) {
        const subEl = document.createElement('div');
        subEl.className = 'vf-spec-queue-sub';
        subEl.textContent = `🪙 順番待ち ${myQPos}番目 / 全${queue.length}人`;
        box.appendChild(subEl);
      } else if (queue.length > 0) {
        const subEl = document.createElement('div');
        subEl.className = 'vf-spec-queue-sub';
        subEl.textContent = `🪙 対戦待ち: ${queue.length}人`;
        box.appendChild(subEl);
      }
      renderListInto(box);
      box.classList.add('visible');
      return;
    }
    // Active 1P / 2P player: display compact list of spectating & waiting player names!
    if (list.length === 0) {
      if (this.lastSpectatorOverlayKey !== 'EMPTY') {
        this.lastSpectatorOverlayKey = 'EMPTY';
        box.classList.remove('visible');
        box.textContent = '';
      }
      return;
    }
    const key = `LIST|${listSig}`;
    if (key === this.lastSpectatorOverlayKey) return;
    this.lastSpectatorOverlayKey = key;
    box.textContent = '';
    const head = document.createElement('div');
    head.className = 'vf-spec-list-head';
    head.textContent =
      queue.length > 0 ? `👁 観戦 (${list.length}) · 待${queue.length}` : `👁 観戦 (${list.length})`;
    box.appendChild(head);
    renderListInto(box);
    box.classList.add('visible');
  }

  private updateVersusModeBadge(): void {
    const el = document.getElementById('vs-mode-badge');
    if (!el) return;
    if (this.netRole === 'host') {
      el.textContent = `HOST · ${this.netStatus.roomCode}`;
      el.classList.add('connected');
    } else if (this.netRole === 'guest') {
      el.textContent = `2P · ${this.netStatus.roomCode}`;
      el.classList.add('connected');
    } else if (this.netRole === 'spectator') {
      el.textContent = `👁 観戦 · ${this.netStatus.roomCode}`;
      el.classList.add('connected');
    } else if (this.localVersusActive || this.cpuDifficulty === 'human') {
      el.textContent = 'LOCAL 2P';
      el.classList.add('connected');
    } else {
      el.textContent = '1P';
      el.classList.remove('connected');
    }
  }

  private initVersusAndOnline(): void {
    // Load saved Cloudflare Workers relay URL (default: https://vf1-versus-relay.musicawa.workers.dev/)
    // + check invite query params (`?room=VF-1234&relay=https://...`)
    try {
      const saved = normalizeServerHttpUrl(window.localStorage.getItem(NET_SERVER_URL_STORAGE_KEY) || '');
      const isOldTypo = saved.includes('vf1-versus-relay.vf1-versus-relay.workers.dev');
      this.netServerUrl = saved && !isOldTypo ? saved : DEFAULT_NET_SERVER_URL;
      if (isOldTypo) window.localStorage.setItem(NET_SERVER_URL_STORAGE_KEY, this.netServerUrl);
      this.localPlayerName = (window.localStorage.getItem(NET_PLAYER_NAME_STORAGE_KEY) || '').trim().slice(0, 16);
      const savedFighter = window.localStorage.getItem('vf1_preferred_fighter_v1') || '';
      if (savedFighter && VF1_FIGHTER_BLOCKS.some((f) => f.id === savedFighter)) {
        this.localPreferredFighterId = savedFighter;
      }
    } catch {
      this.netServerUrl = DEFAULT_NET_SERVER_URL;
      this.localPlayerName = '';
    }
    this.el<HTMLSelectElement>('vs-join-p2-select').value = this.localPreferredFighterId;
    this.el<HTMLSelectElement>('vs-turn-fighter-select').value = this.localPreferredFighterId;
    this.p1PlayerName = this.localPlayerName;
    const sanitizePlayerName = (raw: string): string => raw.trim().slice(0, 16);
    const saveLocalPlayerName = (name: string) => {
      this.localPlayerName = sanitizePlayerName(name);
      try {
        window.localStorage.setItem(NET_PLAYER_NAME_STORAGE_KEY, this.localPlayerName);
      } catch {
        // ignore
      }
    };
    const p1NameInput = this.el<HTMLInputElement>('vs-p1-player-input');
    const p2NameInput = this.el<HTMLInputElement>('vs-p2-player-input');
    const joinNameInput = this.el<HTMLInputElement>('vs-join-player-input');
    p1NameInput.value = this.localPlayerName;
    joinNameInput.value = this.localPlayerName;

    p1NameInput.addEventListener('input', () => {
      const nm = sanitizePlayerName(p1NameInput.value);
      if (this.netRole === 'host' || this.vsSetupMode === 'host') {
        saveLocalPlayerName(nm);
        joinNameInput.value = nm;
        this.p1PlayerName = nm || '名無し1';
        this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(false) });
      } else {
        this.p1PlayerName = nm;
      }
      this.lastHudKey = '';
    });
    p2NameInput.addEventListener('input', () => {
      const nm = sanitizePlayerName(p2NameInput.value);
      this.p2PlayerName = nm;
      if (this.netRole === 'guest' || this.vsSetupMode === 'guest') {
        saveLocalPlayerName(nm);
        joinNameInput.value = nm;
        this.net.sendCtrl({
          kind: 'guest_pick',
          p2Id: this.p2FighterId,
          ready: this.netGuestReady,
          p2PlayerName: nm,
        });
      }
      this.lastHudKey = '';
    });
    joinNameInput.addEventListener('input', () => {
      const nm = sanitizePlayerName(joinNameInput.value);
      saveLocalPlayerName(nm);
      if (this.vsSetupMode === 'host_create') {
        this.p1PlayerName = nm;
        p1NameInput.value = nm;
      } else {
        this.p2PlayerName = nm;
        p2NameInput.value = nm;
      }
      this.lastHudKey = '';
    });
    const params = new URLSearchParams(window.location.search);
    const paramRelay = params.get('relay') || params.get('server') || '';
    const paramRoom = params.get('room') || '';
    if (paramRelay) {
      this.netServerUrl = normalizeServerHttpUrl(paramRelay) || DEFAULT_NET_SERVER_URL;
      try {
        window.localStorage.setItem(NET_SERVER_URL_STORAGE_KEY, this.netServerUrl);
      } catch {
        // ignore
      }
    }
    const urlInput = this.el<HTMLInputElement>('net-server-url');
    const roomInput = this.el<HTMLInputElement>('net-room-code');
    urlInput.value = `${this.netServerUrl}/`;
    roomInput.value = paramRoom ? normalizeRoomCodeInput(paramRoom) : DEFAULT_NET_ROOM_CODE;

    urlInput.addEventListener('change', () => {
      const norm = normalizeServerHttpUrl(urlInput.value) || DEFAULT_NET_SERVER_URL;
      this.netServerUrl = norm;
      urlInput.value = `${norm}/`;
      try {
        window.localStorage.setItem(NET_SERVER_URL_STORAGE_KEY, norm);
      } catch {
        // ignore
      }
    });

    this.el('btn-net-notice-ok').addEventListener('click', () => this.confirmNetNoticeModal());
    this.el('btn-net-leave-cancel').addEventListener('click', () => this.closeLeaveOnlineConfirm());
    this.el('btn-net-leave-confirm').addEventListener('click', () => {
      // Double confirmation specifically for Room Host so accidental tap never closes everyone's room!
      if (this.netRole === 'host' && this.netLeaveConfirmStep === 1) {
        this.netLeaveConfirmStep = 2;
        this.el('net-leave-confirm-title').textContent = '⚠ 最終確認: 本当にルームを終了しますか？ (2/2)';
        this.el('net-leave-confirm-body').textContent =
          'この操作は取り消せません。現在接続中の対戦者・観戦者全員が切断されます。本当に退出してよろしいですか？';
        const btn = this.el('btn-net-leave-confirm');
        btn.textContent = '本当にルームを終了する';
        btn.classList.add('danger-confirm');
        return;
      }
      const cb = this.netLeaveConfirmAction;
      this.closeLeaveOnlineConfirm();
      cb?.();
    });
    this.el('btn-spec-wait-leave').addEventListener('click', () => {
      this.requestLeaveOnlineConfirm(() => this.stopSpectatorWatchAndLeave());
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        void this.syncWakeLock();
      }
    });
    this.el('btn-vs-turn-confirm').addEventListener('click', () => {
      const fid = this.el<HTMLSelectElement>('vs-turn-fighter-select').value;
      const nm = sanitizePlayerName(this.el<HTMLInputElement>('vs-turn-name-input').value);
      const mode = this.turnModalMode;
      this.setLocalPreferredFighter(fid);
      this.closeTurnOrRematchModal();
      if (mode === 'turn') {
        saveLocalPlayerName(nm);
        this.el('hud-match-end-actions').classList.remove('visible');
        this.matchEndWasVisible = false;
        if (this.netRole === 'host') {
          this.confirmHostTurnSelection('host', fid, nm);
        } else {
          // Suppress any stale match-end buttons while waiting ~30-80ms for Host's new match_config!
          this.netAwaitingTurnStart = true;
          this.net.sendCtrl({ kind: 'turn_confirm', fighterId: fid, name: nm });
        }
        return;
      }
      // mode === 'rematch_char'
      if (this.netRole === 'host') {
        const mySlot = this.getMyActivePlayerSlot();
        if (mySlot === 1 || mySlot === 2) {
          this.hostPendingRematchFighters.set(mySlot, fid);
          this.markHostRematchReady('host');
        }
      } else if (this.netRole !== 'offline') {
        const myPeerId = this.getMyOnlinePeerId();
        if (myPeerId && !this.netRematchReadyPeers.includes(myPeerId)) {
          this.netRematchReadyPeers = [...this.netRematchReadyPeers, myPeerId];
        }
        this.net.sendCtrl({ kind: 'rematch_char_req', fighterId: fid, name: this.localPlayerName });
      } else {
        this.p1FighterId = fid;
        this.el<HTMLSelectElement>('play-p1-select').value = fid;
        this.el<HTMLSelectElement>('p1-fighter-select').value = fid;
        this.enterPlayMode(true);
      }
    });
    this.el('btn-vs-turn-cancel').addEventListener('click', () => {
      const wasTurn = this.turnModalMode === 'turn';
      if (wasTurn && this.netRole !== 'offline' && this.netRole !== 'host') {
        this.requestLeaveOnlineConfirm(() => {
          this.closeTurnOrRematchModal();
          this.leaveOnlineRoom(false, true);
        });
        return;
      }
      this.closeTurnOrRematchModal();
    });
    this.el('btn-vs-join-connect').addEventListener('click', () => {
      const code =
        normalizeRoomCodeInput(this.el<HTMLInputElement>('vs-join-room-input').value) ||
        DEFAULT_NET_ROOM_CODE;
      const nm = sanitizePlayerName(joinNameInput.value);
      saveLocalPlayerName(nm);
      this.p2PlayerName = nm;
      roomInput.value = code;
      this.el<HTMLInputElement>('vs-join-room-input').value = code;
      this.el('vs-join-error').textContent = '';
      this.connectAsOnlineGuest(code);
    });
    this.el('btn-vs-host-reopen').addEventListener('click', () => {
      const code =
        normalizeRoomCodeInput(this.el<HTMLInputElement>('vs-join-room-input').value) ||
        DEFAULT_NET_ROOM_CODE;
      const nm = sanitizePlayerName(joinNameInput.value);
      saveLocalPlayerName(nm);
      this.p1PlayerName = nm;
      roomInput.value = code;
      this.el<HTMLInputElement>('vs-join-room-input').value = code;
      this.el('vs-join-error').textContent = '';
      this.connectAsOnlineHost(code);
    });

    this.net = new VersusNetClient({
      onStatus: (st) => {
        this.netStatus = st;
        this.netRole = st.role;
        void this.syncWakeLock();
        this.syncSpectatorRenderRate();
        // Whenever any non-host peer receives `welcome` (has peerId), announce profile + queue intent to Host!
        if ((st.role === 'guest' || st.role === 'spectator') && st.connected && st.peerId && st.peerId !== this.netHelloSentPeerId) {
          this.netHelloSentPeerId = st.peerId;
          this.net.sendCtrl({
            kind: 'peer_hello',
            name: this.localPlayerName,
            fighterId: this.localPreferredFighterId,
            wantsQueue: this.netWantsQueue,
          });
        }
        // Play authentic 1993 VF1 ROM Coin Insert chime on Guest the instant 2P join is accepted (`welcome` -> peerId='guest')!
        if (st.role === 'guest' && st.connected && st.peerId === 'guest' && !this.netGuestAcceptedSfxPlayed) {
          this.netGuestAcceptedSfxPlayed = true;
          this.netGuestReady = true;
          this.p2FighterId = this.localPreferredFighterId;
          this.net.sendCtrl({
            kind: 'guest_pick',
            p2Id: this.localPreferredFighterId,
            ready: true,
            p2PlayerName: this.p2PlayerName,
          });
          void this.audio.unlock().then(() => {
            this.playCombatSfx({ kind: 'coin' });
          });
        }
        // If Spectator auto-reconnect detected room recovery (`welcome` -> connected as spectator), update wait card!
        if (this.spectatorWatchActive) {
          if (st.role === 'spectator' && st.connected) {
            this.stopSpectatorReconnectTimer();
            if (this.onlineLobbyHidden) {
              this.updateSpectatorWaitCard(
                this.spectatorWatchRoom,
                this.netWantsQueue ? '対戦待ち観戦に接続しました' : 'ルームを検知しました',
                this.netWantsQueue
                  ? '現在2名が対戦中です。観戦しながら順番をお待ちください（順番が来ると通知されます）。'
                  : '対戦開始を待っています…（試合が始まると自動で観戦を再開します）'
              );
            }
          } else if (st.role === 'offline') {
            this.ensureSpectatorReconnectTimer();
          }
        }
        // If Guest failed to join (e.g. room not yet open), keep them cleanly on the Join Menu with the message!
        if (
          this.vsSetupOpen &&
          this.vsSetupMode === 'guest' &&
          st.role === 'offline' &&
          st.errorText &&
          !this.netNoticeOpen
        ) {
          this.vsSetupMode = 'join';
          this.el<HTMLInputElement>('vs-join-room-input').value =
            normalizeRoomCodeInput(roomInput.value) || DEFAULT_NET_ROOM_CODE;
          this.el('vs-join-error').textContent = st.errorText;
        }
        this.updateNetStatusUi();
        this.updateVersusModeBadge();
        if (this.vsSetupOpen) {
          this.syncVersusSetupUi();
        }
      },
      onAutoQueuedAsSpectator: () => {
        // 3rd+ Challenger tried "対戦参加 (2P)" on a busy room -> seamlessly switch to Spectate + Waiting Queue!
        this.netWantsQueue = true;
        this.netHelloSentPeerId = '';
        this.spectatorWatchActive = true;
        this.spectatorWatchRoom =
          normalizeRoomCodeInput(roomInput.value) || DEFAULT_NET_ROOM_CODE;
        this.closeVersusSetupModal();
        this.showSpectatorWaitOverlay(
          this.spectatorWatchRoom,
          '対戦中のため待ち行列へ参加します…',
          '観戦しながら順番をお待ちください。自分の番が来るとキャラ選択画面が表示されます。'
        );
      },
      onRemoteInput: (fromPeerId, mask) => {
        // Preserve 1-frame rising edges across jitter per peerId (supports guest AND promoted spec-N!)
        let slot = this.hostPeerInputs.get(fromPeerId);
        if (!slot) {
          slot = { mask: 0, edgeAccum: 0, buf: createEmptyInput() };
          this.hostPeerInputs.set(fromPeerId, slot);
        }
        slot.mask = mask & ~NET_INPUT_EDGE_MASK;
        slot.edgeAccum |= mask & NET_INPUT_EDGE_MASK;
      },
      onRemoteFrame: (pkt) => {
        // Strict monotonic sequence filter: never overwrite newer state with an older out-of-order UDP packet!
        if (this.netLastReceivedSeq > 0 && pkt.seq <= this.netLastReceivedSeq && this.netLastReceivedSeq - pkt.seq < 120) {
          return;
        }
        this.netLastReceivedSeq = pkt.seq;
        this.netFrameQueue.push(pkt);
        if (this.netFrameQueue.length > 4) {
          this.netFrameQueue.splice(0, this.netFrameQueue.length - 2);
        }
        if (!this.netLatestFrame) {
          this.netLatestFrame = pkt;
        }
        // If Spectator/Queued/Guest is waiting for match start and a live frame arrives, reveal arena immediately!
        if (
          this.onlineLobbyHidden &&
          !this.netNoticeOpen &&
          (this.netRole === 'spectator' || (this.netRole === 'guest' && !this.vsSetupOpen))
        ) {
          this.showArenaForOnlineMatch();
        }
      },
      onCtrl: (msg, fromPeerId) => {
        this.handleNetCtrlMessage(msg, fromPeerId);
      },
      onPeerJoined: (peerId, role) => {
        if (this.netRole !== 'host') return;
        if (!this.hostPeerProfiles.has(peerId)) {
          this.hostPeerProfiles.set(peerId, {
            peerId,
            name: '',
            fighterId: this.p2FighterId,
            wantsQueue: role === 'guest',
            anonIdx: this.hostNextAnonIdx++,
          });
        }
        if (role === 'guest') {
          this.netGuestReady = true;
          const isNewGuestJoin = !this.netGuestJoinedSfxPlayed;
          const hasVacantP2 = !this.activeP2PeerId || this.activeP2PeerId === peerId;
          if (hasVacantP2) {
            this.activeP2PeerId = peerId;
            if (!this.activeP1PeerId) this.activeP1PeerId = 'host';
          } else if (!this.hostWaitQueue.includes(peerId)) {
            this.hostWaitQueue.push(peerId);
          }
          this.syncHostSlotNamesAndScores();
          const shouldAutoStart = isNewGuestJoin && hasVacantP2 && (this.vsSetupOpen || this.onlineLobbyHidden);
          if (isNewGuestJoin) {
            this.netGuestJoinedSfxPlayed = true;
            void this.audio.unlock().then(() => {
              this.playCombatSfx({ kind: 'coin' });
            });
          }
          if (shouldAutoStart) {
            this.netPendingAutoStart = true;
            this.syncVersusSetupUi();
            // Wait briefly for Guest's `guest_pick` (player name + fighter) so both reflect on Host before match starts;
            // safety fallback starts automatically within 900ms even if guest_pick is delayed!
            this.clearNetAutoStartTimer();
            this.netAutoStartTimer = window.setTimeout(() => {
              this.netAutoStartTimer = null;
              if (
                this.netPendingAutoStart &&
                this.netRole === 'host' &&
                this.activeP2PeerId &&
                (this.vsSetupOpen || this.onlineLobbyHidden) &&
                !this.netNoticeOpen
              ) {
                this.netPendingAutoStart = false;
                this.startOnlineHostMatch();
              }
            }, 900);
            return;
          }
        }
        this.syncHostSlotNamesAndScores();
        // Broadcast updated config (including spectator list) to ALL peers so active players see new spectators right away!
        const inMatch = !this.vsSetupOpen && !this.onlineLobbyHidden && this.isPlayMode && !this.attractDemo.active;
        this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(inMatch) });
        this.syncVersusSetupUi();
      },
      onPeerLeft: (peerId, role) => {
        if (this.netRole !== 'host') return;
        this.hostPeerInputs.delete(peerId);
        this.hostPeerProfiles.delete(peerId);
        this.hostWaitQueue = this.hostWaitQueue.filter((id) => id !== peerId);
        if (role === 'guest') {
          this.netGuestReady = false;
          this.netGuestJoinedSfxPlayed = false;
          this.netPendingAutoStart = false;
          this.clearNetAutoStartTimer();
        }

        // Case 1: The peer who was choosing fighter in Turn Ready modal disconnected
        if (this.hostPendingTurnPeerId === peerId) {
          const slot = this.hostPendingTurnSlot;
          this.hostPendingTurnPeerId = '';
          if (this.hostWaitQueue.length > 0) {
            this.rotateHostSlotToNextInQueue(slot, '', false);
            return;
          }
          // Nobody else in queue: clear vacated slot and fall through to waiting room if < 2 active
          if (slot === 1) this.activeP1PeerId = '';
          else this.activeP2PeerId = '';
        }

        const wasP1 = this.activeP1PeerId === peerId;
        const wasP2 = this.activeP2PeerId === peerId;
        if (wasP1 || wasP2) {
          const vacatedSlot: 1 | 2 = wasP1 ? 1 : 2;
          if (this.hostWaitQueue.length > 0) {
            // Seamless queue promotion: next waiting challenger takes the vacated seat!
            this.rotateHostSlotToNextInQueue(vacatedSlot, '', false);
            return;
          }
          // Queue is empty -> return Host to waiting room cleanly!
          this.clearHostAutoRotateTimer();
          this.activeP1PeerId = 'host';
          this.activeP2PeerId = '';
          this.hostPendingTurnPeerId = '';
          this.syncHostSlotNamesAndScores();
          const roomCode = this.netStatus.roomCode || DEFAULT_NET_ROOM_CODE;
          this.hideArenaForOnlineLobby();
          this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(false) });
          this.showNetNoticeModal(
            '対戦相手が切断されました',
            `まもなくルーム（${roomCode}）の待受メニュー（2P参加待ち）へ自動で戻ります…`,
            '今すぐ待受メニューへ',
            () => {
              if (this.netRole === 'host') {
                this.openVersusSetupModal('host');
              } else {
                this.connectAsOnlineHost(roomCode);
              }
            },
            2200
          );
          this.syncVersusSetupUi();
          return;
        }

        // Pure spectator or queued watcher left: broadcast updated spectator/queue list!
        this.syncHostSlotNamesAndScores();
        const inMatch = !this.vsSetupOpen && !this.onlineLobbyHidden && this.isPlayMode && !this.attractDemo.active;
        this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(inMatch) });
        this.syncVersusSetupUi();
      },
      onHostClosed: (_reason) => {
        const prevRole = this.netRole;
        const prevRoom =
          this.netStatus.roomCode ||
          normalizeRoomCodeInput(roomInput.value) ||
          DEFAULT_NET_ROOM_CODE;
        this.closeTurnOrRematchModal();
        this.netLatestFrame = null;
        this.netLastRemoteHud = null;
        this.netLoadedMatchKey = '';
        this.netPendingTurnPeerId = '';
        this.netQueueList = [];
        this.netSpectatorList = [];
        this.hideArenaForOnlineLobby();
        if (prevRole === 'guest' || (prevRole === 'spectator' && this.netWantsQueue)) {
          this.spectatorWatchActive = false;
          this.stopSpectatorReconnectTimer();
          this.closeVersusSetupModal();
          this.showNetNoticeModal(
            '対戦相手が退出しました',
            `確認後、対戦参加メニュー（${prevRoom}）へ戻ります。`,
            'OK（対戦参加メニューへ）',
            () => {
              this.el<HTMLInputElement>('vs-join-room-input').value = prevRoom;
              this.el('vs-join-error').textContent = '';
              this.openVersusSetupModal('join');
            }
          );
        } else if (prevRole === 'spectator' || this.spectatorWatchActive) {
          // Pure spectator: hide play screen and automatically watch for room recovery to resume spectating!
          this.spectatorWatchActive = true;
          this.spectatorWatchRoom = prevRoom;
          this.showSpectatorWaitOverlay(
            prevRoom,
            'ルーム回復を待機中…',
            'ルームが終了しました。同じルーム番号が回復すると自動で観戦画面を再開します。'
          );
          this.ensureSpectatorReconnectTimer();
        }
        void this.syncWakeLock();
      },
    });

    // Local 2P buttons
    this.el('btn-vs-local-open').addEventListener('click', () => {
      if (!this.romSet) {
        this.el('net-error-msg').textContent = '先に VF1 の ROM (vf.zip) を読み込んでください。';
        return;
      }
      if (this.netRole !== 'offline') {
        this.leaveOnlineRoom(true, false);
      }
      this.openVersusSetupModal('local');
    });

    this.el('btn-vs-swap-pads').addEventListener('click', () => {
      this.input.setGamepadSwap(!this.input.isGamepadSwap());
      this.updateGamepadStatusUi();
    });

    this.el('btn-vs-reset-score').addEventListener('click', () => {
      this.vsWinsP1 = 0;
      this.vsWinsP2 = 0;
      this.vsStreakP1 = 0;
      this.vsStreakP2 = 0;
      this.hostStreakPeerId = '';
      this.hostStreakCount = 0;
      this.hostPairRecords.clear();
      this.lastVsScoreKey = '';
      this.syncVersusSetupUi();
      if (this.netRole === 'host') {
        const inMatch = !this.vsSetupOpen && this.isPlayMode && !this.attractDemo.active;
        this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(inMatch) });
      }
    });

    // Online Host / Join / Spectate buttons
    this.el('btn-net-host').addEventListener('click', () => {
      if (!this.romSet) {
        this.el('net-error-msg').textContent = '先に VF1 の ROM (vf.zip) を読み込んでください。';
        return;
      }
      const code = normalizeRoomCodeInput(roomInput.value) || DEFAULT_NET_ROOM_CODE;
      roomInput.value = code;
      this.connectAsOnlineHost(code);
    });

    this.el('btn-net-join').addEventListener('click', () => {
      if (!this.romSet) {
        this.el('net-error-msg').textContent = '先に VF1 の ROM (vf.zip) を読み込んでください。';
        return;
      }
      const code = normalizeRoomCodeInput(roomInput.value) || DEFAULT_NET_ROOM_CODE;
      roomInput.value = code;
      this.el<HTMLInputElement>('vs-join-room-input').value = code;
      this.el<HTMLSelectElement>('vs-join-p2-select').value = this.localPreferredFighterId;
      this.el('vs-join-error').textContent = '';
      this.hideArenaForOnlineLobby();
      this.openVersusSetupModal('join');
    });

    this.el('btn-net-spectate').addEventListener('click', () => {
      if (!this.romSet) {
        this.el('net-error-msg').textContent = '先に VF1 の ROM (vf.zip) を読み込んでください。';
        return;
      }
      const code = normalizeRoomCodeInput(roomInput.value) || DEFAULT_NET_ROOM_CODE;
      roomInput.value = code;
      this.connectAsOnlineSpectator(code);
    });

    this.el('btn-net-copy-invite').addEventListener('click', () => this.copyInviteToClipboard());
    this.el('btn-vs-lobby-copy').addEventListener('click', () => this.copyInviteToClipboard());
    this.el('btn-net-lobby-open').addEventListener('click', () => {
      if (this.netRole === 'host') {
        this.netPendingAutoStart = false;
        this.clearNetAutoStartTimer();
        this.hideArenaForOnlineLobby();
        this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(false) });
        this.openVersusSetupModal('host');
      } else if (this.netRole === 'guest') {
        this.netGuestReady = false;
        this.hideArenaForOnlineLobby();
        this.net.sendCtrl({ kind: 'lobby_req' });
        this.openVersusSetupModal('guest');
      }
    });
    this.el('btn-net-leave').addEventListener('click', () => {
      this.requestLeaveOnlineConfirm(() => this.leaveOnlineRoom(false, true));
    });
    this.el('btn-vs-setup-leave').addEventListener('click', () => {
      this.requestLeaveOnlineConfirm(() => this.leaveOnlineRoom(false, true));
    });
    this.el('btn-vs-setup-close').addEventListener('click', () => {
      if (this.netRole === 'host' || this.netRole === 'guest') {
        this.requestLeaveOnlineConfirm(() => this.leaveOnlineRoom(false, true));
      } else {
        this.closeVersusSetupModal();
        if (this.onlineLobbyHidden) {
          this.showArenaForOnlineMatch();
          if (this.romSet) this.startAttractDemo(false);
        }
      }
    });

    // Setup modal fighter / stage selectors
    this.el<HTMLSelectElement>('vs-p1-select').addEventListener('change', (e) => {
      this.p1FighterId = (e.target as HTMLSelectElement).value;
      this.setLocalPreferredFighter(this.p1FighterId);
      this.el<HTMLSelectElement>('play-p1-select').value = this.p1FighterId;
      this.el<HTMLSelectElement>('p1-fighter-select').value = this.p1FighterId;
      if (this.netRole === 'host') {
        this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(false) });
      }
    });
    this.el<HTMLSelectElement>('vs-join-p2-select').addEventListener('change', (e) => {
      const fid = (e.target as HTMLSelectElement).value;
      this.setLocalPreferredFighter(fid);
      this.p2FighterId = fid;
      this.el<HTMLSelectElement>('play-p2-select').value = fid;
      this.el<HTMLSelectElement>('p2-fighter-select').value = fid;
      this.el<HTMLSelectElement>('vs-p2-select').value = fid;
    });
    this.el<HTMLSelectElement>('vs-p2-select').addEventListener('change', (e) => {
      const fid = (e.target as HTMLSelectElement).value;
      this.p2FighterId = fid;
      if (this.netRole === 'guest' || this.vsSetupMode === 'guest') {
        this.setLocalPreferredFighter(fid);
      }
      this.el<HTMLSelectElement>('play-p2-select').value = fid;
      this.el<HTMLSelectElement>('p2-fighter-select').value = fid;
      this.el<HTMLSelectElement>('vs-join-p2-select').value = this.localPreferredFighterId;
      if (this.netRole === 'host') {
        this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(false) });
      } else if (this.netRole === 'guest') {
        this.net.sendCtrl({
          kind: 'guest_pick',
          p2Id: fid,
          ready: this.netGuestReady,
          p2PlayerName: this.p2PlayerName,
        });
      }
    });
    this.el<HTMLSelectElement>('vs-stage-select').addEventListener('change', (e) => {
      this.stageRingId = (e.target as HTMLSelectElement).value;
      this.el<HTMLSelectElement>('play-ring-select').value = this.stageRingId;
      this.el<HTMLSelectElement>('stage-ring-select').value = this.stageRingId;
      if (this.netRole === 'host') {
        this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(false) });
      }
    });

    this.el('btn-vs-guest-ready').addEventListener('click', () => {
      if (this.netRole !== 'guest') return;
      this.netGuestReady = !this.netGuestReady;
      this.net.sendCtrl({
        kind: 'guest_pick',
        p2Id: this.p2FighterId,
        ready: this.netGuestReady,
        p2PlayerName: this.p2PlayerName,
      });
      this.syncVersusSetupUi();
    });

    this.el('btn-vs-start-match').addEventListener('click', () => {
      if (this.netRole === 'host') {
        this.startOnlineHostMatch();
      } else if (this.netRole === 'offline') {
        this.startLocalVersusMatch();
      }
    });

    this.updateGamepadStatusUi();
    this.updateNetStatusUi();
  }

  private buildHostMatchConfig(inMatch: boolean): NetMatchConfig {
    return {
      p1Id: this.p1FighterId,
      p2Id: this.p2FighterId,
      p1PlayerName: this.p1PlayerName,
      p2PlayerName: this.p2PlayerName,
      stageRingId: this.stageRingId,
      ringSize: this.ringSizeMode,
      roundsToWin: this.roundsToWin,
      roundTimerSec: Number(this.el<HTMLSelectElement>('play-timer-select').value) || 30,
      vsWinsP1: this.vsWinsP1,
      vsWinsP2: this.vsWinsP2,
      p1Streak: this.vsStreakP1,
      p2Streak: this.vsStreakP2,
      activeP1PeerId: this.activeP1PeerId,
      activeP2PeerId: this.activeP2PeerId,
      queue: this.buildHostQueueList(),
      spectators: this.buildHostSpectatorList(),
      pendingTurnPeerId: this.hostPendingTurnPeerId || undefined,
      pendingTurnSlot: this.hostPendingTurnPeerId ? this.hostPendingTurnSlot : undefined,
      rematchReadyPeerIds: this.hostRematchReadyPeers.size > 0 ? Array.from(this.hostRematchReadyPeers) : undefined,
      matchRevision: this.hostMatchRevision,
      inMatch,
    };
  }

  private handleNetCtrlMessage(msg: NetCtrlMessage, fromPeerId: string): void {
    if (msg.kind === 'sfx') {
      for (const ev of msg.events) {
        this.playCombatSfx(ev);
      }
      return;
    }
    if (msg.kind === 'pause_state' && this.netRole !== 'host') {
      if (this.isPaused !== msg.paused) {
        this.togglePauseState(true);
      }
      return;
    }
    if (msg.kind === 'peer_hello' && this.netRole === 'host') {
      let prof = this.hostPeerProfiles.get(fromPeerId);
      if (!prof) {
        prof = {
          peerId: fromPeerId,
          name: '',
          fighterId: this.p2FighterId,
          wantsQueue: msg.wantsQueue,
          anonIdx: this.hostNextAnonIdx++,
        };
        this.hostPeerProfiles.set(fromPeerId, prof);
      }
      prof.name = (msg.name || '').trim().slice(0, 16);
      if (msg.fighterId) prof.fighterId = msg.fighterId;
      prof.wantsQueue = Boolean(msg.wantsQueue);

      const isActive = fromPeerId === this.activeP1PeerId || fromPeerId === this.activeP2PeerId;
      if (prof.wantsQueue && !isActive) {
        if (!this.activeP2PeerId) {
          // Room was waiting for 2P -> seat directly and start!
          this.activeP2PeerId = fromPeerId;
          this.p2FighterId = prof.fighterId || this.p2FighterId;
          this.el<HTMLSelectElement>('play-p2-select').value = this.p2FighterId;
          this.el<HTMLSelectElement>('p2-fighter-select').value = this.p2FighterId;
          this.el<HTMLSelectElement>('vs-p2-select').value = this.p2FighterId;
          this.syncHostSlotNamesAndScores();
          void this.audio.unlock().then(() => this.playCombatSfx({ kind: 'coin' }));
          this.startOnlineHostMatch();
          return;
        }
        // Room already has 2 active fighters -> append to waiting queue!
        if (!this.hostWaitQueue.includes(fromPeerId)) {
          this.hostWaitQueue.push(fromPeerId);
        }
      }
      this.syncHostSlotNamesAndScores();
      const inMatch = !this.vsSetupOpen && !this.onlineLobbyHidden && this.isPlayMode && !this.attractDemo.active;
      this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(inMatch) });
      this.syncVersusSetupUi();
      return;
    }
    if (msg.kind === 'lobby_req' && this.netRole === 'host') {
      this.netPendingAutoStart = false;
      this.clearNetAutoStartTimer();
      this.netGuestReady = false;
      this.hideArenaForOnlineLobby();
      this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(false) });
      this.openVersusSetupModal('host');
      return;
    }
    if (msg.kind === 'guest_pick' && this.netRole === 'host') {
      const prof = this.hostPeerProfiles.get(fromPeerId);
      if (prof) {
        prof.fighterId = msg.p2Id;
        if (typeof msg.p2PlayerName === 'string') {
          prof.name = msg.p2PlayerName.trim().slice(0, 16);
        }
      }
      if (fromPeerId === this.activeP2PeerId || !this.activeP2PeerId) {
        this.p2FighterId = msg.p2Id;
        this.netGuestReady = msg.ready;
        if (typeof msg.p2PlayerName === 'string') {
          this.p2PlayerName = msg.p2PlayerName.trim().slice(0, 16);
          this.lastHudKey = '';
        }
        this.el<HTMLSelectElement>('play-p2-select').value = this.p2FighterId;
        this.el<HTMLSelectElement>('p2-fighter-select').value = this.p2FighterId;
        this.el<HTMLSelectElement>('vs-p2-select').value = this.p2FighterId;
        this.el<HTMLInputElement>('vs-p2-player-input').value = this.p2PlayerName;
      }
      this.syncHostSlotNamesAndScores();
      this.net.sendCtrl({
        kind: 'match_config',
        config: this.buildHostMatchConfig(!this.vsSetupOpen && !this.onlineLobbyHidden),
      });
      this.syncVersusSetupUi();
      // If waiting to auto-start right after initial 2P join, start smoothly ~350ms after 2P's pick lands!
      if (this.netPendingAutoStart && (this.vsSetupOpen || this.onlineLobbyHidden) && !this.netNoticeOpen) {
        this.clearNetAutoStartTimer();
        this.netAutoStartTimer = window.setTimeout(() => {
          this.netAutoStartTimer = null;
          if (
            this.netPendingAutoStart &&
            this.netRole === 'host' &&
            this.activeP2PeerId &&
            (this.vsSetupOpen || this.onlineLobbyHidden) &&
            !this.netNoticeOpen
          ) {
            this.netPendingAutoStart = false;
            this.startOnlineHostMatch();
          }
        }, 350);
      }
      return;
    }
    if (msg.kind === 'rematch_req' && this.netRole === 'host') {
      this.markHostRematchReady(fromPeerId);
      return;
    }
    if (msg.kind === 'rematch_char_req' && this.netRole === 'host') {
      const slot = fromPeerId === this.activeP1PeerId ? 1 : fromPeerId === this.activeP2PeerId ? 2 : 0;
      if (slot !== 0) {
        const prof = this.hostPeerProfiles.get(fromPeerId);
        if (prof) {
          prof.fighterId = msg.fighterId;
          if (typeof msg.name === 'string') prof.name = msg.name.trim().slice(0, 16);
        }
        this.hostPendingRematchFighters.set(slot, msg.fighterId);
        this.markHostRematchReady(fromPeerId);
      }
      return;
    }
    if (msg.kind === 'yield_to_queue' && this.netRole === 'host') {
      const slot = fromPeerId === this.activeP1PeerId ? 1 : fromPeerId === this.activeP2PeerId ? 2 : 0;
      const isLoser =
        (slot === 1 && this.combat.p1.wins < this.combat.p2.wins) ||
        (slot === 2 && this.combat.p2.wins < this.combat.p1.wins);
      if (slot !== 0 && isLoser && fromPeerId !== 'host' && this.hostWaitQueue.length > 0) {
        this.rotateHostSlotToNextInQueue(slot, fromPeerId, true);
      }
      return;
    }
    if (msg.kind === 'turn_confirm' && this.netRole === 'host') {
      this.confirmHostTurnSelection(fromPeerId, msg.fighterId, msg.name);
      return;
    }
    if (msg.kind === 'match_config' && this.netRole !== 'host') {
      this.applyRemoteMatchConfig(msg.config);
    }
  }

  private applyRemoteMatchConfig(cfg: NetMatchConfig): void {
    const prevPendingTurn = this.netPendingTurnPeerId;
    this.p1FighterId = cfg.p1Id;
    this.p2FighterId = cfg.p2Id;
    if (typeof cfg.activeP1PeerId === 'string') this.activeP1PeerId = cfg.activeP1PeerId;
    if (typeof cfg.activeP2PeerId === 'string') this.activeP2PeerId = cfg.activeP2PeerId;
    this.netQueueList = Array.isArray(cfg.queue) ? cfg.queue : [];
    this.netSpectatorList = Array.isArray(cfg.spectators) ? cfg.spectators : [];
    this.netPendingTurnPeerId = cfg.pendingTurnPeerId || '';
    this.netPendingTurnSlot = cfg.pendingTurnSlot || 2;
    this.netRematchReadyPeers = Array.isArray(cfg.rematchReadyPeerIds) ? cfg.rematchReadyPeerIds : [];
    this.p1PlayerName = (cfg.p1PlayerName || '').trim().slice(0, 16);
    this.p2PlayerName = (cfg.p2PlayerName || '').trim().slice(0, 16);
    this.lastHudKey = '';
    this.lastSpectatorOverlayKey = '';
    this.stageRingId = cfg.stageRingId;
    this.ringSizeMode = (cfg.ringSize as RingSizeMode) || '12';
    this.roundsToWin = cfg.roundsToWin || 2;
    this.vsWinsP1 = cfg.vsWinsP1;
    this.vsWinsP2 = cfg.vsWinsP2;
    this.vsStreakP1 = cfg.p1Streak ?? 0;
    this.vsStreakP2 = cfg.p2Streak ?? 0;
    this.lastVsScoreKey = '';

    this.el<HTMLSelectElement>('vs-p1-select').value = this.p1FighterId;
    this.el<HTMLSelectElement>('vs-p2-select').value = this.p2FighterId;
    this.el<HTMLSelectElement>('vs-stage-select').value = this.stageRingId;
    this.el<HTMLSelectElement>('play-p1-select').value = this.p1FighterId;
    this.el<HTMLSelectElement>('play-p2-select').value = this.p2FighterId;
    this.el<HTMLSelectElement>('play-ring-select').value = this.stageRingId;
    this.syncVersusSetupUi();

    const myPeerId = this.getMyOnlinePeerId();
    const mySlot = this.getMyActivePlayerSlot();

    // Queued challenger's turn arrived! Play ROM coin chime & open Fighter + Name selector modal!
    if (this.netPendingTurnPeerId && this.netPendingTurnPeerId === myPeerId) {
      if (prevPendingTurn !== myPeerId || !this.turnModalOpen) {
        void this.audio.unlock().then(() => this.playCombatSfx({ kind: 'coin' }));
        this.openTurnOrRematchModal('turn');
      }
    } else if (this.turnModalOpen && this.turnModalMode === 'turn') {
      this.closeTurnOrRematchModal();
    }

    if (!cfg.inMatch) {
      // Match not started yet (or opponent left and host returned to waiting room):
      // Keep the play screen strictly HIDDEN until the match actually begins!
      this.hideArenaForOnlineLobby();
      if (this.netRole === 'guest' && !this.netNoticeOpen) {
        this.openVersusSetupModal('guest');
      } else if (this.netRole === 'spectator' && !this.netNoticeOpen) {
        this.showSpectatorWaitOverlay(
          this.spectatorWatchRoom || this.netStatus.roomCode || DEFAULT_NET_ROOM_CODE,
          this.netWantsQueue ? '対戦待ち観戦中' : '観戦待機中',
          'ホストが対戦を開始するのを待っています…（試合が始まると自動で観戦を再開します）'
        );
      }
      return;
    }

    this.showArenaForOnlineMatch();
    this.closeVersusSetupModal();
    this.setSidebarOpen(false);
    this.arcadeModeActive = false;
    this.spectateMode = false;
    this.attractDemo.stop();
    this.charSelectActive = false;
    this.endingActive = false;
    this.nameEntry.stop();
    this.el('attract-overlay').classList.remove('visible');
    this.el('attract-full-logo').classList.remove('visible');
    this.el('attract-ranking-overlay').classList.remove('visible');
    this.el('char-select-overlay').classList.remove('visible');
    this.el('ending-overlay').classList.remove('visible');
    this.el('name-entry-overlay').classList.remove('visible');
    this.el('viewport-wrap').classList.remove(
      'attract-mode',
      'attract-solo',
      'attract-ranking-bg',
      'char-select-mode',
      'ending-mode',
      'name-entry-mode'
    );

    const rev = cfg.matchRevision ?? 0;
    const isNewMatchRev = rev !== this.netLastMatchRevision;
    const loadKey = `${cfg.p1Id}|${cfg.p2Id}|${cfg.stageRingId}|${cfg.ringSize}|${rev}`;
    if (loadKey !== this.netLoadedMatchKey || !this.isPlayMode || isNewMatchRev) {
      this.netLoadedMatchKey = loadKey;
      this.netLastMatchRevision = rev;
      if (isNewMatchRev) {
        // Clear previous match's HUD & frame queue BEFORE enterPlayMode so match_end NEVER flashes on turn start!
        this.netAwaitingTurnStart = false;
        this.netLastRemoteHud = null;
        this.netLatestFrame = null;
        this.netFrameQueue = [];
        this.netMissedFrameStreak = 0;
        this.el('hud-match-end-actions').classList.remove('visible');
        this.matchEndWasVisible = false;
      }
      this.enterPlayMode(isNewMatchRev);
      // Active remote player (slot 1 OR 2, guest OR promoted spec-N!) uses normal 1P controls!
      this.input.setLocal2P(false);
      this.input.setEnabled(mySlot !== 0);
    } else {
      this.el('viewport-wrap').classList.add('playing');
      this.input.setEnabled(mySlot !== 0);
    }
    this.renderOnlineSpectatorOverlay();
    this.syncSpectatorRenderRate();
    void this.audio.unlock().then((ok) => {
      if (ok) this.startPlayBgmIfReady();
      this.updateAudioPillUi();
    });
  }

  private resolveCurrentNetServerUrl(): string {
    const urlInput = this.el<HTMLInputElement>('net-server-url');
    const srv = normalizeServerHttpUrl(urlInput.value) || DEFAULT_NET_SERVER_URL;
    urlInput.value = `${srv}/`;
    this.netServerUrl = srv;
    try {
      window.localStorage.setItem(NET_SERVER_URL_STORAGE_KEY, srv);
    } catch {
      // ignore
    }
    return srv;
  }

  private connectAsOnlineHost(roomCode: string): void {
    const srv = this.resolveCurrentNetServerUrl();
    void this.audio.unlock();
    this.stopSpectatorReconnectTimer();
    this.clearHostAutoRotateTimer();
    this.closeTurnOrRematchModal();
    if (this.netNoticeAutoTimer !== null) {
      window.clearTimeout(this.netNoticeAutoTimer);
      this.netNoticeAutoTimer = null;
    }
    this.netNoticeOpen = false;
    this.netNoticeAction = null;
    this.el('net-notice-overlay').classList.remove('visible');
    this.spectatorWatchActive = false;
    this.hideSpectatorWaitOverlay();
    this.vsWinsP1 = 0;
    this.vsWinsP2 = 0;
    this.vsStreakP1 = 0;
    this.vsStreakP2 = 0;
    this.vsMatchCounted = false;
    this.activeP1PeerId = 'host';
    this.activeP2PeerId = '';
    this.hostPeerInputs.clear();
    this.hostPeerProfiles.clear();
    this.hostNextAnonIdx = 2;
    this.hostWaitQueue = [];
    this.hostPendingTurnPeerId = '';
    this.hostRematchReadyPeers.clear();
    this.hostPendingRematchFighters.clear();
    this.netRematchReadyPeers = [];
    this.netAwaitingTurnStart = false;
    this.hostPairRecords.clear();
    this.hostStreakPeerId = '';
    this.hostStreakCount = 0;
    this.hostMatchRevision = 0;
    this.netQueueList = [];
    this.netSpectatorList = [];
    this.netGuestReady = false;
    this.netGuestJoinedSfxPlayed = false;
    this.p1FighterId = this.localPreferredFighterId;
    this.p1PlayerName = this.localPlayerName.trim() || '名無し1';
    this.p2PlayerName = '';
    this.lastHudKey = '';
    this.lastSpectatorOverlayKey = '';
    this.el('net-error-msg').textContent = '';
    this.hideArenaForOnlineLobby();
    void this.net.connect({ serverUrl: srv, roomCode, role: 'host' });
    void this.syncWakeLock();
    this.openVersusSetupModal('host');
  }

  private connectAsOnlineGuest(roomCode: string): void {
    const srv = this.resolveCurrentNetServerUrl();
    void this.audio.unlock();
    this.stopSpectatorReconnectTimer();
    this.closeTurnOrRematchModal();
    if (this.netNoticeAutoTimer !== null) {
      window.clearTimeout(this.netNoticeAutoTimer);
      this.netNoticeAutoTimer = null;
    }
    this.netNoticeOpen = false;
    this.netNoticeAction = null;
    this.el('net-notice-overlay').classList.remove('visible');
    this.spectatorWatchActive = false;
    this.hideSpectatorWaitOverlay();
    this.netWantsQueue = true;
    this.netHelloSentPeerId = '';
    this.netLatestFrame = null;
    this.netFrameQueue = [];
    this.netLastReceivedSeq = 0;
    this.netMissedFrameStreak = 0;
    this.netLastRemoteHud = null;
    this.netLoadedMatchKey = '';
    this.netLastMatchRevision = -1;
    this.netQueueList = [];
    this.netSpectatorList = [];
    this.netPendingTurnPeerId = '';
    this.netAwaitingTurnStart = false;
    this.netGuestReady = false;
    this.netGuestAcceptedSfxPlayed = false;
    this.p2FighterId = this.localPreferredFighterId;
    this.p2PlayerName = this.localPlayerName;
    this.lastHudKey = '';
    this.lastSpectatorOverlayKey = '';
    this.el('net-error-msg').textContent = '';
    this.hideArenaForOnlineLobby();
    void this.net.connect({ serverUrl: srv, roomCode, role: 'guest', autoQueueOnFull: true });
    void this.syncWakeLock();
    this.openVersusSetupModal('guest');
  }

  private connectAsOnlineSpectator(roomCode: string): void {
    const srv = this.resolveCurrentNetServerUrl();
    this.stopSpectatorReconnectTimer();
    this.closeTurnOrRematchModal();
    this.netWantsQueue = false; // Pure spectator ONLY — never joins the challenger queue!
    this.netHelloSentPeerId = '';
    this.spectatorWatchActive = true;
    this.spectatorWatchRoom = roomCode;
    this.netLatestFrame = null;
    this.netFrameQueue = [];
    this.netLastReceivedSeq = 0;
    this.netMissedFrameStreak = 0;
    this.netLastRemoteHud = null;
    this.netLoadedMatchKey = '';
    this.netLastMatchRevision = -1;
    this.netQueueList = [];
    this.netSpectatorList = [];
    this.netPendingTurnPeerId = '';
    this.netAwaitingTurnStart = false;
    this.lastSpectatorOverlayKey = '';
    this.el('net-error-msg').textContent = '';
    this.closeVersusSetupModal();
    this.setSidebarOpen(false);
    this.hideArenaForOnlineLobby();
    this.showSpectatorWaitOverlay(
      roomCode,
      '観戦接続中…',
      'ルームへ接続しています。対戦が始まると自動で観戦画面を表示します。'
    );
    void this.net.connect({ serverUrl: srv, roomCode, role: 'spectator' });
    void this.syncWakeLock();
  }

  /** Hide 3D arena, HUD, virtual pad, and attract demo cleanly while inside online lobby / waiting states */
  private hideArenaForOnlineLobby(): void {
    this.onlineLobbyHidden = true;
    this.syncSpectatorRenderRate();
    if (this.isPaused) {
      this.isPaused = false;
      this.viewer.setPlayPaused(false);
      this.el('viewport-wrap').classList.remove('play-paused');
      const pBtn = document.getElementById('btn-hud-pause');
      if (pBtn) {
        pBtn.textContent = '⏸';
        pBtn.classList.remove('paused');
      }
    }
    this.attractDemo.stop();
    this.bgm.stop();
    this.moveTester.stopAuto();
    this.input.setEnabled(false);
    this.charSelectActive = false;
    // CRITICAL: clear any leftover Character Select camera viewOffset & sky background (prevents white screen & clipped camera!)
    this.viewer.setCharSelectView(false);
    this.endingActive = false;
    this.nameEntry.stop();
    this.el('hud-match-end-actions').classList.remove('visible');
    this.matchEndWasVisible = false;
    this.el('attract-overlay').classList.remove('visible');
    this.el('attract-full-logo').classList.remove('visible');
    this.el('attract-ranking-overlay').classList.remove('visible');
    this.el('char-select-overlay').classList.remove('visible');
    this.el('ending-overlay').classList.remove('visible');
    this.el('name-entry-overlay').classList.remove('visible');
    this.el('hud-arcade-footer').classList.remove('visible');
    this.el('hud-vs-score').classList.remove('visible');
    this.el('hud-spectator-box').classList.remove('visible');
    this.lastVsScoreKey = '';
    this.lastSpectatorOverlayKey = '';
    const wrap = this.el('viewport-wrap');
    wrap.classList.remove(
      'playing',
      'attract-mode',
      'attract-solo',
      'attract-ranking-bg',
      'char-select-mode',
      'ending-mode',
      'name-entry-mode'
    );
    wrap.classList.add('online-lobby-mode');
  }

  /** Reveal 3D play screen right when an online match / spectate stream actually begins */
  private showArenaForOnlineMatch(): void {
    const wasHidden = this.onlineLobbyHidden;
    this.onlineLobbyHidden = false;
    this.syncSpectatorRenderRate();
    this.hideSpectatorWaitOverlay();
    this.el('viewport-wrap').classList.remove('online-lobby-mode');
    if (wasHidden) {
      // Reset camera yaw/dist/FOV/viewOffset & refresh WebGL viewport on next paint (fixes intermittent white screen & camera clip!)
      this.viewer.resetPlayCameraAndView();
      requestAnimationFrame(() => {
        this.viewer.triggerResize();
      });
    }
  }

  private showSpectatorWaitOverlay(roomCode: string, title: string, body: string): void {
    this.updateSpectatorWaitCard(roomCode, title, body);
    this.el('net-spectate-wait-overlay').classList.add('visible');
  }

  private updateSpectatorWaitCard(roomCode: string, title: string, body: string): void {
    this.el('spec-wait-room').textContent = `ROOM: ${roomCode}`;
    this.el('spec-wait-title').textContent = title;
    this.el('spec-wait-body').textContent = body;
  }

  private hideSpectatorWaitOverlay(): void {
    this.el('net-spectate-wait-overlay').classList.remove('visible');
  }

  private ensureSpectatorReconnectTimer(): void {
    if (this.spectatorReconnectTimer !== null || !this.spectatorWatchActive) return;
    this.spectatorReconnectTimer = window.setInterval(() => {
      if (!this.spectatorWatchActive) {
        this.stopSpectatorReconnectTimer();
        return;
      }
      if (this.netRole === 'offline') {
        const srv = this.netServerUrl || DEFAULT_NET_SERVER_URL;
        void this.net.connect({
          serverUrl: srv,
          roomCode: this.spectatorWatchRoom,
          role: 'spectator',
        });
      }
    }, 2500);
  }

  private stopSpectatorReconnectTimer(): void {
    if (this.spectatorReconnectTimer !== null) {
      window.clearInterval(this.spectatorReconnectTimer);
      this.spectatorReconnectTimer = null;
    }
  }

  private stopSpectatorWatchAndLeave(): void {
    if (this.netNoticeAutoTimer !== null) {
      window.clearTimeout(this.netNoticeAutoTimer);
      this.netNoticeAutoTimer = null;
    }
    this.netNoticeOpen = false;
    this.netNoticeAction = null;
    this.el('net-notice-overlay').classList.remove('visible');
    this.spectatorWatchActive = false;
    this.stopSpectatorReconnectTimer();
    this.hideSpectatorWaitOverlay();
    this.leaveOnlineRoom(false, true);
  }

  private openVersusSetupModal(mode: 'local' | 'host' | 'guest' | 'join' | 'host_create'): void {
    this.vsSetupOpen = true;
    this.vsSetupMode = mode;
    this.setSidebarOpen(false);
    this.el<HTMLSelectElement>('vs-p1-select').value =
      mode === 'host' ? this.localPreferredFighterId : this.p1FighterId;
    this.el<HTMLSelectElement>('vs-p2-select').value =
      mode === 'guest' ? this.localPreferredFighterId : this.p2FighterId;
    this.el<HTMLSelectElement>('vs-join-p2-select').value = this.localPreferredFighterId;
    this.el<HTMLSelectElement>('vs-stage-select').value = this.stageRingId;
    this.el('vs-setup-overlay').classList.add('visible');
    this.syncVersusSetupUi(mode);
  }

  private showNetNoticeModal(
    title: string,
    body: string,
    okLabel: string,
    onConfirm: () => void,
    autoConfirmMs = 0
  ): void {
    if (this.netNoticeAutoTimer !== null) {
      window.clearTimeout(this.netNoticeAutoTimer);
      this.netNoticeAutoTimer = null;
    }
    this.netNoticeOpen = true;
    this.netNoticeAction = onConfirm;
    this.el('net-notice-title').textContent = title;
    this.el('net-notice-body').textContent = body;
    this.el('btn-net-notice-ok').textContent = okLabel;
    this.el('net-notice-overlay').classList.add('visible');
    if (autoConfirmMs > 0) {
      this.netNoticeAutoTimer = window.setTimeout(() => {
        this.netNoticeAutoTimer = null;
        if (this.netNoticeOpen) {
          this.confirmNetNoticeModal();
        }
      }, autoConfirmMs);
    }
  }

  private requestLeaveOnlineConfirm(onConfirm: () => void): void {
    this.netLeaveConfirmOpen = true;
    this.netLeaveConfirmStep = 1;
    this.netLeaveConfirmAction = onConfirm;
    const titleEl = this.el('net-leave-confirm-title');
    const bodyEl = this.el('net-leave-confirm-body');
    const confirmBtn = this.el('btn-net-leave-confirm');
    confirmBtn.classList.remove('danger-confirm');
    if (this.netRole === 'host') {
      titleEl.textContent = 'ルームを終了して退出しますか？ (1/2)';
      bodyEl.textContent =
        'ルーム開設者が退出するとルームが閉じられ、対戦中・観戦中の全員が切断されます。最終確認へ進みますか？';
      confirmBtn.textContent = '次へ（最終確認）';
    } else if (this.netRole === 'spectator' && !this.netWantsQueue) {
      titleEl.textContent = '観戦を終了しますか？';
      bodyEl.textContent = '観戦を終了してルームから退出します。よろしいですか？';
      confirmBtn.textContent = '退出する';
    } else {
      titleEl.textContent = 'ルームから退出しますか？';
      bodyEl.textContent = '現在のルームから退出します。本当に退出しますか？';
      confirmBtn.textContent = '退出する';
    }
    this.el('net-leave-confirm-overlay').classList.add('visible');
  }

  private closeLeaveOnlineConfirm(): void {
    this.netLeaveConfirmOpen = false;
    this.netLeaveConfirmStep = 1;
    this.netLeaveConfirmAction = null;
    const confirmBtn = document.getElementById('btn-net-leave-confirm');
    if (confirmBtn) {
      confirmBtn.classList.remove('danger-confirm');
      confirmBtn.textContent = '退出する';
    }
    this.el('net-leave-confirm-overlay').classList.remove('visible');
  }

  private confirmNetNoticeModal(): void {
    if (this.netNoticeAutoTimer !== null) {
      window.clearTimeout(this.netNoticeAutoTimer);
      this.netNoticeAutoTimer = null;
    }
    if (!this.netNoticeOpen) return;
    this.netNoticeOpen = false;
    this.el('net-notice-overlay').classList.remove('visible');
    const cb = this.netNoticeAction;
    this.netNoticeAction = null;
    cb?.();
  }

  private closeVersusSetupModal(): void {
    this.vsSetupOpen = false;
    this.el('vs-setup-overlay').classList.remove('visible');
  }

  private syncVersusSetupUi(explicitMode?: 'local' | 'host' | 'guest' | 'join' | 'host_create'): void {
    const mode: 'local' | 'host' | 'guest' | 'join' | 'host_create' =
      explicitMode ??
      ((this.vsSetupMode === 'join' || this.vsSetupMode === 'host_create') && this.netRole === 'offline'
        ? this.vsSetupMode
        : this.netRole === 'host'
          ? 'host'
          : this.netRole === 'guest'
            ? 'guest'
            : 'local');
    this.vsSetupMode = mode;
    const titleEl = this.el('vs-setup-title');
    const subEl = this.el('vs-setup-sub');
    const roomBar = this.el('vs-lobby-room-bar');
    const joinForm = this.el('vs-join-form');
    const joinP2Field = this.el('vs-join-p2-select').closest('label') as HTMLElement | null;
    const pickArea = this.el('vs-fighter-pick-area');
    const p1Sel = this.el<HTMLSelectElement>('vs-p1-select');
    const p2Sel = this.el<HTMLSelectElement>('vs-p2-select');
    const p1NameEl = this.el<HTMLInputElement>('vs-p1-player-input');
    const p2NameEl = this.el<HTMLInputElement>('vs-p2-player-input');
    const joinNameEl = this.el<HTMLInputElement>('vs-join-player-input');
    const stageSel = this.el<HTMLSelectElement>('vs-stage-select');
    const p1Note = this.el('vs-p1-role-note');
    const p2Note = this.el('vs-p2-role-note');
    const startBtn = this.el<HTMLButtonElement>('btn-vs-start-match');
    const readyBtn = this.el<HTMLButtonElement>('btn-vs-guest-ready');
    const joinConnectBtn = this.el<HTMLButtonElement>('btn-vs-join-connect');
    const hostReopenBtn = this.el<HTMLButtonElement>('btn-vs-host-reopen');
    const leaveBtn = this.el<HTMLButtonElement>('btn-vs-setup-leave');
    const hintEl = this.el('vs-setup-hint');

    if (document.activeElement !== p1NameEl) {
      p1NameEl.value = mode === 'host' ? this.localPlayerName : this.p1PlayerName;
    }
    if (document.activeElement !== p2NameEl) {
      p2NameEl.value = mode === 'guest' ? this.localPlayerName : this.p2PlayerName;
    }
    if (document.activeElement !== joinNameEl) joinNameEl.value = this.localPlayerName;
    if (document.activeElement !== p1Sel) p1Sel.value = this.p1FighterId;
    if (document.activeElement !== p2Sel) p2Sel.value = this.p2FighterId;
    if (document.activeElement !== stageSel) stageSel.value = this.stageRingId;

    this.el('vs-setup-score-text').textContent = `${this.vsWinsP1} - ${this.vsWinsP2}`;
    joinForm.style.display = mode === 'join' || mode === 'host_create' ? 'block' : 'none';
    if (joinP2Field) joinP2Field.style.display = mode === 'join' ? '' : 'none';
    pickArea.style.display = mode === 'join' || mode === 'host_create' ? 'none' : '';
    joinConnectBtn.style.display = mode === 'join' ? '' : 'none';
    hostReopenBtn.style.display = mode === 'host_create' ? '' : 'none';

    if (mode === 'join') {
      titleEl.textContent = '🎮 対戦/観戦参加メニュー (2P)';
      subEl.textContent = 'ルーム番号・プレイヤー名・使用キャラを選んで「対戦/観戦参加(2P)」を押すと参加できます';
      roomBar.style.display = 'none';
      startBtn.style.display = 'none';
      readyBtn.style.display = 'none';
      leaveBtn.style.display = 'none';
      hintEl.textContent = '「🎮 対戦/観戦参加(2P)」を押すと対戦に参加します（既に対戦中の場合は観戦しながら順番待ちになります）。';
    } else if (mode === 'host_create') {
      titleEl.textContent = '🏠 ルーム作成メニュー (1P HOST)';
      subEl.textContent = 'ルームを終了しました。再度ルームを作成して 2P を待ち受けできます';
      roomBar.style.display = 'none';
      startBtn.style.display = 'none';
      readyBtn.style.display = 'none';
      leaveBtn.style.display = 'none';
      hintEl.textContent = 'ルーム番号を確認して「🏠 ルーム作成 (1P)」を押すと待受メニューを開きます。';
    } else if (mode === 'local') {
      titleEl.textContent = '⚔ LOCAL 2P VERSUS';
      const summary = this.input.getConnectedGamepadSummary();
      subEl.textContent =
        summary.count >= 2
          ? `物理コントローラ2本接続中 (1P: ${summary.p1Label} / 2P: ${summary.p2Label})`
          : '物理コントローラ2本 または キーボード (1P: WASD+JKL / 2P: 矢印+NM,) 対応';
      roomBar.style.display = 'none';
      p1Sel.disabled = false;
      p2Sel.disabled = false;
      p1NameEl.disabled = false;
      p2NameEl.disabled = false;
      stageSel.disabled = false;
      p1Note.textContent = '(1P操作)';
      p2Note.textContent = '(2P操作)';
      startBtn.style.display = '';
      startBtn.disabled = false;
      startBtn.textContent = '▶ 対戦スタート (FIGHT!)';
      readyBtn.style.display = 'none';
      leaveBtn.style.display = 'none';
      hintEl.textContent = '1P/2P それぞれのコントローラ（左右で変更・決定で開始）またはタップで選べます。';
    } else if (mode === 'host') {
      titleEl.textContent = '🏠 ルーム待受メニュー (1P HOST)';
      subEl.textContent = 'ルーム番号を相手・観戦者へ伝えてください（同一Wi-Fi / インターネット共通）';
      roomBar.style.display = 'flex';
      this.el('vs-lobby-code').textContent = this.netStatus.roomCode || '----';
      const peerBadge = this.el('vs-lobby-peer-badge');
      peerBadge.textContent = this.netStatus.hasGuest
        ? this.netGuestReady
          ? '2P 準備OK!'
          : '2P 参加済み'
        : '2P 待機中…';
      peerBadge.classList.toggle('ok', this.netStatus.hasGuest);
      p1Sel.disabled = false;
      p2Sel.disabled = true;
      p1NameEl.disabled = false;
      p2NameEl.disabled = true;
      p2NameEl.placeholder = this.netStatus.hasGuest ? '(2P 名前未入力)' : '2P 待機中…';
      stageSel.disabled = false;
      p1Note.textContent = '(あなた · HOST)';
      p2Note.textContent = this.netStatus.hasGuest ? '(2P選択 · 自動同期)' : '(2P待機中)';
      startBtn.style.display = '';
      startBtn.disabled = !this.netStatus.hasGuest;
      startBtn.textContent = this.netStatus.hasGuest
        ? '▶ オンライン対戦スタート!'
        : '2P の参加を待っています…';
      readyBtn.style.display = 'none';
      leaveBtn.style.display = '';
      hintEl.textContent =
        this.netStatus.spectatorCount > 0
          ? `観戦者 ${this.netStatus.spectatorCount} 名が接続中 · 2Pが参加すると自動で対戦が始まります。`
          : '2Pが「対戦/観戦参加(2P)」を押すと確認不要で自動的に対戦が始まります（観戦はいつでも参加OK）。';
    } else {
      titleEl.textContent = '🎮 対戦参加中 (2P GUEST)';
      subEl.textContent = this.netStatus.connected
        ? '参加受付完了 — まもなく対戦画面へ切り替わります…'
        : 'ホストのルームへ接続中…';
      roomBar.style.display = 'flex';
      this.el('vs-lobby-code').textContent = this.netStatus.roomCode || '----';
      const peerBadge = this.el('vs-lobby-peer-badge');
      peerBadge.textContent = this.netStatus.connected ? '対戦開始中…' : '接続中…';
      peerBadge.classList.toggle('ok', this.netStatus.connected);
      p1Sel.disabled = true;
      p2Sel.disabled = false;
      p1NameEl.disabled = true;
      p2NameEl.disabled = false;
      stageSel.disabled = true;
      p1Note.textContent = '(HOST選択)';
      p2Note.textContent = '(あなた · 2P)';
      startBtn.style.display = 'none';
      readyBtn.style.display = '';
      readyBtn.textContent = this.netGuestReady ? '✓ 準備完了（自動開始中…）' : '✓ 準備OK (2P READY)';
      leaveBtn.style.display = '';
      hintEl.textContent = '参加受付と同時に自動で対戦が開始されます。';
    }
  }

  private stepVersusSetupGamepadNav(gpSys: {
    leftPressed: boolean;
    rightPressed: boolean;
    confirmPressed: boolean;
    startPressed: boolean;
  }): void {
    const cycleSelect = (selId: string, delta: number) => {
      const sel = this.el<HTMLSelectElement>(selId);
      if (sel.disabled || sel.options.length === 0) return;
      sel.selectedIndex = (sel.selectedIndex + delta + sel.options.length) % sel.options.length;
      sel.dispatchEvent(new Event('change'));
    };
    if (this.vsSetupMode === 'join') {
      if (gpSys.leftPressed) cycleSelect('vs-join-p2-select', -1);
      if (gpSys.rightPressed) cycleSelect('vs-join-p2-select', 1);
      if (gpSys.startPressed || gpSys.confirmPressed) {
        this.el('btn-vs-join-connect').click();
      }
    } else if (this.vsSetupMode === 'host_create') {
      if (gpSys.startPressed || gpSys.confirmPressed) {
        this.el('btn-vs-host-reopen').click();
      }
    } else if (this.netRole === 'offline') {
      const p2Nav = this.input.pollP2UiNav();
      if (gpSys.leftPressed) cycleSelect('vs-p1-select', -1);
      if (gpSys.rightPressed) cycleSelect('vs-p1-select', 1);
      if (p2Nav.leftPressed) cycleSelect('vs-p2-select', -1);
      if (p2Nav.rightPressed) cycleSelect('vs-p2-select', 1);
      if (gpSys.startPressed || gpSys.confirmPressed || p2Nav.confirmPressed) {
        this.startLocalVersusMatch();
      }
    } else if (this.netRole === 'host') {
      if (gpSys.leftPressed) cycleSelect('vs-p1-select', -1);
      if (gpSys.rightPressed) cycleSelect('vs-p1-select', 1);
      if ((gpSys.startPressed || gpSys.confirmPressed) && this.netStatus.hasGuest) {
        this.startOnlineHostMatch();
      }
    } else if (this.netRole === 'guest') {
      if (gpSys.leftPressed) cycleSelect('vs-p2-select', -1);
      if (gpSys.rightPressed) cycleSelect('vs-p2-select', 1);
      if (gpSys.startPressed || gpSys.confirmPressed) {
        this.el('btn-vs-guest-ready').click();
      }
    }
  }

  private startLocalVersusMatch(): void {
    if (!this.romSet || !this.catalog) return;
    this.showArenaForOnlineMatch();
    this.closeVersusSetupModal();
    this.setSidebarOpen(false);
    this.localVersusActive = true;
    this.arcadeModeActive = false;
    this.spectateMode = false;
    this.p1CpuEnabled = false;
    this.cpuDifficulty = 'human';
    this.vsMatchCounted = false;
    this.el<HTMLSelectElement>('play-diff-select').value = 'human';
    this.el<HTMLSelectElement>('play-p1-mode-select').value = 'human';
    this.el<HTMLInputElement>('chk-spectate-mode').checked = false;
    this.attractDemo.stop();
    this.charSelectActive = false;
    this.endingActive = false;
    this.nameEntry.stop();
    this.el('attract-overlay').classList.remove('visible');
    this.el('attract-full-logo').classList.remove('visible');
    this.el('attract-ranking-overlay').classList.remove('visible');
    this.el('char-select-overlay').classList.remove('visible');
    this.el('ending-overlay').classList.remove('visible');
    this.el('name-entry-overlay').classList.remove('visible');
    this.el('viewport-wrap').classList.remove(
      'attract-mode',
      'attract-solo',
      'attract-ranking-bg',
      'char-select-mode',
      'ending-mode',
      'name-entry-mode'
    );
    void this.audio.unlock().then((ok) => {
      if (ok) this.startPlayBgmIfReady();
      this.updateAudioPillUi();
    });
    this.enterPlayMode(true);
    this.updateVersusModeBadge();
    this.updateArcadeDebugButtonLabel();
  }

  private clearNetAutoStartTimer(): void {
    if (this.netAutoStartTimer !== null) {
      window.clearTimeout(this.netAutoStartTimer);
      this.netAutoStartTimer = null;
    }
  }

  private startOnlineHostMatch(): void {
    if (!this.romSet || !this.catalog || this.netRole !== 'host') return;
    this.netPendingAutoStart = false;
    this.clearNetAutoStartTimer();
    this.clearHostAutoRotateTimer();
    this.hostRematchReadyPeers.clear();
    this.hostPendingRematchFighters.clear();
    this.netRematchReadyPeers = [];
    this.hostMatchRevision++;
    this.syncHostSlotNamesAndScores();
    this.showArenaForOnlineMatch();
    this.closeVersusSetupModal();
    this.setSidebarOpen(false);
    this.localVersusActive = false;
    this.arcadeModeActive = false;
    this.spectateMode = false;
    this.p1CpuEnabled = false;
    this.cpuDifficulty = 'human';
    this.vsMatchCounted = false;
    for (const inp of this.hostPeerInputs.values()) {
      inp.mask = 0;
      inp.edgeAccum = 0;
    }
    this.el<HTMLSelectElement>('play-diff-select').value = 'human';
    this.el<HTMLSelectElement>('play-p1-mode-select').value = 'human';
    this.el<HTMLInputElement>('chk-spectate-mode').checked = false;
    this.attractDemo.stop();
    this.charSelectActive = false;
    this.endingActive = false;
    this.nameEntry.stop();
    this.el('attract-overlay').classList.remove('visible');
    this.el('attract-full-logo').classList.remove('visible');
    this.el('attract-ranking-overlay').classList.remove('visible');
    this.el('char-select-overlay').classList.remove('visible');
    this.el('ending-overlay').classList.remove('visible');
    this.el('name-entry-overlay').classList.remove('visible');
    this.el('viewport-wrap').classList.remove(
      'attract-mode',
      'attract-solo',
      'attract-ranking-bg',
      'char-select-mode',
      'ending-mode',
      'name-entry-mode'
    );
    void this.audio.unlock().then((ok) => {
      if (ok) this.startPlayBgmIfReady();
      this.updateAudioPillUi();
    });
    this.enterPlayMode(true);
    // Online Host uses its OWN 1P controls whenever Host holds slot 1 or 2; disabled if Host is spectating!
    this.input.setLocal2P(false);
    this.input.setEnabled(this.getMyActivePlayerSlot() !== 0);
    this.net.sendCtrl({ kind: 'match_config', config: this.buildHostMatchConfig(true) });
    this.renderOnlineSpectatorOverlay();
    this.updateVersusModeBadge();
    this.updateArcadeDebugButtonLabel();
  }

  private leaveOnlineRoom(silent: boolean, returnToMenu = true): void {
    const prevRole = this.netRole;
    const prevRoom =
      this.netStatus.roomCode ||
      normalizeRoomCodeInput(this.el<HTMLInputElement>('net-room-code').value) ||
      DEFAULT_NET_ROOM_CODE;
    if (this.netNoticeAutoTimer !== null) {
      window.clearTimeout(this.netNoticeAutoTimer);
      this.netNoticeAutoTimer = null;
    }
    this.clearHostAutoRotateTimer();
    this.closeTurnOrRematchModal();
    this.netNoticeOpen = false;
    this.netNoticeAction = null;
    this.el('net-notice-overlay').classList.remove('visible');
    this.spectatorWatchActive = false;
    this.netWantsQueue = false;
    this.netHelloSentPeerId = '';
    this.stopSpectatorReconnectTimer();
    this.hideSpectatorWaitOverlay();
    this.net.disconnect(silent);
    this.netRole = 'offline';
    this.activeP1PeerId = 'host';
    this.activeP2PeerId = '';
    this.hostPeerInputs.clear();
    this.hostPeerProfiles.clear();
    this.hostWaitQueue = [];
    this.hostPendingTurnPeerId = '';
    this.hostRematchReadyPeers.clear();
    this.hostPendingRematchFighters.clear();
    this.netRematchReadyPeers = [];
    this.hostPairRecords.clear();
    this.hostStreakPeerId = '';
    this.hostStreakCount = 0;
    this.vsStreakP1 = 0;
    this.vsStreakP2 = 0;
    this.netQueueList = [];
    this.netSpectatorList = [];
    this.netPendingTurnPeerId = '';
    this.netAwaitingTurnStart = false;
    this.netLatestFrame = null;
    this.netFrameQueue = [];
    this.netLastReceivedSeq = 0;
    this.netMissedFrameStreak = 0;
    this.netLastRemoteHud = null;
    this.netLoadedMatchKey = '';
    this.netLastMatchRevision = -1;
    this.netGuestReady = false;
    this.netPendingAutoStart = false;
    this.clearNetAutoStartTimer();
    this.closeLeaveOnlineConfirm();
    this.lastVsScoreKey = '';
    this.lastSpectatorOverlayKey = '';
    this.el('hud-spectator-box').classList.remove('visible');
    this.syncSpectatorRenderRate();
    void this.syncWakeLock();
    this.updateNetStatusUi();
    this.updateVersusModeBadge();
    if (returnToMenu) {
      // Stop local/CPU simulation & hide play screen completely;
      // Host returns to Host Room-Create menu (NEVER 2P Join menu!), Guest returns to 2P Join menu!
      this.hideArenaForOnlineLobby();
      this.el<HTMLInputElement>('vs-join-room-input').value = prevRoom;
      this.el('vs-join-error').textContent = '';
      this.openVersusSetupModal(prevRole === 'host' ? 'host_create' : 'join');
      return;
    }
    this.closeVersusSetupModal();
    if (this.onlineLobbyHidden) {
      this.showArenaForOnlineMatch();
      if (this.romSet && !silent) {
        this.startAttractDemo(false);
      }
    }
  }

  private updateNetStatusUi(): void {
    const errText = this.spectatorWatchActive ? '' : this.netStatus.errorText;
    const key = `${this.netRole}|${this.netStatus.roomCode}|${this.netStatus.connected ? 1 : 0}|${this.netStatus.transport}|${this.netStatus.pingMs ?? ''}|${this.netStatus.hasGuest ? 1 : 0}|${this.netStatus.spectatorCount}|${errText}`;
    if (key === this.lastNetStatusUiKey) return;
    this.lastNetStatusUiKey = key;
    const box = document.getElementById('net-status-box');
    const errEl = document.getElementById('net-error-msg');
    if (errEl) errEl.textContent = errText;
    if (!box) return;
    if (this.netRole === 'offline') {
      box.style.display = 'none';
      return;
    }
    box.style.display = 'block';
    this.el('net-status-room').textContent = this.netStatus.roomCode || '----';
    const pill = this.el('net-status-pill');
    const trLabel =
      this.netStatus.transport === 'p2p_lan'
        ? 'LAN直通 P2P'
        : this.netStatus.transport === 'p2p'
          ? 'WebRTC P2P'
          : this.netStatus.transport === 'turn'
            ? 'TURN 接続'
            : this.netStatus.transport === 'ws_relay'
              ? 'WSリレー'
              : '接続中…';
    pill.textContent =
      this.netStatus.pingMs !== null ? `${trLabel} · ${this.netStatus.pingMs}ms` : trLabel;
    pill.classList.toggle('ok', this.netStatus.connected);
    const roleJa =
      this.netRole === 'host'
        ? '1P ホスト'
        : this.netRole === 'guest'
          ? '2P ゲスト'
          : '👁 観戦者';
    const guestState = this.netStatus.hasGuest ? '2P参加中' : '2P待機中';
    this.el('net-status-detail').textContent =
      `${roleJa} · ${guestState} · 観戦: ${this.netStatus.spectatorCount}名`;
    const lobbyBtn = document.getElementById('btn-net-lobby-open') as HTMLButtonElement | null;
    if (lobbyBtn) {
      lobbyBtn.style.display = this.netRole === 'spectator' ? 'none' : '';
    }
  }

  private copyInviteToClipboard(): void {
    const code = this.netStatus.roomCode || normalizeRoomCodeInput(this.el<HTMLInputElement>('net-room-code').value);
    if (!code) return;
    const base = `${window.location.origin}${window.location.pathname}`;
    const relayParam = this.netServerUrl ? `&relay=${encodeURIComponent(this.netServerUrl)}` : '';
    const inviteUrl = `${base}?room=${encodeURIComponent(code)}${relayParam}`;
    const copyText = `VF1 ルーム番号: ${code}\n${inviteUrl}`;
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(copyText).then(() => {
        const b1 = document.getElementById('btn-net-copy-invite');
        const b2 = document.getElementById('btn-vs-lobby-copy');
        if (b1) b1.textContent = '✓ コピーしました!';
        if (b2) b2.textContent = '✓ コピー済';
        window.setTimeout(() => {
          if (b1) b1.textContent = '📋 番号/招待URLコピー';
          if (b2) b2.textContent = '📋 コピー';
        }, 1600);
      });
    }
  }
}

new Vf1ViewerApp();

if ('serviceWorker' in navigator && !import.meta.env.DEV) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
