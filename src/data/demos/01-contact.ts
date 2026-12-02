/**
 * Date 1, form „Napisz do mnie” shared by tests 1A, 1B and 1E (docs/scenarios/date-01.md, 3.2).
 * Texts verbatim from the scenario.
 */

export interface ContactField {
  /** id and `name` */
  name: string;
  label: string;
  type: 'text' | 'email' | 'textarea';
  autocomplete?: string;
  /** 1E: obligatory fields have „ *” in the label and `required` (8.1). */
  obligatory: boolean;
}

/** 3.2, in this order. */
export const contactFields: ContactField[] = [
  { name: 'imie', label: 'Twoje imię', type: 'text', autocomplete: 'given-name', obligatory: true },
  { name: 'email', label: 'Twój e-mail', type: 'email', autocomplete: 'email', obligatory: true },
  { name: 'wiadomosc', label: 'Wiadomość', type: 'textarea', obligatory: false },
];

export const contactTexts = {
  h1: 'Napisz do Pana Kontakta',
  button: 'Wyślij wiadomość',
  /** After sending (intercepted in JS), identical in every version. */
  sent: 'Wiadomość wysłana. Pan Kontakt odpisze… kiedyś.',
  /** 1E, corrected version only: before the first field (8.3). */
  requiredNote: '* oznacza pole obowiązkowe',
};
