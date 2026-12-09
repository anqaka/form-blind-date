# Scenariusz: Randka 6, „Wychodzi z restauracji w połowie zdania”

Status: **PILOT, gotowy do budowy** · Odczyty: **z testów PO (2026-12-02), bez „≈”** (D-063, D-064)
Decyzje: D-010, D-016, D-019, D-036, D-037, D-038, D-040, D-042, D-047 · Poprawka wytycznych: P-08

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 6 |
| Adres strony randki | `/dates/06` |
| Tytuł | Wychodzi z restauracji w połowie zdania |
| Kandydat | Pan Filtr |
| Kontekst | Pan Filtr planuje z Tobą wspólny weekend |
| Obszar wytycznych | Podczas wprowadzania danych |
| KS | 3.2.2 Podczas wprowadzania danych (A) |
| Narzędzia | klawiatura, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome (D-021) |
| Liczba mikro-scen | 4 (6A, 6B, 6C: para zła/dobra; 6D: jedna wersja) |

---

## 2. Treść strony randki (`/dates/06`)

### 2.1 Kandydat w skrócie
- **Kandydat:** Pan Filtr
- **Kontekst:** planowanie wspólnego weekendu
- **Obszar:** Podczas wprowadzania danych
- **Kryterium sukcesu:** 3.2.2 Podczas wprowadzania danych (poziom A)

### 2.2 Scena

> Pan Filtr nachyla się nad stolikiem: „To gdzie chcesz jechać na weekend?”. Zaczynasz się zastanawiać na głos: „Może nad morze… albo w góry…”. Na słowo „góry” Pan Filtr już wstaje, płaci rachunek i rezerwuje pensjonat w Zakopanem. A przecież to był dopiero przegląd opcji.
>
> Gdy wspominasz, że sauna byłaby miła, Pan Filtr znowu wybiega z restauracji, żeby zmienić rezerwację. Wraca, siada, a Ty musisz zaczynać rozmowę od początku. Kiedy próbujesz powiedzieć, kiedy jedziecie, kończy za Ciebie zdanie, zanim dojdziesz do miesiąca.

**Ally:** „Entuzjazm to zaleta. Podejmowanie decyzji za Ciebie, w połowie zdania, już nie”.

„Pan Filtr? Raczej Pan Flirt. Tylko że flirtuje z przyciskiem »Wyślij«, a nie z Tobą.”

### 2.3 A w formularzu to znaczy…

Gdy wypełniasz formularz, sama zmiana wartości pola (wybór opcji z listy, zaznaczenie pola wyboru, wpisanie tekstu) nie może niespodziewanie zmieniać kontekstu: przeładowywać strony, przenosić na inną stronę, otwierać okien ani przenosić fokusa w inne miejsce. Zmiana kontekstu jest dozwolona, jeśli użytkownik sam ją uruchamia (np. przyciskiem) albo został o niej wyraźnie uprzedzony, zanim zmienił wartość.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 6A: Dokąd jedziemy?” (tak samo 6B–6D). Pytanie: „Twój werdykt: test 6A” (D-037).

| Scena | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty, pod „Werdykt swatki Ally”) |
|---|---|---|---|---|
| 6A | Dokąd jedziemy? | Lista, która sama decyduje, gdy tylko przejrzysz opcje. | `/demo/06/6a` | `/demo/06/6a-fixed` |
| 6B | Co musi być na miejscu? | Pole wyboru, które od razu wysyła formularz. | `/demo/06/6b` | `/demo/06/6b-fixed` |
| 6C | Kiedy jedziemy? | Data, która kończy zdanie za Ciebie. | `/demo/06/6c` | `/demo/06/6c-fixed` |
| 6D | Co zjemy po drodze? | Zmiana, o której wiesz z wyprzedzeniem. | `/demo/06/6d` | brak |

### 2.5 Jak sprawdzić? (kroki na stronie randki)

Na podstawie wytycznych, sekcja „Podczas wprowadzania danych”:

1. **Klawiatura: każdy element formularza.**
   1. Przejdź Tabem do pola tekstowego i zacznij pisać. Strona nie może się odświeżyć, przekierować, otworzyć okna ani przenieść fokusa.
   2. Przejdź Tabem do pola wyboru i naciśnij spację. Zmienia się tylko stan pola wyboru.
   3. Na liście rozwijanej zmień wybór strzałkami. Nie ma automatycznego wysłania formularza ani przejścia na inną stronę.
   4. W polach podzielonych na części (data, kod) wpisz wartość. Fokus nie przeskakuje sam do następnego pola.
2. **Mysz:** kliknij w pole i pisz, zaznacz pole wyboru, zmień wartość listy. Nic poza samą kontrolką nie może się zmienić.
3. **Dopuszczalne zmiany:** jeśli zmiana kontekstu jest konieczna, sprawdź, czy użytkownik jest o niej uprzedzony, zanim zmieni wartość (np. „Zmiana wyboru odświeży listę miejsc poniżej”).
4. **Czytnik ekranu (NVDA, VoiceOver lub TalkBack):** zmieniaj wartości pól i sprawdź, czy fokus nie przeskakuje w nieoczekiwany sposób. Na telefonie z TalkBack przechodź między elementami przesunięciem palca w prawo i w lewo, a aktywuj dwukrotnym stuknięciem.

