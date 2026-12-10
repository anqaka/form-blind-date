# Scenariusz: Randka 1, „Nie przedstawił się”

Status: **PACZKA A, zbudowana i scalona z `main`** (pull request #1, 2026-12-02) · Odczyty: **z testów PO, ujednolicone** (1A–1C, 1E dobra; D-061)
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-050, D-052, D-053, D-055, D-056, D-057, D-058, D-059, D-060, D-061, D-062 · Poprawki wytycznych: P-10 (przyjęta, D-053), P-14 (przyjęta, D-062)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Słowa angielskie (D-057):** ghosting, DevTools, VoiceOver, TalkBack, WAVE, axe DevTools, ARC Toolkit i tytuł „Labeling Controls” mają na stronie `lang="en"`.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 1 |
| Adres strony randki | `/dates/01` |
| Tytuł | Nie przedstawił się |
| Kandydat | Pan Kontakt |
| Kontekst | Pan Kontakt prosi o wiadomość (formularz kontaktowy) |
| Obszar wytycznych | Etykieta obecna |
| KS | 1.3.1 Informacje i relacje (A), 3.3.2 Etykiety lub instrukcje (A), 4.1.2 Nazwa, rola, wartość (A) |
| Narzędzia | skanery dostępności, drzewo dostępności w DevTools, narzędzie do kontrastu, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome (D-021, D-047) |
| Liczba mikro-scen | 5 testów (1A–1E), każdy jako para: wersja do testu i wersja poprawiona |

🔧 Notatka dla zespołu: to pierwsza randka, więc działa jak wprowadzenie. Testy są proste, a ton łagodniejszy. Granica z randką 4 („Catfishing”): tutaj sprawdzamy, **czy etykieta istnieje i jest widoczna**. Randka 4 sprawdza, **czy widoczna etykieta jest poprawnie powiązana w kodzie**.

---

## 2. Treść strony randki (`/dates/01`)

### 2.1 Kandydat w skrócie
- **Kandydat:** Pan Kontakt
- **Kontekst:** formularz kontaktowy („Napisz do mnie”)
- **Obszar:** Etykieta obecna
- **Kryteria sukcesu:** 1.3.1 Informacje i relacje (A), 3.3.2 Etykiety lub instrukcje (A), 4.1.2 Nazwa, rola, wartość (A)

### 2.2 Scena

> Siadasz przy stoliku. Pan Kontakt uśmiecha się szeroko, ale nie mówi, jak ma na imię. Zamiast niego przedstawia się jego kolega, Placeholder: „Wpisz e-mail”. Gdy tylko otwierasz usta, Placeholder znika bez słowa i bez pożegnania. Po pięciu minutach nie pamiętasz, czy rozmawiacie o e-mailu, czy o numerze telefonu.
>
> Pan Kontakt pyta jeszcze, jak wolisz się z nim kontaktować, i pokazuje trzy kółka. Zero podpisów. Potem pyta: „To kiedy?”, ale nie mówi, o co pyta. A na koniec wszędzie stawia gwiazdki i nie tłumaczy, co znaczą.

**Ally:** „Pierwsza zasada randek i formularzy: przedstaw się. Wyraźnie, z imienia i tak, żeby nie zniknąć po pierwszym słowie”.

### 2.3 A w formularzu to znaczy…

Każde pole formularza (pole tekstowe, lista, obszar tekstowy, pole wyboru, przycisk opcji, kontrolka niestandardowa) musi mieć **widoczną etykietę**, umieszczoną blisko pola, zwykle nad nim lub po lewej. Etykieta nie może znikać podczas wpisywania, więc **placeholder nie zastępuje etykiety**. Każda opcja do wyboru musi mieć swój podpis, a grupa opcji musi mieć widoczne pytanie. Jeśli formularz oznacza pola obowiązkowe gwiazdką, na początku formularza musi być wyjaśnienie, co ona znaczy.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 1A: Jak masz na imię?” (tak samo 1B–1E). Pytanie: „Twój werdykt: test 1A” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty, pod „Werdykt swatki Ally”) |
|---|---|---|---|---|
| 1A | Jak masz na imię? | Pola bez żadnej etykiety. | `/demo/01/1a` | `/demo/01/1a-fixed` |
| 1B | Placeholder znika | Placeholder w roli etykiety. | `/demo/01/1b` | `/demo/01/1b-fixed` |
| 1C | Trzy kółka | Przyciski opcji bez podpisów. | `/demo/01/1c` | `/demo/01/1c-fixed` |
| 1D | „To kiedy?” | Grupa opcji bez pytania. | `/demo/01/1d` | `/demo/01/1d-fixed` |
| 1E | Tajemnicze gwiazdki | Gwiazdki bez wyjaśnienia. | `/demo/01/1e` | `/demo/01/1e-fixed` |

