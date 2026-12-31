import { createEmptyInput, type CpuDifficulty, type FighterInput, type FighterState, type Vf1CombatEngine } from './combatEngine';
import {
  FIGHTER_CMD_THROWS,
  getFighterMoveLabel,
  getFighterMoveTiming,
  hasFighterLowDown,
  hasFighterLowKG,
  hasFighterSomersault,
  type MoveId,
} from './moves';
import type { ThrowSlotId } from './combatPose';

export type LeverDir = 'N' | 'F' | 'B' | 'U' | 'D' | 'UF' | 'UB' | 'DF' | 'DB';

export interface AutoInputStep {
  /** Number of 60Hz frames to hold this lever/button state */
  frames: number;
  dir: LeverDir;
  p?: boolean;
  k?: boolean;
  g?: boolean;
  /** Rising edge triggers fired on frame 0 of this step */
  pTap?: boolean;
  kTap?: boolean;
  gTap?: boolean;
  dashFwd?: boolean;
}

export interface MoveTestCase {
  id: string;
  name: string;
  command: string;
  /** Exact moveId chain expected to execute in order */
  expectedSeq: MoveId[];
  /** If true, also require entering synchronized ROM throw_exec state */
  expectThrowExec?: boolean;
  /** Optional exact throw slot required when expectThrowExec is true */
  expectThrowSlot?: ThrowSlotId;
  /** If true, verify that this input must NOT trigger a throw (e.g. Akira neutral P+G!) */
  expectNoThrow?: boolean;
  /** If true, verify that the down attack physically CONNECTS against the 4-second downed opponent! */
  expectDownHit?: boolean;
  /** Arena setup before running auto test */
  setup: 'close' | 'mid' | 'downed' | 'guarding';
  /** Real lever+button frame script fed into combatEngine.step() */
  buildSteps: (fighterId: string) => AutoInputStep[];
}

export interface MoveTestResult {
  auto: 'idle' | 'running' | 'pass' | 'fail';
  manual: boolean;
  detail: string;
}

export function formatInputGlyphs(inp: FighterInput, facingRight: boolean): { arrow: string; buttons: string[] } {
  const left = facingRight ? inp.back : inp.forward;
  const right = facingRight ? inp.forward : inp.back;
  let arrow = '●';
  if (inp.up && left) arrow = '↖';
  else if (inp.up && right) arrow = '↗';
  else if (inp.down && left) arrow = '↙';
  else if (inp.down && right) arrow = '↘';
  else if (inp.up) arrow = '↑';
  else if (inp.down) arrow = '↓';
  else if (left) arrow = '←';
  else if (right) arrow = '→';

  const buttons: string[] = [];
  if (inp.p || inp.pPressed) buttons.push('P');
  if (inp.k || inp.kPressed) buttons.push('K');
  if (inp.g || inp.gPressed) buttons.push('G');
  if (inp.throwPressed && !(inp.p && inp.g)) buttons.push('P+G');
  return { arrow, buttons };
}

function applyDir(out: FighterInput, dir: LeverDir): void {
  out.forward = dir === 'F' || dir === 'UF' || dir === 'DF';
  out.back = dir === 'B' || dir === 'UB' || dir === 'DB';
  out.up = dir === 'U' || dir === 'UF' || dir === 'UB';
  out.down = dir === 'D' || dir === 'DF' || dir === 'DB';
}

/**
 * Build the complete V60 ROM-accurate Move & Combo verification suite for any of the 9 VF1 fighters!
 */
