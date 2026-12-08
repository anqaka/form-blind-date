/**
 * Date 5, „Gdzie wysłać kwiaty?”: the forms of every demo page (docs/scenarios/date-05.md, sections 3–9).
 * Texts verbatim from the scenario. No validation (3.3): the form only says where the flowers go.
 *
 * Tests 5A–5E share one form (AddressForm). The two versions of a test differ only in one attribute
 * (autocomplete or the phone field's type). Field ids and names are neutral („pole1”…„pole8”, 4.2 note)
 * in every version, so Chrome cannot guess the purpose from them and the versions stay identical.
 */

export type AddressTestId = '5A' | '5B' | '5C' | '5D' | '5E';
export type Version = 'test' | 'fixed';

export interface AddressField {
  /** Neutral id and `name` (4.2 note). */
  name: string;
  /** What the field asks for (used by the code, never shown). */
  key: 'imie' | 'nazwisko' | 'ulica' | 'mieszkanie' | 'kod' | 'miasto' | 'telefon' | 'email';
  label: string;
  type: 'text' | 'tel' | 'email';
  /** 3.3: the base value, used by every corrected version. */
  autocomplete: string;
}

/** 3.3, in this order. */
export const addressFields: AddressField[] = [
  { name: 'pole1', key: 'imie', label: 'Imię', type: 'text', autocomplete: 'given-name' },
  { name: 'pole2', key: 'nazwisko', label: 'Nazwisko', type: 'text', autocomplete: 'family-name' },
  { name: 'pole3', key: 'ulica', label: 'Ulica i numer', type: 'text', autocomplete: 'address-line1' },
  { name: 'pole4', key: 'mieszkanie', label: 'Numer mieszkania', type: 'text', autocomplete: 'address-line2' },
  { name: 'pole5', key: 'kod', label: 'Kod pocztowy', type: 'text', autocomplete: 'postal-code' },
  { name: 'pole6', key: 'miasto', label: 'Miasto', type: 'text', autocomplete: 'address-level2' },
  { name: 'pole7', key: 'telefon', label: 'Telefon do kuriera', type: 'tel', autocomplete: 'tel-national' },
  { name: 'pole8', key: 'email', label: 'E-mail do potwierdzenia', type: 'email', autocomplete: 'email' },
];

export const addressTexts = {
  h1: 'Gdzie wysłać kwiaty?',
  button: 'Wyślij kwiaty',
  /** 3.3: after sending, in the status region under the button. */
  sent: (name: string, city: string) => `Kwiaty w drodze do: ${name}, ${city}.`,
  /** 3.3: „puste pola” (no name or no city). */
  sentEmpty: 'Kwiaty w drodze. Pani Dostawa trochę zgaduje adres.',
  /** 7 note: 5D only, the same in both versions. */
  phone: (phone: string) => `Kurier zadzwoni pod: ${phone}.`,
  phoneEmpty: 'Kurier zadzwoni pod: brak numeru.',
};

export interface AddressTest {
  context: string;
  /** autocomplete of a field in this version; undefined = no attribute. */
  autocomplete: (field: AddressField, version: Version) => string | undefined;
  /** 5C, test version: autocomplete="off" on the form too. */
  formOff?: (version: Version) => boolean;
  /** 5D: the phone field's type in this version. */
  phoneType?: (version: Version) => 'number' | 'tel';
  /** 5D: the success message also says the phone number. */
  sayPhone?: boolean;
}

const base = (f: AddressField) => f.autocomplete;

export const addressTests: Record<AddressTestId, AddressTest> = {
  // 4.2: no field has autocomplete.
  '5A': {
    context: 'Pani Dostawa prosi o adres do wysyłki kwiatów.',
    autocomplete: (f, v) => (v === 'test' ? undefined : base(f)),
  },
  // 5.2: first name and surname swapped.
  '5B': {
    context: 'Pani Dostawa tym razem coś pamięta.',
    autocomplete: (f, v) => {
      if (v === 'fixed') return base(f);
      if (f.key === 'imie') return 'family-name';
      if (f.key === 'nazwisko') return 'given-name';
      return base(f);
    },
  },
  // 6.2: the form and every field have autocomplete="off".
  '5C': {
    context: 'Pani Dostawa twierdzi, że to dla Twojego bezpieczeństwa.',
    autocomplete: (f, v) => (v === 'test' ? 'off' : base(f)),
    formOff: (v) => v === 'test',
  },
  // 7.2: the phone field is type="number"; autocomplete as in 3.3 in both versions (7.1).
  '5D': {
    context: 'Pani Dostawa potrzebuje numeru dla kuriera.',
    autocomplete: base,
    phoneType: (v) => (v === 'test' ? 'number' : 'tel'),
    sayPhone: true,
  },
  // 8.2: „Numer mieszkania” has no autocomplete.
  '5E': {
    context: 'Pani Dostawa pamięta prawie wszystko.',
    autocomplete: (f, v) => (v === 'test' && f.key === 'mieszkanie' ? undefined : base(f)),
  },
};

/** 3.2 „Twoja notatka”: fictional data, the same in every test. */
export const noteIntro = 'Dane do demo, fikcyjne. Zapisz je w przeglądarce jako adres, żeby sprawdzić autouzupełnianie.';
export const noteItems = [
  { label: 'Imię', value: 'Ola' },
  { label: 'Nazwisko', value: 'Testowa' },
  { label: 'Ulica i numer', value: 'ul. Kwiatowa 12' },
  { label: 'Numer mieszkania', value: '3' },
  { label: 'Kod pocztowy', value: '00-001' },
  { label: 'Miasto', value: 'Warszawa' },
  { label: 'Telefon', value: '600 100 200' },
  { label: 'E-mail', value: 'ola.test@example.com' },
];
export const noteHow = {
  summary: 'Jak zapisać adres w przeglądarce?',
  text: 'Chrome na komputerze i Androidzie: Ustawienia → Autouzupełnianie i hasła → Dane kontaktowe, Adresy → Dodaj. W polu adresu wpisz „ul. Kwiatowa 12”, a numer mieszkania „3” w drugiej linii wewnątrz pola adresu. Możesz też wypełnić formularz w wersji poprawionej i zgodzić się, gdy Chrome zaproponuje zapisanie adresu. Więcej na stronie',
  linkText: '„Narzędzia”',
  /** D-078: the top of /tools until its section #autouzupelnianie exists (docs/backlog.md). */
  href: '/tools',
};

/** 9.1, test 5F „Liścik do bukietu”. */
export const cardNote = {
  h1: 'Liścik do bukietu',
  context: 'Pani Dostawa pyta jeszcze, co napisać na liściku i jaką wstążkę wybrać.',
  textLabel: 'Treść liściku',
  ribbonLabel: 'Kolor wstążki',
  ribbons: ['Czerwona', 'Różowa', 'Złota', 'Bez wstążki'],
  button: 'Dodaj liścik',
  sent: (ribbon: string) => `Liścik dodany. Wstążka: ${ribbon}.`,
};
