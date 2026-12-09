/**
 * Test 3A „Pole 1, Pole 2”: texts for both demo pages, verbatim from
 * docs/scenarios/date-03.md, section 4 (form: 03-survey.ts, 3.2).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 4.1, the same on both versions. */
export const texts = {
  h1: 'Jak było?',
  context: 'Pan Ankieta prosi o kilka słów po randce.',
};

/** 4.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055; PO, 2026-12-03). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: ['Uruchom [[skaner dostępności]] i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet.'],
  },
  {
    text: '**Mysz:**',
    substeps: ['Przeczytaj etykiety. Czy wiesz, co wpisać w każde pole, bez zgadywania?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem przez pola i przy każdym zanotuj, czy etykieta mówi, czego dotyczy.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** przejdź Tabem przez pola i zanotuj, co słychać przy każdym z nich.',
      '**{en:VoiceOver}:** przejdź Tabem przez pola i zanotuj, co słychać przy każdym z nich.',
      '**{en:TalkBack}:** przesuwaj palcem w prawo przez pola i zanotuj, co {en:TalkBack} ogłasza.',
      'Zanotuj, czy z samego odczytu wiadomo, co wpisać.',
    ],
  },
];