export function getFighterMoveTestCases(fighterId: string): MoveTestCase[] {
  const base = fighterId.replace(/-2p$/, '');
  const key = base.startsWith('akira') ? 'akira' : base;
  const t = (m: MoveId) => getFighterMoveTiming(key, m).chain60;
  const lbl = (m: MoveId) => getFighterMoveLabel(key, m);
  const cases: MoveTestCase[] = [];

  // 1. P-P (All 9 fighters)
  cases.push({
    id: 'pp',
    name: '2連パンチ (P-P)',
    command: 'P → P',
    expectedSeq: ['p1', 'p2'],
    setup: 'close',
    buildSteps: () => [
      { frames: 1, dir: 'N', p: true, pTap: true },
      { frames: Math.max(4, t('p1') - 3), dir: 'N' },
      { frames: 1, dir: 'N', p: true, pTap: true },
      { frames: 26, dir: 'N' },
    ],
  });

  // 2. P-K (All 9 fighters)
  cases.push({
    id: 'pk',
    name: 'ワンツーキック (P-K)',
    command: 'P → K',
    expectedSeq: ['p1', 'pk'],
    setup: 'close',
    buildSteps: () => [
      { frames: 1, dir: 'N', p: true, pTap: true },
      { frames: Math.max(4, t('p1') - 3), dir: 'N' },
      { frames: 1, dir: 'N', k: true, kTap: true },
      { frames: 32, dir: 'N' },
    ],
  });

  // 3. P-P-P (Everyone except Akira)
  if (key !== 'akira') {
    cases.push({
      id: 'ppp',
      name: '3連パンチ (P-P-P)',
      command: 'P → P → P',
      expectedSeq: ['p1', 'p2', 'p3'],
      setup: 'close',
      buildSteps: () => [
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p1') - 3), dir: 'N' },
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p2') - 3), dir: 'N' },
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: 32, dir: 'N' },
      ],
    });
  }

  // 4. P-P-K (Pai, Lau, Jacky, Sarah, Kage, Dural)
  if (key !== 'akira' && key !== 'wolf' && key !== 'jeffry') {
    cases.push({
      id: 'ppk',
      name: '3連コンビネーション (P-P-K)',
      command: 'P → P → K',
      expectedSeq: ['p1', 'p2', 'ppk'],
      setup: 'close',
      buildSteps: () => [
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p1') - 3), dir: 'N' },
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p2') - 3), dir: 'N' },
        { frames: 1, dir: 'N', k: true, kTap: true },
        { frames: 38, dir: 'N' },
      ],
    });
  }

  // 5. P-P-P-K (Pai, Lau, Sarah, Kage, Dural)
  if (key === 'pai' || key === 'lau' || key === 'sarah' || key === 'kage' || key === 'dural') {
    cases.push({
      id: 'pppk',
      name: '4連コンボ (P-P-P-K)',
      command: 'P → P → P → K',
      expectedSeq: ['p1', 'p2', 'p3', 'pppk'],
      setup: 'close',
      buildSteps: () => [
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p1') - 3), dir: 'N' },
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p2') - 3), dir: 'N' },
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p3') - 3), dir: 'N' },
        { frames: 1, dir: 'N', k: true, kTap: true },
        { frames: 48, dir: 'N' },
      ],
    });
  }

  // 6. P-P-P-↓+K (Pai, Lau, Sarah, Dural)
  if (key === 'pai' || key === 'lau' || key === 'sarah' || key === 'dural') {
    cases.push({
      id: 'pppkLow',
      name: '4連下段派生 (P-P-P-↓+K)',
      command: 'P → P → P → ↓+K',
      expectedSeq: ['p1', 'p2', 'p3', 'pppkLow'],
      setup: 'close',
      buildSteps: () => [
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p1') - 3), dir: 'N' },
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p2') - 3), dir: 'N' },
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p3') - 3), dir: 'D' },
        { frames: 1, dir: 'D', k: true, kTap: true },
        { frames: 45, dir: 'N' },
      ],
    });
  }

  // 7. Jacky P-P-←+P-K (Beat Knuckle Spin Kick!)
  if (key === 'jacky') {
    cases.push({
      id: 'ppbpK',
      name: 'ビート&スピン (P-P-←+P-K)',
      command: 'P → P → ←+P → K',
      expectedSeq: ['p1', 'p2', 'ppbp', 'ppbpK'],
      setup: 'close',
      buildSteps: () => [
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p1') - 3), dir: 'N' },
        { frames: 1, dir: 'N', p: true, pTap: true },
        { frames: Math.max(4, t('p2') - 3), dir: 'B' },
        { frames: 1, dir: 'B', p: true, pTap: true },
        { frames: Math.max(4, t('ppbp') - 3), dir: 'N' },
        { frames: 1, dir: 'N', k: true, kTap: true },
        { frames: 42, dir: 'N' },
      ],
    });
  }

  // 8. Jacky K-K (Spinning Back Kick), Sarah K-P (High Kick Straight B2#632), Sarah →+P-K (Double Joint Butt), Sarah Combo Somersault (P-P-P-←+K)!
  if (key === 'jacky') {
    cases.push({
      id: 'kk',
      name: '2連キック (K-K)',
      command: 'K → K',
      expectedSeq: ['k', 'kk'],
      setup: 'close',
      buildSteps: () => [
        { frames: 1, dir: 'N', k: true, kTap: true },
        { frames: Math.max(5, t('k') - 3), dir: 'N' },
        { frames: 1, dir: 'N', k: true, kTap: true },
        { frames: 36, dir: 'N' },
      ],
    });
  }
  if (key === 'sarah') {
    cases.push(
      {
        id: 'combo-somersault',
        name: 'コンボサマーソルト (P-P-P-←+K)',
        command: 'P → P → P → ←+K',
        expectedSeq: ['p1', 'p2', 'p3', 'somersault'],
        setup: 'close',
        buildSteps: () => [
          { frames: 1, dir: 'N', p: true, pTap: true },
          { frames: Math.max(4, t('p1') - 3), dir: 'N' },
          { frames: 1, dir: 'N', p: true, pTap: true },
          { frames: Math.max(4, t('p2') - 3), dir: 'N' },
          { frames: 1, dir: 'N', p: true, pTap: true },
          { frames: Math.max(4, t('p3') - 3), dir: 'B' },
          { frames: 1, dir: 'B', k: true, kTap: true },
          { frames: 48, dir: 'N' },
        ],
      },
      {
        id: 'kp',
        name: 'ハイキックストレート (K-P)',
        command: 'K → P',
        expectedSeq: ['k', 'kk'],
        setup: 'close',
        buildSteps: () => [
          { frames: 1, dir: 'N', k: true, kTap: true },
          { frames: Math.max(5, t('k') - 3), dir: 'N' },
          { frames: 1, dir: 'N', p: true, pTap: true },
          { frames: 34, dir: 'N' },
        ],
      },
      {
        id: 'fp-k',
        name: 'ダブルジョイントバット (→+P-K)',
        command: '→+P → K',
        expectedSeq: ['fp', 'fk'],
        setup: 'close',
        buildSteps: () => [
          { frames: 1, dir: 'F', p: true, pTap: true },
          { frames: Math.max(5, t('fp') - 3), dir: 'N' },
          { frames: 1, dir: 'N', k: true, kTap: true },
          { frames: 38, dir: 'N' },
        ],
      },
      {
        id: 'jackknife',
        name: 'ジャックナイフキック Jackknife Kick (↘+K)',
        command: '↘+K (同時押し)',
        expectedSeq: ['jackknife'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 2, dir: 'DF', k: true, kTap: true },
          { frames: 42, dir: 'N' },
        ],
      },
      {
        id: 'mirage',
        name: 'ミラージュキック (↘長押し+K, K, K)',
        command: '↘(長押し)+K → K → K',
        expectedSeq: ['dfK', 'mirage2', 'mirage3'],
        setup: 'close',
        buildSteps: () => [
          { frames: 8, dir: 'DF' },
          { frames: 1, dir: 'DF', k: true, kTap: true },
          { frames: Math.max(6, t('dfK') - 3), dir: 'N' },
          { frames: 1, dir: 'N', k: true, kTap: true },
          { frames: Math.max(5, t('mirage2') - 3), dir: 'N' },
          { frames: 1, dir: 'N', k: true, kTap: true },
          { frames: 48, dir: 'N' },
        ],
      }
    );
  }

  // 9. Somersault Kick (↖+K = Back+Up+K) for Sarah, Pai, Jacky, Kage, Dural!
  if (hasFighterLowKG(key)) {
    cases.push({
      id: 'lowKG',
      name: lbl('lowKG'),
      command: '↓ + K+G',
      expectedSeq: ['lowKG'],
      setup: 'close',
      buildSteps: () => [
        { frames: 2, dir: 'D', k: true, g: true, kTap: true, gTap: true },
        { frames: 48, dir: 'N' },
      ],
    });
  }
  if (hasFighterSomersault(key)) {
    cases.push({
      id: 'somersault',
      name: 'サマーソルトキック (↖+K)',
      command: '↖(後上) + K',
      expectedSeq: ['somersault'],
      setup: 'mid',
      buildSteps: () => [
        { frames: 2, dir: 'UB', k: true, kTap: true },
        { frames: 48, dir: 'N' },
      ],
    });
  }

  // 10. Complete 1993 VF1 Core Directional, Diagonal, Dash & 2-Button Specials (ALL named per fighter!)
  if (key === 'akira') {
    cases.push(
      {
        id: 'fp',
        name: '上歩頂肘 Elbow (→+P)',
        command: '→ + P',
        expectedSeq: ['fp'],
        setup: 'close',
        buildSteps: () => [
          { frames: 2, dir: 'F', p: true, pTap: true },
          { frames: 32, dir: 'N' },
        ],
      },
      {
        id: 'dashP',
        name: '裡門頂肘 Dashing Elbow (→→+P)',
        command: '→→ + P',
        expectedSeq: ['dashP'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 2, dir: 'F', dashFwd: true },
          { frames: 2, dir: 'F', p: true, pTap: true },
          { frames: 40, dir: 'N' },
        ],
      },
      {
        id: 'dfP',
        name: '猛虎硬爬山 Single Palm (↓長押し→+P)',
        command: '↓(長押し) → → + P',
        expectedSeq: ['dfP'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 10, dir: 'D' },
          { frames: 2, dir: 'F', p: true, pTap: true },
          { frames: 36, dir: 'N' },
        ],
      },
      {
        id: 'cp',
        name: '掃冲拳 Low Punch (↓+P)',
        command: '↓ + P',
        expectedSeq: ['cp'],
        setup: 'close',
        buildSteps: () => [
          { frames: 2, dir: 'D', p: true, pTap: true },
          { frames: 28, dir: 'N' },
        ],
      },
      {
        id: 'ck',
        name: 'ローキック Low Kick (↓+K)',
        command: '↓ + K',
        expectedSeq: ['ck'],
        setup: 'close',
        buildSteps: () => [
          { frames: 2, dir: 'D', k: true, kTap: true },
          { frames: 36, dir: 'N' },
        ],
      },
      {
        id: 'dfK',
        name: '側腿 Side Kick (↘+K)',
        command: '↘ + K',
        expectedSeq: ['dfK'],
        setup: 'close',
        buildSteps: () => [
          { frames: 2, dir: 'DF', k: true, kTap: true },
          { frames: 40, dir: 'N' },
        ],
      },
      {
        id: 'dashK',
        name: '連環腿（単発）(→→+K)',
        command: '→→ + K',
        expectedSeq: ['dashK'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 2, dir: 'F', dashFwd: true },
          { frames: 2, dir: 'F', k: true, kTap: true },
          { frames: 48, dir: 'N' },
        ],
      },
      {
        id: 'dashKK',
        name: '連環腿（2連）(→→+K, K)',
        command: '→→ + K → K',
        expectedSeq: ['dashK', 'dashKK'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 2, dir: 'F', dashFwd: true },
          { frames: 1, dir: 'F', k: true, kTap: true },
          { frames: 10, dir: 'N' },
          { frames: 1, dir: 'N', k: true, kTap: true },
          { frames: 52, dir: 'N' },
        ],
      },
      {
        id: 'bp',
        name: '鉄山靠 Body Check (←→→+P+K)',
        command: '← → → + P + K',
        expectedSeq: ['bp'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 4, dir: 'B' },
          { frames: 2, dir: 'F', dashFwd: true },
          { frames: 2, dir: 'F', p: true, k: true, pTap: true, kTap: true },
          { frames: 44, dir: 'N' },
        ],
      },
      {
        id: 'spPPPK',
        name: '連捶背旋腿 (→→+P+K, P, P, K)',
        command: '→→+P+K → P → P → K',
        expectedSeq: ['spP', 'spPP', 'spPPP', 'spPPPK'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 2, dir: 'F', dashFwd: true },
          { frames: 1, dir: 'F', p: true, k: true, pTap: true, kTap: true },
          { frames: Math.max(4, t('spP') - 3), dir: 'N' },
          { frames: 1, dir: 'N', p: true, pTap: true },
          { frames: Math.max(4, t('spPP') - 3), dir: 'N' },
          { frames: 1, dir: 'N', p: true, pTap: true },
          { frames: Math.max(4, t('spPPP') - 3), dir: 'N' },
          { frames: 1, dir: 'N', k: true, kTap: true },
          { frames: 52, dir: 'N' },
        ],
      },
      {
        id: 'sigKG',
        name: '独歩頂膝 Knee (→→+K+G→G離し)',
        command: '→→ + K+G → G離し',
        expectedSeq: ['sigKG'],
        setup: 'close',
        buildSteps: () => [
          { frames: 2, dir: 'F', dashFwd: true },
          { frames: 2, dir: 'F', k: true, g: true, kTap: true, gTap: true },
          { frames: 2, dir: 'F', k: true, g: false },
          { frames: 46, dir: 'N' },
        ],
      }
    );
  } else {
    cases.push(
      {
        id: 'fp',
        name: lbl('fp'),
        command: '→ + P',
        expectedSeq: ['fp'],
        setup: 'close',
        buildSteps: () => [
          { frames: 2, dir: 'F', p: true, pTap: true },
          { frames: 32, dir: 'N' },
        ],
      },
      {
        id: 'fk',
        name: lbl('fk'),
        command: '→ + K',
        expectedSeq: ['fk'],
        setup: 'close',
        buildSteps: () => [
          { frames: 2, dir: 'F', k: true, kTap: true },
          { frames: 36, dir: 'N' },
        ],
      },
      {
        id: 'cp',
        name: lbl('cp'),
        command: '↓ + P',
        expectedSeq: ['cp'],
        setup: 'close',
        buildSteps: () => [
          { frames: 2, dir: 'D', p: true, pTap: true },
          { frames: 28, dir: 'N' },
        ],
      },
      {
        id: 'ck',
        name: lbl('ck'),
        command: '↓ + K',
        expectedSeq: ['ck'],
        setup: 'close',
        buildSteps: () => [
          { frames: 2, dir: 'D', k: true, kTap: true },
          { frames: 36, dir: 'N' },
        ],
      },
      {
        id: 'dfP',
        name: lbl('dfP'),
        command: '↘ + P',
        expectedSeq: ['dfP'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 2, dir: 'DF', p: true, pTap: true },
          { frames: 34, dir: 'N' },
        ],
      },
      {
        id: 'dfK',
        name: lbl('dfK'),
        command: key === 'sarah' ? '↘(長押し) + K' : '↘ + K',
        expectedSeq: ['dfK'],
        setup: 'mid',
        buildSteps: () =>
          key === 'sarah'
            ? [
                { frames: 8, dir: 'DF' },
                { frames: 2, dir: 'DF', k: true, kTap: true },
                { frames: 42, dir: 'N' },
              ]
            : [
                { frames: 2, dir: 'DF', k: true, kTap: true },
                { frames: 42, dir: 'N' },
              ],
      },
      {
        id: 'bp',
        name: lbl('bp'),
        command: '← + P',
        expectedSeq: ['bp'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 2, dir: 'B', p: true, pTap: true },
          { frames: 36, dir: 'N' },
        ],
      },
      ...(key !== 'wolf' && key !== 'jeffry'
        ? [
            {
              id: 'bk',
              name: lbl('bk'),
              command: '← + K',
              expectedSeq: ['bk'] as MoveId[],
              setup: 'mid' as const,
              buildSteps: () => [
                { frames: 2, dir: 'B' as const, k: true, kTap: true },
                { frames: 38, dir: 'N' as const },
              ],
            },
          ]
        : []),
      {
        id: 'dashP',
        name: lbl('dashP'),
        command: '→→ + P',
        expectedSeq: ['dashP'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 2, dir: 'F', dashFwd: true },
          { frames: 2, dir: 'F', p: true, pTap: true },
          { frames: 42, dir: 'N' },
        ],
      },
      {
        id: 'dashK',
        name: lbl('dashK'),
        command: '→→ + K',
        expectedSeq: ['dashK'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 2, dir: 'F', dashFwd: true },
          { frames: 2, dir: 'F', k: true, kTap: true },
          { frames: 48, dir: 'N' },
        ],
      },
      {
        id: 'sigPK',
        name: lbl('sigPK'),
        command: 'P + K',
        expectedSeq: ['sigPK'],
        setup: 'mid',
        buildSteps: () => [
          { frames: 2, dir: 'N', p: true, k: true, pTap: true, kTap: true },
          { frames: 40, dir: 'N' },
        ],
      },
      ...(key !== 'wolf'
        ? [
            {
              id: 'sigKG',
              name: lbl('sigKG'),
              command: 'K + G',
              expectedSeq: ['sigKG'] as MoveId[],
              setup: 'mid' as const,
              buildSteps: () => [
                { frames: 2, dir: 'N' as const, k: true, g: true, kTap: true, gTap: true },
                { frames: 40, dir: 'N' as const },
              ],
            },
          ]
        : [])
    );
  }

  // 11. Throws & Command Throws (100% V60 ROM 0x1b820 — Akira has 3 guard-breaks & ZERO P+G throws!)
  if (key === 'akira') {
    cases.push(
      {
        id: 'akira-no-pg',
        name: 'P+G通常投げなし確認 (原作仕様)',
        command: 'P + G (投げ不発)',
        expectedSeq: [],
        expectNoThrow: true,
        setup: 'close',
        buildSteps: () => [
          { frames: 2, dir: 'N', p: true, g: true, pTap: true, gTap: true },
          { frames: 20, dir: 'N' },
        ],
      },
      {
        id: 'akira-trip',
        name: '引っ掛け Trip (←+P ガード中)',
        command: '← + P (相手ガード中)',
        expectedSeq: ['throw'],
        expectThrowExec: true,
        expectThrowSlot: 'throw',
        setup: 'guarding',
        buildSteps: () => [
          { frames: 2, dir: 'B', p: true, pTap: true },
          { frames: 20, dir: 'N' },
        ],
      },
      {
        id: 'akira-pushout',
        name: '心意把 Push-Out (↙→+P ガード中)',
        command: '↙ → + P (相手ガード中)',
        expectedSeq: ['throwBF'],
        expectThrowExec: true,
        expectThrowSlot: 'throwBF',
        setup: 'guarding',
        buildSteps: () => [
          { frames: 4, dir: 'DB' },
          { frames: 2, dir: 'F', p: true, pTap: true },
          { frames: 20, dir: 'N' },
        ],
      },
      {
        id: 'akira-rev-body',
        name: '鷂子穿林 Reverse Body Check (←↘+P+K)',
        command: '← ↘ + P + K (相手ガード中)',
        expectedSeq: ['throwB'],
        expectThrowExec: true,
        expectThrowSlot: 'throwB',
        setup: 'guarding',
        buildSteps: () => [
          { frames: 4, dir: 'B' },
          { frames: 2, dir: 'DF', p: true, k: true, pTap: true, kTap: true },
          { frames: 20, dir: 'N' },
        ],
      }
    );
  } else {
    cases.push({
      id: 'throw',
      name: lbl('throw'),
      command: 'P + G',
      expectedSeq: ['throw'],
      expectThrowExec: true,
      expectThrowSlot: 'throw',
      setup: 'close',
      buildSteps: () => [
        { frames: 2, dir: 'N', p: true, g: true, pTap: true, gTap: true },
        { frames: 20, dir: 'N' },
      ],
    });
  }

  // Per-fighter V60 ROM Command Throws (for non-Akira fighters; Akira's 3 guard-breaks are added above!)
  const cmdThrows = key === 'akira' ? undefined : FIGHTER_CMD_THROWS[key];
  if (cmdThrows) {
    if (cmdThrows.throwF) {
      const isDashPThrow = key === 'sarah' || key === 'jacky';
      cases.push({
        id: 'cmd-throw-f',
        name: cmdThrows.throwF.label,
        command: cmdThrows.throwF.cmd,
        expectedSeq: ['throwF'],
        expectThrowExec: true,
        expectThrowSlot: 'throwF',
        setup: 'close',
        buildSteps: () =>
          isDashPThrow
            ? [
                { frames: 2, dir: 'F', dashFwd: true },
                { frames: 2, dir: 'F', p: true, pTap: true },
                { frames: 20, dir: 'N' },
              ]
            : [
                { frames: 2, dir: 'F', p: true, g: true, pTap: true, gTap: true },
                { frames: 20, dir: 'N' },
              ],
      });
    }
    if (cmdThrows.throwB) {
      cases.push({
        id: 'cmd-throw-b',
        name: cmdThrows.throwB.label,
        command: cmdThrows.throwB.cmd,
        expectedSeq: ['throwB'],
        expectThrowExec: true,
        expectThrowSlot: 'throwB',
        setup: 'close',
        buildSteps: () => [
          { frames: 2, dir: 'B', p: true, g: true, pTap: true, gTap: true },
          { frames: 20, dir: 'N' },
        ],
      });
    }
    if (cmdThrows.throwBF) {
      const isGiantSwing = key === 'wolf';
      cases.push({
        id: 'cmd-throw-bf',
        name: cmdThrows.throwBF.label,
        command: cmdThrows.throwBF.cmd,
        expectedSeq: ['throwBF'],
        expectThrowExec: true,
        expectThrowSlot: 'throwBF',
        setup: 'close',
        buildSteps: () =>
          isGiantSwing
            ? [
                // Classic 1993 VF1 arcade half-circle ←↙↓↘→ + P on Astro City stick!
                { frames: 3, dir: 'B' },
                { frames: 3, dir: 'DB' },
                { frames: 3, dir: 'D' },
                { frames: 3, dir: 'DF' },
                { frames: 2, dir: 'F', p: true, pTap: true },
                { frames: 20, dir: 'N' },
              ]
            : [
                { frames: 4, dir: 'B' },
                { frames: 2, dir: 'F', p: true, g: true, pTap: true, gTap: true },
                { frames: 20, dir: 'N' },
              ],
      });
    }
  }

  // 12. Down Attacks (↑+P for all 9; Cmd[22] ↓+P ONLY for Akira / Pai / Dural!)
  if (hasFighterLowDown(key)) {
    cases.push({
      id: 'lowDown',
      name: key === 'akira' ? '槍下炮 Ground Punch (↘+P)' : 'ダウン攻撃 (↓+P)',
      command: key === 'akira' ? '↘ + P (相手ダウン中)' : '↓ + P (相手ダウン中)',
      expectedSeq: ['lowDown'],
      expectDownHit: true,
      setup: 'downed',
      buildSteps: () => [
        { frames: 2, dir: key === 'akira' ? 'DF' : 'D', p: true, pTap: true },
        { frames: 62, dir: 'N' },
      ],
    });
  }
  cases.push({
    id: 'pounce',
    name: lbl('pounce'),
    command: '↑ + P (相手ダウン中)',
    expectedSeq: ['pounce'],
    expectDownHit: true,
    setup: 'downed',
    buildSteps: () => [
      { frames: 2, dir: 'U', p: true, pTap: true },
      { frames: 84, dir: 'N' },
    ],
  });

  return cases;
}

