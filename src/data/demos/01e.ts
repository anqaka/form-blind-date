/**
 * Test 1E „Tajemnicze gwiazdki”: texts for both demo pages, verbatim from
 * docs/scenarios/date-01.md, section 8 (form: 01-contact.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';
import { contactTexts } from './01-contact';

/** 8.1 */
export const texts = {
  h1: contactTexts.h1,
  context: 'Pan Kontakt wszędzie stawia gwiazdki. Ciekawe, co znaczą.',
};

/** 8.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: ['Spójrz na formularz. Czy wiesz, które pola musisz wypełnić i skąd to wiesz?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem od początku strony do pierwszego pola. Zanotuj, czy po drodze widać wyjaśnienie gwiazdki.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** czytaj stronę od początku formularza strzałką w dół. Zanotuj, czy przed pierwszym polem pada wyjaśnienie gwiazdki i jak czytnik odczytuje „*”.',
      '**{en:VoiceOver}:** czytaj od początku formularza (VO + strzałka w prawo). Zanotuj, czy przed pierwszym polem pada wyjaśnienie gwiazdki i jak {en:VoiceOver} odczytuje „*”.',
      '**{en:TalkBack}:** przesuwaj palcem w prawo od początku formularza. Zanotuj, czy przed pierwszym polem pada wyjaśnienie gwiazdki.',
    ],
  },
];
