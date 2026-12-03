# Scenariusz: Randka 3, „Mówi ogólnikami”

Status: **PACZKA B (bieżąca, D-069), zaktualizowany do D-068 i zaakceptowany przez PO do budowy (2026-12-03)**, krytyczność 3B: 🚩 (D-072) · Odczyty: **z testów PO (2026-12-03)** (bez „≈”, D-061, D-063)
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-050, D-055, D-056, D-057, D-058, D-059, D-060, D-061, D-063, D-066, D-067, D-068, D-069, D-070, D-071, D-072 · Poprawki wytycznych: P-13 (3B, D-072), P-15 (skala, D-070)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Słowa angielskie (D-057):** {en:DevTools}, {en:VoiceOver}, {en:TalkBack} (oraz {en:axe DevTools}, {en:ARC Toolkit}, {en:WAVE} w podpowiedzi o skanerze) mają na stronie `lang="en"`. „Newsletter” i „e-mail” to słowa w polszczyźnie, bez oznaczenia.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).
>
> **Odpowiedzi PO (2026-12-03):** krok ze skanerem w 3A: tak; „Powiązane”: 2.5.3 i 1.1.1; pusty formularz i brak wyboru: jak w randce 1; teksty 3F bez zmian na razie; krytyczność 3B: decyzja po budowie (5.6).
>
> **Zmiany PO po testach (2026-12-03):** nowa skala „Jak ocenić?” (D-070, P-15); 3A: trzecia etykieta „Czego Ci brakowało?” i 🚩; 3C: etykieta „Oceń kolację”; kroki {en:VoiceOver} w 3B i 3E (lista elementów na macOS, pokrętło na iPhonie, D-071); odczyty 3A–3E z testów PO. Miejsca oznaczone „(propozycja)” czekają jeszcze na decyzję PO (sekcja 10).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 3 |
| Adres strony randki | `/dates/03` |
| Tytuł | Mówi ogólnikami |
| Kandydat | Pan Ankieta |
| Kontekst | Pan Ankieta po randce przysyła ankietę „Jak było?” |
| Obszar wytycznych | Etykiety i instrukcje są zrozumiałe i jasno informują o danych, które użytkownik ma wprowadzić |
| KS | 3.3.2 Etykiety lub instrukcje (A), 2.4.6 Nagłówki i etykiety (AA). Powiązane: 2.5.3 Etykieta w nazwie (A), 1.1.1 Treść nietekstowa (A) |
| Narzędzia | skanery dostępności, drzewo dostępności w {en:DevTools}, czytniki ekranu: NVDA + Chrome, {en:VoiceOver} + Chrome, {en:TalkBack} + Chrome (D-021, D-047) |
| Liczba mikro-scen | 6 testów (3A–3F), każdy jako para: wersja do testu i wersja poprawiona (12 stron demo) |

🔧 Notatka dla zespołu: granice z innymi randkami. Randka 1 sprawdza, **czy etykieta istnieje**. Ta randka sprawdza, **czy etykieta coś mówi**: jest konkretna, unikalna i zrozumiała bez otoczenia. Randka 4 sprawdza, **czy etykieta jest poprawnie powiązana w kodzie**. W każdym teście tej randki etykiety są poprawnie powiązane z polami (`<label for>`), więc jedyna różnica to treść.

🔧 Notatka dla zespołu: zmiana kontekstu względem opisu z czatu. Zamiast „ankiety satysfakcji” jest ankieta po randce, bo lepiej pasuje do serii. Kontekst na karcie randki (`src/data/dates.ts`) i w tabeli w `product.md`: „ankieta po randce”.

---

## 2. Treść strony randki (`/dates/03`)

### 2.1 Kandydat w skrócie
- **Kandydat:** Pan Ankieta
- **Kontekst:** ankieta po randce („Jak było?”)
- **Obszar:** Etykiety i instrukcje są zrozumiałe
- **Kryteria sukcesu:** 3.3.2 Etykiety lub instrukcje (A), 2.4.6 Nagłówki i etykiety (AA)
  - Powiązane: 2.5.3 Etykieta w nazwie (A), 1.1.1 Treść nietekstowa (A)

🔧 Notatka dla zespołu: „Powiązane” to dodatkowy punkt na liście KS karty, nie osobna linia (D-067). KS pomocnicze z metadanych: 2.5.3 dotyczy 3F (nazwa dostępna zgodna z widocznym tekstem), 1.1.1 dotyczy 3F (tekst alternatywny ikony). Nazwy z tłumaczenia irdpl (D-045), sprawdzone 2026-12-03 (kotwice `tresc-nietekstowa`, `etykieta-w-nazwie`).

### 2.2 Scena

> Następnego dnia po randce Pan Ankieta przysyła wiadomość: „Jak było? Wypełnij krótką ankietę!”. Pierwsze pytanie brzmi „Pole 1”. Drugie „Pole 2”. Potem dwa razy pyta o imię i nie wiadomo, czyje. W menu do wyboru jest tylko „Wybierz…”. Wybierz co?
>
> Na pytanie, czy się jeszcze spotkacie, są dwie odpowiedzi zaczynające się od „Tak, chętnie spotkam się…”, ucięte w tym samym miejscu. Na koniec widzisz dwa przyciski „Wyślij” i zgadujesz, który wysyła ankietę, a który zapisuje Cię do jego newslettera. A zamiast pytania o e-mail jest tylko mała koperta.

