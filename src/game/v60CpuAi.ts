/**
 * Per-character CPU AI profiles derived directly from 1993 Sega Model 1
 * Virtua Fighter 1 NEC V60 ROM (epr-16080.4 + epr-16081.5) disassembly:
 *
 * - 0xFE6711: per-fighter defense/reaction jump table (0xFD105C)
 * - 0xFE7950: mid-range offense script table (0xFD0B50, 6 slots/fighter)
 * - 0xFE7A19: close-range offense script table (0xFD0C70, 6 slots/fighter)
 * - 0xFE7AB7: poke/neutral script table (0xFD0D90, 7 slots/fighter)
 * - 0xFE7AFB: throw/close-pressure table (0xFD0F40, 2 slots/fighter)
 * - 0xFE7B3F: anti-crouch/counter table (0xFD0EE0, 2 slots/fighter)
 * - 0xFE7BA2: idle-aggression jump table (0xFD0FA0)
 *             timeout = 300 - difficulty * 30 frames (0xFE7B6D..0xFE7B77)
 */

export interface V60CpuAiProfile {
  /** Multiplier on guard/reaction probability (FD105C handler). */
  guardMult: number;
  /** Multiplier on offensive decision rate. */
  aggroMult: number;
  /** Multiplier on combo chain continuation probability. */
  comboMult: number;
  /** Probability weight for attempting throws at close range (FD0F40). */
  throwWeight: number;
  /** Multiplier on guard-vs-throw rate when opponent is guarding. */
  guardBreakThrowWeight: number;
  /** Probability weight for low attacks / sweeps (↓+K). */
  lowWeight: number;
  /** Probability weight for jab-combo starters (P -> P-P-P-K / P-P-P-↓+K). */
  jabWeight: number;
  /** Probability weight for signature strikes (←+P, →+P, →+K). */
  sigStrikeWeight: number;
  /** Probability weight for 2-button specials (P+K, K+G). */
  specialWeight: number;
  /** Probability weight for back-high kicks (←+K). */
  highKickWeight: number;
  /** Multiplier on leaping down-attack (↑+P) frequency when opponent is down. */
  pounceMult: number;
  /** Idle aggression timeout base in frames (V60 0xFE7B72: 0x12C = 300 @ 30Hz -> scaled). */
  idleTimeoutScale: number;
  /** Preferred engagement spacing (meters). */
  preferRange: number;
  /** True if fighter has no neutral P+G throw (Akira Cmd[39] = 0xFFFF). */
  commandThrowOnly: boolean;
  /** Source V60 table notes for auditability. */
  v60Note: string;
}

