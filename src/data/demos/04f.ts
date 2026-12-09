/**
 * Test 4F „Grafik bez podpisów”: texts for both demo pages, verbatim from
 * docs/scenarios/date-04.md, section 9 (rows and columns: 04-profile.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 9.1, the same on both versions. */
export const texts = {
  h1: 'Kiedy masz czas?',
  context: 'Pan Profil zaznacza w tabeli, kiedy ma czas na randkę.',
};

/** 9.1: the table's <caption>. */
export const scheduleCaption = 'Kiedy masz czas?';

/** 9.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055, D-059). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} sprawdź „Nazwę” pól wyboru i to, czy nagłówki mają rolę „columnheader” i „rowheader”.',
      'Uruchom [[skaner dostępności]] i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: ['Zaznacz „Piątek, Wieczorem”. Czy wizualnie widać różnicę między wersjami?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem przez pola wyboru. Zanotuj, czy widać, który termin zaznaczasz.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem przez pola wyboru. Zanotuj, co ogłasza czytnik.',
      'Poruszaj się po tabeli komórka po komórce. Zanotuj, czy czytnik ogłasza nagłówki wierszy i kolumn.',
      'Aktywuj pole wyboru „Piątek, Wieczorem”. Zanotuj, co ogłasza czytnik.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź kolejno przez tabelę. Zanotuj, co ogłasza czytnik przy każdym polu.',
      'Aktywuj pole wyboru „Piątek, Wieczorem”. Zanotuj, co ogłasza czytnik.',
    ],
  },
];
