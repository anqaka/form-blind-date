/**
 * Test 1C „Trzy kółka”: texts and options for both demo pages, verbatim from
 * docs/scenarios/date-01.md, sections 3.3 and 6.
 */
import type { TestStep } from '../../components/TestSteps.astro';
import type { ChoiceOption } from '../../components/demos/01/ChoiceForm.astro';

/** 3.3, in this order. Icons are decorative (aria-hidden). */
export const options: ChoiceOption[] = [
  { value: 'telefon', label: 'Telefon', icon: 'phone' },
  { value: 'email', label: 'E-mail', icon: 'mail' },
  { value: 'sms', label: 'SMS', icon: 'message-circle' },
];

/** 6.1 */
export const texts = {
  h1: 'Jak wolisz się kontaktować?',
  context: 'Pan Kontakt pyta, jak się z Tobą kontaktować, i pokazuje trzy kółka.',
  /** The group has its legend in both versions (the group is the topic of 1D). */
  legend: 'Jak wolisz się kontaktować?',
};

/** 6.4 Kroki testera („Co sprawdzić”): the same list on both pages, „Narzędzia” first (D-059). */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} (panel Accessibility) sprawdź nazwę każdej opcji.',
      'Uruchom [[skaner dostępności]] i sprawdź, czy zgłasza błędy dotyczące opcji i ich etykiet.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: [
      'Spójrz na opcje. Czy wiesz, co oznacza każda z nich? Czy bez ikon też byłoby to jasne?',
      'Kliknij jedną opcję i „Zapisz”. Zanotuj, co pokazuje komunikat.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem do grupy i poruszaj się strzałkami między opcjami.', 'Zanotuj, czy przy każdej opcji widać, co się wybiera.'],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do grupy opcji i przeglądaj opcje. Zanotuj, co ogłasza czytnik przy każdej opcji.',
      'Wybierz jedną opcję i aktywuj „Zapisz”. Zanotuj, co ogłasza czytnik.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź kolejno przez opcje. Zanotuj, co ogłasza czytnik przy każdej z nich.',
      'Wybierz jedną opcję i aktywuj „Zapisz”. Zanotuj, co ogłasza czytnik.',
    ],
  },
];