/**
 * Live 60Hz Auto-Input Runner & Manual Move/Combo Verifier.
 * Injects REAL FighterInput frames (identical to manual keyboard/touch pad input) when auto-testing,
 * and continuously tracks manual execution of every ROM move & combo!
 */
export class MoveTestController {
  public fighterId = 'akira';
  public cases: MoveTestCase[] = [];
  public results = new Map<string, MoveTestResult>();

  // Auto-run queue state
  private queue: MoveTestCase[] = [];
  private activeCase: MoveTestCase | null = null;
  private steps: AutoInputStep[] = [];
  private stepIdx = 0;
  private stepFrame = 0;
  private activeEngine: Vf1CombatEngine | null = null;
  private savedDifficulty: CpuDifficulty | null = null;
  private observedSeq: MoveId[] = [];
  private observedThrowExec = false;
  private observedThrowSlot: ThrowSlotId | null = null;
  private observedDownHit = false;
  private lastTrackedMove: MoveId | null = null;
  private lastTrackedState = '';
  private settleFrames = 0;
  private waitFinishFrames = 0;
  private postMovePauseFrames = 0;

  // Manual observation history (ring buffer of recent move transitions for P1)
  private manualSeq: MoveId[] = [];
  private manualLastMove: MoveId | null = null;
  private manualLastState = '';
  private manualIdleFrames = 0;

