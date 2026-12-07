/**
 * Date 9, „Kalendarz randek”: the forms of every demo page (docs/scenarios/date-09.md, sections 3–9).
 * Texts verbatim from the scenario. The rules run in the browser (SuggestionForm and LoginForm
 * scripts), so they live here, without DOM.
 *
 * Tests 9A–9E have one field each and share one form (SuggestionForm). The two versions of a test
 * differ only in the error text (9A, 9B, 9E), the place of the hint (9C) or the link between the
 * error and the field (9D). An empty field always gets the same message in both versions (3.4, D-075).
 */

export type SuggestionTestId = '9A' | '9B' | '9C' | '9D' | '9E';
export type Version = 'test' | 'fixed';

export interface SuggestionField {
  /** id and `name` */
  name: string;
  label: string;
  type: 'text' | 'password' | 'tel';
  autocomplete: string;
  inputmode?: 'numeric';
  autocapitalize?: 'characters';
  /** Instruction under the label, linked with aria-describedby in both versions. */
  hint?: string;
  /** „Pokaż hasło” next to the field (9A). */
  toggle?: boolean;
}

export interface SuggestionTest {
  h1: string;
  context: string;
  field: SuggestionField;
  button: string;
  /** 3.4: the message for an empty field (or spaces only), the same in both versions. */
  empty: string;
  /** The error for a non-empty, wrong value in this version, or null when the value is correct. */
  error: (value: string, version: Version) => string | null;
  /** The success message in the status region under the button. */
  success: (value: string) => string;
  /**
   * 9D (D-083): a general announcement after the button with an error, the same in both versions,
   * in a live region under the button, visible (D-084); the message itself is not live (the test version does not link it).
   */
  announceError?: string;
}

/** Before every error text, visually hidden (3.2, point 2). */
export const errorPrefix = 'Błąd:';

/** 9A, corrected version (D-081). */
const passwordRequirements = 'Hasło jest zbyt słabe. Hasło musi zawierać co najmniej 8 znaków, 1 cyfrę i jedną wielką literę.';

export const passwordToggle = { show: 'Pokaż hasło', hide: 'Ukryj hasło' };

/** 9A: the rule (4.1); the value is correct when nothing is missing. */
export const missingInPassword = (value: string): string[] => {
  const missing: string[] = [];
  if ([...value].length < 8) missing.push('co najmniej 8 znaków');
  if (!/\d/.test(value)) missing.push('cyfry');
  if (!/\p{Lu}/u.test(value)) missing.push('wielkiej litery');
  return missing;
};

/** 9C: the hint; in the test version only in the title of the „i” icon (6.2). */
/** 9B: the instruction in both versions and the error of the corrected version (the same text, as in 2A). */
const dateFormatRight = 'Wpisz dzień, miesiąc i rok, oddzielone kropkami (DD.MM.RRRR), np. 14.02.2027.';

export const codeHint = 'Kod ma 6 znaków: litery i cyfry, np. AB12CD.';
export const codeIconLabel = 'Więcej informacji';

