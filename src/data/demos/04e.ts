/**
 * Test 4E „Gwiazdki dla ozdoby”: texts for both demo pages, verbatim from
 * docs/scenarios/date-04.md, section 8 (form and error texts: 04-profile.ts, 3.3 and 8.1).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 8.1, the same on both versions. */
export const texts = {
  h1: 'Twój profil',
  context: 'Pan Profil zaznaczył, które pola są obowiązkowe.',
};

/** 8.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: ['W {en:DevTools} sprawdź, czy pole ma właściwość „required”.'],
  },
  {
    text: '**Mysz:**',
    substeps: ['Spójrz na formularz. Czy wiesz, które pola są obowiązkowe?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem przez pola. Zanotuj, czy obie wersje wyglądają tak samo.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pola „E-mail”. Zanotuj, czy czytnik ogłasza „wymagane”.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do pola „E-mail”. Zanotuj, czy czytnik ogłasza, że pole jest wymagane.',
    ],
  },
];