  public lastFrameInput: FighterInput = createEmptyInput();
  public isAutoRunning = false;
  public loopAll = false;
  public loopCount = 0;
  public activeAutoLabel = '';
  public onStatusChange: (() => void) | null = null;

  public setFighter(fighterId: string): void {
    this.stopAuto();
    this.fighterId = fighterId;
    this.cases = getFighterMoveTestCases(fighterId);
    this.results.clear();
    for (const c of this.cases) {
      this.results.set(c.id, { auto: 'idle', manual: false, detail: '' });
    }
    this.manualSeq = [];
    this.manualLastMove = null;
    this.onStatusChange?.();
  }

  public stopAuto(): void {
    if (this.activeEngine) {
      this.activeEngine.autoTestLongDown = false;
      if (this.savedDifficulty !== null) {
        this.activeEngine.setDifficulty(this.savedDifficulty);
        this.savedDifficulty = null;
      }
      this.activeEngine = null;
    }
    this.queue = [];
    this.activeCase = null;
    this.isAutoRunning = false;
    this.loopAll = false;
    this.loopCount = 0;
    this.activeAutoLabel = '';
    this.lastFrameInput = createEmptyInput();
    this.onStatusChange?.();
  }

  public runSingle(caseId: string, engine: Vf1CombatEngine): void {
    const tc = this.cases.find((c) => c.id === caseId);
    if (!tc) return;
    this.stopAuto();
    this.activeEngine = engine;
    this.savedDifficulty = engine.difficulty;
    engine.autoTestLongDown = true;
    this.loopAll = false;
    this.queue = [tc];
    this.startNextCase(engine);
  }