Ramka „Z życia audytora” pod krokami (D-091):

> W formularzach spotkasz też przyciski opcji i komponenty niestandardowe, np. przełączniki albo wybór daty i godziny. Sprawdzaj je tak samo: interakcja zmienia tylko stan kontrolki. Jeśli zmiana kontekstu jest konieczna, spotkasz też rozwiązanie, w którym fokus wraca do pola, które wypełniasz, a czytnik ekranu ogłasza zmianę. To też może działać dobrze, ale trzeba je sprawdzić z czytnikiem ekranu i klawiaturą.

🔧 Notatka dla zespołu: przyciski opcji, komponenty niestandardowe i powrót fokusu do pola przeniesione z kroków do ramki, bo nie ma ich w testach (decyzja PO, 2026-12-07, D-091).

### 2.6 Werdykt Ally (ogólny, dla obszaru)

- 🚩 **Czerwona flaga:** nieoczekiwana zmiana kontekstu sprawia, że elementu nie da się obsłużyć klawiaturą albo technologią wspomagającą. Przykład: zmiana następuje, zanim użytkownik skończył wybierać, albo zmiana kontekstu blokuje użytkownika.
- 🟡 **Żółta flaga:** zmiany kontekstu znacznie przeszkadzają w wypełnianiu, np. fokus przenoszony jest na górę strony i trzeba wracać do pola.
- 💬 **Do przegadania:** zmiana kontekstu jest, ale nie przeszkadza w wypełnieniu. Bez niej byłoby jednak wygodniej i szybciej.

### 2.7 Ściąga

- **KS:** 3.2.2 Podczas wprowadzania danych (A): https://www.w3.org/WAI/WCAG22/Understanding/on-input.html
- **Techniki wystarczające (z wytycznych):**
  - G80: przycisk przesyłania uruchamiający zmianę kontekstu
  - G13: opisanie, co się stanie, zanim zmiana w kontrolce spowoduje zmianę kontekstu
  - SCR19: zdarzenie onchange na liście wyboru bez zmiany kontekstu
- **Typowe błędy (failures):**
  - F36: automatyczne wysłanie formularza po wypełnieniu ostatniego pola
  - F37: otwarcie nowego okna bez uprzedzenia po zmianie przycisku opcji, pola wyboru lub listy
- **Wzorzec dobrej daty w trzech polach:** GOV.UK Design System, „Date input”: https://design-system.service.gov.uk/components/date-input/
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
- Tytuł strony (`<title>`), nigdy nie zdradza odpowiedzi: „Test 6A: Dokąd jedziemy? · Wersja do testu · Randka w ciemno z formularzem”, na wersji poprawionej „Test 6A: Dokąd jedziemy? · Wersja poprawiona · Randka w ciemno z formularzem” (z numerem i tytułem danego testu).
- Nagłówek `h1`: jak w scenariuszu danego testu (np. „Dokąd jedziemy?”), bo jest częścią dema i jego odczytu.
- Okruszki na samej górze, nad `h1` (więc też nad banerem): „Randka 6 › Test 6A”. „Randka 6” to link do strony randki, „Test 6A” to bieżąca strona (bez linku).
- Link: „Wróć do randki 6” (ze strzałką w lewo jako ikoną), prowadzi do karty testu na stronie randki (D-042)
- Baner wersji do testu (6A–6C zła wersja oraz 6D): „**Wersja do testu.** Ta strona jest częścią ćwiczenia i może zawierać celowe błędy.”
- Baner wersji poprawionej: „**Wersja poprawiona.** Tak powinno to działać.”
- Informacja: „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”
- Na dole: zwinięta sekcja `<details>` „Co sprawdzić” z krokami testera danej sceny i zwinięta sekcja „Co mówi czytnik ekranu” z odczytem tej wersji (D-036).
- Odczyty na stronach demo: wersja do testu pokazuje tylko odczyty z kolumny „Zła wersja”, wersja poprawiona tylko z kolumny „Dobra wersja”, bez tych nazw. 6D ma jedną wersję, więc pokazuje wszystkie swoje odczyty (7.4). Wiersze z „nie dotyczy” pomijamy. Wiersz, który dotyczy jednej platformy, ma tę platformę zapisaną (pole `platform`), bez dopisku „(Twoja platforma)” (D-058). Pod nagłówkiem sekcji linia „Przybliżony odczyt. Służy jako informacja dla osób, które nie korzystają z czytnika ekranu na co dzień, a nie jako dokumentacja poszczególnych czytników. Może się różnić w zależności od czytnika, przeglądarki i systemu.” (D-061, D-063). Przypisanie wierszy: patrz notatki przy 4.5, 5.5 i 6.5.
- Tylko na wersji do testu (6A–6C i 6D), na dole jako pierwszy link (D-060): „Wróć do randki i oceń kandydata” (bez ikony). Prowadzi do grupy „Twój werdykt” tego testu na stronie randki (D-042).
- Pod nim link do drugiej wersji (D-040): na wersji poprawionej „Zobacz wersję do testu” (z ikoną lupy), na wersji do testu „Zobacz wersję poprawioną” (z ikoną zaznaczenia w kółku). 6D nie ma wersji poprawionej, więc nie ma tego linku.

