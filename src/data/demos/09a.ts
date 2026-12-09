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
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** wpisz „rower1” i wyślij formularz. Zanotuj, co słychać po wysłaniu. Potem wróć do pola (Shift + Tab) i zanotuj, co słychać.',
      '**{en:VoiceOver}:** wpisz „rower1” i wyślij formularz. Zanotuj, co słychać.',
      '**{en:TalkBack}:** wpisz „rower1” na klawiaturze ekranowej, stuknij dwukrotnie „Załóż konto” i zanotuj, co {en:TalkBack} ogłasza.',
    ],
  },
];
