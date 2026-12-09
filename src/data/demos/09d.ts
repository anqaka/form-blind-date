/**
 * Test 9D „Na serwetce”: tester steps for both demo pages, verbatim from docs/scenarios/date-09.md,
 * section 7 (form: 09-account.ts). „Narzędzia” first (D-055), with the panel name as in date 1 (D-059).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 7.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: ['Wpisz „600 100” i kliknij „Zapisz numer”. W {en:DevTools} (panel Accessibility) sprawdź „Opis” pola z błędem.'],
  },
  {
    text: '**Mysz:**',
    substeps: ['Wpisz „600 100” i kliknij „Zapisz numer”. Czy wizualnie widać różnicę między wersjami?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Zrób to samo klawiaturą. Zanotuj, gdzie jest fokus.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Wpisz „600 100” i aktywuj „Zapisz numer”. Zanotuj, co ogłasza czytnik po wysłaniu i gdzie jest fokus.',
      'Wróć do pola. Zanotuj, co ogłasza czytnik.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Wpisz „600 100” i aktywuj „Zapisz numer”. Zanotuj, co ogłasza czytnik i gdzie jest fokus.',
    ],
  },
];
