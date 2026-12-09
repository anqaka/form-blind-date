/**
 * Test 6A „Dokąd jedziemy?”: texts and data for both demo pages, verbatim from
 * docs/scenarios/date-06.md, sections 3.2 (destinations) and 4 (the test).
 */
import type { TestStep } from '../../components/TestSteps.astro';

export interface Destination {
  /** `value` of the option and of ?dokad=… */
  value: string;
  /** Option label */
  label: string;
  /** „Nasz plan”: 4 suggestions */
  plan: [string, string, string, string];
  /** Booking text after the reload in the test version */
  booking: string;
}

/** Table 3.2, in this order. The first one is selected by default. */
export const destinations: Destination[] = [
  {
    value: 'morze',
    label: 'Nad morze',
    plan: ['Spacer po molo', 'Gofry o zachodzie słońca', 'Wejście na latarnię morską', 'Rejs statkiem po zatoce'],
    booking: 'Pan Filtr już zarezerwował pokój z widokiem na morze.',
  },
  {
    value: 'gory',
    label: 'W góry',
    plan: ['Schronisko z widokiem', 'Szlak na Gęsią Szyję', 'Kolacja w karczmie', 'Sauna z widokiem na Tatry'],
    booking: 'Pan Filtr już zarezerwował pensjonat w Zakopanem.',
  },
  {
    value: 'mazury',
    label: 'Na Mazury',
    plan: ['Kajaki o poranku', 'Ognisko nad jeziorem', 'Rejs żaglówką', 'Leniwe śniadanie na pomoście'],
    booking: 'Pan Filtr już zarezerwował domek nad jeziorem.',
  },
  {
    value: 'krakow',
    label: 'Do Krakowa',
    plan: ['Spacer po Kazimierzu', 'Wawel', 'Obwarzanek na Rynku', 'Kolacja w piwnicy przy Rynku'],
    booking: 'Pan Filtr już zarezerwował hotel przy Rynku.',
  },
  {
    value: 'praga',
    label: 'Do Pragi',
    plan: ['Most Karola o świcie', 'Zegar Orloj', 'Knedliki z sosem', 'Spacer nad Wełtawą'],
    booking: 'Pan Filtr już kupił bilety na pociąg do Pragi.',
  },
];

/** 4.1 */
export const texts = {
  h1: 'Dokąd jedziemy?',
  context: 'Pan Filtr pyta, gdzie chcesz jechać na weekend. Przejrzyj spokojnie wszystkie opcje.',
  selectLabel: 'Dokąd jedziemy?',
  selectName: 'dokad',
  button: 'Wybieram, gdzie chcę jechać',
  planHeading: 'Nasz plan',
  /** 4.2: h2 after the reload, e.g. „Jedziemy: W góry!” */
  bookedHeading: (label: string) => `Jedziemy: ${label}!`,
  /**
   * 4.3: status message under the button, the label exactly as in the list. It also says that
   * „Nasz plan” changed, which would otherwise not be announced (KS 4.1.3), e.g.
   * „Jedźmy W góry! Plan zaktualizowany: 4 propozycje poniżej.”
   */
  chosen: (label: string) => `Jedźmy ${label}! Plan zaktualizowany: 4 propozycje poniżej.`,
};

/**
 * 4.4 Kroki testera („Co sprawdzić”): mouse, keyboard, screen reader. The same list on both pages,
 * so it never names the button that only the corrected version has.
 */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: [
      'Kliknij listę „Dokąd jedziemy?” i wybierz „W góry”.',
      'Zanotuj, czy zmieniło się coś poza wybraną wartością, np. przeładowanie strony albo komunikat.',
      'Jeśli formularz ma przycisk, kliknij go i zanotuj, co się stało.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Przejdź Tabem do listy „Dokąd jedziemy?”.',
      'Naciśnij **strzałkę w dół** jeden raz. Na Windows strzałka od razu zmienia wartość, na macOS otwiera listę.',
      'Zanotuj, co się stało i gdzie jest fokus.',
      'Powtórz, otwierając listę: **Alt + strzałka w dół** (Windows) albo **strzałka w dół** (macOS). Wybierz „Do Pragi” i zatwierdź Enterem.',
      'Jeśli formularz ma przycisk, przejdź do niego Tabem i naciśnij Enter. Zanotuj, gdzie jest fokus.',
    ],
  },
  {
    text: '**Czytnik ekranu: komputer:**',
    group: 'screen-reader-desktop',
    substeps: [
      'Przejdź Tabem do listy „Dokąd jedziemy?”. Zanotuj, co ogłasza czytnik.',
      'Przeglądaj opcje, nie zatwierdzając wyboru. Zanotuj, co ogłasza czytnik, czy coś się zmienia na stronie i gdzie jest fokus.',
      'Otwórz listę, wybierz „Do Pragi” i zatwierdź.',
      'Jeśli formularz ma przycisk, aktywuj go i sprawdź, czy czytnik ogłasza wynik, a fokus zostaje na przycisku.',
    ],
  },
  {
    text: '**Czytnik ekranu: telefon:**',
    group: 'screen-reader-phone',
    substeps: [
      'Przejdź do listy „Dokąd jedziemy?” i otwórz ją.',
      'Wybierz „Do Pragi” i zatwierdź. Zanotuj, co się stało i gdzie jest fokus.',
      'Jeśli formularz ma przycisk, aktywuj go i zanotuj, co ogłasza czytnik.',
    ],
  },
];