### 2.5 Jak sprawdzić?

**Narzędzia:** skanery dostępności, drzewo dostępności w DevTools, narzędzie do kontrastu, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048). Przy „skanery dostępności” przycisk „?” z podpowiedzią (D-055), tekst w 2.5.1.

#### 2.5.1 Podpowiedź „skaner dostępności” (D-055)

Przycisk „?” o nazwie „Co to jest skaner dostępności?” po słowach „skaner dostępności” / „skanery dostępności” (strona randki, linia „Narzędzia”; testy 1A–1D, „Co sprawdzić”). Tekst podpowiedzi:

> Narzędzia automatyczne sprawdzające dostępność. Nie podajemy tutaj konkretnego narzędzia, ponieważ wszystkie działają podobnie. Użyj tego, które lubisz najbardziej, może być w formie wtyczki do przeglądarki, np. axe DevTools, ARC Toolkit, WAVE itd. Jeśli nie wiesz, czego użyć, sprawdź link „Narzędzia” w stopce.

1. **Czy etykieta jest widoczna?** Sprawdź wszystkie formularze na stronie. Każde pole, lista, obszar tekstowy i kontrolka niestandardowa ma wyraźnie widoczną etykietę, która:
   1. jest blisko pola i wyraźnie z nim związana (zwykle nad nim albo po lewej),
   2. nie znika po najechaniu kursorem ani podczas wpisywania.
2. **Placeholder:** placeholder nie zastępuje etykiety. Znika po wpisaniu danych, często ma za słaby kontrast i nie wszystkie czytniki odczytują go niezawodnie.
3. **Opcje do wyboru:** w przyciskach opcji, polach wyboru i listach każda opcja ma podpis, który mówi dokładnie, co się wybiera.
4. **Czytnik ekranu:** przechodź przez formularz pole po polu (na komputerze Tabem). Każde pole musi zostać odczytane razem z etykietą. Pole bez etykiety czytnik przedstawi tylko typem, np. „pole edycji”.
5. **Grupy:** każda grupa pól (np. przyciski opcji) ma widoczną nazwę grupy. Grupa w `fieldset` ma `legend` albo nazwę przez `aria-label` lub `aria-labelledby`.
6. **Pola obowiązkowe:** jeśli są oznaczone gwiazdką, na początku formularza jest wyjaśnienie („* oznacza pole obowiązkowe”).

### 2.6 Werdykt Ally (ogólny)

- 🚩 **Czerwona flaga:** pole nie ma etykiety, opcja do wyboru nie ma etykiety, etykieta nie jest widoczna albo jako etykieta służy placeholder.
- 🟡 **Żółta flaga:** brak nazwy grupy odpowiednio do niej przypiętej przy przyciskach opcji i polach wyboru, brak wytłumaczenia oznaczenia pól obowiązkowych.
- 💬 **Do przegadania:** nie ma tu co przegadywać, albo istnieje etykieta, albo nie. Błędy marginalne raczej nie występują w przypadku obszaru „Etykieta obecna”.

🔧 Notatka dla zespołu: żółta flaga to przyjęte poprawki P-10 (D-053, gwiazdki, zgodnie z randką 4: „brakuje informacji o polach obowiązkowych” = Znaczący) i P-14 (D-062, nazwa grupy). Bez dopisku „(do weryfikacji)” i bez zdania pod flagami (D-062).

### 2.7 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 1.3.1 Informacje i relacje (A):** https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
- **KS 3.3.2 Etykiety lub instrukcje (A):** https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
- **KS 4.1.2 Nazwa, rola, wartość (A):** https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
- **Techniki:**
  - H44: element `label` powiązany z kontrolką formularza
  - ARIA9: `aria-labelledby` łączący etykietę z kilku fragmentów tekstu
  - H71: `fieldset` i `legend` dla grup kontrolek
  - G162: położenie etykiet, które ułatwia rozpoznanie relacji z polem