  public runAll(engine: Vf1CombatEngine): void {
    this.stopAuto();
    for (const c of this.cases) {
      const r = this.results.get(c.id);
      if (r) {
        r.auto = 'idle';
        r.detail = '';
      }
    }
    this.activeEngine = engine;
    this.savedDifficulty = engine.difficulty;
    engine.autoTestLongDown = true;
    this.loopAll = true;
    this.loopCount = 1;
    this.queue = [...this.cases];
    this.startNextCase(engine);
  }

  private startNextCase(engine: Vf1CombatEngine): void {
    let next = this.queue.shift() ?? null;
    if (!next && this.loopAll && this.cases.length > 0) {
      this.loopCount++;
      this.queue = [...this.cases];
      next = this.queue.shift() ?? null;
    }
    if (!next) {
      engine.autoTestLongDown = false;
      if (this.savedDifficulty !== null) {
        engine.setDifficulty(this.savedDifficulty);
        this.savedDifficulty = null;
      }
      this.activeEngine = null;
      this.activeCase = null;
      this.isAutoRunning = false;
      this.loopAll = false;
      this.activeAutoLabel = '';
      this.lastFrameInput = createEmptyInput();
      this.onStatusChange?.();
      return;
    }

    this.activeCase = next;
    this.isAutoRunning = true;
    engine.autoTestLongDown = true;
    this.activeAutoLabel = this.loopAll
      ? `[∞ #${this.loopCount}] ${next.name} [${next.command}]`
      : `${next.name} [${next.command}]`;
    this.steps = next.buildSteps(this.fighterId);
    this.stepIdx = 0;
    this.stepFrame = 0;
    this.observedSeq = [];
    this.observedThrowExec = false;
    this.observedThrowSlot = null;
    this.observedDownHit = false;
    this.lastTrackedMove = null;
    this.lastTrackedState = '';
    this.settleFrames = 14;
    this.waitFinishFrames = 0;
    this.postMovePauseFrames = 0;

    const r = this.results.get(next.id);
    if (r) {
      r.auto = 'running';
      r.detail = '実行中...';
    }

    // Prepare clean fighting state & P2 dummy position for reproducible test!
    engine.abortActiveThrow();
    engine.phase = 'fighting';
    engine.phaseFrame = 60;
    engine.timerFrames = 30 * 60; // Unlimited time during auto-test!
    engine.hitstopFrames = 0;
    engine.bannerTitle = '';
    engine.bannerSub = '';

    const p1 = engine.p1;
    const p2 = engine.p2;
    p1.hp = p1.maxHp; p1.trailHp = p1.maxHp;
    p2.hp = p2.maxHp; p2.trailHp = p2.maxHp;
    p1.state = 'idle'; p1.stateFrame = 0; p1.moveId = null; p1.moveFrame = 0; p1.bufferedChain = null; p1.nextBufferedChain = null;
    p1.y = 0; p1.vx = 0; p1.vy = 0; p1.vz = 0; p1.comboCount = 0;
    p2.y = 0; p2.vx = 0; p2.vy = 0; p2.vz = 0; p2.invulnFrames = 0; p2.downHitTaken = false;
    p2.moveId = null; p2.moveFrame = 0; p2.bufferedChain = null; p2.nextBufferedChain = null;

    // Authentic tight VF1 spacing (close/guarding=0.86m, downed=1.00m, mid=1.08m) so every ROM hitbox contacts naturally
    const halfDist =
      next.setup === 'close' || next.setup === 'guarding'
        ? 0.43
        : next.setup === 'downed'
          ? 0.50
          : 0.54;
    p1.x = -halfDist; p1.z = 0; p1.facingYaw = Math.PI * 0.5;
    p2.x = halfDist;  p2.z = 0; p2.facingYaw = -Math.PI * 0.5;

    if (next.setup === 'downed') {
      p2.state = 'knockdown';
      p2.stateFrame = 2;
      p2.postThrowDown = false;
    } else if (next.setup === 'guarding') {
      engine.setDifficulty('debug_guard_high');
      p2.state = 'guard_high';
      p2.stateFrame = 0;
    } else {
      // Restore the user's chosen 2P training mode (e.g. crouch guard, standing guard, crouch) instead of wiping to standing dummy!
      const userDiff = this.savedDifficulty ?? engine.difficulty;
      if (engine.difficulty !== userDiff) {
        engine.setDifficulty(userDiff);
      }
      if (userDiff === 'debug_guard_low') {
        p2.state = 'guard_low';
      } else if (userDiff === 'debug_guard_high') {
        p2.state = 'guard_high';
      } else if (userDiff === 'debug_crouch') {
        p2.state = 'crouch';
      } else if (userDiff === 'debug_down') {
        p2.state = 'knockdown';
      } else {
        p2.state = 'idle';
      }
      p2.stateFrame = 0;
    }

    this.onStatusChange?.();
  }

