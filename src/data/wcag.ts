/**
 * Success criteria (KS) used in the series. Single source of truth.
 *
 * Polish names: "Wytyczne dla dostępności treści internetowych (WCAG) 2.2",
 * https://wcag.irdpl.pl/guidelines/22/ (copied 2026-11-28).
 * Note: the site does not state that it is an authorised translation.
 */

export type WcagLevel = 'A' | 'AA';

export interface SuccessCriterion {
  /** e.g. "3.2.2" */
  id: string;
  /** Polish name from wcag.irdpl.pl */
  name: string;
  level: WcagLevel;
  /** W3C "Understanding WCAG 2.2" page (English) */
  understandingUrl: string;
  /** Polish text of the criterion on wcag.irdpl.pl */
  translationUrl: string;
}

const W3C = 'https://www.w3.org/WAI/WCAG22/Understanding/';
const PL = 'https://wcag.irdpl.pl/guidelines/22/#';

const criterion = (
  id: string,
  name: string,
  level: WcagLevel,
  w3cSlug: string,
  plAnchor: string,
): SuccessCriterion => ({
  id,
  name,
  level,
  understandingUrl: `${W3C}${w3cSlug}.html`,
  translationUrl: `${PL}${plAnchor}`,
});

export const wcag = {
  '1.1.1': criterion('1.1.1', 'Treść nietekstowa', 'A', 'non-text-content', 'tresc-nietekstowa'),
  '1.3.1': criterion('1.3.1', 'Informacje i relacje', 'A', 'info-and-relationships', 'informacje-i-relacje'),
  '1.4.1': criterion('1.4.1', 'Użycie koloru', 'A', 'use-of-color', 'uzycie-koloru'),
  '1.4.13': criterion('1.4.13', 'Treść spod kursora lub fokusu', 'AA', 'content-on-hover-or-focus', 'tresc-spod-kursora-lub-fokusu'),
  '1.3.2': criterion('1.3.2', 'Zrozumiała kolejność', 'A', 'meaningful-sequence', 'zrozumiala-kolejnosc'),
  '1.3.5': criterion('1.3.5', 'Określenie pożądanej wartości', 'AA', 'identify-input-purpose', 'okreslenie-pozadanej-wartosci'),
  '2.4.3': criterion('2.4.3', 'Kolejność fokusu', 'A', 'focus-order', 'kolejnosc-fokusu'),
  '2.4.6': criterion('2.4.6', 'Nagłówki i etykiety', 'AA', 'headings-and-labels', 'naglowki-i-etykiety'),
  '2.5.3': criterion('2.5.3', 'Etykieta w nazwie', 'A', 'label-in-name', 'etykieta-w-nazwie'),
  '3.2.2': criterion('3.2.2', 'Podczas wprowadzania danych', 'A', 'on-input', 'podczas-wprowadzania-danych'),
  '3.3.1': criterion('3.3.1', 'Identyfikacja błędu', 'A', 'error-identification', 'identyfikacja-bledu'),
  '3.3.2': criterion('3.3.2', 'Etykiety lub instrukcje', 'A', 'labels-or-instructions', 'etykiety-lub-instrukcje'),
  '3.3.3': criterion('3.3.3', 'Sugestie korekty błędów', 'AA', 'error-suggestion', 'sugestie-korekty-bledow'),
  '3.3.4': criterion('3.3.4', 'Zapobieganie błędom (prawnym, finansowym, w danych)', 'AA', 'error-prevention-legal-financial-data', 'zapobieganie-bledom-prawnym-finansowym-w-danych'),
  '3.3.7': criterion('3.3.7', 'Ponowny wpis', 'A', 'redundant-entry', 'ponowny-wpis'),
  '3.3.8': criterion('3.3.8', 'Dostępne uwierzytelnianie (minimum)', 'AA', 'accessible-authentication-minimum', 'dostepne-uwierzytelnianie-minimum'),
  '4.1.2': criterion('4.1.2', 'Nazwa, rola, wartość', 'A', 'name-role-value', 'nazwa-rola-wartosc'),
  '4.1.3': criterion('4.1.3', 'Komunikaty o stanie', 'AA', 'status-messages', 'komunikaty-o-stanie'),
} as const satisfies Record<string, SuccessCriterion>;

export type CriterionId = keyof typeof wcag;

/** W3C technique families, by code prefix. */
const techniqueFolders: Record<string, string> = {
  G: 'general',
  H: 'html',
  C: 'css',
  ARIA: 'aria',
  SCR: 'client-side-script',
  F: 'failures',
};

/** "G80" → https://www.w3.org/WAI/WCAG22/Techniques/general/G80 */
export const techniqueUrl = (code: string): string => {
  const prefix = code.match(/^[A-Z]+/)?.[0] ?? '';
  const folder = techniqueFolders[prefix];
  if (!folder) throw new Error(`Unknown WCAG technique code: ${code}`);
  return `https://www.w3.org/WAI/WCAG22/Techniques/${folder}/${code}`;
};

/** "3.2.2 Podczas wprowadzania danych (A)" */
export const formatCriterion = (id: CriterionId): string => {
  const c = wcag[id];
  return `${c.id} ${c.name} (${c.level})`;
};
