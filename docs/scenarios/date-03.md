# Scenariusz: Randka 3, „Mówi ogólnikami”

Status: **PACZKA B, do akceptacji PO** · Transkrypcje: **niezweryfikowane (≈)**
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-050

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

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
| KS | 3.3.2 Etykiety lub instrukcje (A), 2.4.6 Nagłówki i etykiety (AA). Pomocniczo: 2.5.3 Etykieta w nazwie (A), 1.1.1 Treść nietekstowa (A) |
| Narzędzia | drzewo dostępności w DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome |
| Liczba mikro-scen | 6 testów (3A–3F), każdy jako para: wersja do testu i wersja poprawiona |

🔧 Notatka dla zespołu: granice z innymi randkami. Randka 1 sprawdza, **czy etykieta istnieje**. Ta randka sprawdza, **czy etykieta coś mówi**: jest konkretna, unikalna i zrozumiała bez otoczenia. Randka 4 sprawdza, **czy etykieta jest poprawnie powiązana w kodzie**. W każdym teście tej randki etykiety są poprawnie powiązane z polami (`<label for>`), więc jedyna różnica to treść.

🔧 Notatka dla zespołu: zmiana kontekstu względem opisu z czatu. Zamiast „ankiety satysfakcji” jest ankieta po randce, bo lepiej pasuje do serii.

---

## 2. Treść strony randki (`/dates/03`)

### 2.1 Kandydat w skrócie
- **Kandydat:** Pan Ankieta
- **Kontekst:** ankieta po randce („Jak było?”)
- **Obszar:** Etykiety i instrukcje są zrozumiałe
- **Kryteria sukcesu:** 3.3.2 Etykiety lub instrukcje (A), 2.4.6 Nagłówki i etykiety (AA)

### 2.2 Scena

> Następnego dnia po randce Pan Ankieta przysyła wiadomość: „Jak było? Wypełnij krótką ankietę!”. Pierwsze pytanie brzmi „Pole 1”. Drugie „Pole 2”. Potem dwa razy pyta o imię i nie wiadomo, czyje. W menu do wyboru jest tylko „Wybierz…”. Wybierz co?
>
> Na pytanie, czy się jeszcze spotkacie, są dwie odpowiedzi zaczynające się od „Tak, chętnie spotkam się…”, ucięte w tym samym miejscu. Na koniec widzisz dwa przyciski „Wyślij” i zgadujesz, który wysyła ankietę, a który zapisuje Cię do jego newslettera. A zamiast pytania o e-mail jest tylko mała koperta.

**Ally:** „Ogólniki są wygodne dla tego, kto pyta. Dla tego, kto odpowiada, to zgadywanka”.

### 2.3 A w formularzu to znaczy…

Etykieta musi jasno mówić, czego dotyczy pole, **bez zaglądania do otoczenia**. Etykiety typu „Pole 1” czy „Wpisz tutaj” nie mówią nic. Gdy podobnych pól jest kilka, każda etykieta musi je od siebie odróżniać. Lista rozwijana ma etykietę opisującą kategorię, a nie pierwszą opcję. Opcje do wyboru muszą być widoczne w całości. Przyciski mówią, co robią, zwłaszcza gdy na stronie jest kilka formularzy. Jeśli etykietą jest ikona, potrzebny jest tekst alternatywny, który mówi to samo co ikona, a nazwa pola zgadza się z tym, co widać.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 3A: Pole 1, Pole 2” (tak samo 3B–3F). Pytanie: „Twój werdykt: test 3A” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty) |
|---|---|---|---|---|
| 3A | Pole 1, Pole 2 | Etykiety, które nic nie mówią. | `/demo/03/3a` | `/demo/03/3a-fixed` |
| 3B | Imię i… imię | Dwie takie same etykiety dla różnych danych. | `/demo/03/3b` | `/demo/03/3b-fixed` |
| 3C | Wybierz… | Lista z etykietą, która nie mówi, czego dotyczy. | `/demo/03/3c` | `/demo/03/3c-fixed` |
| 3D | Tak, chętnie spotkam się… | Ucięte opcje, które wyglądają tak samo. | `/demo/03/3d` | `/demo/03/3d-fixed` |
| 3E | Wyślij czy wyślij? | Dwa przyciski o tej samej nazwie. | `/demo/03/3e` | `/demo/03/3e-fixed` |
| 3F | Koperta zamiast słów | Ikona w roli etykiety, z nazwą, która nic nie mówi. | `/demo/03/3f` | `/demo/03/3f-fixed` |

