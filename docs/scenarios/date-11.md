# Scenariusz: Randka 11, „Trzeci raz pyta, jak masz na imię”

Status: **PACZKA C, do akceptacji PO** · Odczyty: **przewidywane, do zastąpienia odczytami z testów PO (D-063)**
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-049, D-050, D-055, D-057, D-058, D-060, D-063, D-066, D-067, D-068, D-074, D-075 · Decyzje PO z 2026-12-04: `sessionStorage` w 11E (3.4), nowa czerwona flaga (2.6, proponowana poprawka wytycznych), 11D bez `autocomplete="off"`

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika przenosimy słowo w słowo.
>
> **Nazwy wersji:** „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 11 |
| Adres strony randki | `/dates/11` |
| Tytuł | Trzeci raz pyta, jak masz na imię |
| Kandydatka | Pani Kreator |
| Kontekst | Pani Kreator zapisuje Was na weekend w górach |
| Obszar wytycznych | Ponowny wpis |
| KS | 3.3.7 Ponowny wpis (A) |
| Narzędzia | czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome |
| Liczba mikro-scen | 6 testów: 11A–11E jako pary (wersja do testu i wersja poprawiona), 11F jako pojedynczy test |

🔧 Notatka dla zespołu: przepływ wieloetapowy według wzoru z randki 10 (`date-10.md`, 3.3). Wszystkie kroki na jednej stronie demo, bez przeładowania (poza testem 11E, gdzie tester sam odświeża stronę).

🔧 Notatka dla zespołu: wszystkie pola w obu wersjach mają poprawne `autocomplete` (randka 5), żeby błąd dotyczył tylko ponownego wpisu (D-006). Autouzupełnianie przeglądarki **nie spełnia** 3.3.7. Kryterium wymaga, żeby to formularz sam uzupełnił dane albo dał je do wybrania. Wyjaśnia to akapit w 2.3.

---

## 2. Treść strony randki (`/dates/11`)

### 2.1 Kandydatka w skrócie
- **Kandydatka:** Pani Kreator
- **Kontekst:** zapisy na weekend w górach
- **Obszar:** Ponowny wpis
- **Kryterium sukcesu:** 3.3.7 Ponowny wpis (A)
- **Powiązane:** Randka 5 (Pani Dostawa) i Randka 10 (Pan Zamówienie).

### 2.2 Scena

> Pani Kreator zapisuje Was na weekend w górach. Formularz ma cztery kroki. W pierwszym pyta, jak masz na imię. W trzecim pyta znowu, jakby pierwszego nie było. Adres do wysyłki podajesz raz, a potem drugi raz do faktury, choć jest dokładnie taki sam.
>
> Gdy wracasz krok, żeby poprawić literówkę, wszystko znika. E-mail musisz wpisać dwa razy i nie wolno go wkleić. A gdy przypadkiem odświeżysz stronę, Pani Kreator patrzy na Ciebie jak na kogoś zupełnie nowego.

**Ally:** „Na trzeciej randce wypada pamiętać, jak ktoś ma na imię. W formularzu tym bardziej”.

### 2.3 A w formularzu to znaczy…

Gdy w jednym procesie (np. formularzu wieloetapowym) potrzebna jest informacja, którą już podano, formularz musi ją **sam uzupełnić** albo dać ją **do wybrania**, np. polem wyboru „Taki sam jak adres wysyłki”. Dane nie mogą też znikać, gdy wracasz do wcześniejszego kroku. Autouzupełnianie w przeglądarce nie wystarczy, bo nie każdy je ma i nie zawsze działa. Wyjątki: gdy ponowne wpisanie jest niezbędne (np. w grze pamięciowej), gdy chodzi o bezpieczeństwo (np. powtórzenie nowego hasła) albo gdy wcześniejsze dane straciły ważność (np. kod SMS).

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 11A: Jak masz na imię?” (tak samo 11B–11F). Pytanie: „Twój werdykt: test 11A” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” | „Wersja poprawiona” |
|---|---|---|---|---|
| 11A | Jak masz na imię? | Imię i nazwisko trzeba wpisać drugi raz. | `/demo/11/11a` | `/demo/11/11a-fixed` |
| 11B | Ten sam adres | Adres do faktury bez opcji „taki sam”. | `/demo/11/11b` | `/demo/11/11b-fixed` |
| 11C | Krok wstecz | Powrót do wcześniejszego kroku kasuje dane. | `/demo/11/11c` | `/demo/11/11c-fixed` |
| 11D | Powtórz, tylko bez ściągania | Powtórzenie e-maila z zablokowanym wklejaniem. | `/demo/11/11d` | `/demo/11/11d-fixed` |
| 11E | Po odświeżeniu | Odświeżenie strony kasuje dane. | `/demo/11/11e` | `/demo/11/11e-fixed` |
| 11F | Nowe hasło, dwa razy | Powtórzenie hasła, które jest wyjątkiem. | `/demo/11/11f` | brak |

