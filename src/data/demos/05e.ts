/**
 * Test 5E „Prawie wszystko”: tester steps for both demo pages, verbatim from docs/scenarios/date-05.md,
 * section 8 (form: 05-delivery.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 8.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} sprawdź atrybut `autocomplete` każdego pola. Zanotuj, czy któregoś brakuje.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: [
      'Kliknij pole „Imię” i wybierz zapisany adres. Sprawdź, czy wypełniły się wszystkie pola, także „Numer mieszkania”.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'To samo klawiaturą.',
    ],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA, {en:VoiceOver}, {en:TalkBack}:** po autouzupełnieniu przejdź przez pola i zanotuj, które zostały puste.',
    ],
  },
];
