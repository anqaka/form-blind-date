# Scenariusz: Randka 9, „Mówi, co możesz poprawić”

Status: **PACZKA B (D-069), zbudowana, zaakceptowana przez PO i scalona z `main` (2026-12-07, pull request #6)**, decyzje D-075, D-079–D-088 · Odczyty: **z testów PO** (2026-12-06 i 2026-12-07, D-063), bez „≈” (D-061)
Decyzje: D-005, D-006, D-015, D-016, D-021, D-023, D-027, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-050, D-055, D-057, D-058, D-060, D-061, D-063, D-065, D-067, D-068, D-069, D-074, D-075, D-079, D-080, D-081, D-082, D-083, D-084, D-085, D-086, D-087, D-088 · Poprawka wytycznych: P-03 (przyjęta, D-075, zmieniona D-081)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 9 |
| Adres strony randki | `/dates/09` |
| Tytuł | Mówi, co możesz poprawić |
| Kandydatka | Pani Hasło |
| Kontekst | Pani Hasło zakłada Wam wspólne konto w aplikacji „Kalendarz randek” |
| Obszar wytycznych | Sugestie korekty błędów |
| KS | 3.3.3 Sugestie korekty błędów (AA). Powiązane (D-067): 3.3.1 Identyfikacja błędu (A), 1.4.13 Treść spod kursora lub fokusu (AA) |
| Narzędzia | drzewo dostępności w DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome |
| Liczba mikro-scen | 6 testów: 9A–9E jako pary (wersja do testu i wersja poprawiona), 9F jako pojedynczy test (tylko wersja do testu) |

🔧 Notatka dla zespołu: granica z randką 8. Tam sprawdzamy, **czy błąd jest wskazany i opisany** (które pole, co jest nie tak). Tutaj błąd jest zawsze wskazany i opisany, a sprawdzamy, **czy komunikat mówi, jak go poprawić**. Dlatego we wszystkich wersjach (także złych) pole z błędem jest oznaczone (`aria-invalid`), a komunikat stoi przy polu. Wyjątkiem jest 9D, gdzie celowym błędem jest właśnie brak powiązania sugestii z polem.

🔧 Notatka dla zespołu: zmiana kontekstu względem opisu z czatu. „Ustawianie hasła” stało się zakładaniem wspólnego konta, żeby w jednej randce zmieściły się hasło, data, kod, telefon, liczba gości i logowanie. PO potwierdził nowy kontekst (2026-12-04); lista randek i `product.md` też go używają.

---

## 2. Treść strony randki (`/dates/09`)

### 2.1 Kandydatka w skrócie
- **Kandydatka:** Pani Hasło
- **Kontekst:** wspólne konto w aplikacji „Kalendarz randek”
- **Obszar:** Sugestie korekty błędów
- **Kryterium sukcesu:** 3.3.3 Sugestie korekty błędów (AA)
- **Powiązane:** 3.3.1 Identyfikacja błędu (A), 1.4.13 Treść spod kursora lub fokusu (AA)

### 2.2 Scena

> Pani Hasło zakłada Wam wspólne konto w aplikacji „Kalendarz randek”. „Wymyśl hasło”, mówi. Wpisujesz. „Za słabe”. Dodajesz cyfrę. „Za słabe”. Dodajesz wykrzyknik. „Za słabe”. Dopiero po szóstej próbie przyznaje, że chodziło o wielką literę.
>
> Potem prosi o datę Waszej rocznicy i podpowiada format, tylko że nie ten, którego sama oczekuje. Przy kodzie zaproszenia szepcze wskazówkę w dymku, który znika, gdy tylko odwrócisz wzrok. „Numer musi mieć 9 cyfr” zapisuje na serwetce i kładzie obok. Na pytanie o liczbę gości odpowiada: „Błąd walidacji: wartość spoza zakresu”. Tylko przy logowaniu zachowuje się bez zarzutu: nie zdradza, jakie jest hasło, nawet gdy bardzo prosisz.

**Ally:** „Krytykować łatwo. Sztuka to powiedzieć, co dokładnie poprawić, i to tak, żeby druga strona zrozumiała”.

### 2.3 A w formularzu to znaczy…

Gdy formularz wykryje błąd i wie, jak go poprawić, musi to powiedzieć **w treści komunikatu**: jaki format, jaki zakres, czego brakuje. Sama informacja „nieprawidłowe dane” nie wystarcza. Sugestia nie może być schowana w dymku po najechaniu ani w placeholderze, musi być prawdziwa i powiązana z polem (`aria-describedby`), żeby czytnik ekranu ją odczytał. Wyjątek: gdy sugestia zagrażałaby bezpieczeństwu albo celowi formularza, np. przy logowaniu nie podpowiadamy, jakie jest hasło.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 9A: Za słabe” (tak samo 9B–9F). Pytanie: „Twój werdykt: test 9A” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty) |
|---|---|---|---|---|
| 9A | Za słabe | Hasło odrzucone bez słowa, czego brakuje. | `/demo/09/9a` | `/demo/09/9a-fixed` |
| 9B | Nie ten format | Podpowiedź, która wprowadza w błąd. | `/demo/09/9b` | `/demo/09/9b-fixed` |
| 9C | Szept w dymku | Wskazówka schowana w dymku po najechaniu. | `/demo/09/9c` | `/demo/09/9c-fixed` |
| 9D | Na serwetce | Sugestia widoczna, ale niepowiązana z polem. | `/demo/09/9d` | `/demo/09/9d-fixed` |
| 9E | Żargon | Sugestia jest, ale trudno ją zrozumieć. | `/demo/09/9e` | `/demo/09/9e-fixed` |
| 9F | Nie zdradza sekretów | Logowanie, które celowo nie podpowiada. | `/demo/09/9f` | brak |

### 2.5 Jak sprawdzić?

**Narzędzia:** drzewo dostępności w DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048).

1. **Wywołaj błędy walidacji.** Celowo wpisz złe dane:
   1. zły format: „abc” w polu daty, litery w polu telefonu,
   2. wartość spoza zakresu, np. rok spoza dozwolonego przedziału,
   3. brak wymaganych danych: zostaw pola obowiązkowe puste,
   4. niezgodność ze wzorem: hasło bez wymaganych znaków.
2. **Sprawdź, czy komunikat mówi, JAK poprawić błąd,** np.:
   1. „Wpisz datę w formacie DD.MM.RRRR” (a nie tylko „Nieprawidłowa data”),
   2. „Hasło musi mieć co najmniej 8 znaków i zawierać cyfrę” (a nie tylko „Hasło jest zbyt słabe”),
   3. „Wybierz wartość od 1 do 100”.