### 2.5 Jak sprawdzić?

**Narzędzia:** czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048).

1. **Znajdź procesy wieloetapowe**, w których te same dane mogą być potrzebne więcej niż raz: e-mail, imię i nazwisko, adres do wysyłki i do faktury.
2. **Przejdź cały proces i zanotuj, o co formularz pyta drugi raz.** Czy te dane są już uzupełnione albo do wybrania?
3. **Wróć do wcześniejszego kroku** przyciskiem „Wstecz” albo „Zmień”. Czy wpisane dane zostały?
4. **Odśwież stronę** w trakcie procesu. Czy dane zostały?
5. **Pola „Powtórz e-mail” i podobne:** czy są potrzebne? Jeśli są, czy można w nie wkleić tekst?
6. **Sprawdź wyjątki:** powtórzenie nowego hasła, kod jednorazowy, który wygasł.
7. **Czytnik ekranu:** czy uzupełnione pola są odczytywane z wartością i czy da się je edytować.

### 2.6 Jak ocenić? (skala dla obszaru)

- 🚩 **Czerwona flaga:** formularz blokuje wklejanie w polu, w którym trzeba powtórzyć dane (np. e-mail albo hasło), a blokada nie wynika z wymagań bezpieczeństwa. Szczególnie gdy nie da się też podejrzeć hasła: trzeba je wtedy przepisać na ślepo, a nie każdy zrobi to bezbłędnie.
- 🟡 **Żółta flaga:** dane nie są zapamiętywane w trakcie procesu i trzeba je wpisać ponownie albo znikają po powrocie do wcześniejszego kroku.
- 💬 **Do przegadania:** dane znikają po odświeżeniu strony.

🔧 Notatka dla zespołu: w wytycznych czerwona flaga to „–”. Nowe brzmienie to decyzja PO z 2026-12-04, do zapisania jako proponowana poprawka wytycznych (kolejny wolny numer P). Wyjątek bezpieczeństwa musi być uzasadniony, a nie tylko zadeklarowany.

### 2.7 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 3.3.7 Ponowny wpis (A):** https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html
- **Techniki:**
  - G221: dane z wcześniejszego kroku do wybrania
  - G222: dane z wcześniejszego kroku automatycznie uzupełnione
- **Powiązane:** randka 5 (`autocomplete`), randka 10 (podsumowanie przed wysłaniem)
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

🔧 Notatka dla zespołu: numery technik G221 i G222 sprawdzić w „Understanding 3.3.7” przed budową.

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
Jak w randce 1 (`date-01.md`, 3.1), z numerem randki 11:
- tytuł strony: „Test 11A: Jak masz na imię? · Wersja do testu · Randka w ciemno z formularzem”,
- okruszki: „Randka 11 › Test 11A”,
- na dole wersji do testu (D-060): „Wróć do randki i oceń kandydatkę”, pod nim „Zobacz wersję poprawioną” (11F bez tego linku).

### 3.2 Ramka „Twoja notatka”
„Dane do demo, fikcyjne. Imię: Ola. Nazwisko: Testowa. E-mail: ola.test@example.com. Adres: ul. Kwiatowa 12/3, 00-001 Warszawa.”

### 3.3 Formularz „Weekend w górach” (bazowy, wersja poprawiona)

`h1`: „Weekend w górach”. Kroki według wzoru z randki 10 (3.3):

1. **„Krok 1 z 4: Twoje dane”**
   - „Imię” (`given-name`), „Nazwisko” (`family-name`), „E-mail” (`type="email"`, `email`).
