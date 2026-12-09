/**
 * Test 9A „Za słabe”: tester steps for both demo pages, verbatim from docs/scenarios/date-09.md,
 * section 4 (form: 09-account.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 4.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: [
      'Wpisz „rower” i kliknij „Załóż konto”. Przeczytaj komunikat.',
      'Popraw hasło na podstawie komunikatu. Ile prób było potrzebnych?',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Wpisz „rower1”, przejdź Tabem do „Załóż konto” i naciśnij Enter. Zanotuj, gdzie jest fokus i co mówi komunikat.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Wpisz „rower1” i aktywuj „Załóż konto”. Zanotuj, co ogłasza czytnik i gdzie jest fokus.',
      'Wróć do pola. Zanotuj, co ogłasza czytnik.',
      'Popraw hasło na podstawie komunikatu i spróbuj ponownie. Zanotuj, ile prób było potrzebnych.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Wpisz „rower1” i aktywuj „Załóż konto”. Zanotuj, co ogłasza czytnik i gdzie jest fokus.',
      'Popraw hasło na podstawie komunikatu i spróbuj ponownie. Zanotuj, ile prób było potrzebnych.',
    ],
  },
];