### 3.2 Propozycje weekendu (6A)

| Wartość (`value`) | Etykieta opcji | Propozycje (4) | Tekst „rezerwacji” (zła wersja) |
|---|---|---|---|
| `morze` | Nad morze | Spacer po molo · Gofry o zachodzie słońca · Wejście na latarnię morską · Rejs statkiem po zatoce | Pan Filtr już zarezerwował pokój z widokiem na morze. |
| `gory` | W góry | Schronisko z widokiem · Szlak na Gęsią Szyję · Kolacja w karczmie · Sauna z widokiem na Tatry | Pan Filtr już zarezerwował pensjonat w Zakopanem. |
| `mazury` | Na Mazury | Kajaki o poranku · Ognisko nad jeziorem · Rejs żaglówką · Leniwe śniadanie na pomoście | Pan Filtr już zarezerwował domek nad jeziorem. |
| `krakow` | Do Krakowa | Spacer po Kazimierzu · Wawel · Obwarzanek na Rynku · Kolacja w piwnicy przy Rynku | Pan Filtr już zarezerwował hotel przy Rynku. |
| `praga` | Do Pragi | Most Karola o świcie · Zegar Orloj · Knedliki z sosem · Spacer nad Wełtawą | Pan Filtr już kupił bilety na pociąg do Pragi. |

### 3.3 Udogodnienia (6B)

| `value` | Etykieta |
|---|---|
| `sauna` | Sauna |
| `jedzenie` | Dobre jedzenie |
| `psy` | Psy mile widziane |
| `rowery` | Rowery |

### 3.4 Miejsca po drodze (6D), postaci fikcyjne

| `value` | Etykieta | Miejsca (3) |
|---|---|---|
| `pierogi` | Pierogi | Pierogarnia „U Halinki” · Bar „Ruskie i Spółka” · Gospoda „Pod Lepionym” |
| `pizza` | Pizza | Pizzeria „Na Grubym” · „Piec i Basta” · „Margherita przy Drodze” |
| `sushi` | Sushi | „Ryż i Rozmowy” · „Maki na Trasie” · „Sushi Pod Mostem” |
| `wege` | Coś wege | „Zielony Postój” · „Bistro Ciecierzyca” · „Dobra Marchewka” |

---

## 4. Test 6A: „Dokąd jedziemy?”

**Cel:** pokazać najczęstszy błąd 3.2.2, czyli zmianę strony w momencie zmiany wartości listy.

### 4.1 Wspólne elementy (obie wersje)
- Nagłówek `h1`: „Dokąd jedziemy?”
- Kontekst: „Pan Filtr pyta, gdzie chcesz jechać na weekend. Przejrzyj spokojnie wszystkie opcje.”
- Formularz (GET do tej samej strony):
  - lista `<select>` z etykietą **„Dokąd jedziemy?”**, `name="dokad"`, opcje z tabeli 3.2 w podanej kolejności, domyślnie wybrana „Nad morze”,
  - (tylko dobra wersja) przycisk **„Wybieram, gdzie chcę jechać”**.
- Sekcja „Nasz plan” (`h2`) pod formularzem: lista 4 propozycji dla wybranego kierunku. Przy pierwszym wejściu bez parametru pokazuje propozycje dla „Nad morze”.

### 4.2 Zła wersja (`/demo/06/6a`)
- **Błąd:** zdarzenie `change` na liście **automatycznie wysyła formularz** (GET, `?dokad=…`), więc strona się przeładowuje.
- Po przeładowaniu z parametrem:
  - na samej górze treści (przed formularzem) pojawia się komunikat z nagłówkiem `h2`: **„Jedziemy: W góry!”**, a pod nim tekst rezerwacji z tabeli 3.2 (np. „Pan Filtr już zarezerwował pensjonat w Zakopanem.”). To zwykła treść strony (nagłówek i akapit), **nie region na żywo** (bez `role="status"` i `aria-live`): po przeładowaniu czytnik niczego nie ogłasza,
  - lista ma ustawioną wybraną wartość, a „Nasz plan” pokazuje jej propozycje,
  - fokus jest tam, gdzie po zwykłym załadowaniu strony (na początku dokumentu). **Nie przenosimy go sztucznie, to naturalny skutek przeładowania.**
- Wszystko inne (etykiety, kolejność, struktura) identyczne jak w dobrej wersji.

