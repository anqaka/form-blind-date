/**
 * Test 5B „Pamięta, ale nie to”: tester steps for both demo pages, verbatim from docs/scenarios/date-05.md,
 * section 5 (form: 05-delivery.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 5.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} sprawdź, czy wartość `autocomplete` każdego pola pasuje do jego etykiety.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: [
      'Kliknij pole „Imię” i wybierz zapisany adres. Sprawdź, co trafiło do pól „Imię” i „Nazwisko”.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do pola „Imię”, wybierz propozycję strzałkami i Enterem. Sprawdź wypełnione pola.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pola „Imię”, wybierz zapisany adres i przejdź Tabem przez pola „Imię” i „Nazwisko”. Zanotuj, co ogłasza czytnik.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do pola „Imię”, otwórz klawiaturę ekranową, wybierz propozycję nad klawiaturą i przejdź kolejno przez pola „Imię” i „Nazwisko”. Zanotuj, co ogłasza czytnik.',
    ],
  },
];
