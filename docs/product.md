# Randka w ciemno z formularzem: opis produktu

Wersja: 2026-11-29 · Status: **zaakceptowany kierunek, etap PILOT (randka 6)**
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
> Ally, Twoja swatka, umówiła Cię na 12 randek. Twoje zadanie: sprawdzić, czy kandydat naprawdę jest taki, za jakiego się podaje.
> Weź ze sobą klawiaturę, czytnik ekranu i DevTools. Zdrowy sceptycyzm też się przyda.

Pod tekstem jest siatka 12 randek oraz przyciski „Zacznij od pierwszej randki” i „Przejdź do bilansu randek”.
**W pilocie:** aktywna jest tylko randka 6, pozostałe karty pokazujemy jako „Wkrótce” (bez linku).

---

## 3. Dwanaście randek

| # | Tytuł | Kandydat / kontekst | Obszar wytycznych | KS | Status scenariusza |
|---|---|---|---|---|---|
| 1 | Nie przedstawił się | Pan Kontakt, formularz kontaktowy | Etykieta obecna | 1.3.1, 3.3.2, 4.1.2 | scenariusz: `scenarios/date-01.md` (paczka A, do akceptacji) |
| 2 | Nie wiem, czego ode mnie oczekujesz | Pani Rezerwacja, rezerwacja stolika na randkę | Pole posiada instrukcje | 3.3.2 | scenariusz: `scenarios/date-02.md` (paczka A, do akceptacji) |
| 3 | Mówi ogólnikami | Pan Ankieta, ankieta satysfakcji | Etykiety i instrukcje są zrozumiałe | 3.3.2, 2.4.6 | do przygotowania (paczka B) |
| 4 | Catfishing | Pan Profil, edycja profilu | Etykieta i instrukcje zdefiniowane programistycznie | 1.3.1, 3.3.2, 4.1.2 | do przygotowania (paczka B) |
| 5 | Pamięta, co lubisz | Pani Dostawa, adres wysyłki | Określenie pożądanej wartości | 1.3.5 | do przygotowania (paczka C) |
| **6** | **Wychodzi z restauracji w połowie zdania** | **Pan Filtr, planowanie wspólnego weekendu** | **Podczas wprowadzania danych** | **3.2.2** | **gotowy: `scenarios/date-06.md` (PILOT)** |
| 7 | Nie mówi, co się zmieniło | Pani Tajemnicza, wspólne gotowanie | Walidacja dynamiczna i powiadomienie o zmianach | 4.1.2, 4.1.3 | scenariusz: `scenarios/date-07.md` (paczka D, do akceptacji) |
| 8 | Ma focha i nie mówi o co | Pan Rejestracja, zapis na kurs tańca dla par | Identyfikacja błędów | 3.3.1 | scenariusz: `scenarios/date-08.md` (paczka A, do akceptacji, wariant do wyboru) |
| 9 | Mówi, co możesz poprawić | Pani Hasło, ustawianie hasła | Sugestie korekty błędów | 3.3.3 | do przygotowania (paczka B) |
| 10 | Oświadczyny na pierwszej randce | Pan Zamówienie, koszyk i płatność | Zapobieganie błędom prawnym i finansowym | 3.3.4 | do przygotowania (paczka C) |
| 11 | Trzeci raz pyta, jak masz na imię | Pani Kreator, wieloetapowy wniosek | Ponowne wprowadzanie danych | 3.3.7 | do przygotowania (paczka C) |
| 12 | Quiz z pamięci na drugiej randce | Pan Logowanie, album „Nasze zdjęcia” | Dostępne uwierzytelnianie (minimum) | 3.3.8 | scenariusz: `scenarios/date-12.md` (paczka D, do akceptacji) |

**Finał:** „Ten jedyny”, czyli formularz idealny, oraz **bilans randek** (checklista wszystkich obszarów).

---

## 4. Ścieżka użytkownika

„Pilot” to wyłącznie nasz etap budowy. Użytkownik nie widzi podziału na pilota i paczki (D-034).

1. **Start:** intro Ally i siatka randek.
2. Dwie ścieżki:
   - **po kolei:** randka 1 → … → 12 → finał (nawigacja „Poprzednia / Następna randka”),
   - **na skróty:** wejście od razu w konkretną randkę, np. z linku w raporcie z audytu, zgłoszeniu albo code review.
3. **Finał:** bilans randek do wydruku albo do odhaczania w trakcie audytu.

Każda randka ma stały adres (`/dates/06`), więc łatwo ją podlinkować.

---

## 5. Anatomia strony randki (D-031)

Strona prowadzi od nauki do ćwiczenia: najpierw metoda, potem samodzielny test, na końcu porównanie z Ally.