### 2.5 Jak sprawdzić?

**Narzędzia:** drzewo dostępności w DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048).

1. **Przeczytaj wszystkie widoczne etykiety.** Każda musi jasno opisywać przeznaczenie pola, bez opierania się na otoczeniu (tekstach, ikonach, obrazkach).
2. **Sprawdź, czy etykiety są unikalne.** Jeśli jest kilka podobnych pól (np. kilka pól „Imię”), każda etykieta musi je rozróżniać.
3. **Zadaj sobie pytanie:** czy rozumiem, co wpisać, patrząc tylko na etykietę? „Pole 1”, „Wpisz tutaj” i pola bez etykiet nie spełniają tego kryterium.
4. **Instrukcje:** jeśli etykieta nie wystarcza, sprawdź, czy jest dodatkowa instrukcja i czy jest jasna.
5. **Listy rozwijane:** etykieta opisuje kategorię wyboru („Kraj”), a nie pierwszą opcję („Wybierz…”).
6. **Opcje:** etykiety opcji są jasne i widoczne w całości, bez wielokropka.
7. **Przyciski:** mówią, co robią (np. „Zapisz się do newslettera” zamiast „Wyślij”), zwłaszcza gdy na stronie jest kilka formularzy.
8. **Ikony:** jeśli etykietą jest tylko ikona, ma tekst alternatywny, a nazwa dostępna zgadza się z tym, co widać.
9. **Czytnik ekranu:** przejdź przez formularz Tabem (na TalkBack przesuwaj palcem). Sprawdź, czy odczytane etykiety i instrukcje wystarczą, żeby wiedzieć, co wpisać.

### 2.6 Jak ocenić? (skala dla obszaru)

- 🚩 **Czerwona flaga:** etykiety lub instrukcje są błędne albo bardzo trudne do zrozumienia. Zawierają informacje wprowadzające w błąd.
- 🟡 **Żółta flaga:** etykiety lub instrukcje są niezrozumiałe albo zbyt ogólne i nie dają wystarczających informacji.
- 💬 **Do przegadania:** etykiety lub instrukcje są, ale można je ulepszyć (są niejasne, zbyt ogólne).

### 2.7 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 3.3.2 Etykiety lub instrukcje (A):** https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
- **KS 2.4.6 Nagłówki i etykiety (AA):** https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html
- **KS 2.5.3 Etykieta w nazwie (A), powiązane:** https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html
- **Techniki:**
  - G131: opisowe etykiety
  - H44: element `label` powiązany z kontrolką formularza
  - G208: tekst widocznej etykiety jako część nazwy dostępnej
  - G211: nazwa dostępna zgodna z widoczną etykietą
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
Jak w randce 1 (`date-01.md`, 3.1), z numerem randki 3:
- tytuł strony: „Test 3A: Pole 1, Pole 2 · Wersja do testu · Randka w ciemno z formularzem” / „… · Wersja poprawiona · …”,
- okruszki: „Randka 3 › Test 3A”,
- link „Wróć do randki 3”, banery, informacja, „Co sprawdzić”, „Co mówi czytnik ekranu”, link do drugiej wersji,
- na końcu wersji do testu: „Wróć do randki i oceń kandydata”.

### 3.2 Ankieta „Jak było?” (3A)

| Pole | Etykieta, zła wersja | Etykieta, dobra wersja | Typ |
|---|---|---|---|
| podobało | Pole 1 | Co najbardziej Ci się podobało? | textarea, 3 wiersze |
| poprawić | Pole 2 | Co mogę poprawić następnym razem? | textarea, 3 wiersze |
| inne | Wpisz tutaj | Coś jeszcze? (opcjonalnie) | text |

Przycisk: **„Wyślij ankietę”** (w obu wersjach). Po wysłaniu (przechwyconym w JS) region statusu (obecny od załadowania strony): **„Ankieta wysłana. Pan Ankieta dziękuje i już szykuje kolejną.”** Fokus zostaje na przycisku. W całej randce ten sam wzór komunikatu po wysłaniu.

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