3. **Gdzie jest sugestia:** w samej treści komunikatu, a nie w dymku po najechaniu ani w placeholderze.
4. **Czytnik ekranu:** sprawdź, czy sugestia jest ogłaszana po wysłaniu formularza i odczytywana po powrocie do pola z błędem. (D-091)
5. **Powiązanie z polem:** w DevTools sprawdź, czy pole ma `aria-describedby` wskazujące element z sugestią.
6. **Wyjątek:** to kryterium nie obowiązuje, gdy sugestia zagrażałaby bezpieczeństwu albo celowi treści (np. podpowiedź hasła przy logowaniu).

### 2.6 Jak ocenić? (skala dla obszaru)

- 🚩 **Czerwona flaga:** sugestia jest błędna, wprowadza w błąd. Jeśli jej brak może zablokować użytkownika przed podaniem poprawnych danych i przejściem dalej, to również jest czerwona flaga (zależnie od kontekstu).
- 🟡 **Żółta flaga:** brakuje informacji, jak poprawić dane, pojawia się tylko ogólny komunikat, ale da się przejść dalej. Sugestia nie jest powiązana z polem.
- 💬 **Do przegadania:** sugestie są, ale można je ulepszyć.

🔧 Notatka dla zespołu: skala według przyjętej poprawki P-03 (D-075). Zdanie „Brakuje informacji, jak poprawić dane” jest tylko w żółtej fladze. Zmiana PO z 2026-12-06 (D-081): brak sugestii, który blokuje przejście dalej, to też 🚩 (9A: wymagań hasła nie da się poznać). Brak sugestii, gdy da się przejść dalej, to 🟡 (9C: kod jest w zaproszeniu; 9D: komunikat widać, ale nie jest powiązany).

### 2.7 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 3.3.3 Sugestie korekty błędów (AA):** https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html
- **KS 3.3.1 Identyfikacja błędu (A), powiązane:** https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
- **KS 1.4.13 Treść spod kursora lub fokusu (AA), powiązane z 9C:** https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html
- **Techniki:**
  - G85: opis tekstowy, gdy dane są w złym formacie albo spoza dozwolonych wartości
  - G177: proponowany, poprawiony tekst
  - G84: opis tekstowy, gdy wartość jest spoza listy dozwolonych
  - ARIA18: `role="alertdialog"` do identyfikacji błędów
  - ARIA21: `aria-invalid` do oznaczenia pola z błędem
  - zalecane: G139 (mechanizm przejścia do błędów), G199 (komunikat o udanym wysłaniu)
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
Jak w randce 1 (`date-01.md`, 3.1), z numerem randki 9:
- tytuł strony: „Test 9A: Za słabe · Wersja do testu · Randka w ciemno z formularzem” / „… · Wersja poprawiona · …”,
- okruszki: „Randka 9 › Test 9A”,
- link „Wróć do randki 9”, banery, informacja, „Co sprawdzić”, „Co mówi czytnik ekranu”, link do drugiej wersji (9F bez tego linku),
- na końcu wersji do testu (także 9F): „Wróć do randki i oceń kandydatkę”.

### 3.2 Zachowanie bazowe walidacji (wszystkie testy, obie wersje)
1. Formularz ma `novalidate` (walidacja tylko nasza, bez dymków przeglądarki).
2. Po naciśnięciu przycisku z błędną wartością:
   - pod polem pojawia się komunikat błędu z ikoną ostrzeżenia (ikona `aria-hidden`, a tekst zaczyna się od „Błąd:” w `sr-only`),
   - pole dostaje czerwoną ramkę i `aria-invalid="true"`,
   - komunikat jest powiązany z polem przez `aria-describedby` (obok ewentualnej instrukcji), **z wyjątkiem złej wersji 9D**,
   - fokus zostaje na przycisku (D-082, po testach PO z TalkBackiem: TalkBack nie zawsze podąża za przeniesionym fokusem, a zmieniony komunikat nie był ogłaszany). Komunikat jest w kontenerze pod polem, który jest regionem na żywo (`role="status"`, `aria-atomic="true"`, bez `aria-relevant`, D-086), obecnym od załadowania strony i pustym, powiązanym z polem przez `aria-describedby` (jak w randce 2, D-066). Po każdym naciśnięciu przycisku komunikat jest ogłaszany ponownie, a w trakcie wpisywania tylko wtedy, gdy się zmienia, i dopiero po przerwie w pisaniu (około 1 sekundy po ostatnim znaku, każdy znak liczy czas od nowa; D-087), żeby echo wpisywanych znaków nie przerywało ogłoszenia.
   - **Wyjątek: 9D** (decyzja PO, D-083): komunikat pod polem nie jest regionem na żywo, bo w wersji do testu zostałby ogłoszony, choć nie jest powiązany z polem, i błąd by zniknął. Zamiast tego region na żywo pod przyciskiem (`role="status"`, `aria-atomic`, bez `aria-relevant`, D-086), **widoczny** (D-084: informacja ogłaszana przez region na żywo musi być też widoczna), z ikoną błędu, w obu wersjach mówi tylko: **„Błąd w polu Telefon do przypomnień.”** Fokus zostaje na przycisku.
3. Komunikat znika, gdy wartość staje się poprawna (sprawdzane przy każdej zmianie po pierwszym wysłaniu), a `aria-invalid` jest usuwane. Znika od razu, bez przerwy z D-087 (zniknięcie nie jest ogłaszane, D-086).
4. Przy poprawnej wartości region statusu pod przyciskiem (obecny od załadowania strony) pokazuje komunikat sukcesu z danego testu. Fokus zostaje na przycisku.

Treść komunikatu błędu to jedyna różnica między wersjami (w 9D: powiązanie, w 9C: miejsce sugestii).

5. **Puste pole** to nie wartość „nieprawidłowa”, tylko brak wymaganych danych (decyzja PO, 2026-12-04, D-075). Dostaje własny komunikat z 3.4, **identyczny w obu wersjach**, bo to nie badana cecha. Zachowanie jak w punkcie 2 (ikona, „Błąd:”, `aria-invalid`, fokus na polu; w złej wersji 9D też bez `aria-describedby`). Pole z samymi spacjami traktujemy jak puste. Gdy po pierwszym wysłaniu ktoś opróżni pole, komunikat zmienia się na komunikat pustego pola.
6. Ikona błędu: Lucide `circle-alert`, kolor tekstu błędu i ramki z tokenu `--color-error`, jak w randce 8 (D-065).

