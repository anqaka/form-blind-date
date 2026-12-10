/**
 * Test 8A „Foch i „Nieprawidłowe dane””, three stages: texts for the three demo pages, verbatim from
 * docs/scenarios/date-08.md, section 4 and 3.2 (form: 08-dance.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';
import type { DanceMode } from './08-dance';

export interface StagePage {
  /** Link id on the date page (src/content/dates/08.md). */
  linkId: string;
  context: string;
  mode: DanceMode;
  /** Stage name for „Etap N z 3: …” (stages 1 and 2 also have it in their link label). */
  name: string;
  /** Bad stages: text of the link to the next stage (3.2). */
  next?: string;
}

/** 4.1, 3.2 */
export const stages = {
  1: { linkId: '8a-1', context: 'Pan Rejestracja czerwienieje. Ale nie mówi, o co chodzi.', mode: 'color-only', name: 'Foch', next: 'Poproś, żeby powiedział, o co chodzi' },
  2: { linkId: '8a-2', context: 'Po prośbie, żeby powiedział, o co chodzi.', mode: 'color-and-general', name: 'Po prośbie', next: 'Daj mu jeszcze jedną szansę' },
  3: { linkId: '8a-fixed', context: 'Za trzecim razem: mówi, co i gdzie.', mode: 'fixed', name: 'Idealnie' },
} satisfies Record<1 | 2 | 3, StagePage>;

/** 4.2 Kroki testera („Co sprawdzić”): the same list on all three stages. */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      {
        text: 'Włącz skalę szarości. Możesz to zrobić na kilka sposobów:',
        bullets: [
          '**{en:DevTools} w Chrome:** otwórz {en:DevTools} (F12 albo Cmd+Option+I), potem menu z trzema kropkami → {en:More tools} → {en:Rendering} i w sekcji {en:Emulate vision deficiencies} wybierz {en:Achromatopsia}. [Instrukcja: {en:Emulate vision deficiencies}](https://developer.chrome.com/docs/devtools/rendering/apply-effects?hl=pl)',
          '**Ustawienia systemu na komputerze:** [Windows: filtry kolorów](https://support.microsoft.com/pl-pl/accessibility/windows/use-color-filters-in-windows), [macOS: filtry kolorów](https://support.apple.com/pl-pl/guide/mac-help/mchl11ddd4b3/mac)',
          '**Wtyczka do przeglądarki z symulacją widzenia barw**, np. [{en:Pour}](https://chromewebstore.google.com/detail/pour-accessibility-checke/cmebappepecpgihmahkfmaahmajglgch)',
          '**Telefon z Androidem:** [Android: korekcja kolorów, opcja Skala szarości](https://support.google.com/accessibility/android/answer/11183305?hl=pl)',
          '**iPhone:** Ustawienia → Dostępność → Ekran i wielkość tekstu → Filtry kolorów → Skala szarości. [iPhone: filtry kolorów](https://support.apple.com/pl-pl/guide/iphone/iph3e2e1fb0/ios)',
        ],
        after: 'Więcej o tych narzędziach na stronie [Narzędzia](/tools#filtry-kolorow).',
      },
      'Jeszcze raz sprawdź, czy widać, które pole jest błędne.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: [
      'Zostaw imię puste, wpisz e-mail bez „@” i kliknij „Zapisz nas”.',
      'Spójrz: czy wiesz, co i gdzie poprawić?',
      'Wpisz imię, wyczyść e-mail, wpisz telefon „600 100” i kliknij „Zapisz nas” jeszcze raz. Spróbuj ustalić, które pole jest złe i dlaczego.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Zostaw imię puste, wpisz e-mail bez „@”, przejdź Tabem do „Zapisz nas” i naciśnij Enter.',
      'Zanotuj, gdzie jest fokus i czy przy polu widać, co jest nie tak.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Zostaw imię puste, wpisz e-mail bez „@” i aktywuj „Zapisz nas”. Zanotuj, co ogłasza czytnik po wysłaniu i gdzie jest fokus.',
      'Przejdź do pola „Twoje imię”. Zanotuj, czy wiesz, co poprawić.',
      'Wpisz imię, wyczyść e-mail, wpisz telefon „600 100” i aktywuj „Zapisz nas” jeszcze raz. Zanotuj, czy wiesz, które pole jest złe i dlaczego.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Zostaw imię puste, wpisz e-mail bez „@” i aktywuj „Zapisz nas”. Zanotuj, co ogłasza czytnik po wysłaniu i gdzie jest fokus.',
      'Przejdź kolejno przez pola. Zanotuj, czy czytnik informuje o błędzie przy polu.',
      'Wpisz imię, wyczyść e-mail, wpisz telefon „600 100” i aktywuj „Zapisz nas” jeszcze raz. Zanotuj, czy wiesz, które pole jest złe i dlaczego.',
    ],
  },
];
