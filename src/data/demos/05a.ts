/**
 * Test 5A „Nic nie pamięta”: tester steps for both demo pages, verbatim from docs/scenarios/date-05.md,
 * section 4 (form: 05-delivery.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 4.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} (panel {en:Elements}) sprawdź atrybut `autocomplete` każdego pola.',
      'Zapisz w przeglądarce fikcyjny adres z ramki „Twoja notatka” (jeśli jeszcze go nie masz).',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: [
      'Kliknij pole „Imię”. Zanotuj, czy przeglądarka proponuje zapisane dane.',
      'Wybierz propozycję i sprawdź, które pola się wypełniły i czy właściwymi danymi.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do pola „Imię” i naciśnij strzałkę w dół. Zanotuj, czy pojawiają się propozycje.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pola „Imię”. Zanotuj, co ogłasza czytnik i czy informuje o dostępnych propozycjach.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do pola „Imię” i otwórz klawiaturę ekranową. Zanotuj, czy nad klawiaturą pojawiają się propozycje z zapisanego adresu.',
    ],
  },
];
