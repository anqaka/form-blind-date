/**
 * Test 2B „Mignęło i zniknęło”: texts for both demo pages, verbatim from
 * docs/scenarios/date-02.md, section 5 (form: 02-reservation.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';
import { reservationTexts, type ReservationField } from './02-reservation';

/** 5 */
export const texts = {
  h1: reservationTexts.h1,
  context: 'Pani Rezerwacja potrzebuje numeru, żeby potwierdzić rezerwację SMS-em.',
  /** 5.1, test version only: the requirement only in the placeholder, default colour. */
  placeholder: '9 cyfr, bez spacji, bez +48',
  /** 5.2, corrected version only: under the label, no placeholder. */
  hint: '9 cyfr, bez spacji i bez +48, np. 600100200',
};

export const field: ReservationField = {
  name: 'telefon',
  label: 'Telefon do potwierdzenia',
  type: 'tel',
  autocomplete: 'tel-national',
  rule: 'phone',
  error: 'Numer musi mieć 9 cyfr, bez spacji i bez +48.',
};

/** 5.3 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: ['Sprawdź kontrast tekstu wymagań w pustym polu (np. w {en:DevTools} albo narzędziem do kontrastu).'],
  },
  {
    text: '**Mysz:**',
    substeps: ['Kliknij pole i zacznij wpisywać numer ze spacjami („600 100 200”). Czy po pierwszej cyfrze nadal widzisz wymagania?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem do pola i wpisz pierwszą cyfrę. Zanotuj, czy wymagania są nadal widoczne.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** przejdź Tabem do pustego pola, posłuchaj, wpisz cyfrę, wyjdź z pola i wróć. Zanotuj, czy wymagania słychać w obu przypadkach.',
      '**{en:VoiceOver}:** przejdź Tabem do pustego pola, posłuchaj, wpisz cyfrę, wyjdź z pola i wróć. Zanotuj, czy wymagania słychać w obu przypadkach.',
      '**{en:TalkBack}:** przesuń palcem do pustego pola i posłuchaj. Stuknij dwukrotnie, wpisz cyfrę na klawiaturze ekranowej, zamknij ją i wróć do pola. Zanotuj, czy wymagania słychać w obu przypadkach.',
    ],
  },
];
