/**
 * Test 7A „Co ugotujemy?”, four stages: texts for the four demo pages, verbatim from
 * docs/scenarios/date-07.md, 3.2, 5.2 and 5.4 (form: 07-recipes.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';
import type { RecipeMode } from './07-recipes';

export interface RecipeStage {
  /** Link id on the date page (src/content/dates/07.md). */
  linkId: string;
  context: string;
  mode: RecipeMode;
  /** For „Etap N z 4: …”. */
  name: string;
  /** Bad stages: text of the link to the next stage (3.2). */
  next?: string;
}

/** 5.2, 3.2 */
export const stages = {
  1: { linkId: '7a-1', context: 'Pani Wyszukiwarka szuka w milczeniu.', mode: 'silent', name: 'Milczy', next: 'Poproś, żeby mówiła, co się dzieje' },
  2: { linkId: '7a-2', context: 'Po prośbie, żeby mówiła, co się dzieje.', mode: 'megaphone', name: 'Megafon', next: 'Poproś, żeby się uspokoiła' },
  3: { linkId: '7a-3', context: 'Po prośbie, żeby się uspokoiła.', mode: 'scattered', name: 'Roztargniona', next: 'Daj jej jeszcze jedną szansę' },
  4: { linkId: '7a-fixed', context: 'Za czwartym razem: czeka, aż skończysz.', mode: 'fixed', name: 'Idealnie' },
} satisfies Record<1 | 2 | 3 | 4, RecipeStage>;

/** 5.4 Kroki testera („Co sprawdzić”): the same list on all four stages. */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} (panel {en:Elements}) znajdź element, w którym pojawia się komunikat o wynikach. Sprawdź, czy jest na stronie od załadowania, czy pojawia się dopiero po wpisaniu tekstu, i czy ma `role="status"`, `role="alert"` albo `aria-live`.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: ['Kliknij pole „Szukaj przepisu” i wpisz „pomidor”. Zanotuj, co zmienia się na stronie.', 'Wymaż wpis i wpisz „xyz”.'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do pola „Szukaj przepisu” i wpisz powoli „pomidor”.',
      'Wymaż i wpisz „xyz”. Zanotuj, czy fokus cały czas zostaje w polu.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pola „Szukaj przepisu” i wpisz powoli „pomidor”. Zanotuj, co ogłasza czytnik i kiedy.',
      'Wymaż wpis i wpisz „xyz”. Zanotuj, co ogłasza czytnik.',
      'Kontrola komunikatu powtórzonego: wpisz „pomidor”, wymaż ostatnią literę i wpisz ją ponownie. Zanotuj, czy komunikat pada znowu.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do pola „Szukaj przepisu” i wpisuj „pomidor” na klawiaturze ekranowej, nie zamykając jej. Zanotuj, czy komunikaty nie zagłuszają echa klawiatury.',
      'Wymaż wpis i wpisz „xyz”. Zanotuj, co ogłasza czytnik.',
      'Kontrola komunikatu powtórzonego: wpisz „pomidor”, wymaż ostatnią literę i wpisz ją ponownie. Zanotuj, czy komunikat pada znowu.',
    ],
  },
];
