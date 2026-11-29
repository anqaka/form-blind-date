/**
 * DEV PREVIEW ONLY. Sample data copied verbatim from docs/scenarios/date-06.md,
 * used by the /dev/* pages that exist only in `pnpm dev` (see astro.config.mjs).
 * The real date 6 content goes into src/content/dates/06.md in step 6.
 */
import type { VerdictItem } from '../components/Verdict.astro';
import type { TestStep } from '../components/TestSteps.astro';
import type { TranscriptRow } from '../components/ScreenReaderTranscript.astro';
import type { DemoScene } from '../components/DemoLinks.astro';
import type { TechniqueRef, CheatSheetLink } from '../components/CheatSheet.astro';

// 2.4
const pair = (id: string) => [
  { id: `${id}-bad`, kind: 'bad' as const, label: 'Zła wersja', href: `/demo/06/${id}-bad` },
  { id: `${id}-good`, kind: 'good' as const, label: 'Dobra wersja', href: `/demo/06/${id}-good` },
];

export const scenes: DemoScene[] = [
  { id: '6A', title: 'Dokąd jedziemy?', summary: 'Lista, która sama decyduje, gdy tylko przejrzysz opcje.', links: pair('6a') },
  { id: '6B', title: 'Co musi być na miejscu?', summary: 'Pole wyboru, które od razu wysyła formularz.', links: pair('6b') },
  { id: '6C', title: 'Kiedy jedziemy?', summary: 'Data, która kończy zdanie za Ciebie.', links: pair('6c') },
  { id: '6D', title: 'Co zjemy po drodze?', summary: 'Zmiana, o której wiesz z wyprzedzeniem.', links: [{ id: '6d', kind: 'good', label: 'Dobra wersja z uprzedzeniem', href: '/demo/06/6d' }] },
];

// 2.5
export const howToCheck: TestStep[] = [
  {
    text: '**Klawiatura: każdy element formularza.**',
    substeps: [
      'Przejdź Tabem do pola tekstowego i zacznij pisać. Strona nie może się odświeżyć, przekierować, otworzyć okna ani przenieść fokusa.',
      'Przejdź Tabem do pola wyboru i naciśnij spację. Zmienia się tylko stan pola wyboru.',
      'W grupie przycisków opcji poruszaj się strzałkami. Zmienia się tylko zaznaczenie.',
      'Na liście rozwijanej zmień wybór strzałkami. Nie ma automatycznego wysłania formularza ani przejścia na inną stronę.',
      'W polach podzielonych na części (data, kod) wpisz wartość. Fokus nie przeskakuje sam do następnego pola.',
    ],
  },
  '**Mysz:** kliknij w pole i pisz, kliknij przycisk opcji, zmień wartość listy. Nic poza samą kontrolką nie może się zmienić.',
  '**Komponenty niestandardowe:** przełączniki, wybór daty i godziny. Interakcja zmienia tylko stan komponentu.',
  {
    text: '**Dopuszczalne zmiany:** jeśli zmiana kontekstu jest konieczna, sprawdź, czy:',
    substeps: [
      'użytkownik jest o niej uprzedzony, zanim zmieni wartość (np. „Zmiana wyboru odświeży listę miejsc poniżej”),',
      'po zmianie fokus wraca do pola, które użytkownik wypełniał, a zmiana jest ogłaszana czytnikowi ekranu.',
    ],
  },
  '**Czytnik ekranu (NVDA, VoiceOver lub TalkBack):** zmieniaj wartości pól i sprawdź, czy fokus nie przeskakuje w nieoczekiwany sposób. Na telefonie z TalkBack przechodź między elementami przesunięciem palca w prawo i w lewo, a aktywuj dwukrotnym stuknięciem.',
];

export const tools =
  'klawiatura, czytniki ekranu: NVDA + Chrome, VoiceOver + Brave, TalkBack + Chrome';

// 2.6
export const generalVerdict: VerdictItem[] = [
  { flag: 'red', text: 'nieoczekiwana zmiana kontekstu sprawia, że elementu nie da się obsłużyć klawiaturą albo technologią wspomagającą. Przykład: zmiana następuje, zanim użytkownik skończył wybierać, albo zmiana kontekstu blokuje użytkownika.' },
  { flag: 'yellow', text: 'zmiany kontekstu znacznie przeszkadzają w wypełnianiu, np. fokus przenoszony jest na górę strony i trzeba wracać do pola.' },
  { flag: 'talk', text: 'zmiana kontekstu jest, ale nie przeszkadza w wypełnieniu. Bez niej byłoby jednak wygodniej i szybciej.' },
];

// 4.6
export const verdict6A: VerdictItem[] = [
  { flag: 'red', platform: 'windows', text: 'Strzałka na zamkniętej liście od razu zmienia wartość i przeładowuje stronę, więc nie da się wybrać dowolnej opcji z klawiatury.' },
  { flag: 'yellow', platform: 'macos', note: 'przewidywana, do potwierdzenia', text: 'Jeśli strzałki otwierają listę, wybór jest możliwy, ale po zatwierdzeniu strona niespodziewanie się przeładowuje i trzeba szukać miejsca od nowa. Jeśli strzałki od razu zmieniają wartość, jak na Windows, werdykt zmienia się na 🚩 czerwoną flagę.' },
  { flag: 'yellow', platform: 'android', note: 'przewidywana, do potwierdzenia', text: 'Wybór odbywa się w oknie wyboru, więc dowolną opcję da się wybrać, ale po wyborze strona się przeładowuje, a fokus TalkBack wraca na początek strony.' },
];

