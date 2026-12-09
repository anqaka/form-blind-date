/**
 * Test 7B „Masz jakieś alergie?”: texts for both demo pages, verbatim from docs/scenarios/date-07.md,
 * section 6 (form: AllergyForm.astro).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 6.1, 6.3 */
export const allergyTexts = {
  h1: 'Masz jakieś alergie?',
  context: 'Zanim ugotujecie coś razem, Pani Wyszukiwarka pyta o alergie.',
  legend: 'Masz jakieś alergie pokarmowe?',
  no: 'Nie',
  yes: 'Tak',
  yesHint: 'Zapytam: na co?',
  fieldLabel: 'Na co masz alergię?',
  button: 'Gotujemy!',
  empty: 'Napisz, na co masz alergię.',
  saved: (value: string) => `Zapisane. Gotujemy bez: ${value}`,
  savedNone: 'Zapisane. Gotujemy bez ograniczeń.',
  /** Corrected version only (6.3). */
  added: 'Dodano pole: Na co masz alergię?',
  removed: 'Usunięto pole: Na co masz alergię?',
};

/** 6.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'Wybierz „Tak”. W {en:DevTools} (panel {en:Elements}) sprawdź, gdzie w kodzie jest pole „Na co masz alergię?”: przed przyciskiem „Gotujemy!” czy za nim.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: ['Kliknij „Tak”. Zanotuj, co zmieniło się na stronie i gdzie pojawiło się nowe pole.'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem do grupy i wybierz strzałką „Tak”.', 'Naciśnij Tab. Zanotuj, dokąd trafia fokus.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do grupy opcji i wybierz „Tak”. Zanotuj, co ogłasza czytnik.',
      'Przejdź Tabem dalej. Zanotuj, co ogłasza czytnik.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do „Tak” i aktywuj je.',
      'Przejdź do następnego elementu. Zanotuj, jaki to element.',
    ],
  },
];