**Ally:** „Ogólniki są wygodne dla tego, kto pyta. Dla tego, kto odpowiada, to zgadywanka”.

### 2.3 A w formularzu to znaczy…

Etykieta musi jasno mówić, czego dotyczy pole, **bez zaglądania do otoczenia**. Etykiety typu „Pole 1” czy „Wpisz tutaj” nie mówią nic. Gdy podobnych pól jest kilka, każda etykieta musi je od siebie odróżniać. Lista rozwijana ma etykietę opisującą kategorię, a nie pierwszą opcję. Opcje do wyboru muszą być widoczne w całości. Przyciski mówią, co robią, zwłaszcza gdy na stronie jest kilka formularzy. Jeśli etykietą jest ikona, potrzebny jest tekst alternatywny, który mówi to samo co ikona, a nazwa pola zgadza się z tym, co widać.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 3A: Pole 1, Pole 2” (tak samo 3B–3F). Pytanie: „Twój werdykt: test 3A” (D-037). Grupy „Twój werdykt” widać od razu, bez wyboru platformy (D-058).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty, pod „Werdykt swatki Ally”) |
|---|---|---|---|---|
| 3A | Pole 1, Pole 2 | Etykiety, które nic nie mówią. | `/demo/03/3a` | `/demo/03/3a-fixed` |
| 3B | Imię i… imię | Dwie takie same etykiety dla różnych danych. | `/demo/03/3b` | `/demo/03/3b-fixed` |
| 3C | Wybierz… | Lista z etykietą, która nie mówi, czego dotyczy. | `/demo/03/3c` | `/demo/03/3c-fixed` |
| 3D | Tak, chętnie spotkam się… | Ucięte opcje, które wyglądają tak samo. | `/demo/03/3d` | `/demo/03/3d-fixed` |
| 3E | Wyślij czy wyślij? | Dwa przyciski o tej samej nazwie. | `/demo/03/3e` | `/demo/03/3e-fixed` |
| 3F | Koperta zamiast słów | Ikona w roli etykiety, z nazwą, która nic nie mówi. | `/demo/03/3f` | `/demo/03/3f-fixed` |

🔧 Notatka dla zespołu: na stronie startowej i na liście randek karta randki 3 dostaje link „Przejdź do randki 3” (D-056), gdy randka jest zbudowana.

### 2.5 Jak sprawdzić?

**Narzędzia:** skanery dostępności, drzewo dostępności w {en:DevTools}, czytniki ekranu: NVDA + Chrome, {en:VoiceOver} + Chrome, {en:TalkBack} + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048). Przy „skanery dostępności” przycisk „?” z podpowiedzią (D-055), jak w randce 1.

1. **Przeczytaj wszystkie widoczne etykiety.** Każda musi jasno opisywać przeznaczenie pola, bez opierania się na otoczeniu (tekstach, ikonach, obrazkach).
2. **Sprawdź, czy etykiety są unikalne.** Jeśli jest kilka podobnych pól (np. kilka pól „Imię”), każda etykieta musi je rozróżniać.
3. **Zadaj sobie pytanie:** czy rozumiem, co wpisać, patrząc tylko na etykietę? „Pole 1”, „Wpisz tutaj” i pola bez etykiet nie spełniają tego kryterium.
4. **Instrukcje:** jeśli etykieta nie wystarcza, sprawdź, czy jest dodatkowa instrukcja i czy jest jasna.
5. **Listy rozwijane:** etykieta opisuje kategorię wyboru („Kraj”), a nie pierwszą opcję („Wybierz…”).
6. **Opcje:** etykiety opcji są jasne i widoczne w całości, bez wielokropka.
7. **Przyciski:** mówią, co robią (np. „Zapisz się do newslettera” zamiast „Wyślij”), zwłaszcza gdy na stronie jest kilka formularzy.
8. **Ikony:** jeśli etykietą jest tylko ikona, ma tekst alternatywny, a nazwa dostępna zgadza się z tym, co widać.
9. **Czytnik ekranu:** przejdź przez formularz Tabem (na {en:TalkBack} przesuwaj palcem). Sprawdź, czy odczytane etykiety i instrukcje wystarczą, żeby wiedzieć, co wpisać.

### 2.6 Werdykt Ally (ogólny)

- 🚩 **Czerwona flaga (Krytyczny):** etykiety lub instrukcje są błędne, bardzo trudne do zrozumienia, nie informują, czego dotyczy pole, albo zawierają informacje wprowadzające w błąd.
- 🟡 **Żółta flaga (Znaczący):** etykiety lub instrukcje są częściowo niezrozumiałe albo zbyt ogólne i nie dają wystarczających informacji.
- 💬 **Do przegadania:** etykiety lub instrukcje są, ale można je ulepszyć (są niejasne, zbyt ogólne).

🔧 Notatka dla zespołu: na stronie sekcja nazywa się „Jak ocenić?”, jak w randkach 1, 2 i 8. Czerwona i żółta flaga w nowym brzmieniu PO (D-070, poprawka P-15, przyjęta), „Do przegadania” bez zmian (oryginalne brzmienie, O-003). Nazwy krytyczności w nawiasach strona dodaje sama, jak w innych randkach.

### 2.7 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049). Kody technik linkują do W3C.