// 8
export const whyDifferent6A =
  'Ten sam kod może działać inaczej w różnych systemach, przeglądarkach i czytnikach ekranu. W scenie 6A ta sama lista na Windows blokuje wybór, a na telefonie z TalkBack tylko przeszkadza. Dlatego testujemy na więcej niż jednym zestawie, a w raporcie podajemy, gdzie występuje problem.';

// 4.5
const bad = 'Zła wersja';
const good = 'Dobra wersja';
export const transcript6A: TranscriptRow[] = [
  { situation: 'Po strzałce w dół (Windows)', readings: [{ label: bad, text: 'od razu przeładowanie na „W góry”. Do „Do Pragi” nie da się dojść strzałkami' }, { label: good, text: '≈ „W góry”, nic więcej się nie dzieje' }] },
  { situation: 'Po przeładowaniu', readings: [{ label: bad, text: '≈ „Dokąd jedziemy?, nagłówek poziom 1” albo odczyt od początku strony. Fokus na początku dokumentu' }, { label: good, text: 'brak przeładowania' }] },
  { situation: 'Po „Pokaż propozycje”', readings: [{ label: bad, text: 'nie dotyczy' }, { label: good, text: '≈ „Pokazano 4 propozycje: W góry”, fokus zostaje na przycisku' }] },
  { situation: 'Otwarcie listy i Enter (Windows, macOS)', readings: [{ label: bad, text: 'przeładowanie po zatwierdzeniu wyboru, skok na górę' }, { label: good, text: 'zmiana wartości, nic więcej' }] },
  { situation: 'TalkBack: wybór w oknie wyboru', readings: [{ label: bad, text: 'po wybraniu opcji strona się przeładowuje, fokus TalkBack wraca na początek strony (≈ odczyt tytułu strony albo pierwszego elementu)' }, { label: good, text: '≈ „Do Pragi, lista rozwijana”, nic więcej' }] },
];

// 7.4
const single = 'Dobra wersja z uprzedzeniem';
export const transcript6D: TranscriptRow[] = [
  { readings: [{ label: single, text: '≈ „Co zjemy po drodze?, lista rozwijana, Pierogi. Zmiana wyboru odświeży listę miejsc poniżej.”' }] },
  { readings: [{ label: single, text: 'Po zmianie fokus się nie przesuwa, a czytnik słyszy ≈ „Lista miejsc zaktualizowana: 3 miejsca po drodze z kategorii Pizza”.' }] },
];

// 2.7
export const techniques: TechniqueRef[] = [
  { code: 'G80', text: 'przycisk przesyłania uruchamiający zmianę kontekstu' },
  { code: 'G13', text: 'opisanie, co się stanie, zanim zmiana w kontrolce spowoduje zmianę kontekstu' },
  { code: 'SCR19', text: 'zdarzenie onchange na liście wyboru bez zmiany kontekstu' },
];
export const failures: TechniqueRef[] = [
  { code: 'F36', text: 'automatyczne wysłanie formularza po wypełnieniu ostatniego pola' },
  { code: 'F37', text: 'otwarcie nowego okna bez uprzedzenia po zmianie przycisku opcji, pola wyboru lub listy' },
];
export const links: CheatSheetLink[] = [
  { intro: 'Wzorzec dobrej daty w trzech polach', label: 'GOV.UK Design System, „Date input”', href: 'https://design-system.service.gov.uk/components/date-input/', hreflang: 'en' },
];

// 4.1, 4.4 (demo layout preview)
export const scene6A = {
  title: 'Dokąd jedziemy?',
  context: 'Pan Filtr pyta, gdzie chcesz jechać na weekend. Przejrzyj spokojnie wszystkie opcje.',
  steps: [
    'Przejdź Tabem do listy „Dokąd jedziemy?”.',
    'Naciśnij **strzałkę w dół** jeden raz.',
    'Zanotuj, co się stało i gdzie jest fokus.',
    'Powtórz, otwierając listę: **Alt + strzałka w dół** (Windows) albo **VO + spacja** (macOS). Wybierz „Do Pragi” i zatwierdź Enterem.',
    '**TalkBack:** przesuwaj palcem w prawo do listy „Dokąd jedziemy?”, stuknij dwukrotnie, w oknie wyboru przejdź do „Do Pragi” i stuknij dwukrotnie. Zanotuj, co się stało i gdzie jest fokus TalkBack.',
  ] as TestStep[],
};

// 7.1, 7.3
export const scene6D = {
  title: 'Co zjemy po drodze?',
  context: 'Pan Filtr pyta, na co masz ochotę w trasie. Tym razem uprzedza, co się stanie.',
  banner: { title: 'Dobra wersja z uprzedzeniem.', text: 'Tak można, choć da się jeszcze wygodniej.', inTitle: 'dobra wersja z uprzedzeniem' },
  steps: [
    'Przejdź Tabem (albo na TalkBack przesunięciem palca) do listy i posłuchaj, czy uprzedzenie zostało odczytane.',
    'Zmień wybór strzałką.',
    'Sprawdź, czy fokus został na liście i czy komunikat został odczytany.',
  ] as TestStep[],
};