2. **„Krok 2 z 4: Adres do wysyłki”**
   - Tekst nad polami: „Wyślemy Ci mapę szlaków i opaskę na rękę.”
   - „Ulica i numer” (`shipping address-line1`), „Kod pocztowy” (`shipping postal-code`), „Miasto” (`shipping address-level2`).
3. **„Krok 3 z 4: Dane do faktury”**
   - „Imię i nazwisko na fakturze” (`billing name`), uzupełnione z kroku 1 („Ola Testowa”), do edycji.
   - Pole wyboru **„Adres do faktury taki sam jak adres do wysyłki”**, domyślnie zaznaczone. Gdy zaznaczone, pola adresu do faktury są ukryte. Gdy odznaczone, pojawiają się (`billing address-line1`, `billing postal-code`, `billing address-level2`), puste, a fokus zostaje na polu wyboru.
4. **„Krok 4 z 4: Podsumowanie”**
   - Lista `<dl>` z danymi z kroków 1–3, przy każdej grupie „Zmień: [nazwa kroku]”.
   - Przyciski „Wstecz” i **„Wyślij zgłoszenie”**. Po wysłaniu fokus na `h2` „Zgłoszenie wysłane” i tekst: „Do zobaczenia w górach, [imię]!”

- Przejście „Dalej”/„Wstecz”/„Zmień” zachowuje wszystkie dane.
- Walidacja nie jest tematem randki. Puste pola nie blokują przejścia.
- Każda wersja do testu różni się od bazy tylko opisanym błędem.

### 3.4 Przechowywanie danych (decyzja do zapisania)

Tylko test 11E (wersja poprawiona) zapisuje dane formularza **w `sessionStorage`** pod kluczem z prefiksem demo (np. `fbd-demo-11e`), żeby przetrwały odświeżenie. Dane znikają po zamknięciu karty. Pod przyciskami jest przycisk „Wyczyść formularz”, który usuwa zapisane dane.

🔧 Notatka dla zespołu: produkt zakłada przechowywanie tylko w przeglądarce (werdykty w `localStorage`). `sessionStorage` jest zgodne z tym założeniem, ale to nowe użycie, więc trzeba je zapisać jako decyzję. Wszystkie inne dema nie zapisują niczego.

---

## 4. Test 11A: „Jak masz na imię?”

**Cel:** dane z kroku 1 trzeba wpisać ponownie w kroku 3.

### 4.1 Wspólne elementy
- Kontekst (obie wersje): „Pani Kreator prosi o dane do faktury.”
- Formularz z 3.3.

### 4.2 Zła wersja (`/demo/11/11a`)
- **Błąd:** w kroku 3 pole „Imię i nazwisko na fakturze” jest puste.

### 4.3 Dobra wersja (`/demo/11/11a-fixed`)
- Pole uzupełnione wartością z kroku 1 („Ola Testowa”), do edycji.

### 4.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wypełnij krok 1 danymi z ramki „Twoja notatka” i przejdź do kroku 3.
   2. Zanotuj, czy imię i nazwisko trzeba wpisać ponownie.
2. **Klawiatura (bez czytnika ekranu):**
   1. To samo klawiaturą. Sprawdź, czy uzupełnione pole da się zmienić.
3. **Czytnik ekranu:**
   1. **NVDA, VoiceOver, TalkBack:** w kroku 3 przejdź do pola „Imię i nazwisko na fakturze”. Zanotuj, co słychać.

### 4.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Krok 3, pole z imieniem | „Imię i nazwisko na fakturze, pole edycji, puste” | „Imię i nazwisko na fakturze, pole edycji, Ola Testowa” |

### 4.6 Werdykt
- 🟡 **Żółta flaga (Znaczący):** imię i nazwisko podane w kroku 1 trzeba wpisać ponownie w kroku 3.

**Komentarz Ally:** „Przedstawiłam się na samym początku. Jeśli pyta drugi raz, to chyba nie słuchała.”

### 4.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest puste pole w kroku 3.

---

## 5. Test 11B: „Ten sam adres”

**Cel:** adres do faktury trzeba wpisać ponownie, choć jest taki sam jak adres do wysyłki.

### 5.1 Wspólne elementy
- Kontekst (obie wersje): „Pani Kreator potrzebuje adresu do faktury.”
- Formularz z 3.3.

