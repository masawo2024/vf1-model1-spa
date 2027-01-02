import { createEmptyInput, type FighterInput } from './combatEngine';

export type VirtualButton = 'left' | 'right' | 'up' | 'down' | 'p' | 'k' | 'g' | 'throw';
export type VpadMacroCombo = 'p' | 'k' | 'g' | 'pg' | 'pk' | 'kg' | 'pkg';
type ActionButton = 'p' | 'k' | 'g' | 'throw' | 'pk' | 'kg';

export type CommandMacroStep = Partial<FighterInput>;

/**
 * Compile any VF1 command string (from the Command List or user-defined lever + button sequence,
 * e.g. `→→+P`, `←+P+G`, `←→→+P+K`, `↙→+P`, `←↘+P+K`, `←↙↓↘→+P`, `↖+K`, `P, P, ←+K`, `P-P-P-↓+K`,
 * `↓(長押し)→+P`, `↑(長押し)+P`, `→→+K+G(直後G離し)`) into a facing-relative 60Hz FighterInput frame queue!
 */
export function parseCommandMacro(rawExpr: string): CommandMacroStep[] {
  const expr = (rawExpr || '').trim();
  if (!expr) return [];

  // Normalize full-width characters, spaces, slashes (pick first variant before `/`)
  const primary = expr.split(/\s*[／\/]\s*/)[0].trim();
  const hasLongDown = /↓\s*[\(（]?\s*(?:長押し|溜め|ホールド)/.test(primary);
  const hasLongUp = /↑\s*[\(（]?\s*(?:長押し|大)/.test(primary);
  const hasGRelease = /G\s*離|離し/.test(primary);

  // Remove parenthetical annotations after detecting special modifiers
  const clean = primary
    .replace(/[\(（][^\)）]*[\)）]/g, '')
    .replace(/＋/g, '+')
    .replace(/、/g, ',')
    .replace(/\s+/g, '')
    .toUpperCase();

  // Split combo chain stages on `,` or `-` (keep `→` arrows intact!)
  const stages = clean
    .split(/[,-]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  if (stages.length === 0) return [];

  const dirToFlags = (ch: string): CommandMacroStep => {
    switch (ch) {
      case '→': case '6': return { forward: true };
      case '←': case '4': return { back: true };
      case '↑': case '8': return { up: true };
      case '↓': case '2': return { down: true };
      case '↘': case '3': return { forward: true, down: true };
      case '↙': case '1': return { back: true, down: true };
      case '↗': case '9': return { forward: true, up: true };
      case '↖': case '7': return { back: true, up: true };
      default: return {};
    }
  };

  const pushRepeat = (out: CommandMacroStep[], step: CommandMacroStep, count: number) => {
    for (let i = 0; i < count; i++) out.push({ ...step });
  };

  const out: CommandMacroStep[] = [];

  for (let si = 0; si < stages.length; si++) {
    const st = stages[si];
    // Separate directional symbols from button letters (P / K / G)
    const dirChars: string[] = [];
    let hasP = false;
    let hasK = false;
    let hasG = false;

    for (let i = 0; i < st.length; i++) {
      const ch = st[i];
      if ('→←↑↓↘↙↗↖64823197'.includes(ch)) {
        dirChars.push(ch);
      } else if (ch === 'P') {
        hasP = true;
      } else if (ch === 'K') {
        hasK = true;
      } else if (ch === 'G') {
        hasG = true;
      }
    }

    const dirSeq = dirChars.join('').replace(/6/g, '→').replace(/4/g, '←').replace(/8/g, '↑').replace(/2/g, '↓').replace(/3/g, '↘').replace(/1/g, '↙').replace(/9/g, '↗').replace(/7/g, '↖');

    let finalDir: CommandMacroStep = {};

    // Emit pre-button lever motion frames
    if (si === 0 && hasLongDown) {
      pushRepeat(out, { down: true }, 10);
      pushRepeat(out, {}, 1);
      // Remaining direction after ↓ (e.g. → in `↓長押し→+P`)
      const rest = dirSeq.replace(/^↓+/, '');
      if (rest.length > 0) {
        finalDir = dirToFlags(rest[rest.length - 1]);
      }
    } else if (si === 0 && hasLongUp) {
      pushRepeat(out, { up: true }, 9);
      finalDir = { up: true };
    } else if (dirSeq === '←→→') {
      // Akira 鉄山靠 (← → → + P+K)
      pushRepeat(out, { back: true }, 3);
      pushRepeat(out, {}, 1);
      out.push({ forward: true, dashFwdPressed: true });
      out.push({ forward: true });
      finalDir = { forward: true };
    } else if (dirSeq === '→→') {
      // Dash attacks / Sarah & Jacky Neckbreaker mixup (→→+P / →→+K / →→+P+K / →→+K+G)
      out.push({ forward: true, dashFwdPressed: true });
      out.push({ forward: true });
      finalDir = { forward: true };
    } else if (dirSeq === '←←') {
      out.push({ back: true, backstepPressed: true });
      out.push({ back: true });
      finalDir = { back: true };
    } else if (dirSeq.length >= 2) {
      // Multi-direction lever sequence (e.g. ←→, ↙→, ←↘, ←↙↓↘→)
      for (let di = 0; di < dirSeq.length - 1; di++) {
        const dStep = dirToFlags(dirSeq[di]);
        const holdF = dirSeq.length >= 4 ? 2 : 4;
        pushRepeat(out, dStep, holdF);
      }
      finalDir = dirToFlags(dirSeq[dirSeq.length - 1]);
    } else if (dirSeq.length === 1) {
      finalDir = dirToFlags(dirSeq[0]);
      if (dirSeq === '↑' && (hasP || hasK)) {
        // Short jump + P/K: 1f jump impulse then strike
        out.push({ up: true });
      }
    }

    // Emit button press / chord frame(s)
    if (hasP || hasK || hasG) {
      const btnBase: CommandMacroStep = {
        ...finalDir,
        p: hasP,
        k: hasK,
        g: hasG,
      };
      const btnEdge: CommandMacroStep = {
        ...btnBase,
        pPressed: hasP,
        kPressed: hasK,
        gPressed: hasG,
        throwPressed: hasP && hasG,
        pkPressed: hasP && hasK,
        kgPressed: hasK && hasG,
      };
      out.push(btnEdge);
      if (hasGRelease && hasK && hasG) {
        // Akira 独歩頂膝: K+G for 1 frame, immediately release G on next frame!
        pushRepeat(out, { ...finalDir, k: true, g: false }, 2);
      } else {
        pushRepeat(out, btnBase, 2);
      }
    } else if (Object.keys(finalDir).length > 0 && dirSeq !== '→→' && dirSeq !== '←←') {
      pushRepeat(out, finalDir, 4);
    }

    // Spacing between combo chain stages (e.g., P -> P -> P -> K or P -> P -> ←+K)
    if (si < stages.length - 1) {
      // Wait 11 neutral frames so the previous punch/kick enters its active chain buffer window cleanly!
      pushRepeat(out, {}, 11);
    }
  }

  return out;
}

export function resolveVpadCombo(combo: VpadMacroCombo): {
  p: boolean;
  k: boolean;
  g: boolean;
  throw: boolean;
  pk: boolean;
  kg: boolean;
} {
  switch (combo) {
    case 'p':
      return { p: true, k: false, g: false, throw: false, pk: false, kg: false };
    case 'k':
      return { p: false, k: true, g: false, throw: false, pk: false, kg: false };
    case 'g':
      return { p: false, k: false, g: true, throw: false, pk: false, kg: false };
    case 'pg':
      return { p: true, k: false, g: true, throw: true, pk: false, kg: false };
    case 'pk':
      return { p: true, k: true, g: false, throw: false, pk: true, kg: false };
    case 'kg':
      return { p: false, k: true, g: true, throw: false, pk: false, kg: true };
    case 'pkg':
      return { p: true, k: true, g: true, throw: true, pk: true, kg: true };
  }
}

/**
 * Unified low-latency PC Keyboard + W3C Gamepad (Xbox / Android / iOS MFi / PlayStation / Generic)
 * + Multi-Touch Sega Astro City 8-Way Arcade Stick & 3-Button Pad for Virtua Fighter 1.
 */
// V60 FEAA36 (epr-16080/16081): outer double-tap dash window #C = 12 frames @ 30Hz (400ms; 350ms responsive threshold)
const V60_DASH_WINDOW_MS = 350;
const GAMEPAD_STICK_DEADZONE = 0.28;
const GAMEPAD_TRIGGER_THRESHOLD = 0.35;

export type GamepadActionKey = 'g' | 'p' | 'k' | 'thr' | 'pk' | 'kg' | 'start';
export type GamepadButtonMap = Record<GamepadActionKey, number>;

export interface GamepadCustomMacroBinding {
  id: string;
  buttonIdx: number;
  label: string;
  macro: string;
}

export const GAMEPAD_MAP_STORAGE_KEY = 'vf1_gamepad_map_v1';
export const GAMEPAD_CUSTOM_MACROS_STORAGE_KEY = 'vf1_gp_custom_macros_v1';

/**
 * Conservative standard VF1 arcade/gamepad mapping (Xbox / PlayStation / Android / iOS MFi):
 *   - G (Guard)   = Btn 0 (A / ×)
 *   - P (Punch)   = Btn 2 (X / □)
 *   - K (Kick)    = Btn 1 (B / ○)
 *   - P+G (Throw) = Btn 5 (RB / R1)
 *   - P+K         = Btn 7 (RT / R2)
 *   - K+G         = Btn 6 (LT / L2)
 *   - Start/Pause = Btn 9 (Start / Menu)
 */
export const DEFAULT_GAMEPAD_MAP: GamepadButtonMap = {
  g: 0,
  p: 2,
  k: 1,
  thr: 5,
  pk: 7,
  kg: 6,
  start: 9,
};

export const GAMEPAD_BUTTON_OPTIONS: ReadonlyArray<{ index: number; label: string }> = [
  { index: -1, label: '未割当 (None)' },
  { index: 0, label: 'A / × (Btn 0)' },
  { index: 1, label: 'B / ○ (Btn 1)' },
  { index: 2, label: 'X / □ (Btn 2)' },
  { index: 3, label: 'Y / △ (Btn 3)' },
  { index: 4, label: 'LB / L1 (Btn 4)' },
  { index: 5, label: 'RB / R1 (Btn 5)' },
  { index: 6, label: 'LT / L2 (Btn 6)' },
  { index: 7, label: 'RT / R2 (Btn 7)' },
  { index: 8, label: 'Back / Select (Btn 8)' },
  { index: 9, label: 'Start / Menu (Btn 9)' },
  { index: 10, label: 'L3 (Btn 10)' },
  { index: 11, label: 'R3 (Btn 11)' },
];

export function cloneDefaultGamepadMap(): GamepadButtonMap {
  return { ...DEFAULT_GAMEPAD_MAP };
}

export function sanitizeGamepadMap(raw: Partial<Record<string, unknown>> | null | undefined): GamepadButtonMap {
  const out = cloneDefaultGamepadMap();
  if (!raw || typeof raw !== 'object') return out;
  const keys: GamepadActionKey[] = ['g', 'p', 'k', 'thr', 'pk', 'kg', 'start'];
  for (const key of keys) {
    const v = raw[key];
    if (typeof v === 'number' && Number.isInteger(v) && v >= -1 && v <= 15) {
      out[key] = v;
    }
  }
  return out;
}

export interface GamepadPollSnapshot {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  p: boolean;
  k: boolean;
  g: boolean;
  thr: boolean;
  pk: boolean;
  kg: boolean;
  start: boolean;
  select: boolean;
  confirmButton: boolean;
  anyButton: boolean;
}

export interface GamepadSystemPoll {
  startPressed: boolean;
  anyPressed: boolean;
  confirmPressed: boolean;
  leftPressed: boolean;
  rightPressed: boolean;
  upPressed: boolean;
  downPressed: boolean;
  rawPressedButtonIdx: number;
  count: number;
}

export interface GamepadLike {
  connected: boolean;
  id: string;
  index: number;
  mapping: string;
  axes: readonly number[];
  buttons: readonly { pressed: boolean; value: number }[];
}

function isGpBtnPressed(
  buttons: readonly { pressed: boolean; value: number }[],
  idx: number,
  threshold = GAMEPAD_TRIGGER_THRESHOLD
): boolean {
  const b = buttons[idx];
  if (!b) return false;
  return Boolean(b.pressed) || (typeof b.value === 'number' && b.value >= threshold);
}

function isGpMappedBtnPressed(
  buttons: readonly { pressed: boolean; value: number }[],
  idx: number
): boolean {
  if (idx < 0) return false;
  const thresh = idx === 6 || idx === 7 ? GAMEPAD_TRIGGER_THRESHOLD : 0.5;
  return isGpBtnPressed(buttons, idx, thresh);
}

/**
 * Decode a W3C Gamepad (PC Xbox XInput, Android Bluetooth/USB, iOS MFi/Xbox/DualSense)
 * into Virtua Fighter 1 directional + P/K/G/macro states using the active button map.
 *
 * Conservative Default Mapping (customizable from Settings menu):
 *   - Left Stick / D-Pad / Android HAT axis -> 8-way lever
 *   - A / × (btn 0) = G (Guard)
 *   - X / □ (btn 2) = P (Punch)
 *   - B / ○ (btn 1) = K (Kick)
 *   - RB / R1 (btn 5) = P+G (Throw)
 *   - RT / R2 (btn 7) = P+K
 *   - LT / L2 (btn 6) = K+G
 *   - Start / Menu (btn 9) = Pause / Confirm
 */
export function readGamepadState(
  gp: GamepadLike | null | undefined,
  map: GamepadButtonMap = DEFAULT_GAMEPAD_MAP
): GamepadPollSnapshot {
  if (!gp || !gp.connected) {
    return {
      left: false, right: false, up: false, down: false,
      p: false, k: false, g: false, thr: false, pk: false, kg: false,
      start: false, select: false, confirmButton: false, anyButton: false,
    };
  }
  const btns = gp.buttons ?? [];
  const axes = gp.axes ?? [];

  const axX = axes[0] ?? 0;
  const axY = axes[1] ?? 0;
  let left = axX < -GAMEPAD_STICK_DEADZONE || isGpBtnPressed(btns, 14, 0.5);
  let right = axX > GAMEPAD_STICK_DEADZONE || isGpBtnPressed(btns, 15, 0.5);
  let up = axY < -GAMEPAD_STICK_DEADZONE || isGpBtnPressed(btns, 12, 0.5);
  let down = axY > GAMEPAD_STICK_DEADZONE || isGpBtnPressed(btns, 13, 0.5);

  // Android / Linux non-standard HID D-Pad fallback (axes[6]/axes[7] or axes[9] hat-switch)
  if (gp.mapping !== 'standard') {
    if (axes.length >= 8) {
      const hatX = axes[6] ?? 0;
      const hatY = axes[7] ?? 0;
      if (hatX < -0.5) left = true;
      if (hatX > 0.5) right = true;
      if (hatY < -0.5) up = true;
      if (hatY > 0.5) down = true;
    }
    // Standard Android/Linux 8-way HAT encoded on axes[9] in [-1.0 .. +1.0] (>1.1 = centered)
    if (axes.length >= 10) {
      const h = axes[9];
      if (typeof h === 'number' && h >= -1.05 && h <= 1.05) {
        // -1.0=N, -0.714=NE, -0.429=E, -0.143=SE, +0.143=S, +0.429=SW, +0.714=W, +1.0=NW
        if (h < -0.57 || h > 0.86) up = true;
        if (h > -0.86 && h < 0.0) right = true;
        if (h > -0.28 && h < 0.57) down = true;
        if (h > 0.28 && h <= 1.05) left = true;
      }
    }
  }

  const g = isGpMappedBtnPressed(btns, map.g);
  const p = isGpMappedBtnPressed(btns, map.p);
  const k = isGpMappedBtnPressed(btns, map.k);
  const thr = isGpMappedBtnPressed(btns, map.thr) || (p && g);
  const pk = isGpMappedBtnPressed(btns, map.pk) || (p && k);
  const kg = isGpMappedBtnPressed(btns, map.kg) || (k && g);
  const start = isGpMappedBtnPressed(btns, map.start);
  const select = isGpBtnPressed(btns, 8, 0.5);

  let anyButton = false;
  const checkMax = Math.min(btns.length, 12);
  for (let i = 0; i < checkMax; i++) {
    if (isGpMappedBtnPressed(btns, i)) {
      anyButton = true;
      break;
    }
  }
  const confirmButton =
    p ||
    k ||
    g ||
    start ||
    isGpBtnPressed(btns, 0, 0.5) ||
    isGpBtnPressed(btns, 1, 0.5) ||
    isGpBtnPressed(btns, 2, 0.5) ||
    isGpBtnPressed(btns, 9, 0.5);

  return { left, right, up, down, p, k, g, thr, pk, kg, start, select, confirmButton, anyButton };
}

export class Vf1InputController {
  private keys = new Set<string>();

  // 8-way Astro City Joystick state (independent pointerId from action buttons!)
  private stickPointerId: number | null = null;
  private stickDirs = { left: false, right: false, up: false, down: false };
  private stickBallEl: HTMLElement | null = null;
  private stickShaftEl: HTMLElement | null = null;
  private stickGateEl: HTMLElement | null = null;
  private stickDirDotMap = new Map<string, HTMLElement>();

  // Cached bounding geometry (ZERO getBoundingClientRect / offsetWidth during pointermove or 60Hz ticks!)
  private padRectsDirty = true;
  private cachedStickRect: {
    cx: number;
    cy: number;
    radius: number;
    scaleX: number;
    localRadius: number;
  } | null = null;
  private cachedActionRects: Array<{
    el: HTMLElement;
    combo: VpadMacroCombo;
    macroExpr: string;
    isRound: boolean;
    cx: number;
    cy: number;
    r2: number;
    left: number;
    right: number;
    top: number;
    bottom: number;
  }> = [];
  private activeMacroQueue: CommandMacroStep[] = [];
  private heldMacroEls = new Set<HTMLElement>();

  // Coalesced GPU-only visual state (flushed at most 1x per rAF; ZERO layout mutations on 120-240Hz pointermove!)
  private stickVisualDirty = false;
  private pendingStickActive = false;
  private pendingStickDx = 0;
  private pendingStickDy = 0;
  private pendingStickDirTag = '';
  private lastStickActive = false;
  private lastStickDx = 9999;
  private lastStickDy = 9999;
  private lastStickDirTag = '';
  private lastRenderedBtn: Record<ActionButton, boolean> = {
    p: false,
    k: false,
    g: false,
    throw: false,
    pk: false,
    kg: false,
  };
  private visualRafId = 0;
  private visualPadVisible = true;
  private readonly gpRawBtnsBuf: boolean[] = new Array(16).fill(false);
  private readonly gpSystemPollOut: GamepadSystemPoll = {
    startPressed: false,
    anyPressed: false,
    confirmPressed: false,
    leftPressed: false,
    rightPressed: false,
    upPressed: false,
    downPressed: false,
    rawPressedButtonIdx: -1,
    count: 0,
  };
  private readonly vpUiNavOut = {
    leftPressed: false,
    rightPressed: false,
    upPressed: false,
    downPressed: false,
    confirmPressed: false,
  };

  // Multi-touch Action Button state (tracks unlimited simultaneous fingers + thumb straddling!)
  private actionPointers = new Map<number, { x: number; y: number }>();
  private actionButtonsEl: HTMLElement[] = [];
  private activeActions: Record<ActionButton, boolean> = {
    p: false,
    k: false,
    g: false,
    throw: false,
    pk: false,
    kg: false,
  };
  // Visual hold timers (frames @ 60Hz) so 1-frame auto-test taps are clearly visible on the Astro City pad
  private extBtnHold: Record<ActionButton, number> = { p: 0, k: 0, g: 0, throw: 0, pk: 0, kg: 0 };
  private extDirHoldFrames = 0;
  private extLastDir = { dx: 0, dy: 0, tag: '' };

  // Pause gameplay touch input while user is dragging/resizing virtual pad layout
  private editMode = false;

  // Edge-detection & double-tap dash buffers per player
  private p1Prev = { p: false, k: false, g: false, throw: false, pk: false, kg: false, fwd: false, back: false };
  private p2Prev = { p: false, k: false, g: false, throw: false, pk: false, kg: false, fwd: false, back: false };
  private p1PrevFacingRight = true;
  private p2PrevFacingRight = false;
  private p1LastFwdTap = 0;
  private p1LastBackTap = 0;
  private p2LastFwdTap = 0;
  private p2LastBackTap = 0;

  private p1Out: FighterInput = createEmptyInput();
  private p2Out: FighterInput = createEmptyInput();

  private enabled = false;
  private local2p = false;
  private gamepadSwap = false;
  private rematchCallback: (() => void) | null = null;
  private pauseCallback: (() => void) | null = null;
  private gamepadChangeCallback: ((count: number, label: string) => void) | null = null;
  private gamepadAnyPressCallback: (() => void) | null = null;
  private gamepadMap: GamepadButtonMap = cloneDefaultGamepadMap();
  private gamepadCustomMacros: GamepadCustomMacroBinding[] = [];
  private prevGpMacroBtns: boolean[] = new Array(16).fill(false);
  private prevGp2MacroBtns: boolean[] = new Array(16).fill(false);
  private p2MacroQueue: CommandMacroStep[] = [];
  private prevP2Ui = { left: false, right: false, up: false, down: false, confirm: false, cancel: false };
  private uiCaptureMode = false;
  private prevGpStart = false;
  private prevGpAny = false;
  private prevGpConfirm = false;
  private prevGpLeft = false;
  private prevGpRight = false;
  private prevGpUp = false;
  private prevGpDown = false;
  private prevGpRawBtns: boolean[] = new Array(16).fill(false);
  private prevVpUi = { left: false, right: false, up: false, down: false, confirm: false };
  private lastGpCount = -1;
  private lastGpLabel = '';
  private gpIdleProbeTick = 0;

  constructor() {
    this.loadGamepadMap();
    this.loadGamepadCustomMacros();
    window.addEventListener('keydown', this.onKeyDown, { passive: false });
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    // Use passive: true on window pointermove so Chromium's compositor thread is NEVER blocked on touch!
    // (#virtual-pad and #game-screen already set CSS `touch-action: none` to prevent scroll/pinch natively.)
    window.addEventListener('pointermove', this.onGlobalPointerMove, { passive: true });
    window.addEventListener('pointerup', this.onGlobalPointerEnd, { passive: true });
    window.addEventListener('pointercancel', this.onGlobalPointerEnd, { passive: true });
    window.addEventListener('touchend', this.onGlobalTouchEnd, { passive: true });
    window.addEventListener('touchcancel', this.onGlobalTouchCancel, { passive: true });
    window.addEventListener('resize', this.onWindowLayoutChanged, { passive: true });
    window.addEventListener('gamepadconnected', this.onGamepadStatusChanged);
    window.addEventListener('gamepaddisconnected', this.onGamepadStatusChanged);
  }

  private loadGamepadMap(): void {
    try {
      const raw = window.localStorage.getItem(GAMEPAD_MAP_STORAGE_KEY);
      if (raw) {
        this.gamepadMap = sanitizeGamepadMap(JSON.parse(raw));
      }
    } catch {
      this.gamepadMap = cloneDefaultGamepadMap();
    }
  }

  public getGamepadMap(): GamepadButtonMap {
    return { ...this.gamepadMap };
  }

  public setGamepadMap(next: Partial<GamepadButtonMap>, persist = true): GamepadButtonMap {
    this.gamepadMap = sanitizeGamepadMap({ ...this.gamepadMap, ...next });
    if (persist) {
      try {
        window.localStorage.setItem(GAMEPAD_MAP_STORAGE_KEY, JSON.stringify(this.gamepadMap));
      } catch {
        // ignore storage quota errors
      }
    }
    return this.getGamepadMap();
  }

  public resetGamepadMap(): GamepadButtonMap {
    this.gamepadMap = cloneDefaultGamepadMap();
    try {
      window.localStorage.removeItem(GAMEPAD_MAP_STORAGE_KEY);
    } catch {
      // ignore
    }
    return this.getGamepadMap();
  }

  private loadGamepadCustomMacros(): void {
    try {
      const raw = window.localStorage.getItem(GAMEPAD_CUSTOM_MACROS_STORAGE_KEY);
      if (!raw) return;
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return;
      this.gamepadCustomMacros = arr
        .filter(
          (x): x is GamepadCustomMacroBinding =>
            !!x &&
            typeof x.id === 'string' &&
            typeof x.buttonIdx === 'number' &&
            Number.isInteger(x.buttonIdx) &&
            x.buttonIdx >= -1 &&
            x.buttonIdx <= 15 &&
            typeof x.macro === 'string' &&
            x.macro.trim().length > 0
        )
        .slice(0, 12)
        .map((x) => ({
          id: x.id,
          buttonIdx: x.buttonIdx,
          label: (typeof x.label === 'string' ? x.label : x.macro).trim().slice(0, 10) || 'MACRO',
          macro: x.macro.trim(),
        }));
    } catch {
      this.gamepadCustomMacros = [];
    }
  }

  private saveGamepadCustomMacros(): void {
    try {
      window.localStorage.setItem(
        GAMEPAD_CUSTOM_MACROS_STORAGE_KEY,
        JSON.stringify(this.gamepadCustomMacros)
      );
    } catch {
      // ignore
    }
  }

  public getGamepadCustomMacros(): GamepadCustomMacroBinding[] {
    return this.gamepadCustomMacros.map((x) => ({ ...x }));
  }

  public addGamepadCustomMacro(
    buttonIdx: number,
    macro: string,
    label?: string
  ): GamepadCustomMacroBinding | null {
    const cleanMacro = (macro || '').trim();
    if (!cleanMacro || this.gamepadCustomMacros.length >= 12) return null;
    const binding: GamepadCustomMacroBinding = {
      id: `gpm_${Date.now().toString(36)}_${this.gamepadCustomMacros.length}`,
      buttonIdx: Number.isInteger(buttonIdx) && buttonIdx >= -1 && buttonIdx <= 15 ? buttonIdx : -1,
      label: (label?.trim() || cleanMacro.replace(/\s+/g, '')).slice(0, 10),
      macro: cleanMacro,
    };
    this.gamepadCustomMacros.push(binding);
    this.saveGamepadCustomMacros();
    return { ...binding };
  }

  public updateGamepadCustomMacro(
    id: string,
    patch: Partial<Pick<GamepadCustomMacroBinding, 'buttonIdx' | 'label' | 'macro'>>
  ): void {
    const target = this.gamepadCustomMacros.find((x) => x.id === id);
    if (!target) return;
    if (typeof patch.buttonIdx === 'number' && Number.isInteger(patch.buttonIdx) && patch.buttonIdx >= -1 && patch.buttonIdx <= 15) {
      target.buttonIdx = patch.buttonIdx;
    }
    if (typeof patch.macro === 'string' && patch.macro.trim()) {
      target.macro = patch.macro.trim();
    }
    if (typeof patch.label === 'string') {
      target.label = (patch.label.trim() || target.macro.replace(/\s+/g, '')).slice(0, 10);
    }
    this.saveGamepadCustomMacros();
  }

  public removeGamepadCustomMacro(id: string): void {
    this.gamepadCustomMacros = this.gamepadCustomMacros.filter((x) => x.id !== id);
    this.saveGamepadCustomMacros();
  }

  public resetGamepadCustomMacros(): void {
    this.gamepadCustomMacros = [];
    try {
      window.localStorage.removeItem(GAMEPAD_CUSTOM_MACROS_STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  public setUiCaptureMode(active: boolean): void {
    this.uiCaptureMode = active;
  }

  private onVisibilityChange = (): void => {
    if (document.hidden) {
      this.keys.clear();
      this.clearTouchState();
    }
  };

  /**
   * Auto-heal stale multi-touch pointers if mobile Chrome/WebView ever drops a pointerup/pointercancel:
   * when zero physical fingers remain on the touchscreen, clear any leaked stick/action pointers immediately!
   */
  private onGlobalTouchEnd = (e: TouchEvent): void => {
    if (e.touches.length === 0 && (this.actionPointers.size > 0 || this.stickPointerId !== null)) {
      this.clearTouchState();
    }
  };

  private onGlobalTouchCancel = (): void => {
    this.clearTouchState();
  };

  private onWindowLayoutChanged = (): void => {
    this.padRectsDirty = true;
  };

  /** Mark cached virtual-pad hit rectangles dirty whenever pad layout, orientation, or viewport changes. */
  public invalidatePadRects(): void {
    this.padRectsDirty = true;
  }

  private ensurePadRects(): void {
    if (!this.padRectsDirty) return;
    this.padRectsDirty = false;

    const gate = this.stickGateEl;
    if (gate) {
      const rect = gate.getBoundingClientRect();
      const offsetW = gate.offsetWidth || 146;
      if (rect.width > 4) {
        this.cachedStickRect = {
          cx: rect.left + rect.width * 0.5,
          cy: rect.top + rect.height * 0.5,
          radius: Math.max(24, rect.width * 0.5),
          scaleX: Math.max(0.25, rect.width / Math.max(1, offsetW)),
          localRadius: Math.max(24, offsetW * 0.5),
        };
      }
    }

    this.cachedActionRects = [];
    for (let i = 0; i < this.actionButtonsEl.length; i++) {
      const el = this.actionButtonsEl[i];
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;
      const isRound = el.classList.contains('round');
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const r = Math.max(rect.width, rect.height) * 0.5 + 8;
      const rawCombo = (el.dataset.vbtnCombo || el.dataset.vbtn || 'p').toLowerCase();
      const macroExpr = (el.dataset.vbtnMacro || '').trim();
      const combo: VpadMacroCombo =
        rawCombo === 'throw' || rawCombo === 'pg'
          ? 'pg'
          : rawCombo === 'pk' || rawCombo === 'kg' || rawCombo === 'pkg' || rawCombo === 'p' || rawCombo === 'k' || rawCombo === 'g'
            ? rawCombo
            : 'p';
      this.cachedActionRects.push({
        el,
        combo,
        macroExpr,
        isRound,
        cx,
        cy,
        r2: r * r,
        left: rect.left - 4,
        right: rect.right + 4,
        top: rect.top - 4,
        bottom: rect.bottom + 4,
      });
    }
  }

  public setGamepadSwap(swap: boolean): void {
    this.gamepadSwap = swap;
  }

  public isGamepadSwap(): boolean {
    return this.gamepadSwap;
  }

  public getConnectedGamepadSummary(): { count: number; p1Label: string; p2Label: string } {
    const pads = this.getConnectedGamepads(true);
    const p1Idx = this.gamepadSwap && pads.length >= 2 ? 1 : 0;
    const p2Idx = this.gamepadSwap && pads.length >= 2 ? 0 : 1;
    return {
      count: pads.length,
      p1Label: pads[p1Idx] ? this.formatGamepadLabel(pads[p1Idx]) : '',
      p2Label: pads[p2Idx] ? this.formatGamepadLabel(pads[p2Idx]) : '',
    };
  }

  /**
   * Poll rising-edge UI navigation strictly for 2P (2nd physical Gamepad + Arrow keys + N/M/Numpad)
   * so both players can select fighters simultaneously in Local 2P Versus mode!
   */
  public pollP2UiNav(): {
    leftPressed: boolean;
    rightPressed: boolean;
    upPressed: boolean;
    downPressed: boolean;
    confirmPressed: boolean;
  } {
    const k = this.keys;
    const pads = this.getConnectedGamepads();
    const p2Idx = this.gamepadSwap && pads.length >= 2 ? 0 : 1;
    const gp2 = this.uiCaptureMode ? readGamepadState(null) : readGamepadState(pads[p2Idx], this.gamepadMap);
    const left = k.has('ArrowLeft') || gp2.left;
    const right = k.has('ArrowRight') || gp2.right;
    const up = k.has('ArrowUp') || gp2.up;
    const down = k.has('ArrowDown') || gp2.down;
    const confirm = k.has('Numpad1') || k.has('KeyN') || k.has('NumpadEnter') || gp2.confirmButton || gp2.p || gp2.k;
    const out = {
      leftPressed: left && !this.prevP2Ui.left,
      rightPressed: right && !this.prevP2Ui.right,
      upPressed: up && !this.prevP2Ui.up,
      downPressed: down && !this.prevP2Ui.down,
      confirmPressed: confirm && !this.prevP2Ui.confirm,
    };
    this.prevP2Ui.left = left;
    this.prevP2Ui.right = right;
    this.prevP2Ui.up = up;
    this.prevP2Ui.down = down;
    this.prevP2Ui.confirm = confirm;
    return out;
  }

  public onPauseShortcut(cb: () => void): void {
    this.pauseCallback = cb;
  }

  public onGamepadChange(cb: (count: number, label: string) => void): void {
    this.gamepadChangeCallback = cb;
    this.refreshGamepadStatus();
  }

  public onGamepadAnyPress(cb: () => void): void {
    this.gamepadAnyPressCallback = cb;
  }

  private getConnectedGamepads(forceProbe = false): GamepadLike[] {
    if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') return [];
    // When zero gamepads are connected, avoid hammering Android InputManager IPC 120x/sec;
    // `gamepadconnected` wakes up immediately, and we still safety-probe once per second (~60 ticks).
    if (!forceProbe && this.lastGpCount === 0) {
      this.gpIdleProbeTick = (this.gpIdleProbeTick + 1) % 60;
      if (this.gpIdleProbeTick !== 0) return [];
    }
    const raw = navigator.getGamepads();
    const out: GamepadLike[] = [];
    if (!raw) return out;
    for (let i = 0; i < raw.length; i++) {
      const gp = raw[i];
      if (gp && gp.connected) out.push(gp);
    }
    return out;
  }

  private formatGamepadLabel(gp: GamepadLike | undefined): string {
    if (!gp) return '';
    const id = (gp.id || '').toLowerCase();
    if (id.includes('xbox') || id.includes('xinput') || id.includes('045e')) return 'Xbox';
    if (id.includes('dualsense') || id.includes('dualshock') || id.includes('054c') || id.includes('playstation')) return 'PS';
    if (id.includes('nintendo') || id.includes('pro controller') || id.includes('joy-con') || id.includes('057e')) return 'Switch';
    if (id.includes('8bitdo')) return '8BitDo';
    return 'Gamepad';
  }

  private refreshGamepadStatus(): void {
    const pads = this.getConnectedGamepads(true);
    const count = pads.length;
    const label = this.formatGamepadLabel(pads[0]);
    if (count !== this.lastGpCount || label !== this.lastGpLabel) {
      this.lastGpCount = count;
      this.lastGpLabel = label;
      this.gamepadChangeCallback?.(count, label);
    }
  }

  private onGamepadStatusChanged = (): void => {
    this.refreshGamepadStatus();
  };

  /**
   * Poll gamepad system buttons (Start/Menu -> Pause, Any -> Audio Unlock/Demo,
   * D-Pad/Stick/Confirm -> UI navigation on TAP TO PLAY & REMATCH / 終了してデモへ,
   * and raw button rising edges for interactive button remapping in Settings!).
   */
  public pollGamepadSystem(): GamepadSystemPoll {
    const pads = this.getConnectedGamepads();
    const count = pads.length;
    if (count !== this.lastGpCount) {
      this.refreshGamepadStatus();
    }
    let startDown = false;
    let anyDown = false;
    let confirmDown = false;
    let leftDown = false;
    let rightDown = false;
    let upDown = false;
    let downDown = false;
    let rawPressedButtonIdx = -1;

    const curRawBtns = this.gpRawBtnsBuf;
    for (let bi = 0; bi < 16; bi++) curRawBtns[bi] = false;
    for (const gp of pads) {
      const s = readGamepadState(gp, this.gamepadMap);
      if (s.start) startDown = true;
      if (s.anyButton) anyDown = true;
      if (s.confirmButton) confirmDown = true;
      if (s.left) leftDown = true;
      if (s.right) rightDown = true;
      if (s.up) upDown = true;
      if (s.down) downDown = true;
      const btns = gp.buttons ?? [];
      const limit = Math.min(btns.length, 12);
      for (let bi = 0; bi < limit; bi++) {
        if (isGpMappedBtnPressed(btns, bi)) {
          curRawBtns[bi] = true;
        }
      }
    }
    for (let bi = 0; bi < 12; bi++) {
      if (curRawBtns[bi] && !this.prevGpRawBtns[bi] && rawPressedButtonIdx < 0) {
        rawPressedButtonIdx = bi;
      }
      this.prevGpRawBtns[bi] = curRawBtns[bi];
    }

    const startPressed = startDown && !this.prevGpStart;
    const anyPressed = anyDown && !this.prevGpAny;
    const confirmPressed = confirmDown && !this.prevGpConfirm;
    const leftPressed = leftDown && !this.prevGpLeft;
    const rightPressed = rightDown && !this.prevGpRight;
    const upPressed = upDown && !this.prevGpUp;
    const downPressed = downDown && !this.prevGpDown;

    this.prevGpStart = startDown;
    this.prevGpAny = anyDown;
    this.prevGpConfirm = confirmDown;
    this.prevGpLeft = leftDown;
    this.prevGpRight = rightDown;
    this.prevGpUp = upDown;
    this.prevGpDown = downDown;

    if (!this.uiCaptureMode) {
      if (anyPressed && this.gamepadAnyPressCallback) {
        this.gamepadAnyPressCallback();
      }
      if (startPressed && this.enabled) {
        if (this.pauseCallback) this.pauseCallback();
      }
    }
    const out = this.gpSystemPollOut;
    out.startPressed = startPressed;
    out.anyPressed = anyPressed;
    out.confirmPressed = confirmPressed;
    out.leftPressed = leftPressed;
    out.rightPressed = rightPressed;
    out.upPressed = upPressed;
    out.downPressed = downPressed;
    out.rawPressedButtonIdx = rawPressedButtonIdx;
    out.count = count;
    return out;
  }

  /**
   * Poll virtual Astro City stick & virtual G/P/K buttons for UI navigation (REMATCH / 終了してデモへ / TAP TO PLAY).
   * Returns rising-edge directional & confirm events cleanly without interfering with layout edit mode.
   */
  public pollVirtualPadUiNav(): {
    leftPressed: boolean;
    rightPressed: boolean;
    upPressed: boolean;
    downPressed: boolean;
    confirmPressed: boolean;
  } {
    const out = this.vpUiNavOut;
    if (this.editMode) {
      this.prevVpUi.left = false;
      this.prevVpUi.right = false;
      this.prevVpUi.up = false;
      this.prevVpUi.down = false;
      this.prevVpUi.confirm = false;
      out.leftPressed = false;
      out.rightPressed = false;
      out.upPressed = false;
      out.downPressed = false;
      out.confirmPressed = false;
      return out;
    }
    const left = this.stickDirs.left;
    const right = this.stickDirs.right;
    const up = this.stickDirs.up;
    const down = this.stickDirs.down;
    const confirm =
      this.activeActions.p ||
      this.activeActions.k ||
      this.activeActions.g ||
      this.activeActions.throw;

    out.leftPressed = left && !this.prevVpUi.left;
    out.rightPressed = right && !this.prevVpUi.right;
    out.upPressed = up && !this.prevVpUi.up;
    out.downPressed = down && !this.prevVpUi.down;
    out.confirmPressed = confirm && !this.prevVpUi.confirm;
    this.prevVpUi.left = left;
    this.prevVpUi.right = right;
    this.prevVpUi.up = up;
    this.prevVpUi.down = down;
    this.prevVpUi.confirm = confirm;
    return out;
  }

  public setVisualPadVisible(visible: boolean): void {
    this.visualPadVisible = visible;
    if (visible) {
      this.padRectsDirty = true;
    }
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.keys.clear();
      this.clearTouchState();
    }
  }

  public setEditMode(editing: boolean): void {
    this.editMode = editing;
    if (editing) {
      this.clearTouchState();
    }
  }

  public setLocal2P(isLocal2P: boolean): void {
    this.local2p = isLocal2P;
  }

  public onRematchShortcut(cb: () => void): void {
    this.rematchCallback = cb;
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (!this.enabled) return;
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;

    const code = e.code;
    if (
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'Space'
    ) {
      e.preventDefault();
    }
    if (code === 'Enter' && this.rematchCallback) {
      this.rematchCallback();
      return;
    }
    this.keys.add(code);
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private onBlur = (): void => {
    this.keys.clear();
    this.clearTouchState();
  };

  /**
   * Bind the Sega Astro City 8-Way Arcade Stick & Multi-Touch Action Button Cluster.
   * Supports unlimited simultaneous fingers (e.g. Stick + P + G, P + K, K + G) and
   * single-thumb straddling between adjacent buttons without pointer capture interference.
   */
  public bindVirtualPad(container: HTMLElement): void {
    const stickZone = container.querySelector<HTMLElement>('#vpad-stick-zone');
    this.stickGateEl = container.querySelector<HTMLElement>('#vpad-stick-gate');
    this.stickBallEl = container.querySelector<HTMLElement>('#vpad-stick-ball');
    this.stickShaftEl = container.querySelector<HTMLElement>('#vpad-stick-shaft');
    this.stickDirDotMap.clear();
    container.querySelectorAll<HTMLElement>('[data-stick-dir]').forEach((dot) => {
      const tag = dot.dataset.stickDir;
      if (tag) this.stickDirDotMap.set(tag, dot);
    });

    this.refreshVirtualPadButtons(container);

    if (stickZone) {
      stickZone.addEventListener(
        'pointerdown',
        (e) => {
          if (this.editMode) return;
          if ((e.target as HTMLElement)?.closest('.vpad-resize-handle')) return;
          if (this.stickPointerId !== null) return;
          this.ensurePadRects();
          this.stickPointerId = e.pointerId;
          this.updateStickFromPoint(e.clientX, e.clientY);
        },
        { passive: true }
      );
    }

    // Delegated multi-touch listener on container so BOTH built-in G/P/K AND user-added custom macro buttons
    // (P+G, P+K, K+G, P+K+G, etc.) work seamlessly with unlimited simultaneous fingers!
    container.addEventListener(
      'pointerdown',
      (e) => {
        if (this.editMode) return;
        const targetEl = e.target as HTMLElement | null;
        if (!targetEl || targetEl.closest('.vpad-resize-handle')) return;
        if (!targetEl.closest('[data-vpad-btn-zone]')) return;
        this.ensurePadRects();
        this.actionPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        this.recomputeActionButtons();
      },
      { passive: true }
    );
  }

  /** Re-scan built-in and dynamically added custom virtual pad buttons and invalidate hit rectangles. */
  public refreshVirtualPadButtons(container: HTMLElement): void {
    this.actionButtonsEl = Array.from(
      container.querySelectorAll<HTMLElement>('[data-vbtn], [data-vbtn-combo], [data-vbtn-macro]')
    );
    this.padRectsDirty = true;
    this.recomputeActionButtons();
  }

  /** Programmatically trigger a compiled command macro sequence (also used by custom VPad buttons). */
  public triggerCommandMacro(expr: string): void {
    const steps = parseCommandMacro(expr);
    if (steps.length > 0) {
      this.activeMacroQueue = steps;
    }
  }

  private onGlobalPointerMove = (e: PointerEvent): void => {
    if (this.editMode) return;
    if (e.pointerType === 'mouse' && e.buttons === 0) {
      if (this.stickPointerId === e.pointerId || this.actionPointers.has(e.pointerId)) {
        this.onGlobalPointerEnd(e);
      }
      return;
    }
    if (this.stickPointerId === e.pointerId) {
      this.updateStickFromPoint(e.clientX, e.clientY);
      return;
    }
    const existing = this.actionPointers.get(e.pointerId);
    if (existing) {
      existing.x = e.clientX;
      existing.y = e.clientY;
      this.recomputeActionButtons();
    }
  };

  private onGlobalPointerEnd = (e: PointerEvent): void => {
    if (this.stickPointerId === e.pointerId) {
      this.stickPointerId = null;
      this.resetStickVisual();
    }
    if (this.actionPointers.delete(e.pointerId)) {
      this.recomputeActionButtons();
    }
  };

  private scheduleStickVisualFlush(): void {
    if (!this.visualPadVisible) return;
    // During active gameplay, sampleP1() flushes visuals inside the single WebGL rAF loop (ZERO competing 2nd rAF!).
    if (this.enabled) return;
    if (this.visualRafId !== 0) return;
    this.visualRafId = window.requestAnimationFrame(() => {
      this.visualRafId = 0;
      this.flushStickVisual();
    });
  }

  /**
   * Apply stick ball, shaft, and 8-way gate dot visuals using 100% GPU-composited transforms ONLY
   * (ZERO width/layout mutations, ZERO forced reflows, 2px cosmetic quantization to kill thumb-jitter commits!).
   */
  public flushStickVisual(): void {
    if (!this.stickVisualDirty) return;
    this.stickVisualDirty = false;
    if (!this.visualPadVisible) return;

    const active = this.pendingStickActive;
    // Quantize cosmetic visual offset to 2px steps (input angle decoding stays 100% sub-pixel exact!)
    const dx = Math.round(this.pendingStickDx * 0.5) * 2;
    const dy = Math.round(this.pendingStickDy * 0.5) * 2;
    const dirTag = this.pendingStickDirTag;

    if (this.stickBallEl) {
      if (active !== this.lastStickActive) {
        this.stickBallEl.classList.toggle('active', active);
        this.lastStickActive = active;
      }
      if (dx !== this.lastStickDx || dy !== this.lastStickDy) {
        this.stickBallEl.style.transform =
          dx === 0 && dy === 0
            ? 'translate3d(-50%, -50%, 0)'
            : `translate3d(calc(-50% + ${dx}px), calc(-50% + ${dy}px), 0)`;
      }
    }

    if (this.stickShaftEl && (dx !== this.lastStickDx || dy !== this.lastStickDy)) {
      const shaftLen = Math.hypot(dx, dy);
      if (shaftLen > 2) {
        const shaftDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
        // Pure GPU compositor transform (fixed 1px CSS width scaled via scaleX — ZERO layout reflow!)
        this.stickShaftEl.style.transform = `translate3d(0, -50%, 0) rotate(${shaftDeg.toFixed(0)}deg) scaleX(${shaftLen.toFixed(0)})`;
        this.stickShaftEl.style.opacity = '1';
      } else {
        this.stickShaftEl.style.opacity = '0';
      }
    }

    this.lastStickDx = dx;
    this.lastStickDy = dy;

    if (dirTag !== this.lastStickDirTag) {
      if (this.lastStickDirTag) {
        this.stickDirDotMap.get(this.lastStickDirTag)?.classList.remove('lit');
      }
      if (dirTag) {
        this.stickDirDotMap.get(dirTag)?.classList.add('lit');
      }
      this.lastStickDirTag = dirTag;
    }
  }

  private setButtonVisuals(
    p: boolean,
    k: boolean,
    g: boolean,
    thr: boolean,
    pk = false,
    kg = false
  ): void {
    if (!this.visualPadVisible) return;
    const lr = this.lastRenderedBtn;
    if (lr.p === p && lr.k === k && lr.g === g && lr.throw === thr && lr.pk === pk && lr.kg === kg) return;
    lr.p = p;
    lr.k = k;
    lr.g = g;
    lr.throw = thr;
    lr.pk = pk;
    lr.kg = kg;
    for (let i = 0; i < this.actionButtonsEl.length; i++) {
      const el = this.actionButtonsEl[i];
      if (el.dataset.vbtnMacro) {
        el.classList.toggle('pressed', this.heldMacroEls.has(el));
        continue;
      }
      const raw = (el.dataset.vbtnCombo || el.dataset.vbtn || 'p').toLowerCase();
      const pressed =
        raw === 'p'
          ? p
          : raw === 'k'
            ? k
            : raw === 'g'
              ? g
              : raw === 'pg' || raw === 'throw'
                ? thr || (p && g)
                : raw === 'pk'
                  ? pk || (p && k)
                  : raw === 'kg'
                    ? kg || (k && g)
                    : raw === 'pkg'
                      ? p && k && g
                      : false;
      el.classList.toggle('pressed', pressed);
    }
  }

  private updateStickFromPoint(clientX: number, clientY: number): void {
    this.ensurePadRects();
    const cached = this.cachedStickRect;
    if (!cached) return;

    const maxTravelScreen = cached.radius * 0.72;
    const rawDx = clientX - cached.cx;
    const rawDy = clientY - cached.cy;
    const dist = Math.hypot(rawDx, rawDy);
    const clampedDist = Math.min(dist, maxTravelScreen);
    const nx = dist > 0.001 ? rawDx / dist : 0;
    const ny = dist > 0.001 ? rawDy / dist : 0;

    // Crisp 8-way arcade gate decoding in pure math (ZERO DOM access -> sub-0.01ms input latency!)
    const deadzone = maxTravelScreen * 0.19;
    let left = false;
    let right = false;
    let up = false;
    let down = false;
    let activeDirTag = '';

    if (dist >= deadzone) {
      const deg = (Math.atan2(rawDy, rawDx) * 180) / Math.PI; // -180..+180 (0=Right, +90=Down, -90=Up)
      if (deg >= -22.5 && deg < 22.5) {
        right = true;
        activeDirTag = 'e';
      } else if (deg >= 22.5 && deg < 67.5) {
        right = true;
        down = true;
        activeDirTag = 'se';
      } else if (deg >= 67.5 && deg < 112.5) {
        down = true;
        activeDirTag = 's';
      } else if (deg >= 112.5 && deg < 157.5) {
        left = true;
        down = true;
        activeDirTag = 'sw';
      } else if (deg >= 157.5 || deg < -157.5) {
        left = true;
        activeDirTag = 'w';
      } else if (deg >= -157.5 && deg < -112.5) {
        left = true;
        up = true;
        activeDirTag = 'nw';
      } else if (deg >= -112.5 && deg < -67.5) {
        up = true;
        activeDirTag = 'n';
      } else {
        right = true;
        up = true;
        activeDirTag = 'ne';
      }
    }

    this.stickDirs.left = left;
    this.stickDirs.right = right;
    this.stickDirs.up = up;
    this.stickDirs.down = down;

    // Queue GPU-composited stick visual update (coalesced to at most 1x per animation frame!)
    this.pendingStickActive = true;
    this.pendingStickDx = (nx * clampedDist) / cached.scaleX;
    this.pendingStickDy = (ny * clampedDist) / cached.scaleX;
    this.pendingStickDirTag = activeDirTag;
    this.stickVisualDirty = true;
    this.scheduleStickVisualFlush();
  }

  private resetStickVisual(): void {
    this.stickDirs.left = false;
    this.stickDirs.right = false;
    this.stickDirs.up = false;
    this.stickDirs.down = false;
    this.pendingStickActive = false;
    this.pendingStickDx = 0;
    this.pendingStickDy = 0;
    this.pendingStickDirTag = '';
    this.stickVisualDirty = true;
    this.scheduleStickVisualFlush();
  }

  /**
   * Evaluate ALL active right-hand touch points against cached button hit bounds (ZERO getBoundingClientRect!).
   * Generous hit padding (+8px) allows both multi-finger chords (G+P, P+K, K+G) and single-thumb straddling!
   */
  private recomputeActionButtons(): void {
    let nextP = false;
    let nextK = false;
    let nextG = false;
    let nextThrow = false;
    let nextPk = false;
    let nextKg = false;
    const nextHeldMacros = new Set<HTMLElement>();

    if (this.actionPointers.size > 0) {
      this.ensurePadRects();
      const rects = this.cachedActionRects;
      for (const pt of this.actionPointers.values()) {
        for (let i = 0; i < rects.length; i++) {
          const b = rects[i];
          let hit = false;
          if (b.isRound) {
            const dx = pt.x - b.cx;
            const dy = pt.y - b.cy;
            hit = dx * dx + dy * dy <= b.r2;
          } else {
            hit = pt.x >= b.left && pt.x <= b.right && pt.y >= b.top && pt.y <= b.bottom;
          }
          if (hit) {
            if (b.macroExpr) {
              nextHeldMacros.add(b.el);
              if (!this.heldMacroEls.has(b.el)) {
                this.triggerCommandMacro(b.macroExpr);
              }
            } else {
              const resolved = resolveVpadCombo(b.combo);
              if (resolved.p) nextP = true;
              if (resolved.k) nextK = true;
              if (resolved.g) nextG = true;
              if (resolved.throw) nextThrow = true;
              if (resolved.pk) nextPk = true;
              if (resolved.kg) nextKg = true;
            }
          }
        }
      }
    }

    // Update pressed visual for command-macro buttons immediately
    for (const prevEl of this.heldMacroEls) {
      if (!nextHeldMacros.has(prevEl)) prevEl.classList.remove('pressed');
    }
    for (const curEl of nextHeldMacros) {
      curEl.classList.add('pressed');
    }
    this.heldMacroEls = nextHeldMacros;

    this.activeActions.p = nextP;
    this.activeActions.k = nextK;
    this.activeActions.g = nextG;
    this.activeActions.throw = nextThrow;
    this.activeActions.pk = nextPk;
    this.activeActions.kg = nextKg;
    this.setButtonVisuals(nextP, nextK, nextG, nextThrow, nextPk, nextKg);
  }

  private clearTouchState(): void {
    this.stickPointerId = null;
    this.resetStickVisual();
    this.actionPointers.clear();
    this.activeMacroQueue.length = 0;
    this.recomputeActionButtons();
  }

  /**
   * Mirror external/automated FighterInput (e.g. Move & Combo Auto-Test) directly onto the
   * Astro City 8-Way Joystick & Action Buttons so the user sees every lever tilt & button press live!
   */
  public renderExternalPadState(inp: FighterInput, facingRight: boolean): void {
    const left = facingRight ? inp.back : inp.forward;
    const right = facingRight ? inp.forward : inp.back;
    const up = inp.up;
    const down = inp.down;

    let dx = (right ? 1 : 0) - (left ? 1 : 0);
    let dy = (down ? 1 : 0) - (up ? 1 : 0);
    let dirTag = '';
    if (up && left) dirTag = 'nw';
    else if (up && right) dirTag = 'ne';
    else if (down && left) dirTag = 'sw';
    else if (down && right) dirTag = 'se';
    else if (up) dirTag = 'n';
    else if (down) dirTag = 's';
    else if (left) dirTag = 'w';
    else if (right) dirTag = 'e';

    if (dirTag) {
      this.extLastDir = { dx, dy, tag: dirTag };
      this.extDirHoldFrames = 6;
    } else if (this.extDirHoldFrames > 0) {
      this.extDirHoldFrames--;
      dx = this.extLastDir.dx;
      dy = this.extLastDir.dy;
      dirTag = this.extLastDir.tag;
    }

    const localRadius = this.cachedStickRect?.localRadius ?? 73;
    const travel = localRadius * 0.68;
    const mag = Math.hypot(dx, dy);
    this.pendingStickActive = mag > 0;
    this.pendingStickDx = mag > 0 ? (dx / mag) * travel : 0;
    this.pendingStickDy = mag > 0 ? (dy / mag) * travel : 0;
    this.pendingStickDirTag = dirTag;
    this.stickVisualDirty = true;
    this.flushStickVisual();

    const pOn = inp.p || inp.pPressed;
    const kOn = inp.k || inp.kPressed;
    const gOn = inp.g || inp.gPressed;
    const thrOn = inp.throwPressed || (pOn && gOn);
    const pkOn = inp.pkPressed || (pOn && kOn);
    const kgOn = inp.kgPressed || (kOn && gOn);

    // 6-frame visual persistence (~100ms) so single-frame auto-inputs flash visibly on the buttons
    const HOLD = 6;
    this.extBtnHold.p = pOn ? HOLD : Math.max(0, this.extBtnHold.p - 1);
    this.extBtnHold.k = kOn ? HOLD : Math.max(0, this.extBtnHold.k - 1);
    this.extBtnHold.g = gOn ? HOLD : Math.max(0, this.extBtnHold.g - 1);
    this.extBtnHold.throw = thrOn ? HOLD : Math.max(0, this.extBtnHold.throw - 1);
    this.extBtnHold.pk = pkOn ? HOLD : Math.max(0, this.extBtnHold.pk - 1);
    this.extBtnHold.kg = kgOn ? HOLD : Math.max(0, this.extBtnHold.kg - 1);

    this.setButtonVisuals(
      this.extBtnHold.p > 0,
      this.extBtnHold.k > 0,
      this.extBtnHold.g > 0,
      this.extBtnHold.throw > 0,
      this.extBtnHold.pk > 0,
      this.extBtnHold.kg > 0
    );
  }

  /** Clear visual overlay on Virtual Pad when returning from auto-test to manual control. */
  public resetExternalPadState(): void {
    this.extBtnHold = { p: 0, k: 0, g: 0, throw: 0, pk: 0, kg: 0 };
    this.extDirHoldFrames = 0;
    this.resetStickVisual();
    this.setButtonVisuals(
      this.activeActions.p,
      this.activeActions.k,
      this.activeActions.g,
      this.activeActions.throw,
      this.activeActions.pk,
      this.activeActions.kg
    );
  }

  /**
   * Sample 1P input relative to whether 1P is currently facing right (+X on screen) or left (-X).
   * Pass `facingRight = (p2.x >= p1.x)` so "Forward" always feels natural like real VF1!
   */
  public sampleP1(facingRight: boolean): FighterInput {
    const k = this.keys;
    const sd = this.stickDirs;
    const act = this.activeActions;
    const allowArrows = !this.local2p;
    const pads = this.getConnectedGamepads();
    const p1PadIdx = this.gamepadSwap && pads.length >= 2 ? 1 : 0;
    const gp1Raw = this.uiCaptureMode ? null : pads[p1PadIdx] ?? null;
    const gp1 = readGamepadState(gp1Raw, this.gamepadMap);

    // Physical Controller Custom Command Macro triggers (rising edge on any bound button 0..15!)
    if (gp1Raw && this.gamepadCustomMacros.length > 0) {
      const btns = gp1Raw.buttons ?? [];
      const maxCheck = Math.min(btns.length, 16);
      for (let bi = 0; bi < maxCheck; bi++) {
        const downNow = isGpMappedBtnPressed(btns, bi);
        if (downNow && !this.prevGpMacroBtns[bi]) {
          for (let mi = 0; mi < this.gamepadCustomMacros.length; mi++) {
            const m = this.gamepadCustomMacros[mi];
            if (m.buttonIdx === bi && m.macro) {
              this.triggerCommandMacro(m.macro);
              break;
            }
          }
        }
        this.prevGpMacroBtns[bi] = downNow;
      }
      for (let bi = maxCheck; bi < 16; bi++) this.prevGpMacroBtns[bi] = false;
    } else if (this.gamepadCustomMacros.length > 0) {
      for (let bi = 0; bi < 16; bi++) this.prevGpMacroBtns[bi] = false;
    }

    const rawLeft = k.has('KeyA') || (allowArrows && k.has('ArrowLeft')) || sd.left || gp1.left;
    const rawRight = k.has('KeyD') || (allowArrows && k.has('ArrowRight')) || sd.right || gp1.right;
    const up = k.has('KeyW') || (allowArrows && k.has('ArrowUp')) || sd.up || gp1.up;
    const down = k.has('KeyS') || (allowArrows && k.has('ArrowDown')) || sd.down || gp1.down;

    const p = k.has('KeyJ') || k.has('KeyX') || act.p || gp1.p;
    const kick = k.has('KeyK') || k.has('KeyC') || act.k || gp1.k;
    const g = k.has('KeyL') || k.has('KeyZ') || act.g || gp1.g;
    const thr = k.has('KeyU') || k.has('Space') || act.throw || gp1.thr || (p && g);
    const pkBtn = k.has('KeyI') || act.pk || gp1.pk || (p && kick);
    const kgBtn = k.has('KeyO') || act.kg || gp1.kg || (kick && g);

    const forward = facingRight ? rawRight : rawLeft;
    const back = facingRight ? rawLeft : rawRight;

    // Prevent crossover facing flips from generating phantom double-tap dash/backstep edges!
    if (facingRight !== this.p1PrevFacingRight) {
      this.p1PrevFacingRight = facingRight;
      this.p1Prev.fwd = forward;
      this.p1Prev.back = back;
    }

    const now = performance.now();
    const fwdEdge = forward && !this.p1Prev.fwd;
    const backEdge = back && !this.p1Prev.back;

    let dashFwdPressed = false;
    if (fwdEdge) {
      if (now - this.p1LastFwdTap < V60_DASH_WINDOW_MS) dashFwdPressed = true;
      this.p1LastFwdTap = now;
    }
    let backstepPressed = false;
    if (backEdge) {
      if (now - this.p1LastBackTap < V60_DASH_WINDOW_MS) backstepPressed = true;
      this.p1LastBackTap = now;
    }

    const out = this.p1Out;
    out.forward = forward;
    out.back = back;
    out.up = up;
    out.down = down;
    out.p = p;
    out.k = kick;
    out.g = g;
    out.pPressed = p && !this.p1Prev.p;
    out.kPressed = kick && !this.p1Prev.k;
    out.gPressed = g && !this.p1Prev.g;
    out.throwPressed = thr && !this.p1Prev.throw;
    out.pkPressed = pkBtn && !this.p1Prev.pk;
    out.kgPressed = kgBtn && !this.p1Prev.kg;
    out.dashFwdPressed = dashFwdPressed;
    out.backstepPressed = backstepPressed;

    // Drain active custom virtual-pad Command Macro step (facing-aware lever + button sequence!)
    if (this.activeMacroQueue.length > 0) {
      const ms = this.activeMacroQueue.shift()!;
      if (ms.forward) out.forward = true;
      if (ms.back) out.back = true;
      if (ms.up) out.up = true;
      if (ms.down) out.down = true;
      if (ms.p) out.p = true;
      if (ms.k) out.k = true;
      if (ms.g) out.g = true;
      if (ms.pPressed) out.pPressed = true;
      if (ms.kPressed) out.kPressed = true;
      if (ms.gPressed) out.gPressed = true;
      if (ms.throwPressed) out.throwPressed = true;
      if (ms.pkPressed) out.pkPressed = true;
      if (ms.kgPressed) out.kgPressed = true;
      if (ms.dashFwdPressed) out.dashFwdPressed = true;
      if (ms.backstepPressed) out.backstepPressed = true;
    }

    this.p1Prev.p = p;
    this.p1Prev.k = kick;
    this.p1Prev.g = g;
    this.p1Prev.throw = thr;
    this.p1Prev.pk = pkBtn;
    this.p1Prev.kg = kgBtn;
    this.p1Prev.fwd = forward;
    this.p1Prev.back = back;

    // Flush coalesced touch-stick visual inside the single WebGL rAF frame (ZERO competing 2nd rAF!),
    // or mirror PC keyboard/gamepad inputs onto the Astro City virtual pad when visible & not actively touched.
    if (this.stickVisualDirty) {
      this.flushStickVisual();
    }
    if (
      this.visualPadVisible &&
      this.stickPointerId === null &&
      this.actionPointers.size === 0 &&
      !this.editMode
    ) {
      this.renderKeyboardPadState(rawLeft, rawRight, up, down, p, kick, g, thr, pkBtn, kgBtn);
    }

    return out;
  }

  private renderKeyboardPadState(
    left: boolean,
    right: boolean,
    up: boolean,
    down: boolean,
    p: boolean,
    k: boolean,
    g: boolean,
    thr: boolean,
    pk = false,
    kg = false
  ): void {
    const dx = (right ? 1 : 0) - (left ? 1 : 0);
    const dy = (down ? 1 : 0) - (up ? 1 : 0);
    let dirTag = '';
    if (up && left) dirTag = 'nw';
    else if (up && right) dirTag = 'ne';
    else if (down && left) dirTag = 'sw';
    else if (down && right) dirTag = 'se';
    else if (up) dirTag = 'n';
    else if (down) dirTag = 's';
    else if (left) dirTag = 'w';
    else if (right) dirTag = 'e';

    const localRadius = this.cachedStickRect?.localRadius ?? 73;
    const travel = localRadius * 0.68;
    const mag = Math.hypot(dx, dy);
    const nextDx = mag > 0 ? (dx / mag) * travel : 0;
    const nextDy = mag > 0 ? (dy / mag) * travel : 0;
    const nextActive = mag > 0;
    if (
      nextActive !== this.lastStickActive ||
      Math.round(nextDx * 2) * 0.5 !== this.lastStickDx ||
      Math.round(nextDy * 2) * 0.5 !== this.lastStickDy ||
      dirTag !== this.lastStickDirTag
    ) {
      this.pendingStickActive = nextActive;
      this.pendingStickDx = nextDx;
      this.pendingStickDy = nextDy;
      this.pendingStickDirTag = dirTag;
      this.stickVisualDirty = true;
      this.flushStickVisual();
    }

    this.setButtonVisuals(p, k, g, thr, pk, kg);
  }

  /**
   * Sample local 2P input (2nd connected Gamepad OR Keyboard Arrows + Numpad 1/2/3/0 or N/M/,/.).
   */
  public sampleP2(facingRight: boolean): FighterInput {
    const k = this.keys;
    const pads = this.getConnectedGamepads();
    const p2PadIdx = this.gamepadSwap && pads.length >= 2 ? 0 : 1;
    const gp2Raw = this.uiCaptureMode ? null : pads[p2PadIdx] ?? null;
    const gp2 = readGamepadState(gp2Raw, this.gamepadMap);

    // Physical Controller #2 Custom Command Macro triggers
    if (gp2Raw && this.gamepadCustomMacros.length > 0) {
      const btns = gp2Raw.buttons ?? [];
      const maxCheck = Math.min(btns.length, 16);
      for (let bi = 0; bi < maxCheck; bi++) {
        const downNow = isGpMappedBtnPressed(btns, bi);
        if (downNow && !this.prevGp2MacroBtns[bi]) {
          for (let mi = 0; mi < this.gamepadCustomMacros.length; mi++) {
            const m = this.gamepadCustomMacros[mi];
            if (m.buttonIdx === bi && m.macro) {
              const steps = parseCommandMacro(m.macro);
              if (steps.length > 0) this.p2MacroQueue = steps;
              break;
            }
          }
        }
        this.prevGp2MacroBtns[bi] = downNow;
      }
      for (let bi = maxCheck; bi < 16; bi++) this.prevGp2MacroBtns[bi] = false;
    } else if (this.gamepadCustomMacros.length > 0) {
      for (let bi = 0; bi < 16; bi++) this.prevGp2MacroBtns[bi] = false;
    }

    const rawLeft = k.has('ArrowLeft') || gp2.left;
    const rawRight = k.has('ArrowRight') || gp2.right;
    const up = k.has('ArrowUp') || gp2.up;
    const down = k.has('ArrowDown') || gp2.down;

    const p = k.has('Numpad1') || k.has('KeyN') || gp2.p;
    const kick = k.has('Numpad2') || k.has('KeyM') || gp2.k;
    const g = k.has('Numpad3') || k.has('Comma') || gp2.g;
    const thr = k.has('Numpad0') || k.has('Period') || gp2.thr || (p && g);
    const pkBtn = k.has('Numpad4') || gp2.pk || (p && kick);
    const kgBtn = k.has('Numpad5') || gp2.kg || (kick && g);

    const forward = facingRight ? rawRight : rawLeft;
    const back = facingRight ? rawLeft : rawRight;

    if (facingRight !== this.p2PrevFacingRight) {
      this.p2PrevFacingRight = facingRight;
      this.p2Prev.fwd = forward;
      this.p2Prev.back = back;
    }

    const now = performance.now();
    let dashFwdPressed = false;
    if (forward && !this.p2Prev.fwd) {
      if (now - this.p2LastFwdTap < V60_DASH_WINDOW_MS) dashFwdPressed = true;
      this.p2LastFwdTap = now;
    }
    let backstepPressed = false;
    if (back && !this.p2Prev.back) {
      if (now - this.p2LastBackTap < V60_DASH_WINDOW_MS) backstepPressed = true;
      this.p2LastBackTap = now;
    }

    const out = this.p2Out;
    out.forward = forward;
    out.back = back;
    out.up = up;
    out.down = down;
    out.p = p;
    out.k = kick;
    out.g = g;
    out.pPressed = p && !this.p2Prev.p;
    out.kPressed = kick && !this.p2Prev.k;
    out.gPressed = g && !this.p2Prev.g;
    out.throwPressed = thr && !this.p2Prev.throw;
    out.pkPressed = pkBtn && !this.p2Prev.pk;
    out.kgPressed = kgBtn && !this.p2Prev.kg;
    out.dashFwdPressed = dashFwdPressed;
    out.backstepPressed = backstepPressed;

    if (this.p2MacroQueue.length > 0) {
      const ms = this.p2MacroQueue.shift()!;
      if (ms.forward) out.forward = true;
      if (ms.back) out.back = true;
      if (ms.up) out.up = true;
      if (ms.down) out.down = true;
      if (ms.p) out.p = true;
      if (ms.k) out.k = true;
      if (ms.g) out.g = true;
      if (ms.pPressed) out.pPressed = true;
      if (ms.kPressed) out.kPressed = true;
      if (ms.gPressed) out.gPressed = true;
      if (ms.throwPressed) out.throwPressed = true;
      if (ms.pkPressed) out.pkPressed = true;
      if (ms.kgPressed) out.kgPressed = true;
      if (ms.dashFwdPressed) out.dashFwdPressed = true;
      if (ms.backstepPressed) out.backstepPressed = true;
    }

    this.p2Prev.p = p;
    this.p2Prev.k = kick;
    this.p2Prev.g = g;
    this.p2Prev.throw = thr;
    this.p2Prev.pk = pkBtn;
    this.p2Prev.kg = kgBtn;
    this.p2Prev.fwd = forward;
    this.p2Prev.back = back;

    return out;
  }

  public dispose(): void {
    if (this.visualRafId !== 0) {
      window.cancelAnimationFrame(this.visualRafId);
      this.visualRafId = 0;
    }
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    window.removeEventListener('pointermove', this.onGlobalPointerMove);
    window.removeEventListener('pointerup', this.onGlobalPointerEnd);
    window.removeEventListener('pointercancel', this.onGlobalPointerEnd);
    window.removeEventListener('touchend', this.onGlobalTouchEnd);
    window.removeEventListener('touchcancel', this.onGlobalTouchCancel);
    window.removeEventListener('resize', this.onWindowLayoutChanged);
    window.removeEventListener('gamepadconnected', this.onGamepadStatusChanged);
    window.removeEventListener('gamepaddisconnected', this.onGamepadStatusChanged);
  }
}
