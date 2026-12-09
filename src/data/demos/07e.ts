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
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** naciśnij „Umówmy się”. Zanotuj, co słychać i gdzie jest fokus. Naciśnij Tab i zanotuj, dokąd prowadzi.',
      '**{en:VoiceOver}:** naciśnij „Umówmy się”. Zanotuj, co słychać i gdzie jest kursor {en:VoiceOver}. Naciśnij Tab i zanotuj, dokąd prowadzi.',
      '**{en:TalkBack}:** stuknij dwukrotnie „Umówmy się” i przesuń palcem w prawo. Zanotuj, co słychać i gdzie jest fokus {en:TalkBack}.',
    ],
  },
];
