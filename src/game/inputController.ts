import { createEmptyInput, type FighterInput } from './combatEngine';

export type VirtualButton = 'left' | 'right' | 'up' | 'down' | 'p' | 'k' | 'g' | 'throw';

/**
 * Unified low-latency PC Keyboard + Mobile Multi-Touch Virtual Arcade Pad controller
 * for Virtua Fighter 1's iconic 3-button (P / K / G) + D-pad layout.
 */
export class Vf1InputController {
  private keys = new Set<string>();
  private touchButtons = new Map<number, VirtualButton>();
  private activeTouchCounts: Record<VirtualButton, number> = {
    left: 0,
    right: 0,
    up: 0,
    down: 0,
    p: 0,
    k: 0,
    g: 0,
    throw: 0,
  };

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

  constructor() {
    window.addEventListener('keydown', this.onKeyDown, { passive: false });
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.keys.clear();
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

  public bindVirtualPad(container: HTMLElement): void {
    const buttons = container.querySelectorAll<HTMLElement>('[data-vbtn]');

    const updateVisual = (btnName: VirtualButton) => {
      const pressed = this.activeTouchCounts[btnName] > 0;
      buttons.forEach((el) => {
        if (el.dataset.vbtn === btnName) {
          el.classList.toggle('pressed', pressed);
        }
      });
    };

    const releasePointer = (pointerId: number) => {
      const prev = this.touchButtons.get(pointerId);
      if (prev) {
        this.touchButtons.delete(pointerId);
        this.activeTouchCounts[prev] = Math.max(0, this.activeTouchCounts[prev] - 1);
        updateVisual(prev);
      }
    };

    buttons.forEach((el) => {
      const btnName = el.dataset.vbtn as VirtualButton;
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        releasePointer(e.pointerId);
        this.touchButtons.set(e.pointerId, btnName);
        this.activeTouchCounts[btnName]++;
        updateVisual(btnName);
      });
      el.addEventListener('pointerup', (e) => {
        e.preventDefault();
        releasePointer(e.pointerId);
      });
      el.addEventListener('pointercancel', (e) => {
        releasePointer(e.pointerId);
      });
    });
  }

  private clearTouchState(): void {
    this.touchButtons.clear();
    for (const k of Object.keys(this.activeTouchCounts) as VirtualButton[]) {
      this.activeTouchCounts[k] = 0;
    }
  }

  /**
   * Sample 1P input relative to whether 1P is currently facing right (+X on screen) or left (-X).
   * Pass `facingRight = (p2.x >= p1.x)` so "Forward" always feels natural like real VF1!
   */
  public sampleP1(facingRight: boolean): FighterInput {
    const k = this.keys;
    const t = this.activeTouchCounts;
    const allowArrows = !this.local2p;

    const rawLeft = k.has('KeyA') || (allowArrows && k.has('ArrowLeft')) || t.left > 0;
    const rawRight = k.has('KeyD') || (allowArrows && k.has('ArrowRight')) || t.right > 0;
    const up = k.has('KeyW') || (allowArrows && k.has('ArrowUp')) || t.up > 0;
    const down = k.has('KeyS') || (allowArrows && k.has('ArrowDown')) || t.down > 0;

    const p = k.has('KeyJ') || k.has('KeyZ') || t.p > 0;
    const kick = k.has('KeyK') || k.has('KeyX') || t.k > 0;
    const g = k.has('KeyL') || k.has('KeyC') || t.g > 0;
    const thr = k.has('KeyU') || k.has('Space') || t.throw > 0 || (p && g);
    const pkBtn = k.has('KeyI') || (p && kick);
    const kgBtn = k.has('KeyO') || (kick && g);

    const forward = facingRight ? rawRight : rawLeft;
    const back = facingRight ? rawLeft : rawRight;

    const now = performance.now();
    const fwdEdge = forward && !this.p1Prev.fwd;
    const backEdge = back && !this.p1Prev.back;

    let dashFwdPressed = false;
    if (fwdEdge) {
      if (now - this.p1LastFwdTap < 240) dashFwdPressed = true;
      this.p1LastFwdTap = now;
    }
    let backstepPressed = false;
    if (backEdge) {
      if (now - this.p1LastBackTap < 240) backstepPressed = true;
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

    return out;
  }

  /**
   * Sample local 2P keyboard input (Arrows + Numpad 1/2/3/0 or N/M/,/.).
   */
  public sampleP2(facingRight: boolean): FighterInput {
    const k = this.keys;
    const rawLeft = k.has('ArrowLeft');
    const rawRight = k.has('ArrowRight');
    const up = k.has('ArrowUp');
    const down = k.has('ArrowDown');

    const p = k.has('Numpad1') || k.has('KeyN');
    const kick = k.has('Numpad2') || k.has('KeyM');
    const g = k.has('Numpad3') || k.has('Comma');
    const thr = k.has('Numpad0') || k.has('Period') || (p && g);
    const pkBtn = k.has('Numpad4') || (p && kick);
    const kgBtn = k.has('Numpad5') || (kick && g);

    const forward = facingRight ? rawRight : rawLeft;
    const back = facingRight ? rawLeft : rawRight;

    const now = performance.now();
    let dashFwdPressed = false;
    if (forward && !this.p2Prev.fwd) {
      if (now - this.p2LastFwdTap < 240) dashFwdPressed = true;
      this.p2LastFwdTap = now;
    }
    let backstepPressed = false;
    if (back && !this.p2Prev.back) {
      if (now - this.p2LastBackTap < 240) backstepPressed = true;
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
  }
}