### 5.2 Zła wersja (`/demo/11/11b`)
- **Błąd:** w kroku 3 nie ma pola wyboru „Adres do faktury taki sam jak adres do wysyłki”. Pola adresu do faktury są widoczne i puste.

### 5.3 Dobra wersja (`/demo/11/11b-fixed`)
- Pole wyboru jak w 3.3, domyślnie zaznaczone.

### 5.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wypełnij adres w kroku 2 i przejdź do kroku 3. Zanotuj, czy możesz użyć tego samego adresu bez wpisywania.
2. **Klawiatura (bez czytnika ekranu):**
   1. W kroku 3 przejdź Tabem przez pola. W wersji z polem wyboru odznacz je Spacją i sprawdź, czy pojawiają się pola adresu.
3. **Czytnik ekranu:**
   1. **NVDA, VoiceOver, TalkBack:** przejdź przez krok 3. Zanotuj, co słychać.

### 5.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Krok 3 | „Ulica i numer, pole edycji, puste” i kolejne puste pola adresu | „Adres do faktury taki sam jak adres do wysyłki, pole wyboru, zaznaczone” |
| Na podsumowaniu | adres do faktury tylko, jeśli wpisano go ponownie | adres do faktury taki jak do wysyłki |

🔧 Notatka dla zespołu: etykiety pól adresu do faktury w kroku 3 są takie same jak w kroku 2 („Ulica i numer” itd.), ale są w `fieldset` z legendą „Adres do faktury”. Czytniki mogą odczytać legendę przy pierwszym polu. Dokładny odczyt po testach PO (D-068).

### 5.6 Werdykt
- 🟡 **Żółta flaga (Znaczący):** ten sam adres trzeba wpisać drugi raz, bo formularz nie daje go do wybrania.

**Komentarz Ally:** „Mieszkam tam, gdzie mieszkałam dwa kroki temu. Wystarczyłby jeden znaczek w polu wyboru.”

### 5.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest brak pola wyboru (pola adresu widoczne od razu).

---

## 6. Test 11C: „Krok wstecz”

**Cel:** po powrocie do wcześniejszego kroku dane znikają.

### 6.1 Wspólne elementy
- Kontekst (obie wersje): „W kroku 2 zauważasz literówkę w imieniu.”
- Formularz z 3.3.

### 6.2 Zła wersja (`/demo/11/11c`)
- **Błąd:** „Wstecz” i „Zmień: …” pokazują wcześniejszy krok z pustymi polami. Dane z tego kroku trzeba wpisać od nowa.

### 6.3 Dobra wersja (`/demo/11/11c-fixed`)
- Dane zostają (jak w 3.3).

### 6.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wypełnij krok 1, przejdź do kroku 2 i wypełnij go.
   2. Kliknij „Wstecz”. Zanotuj, czy dane w kroku 1 zostały.
   3. Przejdź do podsumowania i kliknij „Zmień: Adres do wysyłki”. Zanotuj, czy adres został.
2. **Klawiatura (bez czytnika ekranu):**
   1. To samo klawiaturą.
3. **Czytnik ekranu:**
   1. **NVDA, VoiceOver, TalkBack:** po powrocie przejdź przez pola. Zanotuj wartości.

### 6.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Krok 1 po „Wstecz” | „Imię, pole edycji, puste” | „Imię, pole edycji, Ola” |

### 6.6 Werdykt
- 🟡 **Żółta flaga (Znaczący):** dane znikają po powrocie do wcześniejszego kroku, więc trzeba je wpisać ponownie.

**Komentarz Ally:** „Odwróciłam się na chwilę, a ona zapomniała całą naszą rozmowę.”

### 6.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest czyszczenie pól przy powrocie.

---

## 7. Test 11D: „Powtórz, tylko bez ściągania”

**Cel:** pole „Powtórz e-mail” bez uzasadnienia, z zablokowanym wklejaniem.

### 7.1 Wspólne elementy
- Kontekst (obie wersje): „Pani Kreator chce mieć pewność, że e-mail jest poprawny.”
- Formularz z 3.3.

### 7.2 Zła wersja (`/demo/11/11d`)
- **Błąd:** w kroku 1 pod polem „E-mail” jest pole **„Powtórz e-mail”** (`autocomplete="email"`, jak w polu „E-mail”), puste, z zablokowanym wklejaniem (zdarzenie `paste` anulowane). Przy próbie wklejenia nic się nie dzieje i nie ma żadnego komunikatu.

