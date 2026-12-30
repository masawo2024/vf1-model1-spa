/**
 * 1:1 NEC V60 ROM Name Entry Controller (epr-16080.4 + 81.5 @ 0xFE3782..0xFE38E2 & 0xFF77B4..0xFF7C04).
 *
 * Authentic 1993 Sega Model 1 Virtua Fighter 1 behavior:
 *   - Triggers after Arcade Mode Clear / Ending whenever the player's clear time beats 18th place (`40F800 + 17*10`).
 *   - Plays V60 BGM #11 (`#AE100B`, Name Entry).
 *   - 32-entry rotating character wheel (`0xFD2622`):
 *       [0] = BS, [1] = END, [2..27] = A..Z, [28] = '.', [29] = ' ', [30] = '!', [31] = '?'.
 *   - Starts on index 2 ('A') with 30-second countdown (`#708` = 1800 frames @ 60Hz).
 *   - Entering the 3rd character auto-advances the wheel to [1] (END) and restricts cursor movement to BS / END (0xFF79EB..FF7A5A).
 *   - Applies exact V60 profanity filter (`0xFF7BC8` / `0xFD24B4`: SEX / XXX / XX  / X X -> SAX / REX / SET / HEX).
 *   - After confirmation, displays the 6-row Ranking page containing the new record for 5.0 seconds (`#12C` = 300 frames, skippable).
 */
import { V60_NAME_ENTRY_CHARSET, type RomNameEntryRenderState } from '../model1/romFontRenderer';

export interface RankingQualifyRecord {
  name: string;
  fighter: string;
  timeMs: number;
  stagesCleared: number;
  isPlayer?: boolean;
}

export type NameEntryPhase = 'inactive' | 'entry' | 'post_ranking';

const V60_PROFANITY_BANNED = ['SEX', 'XXX', 'XX ', 'X X'] as const;
const V60_PROFANITY_REPLACEMENTS = ['SAX', 'REX', 'SET', 'HEX'] as const;

export function sanitizeV60NameEntry(raw3: string, seed = 0): string {
  const padded = raw3.toUpperCase().padEnd(3, ' ').slice(0, 3);
  for (const banned of V60_PROFANITY_BANNED) {
    if (padded === banned) {
      return V60_PROFANITY_REPLACEMENTS[Math.abs(seed) % V60_PROFANITY_REPLACEMENTS.length];
    }
  }
  return padded;
}

/** Exact V60 0xFE3782..0xFE379E Top-18 qualification check & insertion rank index (0..17, or -1 if unqualified). */
export function computeRankingInsertionIndex(
  records: readonly RankingQualifyRecord[],
  timeMs: number,
  stagesCleared: number
): number {
  const cleanMs = Math.max(1000, Math.round(timeMs));
  const sorted = [...records]
    .sort((a, b) => (b.stagesCleared - a.stagesCleared) || (a.timeMs - b.timeMs))
    .slice(0, 18);
  for (let i = 0; i < sorted.length; i++) {
    const r = sorted[i];
    if (stagesCleared > r.stagesCleared || (stagesCleared === r.stagesCleared && cleanMs <= r.timeMs)) {
      return i;
    }
  }
  return sorted.length < 18 ? sorted.length : -1;
}

export class Vf1NameEntryController {
  public phase: NameEntryPhase = 'inactive';
  public rankIdx = 0; // 0..17
  public pageIdx = 0; // 0..2
  public fighter = 'AKIRA';
  public timeMs = 0;
  public timeStr = `00'00"00`;
  public stagesCleared = 8;
  public chars: [string, string, string] = [' ', ' ', ' '];
  public cursorPos = 0; // 0, 1, 2, or 3 (3 = all entered, choosing BS/END)
  public wheelIdx = 2;  // 0xFF77BC: starts at #2 ('A')
  public wheelVisualIdx = 2.0;
  public timerFrames = 30 * 60; // 30 seconds (#708)
  public postRankingFrames = 0; // 5.0 seconds (#12C @ 60Hz = 300)
  public frame = 0;
  public committedName = '';

  public get active(): boolean {
    return this.phase !== 'inactive';
  }

  public start(
    rankIdx: number,
    fighter: string,
    timeMs: number,
    timeStr: string,
    stagesCleared: number
  ): void {
    this.phase = 'entry';
    this.rankIdx = Math.max(0, Math.min(17, rankIdx));
    this.pageIdx = Math.floor(this.rankIdx / 6);
    this.fighter = fighter.toUpperCase();
    this.timeMs = Math.max(1000, Math.round(timeMs));
    this.timeStr = timeStr;
    this.stagesCleared = stagesCleared;
    this.chars = [' ', ' ', ' '];
    this.cursorPos = 0;
    this.wheelIdx = 2; // 'A'
    this.wheelVisualIdx = 2.0;
    this.timerFrames = 30 * 60;
    this.postRankingFrames = 0;
    this.frame = 0;
    this.committedName = '';
  }

  public stop(): void {
    this.phase = 'inactive';
    this.postRankingFrames = 0;
  }

  /** Spin the 32-slot V60 character wheel left (-1) or right (+1), obeying 0xFF7A33..0xFF7A5A BS/END lock when 3 chars entered. */
  public moveWheel(delta: number): void {
    if (this.phase !== 'entry' || delta === 0) return;
    const n = V60_NAME_ENTRY_CHARSET.length;
    if (this.cursorPos >= 3) {
      // Exact V60 0xFF7A33..0xFF7A5A: once 3 letters are filled, toggle strictly between 0 (BS) and 1 (END)
      this.wheelIdx = this.wheelIdx === 1 ? 0 : 1;
      return;
    }
    this.wheelIdx = (((this.wheelIdx + Math.sign(delta)) % n) + n) % n;
  }

