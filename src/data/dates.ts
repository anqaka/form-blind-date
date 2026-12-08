/**
 * The 12 dates of the series. Source: docs/product.md, section 3.
 * Active dates are built (date 6: pilot, D-017, GO D-052; then package A, starting with date 1).
 */
import type { CriterionId } from './wcag';

export type DateStatus = 'active' | 'soon';

export interface BlindDate {
  number: number;
  /** URL part, e.g. "06" → /dates/06 (D-019) */
  slug: string;
  title: string;
  /** "Kandydat" for "Pan …", "Kandydatka" for "Pani …" (checked below). */
  candidateLabel: 'Kandydat' | 'Kandydatka';
  candidate: string;
  context: string;
  /** Guideline area from "WCAG Audyt 7 – Formularze" */
  area: string;
  criteria: CriterionId[];
  status: DateStatus;
}

type DateInput = Omit<BlindDate, 'slug'>;

const entries: DateInput[] = [
  { number: 1, title: 'Nie przedstawił się', candidateLabel: 'Kandydat', candidate: 'Pan Kontakt', context: 'formularz kontaktowy', area: 'Etykieta obecna', criteria: ['1.3.1', '3.3.2', '4.1.2'], status: 'active' },
  { number: 2, title: 'Nie wiem, czego ode mnie oczekujesz', candidateLabel: 'Kandydatka', candidate: 'Pani Rezerwacja', context: 'rezerwacja stolika na randkę', area: 'Pole posiada instrukcje', criteria: ['3.3.2'], status: 'active' },
  { number: 3, title: 'Mówi ogólnikami', candidateLabel: 'Kandydat', candidate: 'Pan Ankieta', context: 'ankieta po randce', area: 'Etykiety i instrukcje są zrozumiałe', criteria: ['3.3.2', '2.4.6'], status: 'active' },
  { number: 4, title: '{en:Catfishing}', candidateLabel: 'Kandydat', candidate: 'Pan Profil', context: 'profil w aplikacji randkowej', area: 'Etykieta i instrukcje zdefiniowane programistycznie', criteria: ['1.3.1', '3.3.2', '4.1.2'], status: 'active' },
  { number: 5, title: 'Pamięta, co lubisz', candidateLabel: 'Kandydatka', candidate: 'Pani Dostawa', context: 'kwiaty po randce', area: 'Określenie pożądanej wartości', criteria: ['1.3.5'], status: 'active' },
  { number: 6, title: 'Wychodzi z restauracji w połowie zdania', candidateLabel: 'Kandydat', candidate: 'Pan Filtr', context: 'planowanie wspólnego weekendu', area: 'Podczas wprowadzania danych', criteria: ['3.2.2'], status: 'active' },
  { number: 7, title: 'Nie mówi, co się zmieniło', candidateLabel: 'Kandydatka', candidate: 'Pani Wyszukiwarka', context: 'wspólne gotowanie', area: 'Walidacja dynamiczna i powiadomienie o zmianach', criteria: ['4.1.2', '4.1.3'], status: 'soon' },
  { number: 8, title: 'Ma focha i nie mówi o co', candidateLabel: 'Kandydat', candidate: 'Pan Rejestracja', context: 'zapis na kurs tańca dla par', area: 'Identyfikacja błędów', criteria: ['3.3.1'], status: 'active' },
  { number: 9, title: 'Mówi, co możesz poprawić', candidateLabel: 'Kandydatka', candidate: 'Pani Hasło', context: 'wspólne konto w aplikacji „Kalendarz randek”', area: 'Sugestie korekty błędów', criteria: ['3.3.3'], status: 'active' },
  { number: 10, title: 'Oświadczyny na pierwszej randce', candidateLabel: 'Kandydat', candidate: 'Pan Zamówienie', context: 'koszyk i płatność', area: 'Zapobieganie błędom prawnym i finansowym', criteria: ['3.3.4'], status: 'soon' },
  { number: 11, title: 'Trzeci raz pyta, jak masz na imię', candidateLabel: 'Kandydatka', candidate: 'Pani Kreator', context: 'wieloetapowy wniosek', area: 'Ponowne wprowadzanie danych', criteria: ['3.3.7'], status: 'soon' },
  { number: 12, title: 'Quiz z pamięci na drugiej randce', candidateLabel: 'Kandydat', candidate: 'Pan Logowanie', context: 'album „Nasze zdjęcia”', area: 'Dostępne uwierzytelnianie (minimum)', criteria: ['3.3.8'], status: 'soon' },
];

// Build check: the label must match the candidate ("Pan …" → Kandydat, "Pani …" → Kandydatka).
for (const entry of entries) {
  const expected = entry.candidate.startsWith('Pani ')
    ? 'Kandydatka'
    : entry.candidate.startsWith('Pan ')
      ? 'Kandydat'
      : null;
  if (expected !== entry.candidateLabel) {
    throw new Error(
      `Date ${entry.number}: candidate "${entry.candidate}" needs candidateLabel "${expected ?? 'Kandydat or Kandydatka (name must start with Pan or Pani)'}", got "${entry.candidateLabel}".`,
    );
  }
}

export const dates: BlindDate[] = entries.map((entry) => ({
  ...entry,
  slug: String(entry.number).padStart(2, '0'),
}));

export const dateUrl = (date: BlindDate): string => `/dates/${date.slug}`;