  /**
   * Generate the current 60Hz FighterInput during auto-testing (returns null when in manual mode).
   */
  public produceAutoInput(engine: Vf1CombatEngine): FighterInput | null {
    if (!this.activeCase) return null;

    const out = createEmptyInput();
    if (this.settleFrames > 0) {
      this.settleFrames--;
      this.lastFrameInput = out;
      return out;
    }

    // Unlimited timer + keep both fighters alive during endless auto-test loops!
    engine.timerFrames = 30 * 60;
    if (engine.p1.hp < 50) {
      engine.p1.hp = engine.p1.maxHp;
      engine.p1.trailHp = engine.p1.maxHp;
    }
    if (engine.p2.hp < 50) {
      engine.p2.hp = engine.p2.maxHp;
      engine.p2.trailHp = engine.p2.maxHp;
    }

    // Hold frame timer during hitstop? No — let's STILL feed inputs during hitstop (just like a human player!)
    // so we prove hitstop buffering works identically for auto & manual inputs!
    if (this.stepIdx < this.steps.length) {
      const st = this.steps[this.stepIdx];
      applyDir(out, st.dir);
      out.p = !!st.p;
      out.k = !!st.k;
      out.g = !!st.g;
      if (this.stepFrame === 0) {
        out.pPressed = !!st.pTap;
        out.kPressed = !!st.kTap;
        out.gPressed = !!st.gTap;
        out.dashFwdPressed = !!st.dashFwd;
        // Authentic simultaneous chord flags (same logic as Vf1InputController!)
        out.throwPressed = !!(out.p && out.g && (out.pPressed || out.gPressed));
        out.pkPressed = !!(out.p && out.k && (out.pPressed || out.kPressed));
        out.kgPressed = !!(out.k && out.g && (out.kPressed || out.gPressed));
      }
      this.stepFrame++;
      if (this.stepFrame >= st.frames) {
        this.stepIdx++;
        this.stepFrame = 0;
      }
      this.lastFrameInput = out;
      return out;
    }

    // After feeding all input steps, WAIT until P1's full move / combo / throw animation completes
    // cleanly to idle AND hold a clear ~0.70s viewing pause so the user can inspect every single motion!
    const p1Busy =
      engine.p1.state === 'attack' ||
      engine.p1.state === 'throw_exec' ||
      engine.p1.state === 'jump' ||
      engine.p1.state === 'getup' ||
      engine.p1.y > 0.02;
    if (p1Busy && this.waitFinishFrames < 360) {
      this.waitFinishFrames++;
      this.lastFrameInput = out;
      return out;
    }

    if (this.postMovePauseFrames < 42) {
      this.postMovePauseFrames++;
      this.lastFrameInput = out;
      return out;
    }

    // Finished full motion + viewing pause -> evaluate result & advance queue!
    this.finishActiveCase(engine);
    this.lastFrameInput = out;
    return out;
  }

