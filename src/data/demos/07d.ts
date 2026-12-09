/**
 * Test 7D „Umówmy się”: texts for both demo pages, verbatim from docs/scenarios/date-07.md, section 8
 * (form: 07-meeting.ts, MeetingForm.astro).
 */
import type { TestStep } from '../../components/TestSteps.astro';

export const texts = {
  h1: 'Umówmy się na gotowanie',
  context: 'Pani Wyszukiwarka chce ustalić szczegóły.',
};

/** 8.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'Bez wypełniania kliknij „Umówmy się”. W {en:DevTools} (panel {en:Accessibility}) sprawdź, czy pola z błędami są oznaczone jako nieprawidłowe i czy ich „Opis” zawiera treść błędu.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: ['Bez wypełniania kliknij „Umówmy się”. Zanotuj, co pojawiło się na stronie.', 'Kliknij pierwszy link w podsumowaniu i zanotuj, dokąd prowadzi.'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do „Umówmy się” i naciśnij Enter. Zanotuj, gdzie jest fokus.',
      'Dojdź do pierwszego linku w podsumowaniu i naciśnij Enter. Zanotuj, gdzie jest fokus.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Bez wypełniania formularza aktywuj „Umówmy się”. Zanotuj, co ogłasza czytnik i gdzie jest fokus.',
      'Aktywuj pierwszy link w podsumowaniu.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Bez wypełniania formularza aktywuj „Umówmy się”. Zanotuj, co ogłasza czytnik i gdzie jest fokus.',
    ],
  },
];