🔧 Notatka dla zespołu: to jeden błąd z dwoma objawami (dodatkowe pole, którego nie da się wypełnić wklejeniem). Celowo bez komunikatu o blokadzie, bo to typowy wzorzec. Bez `autocomplete="off"` (decyzja PO z 2026-12-04), żeby nie dokładać błędu 1.3.5. Jeśli Chrome podpowie e-mail w tym polu, to nie zmienia oceny: formularz sam niczego nie uzupełnia, a wklejanie jest zablokowane.

### 7.3 Dobra wersja (`/demo/11/11d-fixed`)
- Brak pola „Powtórz e-mail”. Poprawność e-maila sprawdzasz na podsumowaniu (krok 4), gdzie e-mail jest widoczny z „Zmień: Twoje dane”.

### 7.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wpisz e-mail, skopiuj go i spróbuj wkleić w kolejne pole (jeśli jest).
2. **Klawiatura (bez czytnika ekranu):**
   1. To samo skrótami (Ctrl + C i Ctrl + V albo Cmd + C i Cmd + V).
3. **Czytnik ekranu:**
   1. **NVDA, VoiceOver, TalkBack:** przejdź przez krok 1 i zanotuj, o co pyta formularz. Na podsumowaniu sprawdź, czy słyszysz swój e-mail.

### 7.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Krok 1 | „E-mail, pole edycji”, „Powtórz e-mail, pole edycji, puste”. Wklejenie nic nie zmienia | tylko „E-mail, pole edycji” |
| Podsumowanie | e-mail widoczny | „E-mail, ola.test@example.com”, „Zmień: Twoje dane, przycisk” |

### 7.6 Werdykt
- 🚩 **Czerwona flaga (Krytyczny):** formularz każe wpisać ten sam e-mail drugi raz i blokuje wklejanie, choć nie wymagają tego względy bezpieczeństwa. Trzeba go przepisać znak po znaku.

**Komentarz Ally:** „Powtórzyć mogę, ale z pamięci, literka po literce? To już nie randka, to dyktando.”

### 7.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest dodatkowe pole z blokadą wklejania.

---

## 8. Test 11E: „Po odświeżeniu”

**Cel:** dane znikają po odświeżeniu strony.

### 8.1 Wspólne elementy
- Kontekst (obie wersje): „Przypadkiem odświeżasz stronę w połowie zapisów.”
- Formularz z 3.3. Przycisk „Wyczyść formularz” w obu wersjach (w złej wersji czyści pola na stronie).

### 8.2 Zła wersja (`/demo/11/11e`)
- **Błąd:** dane nie są nigdzie zapisywane. Po odświeżeniu formularz wraca do kroku 1 z pustymi polami.

🔧 Notatka dla zespołu: Chrome czasem sam przywraca wartości pól po odświeżeniu. Żeby demo działało przewidywalnie, nie używamy `autocomplete="off"` (to zmieniłoby 1.3.5). Zamiast tego skrypt przy załadowaniu strony czyści pola i pokazuje krok 1. Do sprawdzenia w Chrome.

### 8.3 Dobra wersja (`/demo/11/11e-fixed`)
- Dane zapisywane w `sessionStorage` (3.4) przy każdej zmianie pola. Po odświeżeniu formularz wraca do tego samego kroku z wypełnionymi polami, a fokus jest na nagłówku kroku.

### 8.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wypełnij krok 1 i krok 2.
   2. Odśwież stronę (F5 albo Cmd + R). Zanotuj, w którym kroku jesteś i czy dane zostały.
2. **Klawiatura (bez czytnika ekranu):**
   1. To samo. Zanotuj, gdzie jest fokus po odświeżeniu.
3. **Czytnik ekranu:**
   1. **NVDA, VoiceOver, TalkBack:** po odświeżeniu zanotuj, co słychać i jakie wartości mają pola.

### 8.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po odświeżeniu | „Krok 1 z 4: Twoje dane”, puste pola | „Krok 2 z 4: Adres do wysyłki, nagłówek, poziom 2”, pola wypełnione |

