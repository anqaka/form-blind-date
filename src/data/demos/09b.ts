/**
 * Test 9B „Nie ten format”: tester steps for both demo pages, verbatim from docs/scenarios/date-09.md,
 * section 5 (form: 09-account.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 5.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: [
      'Wpisz „14 lutego” i kliknij „Zapisz datę”. Przeczytaj komunikat.',
      'Popraw datę dokładnie według komunikatu i zapisz ponownie. Zanotuj, co się stało.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Zrób to samo klawiaturą. Zanotuj, czy komunikat zgadza się z instrukcją nad polem.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Wpisz „14 lutego” i aktywuj „Zapisz datę”. Zanotuj, co ogłasza czytnik i czy instrukcja i komunikat mówią to samo.',
      'Popraw datę dokładnie według komunikatu i zapisz ponownie. Zanotuj, co się stało.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Wpisz „14 lutego” i aktywuj „Zapisz datę”. Zanotuj, co ogłasza czytnik i czy instrukcja i komunikat mówią to samo.',
      'Popraw datę dokładnie według komunikatu i zapisz ponownie. Zanotuj, co się stało.',
    ],
  },
];
