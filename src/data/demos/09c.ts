/**
 * Test 9C „Szept w dymku”: tester steps for both demo pages, verbatim from docs/scenarios/date-09.md,
 * section 6 (form: 09-account.ts). The TalkBack step does not name the „i” icon, because the corrected
 * version has none (D-044, D-075).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 6.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: ['Wpisz „123” i kliknij „Dołącz”. Przeczytaj komunikat.', 'Poszukaj wskazówki, jak poprawić kod. Gdzie jest?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Wpisz „123” i wyślij formularz. Spróbuj dotrzeć do wskazówki samą klawiaturą.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** wpisz „123”, wyślij i posłuchaj komunikatu. Zanotuj, czy słychać, jaki kod jest poprawny.',
      '**{en:VoiceOver}:** to samo. Zanotuj, czy słychać, jaki kod jest poprawny.',
      '**{en:TalkBack}:** to samo. Jeśli przy komunikacie jest coś jeszcze, spróbuj tego dotknąć i zanotuj, co się stało.',
    ],
  },
];