  /**
   * Observe P1's actual resulting FighterState AFTER combatEngine.step() — works for BOTH auto & manual play!
   */
  public observeAfterStep(p1: FighterState, rawManualInput: FighterInput | null, p2?: FighterState): void {
    if (this.activeCase) {
      if (p1.state === 'attack' && p1.moveId && (p1.moveId !== this.lastTrackedMove || p1.moveFrame <= 1 && this.lastTrackedState !== 'attack')) {
        if (this.observedSeq[this.observedSeq.length - 1] !== p1.moveId) {
          this.observedSeq.push(p1.moveId);
        }
      }
      if (p1.state === 'throw_exec') {
        const slot = p1.activeThrowSlot ?? 'throw';
        this.observedThrowExec = true;
        this.observedThrowSlot = slot;
        if (this.observedSeq[this.observedSeq.length - 1] !== slot) {
          this.observedSeq.push(slot);
        }
      }
      if (p2?.downHitTaken || (this.activeCase.expectDownHit && p1.moveHitCount > 0)) {
        this.observedDownHit = true;
      }
      this.lastTrackedMove = p1.moveId;
      this.lastTrackedState = p1.state;
      return;
    }

    // Manual mode tracking!
    if (rawManualInput) {
      this.lastFrameInput = rawManualInput;
    }

    if (p1.state === 'attack' && p1.moveId) {
      this.manualIdleFrames = 0;
      if (p1.moveId !== this.manualLastMove || (p1.moveFrame <= 1 && this.manualLastState !== 'attack')) {
        this.manualSeq.push(p1.moveId);
        if (this.manualSeq.length > 8) this.manualSeq.shift();
        this.checkManualMatches(false, null);
      }
    } else if (p1.state === 'throw_exec' && this.manualLastState !== 'throw_exec') {
      this.manualIdleFrames = 0;
      this.checkManualMatches(true, p1.activeThrowSlot ?? 'throw');
    } else if (p1.state === 'idle' || p1.state === 'walk_fwd' || p1.state === 'walk_back' || p1.state === 'crouch') {
      this.manualIdleFrames++;
      if (this.manualIdleFrames === 24) {
        this.manualSeq = [];
      }
    }
    this.manualLastMove = p1.moveId;
    this.manualLastState = p1.state;
  }

