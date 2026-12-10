# Scenariusz: Randka 2, „Nie wiem, czego ode mnie oczekujesz”

Status: **PACZKA A, zbudowana i scalona z `main`** (pull request #2, 2026-12-03) · Poprawki po testach PO (2026-12-02, D-066) · Transkrypcje: **2A, 2B i 2C z testów PO** (bez „≈”, D-061, D-063)
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-063, D-066

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 2 |
| Adres strony randki | `/dates/02` |
| Tytuł | Nie wiem, czego ode mnie oczekujesz |
| Kandydatka | Pani Rezerwacja |
| Kontekst | Pani Rezerwacja rezerwuje stolik na Waszą kolejną randkę |
| Obszar wytycznych | Pole posiada instrukcje (jeśli jest potrzebna) |
| KS | 3.3.2 Etykiety lub instrukcje (A) |
| Narzędzia | narzędzie do kontrastu, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome (D-021, D-047) |
| Liczba mikro-scen | 3 testy (2A–2C), każdy jako para, po jednym na każdy poziom krytyczności |

🔧 Notatka dla zespołu: zmiana kontekstu względem pierwszego opisu w czacie. Zamiast „rezerwacji wizyty” jest rezerwacja stolika na randkę, bo lepiej pasuje do serii. Granice: instrukcja **przed** wpisaniem danych to ta randka. Wskazówka **po** błędzie to randka 9. Jasność samej etykiety to randka 3.

---

## 2. Treść strony randki (`/dates/02`)

### 2.1 Kandydatka w skrócie
- **Kandydatka:** Pani Rezerwacja
- **Kontekst:** rezerwacja stolika na kolejną randkę
- **Obszar:** Pole posiada instrukcje (jeśli jest potrzebna)
- **Kryterium sukcesu:** 3.3.2 Etykiety lub instrukcje (poziom A)

### 2.2 Scena

> Pani Rezerwacja jest czarująca i od razu przechodzi do konkretów: „Zarezerwuję nam stolik. Podaj mi datę”. Mówisz: „Piątek”. Kręci głową. „27.11?” Nie. „27 listopada?” Też nie. Po kwadransie okazuje się, że chodziło o DD.MM.RRRR, ale tego nie powiedziała, bo „przecież to oczywiste”.
>
> Potem prosi o numer telefonu. Na chwilę mignęła podpowiedź „9 cyfr, bez spacji”, ale zniknęła przy pierwszej cyfrze.
>
> Na koniec pyta, dla ilu osób rezerwować. Wpisujesz „8”, bo chcesz zaprosić przyjaciół. „Niestety, maksymalnie sześć” odpowiada Pani Rezerwacja. „Przecież jest napisane w regulaminie na samym dole strony”.

**Ally:** „Nikt nie czyta w myślach. Jeśli czegoś ode mnie oczekujesz, powiedz to wcześniej, wyraźnie i blisko pytania”.

### 2.3 A w formularzu to znaczy…

Gdy pole wymaga określonego formatu (data, numer telefonu, hasło) albo ma szczególne zasady (zakres wartości, limit), użytkownik musi dostać **instrukcję, zanim zacznie wpisywać**. Instrukcja dopełnia etykietę: jest widoczna, znajduje się blisko pola i nie znika w trakcie wpisywania. Placeholder nie może być jedynym miejscem, w którym jest ta informacja. Instrukcja powinna być też powiązana z polem w kodzie, żeby czytnik ekranu odczytał ją razem z etykietą.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 2A: Podaj mi datę” (tak samo 2B–2C). Pytanie: „Twój werdykt: test 2A” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty, pod „Werdykt swatki Ally”) |
|---|---|---|---|---|
| 2A | Podaj mi datę | Pole daty bez żadnej informacji o formacie. | `/demo/02/2a` | `/demo/02/2a-fixed` |
| 2B | Mignęło i zniknęło | Wymagania tylko w placeholderze. | `/demo/02/2b` | `/demo/02/2b-fixed` |
| 2C | Na samym dole strony | Instrukcja daleko od pola. | `/demo/02/2c` | `/demo/02/2c-fixed` |

### 2.5 Jak sprawdzić?

**Narzędzia:** narzędzie do kontrastu, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048).

1. **Kontrola wizualna:** przejrzyj formularze i sprawdź, czy pola nie wymagają dodatkowych informacji, w szczególności:
   1. formatu danych (data, numer telefonu, wymagania hasła),
   2. wyjaśnień, gdy dane są niestandardowe (limity, zakresy, zasady).
