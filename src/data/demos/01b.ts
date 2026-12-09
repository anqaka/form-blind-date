/**
 * Test 1B „Placeholder znika”: texts for both demo pages, verbatim from
 * docs/scenarios/date-01.md, section 5 (form: 01-contact.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';
import { contactTexts } from './01-contact';

/** 5.1 */
export const texts = {
  h1: contactTexts.h1,
  context: 'Pan Kontakt przysłał kolegę, Placeholdera, żeby się za niego przedstawił.',
};

/** 5.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055), DevTools and scanner as in 1A (D-059). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'Sprawdź kontrast tekstu w pustym polu (np. w {en:DevTools} albo narzędziem do kontrastu).',
      'W {en:DevTools} (panel Accessibility) sprawdź „Nazwę” każdego pola.',
      'Uruchom [[skaner dostępności]] i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: [
      'Kliknij pole „Twoje imię”, wpisz coś i kliknij następne pole. Wróć wzrokiem: czy wiesz, co to było za pole?',
      'Wypełnij wszystkie pola, a potem sprawdź, czy da się poznać przeznaczenie każdego z nich.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do pierwszego pola, wpisz coś i przejdź Tabem dalej.',
      'Wypełnij wszystkie pola i zanotuj, czy nadal widać, czego dotyczy każde z nich.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem przez puste pola, a potem przez wypełnione. Zanotuj, co słychać w obu przypadkach.',
      'Niezależnie od tego, co słychać, spójrz na ekran: czy przy wypełnionym polu widać, czego dotyczy?',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź kolejno przez puste pola. Wpisz coś w jedno z nich i wróć do niego. Zanotuj, co słychać w obu przypadkach.',
      'Niezależnie od tego, co słychać, spójrz na ekran: czy przy wypełnionym polu widać, czego dotyczy?',
    ],
  },
];
