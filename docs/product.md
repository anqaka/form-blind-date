# Randka w ciemno z formularzem: opis produktu

Wersja: 2026-12-08 · Status: **zaakceptowany kierunek; MVP (randki 1–9 i strony stałe, D-093) zakończony 2026-12-10, wydanie v1.0.0 (D-114); następny etap: randki 10–12**; randki 10, 11 i 12 po MVP; paczki A (randki 1, 2, 8) i B (randki 3, 4, 9) zakończone; pilot (randka 6) zaakceptowany: GO (D-052)
Decyzje szczegółowe: `decisions.md`

---

## 1. W skrócie

**Co to jest:** prosta, statyczna strona edukacyjna, która uczy ręcznego testowania dostępności formularzy. Robi to przez serię 12 zabawnych „randek”. Każda randka to jeden obszar wytycznych audytowych („WCAG Audyt 7 – Formularze”). Każdy kandydat to formularz z „czerwoną flagą” (błąd) albo „zieloną flagą” (dobre rozwiązanie).

**Po co:** wytyczne są kompletne, ale suche. Historia z postaciami i sytuacjami z życia sprawia, że reguły zostają w pamięci. Pod humorem jest zawsze pełna, merytoryczna treść testów.

**Dla kogo:**
- testerzy i audytorzy, szczególnie juniorzy uczący się procedury,
- programiści front-end, żeby wiedzieli, co zostanie sprawdzone i dlaczego,
- projektanci UX/UI, bo wiele błędów powstaje już w makiecie,
- PM-owie i klienci, jako lekkie wprowadzenie do tematu.

**Zasada tonu:** śmiejemy się z formularzy, nigdy z użytkowników. Osoba korzystająca z czytnika ekranu nie jest żartem, żartem jest formularz, który ją zawodzi.

---

## 2. Rama opowieści

### Ty
Użytkownik strony występuje w drugiej osobie, neutralnie płciowo. Kandydaci to na zmianę Pan i Pani.

### Ally, Twoja swatka
Narratorka całej serii. Imię to gra słów: *a11y* czyta się jak „ally”, czyli sojusznik. Ally przedstawia kandydatów, a po randce pomaga ocenić, czy to materiał na związek. Jest życzliwa, ale nie da sobie wcisnąć kitu.

### Tekst strony startowej

> Formularze szukają miłości. Każdy z nich twierdzi, że jest dostępny.
> Ally, Twoja swatka, umówiła Cię na 9 randek. Twoje zadanie: sprawdzić, czy kandydat naprawdę jest taki, za jakiego się podaje.
> Weź ze sobą klawiaturę, czytnik ekranu, mysz i DevTools. Zdrowy sceptycyzm też się przyda.

Pod tekstem jest siatka 12 randek. Nagłówek karty nie jest linkiem; na końcu karty aktywnej randki jest link wyglądający jak przycisk, „Przejdź do randki 1” (z numerem tej karty, D-056). Pod siatką przyciski „Zacznij od pierwszej randki” i „Przejdź do bilansu randek”.
Karty randek jeszcze niezbudowanych nie mają linku: randki 10, 11 i 12, budowane po MVP, mają etykietę „W przygotowaniu” i zdanie „Ally ustala termin, prawdopodobnie dopiero po Nowym Roku.” (D-093). Tak samo w nawigacji „Poprzednia / Następna randka”.

---

## 3. Dwanaście randek