### 4.3 Dobra wersja (`/demo/06/6a-fixed`)
- Zmiana wartości listy **niczego nie robi**.
- Przycisk „Wybieram, gdzie chcę jechać” aktualizuje sekcję „Nasz plan” bez przeładowania. Fokus zostaje na przycisku. Region statusu pod przyciskiem (`role="status"`, obecny w DOM od załadowania strony, początkowo pusty) dostaje tekst: **„Jedźmy W góry! Plan zaktualizowany: 4 propozycje poniżej.”** (nazwa kierunku dokładnie jak na liście). Komunikat mówi też, że zmienił się „Nasz plan”, bo ta zmiana treści inaczej nie byłaby ogłoszona (4.1.3).

### 4.4 Kroki testera

Ta sama lista na obu stronach (wersja do testu i wersja poprawiona), więc nie nazywa przycisku, który ma tylko wersja poprawiona.

1. **Mysz:**
   1. Kliknij listę „Dokąd jedziemy?” i wybierz „W góry”.
   2. Zanotuj, czy zmieniło się coś poza wybraną wartością, np. przeładowanie strony albo komunikat.
   3. Jeśli formularz ma przycisk, kliknij go i zanotuj, co się stało.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do listy „Dokąd jedziemy?”.
   2. Naciśnij **strzałkę w dół** jeden raz. Na Windows strzałka od razu zmienia wartość, na macOS otwiera listę.
   3. Zanotuj, co się stało i gdzie jest fokus.
   4. Powtórz, otwierając listę: **Alt + strzałka w dół** (Windows) albo **strzałka w dół** (macOS). Wybierz „Do Pragi” i zatwierdź Enterem.
   5. Jeśli formularz ma przycisk, przejdź do niego Tabem i naciśnij Enter. Zanotuj, gdzie jest fokus.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do listy, posłuchaj, co czytnik ogłasza, i naciśnij strzałkę w dół. Zanotuj, co słychać i gdzie jest fokus.
   2. **VoiceOver:** przejdź do listy, otwórz ją **VO + spacja**, wybierz „Do Pragi” i zatwierdź. Zanotuj, co słychać i gdzie jest kursor VoiceOver.
   3. **TalkBack:** przesuwaj palcem w prawo do listy „Dokąd jedziemy?”, stuknij dwukrotnie, w oknie wyboru przejdź do „Do Pragi” i stuknij dwukrotnie. Zanotuj, co się stało i gdzie jest fokus TalkBack.
   4. Jeśli formularz ma przycisk, naciśnij go i sprawdź, czy czytnik ogłasza wynik, a fokus zostaje na przycisku.

### 4.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wybór opcji na liście | | |
| NVDA, po strzałce w dół | Zmiana opcji na „W góry” i od razu przeładowanie strony. Fokus czytnika idzie na górę strony. Do opcji „Do Pragi” nie da się dojść strzałkami. Po przeładowaniu: „Dokąd jedziemy?, nagłówek poziom 1” albo odczyt od początku strony. Fokus na początku dokumentu. | „W góry”, nic więcej się nie dzieje. Można przejść do kolejnych opcji i zatwierdzić wybór w kolejnym kroku. Brak przeładowania. |
| VoiceOver i TalkBack | Po wybraniu opcji strona się przeładowuje, fokus czytnika wraca na początek strony (odczyt tytułu strony albo pierwszego elementu). | Po wybraniu opcji nie ma przeładowania. Wybraną opcję można zatwierdzić przyciskiem. |
| Po „Wybieram, gdzie chcę jechać” | nie dotyczy | „Jedźmy W góry! Plan zaktualizowany: 4 propozycje poniżej.”, fokus zostaje na przycisku. |

> 🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-02), słowo w słowo (D-063). Na stronie pole „Wybór opcji na liście” z dwoma czytnikami (D-068).

### 4.6 Werdykt (osobny dla każdej platformy, D-016)
- 🚩 **Czerwona flaga:** NVDA + Chrome (Windows). Strzałka na zamkniętej liście od razu zmienia wartość i przeładowuje stronę, więc nie da się wybrać dowolnej opcji z klawiatury.
- 🟡 **Żółta flaga:** VoiceOver + Chrome (macOS) i TalkBack + Chrome (Android). Wybór jest możliwy, ale po zatwierdzeniu strona niespodziewanie się przeładowuje, a fokus czytnika wraca na początek strony.

> 🔧 Notatka dla zespołu: VoiceOver i TalkBack zachowują się tak samo (testy PO, 2026-12-02), więc jeden werdykt dla obu platform. Werdykt dla Androida nie jest już przewidywany (bez „przewidywana, do potwierdzenia” i bez pola `predicted`). „Porównaj z Ally” sprawdza werdykt dla każdej platformy osobno (D-058, D-064). Od D-074 nazwy w werdyktach w kolejności „czytnik + przeglądarka (system)”, a komunikat po porównaniu mówi, gdzie Ally widzi to inaczej, np. przy 🚩: „… Na macOS z VoiceOver i na Androidzie z TalkBack Ally widzi to inaczej. Zobacz dlaczego poniżej.”