- **Więcej:** https://www.w3.org/WAI/tutorials/forms/labels/
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
- Tytuł strony (`<title>`), nigdy nie zdradza odpowiedzi: „Test 1A: Jak masz na imię? · Wersja do testu · Randka w ciemno z formularzem”, na wersji poprawionej „… · Wersja poprawiona · …” (z numerem i tytułem danego testu).
- Nagłówek `h1`: jak w opisie danego testu, bo jest częścią dema i jego odczytu.
- Okruszki nad `h1`: „Randka 1 › Test 1A”. „Randka 1” to link do strony randki, „Test 1A” to bieżąca strona (bez linku).
- Link „Wróć do randki 1” (ze strzałką w lewo jako ikoną), przed formularzem, prowadzi do karty testu na stronie randki (D-042).
- Baner wersji do testu: „**Wersja do testu.** Ta strona jest częścią ćwiczenia i może zawierać celowe błędy.”
- Baner wersji poprawionej: „**Wersja poprawiona.** Tak powinno to działać.”
- Informacja: „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”
- Po formularzu: zwinięta sekcja „Co sprawdzić” z krokami testera (ta sama lista na obu wersjach, D-044) i zwinięta sekcja „Co mówi czytnik ekranu” z odczytem tej wersji (D-036).
- Odczyty: wersja do testu pokazuje tylko kolumnę „Zła wersja”, wersja poprawiona tylko kolumnę „Dobra wersja”, bez tych nazw. Pod nagłówkiem sekcji linia „Przybliżony odczyt. Służy jako informacja dla osób, które nie korzystają z czytnika ekranu na co dzień, a nie jako dokumentacja poszczególnych czytników. Może się różnić w zależności od czytnika, przeglądarki i systemu.” (D-061, D-063). Wiersze z „nie dotyczy” pomijamy. Gdy czytniki mówią to samo, sam tekst; gdy się różnią, jedno pole na sytuację z wierszami czytników z samą nazwą („NVDA”, „VoiceOver”, „TalkBack”), bez dopisku „(Twoja platforma)” (D-058, D-068).
- Tylko na wersji do testu, na dole jako pierwszy link (D-060): „Wróć do randki i oceń kandydata” (bez ikony), prowadzi do grupy „Twój werdykt” tego testu (D-042).
- Pod nim link do drugiej wersji (D-040): „Zobacz wersję poprawioną” (ikona zaznaczenia w kółku) na wersji do testu, „Zobacz wersję do testu” (ikona lupy) na wersji poprawionej.

### 3.2 Formularz „Napisz do mnie” (1A, 1B, 1E)

| Pole | Etykieta | Typ | Atrybuty |
|---|---|---|---|
| imię | Twoje imię | text | `autocomplete="given-name"` |
| e-mail | Twój e-mail | email | `autocomplete="email"` |
| wiadomość | Wiadomość | textarea | 4 wiersze |

Przycisk: **„Wyślij wiadomość”**. Po wysłaniu (przechwyconym w JS) region statusu (obecny od załadowania strony): **„Wiadomość wysłana. Pan Kontakt odpisze… kiedyś.”** We wszystkich wersjach identycznie. Fokus zostaje na przycisku.

### 3.3 Opcje kontaktu (1C)
Grupa **„Jak wolisz się kontaktować?”**: Telefon · E-mail · SMS. Ikony (dekoracyjne, `aria-hidden="true"`): słuchawka, koperta, dymek.

### 3.4 Pory spotkania (1D)
Opcje: Rano · Po południu · Wieczorem. Pytanie: **„Kiedy możemy się spotkać?”**

---

## 4. Test 1A: „Jak masz na imię?”

**Cel:** pole bez żadnej etykiety, ani widocznej, ani w kodzie.