  private checkManualMatches(justThrew: boolean, throwSlot: ThrowSlotId | null): void {
    let changed = false;
    for (const tc of this.cases) {
      const r = this.results.get(tc.id);
      if (!r || r.manual || tc.expectNoThrow) continue;
      if (tc.expectThrowExec) {
        if (justThrew && (!tc.expectThrowSlot || tc.expectThrowSlot === throwSlot)) {
          r.manual = true;
          changed = true;
        }
        continue;
      }
      if (tc.expectedSeq.length > 0 && this.seqContainsSubsequence(this.manualSeq, tc.expectedSeq)) {
        r.manual = true;
        changed = true;
      }
    }
    if (changed) this.onStatusChange?.();
  }

  private seqContainsSubsequence(haystack: MoveId[], needle: MoveId[]): boolean {
    if (needle.length === 0 || haystack.length < needle.length) return false;
    // Match contiguous suffix or contiguous slice!
    for (let i = 0; i <= haystack.length - needle.length; i++) {
      let ok = true;
      for (let j = 0; j < needle.length; j++) {
        if (haystack[i + j] !== needle[j]) { ok = false; break; }
      }
      if (ok) return true;
    }
    return false;
  }

  private finishActiveCase(engine: Vf1CombatEngine): void {
    const tc = this.activeCase;
    if (!tc) return;
    const r = this.results.get(tc.id);
    if (r) {
      let pass = false;
      if (tc.expectNoThrow) {
        pass = !this.observedThrowExec && !this.observedSeq.includes('throw');
        r.detail = pass ? '不発OK (原作準拠)' : `誤発動: ${this.observedSeq.join('→')}`;
      } else if (tc.expectThrowExec) {
        pass =
          this.observedThrowExec &&
          (!tc.expectThrowSlot || this.observedThrowSlot === tc.expectThrowSlot);
        r.detail = pass
          ? `投げ成立 OK (${this.observedThrowSlot ?? 'throw'})`
          : `未成立 (期待:${tc.expectThrowSlot ?? 'throw'} / 実測:${this.observedThrowSlot ?? this.observedSeq.join('→') ?? 'なし'})`;
      } else if (tc.expectDownHit) {
        pass = this.seqContainsSubsequence(this.observedSeq, tc.expectedSeq) && this.observedDownHit;
        r.detail = pass
          ? `ダウン命中 OK (${this.observedSeq.join('→')})`
          : `NG (技:${this.observedSeq.join('→') || 'なし'} / 命中:${this.observedDownHit ? '済' : '未'})`;
      } else {
        pass = this.seqContainsSubsequence(this.observedSeq, tc.expectedSeq);
        r.detail = pass
          ? `OK (${this.observedSeq.join('→')})`
          : `NG (期待:${tc.expectedSeq.join('→')} / 実測:${this.observedSeq.join('→') || 'なし'})`;
      }
      r.auto = pass ? 'pass' : 'fail';
    }
    this.startNextCase(engine);
  }
}
