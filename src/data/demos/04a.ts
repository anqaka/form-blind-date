/**
 * Test 4A „Podpis tylko na zdjęciu”: texts for both demo pages, verbatim from
 * docs/scenarios/date-04.md, section 4 (form: 04-profile.ts, 3.3).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 4.1, the same on both versions. */
export const texts = {
  h1: 'Twój profil',
  context: 'Pan Profil uzupełnia podstawowe dane.',
};

/** 4.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055, D-059). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} (panel Accessibility) sprawdź „Nazwę” każdego pola.',
      'Uruchom [[skaner dostępności]] i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: ['Kliknij w tekst etykiety „Miasto”. Zanotuj, czy kursor trafił do pola.'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem przez pola. Zanotuj, czy wizualnie widać różnicę między wersjami.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem przez pola. Zanotuj, co ogłasza czytnik.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź kolejno przez elementy strony. Zanotuj, czy etykieta jest odczytywana razem z polem, czy osobno.',
    ],
  },
];