- **KS 3.3.2 Etykiety lub instrukcje (A):** https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
- **KS 2.4.6 Nagłówki i etykiety (AA):** https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html
- **Powiązane:** KS 2.5.3 Etykieta w nazwie (A): https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html, KS 1.1.1 Treść nietekstowa (A): https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
- **Techniki:**
  - G131: opisowe etykiety
  - H44: element `label` powiązany z kontrolką formularza
  - G208: tekst widocznej etykiety jako część nazwy dostępnej
  - G211: nazwa dostępna zgodna z widoczną etykietą
- **Zestawy testowe:** NVDA + Chrome (Windows), {en:VoiceOver} + Chrome (macOS), {en:TalkBack} + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
- Tytuł strony (`<title>`), nigdy nie zdradza odpowiedzi: „Test 3A: Pole 1, Pole 2 · Wersja do testu · Randka w ciemno z formularzem”, na wersji poprawionej „… · Wersja poprawiona · …” (z numerem i tytułem danego testu).
- Nagłówek `h1`: jak w opisie danego testu, bo jest częścią dema i jego odczytu.
- Okruszki nad `h1`: „Randka 3 › Test 3A”. „Randka 3” to link do strony randki, „Test 3A” to bieżąca strona (bez linku).
- Link „Wróć do randki 3” (ze strzałką w lewo jako ikoną), przed formularzem, prowadzi do karty testu na stronie randki (D-042).
- Baner wersji do testu: „**Wersja do testu.** Ta strona jest częścią ćwiczenia i może zawierać celowe błędy.”
- Baner wersji poprawionej: „**Wersja poprawiona.** Tak powinno to działać.”
- Informacja: „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”
- Po formularzu: zwinięta sekcja „Co sprawdzić” z krokami testera (ta sama lista na obu wersjach, D-044; grupa „Narzędzia”, jeśli jest, na początku, D-055) i zwinięta sekcja „Co mówi czytnik ekranu” z odczytem tej wersji (D-036).
- Odczyty: wersja do testu pokazuje tylko kolumnę „Zła wersja”, wersja poprawiona tylko kolumnę „Dobra wersja”, bez tych nazw. Pod nagłówkiem sekcji linia „Przybliżony odczyt. Służy jako informacja dla osób, które nie korzystają z czytnika ekranu na co dzień, a nie jako dokumentacja poszczególnych czytników. Może się różnić w zależności od czytnika, przeglądarki i systemu.” (D-061, D-063). Wiersze z „nie dotyczy” pomijamy. Jedno pole na sytuację: gdy czytniki mówią to samo, sam tekst; gdy się różnią, wiersze czytników z samą nazwą („NVDA”, „VoiceOver”, „TalkBack”), w kolejności NVDA, VoiceOver, TalkBack, a komentarz dla wszystkich na końcu tego samego pola (D-068).
- Tylko na wersji do testu, na dole jako pierwszy link (D-060): „Wróć do randki i oceń kandydata” (bez ikony), prowadzi do grupy „Twój werdykt” tego testu, fokus na tej grupie (D-042, D-058).
- Pod nim link do drugiej wersji (D-040): „Zobacz wersję poprawioną” (ikona zaznaczenia w kółku) na wersji do testu, „Zobacz wersję do testu” (ikona lupy) na wersji poprawionej.
- `<meta name="robots" content="noindex">`.

### 3.2 Ankieta „Jak było?” (3A)

| Pole | Etykieta, zła wersja | Etykieta, dobra wersja | Typ |
|---|---|---|---|
| podobało | Pole 1 | Co najbardziej Ci się podobało? | textarea, 3 wiersze |
| poprawić | Pole 2 | Co mogę poprawić następnym razem? | textarea, 3 wiersze |
| brakowało | Wpisz tutaj | Czego Ci brakowało? | text |

🔧 Notatka dla zespołu: wcześniej trzecia etykieta „Coś jeszcze? (opcjonalnie)”. PO usunęła „(opcjonalnie)”, bo żadne pole nie jest oznaczone jako obowiązkowe, więc dopisek wprowadzał w błąd (2026-12-03).

Przycisk: **„Wyślij ankietę”** (w obu wersjach). Po wysłaniu (przechwyconym w JS) region statusu (obecny od załadowania strony, pod przyciskiem): **„Ankieta wysłana. Pan Ankieta dziękuje i już szykuje kolejną.”** Fokus zostaje na przycisku. W całej randce ten sam wzór komunikatu po wysłaniu.

🔧 Notatka dla zespołu: dema tej randki nie sprawdzają pól (bez walidacji, bez `aria-invalid`), więc zasady D-066 o błędach pod polem tu nie dotyczą. Formularze mają `novalidate`, żeby przeglądarka nie pokazywała własnych dymków (np. przy `type="email"` w 3E i 3F). Komunikat po wysłaniu jest komunikatem dla całego formularza, więc stoi w regionie statusu pod przyciskiem (D-066, „Zakres”). **Pusty formularz** (wszystkie pola formularza puste po przycięciu spacji; 3A, 3B, 3E osobno dla każdego formularza, 3F), w obu wersjach identycznie, jak w randce 1: region statusu pokazuje **„Pusto? Napisz choć kilka słów.”** zamiast komunikatu o wysłaniu. **Brak wyboru** (3C z „Wybierz…”, 3D): **„Najpierw wybierz opcję.”** (odpowiedź PO, 2026-12-03). Fokus zostaje na przycisku.