2. **Placeholder:** placeholder nie jest jedynym sposobem przekazania tych informacji.
3. **Czytnik ekranu:** spróbuj wypełnić formularz i sprawdź, czy wszystkie pola są opisane etykietami lub instrukcjami. Upewnij się, że masz wszystkie informacje potrzebne do poprawnego wypełnienia, zanim zaczniesz pisać.

🔧 Notatka dla zespołu: bez kroku „Pola obowiązkowe”, bo żaden test randki 2 ich nie dotyczy; pokazują je testy 1E i 4E (D-091, decyzja PO 2026-12-09).

### 2.6 Werdykt Ally (ogólny)

- 🚩 **Czerwona flaga:** brakuje informacji o wymaganym formacie (brak placeholdera, etykiety i instrukcji), przez co bardzo trudno albo wręcz nie da się zrozumieć, jakie dane są wymagane.
- 🟡 **Żółta flaga:** brakuje części informacji o wymaganym formacie lub danych, instrukcji albo szczegółów.
- 💬 **Do przegadania:** informacje są podane, ale trudno je znaleźć, np. gdzieś na stronie, daleko od pola.

### 2.7 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 3.3.2 Etykiety lub instrukcje (A):** https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
- **Techniki:**
  - G89: podanie oczekiwanego formatu danych i przykładu
  - G184: instrukcje tekstowe na początku formularza lub zestawu pól
  - G131: opisowe etykiety
  - ARIA1: `aria-describedby` do powiązania instrukcji z polem
- **Więcej:** https://www.w3.org/WAI/tutorials/forms/instructions/
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
- Tytuł strony (`<title>`), nigdy nie zdradza odpowiedzi: „Test 2A: Podaj mi datę · Wersja do testu · Randka w ciemno z formularzem”, na wersji poprawionej „… · Wersja poprawiona · …”.
- Okruszki nad `h1`: „Randka 2 › Test 2A” („Randka 2” to link, „Test 2A” to bieżąca strona).
- Link „Wróć do randki 2” (ze strzałką w lewo jako ikoną), przed formularzem, prowadzi do karty testu (D-042).
- Banery: „**Wersja do testu.** Ta strona jest częścią ćwiczenia i może zawierać celowe błędy.” / „**Wersja poprawiona.** Tak powinno to działać.”
- Informacja: „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”
- Po formularzu: zwinięte „Co sprawdzić” (ta sama lista na obu wersjach, D-044) i „Co mówi czytnik ekranu” z odczytem tej wersji, z linią „Przybliżony odczyt, ujednolicony dla osób, które nie korzystają z czytnika ekranu na co dzień.” (D-036, D-061). Wiersze z „nie dotyczy” pomijamy.
- Tylko na wersji do testu, na dole jako pierwszy link (D-060): „Wróć do randki i oceń kandydatkę” (bez ikony), prowadzi do grupy „Twój werdykt” tego testu (D-042).
- Pod nim: „Zobacz wersję poprawioną” na wersji do testu, „Zobacz wersję do testu” na wersji poprawionej (D-040).

### 3.2 Formularz rezerwacji
- `h1` każdego dema: „Zarezerwuj nam stolik”
- Każde demo ma jedno pole (temat testu), przycisk **„Zarezerwuj”** i dwa regiony statusu (`role="status"`, obecne od załadowania strony i puste): komunikat o błędzie **pod polem** i komunikat o sukcesie **pod przyciskiem** (D-066).
- Komunikaty są **identyczne w obu wersjach** (test nie dotyczy komunikatów o błędach). Błędy tylko pod polem, sukces tylko pod przyciskiem:
  - pole wskazuje region błędu przez `aria-describedby` (po instrukcji, jeśli jest),
  - po „Zarezerwuj” z poprawną wartością: „Zarezerwowane: [wartość]” w regionie pod przyciskiem,
  - po „Zarezerwuj” z błędną albo pustą wartością: tekst z wiersza „Komunikat błędu” w tabeli danego testu pod polem, ogłoszony przez region pod polem; pole dostaje `aria-invalid="true"`; stary komunikat o sukcesie znika. Fokus zostaje na przycisku (nie przenosimy go na pole, bo komunikat byłby czytany dwa razy),
  - po wyjściu z pola z wpisaną, błędną wartością: `aria-invalid="true"` i ten sam komunikat pod polem, ogłoszony przez ten sam region. Puste pole po wyjściu nie dostaje błędu; błąd pustego pola pojawia się dopiero po „Zarezerwuj”,
  - gdy wartość staje się poprawna (już w trakcie wpisywania): bez `aria-invalid`, komunikat pod polem znika. Opróżnienie pola nie usuwa wyświetlonego błędu.