### 4.1 Wspólne elementy
- `h1`: „Napisz do Pana Kontakta”
- Kontekst (obie wersje): „Pan Kontakt prosi o wiadomość.”
- Formularz z 3.2.
- Wysłanie **pustego** formularza (wszystkie pola puste po przycięciu spacji), w obu wersjach identycznie: region statusu pokazuje **„Pusto? Napisz choć kilka słów.”** zamiast „Wiadomość wysłana…”. Fokus zostaje na przycisku. Formularz z dowolnym wpisem: „Wiadomość wysłana…” jak wszędzie. Bez walidacji pól.

> 🔧 Notatka dla zespołu: wcześniej wersja do testu miała inny kontekst („…Spróbuj zgadnąć, czego od Ciebie chce.”). Para bliźniaków ma identyczną treść, więc obie wersje dostały ten sam, neutralny kontekst. Zaakceptowane przez PO (2026-11-30).

> 🔧 Notatka dla zespołu: wcześniej komunikat o pustym formularzu („Pusto? Trudno pisać, gdy nikt się nie przedstawił.”) był tylko w wersji do testu, a wersja poprawiona mówiła „Wiadomość wysłana…”. To była druga różnica między bliźniakami, więc obie wersje dostały ten sam komunikat. Zmienione na prośbę PO (2026-12-01).

### 4.2 Zła wersja (`/demo/01/1a`)
- **Błąd:** trzy pola **bez etykiet**: brak `label`, `aria-label`, `aria-labelledby`, `title` i `placeholder`. Wizualnie trzy puste ramki jedna pod drugą.

### 4.3 Dobra wersja (`/demo/01/1a-fixed`)
- Widoczne etykiety z 3.2 nad polami, powiązane przez `<label for>`.

### 4.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W DevTools (panel Accessibility) sprawdź „Nazwę” każdego pola.
   2. Uruchom skaner dostępności (z podpowiedzią, 2.5.1) i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet.
2. **Mysz:**
   1. Spójrz na formularz. Czy wiesz, co wpisać w każde pole?
   2. Kliknij w każde pole po kolei i zanotuj, czy coś mówi Ci, czego dotyczy.
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez wszystkie pola.
   2. Przy każdym polu zanotuj, czy widać, czego dotyczy.
4. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem przez pola. Zanotuj, co ogłasza czytnik przy każdym z nich.
5. **Czytnik ekranu: telefon:**
   1. Przejdź kolejno przez pola. Zanotuj, co ogłasza czytnik przy każdym z nich.

### 4.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Przejście przez pola | | |
| NVDA | „Pole edycji, pusta” dwa razy, potem „Pole edycji wielowierszowe, pusta” | „Twoje imię, pole edycji, pusta”, „Twój e-mail, pole edycji, pusta”, „Wiadomość, pole edycji wielowierszowe, pusta” |
| VoiceOver | „Edycja tekstu, puste”, „email, puste”, „Obszar wprowadzania tekstu, puste” | „Twoje imię, edycja tekstu, puste”, „Twój e-mail, email, puste”, „Wiadomość, obszar wprowadzania tekstu, puste” |
| TalkBack | „Pole edycji” trzy razy | „Twoje imię, pole edycji”, „Twój e-mail, pole edycji”, „Wiadomość, pole edycji” |

🔧 Notatka dla zespołu: odczyty wersji poprawionej 1A dla trzech czytników zaproponowane na podstawie odczytów wersji do testu i zaakceptowane przez PO (2026-12-03); wcześniej jeden wiersz dla wszystkich: „Twoje imię, pole edycji”, „Twój e-mail, pole edycji”, „Wiadomość, pole edycji, wielowierszowe”.

🔧 Notatka dla zespołu: układ jak na stronie (D-068): wiersz sytuacji, pod nim czytniki tylko z nazwą (NVDA, VoiceOver, TalkBack), na końcu komentarz dla wszystkich czytników w tym samym polu.

> 🔧 Notatka dla zespołu: odczyty wersji do testu z testów PO (2026-12-02), słowo w słowo (D-063); wersja poprawiona: patrz notatka wyżej.

> 🔧 Notatka dla zespołu: oczekiwany wynik narzędzi (nie trafia do „Co mówi czytnik ekranu”, D-055): wersja do testu: „Nazwa” w drzewie dostępności jest pusta, skaner zgłasza błąd „Elementy formularza muszą mieć etykiety”. Wersja poprawiona: „Nazwa” każdego pola to tekst etykiety, skaner nie zgłasza błędu.