**Komentarz Ally** (raz, po wszystkich werdyktach platform): „Pan Filtr kupił bilety, zanim skończyliście rozmawiać o kierunku. Z takim pośpiechem trudno cokolwiek zaplanować razem.”

### 4.7 Uwagi platformowe

🔧 Notatka dla zespołu: cała sekcja 4.7 to wiedza dla testujących, nie tekst na stronę.
- Windows, Chrome: strzałka na zamkniętej liście zmienia wartość i uruchamia `change`.
- macOS (Chromium): **sprawdzone w pilocie (2026-11-29, VoiceOver + Brave):** strzałki otwierają listę (jak natywne listy macOS), a nie zmieniają od razu wartości. Stąd 🟡 żółta flaga. Zestaw dla macOS to od 2026-11-30 VoiceOver + Chrome (D-047): do potwierdzenia na Chrome.
- Android, TalkBack: lista otwiera systemowe okno wyboru, a zdarzenie `change` pada dopiero po wyborze opcji. Błąd nadal jest odczuwalny przez przeładowanie i utratę miejsca na stronie.
- Alt + strzałka w dół to obejście znane niewielu użytkownikom. Opisujemy je jako ciekawostkę, nie usprawiedliwienie.

### 4.8 Kryteria akceptacji sceny
- [ ] Zła wersja przeładowuje stronę przy każdej zmianie wartości listy (klawiatura i mysz).
- [ ] Po przeładowaniu widać komunikat „Jedziemy: …!”, a lista ma wybraną wartość.
- [ ] Dobra wersja nie reaguje na zmianę wartości, tylko na przycisk.
- [ ] Region statusu istnieje od załadowania strony, a komunikat jest ogłaszany bez przenoszenia fokusa.
- [ ] Obie wersje są poza tym identyczne.

---

## 5. Test 6B: „Co musi być na miejscu?”

**Cel:** pokazać, że zmiana stanu pola wyboru nie może wysyłać formularza.

### 5.1 Wspólne elementy
- Nagłówek `h1`: „Co musi być na miejscu?”
- Kontekst: „Pan Filtr pyta, czego potrzebujesz na weekendzie. Możesz wybrać kilka rzeczy.”
- Formularz (GET):
  - `fieldset` z `legend` **„Co musi być na miejscu?”**,
  - pola wyboru z tabeli 3.3 (`name="udogodnienia"`, wiele wartości),
  - ukryte pole `zmiana=1` (w obu wersjach), żeby po przeładowaniu było wiadomo, że formularz wysłano, także gdy nic nie jest zaznaczone,
  - przycisk **„Zapisz wybory”** (w obu wersjach).
- Region statusu pod przyciskiem (`role="status"`, obecny od załadowania strony, początkowo pusty).
- Sekcja „Twoje wybory” (`h2`): **„Wybrano: sauna, dobre jedzenie i rowery.”** albo **„Nic jeszcze nie wybrano.”**
- Lista wybranych we wszystkich komunikatach: etykiety z tabeli 3.3 małymi literami, w kolejności z listy, oddzielone przecinkami, z „i” przed ostatnią (np. „sauna”, „sauna i dobre jedzenie”, „sauna, dobre jedzenie i rowery”).

### 5.2 Zła wersja (`/demo/06/6b`)
- **Błąd:** zdarzenie `change` na każdym polu wyboru **automatycznie wysyła formularz**, więc strona się przeładowuje.
- Po przeładowaniu:
  - na górze treści (przed formularzem) komunikat: nagłówek `h2` **„Pan Filtr zmienił rezerwację!”** i akapit **„Teraz: sauna, dobre jedzenie i rowery.”**. Po odznaczeniu ostatniego pola: **„Teraz: bez udogodnień.”** To zwykła treść strony, **nie region na żywo** (bez `role="status"` i `aria-live`): po przeładowaniu czytnik niczego nie ogłasza,
  - pola wyboru mają odtworzony stan z parametrów adresu, a „Twoje wybory” pokazuje wybrane,
  - fokus jest na początku dokumentu (naturalny skutek przeładowania).
- Przycisk „Zapisz wybory” działa tak samo jak w dobrej wersji, ale użytkownik rzadko do niego dociera.

### 5.3 Dobra wersja (`/demo/06/6b-fixed`)
- Zaznaczenie zmienia tylko stan pola.
- „Zapisz wybory” aktualizuje „Twoje wybory” i region statusu: **„Zapisano wybory: sauna i dobre jedzenie.”** Fokus zostaje na przycisku. Gdy nic nie jest zaznaczone: **„Zapisano wybory: bez udogodnień.”**

### 5.4 Kroki testera

Ta sama lista na obu stronach. Przycisk „Zapisz wybory” mają obie wersje, więc lista może go nazwać.

