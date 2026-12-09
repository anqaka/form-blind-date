/**
 * Texts and rules of the dates summary (`/summary`, D-107, D-109), verbatim from
 * docs/pages/summary.md. Single source: the page and its script take them from here.
 * The functions are pure (no page code), so tests can check every state of „Co na to swatka Ally?”.
 */
import { flags, type FlagType } from './flags';
import { platformOrder, platforms, type PlatformId } from './platforms';
import type { AllyAnswers } from './allyAnswers';

export const summaryTexts = {
  title: 'Bilans randek',
  intro: 'Tu zbierasz swoje werdykty ze wszystkich randek i checklistę do audytu formularzy. Wszystko zapisuje się tylko w tej przeglądarce. Nic nie jest wysyłane.',
  scope: 'Bilans obejmuje randki 1–9. Randki 10, 11 i 12 są w przygotowaniu: Ally ustala termin, prawdopodobnie dopiero po Nowym Roku.',
  storageBlocked:
    'Ta przeglądarka nie pozwala zapisywać danych, więc bilans nie widzi Twoich werdyktów z innych stron. Checklistę możesz odhaczać dalej, ale po zamknięciu strony zaznaczenia znikną.',
  allySaysHeading: 'Co na to swatka Ally?',
  verdictsHeading: 'Twoje werdykty',
  checklistHeading: 'Checklista do audytu',
  checklistIntro: 'Kroki z „Jak sprawdzić?” wszystkich randek. Odhaczaj je w trakcie audytu albo wydrukuj.',
  startFirstDate: 'Zacznij od pierwszej randki',
  seeDifferences: 'Zobacz różnice w werdyktach',
  columns: { test: 'Test', yours: 'Twój werdykt', ally: 'Werdykt Ally', match: 'Zgodność' },
  noVerdict: 'Brak werdyktu',
  allyHidden: 'Pokaże się po Twojej ocenie',
  match: 'Zgadza się',
  mismatch: 'Różni się',
  clearVerdicts: 'Wyczyść wszystkie moje werdykty',
  clearVerdictsQuestion: 'Usunąć werdykty ze wszystkich randek? Tego nie da się cofnąć.',
  verdictsCleared: 'Wyczyszczono wszystkie Twoje werdykty.',
  clearChecklist: 'Wyczyść checklistę',
  clearChecklistQuestion: 'Usunąć wszystkie zaznaczenia z checklisty? Tego nie da się cofnąć.',
  checklistCleared: 'Wyczyszczono checklistę.',
  confirm: 'Wyczyść wszystko',
  cancel: 'Anuluj',
} as const;

/** „Werdykty z randki 6” (table caption). */
export const tableCaption = (dateNumber: number): string => `Werdykty z randki ${dateNumber}`;

/** „Oceniono 12 z 50 testów.” */
export const counterText = (rated: number, total: number): string => `Oceniono ${rated} z ${total} testów.`;

/** „Zgadza się dla: macOS i Android” */
export const matchForText = (ids: PlatformId[]): string => `Zgadza się dla: ${joinAnd(ids.map((id) => platforms[id].system))}`;

