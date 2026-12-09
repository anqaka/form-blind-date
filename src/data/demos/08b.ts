/**
 * Test 8B „Zapominalski”: texts for both demo pages, verbatim from docs/scenarios/date-08.md,
 * section 5 (form: 08-dance.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

export const texts = {
  context: 'Pan Rejestracja zapomina o problemie, gdy tylko odwrócisz wzrok.',
};

/** 5.1 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: ['Zostaw wszystkie pola puste i kliknij „Zapisz nas”.', 'Kliknij w pole „Twoje imię”, a później „E-mail”, nic nie wpisując. Spójrz na pole „Twoje imię”.'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Zostaw wszystkie pola puste i naciśnij Enter na „Zapisz nas”. Wróć do pola „Twoje imię” (Shift + Tab).',
      'Naciśnij Tab, nic nie wpisując. Spójrz na pole „Twoje imię”.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Wyślij pusty formularz i wróć do pola „Twoje imię”.',
      'Przejdź Tabem do następnego pola, a potem wróć. Zanotuj, czy przy „Twoje imię” nadal słychać błąd.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Wyślij pusty formularz i wróć do pola „Twoje imię”.',
      'Przejdź do następnego elementu, a potem wróć. Zanotuj, czy przy „Twoje imię” nadal słychać błąd.',
    ],
  },
];