### 3.4 Komunikaty dla pustego pola (obie wersje)

| Test | Komunikat |
|---|---|
| 9A | „Podaj hasło.” |
| 9B | „Podaj datę rocznicy.” |
| 9C | „Podaj kod zaproszenia.” |
| 9D | „Podaj numer telefonu.” |
| 9E | „Podaj liczbę gości.” |
| 9F | pod każdym pustym polem: „Podaj swój adres e-mail.” / „Podaj hasło.” (szczegóły w 9.1) |

### 3.3 Ramka „Twoja notatka” (9F)
Komponent `NoteBox` jak w randce 12: „Dane do demo, fikcyjne. Możesz je zaznaczyć i skopiować.” E-mail: `ola.test@example.com`, hasło: `Rower-Plaza-42`.

---

## 4. Test 9A: „Za słabe”

**Cel:** komunikat mówi, że hasło jest złe, ale nie mówi, czego brakuje.

### 4.1 Wspólne elementy
- `h1`: „Załóż wspólne konto”
- Kontekst (obie wersje): „Pani Hasło prosi o hasło do Waszego wspólnego kalendarza.”
- Pole `type="password"` z etykietą **„Hasło do kalendarza”** i `autocomplete="new-password"`, pod etykietą instrukcja (powiązana przez `aria-describedby`, w obu wersjach): **„Wprowadź silne hasło.”** (D-079: instrukcja nie zdradza wymagań, więc w złej wersji nie ma żadnej sugestii)
- Przycisk **„Pokaż hasło”** (`type="button"`, bez `aria-pressed`): po naciśnięciu pole pokazuje hasło, a tekst przycisku zmienia się na „Ukryj hasło” (i z powrotem). Fokus zostaje na przycisku (decyzja PO, 2026-12-04).
- Przycisk **„Załóż konto”**. Sukces: „Konto założone. Pani Hasło jest pod wrażeniem.”
- Reguła: co najmniej 8 znaków, co najmniej jedna cyfra, co najmniej jedna wielka litera.

### 4.2 Zła wersja (`/demo/09/9a`)
- **Błąd:** komunikat zawsze ten sam: **„Hasło jest zbyt słabe.”**

### 4.3 Dobra wersja (`/demo/09/9a-fixed`)
- Komunikat podaje wszystkie wymagania, zawsze ten sam (D-081): **„Hasło jest zbyt słabe. Hasło musi zawierać co najmniej 8 znaków, 1 cyfrę i jedną wielką literę.”**

### 4.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wpisz „rower” i kliknij „Załóż konto”. Przeczytaj komunikat.
   2. Popraw hasło na podstawie komunikatu. Ile prób było potrzebnych?
2. **Klawiatura (bez czytnika ekranu):**
   1. Wpisz „rower1”, przejdź Tabem do „Załóż konto” i naciśnij Enter. Zanotuj, gdzie jest fokus i co mówi komunikat.
3. **Czytnik ekranu: komputer:**
   1. Wpisz „rower1” i aktywuj „Załóż konto”. Zanotuj, co ogłasza czytnik i gdzie jest fokus.
   2. Wróć do pola. Zanotuj, co ogłasza czytnik.
   3. Popraw hasło na podstawie komunikatu i spróbuj ponownie. Zanotuj, ile prób było potrzebnych.
4. **Czytnik ekranu: telefon:**
   1. Wpisz „rower1” i aktywuj „Załóż konto”. Zanotuj, co ogłasza czytnik i gdzie jest fokus.
   2. Popraw hasło na podstawie komunikatu i spróbuj ponownie. Zanotuj, ile prób było potrzebnych.

### 4.5 Oczekiwany wynik

Odczyty z testów PO (2026-12-06, D-081): 9A wersja do testu i 9C dosłownie, pozostałe według ich wzoru. Od D-082 komunikat jest ogłaszany po wysłaniu, a fokus zostaje na przycisku, więc odczyty PO z pola są w sytuacji „Po powrocie do pola”. Ogłoszenia po wysłaniu i pozostałe odczyty do sprawdzenia w testach PO (lista w sekcji 10).

**Po wpisaniu wartości „rower1” i wysłaniu formularza**

- Zła wersja: „Błąd: Hasło jest zbyt słabe.” Fokus zostaje na przycisku.
- Dobra wersja: „Błąd: Hasło jest zbyt słabe. Hasło musi zawierać co najmniej 8 znaków, 1 cyfrę i jedną wielką literę.” Fokus zostaje na przycisku.

**Po powrocie do pola**

- Zła wersja:
  - NVDA: „Hasło do kalendarza. Pole edycji zabezpieczone. Nieprawidłowy wpis. Wprowadź silne hasło. Błąd, hasło jest zbyt słabe.”
  - VoiceOver: „Hasło do kalendarza. Wprowadź silne hasło. Błąd, hasło jest zbyt słabe, nieprawidłowe dane, bezpieczne pole tekstowe”
  - TalkBack: „Błąd, nieprawidłowy wpis. hasło 6 znaków. Hasło do kalendarza, pole edycji. Wprowadź silne hasło. Błąd: hasło jest zbyt słabe.”
  - Komentarz: Ani instrukcja, ani komunikat nie mówią, jakie wymagania musi spełnić hasło.
- Dobra wersja:
  - NVDA: „Hasło do kalendarza. Pole edycji zabezpieczone. Nieprawidłowy wpis. Wprowadź silne hasło. Błąd, hasło jest zbyt słabe. Hasło musi zawierać co najmniej 8 znaków, 1 cyfrę i jedną wielką literę.”
  - VoiceOver: „Hasło do kalendarza. Wprowadź silne hasło. Błąd, hasło jest zbyt słabe. Hasło musi zawierać co najmniej 8 znaków, 1 cyfrę i jedną wielką literę, nieprawidłowe dane, bezpieczne pole tekstowe”
  - TalkBack: „Błąd, nieprawidłowy wpis. hasło 6 znaków. Hasło do kalendarza, pole edycji. Wprowadź silne hasło. Błąd: hasło jest zbyt słabe. Hasło musi zawierać co najmniej 8 znaków, 1 cyfrę i jedną wielką literę.”

### 4.6 Werdykt
- 🚩 **Czerwona flaga (Krytyczny):** ani instrukcja, ani komunikat nie mówią, jakie wymagania musi spełnić hasło. Można je tylko zgadywać, więc część osób nie założy konta.

- Ramka przy werdykcie: **„Wersja poprawiona mówi w komunikacie, jakie wymagania musi spełnić hasło, i to wystarcza dla kryterium 3.3.3. Jeszcze lepiej byłoby podać je od razu, pod etykietą pola, zanim zaczniesz pisać.”**

