/**
 * Test 6C „Kiedy jedziemy?”: texts and data for both demo pages, verbatim from
 * docs/scenarios/date-06.md, section 6.
 */
import type { TestStep } from '../../components/TestSteps.astro';

export interface DateField {
  /** id and `name` */
  name: string;
  label: string;
  /** Width in characters (6.1) */
  chars: 2 | 4;
}

/** 6.1, in this order. */
export const fields: DateField[] = [
  { name: 'dzien', label: 'Dzień', chars: 2 },
  { name: 'miesiac', label: 'Miesiąc', chars: 2 },
  { name: 'rok', label: 'Rok', chars: 4 },
];

/** 6.1 */
export const texts = {
  h1: 'Kiedy jedziemy?',
  context: 'Pan Filtr pyta o datę wyjazdu. Powiedz mu to w swoim tempie.',
  legend: 'Kiedy jedziemy?',
  /** Linked to the fieldset with aria-describedby, in both versions. */
  hint: 'Na przykład 13 01 2027',
  button: 'Zapisz termin',
  /** The date exactly as typed (trimmed), joined with dots: „Zapisano termin: 13.01.2027” */
  saved: (day: string, month: string, year: string) => `Zapisano termin: ${day}.${month}.${year}`,
  /** Any field empty */
  missing: 'Uzupełnij dzień, miesiąc i rok.',
};

/**
 * 6.4 Kroki testera („Co sprawdzić”): mouse, keyboard, screen reader. The same list on both pages;
 * both versions have the button, so the list can name it.
 */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: [
      'Kliknij pole „Dzień” i wpisz „13”. Zanotuj, w którym polu jest kursor.',
      'Kliknij z powrotem w „Dzień” i popraw na „12”.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do „Dzień” i wpisz „13”.',
      'Zorientuj się, że miało być „12”, i spróbuj to poprawić. Zanotuj, gdzie jest fokus.',
      'Wpisz cały termin, przejdź do „Zapisz termin” i naciśnij Enter. Zanotuj, gdzie jest fokus.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pola „Dzień”. Sprawdź, czy czytnik odczytuje podpowiedź „Na przykład 13 01 2027”.',
      'Wpisz „13”. Zanotuj, w którym polu jesteś według czytnika.',
      'Spróbuj poprawić dzień na „12”. Zanotuj, gdzie jest fokus.',
      'Aktywuj „Zapisz termin” i sprawdź, czy czytnik ogłasza komunikat, a fokus zostaje na przycisku.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do pola „Dzień”, sprawdź, czy czytnik odczytuje podpowiedź, i wpisz „13”.',
      'Spróbuj poprawić dzień na „12”. Zanotuj, czy klawiatura ekranowa się nie zamyka i czy czytnik informuje o zmianie pola.',
      'Aktywuj „Zapisz termin” i zanotuj, co ogłasza czytnik.',
    ],
  },
];