Od góry do dołu:
1. **Ścieżka nawigacyjna:** Start › Randki › Randka 6
2. **Nagłówek `h1`:** Randka 6: „Wychodzi z restauracji w połowie zdania”
3. **Kandydat / Kandydatka w skrócie:** karta wizualnie oddzielona od reszty (ramka): imię, kontekst, obszar wytycznych, KS
4. **Scena:** narracja (ok. 80–150 słów) i komentarz Ally
5. **A w formularzu to znaczy…:** przełożenie na język techniczny (2–4 zdania)
6. **Jak sprawdzić?:** numerowane kroki z wytycznych, z narzędziami
7. **Jak ocenić?:** skala flag dla tego obszaru (dawny „werdykt ogólny”): co jest czerwoną flagą, żółtą flagą i co jest „do przegadania”
8. **Twoja kolej:** nagłówek „Twoja kolej”, pod nim „Przetestuj kandydata samodzielnie” albo „Przetestuj kandydatkę samodzielnie” (z pola `candidateLabel`). Zawiera:
   - wskaźnik platformy: „Testujesz na: NVDA + Chrome” z linkiem „Zmień” (patrz 5.2),
   - **karty mikro-scen** (patrz 5.1),
   - przycisk „Wyczyść moje werdykty z tej randki”
9. **Ściąga:** KS, techniki WCAG, linki
10. **Nawigacja:** poprzednia i następna randka

### 5.1 Karta mikro-sceny (D-032)

1. Tytuł i jedno zdanie opisu.
2. Linki do dem: **„Zła wersja”** / **„Dobra wersja”**, w scenach etapowych **„Etap N: Nazwa (zła wersja)”** / **„(dobra wersja)”** (D-028).
3. **„Twój werdykt”:** przy **każdej złej wersji** (w scenach etapowych przy każdym złym etapie) grupa przycisków opcji z pytaniem, np. „Twój werdykt: Etap 2, Megafon”. Opcje: 🚩 Czerwona flaga · 🟡 Żółta flaga · 💬 Do przegadania · ✅ Zielona flaga (emoji ukryte przed czytnikiem). Dobrej wersji nie oceniamy.
4. Przycisk **„Porównaj z Ally”**. Po naciśnięciu:
   - komunikat o stanie (fokus zostaje na przycisku): „Zgadza się z werdyktem Ally” albo „Ally widzi to inaczej: [flaga]. Zobacz dlaczego.” Bez punktów i bez oceniania,
   - rozwija się sekcja **„Werdykt Ally i co mówi czytnik”**.
5. Sekcja rozwijana **„Werdykt Ally i co mówi czytnik”** (dostępna też bez wybierania werdyktu):
   - werdykt Ally, przy scenach zależnych od platformy **dla każdej platformy**, z wyróżnieniem platformy testera,
   - odczyty czytnika ekranu dla złej i dobrej wersji („Przybliżony odczyt, do weryfikacji”, dopóki nie zweryfikujemy),
   - ramki przypięte do sceny lub werdyktu (np. „Dlaczego różne werdykty?”, „Z życia audytora”, komentarz Ally).

Odczyty czytnika są w części rozwijanej celowo: widoczne od razu zdradzałyby odpowiedź.

### 5.2 Platforma testera (D-032)

- Ustawienie globalne: **„Na czym testujesz?”** (NVDA + Chrome / VoiceOver + Brave / TalkBack + Chrome), zapamiętane w przeglądarce dla wszystkich randek.
- Gdzie: **w stopce** (stałe miejsce na całej stronie) oraz jako wskaźnik „Testujesz na: … · Zmień” na górze sekcji „Twoja kolej”. Jeśli platforma nie jest jeszcze wybrana, sekcja „Twoja kolej” najpierw o nią pyta.
- Werdykty zapisują się **osobno dla każdej platformy**. Po zmianie platformy widać werdykty zapisane dla nowej platformy, a te dla poprzedniej zostają.
- Porównanie z Ally używa werdyktu Ally dla wybranej platformy. Gdy werdykt nie zależy od platformy, jest taki sam wszędzie.

### 5.3 Zapis werdyktów (D-033)

- Werdykty zapisują się **od razu** po wyborze, w przeglądarce testera (`localStorage`). Bez konta, bez bazy danych i bez wysyłania gdziekolwiek.
- Zapis: randka, scena, wersja lub etap, platforma, werdykt, data.
- Przyciski: „Wyczyść moje werdykty z tej randki” (na stronie randki) i „Wyczyść wszystkie moje werdykty” (w bilansie randek).
- Te same dane zasilą później **bilans randek**.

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

---

## 6. Strona demo (mikro-scena)

Każda wersja (zła i dobra) to osobna, pełna strona `/demo/NN/<scena>-bad` albo `-good`. Zawiera:
1. link „Wróć do randki” (przed formularzem),
2. baner: „Zła wersja: celowy błąd” albo „Dobra wersja”,
3. informację „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”,
4. krótki kontekst sceny (1–2 zdania),
5. formularz demo,
6. sekcję „Co sprawdzić” z krokami testera, zwiniętą (`<details>`), żeby nie przeszkadzała w teście,
7. link do drugiej wersji („Zobacz dobrą wersję” / „Zobacz złą wersję”).