🔧 Notatka dla zespołu: instrukcja „Wprowadź silne hasło.” jest taka sama w obu wersjach, żeby zła wersja miała tylko jeden błąd (D-079). Nie zdradza wymagań, więc w złej wersji nie da się ich poznać ani z instrukcji, ani z komunikatu. Wersja poprawiona podaje je dopiero w komunikacie, co spełnia 3.3.3; ramka mówi, że jeszcze lepiej podać je od razu (KS 3.3.2).

**Komentarz Ally:** „»Za słabe« sześć razy z rzędu to nie rozmowa, to zgadywanka. Wystarczyło od razu powiedzieć: co najmniej 8 znaków, cyfra i wielka litera.”

### 4.7 Kryteria akceptacji testu
- [ ] Instrukcja, walidacja i zachowanie identyczne w obu wersjach. Różni się tylko treść komunikatu.
- [ ] Dobra wersja: ten sam komunikat z wszystkimi wymaganiami przy każdym błędnym haśle.

---

## 5. Test 9B: „Nie ten format”

**Cel:** sugestia jest, ale błędna.

### 5.1 Wspólne elementy
- `h1`: „Wasza rocznica”
- Kontekst (obie wersje): „Pani Hasło zapisuje datę Waszej rocznicy.”
- Pole tekstowe z etykietą **„Data rocznicy”**, **bez `inputmode`** (klawiatura numeryczna na telefonie nie zawsze ma kropkę; decyzja PO, 2026-12-04), pod etykietą instrukcja (powiązana, w obu wersjach): **„Wpisz dzień, miesiąc i rok, oddzielone kropkami (DD.MM.RRRR), np. 14.02.2027.”** (D-079: format opisany słowami, zapis symbolami jako uzupełnienie, jak w teście 2A, bo VoiceOver i TalkBack pomijają kropki).
- Przycisk **„Zapisz datę”**. Sukces: „Zapisano: [data]. Pani Hasło już kupuje kwiaty.”
- Reguła: dokładnie DD.MM.RRRR (dwie cyfry, kropka, dwie cyfry, kropka, cztery cyfry), bez sprawdzania, czy data istnieje.

### 5.2 Zła wersja (`/demo/09/9b`)
- **Błąd:** komunikat podaje inny format niż oczekiwany: **„Wpisz miesiąc, dzień i rok, oddzielone ukośnikami (MM/DD/RRRR), np. 02/14/2027.”** Wpisanie daty w tym formacie znowu daje błąd.

### 5.3 Dobra wersja (`/demo/09/9b-fixed`)
- Komunikat ma ten sam tekst co instrukcja (jak w 2A): **„Wpisz dzień, miesiąc i rok, oddzielone kropkami (DD.MM.RRRR), np. 14.02.2027.”**

### 5.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wpisz „14 lutego” i kliknij „Zapisz datę”. Przeczytaj komunikat.
   2. Popraw datę dokładnie według komunikatu i zapisz ponownie. Zanotuj, co się stało.
2. **Klawiatura (bez czytnika ekranu):**
   1. Zrób to samo klawiaturą. Zanotuj, czy komunikat zgadza się z instrukcją nad polem.
3. **Czytnik ekranu: komputer:**
   1. Wpisz „14 lutego” i aktywuj „Zapisz datę”. Zanotuj, co ogłasza czytnik i czy instrukcja i komunikat mówią to samo.
   2. Popraw datę dokładnie według komunikatu i zapisz ponownie. Zanotuj, co się stało.
4. **Czytnik ekranu: telefon:**
   1. Wpisz „14 lutego” i aktywuj „Zapisz datę”. Zanotuj, co ogłasza czytnik i czy instrukcja i komunikat mówią to samo.
   2. Popraw datę dokładnie według komunikatu i zapisz ponownie. Zanotuj, co się stało.

### 5.5 Oczekiwany wynik

Odczyty z testów PO (2026-12-06, D-081): 9A wersja do testu i 9C dosłownie, pozostałe według ich wzoru. Od D-082 komunikat jest ogłaszany po wysłaniu, a fokus zostaje na przycisku, więc odczyty PO z pola są w sytuacji „Po powrocie do pola”. Ogłoszenia po wysłaniu i pozostałe odczyty do sprawdzenia w testach PO (lista w sekcji 10).

**Po wpisaniu wartości „14 lutego” i wysłaniu formularza**

- Zła wersja:
  - NVDA: „Błąd: Wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM slash DD slash RRRR, na przykład 02 slash 14 slash 2027.”
  - VoiceOver: „Błąd: Wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM ukośnik DD ukośnik RRRR, na przykład 02 ukośnik 14 ukośnik 2027.”
  - TalkBack: „Błąd: wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM DD RRRR, na przykład 02 14 2027.”
  - Komentarz: Fokus zostaje na przycisku.
- Dobra wersja:
  - NVDA: „Błąd: Wpisz dzień, miesiąc i rok, oddzielone kropkami DD kropka MM kropka RRRR, na przykład 14 lutego 2027 roku.”
  - VoiceOver: „Błąd: Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku.”
  - TalkBack: „Błąd: wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku.”
  - Komentarz: Fokus zostaje na przycisku.

**Po powrocie do pola**

- Zła wersja:
  - NVDA: „Błąd, nieprawidłowy wpis. Data rocznicy, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DD kropka MM kropka RRRR, na przykład 14 lutego 2027 roku. Błąd: wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM slash DD slash RRRR, na przykład 02 slash 14 slash 2027.”
  - VoiceOver: „14 lutego, Data rocznicy Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku. Błąd: Wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM ukośnik DD ukośnik RRRR, na przykład 02 ukośnik 14 ukośnik 2027. nieprawidłowe dane, edycja tekstu.”
  - TalkBack: „Błąd, nieprawidłowy wpis. Data rocznicy, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku. Błąd: wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM DD RRRR, na przykład 02 14 2027.”
  - Komentarz: Instrukcja i komunikat podają różną kolejność i różne znaki.
- Dobra wersja:
  - NVDA: „Błąd, nieprawidłowy wpis. Data rocznicy, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DD kropka MM kropka RRRR, na przykład 14 lutego 2027 roku. Błąd: wpisz dzień, miesiąc i rok, oddzielone kropkami DD kropka MM kropka RRRR, na przykład 14 lutego 2027 roku.”
  - VoiceOver: „14 lutego, Data rocznicy Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku. Błąd: Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku. nieprawidłowe dane, edycja tekstu.”
  - TalkBack: „Błąd, nieprawidłowy wpis. Data rocznicy, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku. Błąd: wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku.”
  - Komentarz: Instrukcja i komunikat mówią to samo.

