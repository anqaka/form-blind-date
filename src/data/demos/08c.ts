/**
 * Test 8C „Pamiętliwy”: texts for both demo pages, verbatim from docs/scenarios/date-08.md,
 * section 6 (form: 08-dance.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

export const texts = {
  context: 'Pan Rejestracja długo pamięta Ci błąd, nawet gdy już wszystko naprawisz.',
};

/** 6.1 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: ['Wpisz e-mail „ola” i kliknij „Zapisz nas”.', 'Popraw e-mail na „ola@example.com”. Zanotuj, czy błąd zniknął.'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Wpisz e-mail „ola” i naciśnij Enter na „Zapisz nas”.', 'Przejdź do pola „E-mail” i popraw na „ola@example.com”. Zanotuj, czy błąd zniknął.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Wpisz e-mail „ola” i aktywuj „Zapisz nas”. Zanotuj, co ogłasza czytnik.',
      'Przejdź do pola „E-mail” i popraw na „ola@example.com”. Wyjdź z pola i wróć do niego. Zanotuj, czy czytnik nadal ogłasza błąd.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Wpisz e-mail „ola” i aktywuj „Zapisz nas”. Zanotuj, co ogłasza czytnik.',
      'Przejdź do pola „E-mail” i popraw na „ola@example.com”. Przejdź do innego pola i wróć. Zanotuj, czy czytnik nadal ogłasza błąd.',
    ],
  },
];
