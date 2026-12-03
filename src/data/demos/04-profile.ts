/**
 * Date 4, Pan Profil's profile in a dating app: what the shared demo components of the date need
 * (components/demos/04/*), verbatim from docs/scenarios/date-04.md, section 3. The rules run in the
 * browser, so they live here, without DOM.
 */

export interface ProfileField {
  /** id and `name` */
  name: 'imie' | 'miasto' | 'email';
  label: string;
  type: 'text' | 'email';
  autocomplete: string;
  /** 4E: obligatory fields get „ *” in the label and are checked when saving (8.1). */
  obligatory: boolean;
}

/** 3.3, in this order. */
export const profileFields: ProfileField[] = [
  { name: 'imie', label: 'Imię wyświetlane w profilu', type: 'text', autocomplete: 'given-name', obligatory: true },
  { name: 'miasto', label: 'Miasto', type: 'text', autocomplete: 'address-level2', obligatory: false },
  { name: 'email', label: 'E-mail', type: 'email', autocomplete: 'email', obligatory: true },
];

export const profileTexts = {
  button: 'Zapisz profil',
  /** 3.3: after saving (intercepted in JS), the same pattern in the whole date. */
  saved: 'Profil zapisany. Wygląda świetnie, przynajmniej na zdjęciu.',
  /** 3.3: every field empty after trimming spaces (4A, 4B, 4C, 4G; as in dates 1 and 3). */
  empty: 'Pusto? Napisz choć kilka słów.',
  /** 3.3: nothing chosen (4D; as in dates 1 and 3). */
  noChoice: 'Najpierw wybierz opcję.',
  /** 4E (8.1), above the form. */
  requiredNote: '* oznacza pole obowiązkowe',
  /** 4E (8.1): the error under an empty obligatory field. */
  requiredError: 'To pole jest obowiązkowe.',
  /** 4E (8.1, as in date 8): visually hidden before every error text. */
  errorPrefix: 'Błąd:',
};

/** 4D (section 7). */
export const timeOptions = [
  { value: 'rano', label: 'Rano' },
  { value: 'popoludniu', label: 'Po południu' },
  { value: 'wieczorem', label: 'Wieczorem' },
];

/** 4F (section 9): rows and columns of the table „Kiedy masz czas?”. */
export const scheduleDays = [
  { id: 'piatek', label: 'Piątek' },
  { id: 'sobota', label: 'Sobota' },
  { id: 'niedziela', label: 'Niedziela' },
];
export const scheduleTimes = [
  { id: 'rano', label: 'Rano' },
  { id: 'wieczorem', label: 'Wieczorem' },
];

/** 4F (9.1): „Zapisano: piątek wieczorem, sobota rano” or „Zapisano: brak wolnych terminów.”. */
export const scheduleSaved = (chosen: { day: string; time: string }[]): string =>
  chosen.length === 0
    ? 'Zapisano: brak wolnych terminów.'
    : `Zapisano: ${chosen.map((c) => `${c.day.toLowerCase()} ${c.time.toLowerCase()}`).join(', ')}`;