  /** Jump directly to a specific wheel index (e.g. from mouse/touch click). */
  public selectWheelIndex(idx: number): void {
    if (this.phase !== 'entry') return;
    const n = V60_NAME_ENTRY_CHARSET.length;
    const wrapped = ((idx % n) + n) % n;
    if (this.cursorPos >= 3 && wrapped >= 2) {
      this.wheelIdx = 1;
      return;
    }
    this.wheelIdx = wrapped;
  }

  /** Quick backspace shortcut (keyboard Backspace or touch BS button). */
  public backspace(): boolean {
    if (this.phase !== 'entry' || this.cursorPos <= 0) return false;
    this.cursorPos--;
    this.chars[this.cursorPos] = ' ';
    if (this.wheelIdx === 0 || this.wheelIdx === 1) {
      this.wheelIdx = 2; // restore to 'A' for fluid re-entry
    }
    return true;
  }

  /** Direct character entry shortcut (physical keyboard A-Z, '.', ' ', '!', '?'). */
  public typeChar(rawChar: string): 'char' | 'noop' {
    if (this.phase !== 'entry' || this.cursorPos >= 3) return 'noop';
    const up = rawChar.toUpperCase();
    const idx = V60_NAME_ENTRY_CHARSET.indexOf(up);
    if (idx < 2) return 'noop';
    this.wheelIdx = idx;
    this.chars[this.cursorPos] = up;
    this.cursorPos++;
    if (this.cursorPos >= 3) {
      this.wheelIdx = 1; // auto-jump to END (0xFF79EB)
    }
    return 'char';
  }

  /** Press P / K / G / Enter / OK on the currently highlighted wheel item (0xFF7943..0xFF7A5A). */
  public confirm(): 'bs' | 'char' | 'committed' | 'skip_ranking' | 'noop' {
    if (this.phase === 'post_ranking') {
      // Allow skip after 0.6s (36f) so players don't accidentally skip on the confirm double-tap
      if (this.postRankingFrames <= 300 - 36) {
        this.stop();
        return 'skip_ranking';
      }
      return 'noop';
    }
    if (this.phase !== 'entry') return 'noop';

    if (this.wheelIdx === 0) {
      // BS (0xFF7979..0xFF79A8)
      if (this.cursorPos > 0) {
        this.cursorPos--;
        this.chars[this.cursorPos] = ' ';
        return 'bs';
      }
      return 'noop';
    }
    if (this.wheelIdx === 1) {
      // END (0xFF7943..0xFF7976)
      this.commitEntry();
      return 'committed';
    }
    // Regular character [2..31] (0xFF79AB..0xFF79F3)
    if (this.cursorPos < 3) {
      this.chars[this.cursorPos] = V60_NAME_ENTRY_CHARSET[this.wheelIdx];
      this.cursorPos++;
      if (this.cursorPos >= 3) {
        this.wheelIdx = 1; // Exact V60 0xFF79EB: auto-select END!
      }
      return 'char';
    }
    return 'noop';
  }

  /** Finalize name (with exact V60 profanity filter) and enter 5-second Post-Entry Ranking reveal. */
  public commitEntry(): string {
    const raw = this.chars.join('');
    const nonBlank = raw.trim().length > 0;
    const base = nonBlank ? raw : 'YOU';
    this.committedName = sanitizeV60NameEntry(base, this.frame + this.timeMs);
    this.phase = 'post_ranking';
    this.postRankingFrames = 300; // Exact V60 0xFE383D (#12C = 300f @ 60Hz = 5.0s)
    return this.committedName;
  }

  /** Step 60Hz simulation. Returns `'timeout_committed'` when timer hits 0, `'finished'` when post-ranking ends. */
  public step(): 'none' | 'timeout_committed' | 'finished' {
    if (this.phase === 'inactive') return 'none';
    this.frame++;

    if (this.phase === 'entry') {
      // Smoothly interpolate visual wheel position along shortest circular arc
      const n = V60_NAME_ENTRY_CHARSET.length;
      let diff = this.wheelIdx - this.wheelVisualIdx;
      while (diff > n * 0.5) diff -= n;
      while (diff < -n * 0.5) diff += n;
      if (Math.abs(diff) < 0.02) {
        this.wheelVisualIdx = this.wheelIdx;
      } else {
        this.wheelVisualIdx = (((this.wheelVisualIdx + diff * 0.28) % n) + n) % n;
      }

      if (this.timerFrames > 0) {
        this.timerFrames--;
      } else {
        // If user hasn't typed anything yet when timer expires, include the highlighted char if valid
        if (this.cursorPos === 0 && this.wheelIdx >= 2) {
          this.chars[0] = V60_NAME_ENTRY_CHARSET[this.wheelIdx];
        }
        this.commitEntry();
        return 'timeout_committed';
      }
      return 'none';
    }

    if (this.phase === 'post_ranking') {
      if (this.postRankingFrames > 0) {
        this.postRankingFrames--;
        return 'none';
      }
      this.stop();
      return 'finished';
    }

    return 'none';
  }

  public getRenderState(): RomNameEntryRenderState {
    return {
      rank: this.rankIdx + 1,
      chars: this.chars,
      cursorPos: this.cursorPos,
      wheelIdx: this.wheelIdx,
      wheelVisualIdx: this.wheelVisualIdx,
      timerSec: Math.ceil(this.timerFrames / 60),
      frame: this.frame,
      timeStr: this.timeStr,
      fighter: this.fighter,
    };
  }
}
