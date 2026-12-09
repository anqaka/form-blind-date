/**
 * Test 2A „Podaj mi datę”: texts for both demo pages, verbatim from
 * docs/scenarios/date-02.md, section 4 (form: 02-reservation.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';
import { reservationTexts, type ReservationField } from './02-reservation';

/** 4 */
export const texts = {
  h1: reservationTexts.h1,
  context: 'Pani Rezerwacja pyta o datę randki.',
  /** 4.2, corrected version only: under the label, above the field. The format in words (same text as the error). */
  hint: 'Wpisz dzień, miesiąc i rok, oddzielone kropkami (DD.MM.RRRR), np. 12.12.2026.',
};

/** 4: inputmode="text" instead of "numeric" (PO, 2026-12-01: a phone keypad has no dot). */
export const field: ReservationField = {
  name: 'data-rezerwacji',
  label: 'Data rezerwacji',
  type: 'text',
  inputmode: 'text',
  rule: 'date',
  error: 'Wpisz dzień, miesiąc i rok, oddzielone kropkami (DD.MM.RRRR), np. 12.12.2026.',
};

/** 4.3 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: [
      'Zanim cokolwiek wpiszesz: czy wiesz, w jakim formacie podać datę?',
      'Kliknij pole, wpisz „27 listopada” i kliknij „Zarezerwuj”. Zanotuj, kiedy dowiadujesz się o formacie.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do pola „Data rezerwacji”, wpisz „27 listopada”, przejdź do „Zarezerwuj” i naciśnij Enter.',
      'Zanotuj, czy przed wpisaniem było widać, jakiego formatu oczekuje pole.',
    ],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** przejdź Tabem do pola i zanotuj, czy czytnik odczytuje informację o formacie razem z etykietą.',
      '**{en:VoiceOver}:** przejdź Tabem do pola i zanotuj, czy słychać informację o formacie razem z etykietą.',
      '**{en:TalkBack}:** przesuń palcem do pola i zanotuj, czy {en:TalkBack} odczytuje informację o formacie razem z etykietą.',
    ],
  },
];