1. **Mysz:**
   1. Kliknij „Sauna”. Zanotuj, czy zmieniło się coś poza zaznaczeniem pola.
   2. Spróbuj zaznaczyć jeszcze „Dobre jedzenie”.
   3. Kliknij „Zapisz wybory” i zanotuj, co się stało.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do „Sauna” i naciśnij **spację**.
   2. Zanotuj, co się stało i gdzie jest fokus.
   3. Spróbuj zaznaczyć jeszcze „Dobre jedzenie”.
   4. Przejdź Tabem do „Zapisz wybory” i naciśnij Enter. Zanotuj, gdzie jest fokus.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do „Sauna” i naciśnij spację. Zanotuj, co słychać i gdzie jest fokus.
   2. **VoiceOver:** przejdź do „Sauna” i zaznacz pole **VO + spacja**. Zanotuj, co słychać i gdzie jest kursor VoiceOver.
   3. **TalkBack:** przesuń palcem do „Sauna”, stuknij dwukrotnie, a potem spróbuj dojść przesunięciem w prawo do „Dobre jedzenie”.
   4. Naciśnij „Zapisz wybory” i sprawdź, czy czytnik ogłasza wynik, a fokus zostaje na przycisku.

### 5.5 Oczekiwany wynik

Jeden wiersz dla wszystkich czytników (D-063):
- **Zła:** Po wyborze opcji czytnik zaczyna ogłaszać „Sauna, zaznaczone…”, przerywa i czyta tytuł strony: „Test 6B: Co musi być na miejscu? Wersja do testu…”. Fokus czytnika ustawia się na początku strony. Do opcji „Dobre jedzenie” trzeba wracać kilkoma naciśnięciami Tab.
- **Dobra:** „Sauna, pole wyboru, zaznaczone”, potem Tab i „Dobre jedzenie, pole wyboru, niezaznaczone”.

> 🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-02), słowo w słowo. Wiersze tylko dla TalkBack usunięte.

### 5.6 Werdykt
- 🟡 **Żółta flaga:** da się to obsłużyć, ale każdy wybór kosztuje powrót przez stronę.

**Komentarz Ally:** „Każde »a może sauna?« kończy się jego wyjściem z restauracji. Ile razy można zaczynać rozmowę od nowa?”

### 5.7 Kryteria akceptacji sceny
- [ ] Zła wersja przeładowuje stronę przy każdej zmianie pola wyboru i odtwarza stan wszystkich pól.
- [ ] Komunikat po przeładowaniu wymienia wybrane udogodnienia w kolejności z listy (albo „bez udogodnień”).
- [ ] Dobra wersja reaguje tylko na przycisk.
- [ ] Obie wersje mają `fieldset` i `legend`.

---

## 6. Test 6C: „Kiedy jedziemy?”

**Cel:** pokazać mniej oczywistą zmianę kontekstu: **automatyczne przeniesienie fokusa** podczas pisania (P-08).

**Ważne:** obie wersje mają identyczne, poprawne etykiety, grupę i podpowiedź. **Jedyna różnica to automatyczne przeskakiwanie fokusa.**

### 6.1 Wspólne elementy
- Nagłówek `h1`: „Kiedy jedziemy?”
- Kontekst: „Pan Filtr pyta o datę wyjazdu. Powiedz mu to w swoim tempie.”
- Formularz:
  - `fieldset` z `legend` **„Kiedy jedziemy?”**,
  - podpowiedź powiązana z grupą (`aria-describedby` na `fieldset`): **„Na przykład 13 01 2027”** (w obu wersjach),
  - trzy pola tekstowe w jednej linii, każde z widoczną etykietą nad polem:
    - **„Dzień”**: `name="dzien"`, `inputmode="numeric"`, szerokość na 2 znaki,
    - **„Miesiąc”**: `name="miesiac"`, `inputmode="numeric"`, szerokość na 2 znaki,
    - **„Rok”**: `name="rok"`, `inputmode="numeric"`, szerokość na 4 znaki,
  - **bez** atrybutu `maxlength` (żeby nie blokować poprawiania), **bez** `type="number"`,
  - przycisk **„Zapisz termin”**.
- Po „Zapisz termin” region statusu (obecny od początku): **„Zapisano termin: 13.01.2027”**. Data dokładnie tak, jak ją wpisano (bez spacji na początku i końcu pola), połączona kropkami, bez dopisywania zer i bez sprawdzania (np. „5”, „06”, „2026” → „Zapisano termin: 5.06.2026”). Fokus zostaje na przycisku. Walidacji poprawności daty w tej scenie **nie robimy** (to temat randek 8 i 9). Jeśli któreś pole jest puste: „Uzupełnij dzień, miesiąc i rok.”

### 6.2 Zła wersja (`/demo/06/6c`)
- **Błąd:**
  - po wpisaniu 2 znaków w „Dzień” fokus **sam przeskakuje** do „Miesiąc”,
  - po wpisaniu 2 znaków w „Miesiąc” fokus **sam przeskakuje** do „Rok”,
  - Backspace w pustym polu **nie cofa** do poprzedniego pola (zwykłe zachowanie przeglądarki, nic nie dodajemy).
- Wszystko inne identyczne jak w dobrej wersji.

### 6.3 Dobra wersja (`/demo/06/6c-fixed`)
- Brak automatycznego przeskakiwania. Między polami przechodzi się Tabem, kiedy użytkownik chce.