🔧 Notatka dla zespołu: w złych wersjach komunikat błędu ujawnia format dopiero po fakcie. To celowe, bo pokazuje różnicę między „powiedz wcześniej” (ta randka) a „podpowiedz po błędzie” (randka 9).

---

## 4. Test 2A: „Podaj mi datę”

**Cel:** pole o niestandardowym formacie bez żadnej informacji. Poziom: 🚩 czerwona flaga.

| Element | Wartość |
|---|---|
| Kontekst | „Pani Rezerwacja pyta o datę randki.” |
| Pole | etykieta **„Data rezerwacji”**, `type="text"`, `inputmode="text"` |

🔧 Notatka dla zespołu: `inputmode="text"` zamiast `numeric` (decyzja PO, 2026-12-01). Klawiatura numeryczna na telefonie zwykle nie ma kropki ani liter, więc nie dałoby się wpisać „12.12.2026” ani „27 listopada”.
| Poprawny format | DD.MM.RRRR, np. 12.12.2026 (dwie cyfry dnia, dwie miesiąca, cztery roku, kropki) |
| Komunikat błędu | „Wpisz dzień, miesiąc i rok, oddzielone kropkami (DD.MM.RRRR), np. 12.12.2026.” |

### 4.1 Zła wersja (`/demo/02/2a`)
- **Błąd:** brak jakiejkolwiek informacji o formacie: bez instrukcji, przykładu i placeholdera.

### 4.2 Dobra wersja (`/demo/02/2a-fixed`)
- Pod etykietą, nad polem, instrukcja powiązana przez `aria-describedby`: **„Wpisz dzień, miesiąc i rok, oddzielone kropkami (DD.MM.RRRR), np. 12.12.2026.”**

🔧 Notatka dla zespołu: format opisany słowami, a zapis symbolami jako uzupełnienie (po testach PO, 2026-12-02). Instrukcja i komunikat błędu mają ten sam tekst.

### 4.3 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Zanim cokolwiek wpiszesz: czy wiesz, w jakim formacie podać datę?
   2. Kliknij pole, wpisz „27 listopada” i kliknij „Zarezerwuj”. Zanotuj, kiedy dowiadujesz się o formacie.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola „Data rezerwacji”, wpisz „27 listopada”, przejdź do „Zarezerwuj” i naciśnij Enter.
   2. Zanotuj, czy przed wpisaniem było widać, jakiego formatu oczekuje pole.
3. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem do pola „Data rezerwacji”. Zanotuj, czy czytnik odczytuje informację o formacie razem z etykietą.
   2. Wpisz „27 listopada” i aktywuj „Zarezerwuj”. Zanotuj, co ogłasza czytnik i kiedy dowiadujesz się o formacie.
4. **Czytnik ekranu: telefon:**
   1. Przejdź do pola „Data rezerwacji”. Zanotuj, czy czytnik odczytuje informację o formacie razem z etykietą.
   2. Wpisz „27 listopada” i aktywuj „Zarezerwuj”. Zanotuj, co ogłasza czytnik i kiedy dowiadujesz się o formacie.

### 4.4 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wejście w pole | | |
| NVDA i TalkBack | Data rezerwacji, pole edycji | nie dotyczy |
| NVDA | nie dotyczy | Data rezerwacji, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DD kropka MM kropka RRRR, na przykład 12 grudnia 2026 roku |
| VoiceOver | Data rezerwacji, edycja tekstu. | Data rezerwacji, edycja tekstu. Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 12 grudnia 2026 roku |
| TalkBack | nie dotyczy | Data rezerwacji, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 12 grudnia 2026 roku |
| (na końcu, dla wszystkich czytników) | Format poznajesz dopiero z komunikatu błędu. | nie dotyczy |

🔧 Notatka dla zespołu: układ jak na stronie (D-068): wiersz sytuacji, pod nim czytniki tylko z nazwą (NVDA, VoiceOver, TalkBack), na końcu komentarz dla wszystkich czytników w tym samym polu.

🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-02), słowo w słowo (D-063). Czytniki grupują się inaczej w obu wersjach, stąd „nie dotyczy”.

### 4.5 Werdykt
- 🚩 **Czerwona flaga:** brakuje jakiejkolwiek informacji o formacie, więc nie da się zgadnąć, czego oczekuje pole.

**Komentarz Ally:** „»Przecież to oczywiste« to najgorsza odpowiedź na randce. Format, który zna tylko jedna strona, nie jest oczywisty.”