**Po wpisaniu daty według komunikatu**

- Zła wersja: ten sam błąd jeszcze raz
- Dobra wersja: „Zapisano: 14 lutego 2027 roku. Pani Hasło już kupuje kwiaty.”

### 5.6 Werdykt
- 🚩 **Czerwona flaga:** sugestia jest błędna i wprowadza w błąd. Kto jej posłucha, nadal nie wypełni formularza.

**Komentarz Ally:** „Podać zły format i dziwić się, że nikt nie trafia? Z taką mapą nie dojedziesz nawet na pierwszą randkę.”

### 5.7 Kryteria akceptacji testu
- [ ] Reguła walidacji i instrukcja identyczne w obu wersjach.
- [ ] Zła wersja: data w formacie z komunikatu też jest odrzucana.

---

## 6. Test 9C: „Szept w dymku”

**Cel:** sugestia schowana w dymku, który pokazuje się tylko po najechaniu myszą.

### 6.1 Wspólne elementy
- `h1`: „Dołącz do kalendarza”
- Kontekst (obie wersje): „Pani Hasło wysłała Ci kod zaproszenia do wspólnego kalendarza.”
- Pole tekstowe z etykietą **„Kod zaproszenia”**, `autocomplete="off"`, `autocapitalize="characters"`.
- Przycisk **„Dołącz”**. Sukces: „Dołączono do kalendarza. Pierwsza randka już w planach.”
- Reguła: dokładnie 6 znaków, tylko litery A–Z i cyfry (wielkość liter bez znaczenia).

### 6.2 Zła wersja (`/demo/09/9c`)
- **Błąd:** komunikat: **„Nieprawidłowy kod.”**, a obok niego mała ikona „i” (obrazek z tekstem alternatywnym „Więcej informacji”). Wskazówka **„Kod ma 6 znaków: litery i cyfry, np. AB12CD.”** jest tylko w dymku, który pojawia się po najechaniu myszą na ikonę (decyzja PO, 2026-12-07, D-088: zamiast atrybutu `title`, bo NVDA i TalkBack czytały `title` razem z komunikatem w regionie na żywo). Bez najechania dymek ma `display: none`, jest ukryty przed czytnikiem (`aria-hidden="true"`) i nie pokazuje się na telefonie (tylko przy prawdziwym najechaniu, `@media (hover: hover)`). Ikona nie jest fokusowalna, więc klawiatura do dymku nie dotrze. Dymek nie zasłania pola (pojawia się pod komunikatem). Poza tym może mieć błędy kryterium 1.4.13 (np. nie znika po Esc), bo jest częścią badanego błędu (decyzja PO).

### 6.3 Dobra wersja (`/demo/09/9c-fixed`)
- Komunikat zawiera wskazówkę: **„Nieprawidłowy kod. Kod ma 6 znaków: litery i cyfry, np. AB12CD.”** Bez ikony „i”.

🔧 Notatka dla zespołu: to jeden wzorzec: wskazówka tylko w dymku po najechaniu na niefokusowalną ikonę (D-088). Nie budujemy dostępnego dymku w złej wersji, bo lekcja dotyczy właśnie tego, że takiej wskazówki nie da się niezawodnie przeczytać.

### 6.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wpisz „123” i kliknij „Dołącz”. Przeczytaj komunikat.
   2. Poszukaj wskazówki, jak poprawić kod. Gdzie jest?
2. **Klawiatura (bez czytnika ekranu):**
   1. Wpisz „123” i wyślij formularz. Spróbuj dotrzeć do wskazówki samą klawiaturą.
3. **Czytnik ekranu: komputer:**
   1. Wpisz „123” i aktywuj „Dołącz”. Zanotuj, co ogłasza czytnik i czy wiadomo, jaki kod jest poprawny.
   2. Spróbuj dotrzeć do wskazówki, jak poprawić kod. Zanotuj, co ogłasza czytnik.
4. **Czytnik ekranu: telefon:**
   1. Wpisz „123” i aktywuj „Dołącz”. Zanotuj, co ogłasza czytnik i czy wiadomo, jaki kod jest poprawny.
   2. Jeśli przy komunikacie jest coś jeszcze, spróbuj to aktywować i zanotuj, co się stało.

🔧 Notatka dla zespołu: krok TalkBack nie nazywa ikony „i”, bo lista jest ta sama na obu wersjach, a wersja poprawiona nie ma ikony (D-044; brzmienie zatwierdzone przez PO, 2026-12-04).

### 6.5 Oczekiwany wynik

Odczyty z testów PO (2026-12-06, D-081): 9A wersja do testu i 9C dosłownie, pozostałe według ich wzoru. Od D-082 komunikat jest ogłaszany po wysłaniu, a fokus zostaje na przycisku, więc odczyty PO z pola są w sytuacji „Po powrocie do pola”. Ogłoszenia po wysłaniu i pozostałe odczyty do sprawdzenia w testach PO (lista w sekcji 10).

**Po wpisaniu wartości „123” i wysłaniu formularza**

- Zła wersja: „Błąd: Nieprawidłowy kod. Więcej informacji.” Fokus zostaje na przycisku.
- Dobra wersja: „Błąd: Nieprawidłowy kod. Kod ma 6 znaków: litery i cyfry, na przykład AB12CD.” Fokus zostaje na przycisku.

**Po powrocie do pola**

- Zła wersja:
  - NVDA i TalkBack: „Błąd, nieprawidłowy wpis. Kod zaproszenia, pole edycji. Błąd: nieprawidłowy kod. Więcej informacji.”
  - VoiceOver: „123, Kod zaproszenia Błąd: Nieprawidłowy kod. Więcej informacji. nieprawidłowe dane, edycja tekstu.”
  - Komentarz: Wskazówka pojawia się tylko po najechaniu myszą na ikonę. Czytniki anonsują wskazówkę, jeśli nawigują element po elemencie i sprawdzą obrazek.
- Dobra wersja:
  - NVDA i TalkBack: „Kod zaproszenia, pole edycji, nieprawidłowe. Błąd: Nieprawidłowy kod. Kod ma 6 znaków: litery i cyfry, na przykład AB12CD.”
  - VoiceOver: „123, Kod zaproszenia Błąd: Nieprawidłowy kod. Kod ma 6 znaków: litery i cyfry, na przykład AB12CD. nieprawidłowe dane, edycja tekstu.”