### 3.3 Oceny kolacji (3C)

Opcje listy, w tej kolejności: „Wybierz…” (wartość pusta, domyślnie wybrana) · „Pyszna” · „Dobra” · „Taka sobie” · „Lepiej nie wspominać”.

### 3.4 Odpowiedzi „Czy spotkamy się znowu?” (3D)

Kolejność: „Tak, chętnie spotkam się ponownie” · „Tak, chętnie spotkam się ponownie, ale jako znajomi” · „Nie, dziękuję”.

---

## 4. Test 3A: „Pole 1, Pole 2”

**Cel:** etykiety istnieją i są powiązane z polami, ale nic nie mówią.

### 4.1 Wspólne elementy
- `h1`: „Jak było?”
- Kontekst (obie wersje): „Pan Ankieta prosi o kilka słów po randce.”
- Formularz z 3.2.

### 4.2 Zła wersja (`/demo/03/3a`)
- **Błąd:** etykiety „Pole 1”, „Pole 2”, „Wpisz tutaj” (powiązane przez `<label for>`).

### 4.3 Dobra wersja (`/demo/03/3a-fixed`)
- Etykiety z kolumny „dobra wersja” w 3.2.

### 4.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. Uruchom skaner dostępności (z podpowiedzią „?”, D-055) i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet.
2. **Mysz:**
   1. Przeczytaj etykiety. Czy wiesz, co wpisać w każde pole, bez zgadywania?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola i przy każdym zanotuj, czy etykieta mówi, czego dotyczy.
4. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem przez pola i zanotuj, co słychać przy każdym z nich.
   2. **VoiceOver:** przejdź Tabem przez pola i zanotuj, co słychać przy każdym z nich.
   3. **TalkBack:** przesuwaj palcem w prawo przez pola i zanotuj, co TalkBack ogłasza.
   4. Zanotuj, czy z samego odczytu wiadomo, co wpisać.

🔧 Notatka dla zespołu: krok ze skanerem (brzmienie jak w randce 1, D-059, przyjęty przez PO 2026-12-03) pozwala testerowi samodzielnie zobaczyć to, co mówi ramka przy werdykcie: skaner milczy.

### 4.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Przejście przez pola | | |
| NVDA | „Pole 1, pole edycji, wielowierszowe”, „Pole 2, pole edycji, wielowierszowe”, „Wpisz tutaj, pole edycji” | „Co najbardziej Ci się podobało?, pole edycji, wielowierszowe”, „Co mogę poprawić następnym razem?, pole edycji, wielowierszowe”, „Czego Ci brakowało?, pole edycji” |
| VoiceOver | „Pole 1, obszar wprowadzania tekstu”, „Pole 2, obszar wprowadzania tekstu”, „Wpisz tutaj, edycja tekstu” | „Co najbardziej Ci się podobało?, obszar wprowadzania tekstu”, „Co mogę poprawić następnym razem?, obszar wprowadzania tekstu”, „Czego Ci brakowało?, edycja tekstu” |
| TalkBack | „Pole 1, pole edycji”, „Pole 2, pole edycji”, „Wpisz tutaj, pole edycji” | „Co najbardziej Ci się podobało?, pole edycji”, „Co mogę poprawić następnym razem?, pole edycji”, „Czego Ci brakowało?, pole edycji” |

🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-03), dosłownie, układ według D-068.

🔧 Notatka dla zespołu: lekcja dla testera: skaner dostępności **nie zgłosi tu błędu**, bo etykiety istnieją. Ten problem wyłapuje tylko człowiek. Stąd ramka przy werdykcie. Oczekiwany wynik narzędzi (nie trafia do „Co mówi czytnik ekranu”, D-055): obie wersje: „Nazwa” każdego pola to tekst etykiety, skaner nie zgłasza błędu.

### 4.6 Werdykt
- 🚩 **Czerwona flaga (Krytyczny):** etykiety są zupełnie niezrozumiałe i nie mówią, czego dotyczy pole, więc nie da się świadomie wypełnić formularza.

🔧 Notatka dla zespołu: wcześniej 🟡 żółta flaga. Zmiana po testach PO, według nowej skali (D-070, P-15). „(Krytyczny)” strona dodaje sama, jak w innych werdyktach.
- Ramka „Z życia audytora” przy werdykcie (jak 1B): **„Skaner dostępności nie zgłosi tu błędu, bo etykiety istnieją i są powiązane z polami. To, czy etykieta coś znaczy, ocenia już człowiek.”**

🔧 Notatka dla zespołu: w ramce po słowach „Skaner dostępności” przycisk „?” z podpowiedzią (D-055).

**Komentarz Ally:** „»Pole 1« to nie pytanie, tylko numer w kolejce. Na randce wypada zapytać o coś konkretnego.”

### 4.7 Kryteria akceptacji testu
- [ ] W obu wersjach etykiety są powiązane z polami. Różni się tylko treść etykiet.
- [ ] Ramka przy werdykcie obecna.

---

## 5. Test 3B: „Imię i… imię”

**Cel:** dwie takie same etykiety dla dwóch różnych danych.

### 5.1 Wspólne elementy
- `h1`: „Kto był na randce?”
- Kontekst (obie wersje): „Pan Ankieta chce wiedzieć, kto był na randce i kto Was umówił.”
- Dwa pola tekstowe i przycisk „Wyślij ankietę”, komunikat jak w 3.2.

