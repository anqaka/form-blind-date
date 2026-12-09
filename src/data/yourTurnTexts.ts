/**
 * Texts of „Twoja kolej”, verbatim from docs/product.md 5.1–5.4 (D-035, D-058). Single source:
 * components and scripts take them from here.
 *
 * Messages with a flag are returned as parts: plain strings and { flag } pieces.
 * A flag piece renders as the emoji (aria-hidden) followed by the flag name.
 */
import { flags, type FlagType } from './flags';
import { plainText } from './lang';
import { parseStageLabel, type DemoLink } from './scenes';
import { platformOrder, formatPlatform, formatPlatformsWhere } from './platforms';
import type { AllyAnswers } from './allyAnswers';

export const yourTurnTexts = {
  heading: 'Twoja kolej',
  subtitle: {
    Kandydat: 'Przetestuj kandydata samodzielnie',
    Kandydatka: 'Przetestuj kandydatkę samodzielnie',
  },
  compare: 'Porównaj z Ally',
  allySection: 'Werdykt swatki Ally',
  clear: 'Wyczyść moje werdykty z tej randki',
  /** After the clear button (D-107 (6)). */
  seeSummary: 'Zobacz bilans randek',
  cleared: 'Wyczyszczono Twoje werdykty z tej randki.',
  storageBlocked:
    'Ta przeglądarka nie pozwala zapisywać werdyktów. Możesz oceniać dalej, ale po zamknięciu strony werdykty znikną.',
  noChoice: 'Najpierw wybierz swój werdykt.',
  /** Staged tests, every stage but the last: where the verdict section is (PO, 2026-12-09). */
  verdictAfterLastStage: 'Werdykt swatki Ally z uzasadnieniem jest niżej, pod oceną ostatniego etapu tego testu.',
} as const;

export type MessagePart = string | { flag: FlagType };

/**
 * The message after „Porównaj z Ally” (product.md 5.2, 5.4, D-058). The site does not know the
 * tester's platform, so:
 * - one Ally flag for every platform: the usual „Zgadza się…” / „Ally widzi to inaczej: …”,
 * - Ally's flag depends on the platform (6A): which platforms match and where Ally sees it differently
 *   („Na Windowsie z NVDA…”, PO 2026-12-03), or none.
 * A verdict that names several platforms (6A: macOS and Android, D-064) counts for each of them.
 */
export const compareMessage = (chosen: FlagType, answers: AllyAnswers): MessagePart[] => {
  const allyFlags = new Set(platformOrder.map((p) => answers[p].flag));
  if (allyFlags.size === 1) {
    const [allyFlag] = allyFlags;
    return chosen === allyFlag
      ? ['Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.']
      : ['Ally widzi to inaczej: ', { flag: allyFlag }, '. Zobacz dlaczego poniżej.'];
  }
  const matching = platformOrder.filter((p) => answers[p].flag === chosen);
  return matching.length > 0
    ? [
        `Zgadza się z werdyktem Ally dla: ${matching.map(formatPlatform).join(', ')}. ${formatPlatformsWhere(platformOrder.filter((p) => !matching.includes(p)))} Ally widzi to inaczej. Zobacz dlaczego poniżej.`,
      ]
    : ['Ally widzi to inaczej. Zobacz werdykty dla poszczególnych platform poniżej.'];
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