### 4.6 Werdykt
- 🚩 **Czerwona flaga:** pole wprowadzania danych nie ma etykiety.

**Komentarz Ally:** „Rozmowa z kimś, kto się nie przedstawił, to zgadywanka. Trudno umówić się na drugą randkę z »polem edycji«.”

### 4.7 Kryteria akceptacji testu
- [ ] Zła wersja: pola nie mają żadnej nazwy dostępnej (sprawdzić w DevTools).
- [ ] Dobra wersja: widoczne etykiety powiązane z polami.
- [ ] Obie wersje poza tym identyczne (kontekst, przycisk, komunikat).

---

## 5. Test 1B: „Placeholder znika”

**Cel:** placeholder jako jedyna etykieta.

### 5.1 Wspólne elementy
- `h1`: „Napisz do Pana Kontakta”
- Kontekst: „Pan Kontakt przysłał kolegę, Placeholdera, żeby się za niego przedstawił.”

> 🔧 Notatka dla zespołu: „placeholder” (także postać Placeholder) to słowo w polszczyźnie, odmienia się i nie ma `lang="en"` (D-057).
- Formularz z 3.2.

### 5.2 Zła wersja (`/demo/01/1b`)
- **Błąd:** brak `label`. Każde pole ma tylko `placeholder` o treści etykiety: „Twoje imię”, „Twój e-mail”, „Wiadomość”.
- Kolor placeholdera: domyślny przeglądarki (bez podnoszenia kontrastu), bo tak zwykle wygląda w praktyce.

### 5.3 Dobra wersja (`/demo/01/1b-fixed`)
- Widoczne etykiety nad polami (jak 1A dobra), bez placeholderów.

### 5.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. Sprawdź kontrast tekstu w pustym polu (np. w DevTools albo [narzędziem do kontrastu](/tools#kontrast)).
   2. W DevTools (panel Accessibility) sprawdź „Nazwę” każdego pola.
   3. Uruchom skaner dostępności (z podpowiedzią, 2.5.1) i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet.
2. **Mysz:**
   1. Kliknij pole „Twoje imię”, wpisz coś i kliknij następne pole. Wróć wzrokiem: czy wiesz, co to było za pole?
   2. Wypełnij wszystkie pola, a potem sprawdź, czy da się poznać przeznaczenie każdego z nich.
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pierwszego pola, wpisz coś i przejdź Tabem dalej.
   2. Wypełnij wszystkie pola i zanotuj, czy nadal widać, czego dotyczy każde z nich.
4. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem do pola „Twoje imię”. Zanotuj, co ogłasza czytnik.
   2. Wpisz coś, przejdź Tabem do następnego pola i wróć do „Twoje imię”. Zanotuj, co ogłasza czytnik.
   3. Wypełnij wszystkie pola i przejdź przez nie jeszcze raz. Zanotuj, czy przy każdym czytnik ogłasza, czego dotyczy.
   4. Niezależnie od tego, co ogłasza czytnik, zweryfikuj wizualnie: czy przy wypełnionym polu widać, czego dotyczy?
5. **Czytnik ekranu: telefon:**
   1. Przejdź do pola „Twoje imię”. Zanotuj, co ogłasza czytnik.
   2. Wpisz coś, przejdź do następnego pola i wróć do „Twoje imię”. Zanotuj, co ogłasza czytnik.
   3. Wypełnij wszystkie pola i przejdź przez nie jeszcze raz. Zanotuj, czy przy każdym czytnik ogłasza, czego dotyczy.
   4. Niezależnie od tego, co ogłasza czytnik, zweryfikuj wizualnie: czy przy wypełnionym polu widać, czego dotyczy?

### 5.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Puste pole | | |
| NVDA | „Twoje imię, pole edycji, pusta” | nie dotyczy |
| NVDA i TalkBack | nie dotyczy | „Twoje imię, pole edycji” |
| VoiceOver | „Twoje imię, edycja tekstu, puste” | „Twoje imię, edycja tekstu” |
| TalkBack | „Twoje imię, pole edycji, wykryto tekst Twoje imię” | nie dotyczy |