### 5.2 Zła wersja (`/demo/03/3b`)
- **Błąd:** oba pola mają etykietę **„Imię”** (powiązaną przez `<label for>`).

### 5.3 Dobra wersja (`/demo/03/3b-fixed`)
- Etykiety: **„Twoje imię”** i **„Imię osoby, która Was umówiła”**.

### 5.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Przeczytaj etykiety. Czy wiesz, czyje imię wpisać w każde pole?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez oba pola i zanotuj, czy da się je odróżnić.
3. **Czytnik ekranu:**
   1. **NVDA:** otwórz listę pól formularza (NVDA + F7, „Pola formularza”). Zanotuj, czy pola da się odróżnić na liście.
   2. **VoiceOver (macOS):** przejdź Tabem przez pola formularza i zanotuj, czy da się je odróżnić. Możesz też otworzyć listę elementów (VO + U), ale w Chrome może ona nie pokazywać pól formularza.
   3. **VoiceOver (iPhone, poza naszym zakresem testów):** otwórz pokrętło i wybierz pozycję »Pola formularza«, a potem przesuwaj palcem w górę lub w dół.
   4. **TalkBack:** przesuwaj palcem przez pola. Zanotuj, czy da się je odróżnić bez czytania tekstu wokół.
   5. **TalkBack:** zmień elementy sterowania czytaniem na »Elementy sterujące« (przesuń 3 palcami w górę lub w dół albo 1 palcem w górę, a potem w dół), a potem przesuwaj palcem w dół lub w górę. Zanotuj, czy pola formularza da się odróżnić.

🔧 Notatka dla zespołu: drugi krok {en:TalkBack} na prośbę PO (2026-12-03). Nazwy „elementy sterowania czytaniem” i „Elementy sterujące” oraz gesty z pomocy Google: https://support.google.com/accessibility/android/answer/6007066?hl=pl (strona po polsku zawiera tłumaczenie maszynowe; nazwy mogą się różnić w zależności od wersji Androida). Kierunek „w dół” = następny element, jak przy innych elementach sterowania czytaniem na tej stronie. Potwierdzone przez PO na telefonie: pozycja »Elementy sterujące« jest dostępna (2026-12-03).

### 5.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Pola formularza | | |
| NVDA i TalkBack | „Imię, pole edycji”, dwa razy | „Twoje imię, pole edycji”, „Imię osoby, która Was umówiła, pole edycji” |
| VoiceOver | „Imię, edycja tekstu”, dwa razy | „Twoje imię, edycja tekstu”, „Imię osoby, która Was umówiła, edycja tekstu” |

🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-03), dosłownie, układ według D-068.

### 5.6 Werdykt
- 🚩 **Czerwona flaga:** etykieta nie jest unikalna, więc pól nie da się odróżnić i łatwo wpisać dane w złe miejsce.

🔧 Notatka dla zespołu: wytyczne wymieniają „etykieta nie jest unikalna” jako Krytyczny w sekcji „Etykieta i instrukcje są zdefiniowane programistycznie”. W tej sekcji (zrozumiałość) nie ma osobnej pozycji, więc stosujemy tę samą krytyczność. Brak w tej sekcji uzupełnia poprawka P-13 (przyjęta, D-072).

🔧 Notatka dla zespołu: **reguła PO (2026-12-03):** jeśli pola da się odróżnić z kontekstu, 🟡 żółta flaga; jeśli nie, 🚩 czerwona flaga. **Decyzja PO po testach: 🚩 czerwona flaga (D-072, P-13).** Kontekst „Pan Ankieta chce wiedzieć, kto był na randce i kto Was umówił.” wymienia obie osoby w tej samej kolejności co pola, ale nie mówi, które pole jest które: kolejność to tylko domysł. Na liście pól formularza (NVDA + F7, lista elementów {en:VoiceOver}) kontekstu w ogóle nie słychać. Gdyby test miał dawać 🟡, kontekst musiałby jednoznacznie przypisywać pola (np. „Najpierw Twoje imię, potem imię osoby, która Was umówiła.”).

**Komentarz Ally:** „Dwa razy »Imię« i ani słowa, czyje. Tak łatwo pomylić siebie ze swatką, a to nie jest dobry początek znajomości.”

### 5.7 Kryteria akceptacji testu
- [ ] Obie wersje mają identyczne pola, kolejność i przycisk. Różnią się tylko etykiety.

---

## 6. Test 3C: „Wybierz…”

**Cel:** lista rozwijana, której etykieta nie mówi, czego dotyczy wybór.

### 6.1 Wspólne elementy
- `h1`: „Jak smakowała kolacja?”
- Kontekst (obie wersje): „Pan Ankieta pyta o kolację.”
- Lista `<select>` z opcjami z 3.3, przycisk „Wyślij ankietę”, komunikat jak w 3.2.

### 6.2 Zła wersja (`/demo/03/3c`)
- **Błąd:** widoczna etykieta listy to **„Wybierz…”** (powiązana przez `<label for>`).

### 6.3 Dobra wersja (`/demo/03/3c-fixed`)
- Etykieta listy: **„Oceń kolację”** (wcześniej „Ocena kolacji”, zmiana PO po testach, 2026-12-03).

