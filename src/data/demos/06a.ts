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

/** Table 3.2, in this order (after the empty „Wybierz kierunek”). */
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
  /** First option, empty value, selected at the start */
  placeholder: 'Wybierz kierunek',
  button: 'Wybieram, gdzie chcę jechać',
  planHeading: 'Nasz plan',
  /** Under „Nasz plan” while nothing is chosen */
  planEmpty: 'Nic jeszcze nie wybrano.',
  /** Corrected version: the button pressed with nothing chosen */
  noChoice: 'Najpierw wybierz, dokąd jedziemy.',
  /** 4.2: h2 after the reload, e.g. „Jedziemy: W góry!” */
  bookedHeading: (label: string) => `Jedziemy: ${label}!`,
  /** 4.3: status message under the button, the label exactly as in the list, e.g. „Jedźmy W góry!” */
  chosen: (label: string) => `Jedźmy ${label}!`,
};

/** 4.4 Kroki testera („Co sprawdzić”) */
export const steps: TestStep[] = [
  'Przejdź Tabem do listy „Dokąd jedziemy?”.',
  'Naciśnij **strzałkę w dół** jeden raz.',
  'Zanotuj, co się stało i gdzie jest fokus.',
  'Powtórz, otwierając listę: **Alt + strzałka w dół** (Windows) albo **VO + spacja** (macOS). Wybierz „Do Pragi” i zatwierdź Enterem.',
  '**TalkBack:** przesuwaj palcem w prawo do listy „Dokąd jedziemy?”, stuknij dwukrotnie, w oknie wyboru przejdź do „Do Pragi” i stuknij dwukrotnie. Zanotuj, co się stało i gdzie jest fokus TalkBack.',
];