1. **Mysz:**
   1. Przeczytaj etykiety. Czy wiesz, co wpisać w każde pole, bez zgadywania?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola i przy każdym zanotuj, czy etykieta mówi, czego dotyczy.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem przez pola i zanotuj, co słychać przy każdym z nich.
   2. **VoiceOver:** przejdź Tabem przez pola i zanotuj, co słychać przy każdym z nich.
   3. **TalkBack:** przesuwaj palcem w prawo przez pola i zanotuj, co TalkBack ogłasza.
   4. Zanotuj, czy z samego odczytu wiadomo, co wpisać.

### 4.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Przejście przez pola | ≈ „Pole 1, pole edycji, wiele wierszy”, „Pole 2, pole edycji, wiele wierszy”, „Wpisz tutaj, pole edycji” | ≈ „Co najbardziej Ci się podobało?, pole edycji, wiele wierszy”, „Co mogę poprawić następnym razem?, …”, „Coś jeszcze? (opcjonalnie), pole edycji” |

🔧 Notatka dla zespołu: lekcja dla testera: skaner dostępności **nie zgłosi tu błędu**, bo etykiety istnieją. Ten problem wyłapuje tylko człowiek. Stąd ramka przy werdykcie.

### 4.6 Werdykt
- 🟡 **Żółta flaga:** etykiety są zbyt ogólne i nie mówią, czego dotyczy pole.
- Ramka przy werdykcie: **„Skaner dostępności nie zgłosi tu błędu, bo etykiety istnieją i są powiązane z polami. To, czy etykieta coś znaczy, ocenia już człowiek.”**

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
   2. **VoiceOver:** otwórz pokrętło (VO + U) i przejdź do „Pól formularza”. Zanotuj, czy pola da się odróżnić.
   3. **TalkBack:** przesuwaj palcem przez pola. Zanotuj, czy da się je odróżnić bez czytania tekstu wokół.

### 5.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Lista pól formularza (NVDA, VoiceOver) | ≈ „Imię, pole edycji”, „Imię, pole edycji” | ≈ „Twoje imię, pole edycji”, „Imię osoby, która Was umówiła, pole edycji” |
| TalkBack | ≈ „Imię, pole edycji” dwa razy | ≈ „Twoje imię, pole edycji”, potem ≈ „Imię osoby, która Was umówiła, pole edycji” |

🔧 Notatka dla zespołu: platformy wierszy: „Lista pól formularza” dotyczy Windows i macOS (bez jednej platformy, bez pola `platform`). „TalkBack” → Android.

### 5.6 Werdykt
- 🚩 **Czerwona flaga:** etykieta nie jest unikalna, więc pól nie da się odróżnić i łatwo wpisać dane w złe miejsce.

🔧 Notatka dla zespołu: wytyczne wymieniają „etykieta nie jest unikalna” jako Krytyczny w sekcji „Etykieta i instrukcje są zdefiniowane programistycznie”. W tej sekcji (zrozumiałość) nie ma osobnej pozycji, więc stosujemy tę samą krytyczność. Do potwierdzenia przez PO, patrz P-13.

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
- Etykieta listy: **„Ocena kolacji”**.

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

### 6.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wejście na listę | ≈ „Wybierz…, lista rozwijana, Wybierz…” | ≈ „Ocena kolacji, lista rozwijana, Wybierz…” |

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
- `fieldset` z `legend` **„Czy spotkamy się znowu?”**, trzy przyciski opcji z 3.4, przycisk „Wyślij ankietę”, region statusu: „Zapisano: [pełny tekst opcji]”. Fokus zostaje na przycisku.
- Szerokość kontenera z opcjami: taka, żeby przy szerokości ekranu od 320 px dwie pierwsze opcje się nie mieściły w jednej linii.

### 7.2 Zła wersja (`/demo/03/3d`)
- **Błąd:** etykiety opcji są w jednej linii i ucinane wielokropkiem (`white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis`). Dwie pierwsze opcje wyglądają jak „Tak, chętnie spotkam się…”.
- Tekst w kodzie jest pełny, więc czytnik odczyta całość.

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

### 7.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Odczyt opcji | ≈ „Tak, chętnie spotkam się ponownie, przycisk opcji, 1 z 3”, „Tak, chętnie spotkam się ponownie, ale jako znajomi, przycisk opcji, 2 z 3”. Czytnik czyta pełny tekst | tak samo |
| Na ekranie | dwie pierwsze opcje wyglądają tak samo: „Tak, chętnie spotkam się…” | wszystkie opcje widoczne w całości |