| # | Tytuł | Kandydat / kontekst | Obszar wytycznych | KS | Status scenariusza |
|---|---|---|---|---|---|
| 1 | Nie przedstawił się | Pan Kontakt, formularz kontaktowy | Etykieta obecna | 1.3.1, 3.3.2, 4.1.2 | zbudowana i scalona: `scenarios/date-01.md` (paczka A, pull request #1) |
| 2 | Nie wiem, czego ode mnie oczekujesz | Pani Rezerwacja, rezerwacja stolika na randkę | Pole posiada instrukcje | 3.3.2 | zbudowana i scalona: `scenarios/date-02.md` (paczka A, pull request #2) |
| 3 | Mówi ogólnikami | Pan Ankieta, ankieta po randce | Etykiety i instrukcje są zrozumiałe | 3.3.2, 2.4.6 | zbudowana i scalona: `scenarios/date-03.md` (paczka B, pull request #4) |
| 4 | Catfishing | Pan Profil, profil w aplikacji randkowej | Etykieta i instrukcje zdefiniowane programistycznie | 1.3.1, 3.3.2, 4.1.2 | zbudowana i scalona: `scenarios/date-04.md` (paczka B, pull request #5) |
| 5 | Pamięta, co lubisz | Pani Dostawa, kwiaty po randce | Określenie pożądanej wartości | 1.3.5 | zbudowana i scalona: `scenarios/date-05.md` (pull request #8, D-078, D-090, D-092, D-094) |
| **6** | **Wychodzi z restauracji w połowie zdania** | **Pan Filtr, planowanie wspólnego weekendu** | **Podczas wprowadzania danych** | **3.2.2** | **zbudowana: `scenarios/date-06.md` (pilot, GO)** |
| 7 | Nie mówi, co się zmieniło | Pani Wyszukiwarka, wspólne gotowanie | Walidacja dynamiczna i powiadomienie o zmianach | 4.1.2, 4.1.3 | scenariusz: `scenarios/date-07.md` (MVP, D-093; zaktualizowany do obowiązujących zasad, D-095); zaakceptowana i scalona z `main`, D-097 |
| 8 | Ma focha i nie mówi o co | Pan Rejestracja, zapis na kurs tańca dla par | Identyfikacja błędów | 3.3.1 | zbudowana i scalona: `scenarios/date-08.md` (paczka A, wariant B, D-065, pull request #3) |
| 9 | Mówi, co możesz poprawić | Pani Hasło, wspólne konto w aplikacji „Kalendarz randek” | Sugestie korekty błędów | 3.3.3 | zbudowana i scalona: `scenarios/date-09.md` (paczka B, pull request #6) |
| 10 | Oświadczyny na pierwszej randce | Pan Zamówienie, koszyk i płatność | Zapobieganie błędom prawnym i finansowym | 3.3.4 | po MVP (D-093), scenariusz do akceptacji PO: `scenarios/date-10.md` (D-076) |
| 11 | Trzeci raz pyta, jak masz na imię | Pani Kreator, wieloetapowy wniosek | Ponowne wprowadzanie danych | 3.3.7 | po MVP (D-093), scenariusz do akceptacji PO: `scenarios/date-11.md` (D-077, P-17) |
| 12 | Quiz z pamięci na drugiej randce | Pan Logowanie, album „Nasze zdjęcia” | Dostępne uwierzytelnianie (minimum) | 3.3.8 | po MVP (D-093), scenariusz do akceptacji PO: `scenarios/date-12.md` |

**Finał:** „Ten jedyny”, czyli formularz idealny (po MVP, gdy będą zbudowane randki 10–12; w MVP tylko zapowiedź w ostatniej kwestii Ally w sekcji „Co na to swatka Ally?” na stronie bilansu, D-111), oraz **bilans randek** (checklista wszystkich obszarów, w MVP, D-093).

---

## 4. Ścieżka użytkownika

„Pilot” to wyłącznie nasz etap budowy. Użytkownik nie widzi podziału na pilota i paczki (D-034).

1. **Start:** intro Ally i siatka randek.
2. Dwie ścieżki:
   - **po kolei:** randka 1 → … → 12 → finał (nawigacja „Poprzednia / Następna randka”),
   - **na skróty:** wejście od razu w konkretną randkę, np. z linku w raporcie z audytu, zgłoszeniu albo code review.
3. **Finał:** bilans randek do wydruku albo do odhaczania w trakcie audytu.

Każda randka ma stały adres (`/dates/06`), więc łatwo ją podlinkować.

**Strony informacyjne (D-048):**
- **„O stronie”** (`/about`, treść: `docs/pages/about.md`), z sekcją „Kontakt” pod adresem `/about#kontakt`,
- **„Na czym testować?”** (`/test-setups`, treść: `docs/pages/test-setups.md`),
- **„Narzędzia”** (`/tools`, treść: `docs/pages/tools.md`, D-055).

W stopce każdej strony linki w tej kolejności: **„O stronie · Na czym testować? · Narzędzia · Kontakt”** (D-055) (Kontakt prowadzi do `/about#kontakt`). Na każdej stronie randki, przy linii „Narzędzia” w sekcji „Jak sprawdzić?”, jest link **„Dlaczego te zestawy?”** do `/test-setups`.

**Linki zewnętrzne (D-049):** każdy link prowadzący poza stronę (np. LinkedIn, GitHub, WebAIM, W3C, GOV.UK, linki w „Ściądze”) otwiera się w nowej karcie i jest wyraźnie oznaczony: ikona „link zewnętrzny” na końcu linku (po tekście), ukryty tekst „ (otwiera się w nowej karcie)” po widocznym tekście oraz podpowiedź „Otwiera się w nowej karcie” po najechaniu i przy fokusie.

---

## 5. Anatomia strony randki (D-031)

Strona prowadzi od nauki do ćwiczenia: najpierw metoda, potem samodzielny test, na końcu porównanie z Ally.

Od góry do dołu:
1. **Ścieżka nawigacyjna:** Start › Randki › Randka 6
2. **Nagłówek `h1`:** Randka 6: „Wychodzi z restauracji w połowie zdania”
3. **Kandydat / Kandydatka w skrócie:** karta wizualnie oddzielona od reszty (ramka): imię, kontekst, obszar wytycznych, KS. Na liście KS opcjonalnie dodatkowy punkt „Powiązane: …” z KS pomocniczymi, np. „Powiązane: 1.4.1 Użycie koloru (A)” w randce 8 (D-067)
4. **Scena:** narracja (ok. 80–150 słów) i komentarz Ally
5. **A w formularzu to znaczy…:** przełożenie na język techniczny (2–4 zdania)
6. **Jak sprawdzić?:** numerowane kroki z wytycznych. Przy krokach dwie linie (D-102):
   - „Narzędzia: [narzędzia tej randki], czytnik ekranu na komputerze i na telefonie (zalecane oba, minimum jeden). Jak obsługiwać czytnik ekranu” (link do `/tools#czytniki-ekranu`),
   - „Ally sprawdziła te testy na: NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android). Na innym zestawie wynik może być inny. Na czym testować?” (link do `/test-setups`; zestawy z `src/data/platforms.ts`). Informacja o zestawach jest tylko na stronie randki, nie na stronach dem.
7. **Jak ocenić?:** skala flag dla tego obszaru (dawny „werdykt ogólny”): co jest czerwoną flagą, żółtą flagą i co jest „do przegadania”
8. **Twoja kolej:** nagłówek „Twoja kolej”, pod nim „Przetestuj kandydata samodzielnie” albo „Przetestuj kandydatkę samodzielnie” (z pola `candidateLabel`). Zawiera:
   - **karty mikro-scen** (patrz 5.1),
   - przycisk **„Wyczyść moje werdykty z tej randki”** (patrz 5.3)
9. **Ściąga:** KS, techniki WCAG, linki
10. **Nawigacja:** poprzednia i następna randka

### 5.1 Karta mikro-sceny (D-032)

W tekstach dla użytkownika ćwiczenie to **„test”** („Test 6A”, „Twój werdykt: test 6A”). Słowo „scena” zostaje tylko w sekcji „Scena”, czyli w opowieści (D-037). W dokumentacji i w kodzie „scena” (`scene`) zostaje.

1. Tytuł w formie **„Test 6A: Dokąd jedziemy?”** i jedno zdanie opisu (D-037).
2. Pod opisem jeden link: **„Wersja do testu”**. Bez linku do wersji poprawionej, bo zdradzałby odpowiedź. W scenach etapowych (randki 7 i 8) każdy zły etap ma własny link **„Wersja do testu: Etap N, Nazwa”** (D-037). Przy linkach do dem ikony (SVG w obrysie, w kolorze tekstu, ukryte przed czytnikiem): lupa przy „Wersja do testu”, zaznaczenie w kółku przy „Wersja poprawiona”. Ikona stoi zawsze obok tekstu, nigdy zamiast niego. Linki pozostają podkreślone (D-039).
3. **„Twój werdykt”:** przy **każdej wersji do testu** (w scenach etapowych przy każdym złym etapie) grupa przycisków opcji (`fieldset` i `legend`). Opcje: 🚩 Czerwona flaga · 🟡 Żółta flaga · 💬 Do przegadania · ✅ Zielona flaga (emoji ukryte przed czytnikiem). Wersji poprawionej nie oceniamy. Scena tylko z wersją do testu (np. 6D, zielona flaga z uprzedzeniem) też ma pytanie i przycisk.
   - legenda: **„Twój werdykt: test 6A”**,
   - legenda w scenie etapowej: **„Twój werdykt: test 7A, Etap 2, Megafon”**,
   - wybór opcji tylko zapisuje werdykt: bez przeładowania, bez przeniesienia fokusa i bez automatycznego porównania (nasza strona też musi spełniać 3.2.2).
4. Przycisk **„Porównaj z Ally”**, **jeden przy każdej grupie werdyktu** (także w scenach etapowych). Po naciśnięciu fokus zostaje na przycisku, a region komunikatu (`role="status"`, obecny od załadowania strony) pokazuje jeden z tekstów z 5.4. Potem rozwija się sekcja **„Werdykt swatki Ally”**. Bez punktów i bez oceniania.
5. Sekcja rozwijana **„Werdykt swatki Ally”** (`<details>`, dostępna też bez wybierania werdyktu):
   - werdykt Ally, przy scenach zależnych od platformy **dla każdej platformy** (bez dopisku o platformie testera, D-058). Tekst werdyktu to pierwsze, rzeczowe zdanie,
   - **komentarz Ally** (pole `allyComment`): jeden na test, po werdykcie, a przy werdyktach dla platform raz, po wszystkich (D-037),
   - ramki przypięte do sceny lub werdyktu (np. „Dlaczego różne werdykty?”, „Z życia audytora”). Ramka „Dlaczego różne werdykty?” zostaje na stronie randki, w tej sekcji, bo wyjaśnia werdykt, a nie odczyt.
6. Pod sekcją „Werdykt swatki Ally”, **poza nią** (widoczny bez rozwijania): link **„Wersja poprawiona”**, na końcu karty. W scenach etapowych jeden link do końcowego, dobrego etapu. Scena bez wersji poprawionej (np. 6D) nie ma tego linku.

Werdykt Ally jest w części rozwijanej celowo: widoczny od razu zdradzałby odpowiedź. Odczyty czytnika ekranu są na stronach demo (patrz 6), też zwinięte.

Przy druku skrypt rozwija wszystkie sekcje, a po wydruku zwija je z powrotem.

### 5.2 Werdykty a platformy (D-058)

- Strona **nie pyta, na czym testujesz**. Werdykty zapisują się w jednej przeglądarce, a różne czytniki i tak testuje się na różnych urządzeniach, więc podział na platformy nic nie daje. Ustawienie platformy, wskaźnik „Testujesz na: … · Zmień” i dopisek „(Twoja platforma)” zostały usunięte.
- Grupy „Twój werdykt” są widoczne od razu.
- Gdy werdykt Ally nie zależy od platformy, porównanie działa jak dotąd (5.4).
- Gdy werdykt Ally zależy od platformy (np. 6A), porównanie sprawdza werdykt testera ze wszystkimi werdyktami platform i mówi, z którymi się zgadza (5.4). Werdykty dla każdej platformy zostają w „Werdykt swatki Ally”.
- Werdykt Ally może dotyczyć kilku platform naraz (6A: macOS i Android, D-064). Porównanie i tak sprawdza każdą platformę osobno.

### 5.3 Zapis werdyktów (D-033)

- Werdykty zapisują się **od razu** po wyborze, w przeglądarce testera (`localStorage`). Bez konta, bez bazy danych i bez wysyłania gdziekolwiek.
- Zapis: randka, scena, wersja lub etap, werdykt, data (bez platformy, D-058; wcześniej zapisane dane pomijamy).
- Każdy wybór nadpisuje poprzedni dla tej samej randki i wersji.
- **„Wyczyść moje werdykty z tej randki”** usuwa werdykty tej randki, bez okna potwierdzenia. Fokus zostaje na przycisku. W bilansie randek jest „Wyczyść wszystkie moje werdykty”, z oknem potwierdzenia, bo usuwa werdykty ze wszystkich randek (D-107).
- Gdy przeglądarka blokuje zapis (np. w trybie prywatnym), ocenianie działa dalej bez zapisu, z komunikatem z 5.4.
- Kod zapisu to osobny moduł w zwykłym TypeScripcie (`testerStore`), żeby bilans randek mógł go użyć bez zmian. Bilans też jest bez Vue (D-108).
- Te same dane zasila **bilans randek** (5.5).

### 5.4 Teksty komunikatów w „Twoja kolej” (D-035)

| Sytuacja | Tekst |
|---|---|
| werdykt zgodny | „Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.” |
| werdykt inny | „Ally widzi to inaczej: 🟡 Żółta flaga. Zobacz dlaczego poniżej.” |
| werdykt Ally zależy od platformy, zgodny z częścią platform | „Zgadza się z werdyktem Ally dla: Windows (NVDA + Chrome). Na pozostałych platformach Ally widzi to inaczej. Zobacz dlaczego poniżej.” (wszystkie zgodne platformy, po przecinku) |
| werdykt Ally zależy od platformy, niezgodny z żadną | „Ally widzi to inaczej. Zobacz werdykty dla poszczególnych platform poniżej.” |
| „Porównaj” bez wybranego werdyktu | „Najpierw wybierz swój werdykt.” |
| po wyczyszczeniu | „Wyczyszczono Twoje werdykty z tej randki.” |
| przeglądarka blokuje zapis | „Ta przeglądarka nie pozwala zapisywać werdyktów. Możesz oceniać dalej, ale po zamknięciu strony werdykty znikną.” |

Flaga w komunikatach to przykład: wstawiamy tę, która wynika z porównania.

**Testy etapowe (randki 7 i 8):** przy każdym etapie oprócz ostatniego po komunikacie porównania dochodzi zdanie „Werdykt swatki Ally z uzasadnieniem jest niżej, pod oceną ostatniego etapu tego testu.” (PO, 2026-12-09).

**Emoji w komunikatach:** zostają, z tą samą zasadą co wszędzie: zawsze razem z nazwą flagi i ukryte przed czytnikiem (`aria-hidden="true"`). W pilocie sprawdzamy na 3 zestawach, czy czytnik pomija emoji wewnątrz komunikatu. Jeśli na którymś je odczytuje, usuwamy emoji tylko z komunikatów.

### Słownik flag

| Flaga | Znaczy | Odpowiada |
|---|---|---|
| 🚩 Czerwona flaga: „koniec randki” | blokuje użytkownika | Krytyczny |
| 🟡 Żółta flaga: „druga szansa, ale poważna rozmowa” | mocno utrudnia | Znaczący |
| 💬 Do przegadania: „drobiazg, ale warto wspomnieć” | da się żyć, ale można lepiej | Marginalny |
| ✅ Zielona flaga | zgodne z kryterium | (dobre rozwiązanie) |

Flagi zawsze mają tekst. Emoji jest tylko dodatkiem.

### Podwójny werdykt (D-016)
Gdy ten sam kod daje różne skutki na różnych platformach, pokazujemy werdykt dla każdej z nich z podaniem zestawu testowego oraz ramkę **„Dlaczego różne werdykty?”**: „Ten sam kod może działać inaczej w różnych systemach, przeglądarkach i czytnikach. Dlatego testujemy na więcej niż jednym zestawie”.


### 5.5 Bilans randek (D-107, D-108, D-109)

Strona `/summary`, randki 1–9. Teksty słowo w słowo: `docs/pages/summary.md`.

- **Wstęp**, potem **„Co na to swatka Ally?”** (nazwa od 2026-12-10, wcześniej „Rozmowa ze swatką”): Ally komentuje, jak do siebie pasujecie (liczba ocen, zgodność, kierunek różnic), bierze winę na siebie i nigdy nie mówi, że werdykt testera jest zły. Zwykłe akapity z „Ally:”, bez ogłaszania zmian, ukryta na wydruku (D-109).
- **„Twoje werdykty”**: licznik „Oceniono [X] z [Y] testów.” i tabela dla każdej randki (test, Twój werdykt, werdykt Ally, zgodność). Werdykt Ally tylko przy ocenionych testach, przy pozostałych „Pokaże się po Twojej ocenie”. „Wyczyść wszystkie moje werdykty” z potwierdzeniem w `<dialog>`.
- **„Checklista do audytu”**: kroki „Jak sprawdzić?” wszystkich randek jako pola wyboru (stałe `id` kroków), ramki „Z życia audytora” jako uwagi. Zaznaczenia w `localStorage` (`form-blind-date:v2:checklist`). „Wyczyść checklistę” z potwierdzeniem.
- **Dojście:** przyciski pod siatką na stronie startowej, „Bilans randek” w nawigacji w nagłówku i w nawigacji między randkami na dole strony każdej randki (obok „Wszystkie randki”); na randce 9 dodatkowo karta „Na koniec: Bilans randek →” zamiast „Następna randka” (dwa linki do bilansu celowo, PO 2026-12-10).
- **Bez Vue** (D-108): Astro generuje tabele i checklistę, skrypt w TypeScripcie wpisuje stan.

---

## 6. Strona demo (mikro-scena)

Każda wersja (do testu i poprawiona) to osobna, pełna strona. Adresy nie zdradzają odpowiedzi (D-038):
- wersja do testu: `/demo/06/6a` (bez przyrostka), wersja poprawiona: `/demo/06/6a-fixed`,
- pojedynczy test: `/demo/06/6d`,
- etapy: `/demo/07/7a-1`, `/demo/07/7a-2`, `/demo/07/7a-3`, a końcowy, dobry etap: `/demo/07/7a-fixed`,
- kilka wersji poprawionych: `/demo/07/7e-fixed-focus`, `/demo/07/7e-fixed-status`.

Tytuł strony (`<title>`) nigdy nie zdradza odpowiedzi: **„Test 6A: Dokąd jedziemy? · Wersja do testu · Randka w ciemno z formularzem”**, na wersji poprawionej **„… · Wersja poprawiona · …”**. Nagłówek `h1` jest taki jak w scenariuszu testu (np. „Dokąd jedziemy?”), bo należy do dema i jego odczytu. Na samej górze, nad `h1`, są okruszki **„Randka 6 › Test 6A”**: „Randka 6” to link do strony randki, „Test 6A” to bieżąca strona.

Strona demo zawiera, w tej kolejności (D-104):
1. okruszki i nagłówek `h1` (jak wyżej),
2. link **„Wróć do randki 6”** ze strzałką w lewo (ikona, ukryta przed czytnikiem), przed formularzem, prowadzi do karty testu na stronie randki (D-039, D-042),
3. baner:
   - wersja do testu (także pojedyncza, np. 6D): **„Wersja do testu. Ta strona jest częścią ćwiczenia i może zawierać celowe błędy.”**,
   - wersja poprawiona: **„Wersja poprawiona. Tak powinno to działać.”**,
4. na stronach etapów: neutralna linia etapu, np. „Etap 2 z 4: Megafon” (patrz niżej),
5. informację „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”,
6. sekcję „Co sprawdzić” z krokami testera, zwiniętą (`<details>`), żeby nie przeszkadzała w teście. Stan (zwinięte albo rozwinięte) zapamiętany w `sessionStorage` dla testu, nie dla adresu: wspólny dla wersji do testu, wersji poprawionej i etapów tego testu; domyślnie zwinięte (D-104). Kroki w grupach: **Mysz**, **Klawiatura (bez czytnika ekranu)**, **Czytnik ekranu: komputer**, **Czytnik ekranu: telefon** (D-100). W testach, które tego wymagają, dodatkowa grupa **Narzędzia** (DevTools, skaner, menedżer haseł, filtry kolorów) **na początku**, przed „Mysz” (D-050, D-055). Przy określeniu „skaner dostępności” przycisk „?” z podpowiedzią (D-055). Ta sama lista na obu wersjach, więc nie nazywa przycisku, który ma tylko wersja poprawiona (D-044).
   - **Kroki czytnika ekranu są ogólne** (D-100): mówią, co zrobić i co sprawdzić, a nie którymi klawiszami albo gestami, bez skrótów konkretnych czytników. Stały zestaw czasowników: „przejdź do”, „przeglądaj opcje” (bez zatwierdzania), „otwórz listę”, „wybierz i zatwierdź”, „aktywuj” (przycisk, pole wyboru, link), „wpisz”. Gdy zachowanie systemu jest inne i nie da się go opisać ogólnie (np. propozycje autouzupełniania nad klawiaturą ekranową), krótki dopisek „(Android: …)” albo „(iPhone: …)”. W grupie Klawiatura klawisze zostają, bo to one są testowane.
   - **Te same dane co Mysz i Klawiatura:** kroki czytnika podają te same wartości, opcje i działania (co wpisać, co zaznaczyć, kiedy wysłać pusty formularz), żeby testy były spójne. Bez zbędnych szczegółów obsługi telefonu (np. „zamknij klawiaturę ekranową”), chyba że to sedno testu.
   - **Bez odwołań do zmysłów:** „Zanotuj, co ogłasza czytnik” (nie „co słychać”), „zweryfikuj wizualnie” (nie „spójrz na ekran”). Tester może nie słyszeć albo nie widzieć, a mimo to sprawdzić odczyt i wygląd, np. narzędziami. Dotyczy kroków testów; teksty randki i Ally mogą być swobodniejsze.
   - Gdy w krokach jest grupa czytnika ekranu, na górze rozwiniętej sekcji komponent `TestSteps` dodaje linię: „Kroki mówią, co sprawdzić, a nie którymi klawiszami. [Jak obsługiwać czytnik ekranu]” (link do `/tools#czytniki-ekranu`).
   - **Wzór (test 6A):**

     **Czytnik ekranu: komputer:**
     1. Przejdź Tabem do listy „Dokąd jedziemy?”. Zanotuj, co ogłasza czytnik.
     2. Przeglądaj opcje, nie zatwierdzając wyboru. Zanotuj, co ogłasza czytnik, czy coś się zmienia na stronie i gdzie jest fokus.
     3. Otwórz listę, wybierz „Do Pragi” i zatwierdź.
     4. Jeśli formularz ma przycisk, aktywuj go i sprawdź, czy czytnik ogłasza wynik, a fokus zostaje na przycisku.

     **Czytnik ekranu: telefon:**
     1. Przejdź do listy „Dokąd jedziemy?” i otwórz ją.
     2. Wybierz „Do Pragi” i zatwierdź. Zanotuj, co się stało i gdzie jest fokus.
     3. Jeśli formularz ma przycisk, aktywuj go i zanotuj, co ogłasza czytnik.
7. krótki kontekst sceny (1–2 zdania),
8. formularz demo. Komunikat, który wersja do testu pokazuje po własnym przeładowaniu (np. „Jedziemy: W góry!”), stoi tuż przed formularzem, po kontekście, i jest **zwykłą treścią strony, nie regionem na żywo** (bez `role="status"` i `aria-live`): po przeładowaniu nic nie jest ogłaszane, tak jak opisuje scenariusz (D-044),
9. sekcję **„Co mówi czytnik ekranu”** z odczytem czytnika dla tej wersji, zwiniętą (`<details>`), żeby nie zdradzała odpowiedzi przed testem. Pod nagłówkiem sekcji jedna linia: „Przybliżony odczyt. Służy jako informacja dla osób, które nie korzystają z czytnika ekranu na co dzień, a nie jako dokumentacja poszczególnych czytników. Może się różnić w zależności od czytnika, przeglądarki i systemu.” Odczyty bez znaku „≈” (D-061, D-063). Gdy wszystkie czytniki mówią to samo, sam tekst, bez nazw czytników. Jedno pole na sytuację: pogrubiona sytuacja, tekst wspólny dla wszystkich czytników, potem czytniki, które mówią co innego, w osobnych wierszach z samą nazwą czytnika („NVDA”, „VoiceOver”, „TalkBack”, razem np. „NVDA i TalkBack”), zawsze w kolejności NVDA, VoiceOver, TalkBack, a na końcu tego samego pola komentarz dla wszystkich czytników (D-068). Tylko to, co mówi czytnik; wyniki narzędzi (DevTools, skaner) nie trafiają do tej sekcji (D-055). Każda strona demo pokazuje tylko odczyt swojej wersji (kolumna „Zła wersja” albo „Dobra wersja” ze scenariusza), bez tych nazw. Wiersze z „nie dotyczy” pomijamy. Bez dopisku o platformie testera (D-058); system każdego czytnika opisuje strona „Na czym testować?”. Odczyt wersji poprawionej jest na jej stronie, do której prowadzi link „Wersja poprawiona” pod „Werdykt swatki Ally” (5.1). Odczyty zostają dla trzech zestawów Ally (NVDA, VoiceOver, TalkBack), choć kroki są ogólne: kroki mówią, jak testować dowolnym czytnikiem, a odczyty, co słychać na zestawach Ally (D-100),
10. na dole nagłówek `h2` **„Co dalej z kandydatem?”** albo **„Co dalej z kandydatką?”** (z pola `candidateLabel`), na wersji do testu i na wersji poprawionej, także na etapach i w teście pojedynczym (D-105). Pod nim:
    - jako pierwszy (D-060): **„Wróć do randki i oceń kandydata”** albo **„Wróć do randki i oceń kandydatkę”**, na obu wersjach. Link wygląda jak przycisk (`ButtonLink` w wariancie wypełnionym, główne działanie, jedno na stronę), z ikoną flagi przed tekstem. Prowadzi do grupy „Twój werdykt” tego testu na stronie randki, a fokus trafia na tę grupę (D-042, D-105). Z wersji poprawionej testu etapowego (7A, 7C) albo testu z kilkoma wersjami poprawionymi (7E): do pierwszej grupy werdyktu w karcie testu,
    - pod nim link do drugiej wersji (D-040, D-060): na stronie wersji do testu **„Zobacz wersję poprawioną”** z ikoną zaznaczenia w kółku, na stronie wersji poprawionej **„Zobacz wersję do testu”** z ikoną lupy. Pojedynczy test bez wersji poprawionej (np. 6D) nie ma tego linku.

**Strony etapów** (randki 7 i 8, D-050): zwykły baner wersji do testu albo wersji poprawionej, a pod nim neutralna linia „Etap 2 z 4: Megafon”. Tytuł strony: „Test 7A: Co ugotujemy? · Wersja do testu: Etap 2, Megafon · Randka w ciemno z formularzem”, okruszki „Randka 7 › Test 7A, Etap 2”. Na dole złego etapu (D-060): „Wróć do randki i oceń kandydatkę” do grupy werdyktu tego etapu, potem link do kolejnego etapu (np. „Poproś, żeby mówiła, co się dzieje”) i „Zobacz wersję poprawioną” (tylko gdy kolejny etap nie jest już końcowym). Etap końcowy ma „Wróć do randki i oceń kandydatkę” (do pierwszej grupy werdyktu w karcie testu, D-105) i „Zobacz wersję do testu” (do etapu 1). Gdy test ma kilka wersji poprawionych (7E), linki mają dopisek po dwukropku: „Zobacz wersję poprawioną: fokus”.

**Komunikaty o stanie** (`role="status"`) mówią nie tylko, co wybrano, ale też, co zmieniło się na stronie, jeśli zmiana nie jest ogłaszana inaczej (KS 4.1.3), np. „Jedźmy W góry! Plan zaktualizowany: 4 propozycje poniżej.” (D-044).

**Komunikaty o błędzie w demach z jednym polem** (randka 2, D-066), identyczne w obu wersjach, gdy test nie dotyczy komunikatów:
- błąd tylko pod polem, w regionie na żywo (`role="status"`) obecnym od załadowania strony, pustym na start i powiązanym z polem przez `aria-describedby` (po instrukcji, jeśli jest),
- po przycisku wysyłania z błędną albo pustą wartością: komunikat pod polem, `aria-invalid="true"`, fokus zostaje na przycisku,
- po wyjściu z pola z wpisaną, błędną wartością: ten sam komunikat i `aria-invalid="true"`; puste pole po wyjściu nie dostaje błędu,
- gdy wartość staje się poprawna: bez `aria-invalid`, komunikat znika,
- komunikat o sukcesie tylko we własnym regionie statusu pod przyciskiem.

Randki 8 i 9 mają własny wzorzec ze scenariusza (fokus na pierwsze błędne pole, bez regionu na żywo). Komunikaty o całym formularzu, bez sprawdzania pojedynczego pola (np. 1A, 1D, 6C), zostają pod przyciskiem.

Zasady dem: patrz `CLAUDE.md` → „Zasady dem”.

Typy scen:
- **interaktywna:** para: wersja do testu (zła) i wersja poprawiona (dobra),
- **pojedyncza:** tylko wersja do testu (np. 6D, „zielona flaga z uprzedzeniem”), z pytaniem „Twój werdykt”,
- **opis przypadku:** karta bez dema (D-014): co zastaliśmy → dlaczego to problem → jak sprawdzić w prawdziwym serwisie, potem pytanie „Twój werdykt” i „Porównaj z Ally”. Werdykt i „co by pomogło” są w zwiniętej sekcji „Werdykt swatki Ally” (D-050).

---

## 7. Wymagania

### Funkcjonalne
- strona startowa, lista randek, strony randek, strony dem,
- sekcja „Twoja kolej” z werdyktami testera i porównaniem z Ally (sekcja 5),
- bilans randek (w MVP, D-093, D-107): „Co na to swatka Ally?” (D-109), werdykty testera z wszystkich randek i checklista do audytu, z zapisem w przeglądarce (`localStorage`), przyciski „Wyczyść wszystkie moje werdykty” i „Wyczyść checklistę” z potwierdzeniem, wersja do druku (5.5),
- finał „Ten jedyny”: po MVP, po randkach 10–12; w MVP tylko zapowiedź w sekcji „Co na to swatka Ally?” w bilansie, bez osobnej strony, linku i karty (D-111),
- stałe adresy URL oparte na numerach,
- przełącznik „Tryb ciemny” w nagłówku (`aria-pressed`, ikona księżyca): domyślnie jak w systemie, wybór zapisany w `localStorage` na wszystkich stronach, także na stronach dem; druk zawsze czarno na białym (D-106).

### Technologia (skrót, szczegóły w `CLAUDE.md`)
- Astro (statyczne pliki), TypeScript, **Tailwind** (D-025), pnpm (D-018), Node 26 (D-022),
- JavaScript dozwolony. **Domyślnie TypeScript w `<script>` komponentów Astro**, a **Vue** w wyspach tylko tam, gdzie ma sens (D-030),
- **brak bazy danych i backendu.** Dane użytkownika tylko w przeglądarce (`localStorage`; stan „Co sprawdzić” w `sessionStorage`, D-104) (D-029),
- repozytorium na GitHubie, hosting Netlify z Deploy Preview dla każdego pull requesta (D-002),
- zestawy testowe: NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android) (D-021).

### Niefunkcjonalne
- strona spełnia WCAG 2.2 AA (z wyjątkiem celowych błędów w złych demach),
- responsywność, powiększenie do 400%, szerokość 320 px,
- tryb ciemny (według systemu albo wyboru użytkownika, D-106), ograniczony ruch, wersja do druku,
- statyczne pliki, brak zewnętrznych zasobów, cookies i analityki (Tailwind budowany lokalnie, bez CDN),
- język polski; słowa angielskie oznaczone `lang="en"` (D-057).

### Poza zakresem (na teraz)
Rodzina Formularzowskich, wersja angielska, nagrania audio czytnika, analityka, quizy, tryb „Znajdź czerwoną flagę” (pomysł na później).

---

## 8. Kryteria akceptacji pilota (randka 6)

**Decyzja: GO (D-052).** Kryteria 4 i 5 (ręczne testy na zestawach i zweryfikowane odczyty) zostają otwarte do późniejszych testów.

1. Działa szkielet: strona startowa, lista randek (6 aktywna, reszta „Wkrótce”), strona randki 6 i 7 stron demo (6A, 6B, 6C: wersja do testu i wersja poprawiona, 6D: jedna wersja do testu).
2. Strona randki 6 ma strukturę z sekcji 5 (10 elementów), w tym działającą sekcję „Twoja kolej” z ~~wyborem platformy,~~ zapisem werdyktów i porównaniem z Ally (wybór platformy usunięty, D-058).
3. Każda zła wersja rzeczywiście zawiera opisany błąd i **tylko ten błąd**.
4. Każda dobra wersja przechodzi test klawiaturą (Windows, macOS) oraz z czytnikami: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome (D-021).
5. Odczyty czytnika na 3 zestawach testowych są zapisane, a transkrypcje „≈” zastąpione zweryfikowanymi albo opisane różnice.
6. Strony poza złymi demami przechodzą automatyczny test (axe w testach Playwright, Lighthouse ręcznie) bez błędów (D-043).
7. Strona jest opublikowana na Netlify. Zmiany trafiają na `main` albo do pull requestu z Deploy Preview tylko na wyraźną prośbę PO (D-046).
8. Przegląd tonu: żarty dotyczą formularzy, nie ludzi.
9. **Decyzja PO: go / no-go** dla kolejnych randek.

---

## 9. Ryzyka

| Ryzyko | Co robimy |
|---|---|
| Złe dema psują wyniki skanerów | osobne strony `/demo/...` z `noindex`, skanujemy tylko strony randek i dobre wersje |
| Różnice między czytnikami i przeglądarkami | testy na 3 zestawach (D-021), werdykty Ally per platforma, transkrypcje per czytnik |
| VoiceOver z przeglądarką Chromium (Chrome) działa mniej przewidywalnie niż z Safari, którą Apple traktuje jako podstawową | różnice zapisujemy w transkrypcjach i nie uogólniamy ich na „VoiceOver w ogóle” |
| TalkBack: obsługa gestami i ekranowa klawiatura zmieniają przebieg testu | osobne kroki testera „TalkBack” w każdej scenie |
| Humor spłyca temat albo kogoś urazi | zasada tonu, przegląd przed publikacją |
| Rozjazd treści z wytycznymi | jedno źródło danych KS (`src/data/wcag.ts`), rejestr poprawek |
