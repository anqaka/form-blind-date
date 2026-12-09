/**
 * Test 5F „Liścik do bukietu”: tester steps for the demo page, verbatim from docs/scenarios/date-05.md,
 * section 9 (form: 05-delivery.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 9.2 Kroki testera („Co sprawdzić”). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} sprawdź, czy pola mają atrybut `autocomplete`.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: [
      'Zastanów się: czy te pola pytają o dane o Tobie?',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem przez pola i wyślij formularz.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem przez pola. Zanotuj, co ogłasza czytnik.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź kolejno przez pola. Zanotuj, co ogłasza czytnik.',
    ],
  },
];
