/**
 * Test 8D „Obrażony z góry”: texts for both demo pages, verbatim from docs/scenarios/date-08.md,
 * section 7 (form: 08-dance.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

export const texts = {
  context: 'Pan Rejestracja obraża się, zanim w ogóle cokolwiek powiesz.',
};

/** 7.1 Kroki testera („Co sprawdzić”): the same list on both pages, tools first (D-055). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: ['W {en:DevTools} sprawdź atrybut `aria-invalid` przed jakąkolwiek interakcją.'],
  },
  {
    text: '**Mysz:**',
    substeps: ['Spójrz na formularz przed wpisaniem czegokolwiek. Czy coś wskazuje na błąd?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem przez pola, nic nie wpisując. Zanotuj, czy coś wskazuje na błąd.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** zaraz po wejściu na stronę przejdź Tabem do pierwszego pola. Zanotuj, co słychać.',
      '**{en:VoiceOver}:** zaraz po wejściu na stronę przejdź Tabem do pierwszego pola. Zanotuj, co słychać.',
      '**{en:TalkBack}:** zaraz po wejściu na stronę przesuń palcem do pierwszego pola. Zanotuj, co słychać.',
    ],
  },
];