🔧 Notatka dla zespołu: wiersz „Ikona »i«” usunięty (PO, 2026-12-06, D-081). Testy PO potwierdziły, że do opisu pola dochodzi „Więcej informacji” z ikony (NVDA i TalkBack).

🔧 Notatka dla zespołu (budowa): ikona to `<span role="img" aria-label="Więcej informacji">` z ikoną Lucide `info` w środku (ukrytą przed czytnikiem) i dymkiem (`aria-hidden="true"`, widoczny tylko przy `:hover`), bez `title` i bez `tabindex` (D-088). Dzięki temu kolor ikony idzie za tokenami i trybem ciemnym.

### 6.6 Werdykt
- 🟡 **Żółta flaga:** wskazówka istnieje, ale jest schowana w dymku, do którego nie dotrze klawiatura ani telefon, więc dla wielu osób brakuje informacji, jak poprawić kod.

**Komentarz Ally:** „Szeptanie wskazówek do dymku to urocze w liściku, ale nie w formularzu. Jeśli wiesz, jak pomóc, powiedz to na głos.”

### 6.7 Kryteria akceptacji testu
- [ ] Reguła walidacji identyczna w obu wersjach.
- [ ] Zła wersja: wskazówka wyłącznie w dymku po najechaniu myszą (bez `title`), ikona niefokusowalna, dymek nie zasłania pola.

---

## 7. Test 9D: „Na serwetce”

**Cel:** sugestia widoczna przy polu, ale niepowiązana z nim w kodzie.

### 7.1 Wspólne elementy
- `h1`: „Numer do przypomnień”
- Kontekst (obie wersje): „Pani Hasło będzie przypominać SMS-em o randkach.”
- Pole `type="tel"` z etykietą **„Telefon do przypomnień”**, `autocomplete="tel-national"`.
- Przycisk **„Zapisz numer”**. Sukces: „Zapisano numer. Przypomnienia już się szykują.”
- Reguła: dokładnie 9 cyfr (spacje są usuwane przed sprawdzeniem). Komunikat (obie wersje): **„Numer musi mieć 9 cyfr, np. 600100200.”**

### 7.2 Zła wersja (`/demo/09/9d`)
- **Błąd:** komunikat jest widoczny pod polem, a pole ma `aria-invalid="true"`, ale **bez `aria-describedby`** wskazującego komunikat. Jedyna różnica względem bazy (3.2).

### 7.3 Dobra wersja (`/demo/09/9d-fixed`)
- Zachowanie bazowe z `aria-describedby`.

### 7.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. Wpisz „600 100” i kliknij „Zapisz numer”. W DevTools (panel Accessibility) sprawdź „Opis” pola z błędem.
2. **Mysz:**
   1. Wpisz „600 100” i kliknij „Zapisz numer”. Czy wizualnie widać różnicę między wersjami?
3. **Klawiatura (bez czytnika ekranu):**
   1. Zrób to samo klawiaturą. Zanotuj, gdzie jest fokus.
4. **Czytnik ekranu: komputer:**
   1. Wpisz „600 100” i aktywuj „Zapisz numer”. Zanotuj, co ogłasza czytnik po wysłaniu i gdzie jest fokus.
   2. Wróć do pola. Zanotuj, co ogłasza czytnik.
5. **Czytnik ekranu: telefon:**
   1. Wpisz „600 100” i aktywuj „Zapisz numer”. Zanotuj, co ogłasza czytnik i gdzie jest fokus.

🔧 Notatka dla zespołu: grupa „Narzędzia” na początku (D-055), krok z nazwą panelu jak w randce 1 (D-059).

### 7.5 Oczekiwany wynik

Odczyty z testów PO (2026-12-06, D-081): 9A wersja do testu i 9C dosłownie, pozostałe według ich wzoru. Od D-082 komunikat jest ogłaszany po wysłaniu, a fokus zostaje na przycisku, więc odczyty PO z pola są w sytuacji „Po powrocie do pola”. Ogłoszenia po wysłaniu i pozostałe odczyty do sprawdzenia w testach PO (lista w sekcji 10).

**Po wpisaniu wartości „600 100” i wysłaniu formularza**

- Zła wersja: „Błąd w polu Telefon do przypomnień.” Fokus zostaje na przycisku.
- Dobra wersja: „Błąd w polu Telefon do przypomnień.” Fokus zostaje na przycisku.

**Po powrocie do pola**

- Zła wersja:
  - NVDA i TalkBack: „Błąd, nieprawidłowy wpis. Telefon do przypomnień, pole edycji.”
  - VoiceOver: „600 100, Telefon do przypomnień nieprawidłowe dane, telefon.”
  - Komentarz: Bez sugestii. Komunikat widać pod polem, ale czytnik nie odczytuje go razem z polem.
- Dobra wersja:
  - NVDA i TalkBack: „Błąd, nieprawidłowy wpis. Telefon do przypomnień, pole edycji. Błąd: numer musi mieć 9 cyfr, na przykład 600100200.”
  - VoiceOver: „600 100, Telefon do przypomnień Błąd: Numer musi mieć 9 cyfr, na przykład 600100200. nieprawidłowe dane, telefon.”

🔧 Notatka dla zespołu: wynik w DevTools (nie trafia do „Co mówi czytnik ekranu”, D-055): zła wersja: „Opis” pusty; dobra wersja: „Opis”: treść komunikatu.

### 7.6 Werdykt
- 🟡 **Żółta flaga:** sugerowana poprawka nie jest powiązana z polem, więc użytkownik czytnika słyszy, że pole jest nieprawidłowe, ale nie słyszy, jak to naprawić.

**Komentarz Ally:** „Zapisała podpowiedź na serwetce i położyła obok. Kto patrzy, ten przeczyta. Kto słucha, przy polu usłyszy tylko, że coś jest nie tak.”

### 7.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest brak `aria-describedby`.

---

## 8. Test 9E: „Żargon”

**Cel:** sugestia jest i jest poprawna, ale napisana językiem programisty.

### 8.1 Wspólne elementy
- `h1`: „Przyjęcie rocznicowe”
- Kontekst (obie wersje): „Pani Hasło rezerwuje salę na przyjęcie z okazji rocznicy.”
- Pole tekstowe z etykietą **„Liczba gości”**, `inputmode="numeric"`.
- Przycisk **„Zarezerwuj salę”**. Sukces: „Sala zarezerwowana dla [liczba] gości.”, a dla 1: „Sala zarezerwowana dla 1 gościa.” (decyzja PO, 2026-12-04).
- Reguła: liczba całkowita od 1 do 12.