### 7.6 Werdykt
- 🚩 **Czerwona flaga:** ucięte etykiety sprawiają, że dwie różne odpowiedzi wyglądają tak samo, więc łatwo wybrać nie tę, o którą chodziło.
- Ramka przy werdykcie: **„Czytnik ekranu odczyta tu pełny tekst, więc ze słuchu wszystko się zgadza. Błąd widać dopiero na ekranie. Patrz też na ekran.”**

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
- Region statusu przy każdym formularzu: „Ankieta wysłana. Pan Ankieta dziękuje i już szykuje kolejną.” / „Zapisano do newslettera. Pierwsza ankieta już w drodze.”. Fokus zostaje na przycisku.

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
   2. **VoiceOver:** otwórz pokrętło (VO + U) i przejdź do „Przycisków” albo „Pól formularza”. Zanotuj, czy da się je odróżnić.
   3. **TalkBack:** przesuwaj palcem przez stronę. Zanotuj, co TalkBack ogłasza przy każdym przycisku.

### 8.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Lista przycisków (NVDA, VoiceOver) | ≈ „Wyślij, przycisk”, „Wyślij, przycisk” | ≈ „Wyślij ankietę, przycisk”, „Zapisz się do newslettera, przycisk” |
| TalkBack | ≈ „Wyślij, przycisk” dwa razy | ≈ „Wyślij ankietę, przycisk”, potem ≈ „Zapisz się do newslettera, przycisk” |

🔧 Notatka dla zespołu: platformy wierszy: „TalkBack” → Android.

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

### 9.2 Zła wersja (`/demo/03/3f`)
- **Błąd:** jedyną etykietą jest ikona koperty w `<label for>`: obrazek z tekstem alternatywnym **„ikona”**. Nazwa pola to więc „ikona”.

### 9.3 Dobra wersja (`/demo/03/3f-fixed`)
- Widoczna etykieta tekstowa: **„E-mail na kolejne zaproszenie”**, a ikona koperty obok niej jako dekoracja (`aria-hidden="true"`, pusty tekst alternatywny).

### 9.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Spójrz na pole. Czy wiesz, co wpisać? Czy bez ikony też byłoby to jasne?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola i zanotuj, co mówi Ci etykieta.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pola i zanotuj, co słychać.
   2. **VoiceOver:** przejdź do pola i zanotuj, co słychać.
   3. **TalkBack:** przesuń palcem do pola i zanotuj, co TalkBack ogłasza.
4. **Narzędzia:**
   1. W DevTools (panel Accessibility) sprawdź „Nazwę” pola i tekst alternatywny ikony.

### 9.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wejście w pole | ≈ „ikona, pole edycji” | ≈ „E-mail na kolejne zaproszenie, pole edycji” |
| DevTools | „Nazwa” pola: „ikona” | „Nazwa” pola: „E-mail na kolejne zaproszenie”, ikona ukryta |

### 9.6 Werdykt
- 🟡 **Żółta flaga:** pole ma nazwę, ale nic ona nie mówi. Sama ikona też nie wystarcza, żeby wiedzieć, co wpisać.

🔧 Notatka dla zespołu: przypadek, gdy ikona nie ma żadnego tekstu alternatywnego, to brak etykiety, czyli randka 1 (🚩 czerwona flaga). Tu nazwa jest, tylko bezużyteczna, stąd 🟡 żółta flaga.

**Komentarz Ally:** „Koperta może znaczyć e-mail, list miłosny albo rachunek za prąd. Lepiej powiedzieć wprost, o co chodzi.”

### 9.7 Kryteria akceptacji testu
- [ ] Zła wersja: nazwa dostępna pola to dokładnie „ikona” (sprawdzić w DevTools).
- [ ] Dobra wersja: ikona ukryta przed czytnikiem, nazwa pola z widocznego tekstu.

---

## 10. Do uzupełnienia

- [ ] zweryfikowane transkrypcje dla 3 zestawów,
- [ ] jak TalkBack odczytuje listy pól i przycisków (czy jest odpowiednik listy pól, np. w menu TalkBack) i czy kroki w 5.4 i 8.4 trzeba uzupełnić,
- [ ] czy ucięcie w 3D wygląda identycznie na wszystkich zestawach,
- [ ] decyzja PO o P-13 (krytyczność 3B).
