/**
 * Test 4D „Każdy sobie”: texts for both demo pages, verbatim from docs/scenarios/date-04.md,
 * section 7 (options: 04-profile.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 7.1, the same on both versions. */
export const texts = {
  h1: 'Ulubiona pora randki',
  context: 'Pan Profil zaznacza, kiedy najchętniej się umawia.',
};

/** 7.1: the visible question above the options (a paragraph or the legend). */
export const timeQuestion = 'Kiedy najchętniej się umawiasz?';

/** 7.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: ['W {en:DevTools} sprawdź, czy opcje są w elemencie z rolą „group” albo „radiogroup” i jaką ma nazwę.'],
  },
  {
    text: '**Mysz:**',
    substeps: ['Spójrz na pytanie i opcje. Czy wizualnie widać różnicę między wersjami?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem do opcji i poruszaj się strzałkami. Zanotuj, czy obie wersje działają tak samo.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pierwszej opcji. Zanotuj, czy przed nią czytnik ogłasza pytanie.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do pierwszej opcji. Zanotuj, czy czytnik ogłasza pytanie albo nazwę grupy.',
    ],
  },
];