### 8.2 Zła wersja (`/demo/09/9e`)
- **Błąd:** komunikat: **„Błąd walidacji: wartość spoza zakresu [1;12].”**

### 8.3 Dobra wersja (`/demo/09/9e-fixed`)
- Komunikat: **„Wpisz liczbę od 1 do 12. Na większe przyjęcie sala jest za mała.”**

### 8.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wpisz „20” i kliknij „Zarezerwuj salę”. Przeczytaj komunikat. Czy od razu wiesz, co wpisać?
2. **Klawiatura (bez czytnika ekranu):**
   1. Zrób to samo klawiaturą.
3. **Czytnik ekranu: komputer:**
   1. Wpisz „20” i aktywuj „Zarezerwuj salę”. Zanotuj, jak czytnik odczytuje „[1;12]” i czy od razu wiesz, co wpisać.
4. **Czytnik ekranu: telefon:**
   1. Wpisz „20” i aktywuj „Zarezerwuj salę”. Zanotuj, jak czytnik odczytuje „[1;12]” i czy od razu wiesz, co wpisać.

### 8.5 Oczekiwany wynik

Odczyty z testów PO (2026-12-06, D-081): 9A wersja do testu i 9C dosłownie, pozostałe według ich wzoru. Od D-082 komunikat jest ogłaszany po wysłaniu, a fokus zostaje na przycisku, więc odczyty PO z pola są w sytuacji „Po powrocie do pola”. Ogłoszenia po wysłaniu i pozostałe odczyty do sprawdzenia w testach PO (lista w sekcji 10).

**Po wpisaniu wartości „20” i wysłaniu formularza**

- Zła wersja: „Błąd: Błąd walidacji: wartość spoza zakresu, lewy nawias kwadratowy, 1, średnik, 12, prawy nawias kwadratowy.” Fokus zostaje na przycisku.
- Dobra wersja: „Błąd: Wpisz liczbę od 1 do 12. Na większe przyjęcie sala jest za mała.” Fokus zostaje na przycisku.

**Po powrocie do pola**

- Zła wersja:
  - NVDA i TalkBack: „Błąd, nieprawidłowy wpis. Liczba gości, pole edycji. Błąd: błąd walidacji: wartość spoza zakresu, lewy nawias kwadratowy, 1, średnik, 12, prawy nawias kwadratowy.”
  - VoiceOver: „20, Liczba gości Błąd: Błąd walidacji: wartość spoza zakresu, lewy nawias kwadratowy, 1, średnik, 12, prawy nawias kwadratowy. nieprawidłowe dane, edycja tekstu.”
  - Komentarz: Nawiasy i średnik czytnik czyta zależnie od ustawień interpunkcji.
- Dobra wersja:
  - NVDA i TalkBack: „Błąd, nieprawidłowy wpis. Liczba gości, pole edycji. Błąd: wpisz liczbę od 1 do 12. Na większe przyjęcie sala jest za mała.”
  - VoiceOver: „20, Liczba gości Błąd: Wpisz liczbę od 1 do 12. Na większe przyjęcie sala jest za mała. nieprawidłowe dane, edycja tekstu.”

### 8.6 Werdykt
- 💬 **Do przegadania:** sugestia jest poprawna i powiązana z polem, ale napisana żargonem, więc nie każdy ją zrozumie.

**Komentarz Ally:** „Powiedziała prawdę, tylko w języku, którego nikt przy stole nie zna. Następnym razem prościej, proszę.”

### 8.7 Kryteria akceptacji testu
- [ ] Reguła walidacji identyczna w obu wersjach.

---

## 9. Test 9F: „Nie zdradza sekretów” (zielona flaga)

**Cel:** pokazać wyjątek z 3.3.3: przy logowaniu celowo nie podpowiadamy, jakie jest hasło.

**Typ:** pojedyncza wersja (`/demo/09/9f`), czyli wersja do testu, z banerem wersji do testu. Bez wersji poprawionej. Na stronie randki pytanie „Twój werdykt: test 9F” i „Porównaj z Ally”.

### 9.1 Elementy
- `h1`: „Zaloguj się do kalendarza”
- Kontekst: „Pani Hasło pilnuje Waszego kalendarza. Spróbuj się zalogować.”
- Ramka „Twoja notatka” (3.3).
- Pola: **„E-mail”** (`type="email"`, `autocomplete="username"`), **„Hasło”** (`type="password"`, `autocomplete="current-password"`), przycisk „Pokaż hasło” (jak w 9A), przycisk **„Zaloguj się”**, link **„Nie pamiętasz hasła?”** (pokazuje krótki tekst na tej samej stronie: „W prawdziwym serwisie na Twój e-mail przyszedłby teraz link do ustawienia nowego hasła.”).
- Puste pola (decyzja PO, 2026-12-04): pod każdym pustym polem komunikat jak w 3.2 (ikona, „Błąd:”, `aria-invalid`, `aria-describedby`): **„Podaj swój adres e-mail.”** / **„Podaj hasło.”**, fokus zostaje na przycisku. Formularz ma więcej niż jedno pole, więc (D-085) komunikaty pod polami **nie są** regionami na żywo; pod przyciskiem region na żywo (`role="status"`, `aria-atomic="true"`, **bez** `aria-relevant` (D-086)) pokazuje podsumowanie: **„Popraw pole: [etykieta].”** albo **„Popraw pola: E-mail, Hasło.”**. W trakcie wpisywania komunikat pod polem znika od razu, a podsumowanie zmienia się na miejscu po przerwie w pisaniu (np. na „Popraw pole: Hasło.”, D-087), a gdy nie ma już błędów, znika od razu (wariant b, D-085, przyjęty po testach PO, D-086). Ogólny komunikat poniżej pojawia się dopiero wtedy, gdy oba pola są wypełnione. Informacja, że pole jest puste, nie zdradza niczego, co pomogłoby się włamać.
- Błędne dane (oba pola wypełnione): komunikat w tym samym regionie pod przyciskiem (D-085), powiązany z oboma polami (`aria-describedby`, tylko gdy jest widoczny), oba pola z `aria-invalid="true"`, fokus zostaje na przycisku; zostaje do następnego „Zaloguj się”: **„Nieprawidłowy e-mail lub hasło.”** Komunikat celowo nie mówi, które pole jest złe ani jakie jest hasło. Ikona i „Błąd:” jak w 3.2.
- Poprawne dane: region statusu „Zalogowano. Witaj w Waszym kalendarzu!”, fokus zostaje na przycisku.