export const suggestionTests: Record<SuggestionTestId, SuggestionTest> = {
  // 4. „Za słabe”
  '9A': {
    h1: 'Załóż wspólne konto',
    context: 'Pani Hasło prosi o hasło do Waszego wspólnego kalendarza.',
    field: {
      name: 'haslo',
      label: 'Hasło do kalendarza',
      type: 'password',
      autocomplete: 'new-password',
      // D-079: a general instruction in both versions, so the test version gives no suggestion at all.
      hint: 'Wprowadź silne hasło.',
      toggle: true,
    },
    button: 'Załóż konto',
    empty: 'Podaj hasło.',
    error: (value, version) => {
      if (missingInPassword(value).length === 0) return null;
      // D-081: the corrected version always gives every requirement.
      return version === 'test' ? 'Hasło jest zbyt słabe.' : passwordRequirements;
    },
    success: () => 'Konto założone. Pani Hasło jest pod wrażeniem.',
  },
  // 5. „Nie ten format” (no inputmode: a numeric keyboard may have no full stop, D-075).
  // D-079: the format in words, the symbols only as an addition, as in test 2A (screen readers skip the full stops).
  '9B': {
    h1: 'Wasza rocznica',
    context: 'Pani Hasło zapisuje datę Waszej rocznicy.',
    field: { name: 'data-rocznicy', label: 'Data rocznicy', type: 'text', autocomplete: 'off', hint: dateFormatRight },
    button: 'Zapisz datę',
    empty: 'Podaj datę rocznicy.',
    // Exactly DD.MM.RRRR, without checking that the date exists (5.1).
    error: (value, version) => {
      if (/^\d{2}\.\d{2}\.\d{4}$/.test(value.trim())) return null;
      return version === 'test'
        ? 'Wpisz miesiąc, dzień i rok, oddzielone ukośnikami (MM/DD/RRRR), np. 02/14/2027.'
        : dateFormatRight;
    },
    success: (value) => `Zapisano: ${value.trim()}. Pani Hasło już kupuje kwiaty.`,
  },
  // 6. „Szept w dymku”
  '9C': {
    h1: 'Dołącz do kalendarza',
    context: 'Pani Hasło wysłała Ci kod zaproszenia do wspólnego kalendarza.',
    field: { name: 'kod', label: 'Kod zaproszenia', type: 'text', autocomplete: 'off', autocapitalize: 'characters' },
    button: 'Dołącz',
    empty: 'Podaj kod zaproszenia.',
    // Exactly 6 characters, letters A–Z and digits only, any case (6.1).
    error: (value, version) => {
      if (/^[a-z0-9]{6}$/i.test(value.trim())) return null;
      return version === 'test' ? 'Nieprawidłowy kod.' : `Nieprawidłowy kod. ${codeHint}`;
    },
    success: () => 'Dołączono do kalendarza. Pierwsza randka już w planach.',
  },
  // 7. „Na serwetce”: the same text in both versions; the test version does not link it (SuggestionForm).
  '9D': {
    h1: 'Numer do przypomnień',
    context: 'Pani Hasło będzie przypominać SMS-em o randkach.',
    field: { name: 'telefon', label: 'Telefon do przypomnień', type: 'tel', autocomplete: 'tel-national' },
    button: 'Zapisz numer',
    empty: 'Podaj numer telefonu.',
    // Exactly 9 digits, spaces removed first (7.1).
    error: (value) => (/^\d{9}$/.test(value.replace(/\s+/g, '')) ? null : 'Numer musi mieć 9 cyfr, np. 600100200.'),
    success: () => 'Zapisano numer. Przypomnienia już się szykują.',
    announceError: 'Błąd w polu Telefon do przypomnień.',
  },
  // 8. „Żargon”
  '9E': {
    h1: 'Przyjęcie rocznicowe',
    context: 'Pani Hasło rezerwuje salę na przyjęcie z okazji rocznicy.',
    field: { name: 'goscie', label: 'Liczba gości', type: 'text', autocomplete: 'off', inputmode: 'numeric' },
    button: 'Zarezerwuj salę',
    empty: 'Podaj liczbę gości.',
    // A whole number from 1 to 12 (8.1).
    error: (value, version) => {
      const trimmed = value.trim();
      if (/^\d+$/.test(trimmed) && Number(trimmed) >= 1 && Number(trimmed) <= 12) return null;
      return version === 'test'
        ? 'Błąd walidacji: wartość spoza zakresu [1;12].'
        : 'Wpisz liczbę od 1 do 12. Na większe przyjęcie sala jest za mała.';
    },
    // D-075: „1 gościa”, „2–12 gości”.
    success: (value) => {
      const count = Number(value.trim());
      return `Sala zarezerwowana dla ${count} ${count === 1 ? 'gościa' : 'gości'}.`;
    },
  },
};

/** The message for a value: the empty-field message, the version's error, or null when correct. */
export const suggestionMessage = (id: SuggestionTestId, value: string, version: Version): string | null => {
  const t = suggestionTests[id];
  return value.trim() === '' ? t.empty : t.error(value, version);
};

/** 9F „Nie zdradza sekretów” (section 9): one version only, the test version. */
export const login = {
  h1: 'Zaloguj się do kalendarza',
  context: 'Pani Hasło pilnuje Waszego kalendarza. Spróbuj się zalogować.',
  /** 3.3, „Twoja notatka” */
  email: 'ola.test@example.com',
  password: 'Rower-Plaza-42',
  emailLabel: 'E-mail',
  passwordLabel: 'Hasło',
  button: 'Zaloguj się',
  /** Empty fields (D-075): under each empty field. */
  emailEmpty: 'Podaj swój adres e-mail.',
  passwordEmpty: 'Podaj hasło.',
  /** Both fields filled, wrong data: above the form, linked with both fields. */
  wrong: 'Nieprawidłowy e-mail lub hasło.',
  success: 'Zalogowano. Witaj w Waszym kalendarzu!',
  forgot: 'Nie pamiętasz hasła?',
  forgotText: 'W prawdziwym serwisie na Twój e-mail przyszedłby teraz link do ustawienia nowego hasła.',
};

/** 9F: e-mail without spaces at the ends and in any case; the password exactly. */
export const loginCorrect = (email: string, password: string) =>
  email.trim().toLowerCase() === login.email && password === login.password;