🔧 Notatka dla zespołu: odczyty 1B z testów PO (2026-12-03), słowo w słowo (D-063). Czytniki grupują się inaczej w obu wersjach, stąd „nie dotyczy”.

> 🔧 Notatka dla zespołu: wszystkie trzy czytniki czytają placeholder jako nazwę pola. Wiersz „Wypełnione pole” usunięty (2026-12-01, D-061), bo opisywał ekran, a nie czytnik. Nagłówki czytników według D-068.

🔧 Notatka dla zespołu: przeglądarki Chromium zwykle używają placeholdera jako nazwy zastępczej, więc czytnik może „brzmieć dobrze”. Lekcja dla testera: **ten błąd łatwo przeoczyć, testując tylko czytnikiem**. Trzeba też patrzeć. Stąd ramka przy werdykcie (5.6).

### 5.6 Werdykt
- 🚩 **Czerwona flaga:** jako etykieta używany jest placeholder.
- Ramka „Z życia audytora” przy werdykcie (w sekcji „Werdykt swatki Ally”): **„Czytnik może tu brzmieć poprawnie, bo przeglądarka użyje placeholdera jako nazwy. Dlatego ten błąd łatwo przeoczyć, testując tylko ze słuchu. Patrz też na ekran.”**

**Komentarz Ally:** „Placeholder zniknął przy pierwszym słowie. Ghosting w formularzach boli tak samo jak na randkach.”

### 5.7 Kryteria akceptacji testu
- [ ] Zła wersja: tylko `placeholder`, brak innych źródeł nazwy.
- [ ] Ramka przy werdykcie obecna.

---

## 6. Test 1C: „Trzy kółka”

**Cel:** przyciski opcji bez podpisów.

### 6.1 Wspólne elementy
- `h1`: „Jak wolisz się kontaktować?”
- Kontekst: „Pan Kontakt pyta, jak się z Tobą kontaktować, i pokazuje trzy kółka.”
- `fieldset` z `legend` **„Jak wolisz się kontaktować?”** (w obu wersjach, bo grupa to temat 1D).
- Trzy przyciski opcji z 3.3, przycisk **„Zapisz”**, region statusu (obecny od załadowania strony): „Zapisano: [opcja]” (dobra) / „Zapisano: opcja [numer]” (zła, bo opcja nie ma nazwy). Fokus zostaje na przycisku. Bez wybranej opcji (obie wersje): **„Najpierw wybierz opcję.”**

### 6.2 Zła wersja (`/demo/01/1c`)
- **Błąd:** opcje **bez tekstu**. Przy każdym kółku tylko ikona (`aria-hidden="true"`), brak `label` i jakiejkolwiek nazwy.

### 6.3 Dobra wersja (`/demo/01/1c-fixed`)
- Każda opcja ma `label` z tekstem („Telefon”, „E-mail”, „SMS”) i ikonę obok (dekoracyjną).

### 6.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W DevTools (panel Accessibility) sprawdź nazwę każdej opcji.
   2. Uruchom skaner dostępności (z podpowiedzią, 2.5.1) i sprawdź, czy zgłasza błędy dotyczące opcji i ich etykiet.
2. **Mysz:**
   1. Spójrz na opcje. Czy wiesz, co oznacza każda z nich? Czy bez ikon też byłoby to jasne?
   2. Kliknij jedną opcję i „Zapisz”. Zanotuj, co pokazuje komunikat.
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do grupy i poruszaj się strzałkami między opcjami.
   2. Zanotuj, czy przy każdej opcji widać, co się wybiera.
4. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem do grupy opcji i przeglądaj opcje. Zanotuj, co ogłasza czytnik przy każdej opcji.
   2. Wybierz jedną opcję i aktywuj „Zapisz”. Zanotuj, co ogłasza czytnik.
5. **Czytnik ekranu: telefon:**
   1. Przejdź kolejno przez opcje. Zanotuj, co ogłasza czytnik przy każdej z nich.
   2. Wybierz jedną opcję i aktywuj „Zapisz”. Zanotuj, co ogłasza czytnik.

