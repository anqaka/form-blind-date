/**
 * Test 4B „Przedstawia się jako input_23”: texts for both demo pages, verbatim from
 * docs/scenarios/date-04.md, section 5 (form: 04-profile.ts, 3.3).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 5.1, the same on both versions. */
export const texts = {
  h1: 'Twój profil',
  context: 'Pan Profil uzupełnia podstawowe dane.',
};

/** 5.2: the name that overrides the visible label „E-mail” (test version only). No lang="en" (PO, 2026-12-03). */
export const wrongName = 'input_23';

/**
 * 5.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055).
 * No scanner step: scanners usually do not report a name that differs from the label (PO, 2026-12-03).
 */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} sprawdź „Nazwę” pola „E-mail” i skąd pochodzi (panel Accessibility pokazuje źródło nazwy).',
      'Jeśli masz sterowanie głosem (Sterowanie głosem w macOS, {en:Voice Access} w Androidzie), spróbuj aktywować pole głosem: powiedz „kliknij E-mail” i zanotuj, co się stało.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: ['Spójrz na formularz. Czy coś zdradza różnicę między wersjami?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem przez pola. Zanotuj, czy wizualnie widać różnicę.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pola „E-mail”. Zanotuj, co ogłasza czytnik.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do pola „E-mail”. Zanotuj, co ogłasza czytnik.',
    ],
  },
];
