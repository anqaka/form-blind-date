/**
 * Date 7, form „Umówmy się na gotowanie” shared by tests 7D and 7E: texts verbatim from
 * docs/scenarios/date-07.md, 4.3, 8.1 and 9.1. No DOM.
 */

export interface MeetingField {
  /** id of the field (radio group: of its first option) and of its error („imie-error”). */
  id: string;
  /** Summary link (8.1). */
  link: string;
  /** Error under the field: without the label again (PO, 2026-12-09). */
  error: string;
}

export const meetingTexts = {
  requiredNote: 'Wszystkie pola są obowiązkowe.',
  nameLabel: 'Twoje imię',
  whenLegend: 'Kiedy?',
  emailLabel: 'Twój e-mail',
  button: 'Umówmy się',
  /** 7D: a correct submission (the details of success are test 7E). */
  sentShort: 'Umówione!',
};

/** 4.3, in this order. */
export const slots = [
  { id: 'kiedy-piatek', label: 'Piątek, 19:00' },
  { id: 'kiedy-sobota', label: 'Sobota, 18:00' },
  { id: 'kiedy-niedziela', label: 'Niedziela, 13:00' },
];

/** 8.1: summary links and field errors, in the order of the form. */
export const meetingFields = {
  name: { id: 'imie', link: 'Twoje imię: jak się do Ciebie zwracać?', error: 'Podaj imię, jak się do Ciebie zwracać?' },
  when: { id: 'kiedy', link: 'Kiedy?: wybierz termin', error: 'Wybierz termin' },
  email: { id: 'email', link: 'Twój e-mail: gdzie wysłać listę zakupów?', error: 'Podaj adres e-mail, na który wyślę listę zakupów.' },
} satisfies Record<string, MeetingField>;

/** 8.1 (PO, 2026-12-09): „Brakuje jeszcze 3 rzeczy, uzupełnij pola” / „… 2 rzeczy, uzupełnij pola” / „… jednej rzeczy, uzupełnij pole”. */
export const summaryHeading = (n: number): string =>
  n === 1 ? 'Brakuje jeszcze jednej rzeczy, uzupełnij pole' : `Brakuje jeszcze ${n} rzeczy, uzupełnij pola`;

/** 9.1: the success text of 7E, from the form („Umówione! Sobota, 18:00. Listę zakupów wyślę na …”). */
export const successText = (slot: string, email: string): string => `Umówione! ${slot}. Listę zakupów wyślę na ${email}`;

/** 4.3: the data filled in on 7E. */
export const prefilled = { name: 'Ola', slot: 'kiedy-sobota', email: 'ola.test@example.com' };

/**
 * What the form does after a correct „Umówmy się” (8.1, 9.2):
 * - short: 7D, „Umówione!” in the status region, focus stays,
 * - vanish: 7E test version, the form is removed and a plain paragraph takes its place (focus is lost),
 * - focus: 7E „fokus”, the form is removed, an h2 (tabindex="-1") takes its place and gets focus,
 * - status: 7E „komunikat”, the form stays and the status region says the success text, focus stays.
 */
export type MeetingSuccess = 'short' | 'vanish' | 'focus' | 'status';
