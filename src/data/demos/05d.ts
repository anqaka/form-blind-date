/**
 * Test 5D „Telefon na pokrętło”: tester steps for both demo pages, verbatim from docs/scenarios/date-05.md,
 * section 7 (form: 05-delivery.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 7.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} sprawdź atrybuty `type` i `autocomplete` pola „Telefon do kuriera”.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: [
      'Wpisz „600 100 200”. Zanotuj, co widać w polu.',
      'Kliknij „Wyślij kwiaty” i sprawdź, czy numer dotarł w całości (komunikat pod przyciskiem pokazuje wysłany numer).',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Wpisz numer, a potem naciśnij strzałkę w górę. Zanotuj, co stało się z numerem.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pola. Zanotuj, jak czytnik je przedstawia.',
      'Wpisz „600 100 200” i aktywuj „Wyślij kwiaty”. Zanotuj, czy w komunikacie numer jest w całości.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do pola i otwórz klawiaturę ekranową. Zanotuj, jak czytnik przedstawia pole i jaka klawiatura ekranowa się pojawia.',
      'Wpisz „600 100 200” i aktywuj „Wyślij kwiaty”. Zanotuj, czy w komunikacie numer jest w całości.',
    ],
  },
];
