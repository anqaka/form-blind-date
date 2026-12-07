/**
 * Date 8, form „Zapisz nas na kurs tańca” shared by every demo page (docs/scenarios/date-08.md,
 * 3.3–3.5). Texts verbatim from the scenario. The rules run in the browser (DanceClassForm's
 * script), so they live here, without DOM.
 */

export interface DanceField {
  /** id and `name` */
  name: 'imie' | 'email' | 'telefon';
  /** Visible label, with „ *” (3.3). */
  label: string;
  type: 'text' | 'email' | 'tel';
  autocomplete: string;
  /** Instruction under the label, linked with aria-describedby in every version (3.3). */
  hint?: string;
}

/** 3.3, in this order. */
export const danceFields: DanceField[] = [
  { name: 'imie', label: 'Twoje imię *', type: 'text', autocomplete: 'given-name' },
  { name: 'email', label: 'E-mail *', type: 'email', autocomplete: 'email' },
  { name: 'telefon', label: 'Telefon *', type: 'tel', autocomplete: 'tel-national', hint: '9 cyfr, np. 600100200' },
];

export const danceTexts = {
  h1: 'Zapisz nas na kurs tańca',
  requiredNote: '* oznacza pole obowiązkowe',
  button: 'Zapisz nas',
  /** 3.5, point 5: after a correct submission, in the status region. */
  sent: 'Zapisani! Pierwsza lekcja w czwartek o 19:00.',
  /** Before every error text, visually hidden (3.5, point 1). */
  errorPrefix: 'Błąd:',
  /** 8A, stage 2 only: one general message, in the summary region under the button (4.1, D-085). */
  general: 'Nieprawidłowe dane. Popraw formularz.',
};

/** 3.4 */
export const danceErrors = {
  imieEmpty: 'Wpisz swoje imię.',
  emailEmpty: 'Wpisz adres e-mail.',
  emailNoAt: 'Adres e-mail musi zawierać znak @, np. ola@example.com.',
  telefonEmpty: 'Wpisz numer telefonu.',
  telefonDigits: 'Numer telefonu musi mieć 9 cyfr.',
};

/**
 * The error for a field's value, or null when it is correct (3.4). Values are trimmed; spaces
 * inside a phone number are allowed („600 100 200” has 9 digits), any other non-digit is an error.
 */
export const danceError = (name: DanceField['name'], raw: string): string | null => {
  const value = raw.trim();
  switch (name) {
    case 'imie':
      return value === '' ? danceErrors.imieEmpty : null;
    case 'email':
      if (value === '') return danceErrors.emailEmpty;
      return value.includes('@') ? null : danceErrors.emailNoAt;
    case 'telefon':
      if (value === '') return danceErrors.telefonEmpty;
      return /^\d{9}$/.test(value.replace(/\s+/g, '')) ? null : danceErrors.telefonDigits;
  }
};

/**
 * How a version shows errors: the base behaviour (3.5) minus one element.
 * - fixed: the base behaviour (every corrected version, 8A stage 3),
 * - color-only: 8A stage 1 „Foch”: only the red border, focus stays on the button, nothing is said (D-067),
 * - color-and-general: 8A stage 2 „Po prośbie”: red borders and one general message under the button
 *   (the summary region, D-085), focus stays on the button,
 * - forgetful: 8B: the error disappears when you leave the field, even if the value is still wrong,
 * - grudge: 8C: the error stays after the value is corrected, until the next „Zapisz nas”,
 * - offended: 8D: aria-invalid="true" on every field from page load.
 */
export type DanceMode = 'fixed' | 'color-only' | 'color-and-general' | 'forgetful' | 'grudge' | 'offended';
