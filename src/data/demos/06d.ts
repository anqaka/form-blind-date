/**
 * Test 6D „Co zjemy po drodze?”: texts and data for the single demo page, verbatim from
 * docs/scenarios/date-06.md, sections 3.4 (places, fictional) and 7 (the test).
 */
import type { TestStep } from '../../components/TestSteps.astro';

export interface FoodCategory {
  /** `value` of the option */
  value: string;
  /** Option label, also used in the status message */
  label: string;
  /** „Miejsca po drodze”: 3 places */
  places: [string, string, string];
}

/** Table 3.4, in this order. The first one is selected by default. */
export const categories: FoodCategory[] = [
  { value: 'pierogi', label: 'Pierogi', places: ['Pierogarnia „U Halinki”', 'Bar „Ruskie i Spółka”', 'Gospoda „Pod Lepionym”'] },
  { value: 'pizza', label: 'Pizza', places: ['Pizzeria „Na Grubym”', '„Piec i Basta”', '„Margherita przy Drodze”'] },
  { value: 'sushi', label: 'Sushi', places: ['„Ryż i Rozmowy”', '„Maki na Trasie”', '„Sushi Pod Mostem”'] },
  { value: 'wege', label: 'Coś wege', places: ['„Zielony Postój”', '„Bistro Ciecierzyca”', '„Dobra Marchewka”'] },
];

/** 7.1–7.2 */
export const texts = {
  h1: 'Co zjemy po drodze?',
  context: 'Pan Filtr pyta, na co masz ochotę w trasie. Tym razem uprzedza, co się stanie.',
  selectLabel: 'Co zjemy po drodze?',
  selectName: 'jedzenie',
  /** Above the list, linked to it with aria-describedby */
  warning: 'Zmiana wyboru odświeży listę miejsc poniżej.',
  placesHeading: 'Miejsca po drodze',
  /** Status message, the category exactly as in the list */
  updated: (label: string) => `Lista miejsc zaktualizowana: 3 miejsca po drodze z kategorii ${label}`,
};

/** 7.3 Kroki testera („Co sprawdzić”): mouse, keyboard, screen reader. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: [
      'Kliknij listę „Co zjemy po drodze?” i wybierz „Pizza”.',
      'Zanotuj, co zmieniło się na stronie i czy ta zmiana była zapowiedziana.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do listy „Co zjemy po drodze?”.',
      'Zmień wybór strzałką (na macOS strzałka otwiera listę: wybierz „Pizza” i zatwierdź Enterem).',
      'Sprawdź, czy fokus został na liście.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do listy „Co zjemy po drodze?” i posłuchaj, czy czytnik odczytuje uprzedzenie.',
      'Otwórz listę, wybierz „Pizza” i zatwierdź.',
      'Sprawdź, czy czytnik odczytał komunikat i czy fokus został na liście.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do listy „Co zjemy po drodze?” i posłuchaj, czy czytnik odczytuje uprzedzenie.',
      'Otwórz listę, wybierz „Pizza” i zatwierdź.',
      'Sprawdź, czy czytnik odczytał komunikat i gdzie jest fokus.',
    ],
  },
];