**Ramka „Z życia audytora”** (w „Werdykt swatki Ally”, po komentarzu): „Format zapisany samymi symbolami, np. DD.MM.RRRR, czytnik ekranu może przeczytać niezrozumiale. VoiceOver i TalkBack pomijają kropki i czytają »DDMMRRRR«, a wszystkie trzy czytniki czytają przykład »12.12.2026« jako »12 grudnia 2026 roku«. Dlatego format najlepiej opisać słowami, a zapis symbolami dodać jako uzupełnienie.”

### 4.6 Kryteria akceptacji testu
- [ ] Walidacja i komunikat błędu identyczne w obu wersjach.
- [ ] Dobra wersja: instrukcja widoczna przed wpisaniem i powiązana z polem.

---

## 5. Test 2B: „Mignęło i zniknęło”

**Cel:** wymagania przekazane tylko w placeholderze. Poziom: 🟡 żółta flaga.

| Element | Wartość |
|---|---|
| Kontekst | „Pani Rezerwacja potrzebuje numeru, żeby potwierdzić rezerwację SMS-em.” |
| Pole | etykieta **„Telefon do potwierdzenia”**, `type="tel"`, `autocomplete="tel-national"` |
| Poprawny format | dokładnie 9 cyfr, bez spacji i bez +48 |
| Komunikat błędu | „Numer musi mieć 9 cyfr, bez spacji i bez +48.” |

### 5.1 Zła wersja (`/demo/02/2b`)
- **Błąd:** wymaganie jest **tylko w placeholderze**: „9 cyfr, bez spacji, bez +48”. Etykieta jest (to nie randka 1), ale instrukcji poza placeholderem nie ma. Kolor placeholdera domyślny.

### 5.2 Dobra wersja (`/demo/02/2b-fixed`)
- Instrukcja pod etykietą, powiązana przez `aria-describedby`: **„9 cyfr, bez spacji i bez +48, np. 600100200”**. Bez placeholdera.

### 5.3 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. Sprawdź kontrast tekstu wymagań w pustym polu (np. w DevTools albo [narzędziem do kontrastu](/tools#kontrast)).
2. **Mysz:**
   1. Kliknij pole i zacznij wpisywać numer ze spacjami („600 100 200”). Czy po pierwszej cyfrze nadal widzisz wymagania?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola i wpisz pierwszą cyfrę. Zanotuj, czy wymagania są nadal widoczne.
4. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem do pustego pola. Zanotuj, co ogłasza czytnik.
   2. Wpisz pierwszą cyfrę numeru „600 100 200”, wyjdź z pola i wróć do niego. Zanotuj, czy czytnik ogłasza wymagania w obu przypadkach.
5. **Czytnik ekranu: telefon:**
   1. Przejdź do pustego pola. Zanotuj, co ogłasza czytnik.
   2. Wpisz pierwszą cyfrę numeru „600 100 200”, przejdź do innego elementu i wróć do pola. Zanotuj, czy czytnik ogłasza wymagania w obu przypadkach.

### 5.4 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Puste pole | | |
| NVDA i TalkBack | Telefon do potwierdzenia, pole edycji, 9 cyfr, bez spacji, bez +48 | Telefon do potwierdzenia, pole edycji. 9 cyfr, bez spacji i bez +48, np. 600100200 |
| VoiceOver | Telefon do potwierdzenia, 9 cyfr, bez spacji, bez +48, telefon | Telefon do potwierdzenia, 9 cyfr, bez spacji i bez +48, np. 600100200, telefon |
| Po wpisaniu pierwszej cyfry | Wymaganie znika z ekranu i z odczytu części czytników. Tylko TalkBack czyta podpowiedź z placeholdera także przy wpisanej wartości. | Instrukcja zostaje na ekranie i w odczycie. |

🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-02), słowo w słowo (D-063).

### 5.5 Werdykt
- 🟡 **Żółta flaga:** informacja o formacie jest, ale znika w trakcie wpisywania i ma słaby kontrast, więc łatwo ją przeoczyć albo zapomnieć.

**Komentarz Ally:** „Podpowiedź, która znika przy pierwszej cyfrze, jest jak szept w hałaśliwej restauracji. Intencje dobre, ale nic z nich nie dotarło.”

🔧 Notatka dla zespołu: przypisanie 🟡 żółtej flagi wynika z opisu „Brakuje informacji dotyczących wymaganego formatu… Brakuje instrukcji”. Informacja jest częściowo, więc to nie 🚩 czerwona flaga.

### 5.6 Kryteria akceptacji testu
- [ ] Zła wersja: etykieta obecna, wymaganie tylko w `placeholder`.
- [ ] Walidacja i komunikat identyczne w obu wersjach.

---

## 6. Test 2C: „Na samym dole strony”

**Cel:** instrukcja jest, ale daleko od pola. Poziom: 💬 do przegadania.

