/**
 * Test 4F „Grafik bez podpisów”: texts for both demo pages, verbatim from
 * docs/scenarios/date-04.md, section 9 (rows and columns: 04-profile.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 9.1, the same on both versions. */
export const texts = {
  h1: 'Kiedy masz czas?',
  context: 'Pan Profil zaznacza w tabeli, kiedy ma czas na randkę.',
};

/** 9.1: the table's <caption>. */
export const scheduleCaption = 'Kiedy masz czas?';

/** 9.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-055, D-059). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} sprawdź „Nazwę” pól wyboru i to, czy nagłówki mają rolę „columnheader” i „rowheader”.',
      'Uruchom [[skaner dostępności]] i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: ['Zaznacz „Piątek, Wieczorem”. Czy wizualnie widać różnicę między wersjami?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem przez pola wyboru. Zanotuj, czy widać, który termin zaznaczasz.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** przejdź Tabem przez pola wyboru i zanotuj, co słychać. Potem wejdź w tabelę i poruszaj się Ctrl + Alt + strzałki. Zanotuj, czy czytnik ogłasza nagłówki wierszy i kolumn.',
      '**{en:VoiceOver}:** przejdź Tabem przez pola wyboru i zanotuj, co słychać. Potem poruszaj się po tabeli VO + strzałki i zanotuj, czy słychać nagłówki.',
      '**{en:TalkBack}:** przesuwaj palcem przez tabelę. Zanotuj, co {en:TalkBack} ogłasza przy każdym polu.',
    ],
  },
];