### 8.6 Werdykt
- 💬 **Do przegadania (Marginalny):** dane znikają po odświeżeniu strony. To nie zawsze błąd wymagany przez kryterium, ale utrudnia życie, zwłaszcza w długich procesach.

**Komentarz Ally:** „Jedno mrugnięcie i znowu jesteśmy nieznajomymi. Rozumiem, że to trudne, ale da się lepiej.”

### 8.7 Kryteria akceptacji testu
- [ ] Zła wersja: brak zapisu danych.
- [ ] Dobra wersja: `sessionStorage` z prefiksem, przycisk „Wyczyść formularz” usuwa zapisane dane.

---

## 9. Test 11F: „Nowe hasło, dwa razy” (zielona flaga)

**Cel:** pokazać wyjątek. Powtórzenie nowego hasła ze względów bezpieczeństwa nie jest błędem 3.3.7.

**Typ:** pojedyncza wersja (`/demo/11/11f`), z banerem wersji do testu. Bez wersji poprawionej.

### 9.1 Elementy
- `h1`: „Konto na wyjazd”
- Kontekst: „Pani Kreator zakłada Ci konto, żeby zobaczyć plan wyjazdu.”
- Pola: „E-mail” (`email`, uzupełniony z ramki), „Nowe hasło” (`type="password"`, `autocomplete="new-password"`), „Powtórz nowe hasło” (`type="password"`, `autocomplete="new-password"`).
- Przy każdym polu hasła przycisk **„Pokaż hasło”** (D-075: zwykły przycisk, zmienia typ pola i treść na „Ukryj hasło”, bez `aria-pressed`).
- Wklejanie dozwolone w obu polach.
- Przycisk **„Załóż konto”**. Walidacja według wzoru wielopolowego (randki 8 i 9): fokus na pierwsze błędne pole.
  - Puste pole (D-075): „Wpisz nowe hasło.” / „Powtórz nowe hasło.”
  - Różne hasła: pod polem „Powtórz nowe hasło”: „Hasła się różnią. Wpisz to samo hasło w obu polach.”
  - Sukces pod przyciskiem: „Konto założone. Plan wyjazdu czeka w skrzynce.”

### 9.2 Kroki testera
1. **Mysz:** wpisz hasło w obu polach. Sprawdź „Pokaż hasło” i wklejanie.
2. **Klawiatura (bez czytnika ekranu):** to samo klawiaturą.
3. **Czytnik ekranu:**
   1. **NVDA, VoiceOver, TalkBack:** przejdź przez pola i wyślij formularz z różnymi hasłami. Zanotuj, co słychać.

### 9.3 Oczekiwany wynik
- „Nowe hasło, pole hasła”, „Pokaż hasło, przycisk”, „Powtórz nowe hasło, pole hasła”.
- Przy różnych hasłach fokus na „Powtórz nowe hasło” i odczyt błędu.

### 9.4 Werdykt
- ✅ **Zielona flaga:** powtórzenie nowego hasła to wyjątek dla bezpieczeństwa. Formularz pozwala wkleić hasło i je pokazać, więc nie utrudnia bardziej, niż trzeba.
- Ramka przy werdykcie: **„3.3.7 ma wyjątki: ponowne wpisanie jest niezbędne, służy bezpieczeństwu albo wcześniejsze dane straciły ważność (np. kod SMS). Powtórzenie nowego hasła to wyjątek dla bezpieczeństwa. Nadal warto pozwolić na wklejanie i pokazanie hasła.”**

🔧 Notatka dla zespołu: ramka nawiązuje do 3.3.8 (randka 12) przez wklejanie. Nie dodawać tam linku, bo randka 12 jest jeszcze w scenariuszu.

**Komentarz Ally:** „O hasło może zapytać dwa razy. To nie zapominalstwo, to ostrożność.”

### 9.5 Kryteria akceptacji testu
- [ ] Wklejanie działa w obu polach hasła.
- [ ] „Pokaż hasło” zgodnie z D-075.

---

## 10. Do uzupełnienia

- [ ] zapis decyzji o `sessionStorage` w 11E (3.4),
- [ ] sprawdzenie numerów technik G221 i G222,
- [ ] zachowanie Chrome przy odświeżaniu w 11E,
- [ ] odczyty z testów PO dla 11A–11F (D-063), zwłaszcza odczyt legendy w 11B.
