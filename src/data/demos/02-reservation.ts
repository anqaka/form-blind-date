/**
 * Date 2, form „Zarezerwuj nam stolik” shared by tests 2A, 2B and 2C (docs/scenarios/date-02.md, 3.2).
 * Texts verbatim from the scenario.
 */

export const reservationTexts = {
  h1: 'Zarezerwuj nam stolik',
  button: 'Zarezerwuj',
  /** After a valid value, identical in both versions (3.2). */
  booked: (value: string) => `Zarezerwowane: ${value}`,
};

/** Which rule checks the value. Identical in both versions of a test (3.2). */
export type ReservationRule = 'date' | 'phone' | 'people';

/** The value is trimmed first; an empty field is wrong too (same error message). */
export const isValid: Record<ReservationRule, (value: string) => boolean> = {
  /** 2A: DD.MM.RRRR, e.g. 12.12.2026 (format only). */
  date: (value) => /^\d{2}\.\d{2}\.\d{4}$/.test(value),
  /** 2B: exactly 9 digits, no spaces, no +48. */
  phone: (value) => /^\d{9}$/.test(value),
  /** 2C: from 1 to 6 people. */
  people: (value) => /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 6,
};

/** The one field of a test. */
export interface ReservationField {
  /** id and `name` */
  name: string;
  label: string;
  type: 'text' | 'tel';
  inputmode?: 'text' | 'numeric';
  autocomplete?: string;
  rule: ReservationRule;
  /** „Komunikat błędu” from the test's table. */
  error: string;
}