export const V60_CPU_AI_PROFILES: Record<string, V60CpuAiProfile> = {
  // Akira (slot 1): mid uniq=1, close uniq=2, poke uniq=7, FD0EE0 active, FD0FA0=0xfe7bf2
  // Focused strike/counter martial artist; NO neutral P+G throw (must use →+P+G / ←+P+G).
  akira: {
    guardMult: 1.15,
    aggroMult: 0.95,
    comboMult: 0.95,
    throwWeight: 0.34,
    guardBreakThrowWeight: 0.56,
    lowWeight: 0.08,
    jabWeight: 0.24,
    sigStrikeWeight: 0.44,
    specialWeight: 0.16,
    highKickWeight: 0.08,
    pounceMult: 1.0,
    idleTimeoutScale: 1.0,
    preferRange: 1.55,
    commandThrowOnly: true,
    v60Note: 'slot 1 (mid=1, close=2, poke=7, FD0EE0 active, command throw only)',
  },
  // Pai (slot 5): mid uniq=6, close uniq=5, poke uniq=7 — highest variety in entire ROM!
  pai: {
    guardMult: 1.08,
    aggroMult: 1.08,
    comboMult: 1.12,
    throwWeight: 0.30,
    guardBreakThrowWeight: 0.50,
    lowWeight: 0.16,
    jabWeight: 0.34,
    sigStrikeWeight: 0.22,
    specialWeight: 0.16,
    highKickWeight: 0.12,
    pounceMult: 0.95,
    idleTimeoutScale: 0.90,
    preferRange: 1.48,
    commandThrowOnly: false,
    v60Note: 'slot 5 (mid=6, close=5, poke=7 — highest variety)',
  },
  // Lau (slot 4): special defense handler FD105C=0xfe6720, mid=3, close=2, poke=5
  lau: {
    guardMult: 1.12,
    aggroMult: 1.10,
    comboMult: 1.16,
    throwWeight: 0.26,
    guardBreakThrowWeight: 0.44,
    lowWeight: 0.14,
    jabWeight: 0.38,
    sigStrikeWeight: 0.24,
    specialWeight: 0.14,
    highKickWeight: 0.10,
    pounceMult: 0.95,
    idleTimeoutScale: 0.88,
    preferRange: 1.45,
    commandThrowOnly: false,
    v60Note: 'slot 4 (FD105C=0xfe6720 special Lau defense, combo rush)',
  },
  // Wolf (slot 6): unique idle-aggression handler FD0FA0=0xfe7bb1, mid=1, close=2, poke=6
  // Dedicated grappler/throw AI + heavy pounce.
  wolf: {
    guardMult: 0.96,
    aggroMult: 1.02,
    comboMult: 0.85,
    throwWeight: 0.58,
    guardBreakThrowWeight: 0.78,
    lowWeight: 0.10,
    jabWeight: 0.16,
    sigStrikeWeight: 0.38,
    specialWeight: 0.24,
    highKickWeight: 0.12,
    pounceMult: 1.25,
    idleTimeoutScale: 0.95,
    preferRange: 1.20,
    commandThrowOnly: false,
    v60Note: 'slot 6 (FD0FA0=0xfe7bb1 unique Wolf grappler handler)',
  },
  // Jeffry (slot 7): mid=3, close=2, poke=4 — heavy power/throw/body-splash brawler
  jeffry: {
    guardMult: 0.92,
    aggroMult: 0.98,
    comboMult: 0.82,
    throwWeight: 0.52,
    guardBreakThrowWeight: 0.74,
    lowWeight: 0.12,
    jabWeight: 0.18,
    sigStrikeWeight: 0.40,
    specialWeight: 0.20,
    highKickWeight: 0.10,
    pounceMult: 1.22,
    idleTimeoutScale: 1.02,
    preferRange: 1.32,
    commandThrowOnly: false,
    v60Note: 'slot 7 (mid=3, close=2, poke=4 — power grappler)',
  },
  // Kage (slot 2): special defense FD105C=0xfe67d1, FD0FA0=0xfe7be3, mid=4, close=3, poke=4
  kage: {
    guardMult: 1.06,
    aggroMult: 1.12,
    comboMult: 1.02,
    throwWeight: 0.36,
    guardBreakThrowWeight: 0.56,
    lowWeight: 0.18,
    jabWeight: 0.24,
    sigStrikeWeight: 0.26,
    specialWeight: 0.18,
    highKickWeight: 0.14,
    pounceMult: 1.18,
    idleTimeoutScale: 0.85,
    preferRange: 1.62,
    commandThrowOnly: false,
    v60Note: 'slot 2 (FD105C=0xfe67d1, FD0FA0=0xfe7be3 — agile ninja poke/low)',
  },
  // Sarah (slot 8): mid=5, close=3, poke=6 — kick-heavy rushdown
  sarah: {
    guardMult: 1.02,
    aggroMult: 1.10,
    comboMult: 1.10,
    throwWeight: 0.28,
    guardBreakThrowWeight: 0.48,
    lowWeight: 0.15,
    jabWeight: 0.28,
    sigStrikeWeight: 0.24,
    specialWeight: 0.17,
    highKickWeight: 0.16,
    pounceMult: 1.0,
    idleTimeoutScale: 0.88,
    preferRange: 1.56,
    commandThrowOnly: false,
    v60Note: 'slot 8 (mid=5, close=3, poke=6 — kick-heavy pressure)',
  },
  // Jacky (slot 0): mid=3, close=2, poke=6 — balanced rushdown & kicks
  jacky: {
    guardMult: 1.02,
    aggroMult: 1.06,
    comboMult: 1.08,
    throwWeight: 0.30,
    guardBreakThrowWeight: 0.50,
    lowWeight: 0.12,
    jabWeight: 0.30,
    sigStrikeWeight: 0.30,
    specialWeight: 0.16,
    highKickWeight: 0.12,
    pounceMult: 1.0,
    idleTimeoutScale: 0.92,
    preferRange: 1.52,
    commandThrowOnly: false,
    v60Note: 'slot 0 (mid=3, close=2, poke=6 — rushdown striker)',
  },
  // Dural (slot 11): boss! FD105C=0xfe6850, FD0FA0=0xfe7bd4, mid=4, close=2, poke=2
  dural: {
    guardMult: 1.28,
    aggroMult: 1.25,
    comboMult: 1.20,
    throwWeight: 0.48,
    guardBreakThrowWeight: 0.72,
    lowWeight: 0.14,
    jabWeight: 0.24,
    sigStrikeWeight: 0.28,
    specialWeight: 0.22,
    highKickWeight: 0.12,
    pounceMult: 1.30,
    idleTimeoutScale: 0.70,
    preferRange: 1.48,
    commandThrowOnly: false,
    v60Note: 'slot 11 (FD105C=0xfe6850, FD0FA0=0xfe7bd4 — boss AI)',
  },
};

export function getV60CpuAiProfile(fighterId: string): V60CpuAiProfile {
  const base = fighterId.replace(/_2p$/, '').toLowerCase();
  return V60_CPU_AI_PROFILES[base] ?? V60_CPU_AI_PROFILES.jacky;
}