### 6.4 Kroki testera

Ta sama lista na obu stronach. Przycisk „Zapisz termin” mają obie wersje, więc lista może go nazwać. Pola są tekstowe, więc także przy myszy trzeba coś wpisać.

1. **Mysz:**
   1. Kliknij pole „Dzień” i wpisz „13”. Zanotuj, w którym polu jest kursor.
   2. Kliknij z powrotem w „Dzień” i popraw na „12”.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do „Dzień” i wpisz „13”.
   2. Zorientuj się, że miało być „12”, i spróbuj to poprawić. Zanotuj, gdzie jest fokus.
   3. Wpisz cały termin, przejdź do „Zapisz termin” i naciśnij Enter. Zanotuj, gdzie jest fokus.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do „Dzień”, posłuchaj, czy czytnik odczytuje podpowiedź „Na przykład 13 01 2027”, i wpisz „13”. Zanotuj, w którym polu jesteś według czytnika.
   2. **VoiceOver:** przejdź do „Dzień”, posłuchaj podpowiedzi i wpisz „13”. Zanotuj, w którym polu jest kursor VoiceOver.
   3. **TalkBack:** stuknij dwukrotnie w pole „Dzień”, wpisz „13” na klawiaturze ekranowej i spróbuj poprawić. Zwróć uwagę, czy klawiatura ekranowa się nie zamyka i czy TalkBack informuje o zmianie pola.
   4. Naciśnij „Zapisz termin” i sprawdź, czy czytnik ogłasza komunikat, a fokus zostaje na przycisku.

### 6.5 Oczekiwany wynik

Jeden wiersz dla wszystkich czytników (D-063):
- **Zła:** Po wpisaniu np. „13” od razu „Miesiąc, pole edycji” (NVDA), „Miesiąc, edycja tekstu” (VoiceOver) albo „Edytowanie. Miesiąc. Pole edycji” (TalkBack). Użytkownik czytnika może nie zauważyć przeskoku i wpisać miesiąc jako ciąg dalszy dnia. Poprawka wymaga Shift+Tab.
- **Dobra:** „Kiedy jedziemy?, grupa. Na przykład 13 01 2027. Dzień, pole edycji”. Po „13” nic się nie dzieje, Backspace poprawia, a Tab przenosi do „Miesiąc, pole edycji”.

> 🔧 Notatka dla zespołu: wersja do testu z testów PO (2026-12-02), słowo w słowo. Wersja poprawiona: bez „≈”, z nową podpowiedzią. Wiersze tylko dla TalkBack usunięte.

### 6.6 Werdykt
- 🟡 **Żółta flaga:** przeszkadza w wypełnianiu i prowokuje błędy, ale nie blokuje całkowicie.

**Komentarz Ally:** „Kończenie zdań za kogoś bywa urocze tylko w filmach. Tu kończy się pomyłką w dacie wyjazdu.”

### 6.7 Kryteria akceptacji sceny
- [ ] Zła wersja przenosi fokus po 2 znakach w polach „Dzień” i „Miesiąc”, także przy wklejaniu.
- [ ] Obie wersje mają identyczną grupę, podpowiedź i etykiety.
- [ ] Komunikat po „Zapisz termin” jest ogłaszany bez przenoszenia fokusa.

---

## 7. Test 6D: „Co zjemy po drodze?” (zielona flaga z uprzedzeniem)

**Cel:** pokazać, że zmiana kontekstu nie jest zakazana, jeśli użytkownik jest uprzedzony, a fokus i komunikaty są dobrze obsłużone.

**Typ:** pojedyncza wersja (`/demo/06/6d`), czyli wersja do testu, z banerem wersji do testu (3.1). Bez wersji poprawionej. Na stronie randki ma pytanie „Twój werdykt: test 6D” i przycisk „Porównaj z Ally” (D-037).

### 7.1 Elementy
- Nagłówek `h1`: „Co zjemy po drodze?”
- Kontekst: „Pan Filtr pyta, na co masz ochotę w trasie. Tym razem uprzedza, co się stanie.”
- Lista `<select>` z etykietą **„Co zjemy po drodze?”**, `name="jedzenie"`, opcje z tabeli 3.4, domyślnie „Pierogi”.
- Opis powiązany z listą (`aria-describedby`), widoczny **nad listą** (pod etykietą): **„Zmiana wyboru odświeży listę miejsc poniżej.”**
- Sekcja „Miejsca po drodze” (`h2`) z listą 3 miejsc.
- Region statusu (obecny od początku).

### 7.2 Zachowanie
- Zmiana wartości listy od razu, bez przycisku, aktualizuje „Miejsca po drodze” bez przeładowania.
- Fokus **zostaje na liście**.
- Region statusu dostaje: **„Lista miejsc zaktualizowana: 3 miejsca po drodze z kategorii Pizza”**. Nazwa kategorii dokładnie jak na liście (np. „…z kategorii Coś wege”).

### 7.3 Kroki testera

