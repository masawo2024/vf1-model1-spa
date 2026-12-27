import { createEmptyInput, type FighterInput } from './combatEngine';

export type VirtualButton = 'left' | 'right' | 'up' | 'down' | 'p' | 'k' | 'g' | 'throw';
type ActionButton = 'p' | 'k' | 'g' | 'throw';

/**
 * Unified low-latency PC Keyboard + W3C Gamepad (Xbox / Android / iOS MFi / PlayStation / Generic)
 * + Multi-Touch Sega Astro City 8-Way Arcade Stick & 3-Button Pad for Virtua Fighter 1.
 */
// V60 FEAA36 @ feaab6 (epr-16080/16081): tight double-tap dash flag = #7 frames @ 30Hz (233ms; outer window #C = 12 frames)
const V60_DASH_WINDOW_MS = 233;
const GAMEPAD_STICK_DEADZONE = 0.28;
const GAMEPAD_TRIGGER_THRESHOLD = 0.35;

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
  anyButton: boolean;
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

/**
 * Decode a W3C Gamepad (PC Xbox XInput, Android Bluetooth/USB, iOS MFi/Xbox/DualSense)
 * into Virtua Fighter 1 directional + P/K/G/macro states.
 *
 * Standard VF1 Arcade Mapping (matches Sega Saturn / Xbox VF layout):
 *   - Left Stick / D-Pad / Android HAT axis -> 8-way lever
 *   - X (btn 2) = P (Punch)
 *   - B (btn 1) or Y (btn 3) = K (Kick)
 *   - A (btn 0) or LB (btn 4) = G (Guard)
 *   - RB (btn 5) = P+G (Throw)
 *   - RT (btn 7) = P+K
 *   - LT (btn 6) = K+G
 *   - Start / Menu (btn 9) = Pause / Rematch / Exit Demo
 */
