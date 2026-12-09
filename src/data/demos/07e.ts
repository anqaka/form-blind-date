/**
 * Test 7E „Umówione!”: texts for the three demo pages, verbatim from docs/scenarios/date-07.md,
 * section 9 (form: 07-meeting.ts, MeetingForm.astro).
 */
import type { TestStep } from '../../components/TestSteps.astro';

export const texts = {
  h1: 'Umówione?',
  context: 'Wszystko wypełnione. Zostało tylko kliknąć.',
};

/** 9.3 Kroki testera („Co sprawdzić”): the same list on all three pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: ['Kliknij „Umówmy się”. Zanotuj, co zmieniło się na stronie.'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem do „Umówmy się” i naciśnij Enter. Zanotuj, gdzie jest fokus.', 'Naciśnij Tab i zanotuj, dokąd prowadzi.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Aktywuj „Umówmy się”. Zanotuj, co ogłasza czytnik i gdzie jest fokus.',
      'Naciśnij Tab i zanotuj, dokąd prowadzi.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Aktywuj „Umówmy się” i przejdź do następnego elementu. Zanotuj, co ogłasza czytnik i gdzie jest fokus.',
    ],
  },
];
