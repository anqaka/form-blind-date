/**
 * Test 3F „Koperta zamiast słów”: texts and the field for both demo pages, verbatim from
 * docs/scenarios/date-03.md, section 9.
 */
import type { TestStep } from '../../components/TestSteps.astro';
import type { SurveyField } from './03-survey';

/** 9.1, the same on both versions. Button and message as in 3.2 (PO, 2026-12-03: unchanged for now). */
export const texts = {
  h1: 'Zaproszenie na kolejną randkę',
  context: 'Pan Ankieta chce wysłać zaproszenie na kolejną randkę.',
};

/**
 * 9.2 / 9.3: the label is the one difference.
 * - test: the envelope is the whole label, an image named „ikona”, so the field is called „ikona”,
 * - fixed: the visible text „E-mail na kolejne zaproszenie”, the envelope next to it hidden (decoration).
 */
export const fields = (version: 'test' | 'fixed'): SurveyField[] => [
  version === 'test'
    ? { name: 'email', label: 'ikona', type: 'email', autocomplete: 'email', icon: 'named' }
    : { name: 'email', label: 'E-mail na kolejne zaproszenie', type: 'email', autocomplete: 'email', icon: 'decorative' },
];

/** 9.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: ['W {en:DevTools} (panel Accessibility) sprawdź „Nazwę” pola i tekst alternatywny ikony.'],
  },
  {
    text: '**Mysz:**',
    substeps: ['Spójrz na pole. Czy wiesz, co wpisać? Czy bez ikony też byłoby to jasne?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem do pola i zanotuj, co mówi Ci etykieta.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pola. Zanotuj, co ogłasza czytnik.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do pola. Zanotuj, co ogłasza czytnik.',
    ],
  },
];