const joinAnd = (items: string[]): string =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} i ${items.at(-1)}` : (items[0] ?? '');

/** Ally's flags grouped by platform, for the table: [{ label: 'macOS i Android', flag: 'red' }, …]; label empty when one flag fits all. */
export const allyFlagGroups = (answers: AllyAnswers): { label: string; flag: FlagType }[] => {
  const order: FlagType[] = [];
  for (const p of platformOrder) if (!order.includes(answers[p].flag)) order.push(answers[p].flag);
  if (order.length === 1) return [{ label: '', flag: order[0] }];
  return order.map((flag) => ({
    label: joinAnd(platformOrder.filter((p) => answers[p].flag === flag).map((p) => platforms[p].system)),
    flag,
  }));
};

/** „🚩 Czerwona flaga” as plain text (tests). */
export const flagText = (flag: FlagType): string => `${flags[flag].emoji} ${flags[flag].label}`;

/* ---------- „Co na to swatka Ally?” (D-109) ---------- */

/** Thresholds in one place (D-109 (4)). */
export const ALLY_SAYS_THRESHOLDS = {
  /** Fewer ratings than this: „za mało”. */
  minRated: 5,
  /** Agreement from 80%: high. */
  high: 0.8,
  /** Agreement from 50%: medium; below: low. */
  medium: 0.5,
  /** One direction with at least 65% of the differences: „surowiej” or „łagodniej”; otherwise „raz tak, raz tak”. */
  direction: 0.65,
} as const;

/** Severity order (D-109 (2)): red is the most serious. */
const SEVERITY: FlagType[] = ['red', 'yellow', 'talk', 'green'];

export interface TallySlot {
  date: string;
  link: string;
  answers: AllyAnswers;
}

export interface Tally {
  total: number;
  rated: number;
  agree: number;
  /** Differences where the tester chose a more serious flag than Ally. */
  stricter: number;
  /** Differences where the tester chose a lighter flag than Ally. */
  lenient: number;
}

export type MatchResult = { kind: 'match' } | { kind: 'match-for'; platforms: PlatformId[] } | { kind: 'mismatch' };

/**
 * One rated test (D-109 (3)): it matches when the tester's flag is Ally's flag on at least one
 * platform. A flag that fits only some platforms is „Zgadza się dla: …”.
 */
export const matchResult = (chosen: FlagType, answers: AllyAnswers): MatchResult => {
  const matching = platformOrder.filter((p) => answers[p].flag === chosen);
  if (matching.length === 0) return { kind: 'mismatch' };
  if (matching.length === platformOrder.length) return { kind: 'match' };
  return { kind: 'match-for', platforms: matching };
};

/** Counts over all tests (stages count separately, D-109 (3)). */
export const tally = (slots: TallySlot[], verdictOf: (slot: TallySlot) => FlagType | undefined): Tally => {
  const result: Tally = { total: slots.length, rated: 0, agree: 0, stricter: 0, lenient: 0 };
  for (const slot of slots) {
    const chosen = verdictOf(slot);
    if (!chosen) continue;
    result.rated++;
    if (matchResult(chosen, slot.answers).kind !== 'mismatch') {
      result.agree++;
      continue;
    }
    // The direction is measured against Ally's most serious flag.
    const allyMost = Math.min(...platformOrder.map((p) => SEVERITY.indexOf(slot.answers[p].flag)));
    if (SEVERITY.indexOf(chosen) < allyMost) result.stricter++;
    else result.lenient++;
  }
  return result;
};

/** 1 → „Po 1 ocenie”, more → „Po 3 ocenach”. */
const afterRatings = (n: number): string => (n === 1 ? 'Po 1 ocenie' : `Po ${n} ocenach`);

/** Polish „few” form: 2–4, 22–24…, but not 12–14. */
const isFew = (n: number): boolean => n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14);

/** „Został Ci jeszcze 1 test.” / „Zostały Ci jeszcze 3 testy.” / „Zostało Ci jeszcze 7 testów.” */
const remainingTests = (n: number): string =>
  n === 1 ? 'Został Ci jeszcze 1 test.' : isFew(n) ? `Zostały Ci jeszcze ${n} testy.` : `Zostało Ci jeszcze ${n} testów.`;

export const allySaysTexts = {
  general: 'Pokaż mi swoje werdykty, a powiem Ci, czy do siebie pasujemy.',
  none: 'Zaglądasz na koniec przed pierwszą randką? Rozumiem, też czytam ostatnią stronę najpierw. Ale tu zakończenie piszesz Ty.',
  few: (n: number) => `${afterRatings(n)} nawet ja nie wiem, czy do siebie pasujemy. Wróć, jak poznasz więcej kandydatów.`,
  high: (x: number, y: number) =>
    `Zgadzamy się w ${x} z ${y} testów. Zaczynam się zastanawiać, czy w ogóle jestem Ci potrzebna. Może czas przejąć moje biuro matrymonialne?`,
  medium: (x: number, y: number) =>
    `Zgadzamy się w ${x} z ${y} testów. Dobra para, każde z własnym zdaniem. Przy reszcie mamy o czym porozmawiać przy kawie.`,
  low: (x: number, y: number) =>
    `Zgadzamy się w ${x} z ${y} testów. Chyba do siebie nie pasujemy. Albo ja się nie sprawdziłam jako swatka, albo masz po prostu inny gust. W audycie i tak liczy się jedno: czy umiesz swój werdykt uzasadnić.`,
  stricter: 'Tam, gdzie ja daję żółtą flagę, Ty od razu wyciągasz czerwoną. Klienci będą Cię kochać. Programiści trochę mniej.',
  lenient: 'Dajesz formularzom drugą szansę. Pięknie. Tylko pamiętaj, że niektórzy kandydaci na nią nie zasłużyli.',
  mixed: 'Raz surowiej, raz łagodniej. Jak w życiu.',
  remaining: (n: number) => `${remainingTests(n)} Nie oceniam, ale kandydaci czekają.`,
  closing: 'Mam jeszcze trzech kandydatów. Ustalam terminy, pewnie po Nowym Roku. A potem? Kto wie, może poznasz tego jedynego.',
} as const;

export type Agreement = 'high' | 'medium' | 'low';
export type Direction = 'stricter' | 'lenient' | 'mixed';

export interface AllySays {
  /** Ally's lines, in order; the page adds the bold „Ally:” in front. */
  lines: string[];
  /** „Zacznij od pierwszej randki” under the lines (no verdicts yet). */
  startButton: boolean;
  /** „Zobacz różnice w werdyktach” under the lines (some verdicts differ). */
  differencesLink: boolean;
  /** For tests and the page's data attribute. */
  state: 'none' | 'few' | Agreement;
  direction?: Direction;
}

export const agreementLevel = (t: Tally): Agreement => {
  const share = t.agree / t.rated;
  return share >= ALLY_SAYS_THRESHOLDS.high ? 'high' : share >= ALLY_SAYS_THRESHOLDS.medium ? 'medium' : 'low';
};

export const directionOf = (t: Tally): Direction => {
  const differences = t.stricter + t.lenient;
  if (t.stricter / differences >= ALLY_SAYS_THRESHOLDS.direction) return 'stricter';
  if (t.lenient / differences >= ALLY_SAYS_THRESHOLDS.direction) return 'lenient';
  return 'mixed';
};

/** Ally's lines for this tally (D-109 (2)–(6), order in docs/pages/summary.md). */
export const allySays = (t: Tally): AllySays => {
  if (t.rated === 0) return { lines: [allySaysTexts.none], startButton: true, differencesLink: false, state: 'none' };
  if (t.rated < ALLY_SAYS_THRESHOLDS.minRated) {
    return { lines: [allySaysTexts.few(t.rated)], startButton: false, differencesLink: false, state: 'few' };
  }
  const level = agreementLevel(t);
  const lines: string[] = [allySaysTexts[level](t.agree, t.rated)];
  const differences = t.rated - t.agree;
  let direction: Direction | undefined;
  if (level !== 'high' && differences > 0) {
    direction = directionOf(t);
    lines.push(allySaysTexts[direction]);
  }
  const remaining = t.total - t.rated;
  if (remaining > 0) lines.push(allySaysTexts.remaining(remaining));
  lines.push(allySaysTexts.closing);
  return { lines, startButton: false, differencesLink: differences > 0, state: level, direction };
};

/* ---------- Checklist (D-107 (3)) ---------- */

/** Term tips ([[…]], D-055) become plain text in the checklist: no button inside a checkbox label. */
export const withoutTermTips = (text: string): string => text.replace(/\[\[([^\]]+)\]\]/gu, '$1');

/**
 * A „Jak sprawdzić?” step as a checklist point: the bold start is the label (without a trailing
 * colon, comma or full stop), the rest of the sentence is the description (may be empty).
 */
export const checklistPoint = (text: string): { label: string; description: string } => {
  const plain = withoutTermTips(text);
  const end = plain.indexOf('**', 2);
  if (!plain.startsWith('**') || end < 0) throw new Error(`Checklist step without a **bold** start: ${text}`);
  return {
    label: plain.slice(2, end).trim().replace(/[:,.]$/u, ''),
    description: plain.slice(end + 2).trim(),
  };
};

/** Row header of a test or a stage: „Test 6A: Dokąd jedziemy?”, „Test 7A, etap 2: Megafon”. */
export const testRowLabel = (sceneId: string, sceneTitle: string, stage?: { stage: number; name: string }): string =>
  stage ? `Test ${sceneId}, etap ${stage.stage}: ${stage.name}` : `Test ${sceneId}: ${sceneTitle}`;