### 6.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Spójrz na listę, zanim ją otworzysz. Czy wiesz, co wybierasz?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do listy. Zanotuj, czy etykieta mówi, czego dotyczy wybór.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do listy i zanotuj, co słychać.
   2. **VoiceOver:** przejdź do listy i zanotuj, co słychać.
   3. **TalkBack:** przesuń palcem do listy i zanotuj, co TalkBack ogłasza.

🔧 Notatka dla zespołu: na macOS w Chrome strzałka w dół otwiera natywną listę (jak w 6A), więc kroki nie każą poruszać się strzałkami po liście.

### 6.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wejście na listę | | |
| NVDA | „Wybierz…, lista rozwijana” | „Wybierz…, Oceń kolację, lista rozwijana” |
| VoiceOver | „Wybierz…, menu wyskakujące zwinięte, przycisk” | „Wybierz…, Oceń kolację, menu wyskakujące zwinięte, przycisk” |
| TalkBack | „Widok zwinięty. Wybierz…, Wybierz…, wyskakujący przycisk otwierający menu.” | „Widok zwinięty. Wybierz…, Oceń kolację, wyskakujący przycisk otwierający menu.” |

🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-03), dosłownie, układ według D-068.

### 6.6 Werdykt
- 🟡 **Żółta flaga:** etykieta listy opisuje pierwszą opcję zamiast kategorii, więc nie wiadomo, czego dotyczy wybór.

**Komentarz Ally:** „»Wybierz…« to nie pytanie, tylko polecenie. Wybierz co: deser, termin, a może kandydata?”

### 6.7 Kryteria akceptacji testu
- [ ] Opcje listy identyczne w obu wersjach.

---

## 7. Test 3D: „Tak, chętnie spotkam się…”

**Cel:** etykiety opcji ucięte wielokropkiem, przez co dwie opcje wyglądają tak samo.

### 7.1 Wspólne elementy
- `h1`: „Czy spotkamy się znowu?”
- Kontekst (obie wersje): „Pan Ankieta zadaje najważniejsze pytanie.”
- `fieldset` z `legend` **„Czy spotkamy się znowu?”**, trzy przyciski opcji z 3.4, przycisk „Wyślij ankietę”, region statusu pod przyciskiem: „Zapisano: [pełny tekst opcji]”. Fokus zostaje na przycisku.
- Szerokość kontenera z opcjami: taka, żeby przy szerokości ekranu od 320 px dwie pierwsze opcje się nie mieściły w jednej linii.

🔧 Notatka dla zespołu: gdy nic nie wybrano: „Najpierw wybierz opcję.” (jak w randce 1, 3.2).

### 7.2 Zła wersja (`/demo/03/3d`)
- **Błąd:** etykiety opcji są w jednej linii i ucinane wielokropkiem (`white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis`). Dwie pierwsze opcje wyglądają jak „Tak, chętnie spotkam się…”.
- Tekst w kodzie jest pełny, więc czytnik odczyta całość.

🔧 Notatka dla zespołu: celowy błąd dotyczy tylko ucięcia etykiet opcji. Strona nadal nie przewija się w poziomie przy 320 px i 400% (ucięcie to nie poziomy pasek przewijania), a obszar dotyku opcji ma co najmniej 24 × 24 px.

### 7.3 Dobra wersja (`/demo/03/3d-fixed`)
- Etykiety zawijają się do kolejnych linii i są widoczne w całości.

### 7.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Przeczytaj opcje. Czy wiesz, czym różnią się dwie pierwsze?
   2. Zmniejsz okno przeglądarki albo powiększ stronę do 200% i sprawdź ponownie.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do grupy i poruszaj się strzałkami. Zanotuj, czy przy każdej opcji widać, co wybierasz.
3. **Czytnik ekranu:**
   1. **NVDA:** wejdź w grupę i poruszaj się strzałkami. Zanotuj, co słychać przy każdej opcji.
   2. **VoiceOver:** wejdź w grupę i poruszaj się strzałkami. Zanotuj, co słychać.
   3. **TalkBack:** przesuwaj palcem przez opcje. Zanotuj, co TalkBack ogłasza.
   4. Niezależnie od tego, co słychać, spójrz na ekran: czy widać pełną treść opcji?

### 7.5 Oczekiwany wynik

Ten sam odczyt w obu wersjach (każda strona pokazuje go w całości):

| Odczyt opcji | |
|---|---|
| NVDA | „Czy spotkamy się znowu?, grupa, Tak, chętnie spotkam się ponownie, przycisk opcji, niezaznaczony, 1 z 3”, „Tak, chętnie spotkam się ponownie, ale jako znajomi, przycisk opcji, zaznaczony, 2 z 3” |
| VoiceOver | „Tak, chętnie spotkam się ponownie, przycisk opcji, 1 z 3”, „Czy spotkamy się znowu?, grupa”, „Tak, chętnie spotkam się ponownie, ale jako znajomi, zaznaczone, przycisk opcji, 2 z 3” |
| TalkBack | „Niezaznaczono. W grupie opcji 1 z 3. Tak, chętnie spotkam się ponownie. Przycisk opcji. Czy spotkamy się znowu?”, „Zaznaczono. W grupie opcji 2 z 3. Tak, chętnie spotkam się ponownie, ale jako znajomi. Przycisk opcji.” |
| (wszystkie czytniki, na końcu pola) | Czytnik czyta pełny tekst opcji. |

🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-03), dosłownie, układ według D-068. Komentarz „Czytnik czyta pełny tekst opcji.” w obu wersjach (decyzja PO). Wiersz „Na ekranie” usunięty z odczytów, bo opisuje ekran, a nie czytnik (jak w 1B, D-061); jego treść jest w 7.2, 7.3 i w ramce przy werdykcie.

### 7.6 Werdykt
- 🚩 **Czerwona flaga:** ucięte etykiety sprawiają, że dwie różne odpowiedzi wyglądają tak samo, więc łatwo wybrać nie tę, o którą chodziło.
- Ramka „Z życia audytora” przy werdykcie (jak 1B): **„Czytnik ekranu odczyta tu pełny tekst, więc ze słuchu wszystko się zgadza. Błąd widać dopiero na ekranie. Patrz też na ekran.”**

**Komentarz Ally:** „Różnica między »spotkajmy się znowu« a »spotkajmy się znowu, ale jako znajomi« jest dość istotna. Szkoda, że ucięła ją kropka.”

### 7.7 Kryteria akceptacji testu
- [ ] W złej wersji przy szerokości 320 px i przy typowej szerokości komputera dwie pierwsze opcje są ucięte w tym samym miejscu.
- [ ] W obu wersjach pełny tekst opcji jest w kodzie.
- [ ] Ramka przy werdykcie obecna.

---

## 8. Test 3E: „Wyślij czy wyślij?”

**Cel:** dwa przyciski o tej samej nazwie w dwóch formularzach na jednej stronie.

### 8.1 Wspólne elementy
- `h1`: „Jak było?”
- Kontekst (obie wersje): „Pan Ankieta dorzucił pod ankietą zapis do swojego newslettera.”
- Dwa formularze, jeden pod drugim, każdy z nagłówkiem `h2`:
  - „Ankieta”: pole „Co najbardziej Ci się podobało?” (textarea) i przycisk,
  - „Newsletter Pana Ankiety”: pole „Twój e-mail” (`type="email"`, `autocomplete="email"`) i przycisk.
- Region statusu przy każdym formularzu (pod jego przyciskiem): „Ankieta wysłana. Pan Ankieta dziękuje i już szykuje kolejną.” / „Zapisano do newslettera. Pierwsza ankieta już w drodze.”. Fokus zostaje na przycisku.

### 8.2 Zła wersja (`/demo/03/3e`)
- **Błąd:** oba przyciski mają tekst **„Wyślij”**.

### 8.3 Dobra wersja (`/demo/03/3e-fixed`)
- Przyciski: **„Wyślij ankietę”** i **„Zapisz się do newslettera”**.

### 8.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Spójrz na przyciski bez czytania nagłówków. Czy wiesz, co robi każdy z nich?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez stronę. Zanotuj, czy przy każdym przycisku wiadomo, co zrobi.
3. **Czytnik ekranu:**
   1. **NVDA:** otwórz listę przycisków (NVDA + F7, „Przyciski”). Zanotuj, czy da się je odróżnić.
   2. **VoiceOver (macOS):** przejdź Tabem przez przyciski i zanotuj, czy da się je odróżnić. Możesz też otworzyć listę elementów (VO + U), ale w Chrome może ona nie pokazywać przycisków.
   3. **VoiceOver (iPhone, poza naszym zakresem testów):** otwórz pokrętło i wybierz pozycję »Przyciski«, a potem przesuwaj palcem w górę lub w dół.
   4. **TalkBack:** przesuwaj palcem przez stronę. Zanotuj, co TalkBack ogłasza przy każdym przycisku.
   5. **TalkBack:** zmień elementy sterowania czytaniem na »Elementy sterujące« (przesuń 3 palcami w górę lub w dół albo 1 palcem w górę, a potem w dół), a potem przesuwaj palcem w dół lub w górę. Zanotuj, czy przyciski da się odróżnić.

🔧 Notatka dla zespołu: drugi krok {en:TalkBack} jak w 5.4.

### 8.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Przyciski | »Wyślij, przycisk«, dwa razy | »Wyślij ankietę, przycisk«, »Zapisz się do newslettera, przycisk« |

🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-03), dosłownie: jeden tekst dla wszystkich czytników (D-068).

### 8.6 Werdykt
- 🟡 **Żółta flaga:** przyciski mają zbyt ogólną nazwę, więc poza kontekstem nie wiadomo, co robią.

**Komentarz Ally:** „Dwa przyciski »Wyślij« to jak dwa telefony do dwóch różnych osób z tym samym podpisem w kontaktach. Prędzej czy później napiszesz nie do tej.”

### 8.7 Kryteria akceptacji testu
- [ ] Obie wersje mają identyczne formularze i nagłówki. Różnią się tylko teksty przycisków.

---

## 9. Test 3F: „Koperta zamiast słów”

**Cel:** etykieta w postaci ikony, z tekstem alternatywnym, który nic nie mówi.

### 9.1 Wspólne elementy
- `h1`: „Zaproszenie na kolejną randkę”
- Kontekst (obie wersje): „Pan Ankieta chce wysłać zaproszenie na kolejną randkę.”
- Pole `type="email"`, `autocomplete="email"`, przycisk „Wyślij ankietę”, komunikat jak w 3.2.