export function readGamepadState(gp: GamepadLike | null | undefined): GamepadPollSnapshot {
  if (!gp || !gp.connected) {
    return {
      left: false, right: false, up: false, down: false,
      p: false, k: false, g: false, thr: false, pk: false, kg: false,
      start: false, select: false, anyButton: false,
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

  const btnA = isGpBtnPressed(btns, 0, 0.5);
  const btnB = isGpBtnPressed(btns, 1, 0.5);
  const btnX = isGpBtnPressed(btns, 2, 0.5);
  const btnY = isGpBtnPressed(btns, 3, 0.5);
  const btnLB = isGpBtnPressed(btns, 4, 0.5);
  const btnRB = isGpBtnPressed(btns, 5, 0.5);
  const btnLT = isGpBtnPressed(btns, 6, GAMEPAD_TRIGGER_THRESHOLD);
  const btnRT = isGpBtnPressed(btns, 7, GAMEPAD_TRIGGER_THRESHOLD);
  const select = isGpBtnPressed(btns, 8, 0.5);
  const start = isGpBtnPressed(btns, 9, 0.5);

  const p = btnX;
  const k = btnB || btnY;
  const g = btnA || btnLB;
  const thr = btnRB || (p && g);
  const pk = btnRT || (p && k);
  const kg = btnLT || (k && g);
  const anyButton = btnA || btnB || btnX || btnY || btnLB || btnRB || btnLT || btnRT || start || select;

  return { left, right, up, down, p, k, g, thr, pk, kg, start, select, anyButton };
}

export class Vf1InputController {
  private keys = new Set<string>();

  // 8-way Astro City Joystick state (independent pointerId from action buttons!)
  private stickPointerId: number | null = null;
  private stickDirs = { left: false, right: false, up: false, down: false };
  private stickBallEl: HTMLElement | null = null;
  private stickShaftEl: HTMLElement | null = null;
  private stickGateEl: HTMLElement | null = null;
  private stickDirDots: NodeListOf<HTMLElement> | null = null;

  // Multi-touch Action Button state (tracks unlimited simultaneous fingers + thumb straddling!)
  private actionPointers = new Map<number, { x: number; y: number }>();
  private actionButtonsEl: HTMLElement[] = [];
  private activeActions: Record<ActionButton, boolean> = {
    p: false,
    k: false,
    g: false,
    throw: false,
  };
  // Visual hold timers (frames @ 60Hz) so 1-frame auto-test taps are clearly visible on the Astro City pad
  private extBtnHold: Record<ActionButton, number> = { p: 0, k: 0, g: 0, throw: 0 };
  private extDirHoldFrames = 0;
  private extLastDir = { dx: 0, dy: 0, tag: '' };

  // Pause gameplay touch input while user is dragging/resizing virtual pad layout
  private editMode = false;

  // Edge-detection & double-tap dash buffers per player
  private p1Prev = { p: false, k: false, g: false, throw: false, pk: false, kg: false, fwd: false, back: false };
  private p2Prev = { p: false, k: false, g: false, throw: false, pk: false, kg: false, fwd: false, back: false };
  private p1LastFwdTap = 0;
  private p1LastBackTap = 0;
  private p2LastFwdTap = 0;
  private p2LastBackTap = 0;

  private p1Out: FighterInput = createEmptyInput();
  private p2Out: FighterInput = createEmptyInput();

  private enabled = false;
  private local2p = false;
  private rematchCallback: (() => void) | null = null;
  private pauseCallback: (() => void) | null = null;
  private gamepadChangeCallback: ((count: number, label: string) => void) | null = null;
  private gamepadAnyPressCallback: (() => void) | null = null;
  private prevGpStart = false;
  private prevGpAny = false;
  private lastGpCount = -1;
  private lastGpLabel = '';

  constructor() {
    window.addEventListener('keydown', this.onKeyDown, { passive: false });
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    window.addEventListener('pointermove', this.onGlobalPointerMove, { passive: false });
    window.addEventListener('pointerup', this.onGlobalPointerEnd);
    window.addEventListener('pointercancel', this.onGlobalPointerEnd);
    window.addEventListener('gamepadconnected', this.onGamepadStatusChanged);
    window.addEventListener('gamepaddisconnected', this.onGamepadStatusChanged);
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

  private getConnectedGamepads(): GamepadLike[] {
    if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') return [];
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
    const pads = this.getConnectedGamepads();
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
   * Poll gamepad system buttons (Start/Menu -> Pause/Rematch/Exit Demo, Any button -> Audio Unlock/Exit Demo)
   * even while paused, in Attract Demo, or on Match End screen!
   */
  public pollGamepadSystem(): { startPressed: boolean; anyPressed: boolean; count: number } {
    const pads = this.getConnectedGamepads();
    const count = pads.length;
    if (count !== this.lastGpCount) {
      this.refreshGamepadStatus();
    }
    let startDown = false;
    let anyDown = false;
    for (const gp of pads) {
      const s = readGamepadState(gp);
      if (s.start) startDown = true;
      if (s.anyButton) anyDown = true;
    }
    const startPressed = startDown && !this.prevGpStart;
    const anyPressed = anyDown && !this.prevGpAny;
    this.prevGpStart = startDown;
    this.prevGpAny = anyDown;

    if (anyPressed && this.gamepadAnyPressCallback) {
      this.gamepadAnyPressCallback();
    }
    if (startPressed && this.enabled) {
      if (this.rematchCallback) this.rematchCallback();
      if (this.pauseCallback) this.pauseCallback();
    }
    return { startPressed, anyPressed, count };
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
    this.stickDirDots = container.querySelectorAll<HTMLElement>('[data-stick-dir]');

    const btnZones = container.querySelectorAll<HTMLElement>('[data-vpad-btn-zone]');
    this.actionButtonsEl = Array.from(container.querySelectorAll<HTMLElement>('[data-vbtn]'));

    if (stickZone) {
      stickZone.addEventListener(
        'pointerdown',
        (e) => {
          if (this.editMode) return;
          if ((e.target as HTMLElement)?.closest('.vpad-resize-handle')) return;
          e.preventDefault();
          if (this.stickPointerId !== null) return;
          this.stickPointerId = e.pointerId;
          this.updateStickFromPoint(e.clientX, e.clientY);
        },
        { passive: false }
      );
    }

    // Bind every individual button widget to the shared multi-touch action pointer map
    // so simultaneous G+P / P+K / K+G presses work seamlessly no matter how buttons are arranged!
    btnZones.forEach((zone) => {
      zone.addEventListener(
        'pointerdown',
        (e) => {
          if (this.editMode) return;
          if ((e.target as HTMLElement)?.closest('.vpad-resize-handle')) return;
          e.preventDefault();
          this.actionPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
          this.recomputeActionButtons();
        },
        { passive: false }
      );
    });
  }

  private onGlobalPointerMove = (e: PointerEvent): void => {
    if (this.editMode) return;
    if (this.stickPointerId === e.pointerId) {
      e.preventDefault();
      this.updateStickFromPoint(e.clientX, e.clientY);
      return;
    }
    if (this.actionPointers.has(e.pointerId)) {
      e.preventDefault();
      this.actionPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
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

  private updateStickFromPoint(clientX: number, clientY: number): void {
    const gate = this.stickGateEl;
    if (!gate) return;
    const rect = gate.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const radius = Math.max(24, rect.width * 0.5);
    // Account for CSS transform scale when converting visual displacement to unscaled local pixels
    const scaleX = rect.width / Math.max(1, gate.offsetWidth);
    const maxTravelScreen = radius * 0.72;

    const rawDx = clientX - cx;
    const rawDy = clientY - cy;
    const dist = Math.hypot(rawDx, rawDy);
    const clampedDist = Math.min(dist, maxTravelScreen);
    const nx = dist > 0.001 ? rawDx / dist : 0;
    const ny = dist > 0.001 ? rawDy / dist : 0;

    // Move Sanwa ball-top & tilt metallic chrome shaft smoothly in local coordinates
    const localDx = (nx * clampedDist) / Math.max(0.25, scaleX);
    const localDy = (ny * clampedDist) / Math.max(0.25, scaleX);
    if (this.stickBallEl) {
      this.stickBallEl.classList.add('active');
      this.stickBallEl.style.transform = `translate(calc(-50% + ${localDx.toFixed(1)}px), calc(-50% + ${localDy.toFixed(1)}px))`;
    }
    if (this.stickShaftEl) {
      const shaftLen = Math.hypot(localDx, localDy);
      const shaftDeg = (Math.atan2(localDy, localDx) * 180) / Math.PI;
      this.stickShaftEl.style.width = `${shaftLen.toFixed(1)}px`;
      this.stickShaftEl.style.transform = `translateY(-50%) rotate(${shaftDeg.toFixed(1)}deg)`;
      this.stickShaftEl.style.opacity = shaftLen > 2 ? '1' : '0';
    }

    // Crisp 8-way arcade gate decoding (deadzone = 19% of max travel, 45° equal octants)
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

    if (this.stickDirDots) {
      this.stickDirDots.forEach((dot) => {
        dot.classList.toggle('lit', dot.dataset.stickDir === activeDirTag);
      });
    }
  }

  private resetStickVisual(): void {
    this.stickDirs.left = false;
    this.stickDirs.right = false;
    this.stickDirs.up = false;
    this.stickDirs.down = false;
    if (this.stickBallEl) {
      this.stickBallEl.classList.remove('active');
      this.stickBallEl.style.transform = 'translate(-50%, -50%)';
    }
    if (this.stickShaftEl) {
      this.stickShaftEl.style.width = '0px';
      this.stickShaftEl.style.opacity = '0';
    }
    if (this.stickDirDots) {
      this.stickDirDots.forEach((dot) => dot.classList.remove('lit'));
    }
  }

  /**
   * Evaluate ALL active right-hand touch points against every button's live bounding box.
   * Generous hit padding (+8px) allows both multi-finger chords (G+P, P+K, K+G) and single-thumb straddling!
   */
  private recomputeActionButtons(): void {
    const next: Record<ActionButton, boolean> = { p: false, k: false, g: false, throw: false };

    if (this.actionPointers.size > 0) {
      const btnRects = this.actionButtonsEl.map((el) => ({
        el,
        name: el.dataset.vbtn as ActionButton,
        rect: el.getBoundingClientRect(),
        isRound: el.classList.contains('round'),
      }));

      for (const pt of this.actionPointers.values()) {
        for (const b of btnRects) {
          if (b.isRound) {
            const cx = b.rect.left + b.rect.width * 0.5;
            const cy = b.rect.top + b.rect.height * 0.5;
            const r = Math.max(b.rect.width, b.rect.height) * 0.5 + 8;
            const d2 = (pt.x - cx) * (pt.x - cx) + (pt.y - cy) * (pt.y - cy);
            if (d2 <= r * r) {
              next[b.name] = true;
            }
          } else {
            const pad = 4;
            if (
              pt.x >= b.rect.left - pad &&
              pt.x <= b.rect.right + pad &&
              pt.y >= b.rect.top - pad &&
              pt.y <= b.rect.bottom + pad
            ) {
              next[b.name] = true;
            }
          }
        }
      }
    }

    this.activeActions = next;
    for (const el of this.actionButtonsEl) {
      const name = el.dataset.vbtn as ActionButton;
      el.classList.toggle('pressed', !!next[name]);
    }
  }

  private clearTouchState(): void {
    this.stickPointerId = null;
    this.resetStickVisual();
    this.actionPointers.clear();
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

    const gate = this.stickGateEl;
    if (gate) {
      const localRadius = Math.max(24, (gate.offsetWidth || 120) * 0.5);
      const travel = localRadius * 0.68;
      const mag = Math.hypot(dx, dy);
      const localDx = mag > 0 ? (dx / mag) * travel : 0;
      const localDy = mag > 0 ? (dy / mag) * travel : 0;
      if (this.stickBallEl) {
        this.stickBallEl.classList.toggle('active', mag > 0);
        this.stickBallEl.style.transform =
          mag > 0
            ? `translate(calc(-50% + ${localDx.toFixed(1)}px), calc(-50% + ${localDy.toFixed(1)}px))`
            : 'translate(-50%, -50%)';
      }
      if (this.stickShaftEl) {
        const shaftLen = Math.hypot(localDx, localDy);
        const shaftDeg = (Math.atan2(localDy, localDx) * 180) / Math.PI;
        this.stickShaftEl.style.width = `${shaftLen.toFixed(1)}px`;
        this.stickShaftEl.style.transform = `translateY(-50%) rotate(${shaftDeg.toFixed(1)}deg)`;
        this.stickShaftEl.style.opacity = shaftLen > 2 ? '1' : '0';
      }
      if (this.stickDirDots) {
        this.stickDirDots.forEach((dot) => {
          dot.classList.toggle('lit', dirTag !== '' && dot.dataset.stickDir === dirTag);
        });
      }
    }

    const pOn = inp.p || inp.pPressed;
    const kOn = inp.k || inp.kPressed;
    const gOn = inp.g || inp.gPressed;
    const thrOn = inp.throwPressed || (pOn && gOn);

    // 6-frame visual persistence (~100ms) so single-frame auto-inputs flash visibly on the buttons
    const HOLD = 6;
    this.extBtnHold.p = pOn ? HOLD : Math.max(0, this.extBtnHold.p - 1);
    this.extBtnHold.k = kOn ? HOLD : Math.max(0, this.extBtnHold.k - 1);
    this.extBtnHold.g = gOn ? HOLD : Math.max(0, this.extBtnHold.g - 1);
    this.extBtnHold.throw = thrOn ? HOLD : Math.max(0, this.extBtnHold.throw - 1);

    for (const el of this.actionButtonsEl) {
      const name = el.dataset.vbtn as ActionButton;
      el.classList.toggle('pressed', this.extBtnHold[name] > 0);
    }
  }

  /** Clear visual overlay on Virtual Pad when returning from auto-test to manual control. */
  public resetExternalPadState(): void {
    this.extBtnHold = { p: 0, k: 0, g: 0, throw: 0 };
    this.extDirHoldFrames = 0;
    this.resetStickVisual();
    for (const el of this.actionButtonsEl) {
      const name = el.dataset.vbtn as ActionButton;
      el.classList.toggle('pressed', !!this.activeActions[name]);
    }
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
    const gp1 = readGamepadState(pads[0]);

    const rawLeft = k.has('KeyA') || (allowArrows && k.has('ArrowLeft')) || sd.left || gp1.left;
    const rawRight = k.has('KeyD') || (allowArrows && k.has('ArrowRight')) || sd.right || gp1.right;
    const up = k.has('KeyW') || (allowArrows && k.has('ArrowUp')) || sd.up || gp1.up;
    const down = k.has('KeyS') || (allowArrows && k.has('ArrowDown')) || sd.down || gp1.down;

    const p = k.has('KeyJ') || k.has('KeyX') || act.p || gp1.p;
    const kick = k.has('KeyK') || k.has('KeyC') || act.k || gp1.k;
    const g = k.has('KeyL') || k.has('KeyZ') || act.g || gp1.g;
    const thr = k.has('KeyU') || k.has('Space') || act.throw || gp1.thr || (p && g);
    const pkBtn = k.has('KeyI') || gp1.pk || (p && kick);
    const kgBtn = k.has('KeyO') || gp1.kg || (kick && g);

    const forward = facingRight ? rawRight : rawLeft;
    const back = facingRight ? rawLeft : rawRight;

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

    this.p1Prev.p = p;
    this.p1Prev.k = kick;
    this.p1Prev.g = g;
    this.p1Prev.throw = thr;
    this.p1Prev.pk = pkBtn;
    this.p1Prev.kg = kgBtn;
    this.p1Prev.fwd = forward;
    this.p1Prev.back = back;

    // Mirror PC keyboard inputs onto the Astro City virtual stick & action buttons live
    // (skip when user is actively touching the virtual stick/buttons directly)
    if (this.stickPointerId === null && this.actionPointers.size === 0 && !this.editMode) {
      this.renderKeyboardPadState(rawLeft, rawRight, up, down, p, kick, g, thr);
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
    thr: boolean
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

    const gate = this.stickGateEl;
    if (gate) {
      const localRadius = Math.max(24, (gate.offsetWidth || 120) * 0.5);
      const travel = localRadius * 0.68;
      const mag = Math.hypot(dx, dy);
      const localDx = mag > 0 ? (dx / mag) * travel : 0;
      const localDy = mag > 0 ? (dy / mag) * travel : 0;
      if (this.stickBallEl) {
        this.stickBallEl.classList.toggle('active', mag > 0);
        this.stickBallEl.style.transform =
          mag > 0
            ? `translate(calc(-50% + ${localDx.toFixed(1)}px), calc(-50% + ${localDy.toFixed(1)}px))`
            : 'translate(-50%, -50%)';
      }
      if (this.stickShaftEl) {
        const shaftLen = Math.hypot(localDx, localDy);
        const shaftDeg = (Math.atan2(localDy, localDx) * 180) / Math.PI;
        this.stickShaftEl.style.width = `${shaftLen.toFixed(1)}px`;
        this.stickShaftEl.style.transform = `translateY(-50%) rotate(${shaftDeg.toFixed(1)}deg)`;
        this.stickShaftEl.style.opacity = shaftLen > 2 ? '1' : '0';
      }
      if (this.stickDirDots) {
        this.stickDirDots.forEach((dot) => {
          dot.classList.toggle('lit', dirTag !== '' && dot.dataset.stickDir === dirTag);
        });
      }
    }

    const kbBtn: Record<ActionButton, boolean> = { p, k, g, throw: thr };
    for (const el of this.actionButtonsEl) {
      const name = el.dataset.vbtn as ActionButton;
      el.classList.toggle('pressed', !!kbBtn[name]);
    }
  }

  /**
   * Sample local 2P input (2nd connected Gamepad OR Keyboard Arrows + Numpad 1/2/3/0 or N/M/,/.).
   */
  public sampleP2(facingRight: boolean): FighterInput {
    const k = this.keys;
    const pads = this.getConnectedGamepads();
    const gp2 = readGamepadState(pads[1]);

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
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    window.removeEventListener('pointermove', this.onGlobalPointerMove);
    window.removeEventListener('pointerup', this.onGlobalPointerEnd);
    window.removeEventListener('pointercancel', this.onGlobalPointerEnd);
    window.removeEventListener('gamepadconnected', this.onGamepadStatusChanged);
    window.removeEventListener('gamepaddisconnected', this.onGamepadStatusChanged);
  }
}
