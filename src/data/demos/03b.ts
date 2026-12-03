/**
 * Test 3B „Imię i… imię”: texts and fields for both demo pages, verbatim from
 * docs/scenarios/date-03.md, section 5.
 */
import type { TestStep } from '../../components/TestSteps.astro';
import type { SurveyField } from './03-survey';

/** 5.1, the same on both versions. */
export const texts = {
  h1: 'Kto był na randce?',
  context: 'Pan Ankieta chce wiedzieć, kto był na randce i kto Was umówił.',
};

/**
 * 5.2 / 5.3: the labels are the one difference. The first field asks for the tester's own name,
 * so both versions have autocomplete="given-name" (KS 1.3.5, not the tested feature).
 */
export const fields = (version: 'test' | 'fixed'): SurveyField[] => [
  { name: 'imie', label: version === 'test' ? 'Imię' : 'Twoje imię', type: 'text', autocomplete: 'given-name' },
  { name: 'imie-swatki', label: version === 'test' ? 'Imię' : 'Imię osoby, która Was umówiła', type: 'text' },
];

/**
 * 5.4 Kroki testera („Co sprawdzić”): the same list on both pages. VoiceOver on macOS: „lista elementów
 * (VO + U)”, „pokrętło” only on iPhone (D-071).
 */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: ['Przeczytaj etykiety. Czy wiesz, czyje imię wpisać w każde pole?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem przez oba pola i zanotuj, czy da się je odróżnić.'],
  },
  {
    text: '**Czytnik ekranu:**',
    substeps: [
      '**NVDA:** otwórz listę pól formularza (NVDA + F7, „Pola formularza”). Zanotuj, czy pola da się odróżnić na liście.',
      '**{en:VoiceOver} (macOS):** przejdź Tabem przez pola formularza i zanotuj, czy da się je odróżnić. Możesz też otworzyć listę elementów (VO + U), ale w Chrome może ona nie pokazywać pól formularza.',
      '**{en:VoiceOver} (iPhone, poza naszym zakresem testów):** otwórz pokrętło i wybierz pozycję »Pola formularza«, a potem przesuwaj palcem w górę lub w dół.',
      '**{en:TalkBack}:** przesuwaj palcem przez pola. Zanotuj, czy da się je odróżnić bez czytania tekstu wokół.',
      // PO, 2026-12-03: reading controls, names from Google's TalkBack help (pl).
      '**{en:TalkBack}:** zmień elementy sterowania czytaniem na »Elementy sterujące« (przesuń 3 palcami w górę lub w dół albo 1 palcem w górę, a potem w dół), a potem przesuwaj palcem w dół lub w górę. Zanotuj, czy pola formularza da się odróżnić.',
    ],
  },
];