Strona ma jedną wersję (wersja do testu) i nie ma przycisku.

1. **Mysz:**
   1. Kliknij listę „Co zjemy po drodze?” i wybierz „Pizza”.
   2. Zanotuj, co zmieniło się na stronie i czy ta zmiana była zapowiedziana.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do listy „Co zjemy po drodze?”.
   2. Zmień wybór strzałką (na macOS strzałka otwiera listę: wybierz „Pizza” i zatwierdź Enterem).
   3. Sprawdź, czy fokus został na liście.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do listy i posłuchaj, czy uprzedzenie zostało odczytane. Zmień wybór strzałką i sprawdź, czy komunikat został odczytany, a fokus został na liście.
   2. **VoiceOver:** przejdź do listy i posłuchaj uprzedzenia. Otwórz listę **VO + spacja**, wybierz „Pizza” i zatwierdź. Sprawdź, czy komunikat został odczytany i gdzie jest kursor VoiceOver.
   3. **TalkBack:** przesuń palcem do listy i posłuchaj uprzedzenia. Stuknij dwukrotnie, wybierz „Pizza” i stuknij dwukrotnie. Sprawdź, czy komunikat został odczytany i gdzie jest fokus TalkBack.

### 7.4 Oczekiwany wynik

| | Odczyt |
|---|---|
| NVDA | Co zjemy po drodze?, lista rozwijana, Pierogi. Zmiana wyboru odświeży listę miejsc poniżej. |
| VoiceOver | Pierogi, Co zjemy po drodze? Zmiana wyboru odświeży listę miejsc poniżej, menu wyskakujące zwinięte, przycisk |
| TalkBack | Widok zwinięty. Pierogi, Co zjemy po drodze?, wyskakujący przycisk otwierający menu. Zmiana wyboru odświeży listę miejsc poniżej. |
| (na końcu, dla wszystkich czytników) | Po zmianie opcji fokus się nie przesuwa, a czytnik ogłasza „Lista miejsc zaktualizowana: 3 miejsca po drodze z kategorii Pizza”. |

> 🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-02), słowo w słowo; odczyt TalkBack poprawiony przez PO 2026-12-03 (dopisane uprzedzenie). Na stronie jedno pole: czytniki, a pod nimi komentarz dla wszystkich (D-068).

### 7.5 Werdykt
- ✅ **Zielona flaga:** zgodne z 3.2.2, bo użytkownik wie z wyprzedzeniem, co się stanie.
- 💬 **Do przegadania:** tylko na Windows strzałki odświeżają listę przy każdej opcji. Przycisk „Pokaż miejsca” byłby wygodniejszy. Na VoiceOver i TalkBack problem nie występuje, bo wybór odbywa się w oknie wyboru.

> 🔧 Notatka dla zespołu: w porównaniu „Porównaj z Ally” odpowiedzią Ally jest ✅ Zielona flaga. 💬 Do przegadania to uwaga do werdyktu, nie odpowiedź.

**Komentarz Ally:** „Widzisz? Zapytał, uprzedził, poczekał na Ciebie. Z takim można jechać na weekend.”

### 7.6 Kryteria akceptacji sceny
- [ ] Uprzedzenie jest widoczne przed listą i odczytywane razem z nią.
- [ ] Zmiana wartości aktualizuje miejsca bez przeładowania i bez ruszania fokusa.
- [ ] Komunikat jest ogłaszany przez region statusu obecny od początku.

---

## 8. Ramka „Dlaczego różne werdykty?” (na stronie randki, przy 6A)

> Ten sam kod może działać inaczej w różnych systemach, przeglądarkach i czytnikach ekranu. W teście 6A ta sama lista na Windows blokuje wybór, a na telefonie z TalkBack tylko przeszkadza. Dlatego testujemy na więcej niż jednym zestawie, a w raporcie podajemy, gdzie występuje problem.

---

## 9. Po pilocie: do uzupełnienia

- [x] odczyty z testów PO na 3 zestawach (2026-12-02, D-064), bez „≈”,
- [ ] dokładna nazwa roli listy w odczycie TalkBack (4.5) i kolejność słów w odczycie TalkBack (5.5),
- [ ] czy TalkBack ogłasza przeskok fokusa w 6C (6.5),
- [x] potwierdzenie zachowania listy w 6A na VoiceOver + Brave: strzałki otwierają listę, werdykt dla macOS: 🟡 żółta flaga (2026-11-29),
- [ ] to samo na nowym zestawie VoiceOver + Chrome (D-047): czy strzałki też otwierają listę,
- [ ] „Twoja kolej”: czy czytnik pomija emoji wewnątrz komunikatu po „Porównaj z Ally” (NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome). Jeśli je odczytuje, usuwamy emoji tylko z komunikatów,
- [x] werdykt dla TalkBack w 6A potwierdzony: 🟡 żółta flaga, jak VoiceOver (2026-12-02),
- [ ] zachowanie klawiatury ekranowej w 6C,
- [ ] decyzja PO: go / no-go.
