/**
 * Terms explained with a „?” button and a tooltip (D-055, TermTip.astro).
 * In any text rendered by InlineText, mark the phrase as [[skaner dostępności]]: the phrase stays
 * as it is and the button follows it. A marked phrase that is not listed here stops the build.
 */

export interface GlossaryTerm {
  /** Every form of the phrase that may be marked. */
  phrases: string[];
  /** Accessible name of the „?” button. */
  buttonName: string;
  /** Tooltip text, verbatim (D-055); English names as {en:…} (D-057). */
  text: string;
}

export const glossary: GlossaryTerm[] = [
  {
    phrases: ['skaner dostępności', 'Skaner dostępności', 'skanery dostępności'],
    buttonName: 'Co to jest skaner dostępności?',
    text: 'Narzędzia automatyczne sprawdzające dostępność. Nie podajemy tutaj konkretnego narzędzia, ponieważ wszystkie działają podobnie. Użyj tego, które lubisz najbardziej, może być w formie wtyczki do przeglądarki, np. {en:axe DevTools}, {en:ARC Toolkit}, {en:WAVE} itd. Jeśli nie wiesz, czego użyć, sprawdź link „Narzędzia” w stopce.',
  },
];

export const findTerm = (phrase: string): GlossaryTerm => {
  const term = glossary.find((t) => t.phrases.includes(phrase));
  if (!term) throw new Error(`[[${phrase}]] is not in src/data/glossary.ts`);
  return term;
};

/** [[phrase]] markers (the capture group keeps them when splitting). */
export const TERM_MARKER = /(\[\[[^\]]+\]\])/u;

let counter = 0;
/** A unique id for each tooltip on a page (static build, so a running number is enough). */
export const nextTermTipId = (): string => `term-tip-${++counter}`;
