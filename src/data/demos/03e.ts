/**
 * Test 3E „Wyślij czy wyślij?”: texts and the two forms for both demo pages, verbatim from
 * docs/scenarios/date-03.md, section 8.
 */
import type { TestStep } from '../../components/TestSteps.astro';
import { surveyTexts, type SurveyField } from './03-survey';

/** 8.1, the same on both versions. */
export const texts = {
  h1: 'Jak było?',
  context: 'Pan Ankieta dorzucił pod ankietą zapis do swojego newslettera.',
};

/** 8.1: two forms, one under the other, each with an h2, its own field and status region. */
export const surveyForm = {
  heading: 'Ankieta',
  fields: [{ name: 'podobalo', label: 'Co najbardziej Ci się podobało?', type: 'textarea', rows: 3 }] satisfies SurveyField[],
  sent: surveyTexts.sent,
};

export const newsletterForm = {
  heading: 'Newsletter Pana Ankiety',
  fields: [{ name: 'email', label: 'Twój e-mail', type: 'email', autocomplete: 'email' }] satisfies SurveyField[],
  sent: 'Zapisano do newslettera. Pierwsza ankieta już w drodze.',
};

/** 8.2 / 8.3: the button texts are the one difference. */
export const buttons = (version: 'test' | 'fixed') =>
  version === 'test' ? { survey: 'Wyślij', newsletter: 'Wyślij' } : { survey: 'Wyślij ankietę', newsletter: 'Zapisz się do newslettera' };

/** 8.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: ['Spójrz na przyciski bez czytania nagłówków. Czy wiesz, co robi każdy z nich?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem przez stronę. Zanotuj, czy przy każdym przycisku wiadomo, co zrobi.'],
  },
  {
    text: '**Czytnik ekranu:**',
    substeps: [
      '**NVDA:** otwórz listę przycisków (NVDA + F7, „Przyciski”). Zanotuj, czy da się je odróżnić.',
      '**{en:VoiceOver}:** otwórz pokrętło (VO + U) i przejdź do „Przycisków” albo „Pól formularza”. Zanotuj, czy da się je odróżnić.',
      '**{en:TalkBack}:** przesuwaj palcem przez stronę. Zanotuj, co {en:TalkBack} ogłasza przy każdym przycisku.',
    ],
  },
];
