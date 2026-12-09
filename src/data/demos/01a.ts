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
  /** Both versions: sending an empty form (4.1). The same on both, so the twins differ only in the labels. */
  emptyMessage: 'Pusto? Napisz choć kilka słów.',
};

/** 4.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: ['W {en:DevTools} (panel Accessibility) sprawdź „Nazwę” każdego pola.', 'Uruchom [[skaner dostępności]] i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet.'],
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
    group: 'screen-reader',
    substeps: [
      '**NVDA:** przejdź Tabem przez pola i zanotuj, co czytnik ogłasza przy każdym z nich.',
      '**{en:VoiceOver}:** przejdź Tabem przez pola i zanotuj, co słychać przy każdym z nich.',
      '**{en:TalkBack}:** przesuwaj palcem w prawo przez pola i zanotuj, co {en:TalkBack} ogłasza przy każdym z nich.',
    ],
  },
];