### 6.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| NVDA | „Jak wolisz się kontaktować?, grupa, przycisk opcji, nieoznaczony, 1 z 3, przycisk opcji, oznaczony, 2 z 3…” | „Jak wolisz się kontaktować?, grupa, Telefon, przycisk opcji, nieoznaczony, 1 z 3, E-mail, przycisk opcji, oznaczony, 2 z 3…” |
| VoiceOver | „Przycisk opcji, 1 z 3, Jak wolisz się kontaktować?, grupa, zaznaczone, przycisk opcji, 2 z 3…” | „Telefon, przycisk opcji, 1 z 3, Jak wolisz się kontaktować?, grupa, E-mail, zaznaczone, przycisk opcji, 2 z 3…” |
| TalkBack | Niezaznaczono. W grupie opcji 1 z 3. Przycisk opcji. Jak wolisz się kontaktować? | Niezaznaczono. W grupie opcji 1 z 3. Telefon. Przycisk opcji. Jak wolisz się kontaktować? |

> 🔧 Notatka dla zespołu: prawdziwe odczyty z testów PO (2026-12-01; TalkBack 2026-12-03), słowa bez zmian („nieoznaczony”, „oznaczony”, „zaznaczone”). Pierwsza opcja nie jest wybrana, druga zostaje wybrana po przejściu strzałką. Brak wiersza TalkBack (do uzupełnienia, sekcja 9).

### 6.6 Werdykt
- 🚩 **Czerwona flaga:** opcja do wyboru nie ma etykiety.

**Komentarz Ally:** „Trzy kółka i zero słów. Czytania w myślach nie wymagamy nawet na piątej randce.”

### 6.7 Kryteria akceptacji testu
- [ ] Obie wersje mają identyczną grupę i `legend`.
- [ ] Zła wersja: opcje bez nazwy dostępnej, ikony ukryte przed czytnikiem.

---

## 7. Test 1D: „To kiedy?”

**Cel:** grupa opcji bez widocznego pytania i bez nazwy grupy.

### 7.1 Wspólne elementy
- `h1`: „Umówmy się”
- Kontekst (obie wersje): „Pan Kontakt rzuca: »To kiedy?«.”
- Trzy przyciski opcji z 3.4, **każda z podpisem**, przycisk „Zapisz”, region statusu (obecny od załadowania strony): „Zapisano: [opcja]”. Fokus zostaje na przycisku. Bez wybranej opcji (obie wersje): **„Najpierw wybierz opcję.”**

> 🔧 Notatka dla zespołu: wcześniej kontekst różnił się między wersjami (zła: „…Zgadnij, o co pyta.”, dobra: „Pan Kontakt pyta, kiedy możecie się spotkać.”). Kontekst dobrej wersji podawał brakujące pytanie, a para bliźniaków ma identyczną treść, więc obie wersje dostały ten sam, krótszy kontekst. Zaakceptowane przez PO (2026-11-30).

### 7.2 Zła wersja (`/demo/01/1d`)
- **Błąd:** brak widocznego pytania, brak `fieldset`/`legend` i brak `role="group"` z nazwą. Same trzy podpisane opcje.

### 7.3 Dobra wersja (`/demo/01/1d-fixed`)
- `fieldset` z widoczną `legend` **„Kiedy możemy się spotkać?”**

### 7.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W DevTools (panel Accessibility) sprawdź nazwę grupy opcji.
   2. Uruchom skaner dostępności (z podpowiedzią, 2.5.1) i sprawdź, czy zgłasza błędy dotyczące grupy opcji.
2. **Mysz:**
   1. Spójrz na opcje. Czy wiesz, czego dotyczy wybór („Rano” czego)?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pierwszej opcji i poruszaj się strzałkami.
   2. Zanotuj, czy widać pytanie, na które odpowiadasz.
4. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem do grupy opcji. Zanotuj, czy czytnik ogłasza nazwę grupy przed pierwszą opcją.
5. **Czytnik ekranu: telefon:**
   1. Przejdź do pierwszej opcji. Zanotuj, czy czytnik ogłasza nazwę grupy.

### 7.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wejście w grupę | „Rano, przycisk opcji, niezaznaczony, 1 z 3.” Bez nazwy grupy | „Kiedy możemy się spotkać?, grupa. Rano, przycisk opcji, niezaznaczony, 1 z 3.” |

