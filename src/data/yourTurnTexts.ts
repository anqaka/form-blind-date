/**
 * Texts of „Twoja kolej”, verbatim from docs/product.md 5.1–5.4 (D-035). Single source:
 * components and scripts take them from here.
 *
 * Messages with a flag are returned as parts: plain strings and { flag } pieces.
 * A flag piece renders as the emoji (aria-hidden) followed by the flag name.
 */
import { flags, type FlagType } from './flags';
import { plainText } from './lang';
import { parseStageLabel, type DemoLink } from './scenes';

export const yourTurnTexts = {
  heading: 'Twoja kolej',
  subtitle: {
    Kandydat: 'Przetestuj kandydata samodzielnie',
    Kandydatka: 'Przetestuj kandydatkę samodzielnie',
  },
  indicatorPrefix: 'Testujesz na:',
  change: 'Zmień',
  compare: 'Porównaj z Ally',
  allySection: 'Werdykt swatki Ally',
  clear: 'Wyczyść moje werdykty z tej randki (wszystkie platformy)',
  noPlatform:
    'Wybierz najpierw, na czym testujesz. Twoje werdykty zapiszą się osobno dla każdej platformy.',
  yourPlatform: '(Twoja platforma)',
  cleared: 'Wyczyszczono Twoje werdykty z tej randki.',
  storageBlocked:
    'Ta przeglądarka nie pozwala zapisywać werdyktów. Możesz oceniać dalej, ale po zamknięciu strony werdykty znikną.',
  noChoice: 'Najpierw wybierz swój werdykt.',
} as const;

export type MessagePart = string | { flag: FlagType };

/** The message after „Porównaj z Ally” (product.md 5.4). */
export const compareMessage = (
  chosen: FlagType,
  ally: { flag: FlagType; predicted: boolean },
): MessagePart[] => {
  const same = chosen === ally.flag;
  const flag = { flag: ally.flag };
  if (ally.predicted) {
    return same
      ? ['Przewidywany werdykt Ally dla tej platformy: ', flag, ' (do potwierdzenia). Zgadza się z Twoim.']
      : ['Ally przewiduje inaczej: ', flag, ' (do potwierdzenia). Zobacz dlaczego poniżej.'];
  }
  return same
    ? ['Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.']
    : ['Ally widzi to inaczej: ', flag, '. Zobacz dlaczego poniżej.'];
};

/** Plain text of a message, e.g. for tests: emoji + space + flag name. */
export const messageText = (parts: MessagePart[]): string =>
  parts.map((p) => (typeof p === 'string' ? plainText(p) : `${flags[p.flag].emoji} ${flags[p.flag].label}`)).join('');

/**
 * Legend of a „Twój werdykt” group (product.md 5.1, D-037):
 * test → „Twój werdykt: test 6A”, stage → „Twój werdykt: test 7A, Etap 2, Megafon”.
 */
export const verdictLegend = (sceneId: string, link: DemoLink): string => {
  if (link.stage === undefined) return `Twój werdykt: test ${sceneId}`;
  const parsed = parseStageLabel(link.label);
  if (!parsed) throw new Error(`Stage label "${link.label}" does not look like "Wersja do testu: Etap N, Nazwa"`);
  return `Twój werdykt: test ${sceneId}, Etap ${parsed.stage}, ${parsed.name}`;
};
