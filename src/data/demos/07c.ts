/**
 * Test 7C „Gdzie wysłać listę zakupów?”, three stages: texts for the three demo pages, verbatim from
 * docs/scenarios/date-07.md, 3.2 and section 7 (form: ShoppingListForm.astro).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 7.2: how each stage shows the e-mail error. */
export type ShoppingMode = 'silent' | 'megaphone' | 'fixed';

/** 7.1 */
export const shoppingTexts = {
  h1: 'Gdzie wysłać listę zakupów?',
  context: 'Pani Wyszukiwarka chce wysłać Ci listę zakupów przed gotowaniem.',
  requiredNote: 'E-mail jest obowiązkowy, telefon nie.',
  emailLabel: 'Twój e-mail (wyślę listę zakupów)',
  phoneLabel: 'Twój telefon (gdybym się spóźniła)',
  button: 'Wyślij mi listę',
  empty: 'Podaj adres e-mail.',
  noAt: 'Adres e-mail musi zawierać znak @, np. ola@example.com',
  sent: (email: string) => `Lista zakupów poleci na: ${email}`,
};

/** 7.1: the e-mail error for a value, or null when it is correct (it contains „@”). */
export const emailError = (raw: string): string | null => {
  const value = raw.trim();
  if (value === '') return shoppingTexts.empty;
  return value.includes('@') ? null : shoppingTexts.noAt;
};

export interface ShoppingStage {
  linkId: string;
  mode: ShoppingMode;
  name: string;
  next?: string;
}

/** 7.2, 3.2 */
export const stages = {
  1: { linkId: '7c-1', mode: 'silent', name: 'Milczy', next: 'Poproś, żeby mówiła, co się dzieje' },
  2: { linkId: '7c-2', mode: 'megaphone', name: 'Megafon', next: 'Poproś, żeby się uspokoiła' },
  3: { linkId: '7c-fixed', mode: 'fixed', name: 'Idealnie' },
} satisfies Record<1 | 2 | 3, ShoppingStage>;

/** 7.3 Kroki testera („Co sprawdzić”): the same list on all three stages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: ['Kliknij pole e-mail, wpisz „ola” i kliknij pole telefonu.', 'Zanotuj, co pojawia się przy polu e-mail i kiedy.'],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do pola e-mail i wpisz „ola”.',
      'Naciśnij Tab (przejście do telefonu), a potem Shift+Tab z powrotem. Zanotuj, co widać przy polu e-mail.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do pola e-mail i wpisz „ola”, słuchając przy każdej literze.',
      'Przejdź Tabem do następnego pola, a potem wróć do pola e-mail. Zanotuj, czy czytnik informuje o błędzie i kiedy.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do pola e-mail i wpisz „ola” na klawiaturze ekranowej.',
      'Zamknij klawiaturę ekranową, przejdź do pola telefonu, a potem wróć do pola e-mail. Zanotuj, czy czytnik informuje o błędzie.',
    ],
  },
];