Zasady dem: patrz `CLAUDE.md` → „Zasady dem”.

Typy scen:
- **interaktywna:** para zła/dobra,
- **pojedyncza:** jedna wersja (np. 6D, „zielona flaga z uprzedzeniem”),
- **opis przypadku:** karta bez dema (D-014): co zastaliśmy → dlaczego to problem → jak sprawdzić w prawdziwym serwisie → werdykt → co by pomogło.

---

## 7. Wymagania

### Funkcjonalne
- strona startowa, lista randek, strony randek, strony dem,
- sekcja „Twoja kolej” z werdyktami testera, porównaniem z Ally i wyborem platformy (sekcja 5),
- (później) bilans randek: werdykty testera z wszystkich randek i checklista, z zapisem w przeglądarce (`localStorage`), przycisk „Wyczyść wszystkie moje werdykty”, wersja do druku,
- (później) finał „Ten jedyny”,
- stałe adresy URL oparte na numerach.

### Technologia (skrót, szczegóły w `CLAUDE.md`)
- Astro (statyczne pliki), TypeScript, **Tailwind** (D-025), pnpm (D-018), Node 26 (D-022),
- JavaScript dozwolony. **Domyślnie TypeScript w `<script>` komponentów Astro**, a **Vue** w wyspach tylko tam, gdzie ma sens (D-030),
- **brak bazy danych i backendu.** Dane użytkownika tylko w przeglądarce (`localStorage`) (D-029),
- repozytorium na GitHubie, hosting Netlify z Deploy Preview dla każdego pull requesta (D-002),
- zestawy testowe: NVDA + Chrome (Windows), VoiceOver + Brave (macOS), TalkBack + Chrome (Android) (D-021).

### Niefunkcjonalne
- strona spełnia WCAG 2.2 AA (z wyjątkiem celowych błędów w złych demach),
- responsywność, powiększenie do 400%, szerokość 320 px,
- tryb ciemny, ograniczony ruch, wersja do druku,
- statyczne pliki, brak zewnętrznych zasobów, cookies i analityki (Tailwind budowany lokalnie, bez CDN),
- język polski.

### Poza zakresem (na teraz)
Rodzina Formularzowskich, wersja angielska, nagrania audio czytnika, analityka, quizy, tryb „Znajdź czerwoną flagę” (pomysł na później).

---

## 8. Kryteria akceptacji pilota (randka 6)

1. Działa szkielet: strona startowa, lista randek (6 aktywna, reszta „Wkrótce”), strona randki 6 i 7 stron demo (6A, 6B, 6C: zła i dobra wersja, 6D: jedna).
2. Strona randki 6 ma strukturę z sekcji 5 (10 elementów), w tym działającą sekcję „Twoja kolej” z wyborem platformy, zapisem werdyktów i porównaniem z Ally.
3. Każda zła wersja rzeczywiście zawiera opisany błąd i **tylko ten błąd**.
4. Każda dobra wersja przechodzi test klawiaturą (Windows, macOS) oraz z czytnikami: NVDA + Chrome, VoiceOver + Brave, TalkBack + Chrome (D-021).
5. Odczyty czytnika na 3 zestawach testowych są zapisane, a transkrypcje „≈” zastąpione zweryfikowanymi albo opisane różnice.
6. Strony poza złymi demami przechodzą automatyczny test (axe/Lighthouse) bez błędów.
7. Strona jest opublikowana na Netlify, a zmiany idą przez pull request z Deploy Preview.
8. Przegląd tonu: żarty dotyczą formularzy, nie ludzi.
9. **Decyzja PO: go / no-go** dla kolejnych randek.

---

## 9. Ryzyka

| Ryzyko | Co robimy |
|---|---|
| Złe dema psują wyniki skanerów | osobne strony `/demo/...` z `noindex`, skanujemy tylko strony randek i dobre wersje |
| Różnice między czytnikami i przeglądarkami | testy na 3 zestawach (D-021), werdykty per platforma, transkrypcje per czytnik |
| VoiceOver z przeglądarką Chromium (Brave) działa mniej przewidywalnie niż z Safari, którą Apple traktuje jako podstawową | różnice zapisujemy w transkrypcjach i nie uogólniamy ich na „VoiceOver w ogóle” |
| TalkBack: obsługa gestami i ekranowa klawiatura zmieniają przebieg testu | osobne kroki testera „TalkBack” w każdej scenie |
| Humor spłyca temat albo kogoś urazi | zasada tonu, przegląd przed publikacją |
| Rozjazd treści z wytycznymi | jedno źródło danych KS (`src/data/wcag.ts`), rejestr poprawek |
