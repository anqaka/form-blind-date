/**
 * Verdict flags (D-005, docs/product.md "Słownik flag").
 * The emoji is decoration only (aria-hidden); the label always carries the meaning.
 */

export type FlagType = 'red' | 'yellow' | 'talk' | 'green';

export interface Flag {
  emoji: string;
  label: string;
  /** Severity name used in audit reports; null for the green flag. */
  severity: string | null;
}

export const flags: Record<FlagType, Flag> = {
  red: { emoji: '🚩', label: 'Czerwona flaga', severity: 'Krytyczny' },
  yellow: { emoji: '🟡', label: 'Żółta flaga', severity: 'Znaczący' },
  talk: { emoji: '💬', label: 'Do przegadania', severity: 'Marginalny' },
  green: { emoji: '✅', label: 'Zielona flaga', severity: null },
};

/** Tailwind classes for the coloured edge of each flag (decorative). */
export const flagBorderClass: Record<FlagType, string> = {
  red: 'border-flag-red',
  yellow: 'border-flag-yellow',
  talk: 'border-flag-talk',
  green: 'border-flag-green',
};
