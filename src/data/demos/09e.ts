/**
 * Test 9E „Żargon”: tester steps for both demo pages, verbatim from docs/scenarios/date-09.md,
 * section 8 (form: 09-account.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 8.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: ['Wpisz „20” i kliknij „Zarezerwuj salę”. Przeczytaj komunikat. Czy od razu wiesz, co wpisać?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Zrób to samo klawiaturą.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Wpisz „20” i aktywuj „Zarezerwuj salę”. Zanotuj, jak czytnik odczytuje „[1;12]” i czy od razu wiesz, co wpisać.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Wpisz „20” i aktywuj „Zarezerwuj salę”. Zanotuj, jak czytnik odczytuje „[1;12]” i czy od razu wiesz, co wpisać.',
    ],
  },
];
