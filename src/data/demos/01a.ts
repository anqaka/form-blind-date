/**
 * Test 1A „Jak masz na imię?”: texts for both demo pages, verbatim from
 * docs/scenarios/date-01.md, section 4 (form: 01-contact.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';
import { contactTexts } from './01-contact';

/** 4.1. The same context on both versions (approved by the PO, 2026-11-30). */
export const texts = {
  h1: contactTexts.h1,
  context: 'Pan Kontakt prosi o wiadomość.',
  /** Test version only: sending an empty form (4.2, D-055). A consequence of the bug, like 1C's „opcja 2”. */
  emptyMessage: 'Pusto? Trudno pisać, gdy nikt się nie przedstawił.',
};

/** 4.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: ['W DevTools (panel Accessibility) sprawdź „Nazwę” każdego pola.', 'Uruchom [[skaner dostępności]] i zanotuj, co zgłasza.'],
  },
  {
    text: '**Mysz:**',
    substeps: [
      'Spójrz na formularz. Czy wiesz, co wpisać w każde pole?',
      'Kliknij w każde pole po kolei i zanotuj, czy coś mówi Ci, czego dotyczy.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem przez wszystkie pola.', 'Przy każdym polu zanotuj, czy widać, czego dotyczy.'],
  },
  {
    text: '**Czytnik ekranu:**',
    substeps: [
      '**NVDA:** przejdź Tabem przez pola i zanotuj, co czytnik ogłasza przy każdym z nich.',
      '**VoiceOver:** przejdź Tabem przez pola i zanotuj, co słychać przy każdym z nich.',
      '**TalkBack:** przesuwaj palcem w prawo przez pola i zanotuj, co TalkBack ogłasza przy każdym z nich.',
    ],
  },
];