🔧 Notatka dla zespołu: „Nie pamiętasz hasła?” to przycisk rozwijający (`aria-expanded`), wystylowany jak link, bo niczego nie otwiera ani nie przenosi.

### 9.2 Kroki testera

1. **Mysz:**
   1. Wpisz e-mail z notatki i błędne hasło „Rower-Plaza-41” (inne niż w notatce). Kliknij „Zaloguj się” i przeczytaj komunikat.
   2. Zastanów się: czy komunikat powinien podpowiedzieć, jak poprawić hasło?
2. **Klawiatura (bez czytnika ekranu):**
   1. Zrób to samo klawiaturą. Zanotuj, gdzie jest fokus po błędzie.
3. **Czytnik ekranu: komputer:**
   1. Wpisz e-mail z notatki i błędne hasło „Rower-Plaza-41” (inne niż w notatce). Aktywuj „Zaloguj się”. Zanotuj, co ogłasza czytnik i gdzie jest fokus.
   2. Przejdź do pól „E-mail” i „Hasło”. Zanotuj, co ogłasza czytnik przy każdym z nich.
4. **Czytnik ekranu: telefon:**
   1. Wpisz e-mail z notatki i błędne hasło „Rower-Plaza-41” (inne niż w notatce). Aktywuj „Zaloguj się”. Zanotuj, co ogłasza czytnik i gdzie jest fokus.
   2. Przejdź do pól „E-mail” i „Hasło”. Zanotuj, co ogłasza czytnik przy każdym z nich.

### 9.3 Oczekiwany wynik

Odczyty z testów PO (2026-12-06, D-081): 9A wersja do testu i 9C dosłownie, pozostałe według ich wzoru. Od D-082 komunikat jest ogłaszany po wysłaniu, a fokus zostaje na przycisku, więc odczyty PO z pola są w sytuacji „Po powrocie do pola”. Ogłoszenia po wysłaniu i pozostałe odczyty do sprawdzenia w testach PO (lista w sekcji 10).

**Po wysłaniu pustego formularza**

- „Błąd: Popraw pola: E-mail, Hasło.” Fokus zostaje na przycisku.

**Po wpisaniu adresu e-mail (hasło nadal puste)**

- „Błąd: Popraw pole: Hasło.” Gdy hasło też jest wpisane, podsumowanie znika.

**Po wysłaniu z błędnym hasłem**

- „Błąd: Nieprawidłowy e-mail lub hasło.” Fokus zostaje na przycisku.

**Po powrocie do pola „E-mail”**

- NVDA i TalkBack: „Błąd, nieprawidłowy wpis. E-mail, pole edycji. Błąd: nieprawidłowy e-mail lub hasło.”
- VoiceOver: „ola.test@example.com, E-mail Błąd: Nieprawidłowy e-mail lub hasło. nieprawidłowe dane, e-mail.”
- Komentarz: Komunikat nie mówi, czy błąd jest w e-mailu, czy w haśle, ani jakie jest hasło.

🔧 Notatka dla zespołu: „Błąd:” dopisane do odczytu, bo komunikat ma ten sam początek w `sr-only` co w 3.2 (2026-12-04). Do weryfikacji w testach PO.

### 9.4 Werdykt
- ✅ **Zielona flaga:** to wyjątek przewidziany w 3.3.3. Podpowiedź, jakie jest hasło albo które pole jest złe, ułatwiłaby włamanie, więc ogólny komunikat jest tu właściwy.
- Ramka przy werdykcie: **„Nie każdy brak podpowiedzi to błąd. Przy logowaniu ogólny komunikat chroni konto. Gdyby formularz powiedział »Hasło powinno zaczynać się od R«, pomógłby każdemu, kto próbuje się włamać.”**

🔧 Notatka dla zespołu: w porównaniu „Porównaj z Ally” odpowiedzią Ally jest ✅ Zielona flaga.

**Komentarz Ally:** „Są sekrety, których nie zdradza się nawet na trzeciej randce. Hasło do wspólnego kalendarza jest jednym z nich.”

### 9.5 Kryteria akceptacji testu
- [ ] Komunikat identyczny dla złego e-maila i złego hasła.
- [ ] „Nie pamiętasz hasła?” rozwija tekst w miejscu, bez przenoszenia fokusa.

---

## 10. Do uzupełnienia

- [ ] zweryfikowane transkrypcje dla 3 zestawów. Z testów PO (2026-12-06, D-081) są już: 9A wersja do testu, 9C obie wersje. Pozostałe ułożone według nich, do sprawdzenia:
  - 9A wersja poprawiona (nowy komunikat),
  - 9C wersja do testu w VoiceOverze (czy dochodzi „Więcej informacji”),
  - 9B: jak czytniki czytają „MM/DD/RRRR” i „02/14/2027”; czy NVDA i TalkBack w tej kolejności czytają instrukcję,
  - 9D: rola pola `type="tel"` w VoiceOverze (w odczycie „edycja tekstu”); wersja do testu bez powiązanego komunikatu,
  - 9E: nawiasy i średnik przy domyślnych ustawieniach interpunkcji,
  - 9F: czy VoiceOver czyta wpisany e-mail i rolę „e-mail” (jak w randce 4),
  - [x] „np.” wszystkie czytniki czytają jako „na przykład” (D-083),
  - jak NVDA czyta ukośniki w złej wersji 9B (VoiceOver: „ukośnik”, TalkBack je pomija, D-083),
- [ ] czy dopisek „Błąd:” w `sr-only` nie dubluje się z „nieprawidłowy wpis” w odczycie (wspólne z randką 8),
- [x] próba `aria-atomic` i `aria-relevant` w regionach statusu (D-080): zostaje `aria-atomic="true"`, bez `aria-relevant` (D-086),
- [ ] komunikaty w regionach na żywo (D-082): ogłoszenia po wysłaniu we wszystkich testach,
- [x] wariant b w 9F (D-085): działa, zniknięcie podsumowania nie jest ogłaszane; przyjęty (D-086),
- [x] 9D: ogólne ogłoszenie „Błąd w polu Telefon do przypomnień.” w ukrytym regionie na żywo (D-083),
- [x] werdykt 9C po nowej skali: zostaje 🟡 (decyzja PO, 2026-12-07, D-087),
- [ ] przerwa w pisaniu (D-087): czy około 1 sekundy wystarcza, żeby ogłoszenia nie były przerywane,
- [x] decyzja PO o P-03 (przyjęta, D-075; zmieniona, D-081),
- [x] czy w 9C do opisu pola dochodzi „Więcej informacji” z ikony (tak, NVDA i TalkBack, D-081).
