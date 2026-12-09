/**
 * Test 6B „Co musi być na miejscu?”: texts and data for both demo pages, verbatim from
 * docs/scenarios/date-06.md, sections 3.3 (amenities) and 5 (the test).
 */
import type { TestStep } from '../../components/TestSteps.astro';

export interface Amenity {
  /** `value` of the checkbox and of ?udogodnienia=… */
  value: string;
  /** Checkbox label */
  label: string;
}

/** Table 3.3, in this order. */
export const amenities: Amenity[] = [
  { value: 'sauna', label: 'Sauna' },
  { value: 'jedzenie', label: 'Dobre jedzenie' },
  { value: 'psy', label: 'Psy mile widziane' },
  { value: 'rowery', label: 'Rowery' },
];

/**
 * The chosen amenities for every message (5.1): labels in lowercase, in list order,
 * comma-separated, with „i” before the last one. Empty list: undefined.
 * „sauna” · „sauna i dobre jedzenie” · „sauna, dobre jedzenie i rowery”
 */
export const listText = (labels: string[]): string | undefined => {
  const words = labels.map((label) => label.toLowerCase());
  if (words.length === 0) return undefined;
  if (words.length === 1) return words[0];
  return `${words.slice(0, -1).join(', ')} i ${words[words.length - 1]}`;
};

/** 5.1–5.3 */
export const texts = {
  h1: 'Co musi być na miejscu?',
  context: 'Pan Filtr pyta, czego potrzebujesz na weekendzie. Możesz wybrać kilka rzeczy.',
  legend: 'Co musi być na miejscu?',
  name: 'udogodnienia',
  /** Hidden field in both forms, so the reloaded page knows the form was sent (5.1). */
  sentName: 'zmiana',
  sentValue: '1',
  button: 'Zapisz wybory',
  choicesHeading: 'Twoje wybory',
  /** „Wybrano: sauna, dobre jedzenie i rowery.” / „Nic jeszcze nie wybrano.” */
  choices: (list: string | undefined) => (list ? `Wybrano: ${list}.` : 'Nic jeszcze nie wybrano.'),
  /** 5.2, after the reload: heading and paragraph */
  changedHeading: 'Pan Filtr zmienił rezerwację!',
  changedText: (list: string | undefined) => `Teraz: ${list ?? 'bez udogodnień'}.`,
  /** 5.3, status message after „Zapisz wybory” */
  saved: (list: string | undefined) => `Zapisano wybory: ${list ?? 'bez udogodnień'}.`,
};

/**
 * 5.4 Kroki testera („Co sprawdzić”): mouse, keyboard, screen reader. The same list on both pages;
 * both versions have the button, so the list can name it.
 */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: [
      'Kliknij „Sauna”. Zanotuj, czy zmieniło się coś poza zaznaczeniem pola.',
      'Spróbuj zaznaczyć jeszcze „Dobre jedzenie”.',
      'Kliknij „Zapisz wybory” i zanotuj, co się stało.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do „Sauna” i naciśnij **spację**.',
      'Zanotuj, co się stało i gdzie jest fokus.',
      'Spróbuj zaznaczyć jeszcze „Dobre jedzenie”.',
      'Przejdź Tabem do „Zapisz wybory” i naciśnij Enter. Zanotuj, gdzie jest fokus.',
    ],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** przejdź Tabem do „Sauna” i naciśnij spację. Zanotuj, co słychać i gdzie jest fokus.',
      '**{en:VoiceOver}:** przejdź do „Sauna” i zaznacz pole **VO + spacja**. Zanotuj, co słychać i gdzie jest kursor {en:VoiceOver}.',
      '**{en:TalkBack}:** przesuń palcem do „Sauna”, stuknij dwukrotnie, a potem spróbuj dojść przesunięciem w prawo do „Dobre jedzenie”.',
      'Naciśnij „Zapisz wybory” i sprawdź, czy czytnik ogłasza wynik, a fokus zostaje na przycisku.',
    ],
  },
];