🔧 Notatka dla zespołu: przycisk „Wyślij ankietę” i komunikat „Ankieta wysłana…” w demie o zaproszeniu: PO zostawia na razie bez zmian (2026-12-03).

### 9.2 Zła wersja (`/demo/03/3f`)
- **Błąd:** jedyną etykietą jest ikona koperty w `<label for>`: obrazek z tekstem alternatywnym **„ikona”**. Nazwa pola to więc „ikona”.

🔧 Notatka dla zespołu: koperta to Lucide `mail` (jak w 1C), wstawiona jako obrazek z nazwą (`role="img"` i `aria-label="ikona"` na SVG w kolorze tekstu, żeby działała w trybie ciemnym). Ta ikona to treść dema, a nie ikona przy linku (D-039), więc w złej wersji nie jest ukryta. Przy budowie sprawdzić w {en:DevTools}, że nazwa pola to dokładnie „ikona”. Kontrast ikony co najmniej 3:1 (KS 1.4.11), obszar dotyku etykiety co najmniej 24 × 24 px.

### 9.3 Dobra wersja (`/demo/03/3f-fixed`)
- Widoczna etykieta tekstowa: **„E-mail na kolejne zaproszenie”**, a ikona koperty obok niej jako dekoracja (`aria-hidden="true"`, pusty tekst alternatywny).

### 9.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W {en:DevTools} (panel Accessibility) sprawdź „Nazwę” pola i tekst alternatywny ikony.
2. **Mysz:**
   1. Spójrz na pole. Czy wiesz, co wpisać? Czy bez ikony też byłoby to jasne?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola i zanotuj, co mówi Ci etykieta.
4. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pola i zanotuj, co słychać.
   2. **VoiceOver:** przejdź do pola i zanotuj, co słychać.
   3. **TalkBack:** przesuń palcem do pola i zanotuj, co TalkBack ogłasza.

🔧 Notatka dla zespołu: grupa „Narzędzia” przeniesiona na początek (D-055). „panel Accessibility” jak w randce 1 (bez `lang="en"`, jak na stronach dem randki 1).

### 9.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wejście w pole | | |
| NVDA i TalkBack | „Ikona, pole edycji” | „E-mail na kolejne zaproszenie, pole edycji” |
| VoiceOver | „ikona, e-mail” | „E-mail na kolejne zaproszenie, e-mail” |

🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-03), dosłownie (także wielka litera w „Ikona” u NVDA i TalkBack), układ według D-068. Końcowe „e-mail” u {en:VoiceOver} to typ pola (`type="email"`), jak w 8A.

🔧 Notatka dla zespołu: oczekiwany wynik narzędzi (nie trafia do „Co mówi czytnik ekranu”, D-055): wersja do testu: „Nazwa” pola w drzewie dostępności: „ikona”. Wersja poprawiona: „Nazwa” pola: „E-mail na kolejne zaproszenie”, ikona ukryta. Wcześniej był to wiersz „DevTools” w tabeli odczytów.

### 9.6 Werdykt
- 🟡 **Żółta flaga:** pole ma nazwę, ale nic ona nie mówi. Sama ikona też nie wystarcza, żeby wiedzieć, co wpisać.

🔧 Notatka dla zespołu: przypadek, gdy ikona nie ma żadnego tekstu alternatywnego, to brak etykiety, czyli randka 1 (🚩 czerwona flaga). Tu nazwa jest, tylko bezużyteczna, stąd 🟡 żółta flaga.

**Komentarz Ally:** „Koperta może znaczyć e-mail, list miłosny albo rachunek za prąd. Lepiej powiedzieć wprost, o co chodzi.”

### 9.7 Kryteria akceptacji testu
- [ ] Zła wersja: nazwa dostępna pola to dokładnie „ikona” (sprawdzić w {en:DevTools}).
- [ ] Dobra wersja: ikona ukryta przed czytnikiem, nazwa pola z widocznego tekstu.

---

## 10. Do uzupełnienia

**Odpowiedzi PO (2026-12-03):** krok ze skanerem w 3A: tak; „Powiązane”: 2.5.3 i 1.1.1 (także w „Ściądze”); pusty formularz i brak wyboru: jak w randce 1; teksty 3F: na razie bez zmian.

**Do decyzji PO po budowie:**
- [x] **Krytyczność 3B:** 🚩 czerwona flaga (PO, 2026-12-03; D-072, poprawka P-13).
- [ ] **3F:** przycisk „Wyślij ankietę” i komunikat „Ankieta wysłana…” w demie o zaproszeniu.
- [x] **3D:** komentarz „Czytnik czyta pełny tekst opcji.” w obu wersjach (PO, 2026-12-03).
- [x] Nazwa sytuacji w 3E: „Przyciski” (PO, 2026-12-03). W 3B zostaje „Pola formularza”.

**Po budowie (testy PO):**
- [x] odczyty z testów PO na 3 zestawach dla 3A–3E (2026-12-03, D-063), układ według D-068,
- [x] odczyt 3F z testów PO (2026-12-03),
- [x] odpowiednik listy pól i przycisków w {en:TalkBack}: elementy sterowania czytaniem, »Elementy sterujące«; krok dodany w 5.4 i 8.4 (PO, 2026-12-03),
- [ ] czy ucięcie w 3D wygląda identycznie na wszystkich zestawach.