| Element | Wartość |
|---|---|
| Kontekst | „Pani Rezerwacja pyta, dla ilu osób rezerwować.” |
| Pole | etykieta **„Liczba osób”**, `type="text"`, `inputmode="numeric"` |
| Zasada | od 1 do 6 osób. Większe grupy rezerwują telefonicznie |
| Komunikat błędu | „Online rezerwujemy stoliki dla 1–6 osób. Większą grupę zarezerwuj telefonicznie.” |

### 6.1 Zła wersja (`/demo/02/2c`)
- **Błąd:** zasada jest tylko w stopce strony, pod sekcją „Regulamin rezerwacji” (`h2`), po kilku akapitach innego tekstu regulaminu (3 krótkie akapity wypełniacza, np. o godzinach otwarcia i odwoływaniu rezerwacji): „Rezerwacje online przyjmujemy dla 1–6 osób. Większe grupy prosimy o kontakt telefoniczny.”
- Treść regulaminu (w tej kolejności, zaakceptowana przez PO 2026-12-01):
  1. „Restauracja jest otwarta od wtorku do niedzieli, w godzinach 12:00–22:00.”
  2. „Rezerwację możesz odwołać bez opłat najpóźniej 24 godziny przed jej terminem.”
  3. „Stolik czeka na Was 15 minut od godziny rezerwacji.”
  4. „Rezerwacje online przyjmujemy dla 1–6 osób. Większe grupy prosimy o kontakt telefoniczny.”
- Przy polu brak instrukcji.

### 6.2 Dobra wersja (`/demo/02/2c-fixed`)
- Ta sama stopka z regulaminem **i** instrukcja przy polu, powiązana przez `aria-describedby`: **„Od 1 do 6 osób. Większą grupę zarezerwuj telefonicznie.”**

🔧 Notatka dla zespołu: „stopka strony” to sekcja regulaminu na końcu treści dema, po formularzu i przed „Co mówi czytnik ekranu” (od D-104 „Co sprawdzić” stoi nad kontekstem), a nie wspólna stopka serwisu.

### 6.3 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Kliknij pole „Liczba osób”, wpisz „8” i kliknij „Zarezerwuj”.
   2. Poszukaj zasady dotyczącej liczby osób. Gdzie jest na stronie?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola, wpisz „8” i naciśnij Enter na „Zarezerwuj”.
   2. Zanotuj, czy zasadę było widać przy polu, przed wpisaniem liczby.
3. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem do pola „Liczba osób”. Zanotuj, czy zasada jest odczytywana razem z nim.
   2. Wpisz „8” i aktywuj „Zarezerwuj”. Zanotuj, co ogłasza czytnik.
4. **Czytnik ekranu: telefon:**
   1. Przejdź do pola „Liczba osób”. Zanotuj, czy zasada jest odczytywana razem z nim.
   2. Wpisz „8” i aktywuj „Zarezerwuj”. Zanotuj, co ogłasza czytnik.

### 6.4 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wejście w pole | | |
| NVDA i TalkBack | Liczba osób, pole edycji | Liczba osób, pole edycji. Od 1 do 6 osób. Większą grupę zarezerwuj telefonicznie. |
| VoiceOver | Liczba osób, edycja tekstu | Liczba osób. Od 1 do 6 osób. Większą grupę zarezerwuj telefonicznie. Edycja tekstu |
| (na końcu, dla wszystkich czytników) | Zasadę zna tylko ktoś, kto przeczytał regulamin na dole strony. Informacja przy polu jest ogłaszana dopiero po wpisaniu błędnej wartości. | nie dotyczy |

🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-02), słowo w słowo (D-063).

### 6.5 Werdykt
- 💬 **Do przegadania:** informacja jest podana, ale trudno ją znaleźć, bo jest daleko od pola.

**Komentarz Ally:** „Zasady schowane w regulaminie na dole strony to jak warunki randki wspomniane dopiero przy deserze. Lepiej powiedzieć je od razu.”

### 6.6 Kryteria akceptacji testu
- [ ] Regulamin w stopce identyczny w obu wersjach.
- [ ] Dobra wersja: dodatkowa instrukcja przy polu.

---

## 7. Po pilocie: do uzupełnienia

- [x] odczyty 2A po teście nowej instrukcji (słownie), dla 3 zestawów,
- [x] odczyty 2B i 2C z testów PO (2026-12-02),
- [x] jak każdy zestaw odczytuje placeholder w 2B, gdy pole ma etykietę (patrz 5.4),
- [ ] czy TalkBack odczytuje instrukcję z `aria-describedby` od razu, czy po pauzie.
