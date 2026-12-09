/**
 * Test 4C „Podpowiedź z widzenia”: texts for both demo pages, verbatim from
 * docs/scenarios/date-04.md, section 6.
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 6.1, the same on both versions. */
export const texts = {
  h1: 'O mnie',
  context: 'Pan Profil pisze kilka zdań o sobie.',
};

/** 6.1: the field and its instruction (not enforced, PO 2026-12-03). */
export const aboutTexts = {
  label: 'O mnie',
  hint: 'Napisz co najmniej 50 znaków. Nie podawaj numeru telefonu ani adresu.',
};

/** 6.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: ['W {en:DevTools} sprawdź „Opis” pola (Description).'],
  },
  {
    text: '**Mysz:**',
    substeps: ['Przeczytaj instrukcję. Czy wizualnie widać różnicę między wersjami?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem do pola. Zanotuj, czy instrukcja jest widoczna obok.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** przejdź Tabem do pola „O mnie”. Zanotuj, czy instrukcja jest odczytywana razem z polem.',
      '**{en:VoiceOver}:** przejdź do pola i zanotuj, czy instrukcja jest odczytywana (może pojawić się po krótkiej pauzie).',
      '**{en:TalkBack}:** przesuń palcem do pola. Zanotuj, czy instrukcja jest odczytywana razem z polem.',
    ],
  },
];
