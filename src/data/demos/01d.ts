/**
 * Test 1D „To kiedy?”: texts and options for both demo pages, verbatim from
 * docs/scenarios/date-01.md, sections 3.4 and 7.
 */
import type { TestStep } from '../../components/TestSteps.astro';
import type { ChoiceOption } from '../../components/demos/01/ChoiceForm.astro';

/** 3.4, in this order, each with its label in both versions. */
export const options: ChoiceOption[] = [
  { value: 'rano', label: 'Rano' },
  { value: 'po-poludniu', label: 'Po południu' },
  { value: 'wieczorem', label: 'Wieczorem' },
];

/** 7.1. The same context on both versions (approved by the PO, 2026-11-30). */
export const texts = {
  h1: 'Umówmy się',
  context: 'Pan Kontakt rzuca: „To kiedy?”.',
  /** Corrected version only: the visible legend of the group (7.3). */
  legend: 'Kiedy możemy się spotkać?',
};

/** 7.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-059). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} (panel Accessibility) sprawdź nazwę grupy opcji.',
      'Uruchom [[skaner dostępności]] i sprawdź, czy zgłasza błędy dotyczące grupy opcji.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: ['Spójrz na opcje. Czy wiesz, czego dotyczy wybór („Rano” czego)?'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem do pierwszej opcji i poruszaj się strzałkami.', 'Zanotuj, czy widać pytanie, na które odpowiadasz.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** wejdź Tabem w grupę. Zanotuj, czy czytnik ogłasza nazwę grupy przed pierwszą opcją.',
      '**{en:VoiceOver}:** wejdź Tabem w grupę. Zanotuj, czy słychać nazwę grupy przed pierwszą opcją.',
      '**{en:TalkBack}:** przesuń palcem do pierwszej opcji. Zanotuj, czy {en:TalkBack} ogłasza nazwę grupy.',
    ],
  },
];
