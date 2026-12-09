/**
 * Test 2C „Na samym dole strony”: texts for both demo pages, verbatim from
 * docs/scenarios/date-02.md, section 6 (form: 02-reservation.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';
import { reservationTexts, type ReservationField } from './02-reservation';

/** 6 */
export const texts = {
  h1: reservationTexts.h1,
  context: 'Pani Rezerwacja pyta, dla ilu osób rezerwować.',
  /** 6.2, corrected version only: at the field. */
  hint: 'Od 1 do 6 osób. Większą grupę zarezerwuj telefonicznie.',
};

/** 6.1: the rules at the end of the demo, identical in both versions (6.6). The rule is last. */
export const rules = {
  heading: 'Regulamin rezerwacji',
  paragraphs: [
    'Restauracja jest otwarta od wtorku do niedzieli, w godzinach 12:00–22:00.',
    'Rezerwację możesz odwołać bez opłat najpóźniej 24 godziny przed jej terminem.',
    'Stolik czeka na Was 15 minut od godziny rezerwacji.',
    'Rezerwacje online przyjmujemy dla 1–6 osób. Większe grupy prosimy o kontakt telefoniczny.',
  ],
};

export const field: ReservationField = {
  name: 'liczba-osob',
  label: 'Liczba osób',
  type: 'text',
  inputmode: 'numeric',
  rule: 'people',
  error: 'Online rezerwujemy stoliki dla 1–6 osób. Większą grupę zarezerwuj telefonicznie.',
};

/** 6.3 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: [
      'Kliknij pole „Liczba osób”, wpisz „8” i kliknij „Zarezerwuj”.',
      'Poszukaj zasady dotyczącej liczby osób. Gdzie jest na stronie?',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do pola, wpisz „8” i naciśnij Enter na „Zarezerwuj”.',
      'Zanotuj, czy zasadę było widać przy polu, przed wpisaniem liczby.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pola „Liczba osób”. Zanotuj, czy zasada jest odczytywana razem z nim.',
      'Wpisz „8” i aktywuj „Zarezerwuj”. Zanotuj, co ogłasza czytnik.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do pola „Liczba osób”. Zanotuj, czy zasada jest odczytywana razem z nim.',
      'Wpisz „8” i aktywuj „Zarezerwuj”. Zanotuj, co ogłasza czytnik.',
    ],
  },
];
