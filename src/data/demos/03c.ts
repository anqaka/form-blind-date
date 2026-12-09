/**
 * Test 3C „Wybierz…”: texts and the list for both demo pages, verbatim from
 * docs/scenarios/date-03.md, sections 3.3 and 6.
 */
import type { TestStep } from '../../components/TestSteps.astro';
import type { SurveyField } from './03-survey';

/** 6.1, the same on both versions. */
export const texts = {
  h1: 'Jak smakowała kolacja?',
  context: 'Pan Ankieta pyta o kolację.',
};

/** 3.3, in this order, „Wybierz…” (empty value) selected. 6.2 / 6.3: the label is the one difference. */
export const fields = (version: 'test' | 'fixed'): SurveyField[] => [
  {
    name: 'kolacja',
    // PO, 2026-12-03: „Oceń kolację” (earlier „Ocena kolacji”).
    label: version === 'test' ? 'Wybierz…' : 'Oceń kolację',
    type: 'select',
    options: [
      { value: '', label: 'Wybierz…' },
      { value: 'pyszna', label: 'Pyszna' },
      { value: 'dobra', label: 'Dobra' },
      { value: 'taka-sobie', label: 'Taka sobie' },
      { value: 'lepiej-nie-wspominac', label: 'Lepiej nie wspominać' },
    ],
  },
];

/** 6.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: ['Spójrz na listę, zanim ją otworzysz. Czy wiesz, co wybierasz?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem do listy. Zanotuj, czy etykieta mówi, czego dotyczy wybór.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** przejdź Tabem do listy i zanotuj, co słychać.',
      '**{en:VoiceOver}:** przejdź do listy i zanotuj, co słychać.',
      '**{en:TalkBack}:** przesuń palcem do listy i zanotuj, co {en:TalkBack} ogłasza.',
    ],
  },
];