### 7.6 Werdykt
- 🟡 **Żółta flaga:** grupa opcji nie ma nazwy w kodzie, a jedyną wskazówką na ekranie jest ogólnikowe „To kiedy?” nad opcjami. Opcje mają podpisy i działają, ale pytanie trzeba zgadywać z kontekstu.

**Komentarz Ally:** „»To kiedy?« bez pytania to jak zaproszenie bez daty i miejsca. Brzmi miło, ale nikt nie wie, na co się zgadza.”

🔧 Notatka dla zespołu: wcześniej 🚩 czerwona flaga. Teraz 🟡 żółta flaga według przyjętej poprawki P-14 (D-062). Przypadek, gdy pytanie **jest widoczne**, ale nie jest powiązane z grupą w kodzie, należy do randki 4 (test 4D, też 🟡 żółta flaga według wytycznych). Różnica: w 1D pytania brakuje wszystkim, a w 4D tylko osobom korzystającym z czytnika ekranu.

### 7.7 Kryteria akceptacji testu
- [ ] Opcje w obu wersjach identyczne i podpisane.
- [ ] Zła wersja: brak pytania i nazwy grupy.

---

## 8. Test 1E: „Tajemnicze gwiazdki”

**Cel:** oznaczenie pól obowiązkowych bez wyjaśnienia.

### 8.1 Wspólne elementy
- `h1`: „Napisz do Pana Kontakta”
- Kontekst: „Pan Kontakt wszędzie stawia gwiazdki. Ciekawe, co znaczą.”
- Formularz z 3.2. Pola „Twoje imię” i „Twój e-mail” są obowiązkowe: gwiazdka w etykiecie („Twoje imię *”) i atrybut `required` w obu wersjach. „Wiadomość” jest opcjonalna.
- Walidacja: natywna przeglądarki (`required`), identycznie w obu wersjach.

### 8.2 Zła wersja (`/demo/01/1e`)
- **Błąd:** brak wyjaśnienia, co oznacza gwiazdka.

### 8.3 Dobra wersja (`/demo/01/1e-fixed`)
- Nad formularzem, przed pierwszym polem: **„* oznacza pole obowiązkowe”**.

### 8.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Spójrz na formularz. Czy wiesz, które pola musisz wypełnić i skąd to wiesz?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem od początku strony do pierwszego pola. Zanotuj, czy po drodze widać wyjaśnienie gwiazdki.
3. **Czytnik ekranu: komputer:**
   1. Czytaj formularz po kolei od początku, element po elemencie, nie Tabem. Zanotuj, czy przed pierwszym polem pada wyjaśnienie gwiazdki i jak czytnik odczytuje „*”.
4. **Czytnik ekranu: telefon:**
   1. Przejdź po kolei przez elementy od początku formularza. Zanotuj, czy przed pierwszym polem pada wyjaśnienie gwiazdki i jak czytnik odczytuje „*”.

### 8.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Od początku formularza | „Twoje imię gwiazdka, pole edycji, wymagane”. Czytnik powie „wymagane”, ale osoba patrząca nie dostaje wyjaśnienia gwiazdki | „gwiazdka oznacza pole obowiązkowe”, potem „Twoje imię, gwiazdka, pole edycji, wymagane” |

> 🔧 Notatka dla zespołu: odczyt wersji poprawionej z testów PO (2026-12-01), ujednolicony (D-061).

### 8.6 Werdykt
- 🟡 **Żółta flaga:** brakuje informacji o tym, co oznacza oznaczenie pól obowiązkowych.

**Komentarz Ally:** „Gwiazdki są piękne na niebie. W formularzu bez wyjaśnienia tylko budzą niepokój.”

### 8.7 Kryteria akceptacji testu
- [ ] `required` i gwiazdki identyczne w obu wersjach.
- [ ] Dobra wersja: wyjaśnienie przed pierwszym polem, w kolejności czytania.

---

## 9. Po pilocie: do uzupełnienia

- [ ] zweryfikowane transkrypcje dla 3 zestawów,
- [ ] odczyt TalkBack w 1C (obie wersje),
- [ ] jak każdy zestaw odczytuje placeholder w 1B (jako nazwę, opis, czy wcale),
- [ ] czy czytniki odczytują znak „*” w etykiecie i jak,
- [x] decyzja o P-10 (krytyczność 1E): 🟡 żółta flaga, D-053.
