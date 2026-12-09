/**
 * Test 5C „Udaje, że nie pamięta”: tester steps for both demo pages, verbatim from docs/scenarios/date-05.md,
 * section 6 (form: 05-delivery.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 6.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} sprawdź atrybut `autocomplete` formularza i każdego pola. Zanotuj, czy gdzieś jest wartość `off`.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: [
      'Kliknij pole „Imię” i zanotuj, czy przeglądarka proponuje zapisane dane.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do pola „Imię”, naciśnij strzałkę w dół i zanotuj, czy pojawiają się propozycje.',
    ],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** przejdź Tabem do pola „Imię” i zanotuj, co słychać.',
      '**{en:VoiceOver}:** to samo.',
      '**{en:TalkBack}:** stuknij dwukrotnie w pole „Imię” i sprawdź, czy nad klawiaturą ekranową są propozycje.',
    ],
  },
];
