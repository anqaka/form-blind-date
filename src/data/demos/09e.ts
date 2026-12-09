/**
 * Test 9E „Żargon”: tester steps for both demo pages, verbatim from docs/scenarios/date-09.md,
 * section 8 (form: 09-account.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 8.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: ['Wpisz „20” i kliknij „Zarezerwuj salę”. Przeczytaj komunikat. Czy od razu wiesz, co wpisać?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Zrób to samo klawiaturą.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** wpisz „20”, wyślij i posłuchaj komunikatu. Zanotuj, jak czytnik odczytuje „[1;12]”.',
      '**{en:VoiceOver}:** to samo. Zanotuj, jak {en:VoiceOver} odczytuje „[1;12]”.',
      '**{en:TalkBack}:** to samo.',
    ],
  },
];
