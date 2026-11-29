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

/**
 * Flag names in any grammatical form, as they may follow the emoji in running text
 * ("czerwona flaga", "czerwoną flagę", "żółtej flagi", "do przegadania", "Zielona flaga").
 */
const flagNameAfterEmoji: Record<FlagType, RegExp> = {
  red: /^️?\s+(?:\*\*)?czerwon\p{L}*\s+flag\p{L}*/iu,
  yellow: /^️?\s+(?:\*\*)?żółt\p{L}*\s+flag\p{L}*/iu,
  talk: /^️?\s+(?:\*\*)?do\s+przegadania/iu,
  green: /^️?\s+(?:\*\*)?zielon\p{L}*\s+flag\p{L}*/iu,
};

/** Regex alternation of all flag emojis, for building other patterns. */
export const FLAG_EMOJI_PATTERN = Object.values(flags)
  .map((flag) => flag.emoji)
  .join('|');

/**
 * Returns the first flag emoji that is NOT followed by its own flag name, or null.
 * "🚩 czerwoną flagę" is fine; "🚩." or "🚩 żółta flaga" is not.
 */
export const findStandaloneFlagEmoji = (text: string): string | null => {
  for (const [type, flag] of Object.entries(flags) as [FlagType, Flag][]) {
    let index = text.indexOf(flag.emoji);
    while (index !== -1) {
      const after = text.slice(index + flag.emoji.length);
      if (!flagNameAfterEmoji[type].test(after)) return flag.emoji;
      index = text.indexOf(flag.emoji, index + flag.emoji.length);
    }
  }
  return null;
};

/** Tailwind classes for the coloured edge of each flag (decorative). */
export const flagBorderClass: Record<FlagType, string> = {
  red: 'border-flag-red',
  yellow: 'border-flag-yellow',
  talk: 'border-flag-talk',
  green: 'border-flag-green',
};
