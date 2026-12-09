/**
 * Test 4G „Echo”: texts for both demo pages, verbatim from docs/scenarios/date-04.md,
 * section 10 (form: 04-profile.ts, 3.3).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 10.1, the same on both versions. */
export const texts = {
  h1: 'Twój profil',
  context: 'Pan Profil lubi, jak się go słucha.',
};

/** 10.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: ['W {en:DevTools} porównaj „Nazwę” i „Opis” pola „E-mail”.'],
  },
  {
    text: '**Mysz:**',
    substeps: ['Spójrz na formularz. Czy wizualnie widać różnicę między wersjami?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem przez pola. Zanotuj, czy widać różnicę.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pola „E-mail”. Zanotuj, co ogłasza czytnik (opis może pojawić się po krótkiej pauzie).',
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
