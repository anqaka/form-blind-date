# Scenariusz: Randka 4, „Catfishing”

Status: **PACZKA B, do akceptacji PO** · Transkrypcje: **niezweryfikowane (≈)**
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-050

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 4 |
| Adres strony randki | `/dates/04` |
| Tytuł | Catfishing |
| Kandydat | Pan Profil |
| Kontekst | Pan Profil uzupełnia swój profil w aplikacji randkowej |
| Obszar wytycznych | Etykieta i instrukcje są zdefiniowane programistycznie (w kodzie) |
| KS | 1.3.1 Informacje i relacje (A), 3.3.2 Etykiety lub instrukcje (A), 4.1.2 Nazwa, rola, wartość (A). Pomocniczo: 2.5.3 Etykieta w nazwie (A) |
| Narzędzia | skanery dostępności, drzewo dostępności w DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome |
| Liczba mikro-scen | 7 testów (4A–4G), każdy jako para: wersja do testu i wersja poprawiona |

🔧 Notatka dla zespołu: to najbardziej techniczna randka. **Wizualnie wersje do testu i wersje poprawione wyglądają tak samo** (to jest sedno „catfishingu”: na zdjęciu wszystko się zgadza). Różnica jest tylko w kodzie, więc w każdym teście jest grupa „Narzędzia” z drzewem dostępności w DevTools. Granica z randką 1: tam etykiety nie ma albo nie widać. Tutaj widać ją zawsze, a sprawdzamy, czy jest powiązana w kodzie i czy kod mówi to samo co ekran.

🔧 Notatka dla zespołu: zmiana kontekstu względem opisu z czatu. Zamiast „edycji profilu użytkownika” jest profil w aplikacji randkowej, bo pasuje do „catfishingu”.

---

## 2. Treść strony randki (`/dates/04`)

### 2.1 Kandydat w skrócie
- **Kandydat:** Pan Profil
- **Kontekst:** profil w aplikacji randkowej
- **Obszar:** Etykieta i instrukcje są zdefiniowane programistycznie
- **Kryteria sukcesu:** 1.3.1 Informacje i relacje (A), 3.3.2 Etykiety lub instrukcje (A), 4.1.2 Nazwa, rola, wartość (A)

### 2.2 Scena

> Na zdjęciach w aplikacji Pan Profil wygląda świetnie: schludne podpisy przy każdym polu, eleganckie grupy, pomocna podpowiedź pod opisem. Umawiacie się. Na żywo przedstawia się jako „input_23”.
>
> Podpowiedź o opisie zna tylko z widzenia, bo nikt ich sobie nie przedstawił. Przyciski opcji niby stoją razem, ale każdy udaje, że nie zna pozostałych. Gwiazdki przy polach są tylko dla ozdoby. A kiedy pytasz, kiedy ma czas, pokazuje tabelkę, w której nic nie jest podpisane. Czasem za to powtarza się jak echo: „E-mail… e-mail”.

**Ally:** „Na zdjęciu wszystko się zgadza. Tylko technologie wspomagające poznały zupełnie inną osobę”.

### 2.3 A w formularzu to znaczy…

Widoczna etykieta to dopiero połowa. Druga połowa to **kod**: etykieta musi być powiązana z polem (`<label for>`, `aria-labelledby` albo `aria-label`), a nazwa w kodzie musi zawierać to, co widać na ekranie. Instrukcje są powiązane z polem przez `aria-describedby`. Grupy przycisków opcji i pól wyboru mają nazwę grupy (`fieldset` i `legend` albo `role="group"` z nazwą). Pola obowiązkowe są oznaczone w kodzie (`required` albo `aria-required`). Pola w tabeli mają nazwy wynikające z nagłówków wierszy i kolumn. Technologie wspomagające znają tylko to, co jest w kodzie.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 4A: Podpis tylko na zdjęciu” (tak samo 4B–4G). Pytanie: „Twój werdykt: test 4A” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty) |
|---|---|---|---|---|
| 4A | Podpis tylko na zdjęciu | Etykieta widoczna, ale niepowiązana z polem. | `/demo/04/4a` | `/demo/04/4a-fixed` |
| 4B | Przedstawia się jako input_23 | Nazwa w kodzie inna niż widoczna etykieta. | `/demo/04/4b` | `/demo/04/4b-fixed` |
| 4C | Podpowiedź z widzenia | Instrukcja widoczna, ale niepowiązana z polem. | `/demo/04/4c` | `/demo/04/4c-fixed` |
| 4D | Każdy sobie | Przyciski opcji bez grupy w kodzie. | `/demo/04/4d` | `/demo/04/4d-fixed` |
| 4E | Gwiazdki dla ozdoby | Pola obowiązkowe oznaczone tylko wizualnie. | `/demo/04/4e` | `/demo/04/4e-fixed` |
| 4F | Grafik bez podpisów | Pola w tabeli bez nagłówków i nazw. | `/demo/04/4f` | `/demo/04/4f-fixed` |
| 4G | Echo | Etykieta odczytywana dwa razy. | `/demo/04/4g` | `/demo/04/4g-fixed` |

### 2.5 Jak sprawdzić?

**Narzędzia:** skanery dostępności, drzewo dostępności w DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048).

1. **Skaner dostępności:** sprawdź, czy nie zgłasza błędów typu „Elementy formularza muszą mieć etykiety”, „Pola wprowadzania danych muszą mieć nazwy dostępne”, „Elementy select muszą mieć nazwy dostępne”.
2. **Etykieta wizualna a etykieta w kodzie.** Dla każdego pola sprawdź, czy:
   1. jest widoczna etykieta,
   2. jest powiązana w kodzie przez `<label for>`, `aria-labelledby` albo `aria-label`,
   3. przy `aria-labelledby` wskazany tekst jest zgodny z widoczną etykietą albo ją zawiera.
3. **Drzewo dostępności w DevTools:** kliknij każde pole i sprawdź, czy „Nazwa” jest sensowna i niepusta.
4. **Ukryte etykiety:** jeśli etykiety nie widać, sprawdź, czy jest w kodzie (`aria-label`, `aria-labelledby`) i czy jest zrozumiała.
5. **Grupy:** grupy przycisków opcji i pól wyboru mają nazwę (`legend` w `fieldset` albo `role="group"` z `aria-labelledby` lub `aria-label`).
6. **Formularze w tabeli:** komórki z polami są powiązane z nagłówkami kolumn i wierszy (`scope="col"` i `scope="row"` albo `id` i `headers`).
7. **Instrukcje:** dodatkowe podpowiedzi są powiązane z polem przez `aria-describedby` i odczytywane po przejściu do pola Tabem.
8. **Czytnik ekranu:** przejdź Tabem do każdego pola (na TalkBack przesuwaj palcem). Czytnik musi odczytać etykietę, gdy pole dostaje fokus.
9. **Pola obowiązkowe:** są oznaczone wizualnie (z wyjaśnieniem oznaczenia) i w kodzie (`required` albo `aria-required`).

### 2.6 Jak ocenić? (skala dla obszaru)

- 🚩 **Czerwona flaga:** brak etykiety, etykieta podana wyłącznie wizualnie, etykieta w kodzie różni się od widocznej albo etykieta nie jest unikalna.
- 🟡 **Żółta flaga:** przyciski opcji i pola wyboru nie są poprawnie zgrupowane (choć działają), brakuje informacji o polach obowiązkowych, instrukcje nie są powiązane z polami albo etykieta (nie placeholder) znika przy interakcji.
- 💬 **Do przegadania:** etykieta jest odczytywana dwa razy, nie wszystkie instrukcje są dostępne dla technologii wspomagających albo powiązania są niepełne, ale częściowo zrozumiałe i pomocne.

### 2.7 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 1.3.1 Informacje i relacje (A):** https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
- **KS 3.3.2 Etykiety lub instrukcje (A):** https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
- **KS 4.1.2 Nazwa, rola, wartość (A):** https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
- **KS 2.5.3 Etykieta w nazwie (A), powiązane:** https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html
- **Techniki:**
  - H44: element `label` powiązany z kontrolką formularza
  - ARIA16: `aria-labelledby` jako nazwa kontrolki
  - ARIA9: `aria-labelledby` łączący etykietę z kilku fragmentów tekstu
  - ARIA1: `aria-describedby` jako opis kontrolki
  - H71: `fieldset` i `legend` dla grup kontrolek
  - ARIA17: role grupujące dla powiązanych kontrolek
  - ARIA2: oznaczenie pola obowiązkowego przez `aria-required`
  - H63: atrybut `scope` łączący komórki z nagłówkami
- **Więcej:** https://webaim.org/techniques/forms/controls
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
Jak w randce 1 (`date-01.md`, 3.1), z numerem randki 4:
- tytuł strony: „Test 4A: Podpis tylko na zdjęciu · Wersja do testu · Randka w ciemno z formularzem” / „… · Wersja poprawiona · …”,
- okruszki: „Randka 4 › Test 4A”,
- link „Wróć do randki 4”, banery, informacja, „Co sprawdzić”, „Co mówi czytnik ekranu”, link do drugiej wersji,
- na końcu wersji do testu: „Wróć do randki i oceń kandydata”.

### 3.2 Zasada wspólna dla całej randki
**Obie wersje każdego testu wyglądają na ekranie identycznie.** Różnią się wyłącznie kodem. Automatyczne porównanie obu wersji sprawdza też, że zrzuty ekranu są takie same.

### 3.3 Formularz „Twój profil” (4A, 4B)

| Pole | Widoczna etykieta | Typ | Atrybuty |
|---|---|---|---|
| imię | Imię wyświetlane w profilu | text | `autocomplete="given-name"` |
| miasto | Miasto | text | `autocomplete="address-level2"` |
| e-mail | E-mail | email | `autocomplete="email"` |

Przycisk: **„Zapisz profil”**. Po zapisaniu (przechwyconym w JS) region statusu (obecny od załadowania strony): **„Profil zapisany. Wygląda świetnie, przynajmniej na zdjęciu.”** Fokus zostaje na przycisku. W całej randce ten sam wzór komunikatu.

---

## 4. Test 4A: „Podpis tylko na zdjęciu”

**Cel:** etykieta widoczna, ale niepowiązana z polem.

### 4.1 Wspólne elementy
- `h1`: „Twój profil”
- Kontekst (obie wersje): „Pan Profil uzupełnia podstawowe dane.”
- Formularz z 3.3.

### 4.2 Zła wersja (`/demo/04/4a`)
- **Błąd:** etykiety są zwykłym tekstem (`<div>` nad polem), bez `<label for>`, `aria-labelledby` i `aria-label`. Kliknięcie w tekst etykiety nie przenosi fokusa do pola.

### 4.3 Dobra wersja (`/demo/04/4a-fixed`)
- Te same etykiety jako `<label for>`.

### 4.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Kliknij w tekst etykiety „Miasto”. Zanotuj, czy kursor trafił do pola.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola. Zanotuj, czy wizualnie widać różnicę między wersjami.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem przez pola i zanotuj, co słychać.
   2. **VoiceOver:** przejdź Tabem przez pola i zanotuj, co słychać.
   3. **TalkBack:** przesuwaj palcem przez stronę. Zanotuj, czy etykieta jest odczytywana razem z polem, czy osobno.
4. **Narzędzia:**
   1. W DevTools (panel Accessibility) sprawdź „Nazwę” każdego pola.
   2. Uruchom skaner dostępności i zanotuj, co zgłasza.

### 4.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Tab przez pola | ≈ „Pole edycji” (bez nazwy) | ≈ „Imię wyświetlane w profilu, pole edycji”, „Miasto, pole edycji”, „E-mail, pole edycji” |
| TalkBack | etykieta jako osobny tekst ≈ „Miasto”, a dopiero potem ≈ „Pole edycji” | ≈ „Miasto, pole edycji” |
| DevTools i skaner | „Nazwa” pusta, skaner zgłasza brak etykiety | „Nazwa” to tekst etykiety, skaner bez błędu |

🔧 Notatka dla zespołu: platformy wierszy: „Tab przez pola” → Windows i macOS (bez pola `platform`), „TalkBack” → Android.

### 4.6 Werdykt
- 🚩 **Czerwona flaga:** etykieta jest podana wyłącznie wizualnie.

**Komentarz Ally:** „Na zdjęciu podpis się zgadza. Szkoda, że pole nigdy nie dowiedziało się, jak ma na imię.”

### 4.7 Kryteria akceptacji testu
- [ ] Wersje identyczne na ekranie.
- [ ] Zła wersja: pola bez nazwy dostępnej (DevTools).

---

## 5. Test 4B: „Przedstawia się jako input_23”

**Cel:** nazwa w kodzie różni się od widocznej etykiety.

### 5.1 Wspólne elementy
- `h1`: „Twój profil”
- Kontekst (obie wersje): „Pan Profil uzupełnia podstawowe dane.”
- Formularz z 3.3, wszystkie etykiety jako `<label for>`.

### 5.2 Zła wersja (`/demo/04/4b`)
- **Błąd:** pole „E-mail” ma dodatkowo `aria-label="input_23"`, które nadpisuje widoczną etykietę. Pozostałe pola bez zmian.

### 5.3 Dobra wersja (`/demo/04/4b-fixed`)
- Bez `aria-label`. Nazwa pola pochodzi z `<label for>`.

### 5.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Spójrz na formularz. Czy coś zdradza różnicę między wersjami?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola. Zanotuj, czy wizualnie widać różnicę.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pola „E-mail” i zanotuj, co słychać.
   2. **VoiceOver:** przejdź do pola „E-mail” i zanotuj, co słychać.
   3. **TalkBack:** przesuń palcem do pola „E-mail” i zanotuj, co TalkBack ogłasza.
4. **Narzędzia:**
   1. W DevTools sprawdź „Nazwę” pola „E-mail” i skąd pochodzi (panel Accessibility pokazuje źródło nazwy).
   2. Jeśli masz sterowanie głosem (Sterowanie głosem w macOS, Voice Access w Androidzie), powiedz „kliknij E-mail” i zanotuj, co się stało.

### 5.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Pole „E-mail” | ≈ „input_23, pole edycji” | ≈ „E-mail, pole edycji” |
| DevTools | „Nazwa”: „input_23”, źródło: `aria-label` | „Nazwa”: „E-mail”, źródło: `label` |
| Sterowanie głosem | „kliknij E-mail” nie znajduje pola | „kliknij E-mail” przenosi do pola |

### 5.6 Werdykt
- 🚩 **Czerwona flaga:** etykieta w kodzie różni się od widocznej. Użytkownik czytnika słyszy co innego, niż widać, a osoba sterująca głosem nie może wywołać pola po nazwie.

**Komentarz Ally:** „Na zdjęciu »E-mail«, na żywo »input_23«. To nie jest drobna różnica, to klasyczny catfishing.”

### 5.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest `aria-label` na polu „E-mail”.

---

## 6. Test 4C: „Podpowiedź z widzenia”

**Cel:** instrukcja widoczna pod polem, ale niepowiązana z nim w kodzie.

### 6.1 Wspólne elementy
- `h1`: „O mnie”
- Kontekst (obie wersje): „Pan Profil pisze kilka zdań o sobie.”
- Pole `textarea` z etykietą **„O mnie”** (`<label for>`), 5 wierszy, a pod nim instrukcja: **„Napisz co najmniej 50 znaków. Nie podawaj numeru telefonu ani adresu.”**
- Przycisk „Zapisz profil”, komunikat jak w 3.3.

### 6.2 Zła wersja (`/demo/04/4c`)
- **Błąd:** instrukcja jest zwykłym akapitem pod polem, bez `aria-describedby`.

### 6.3 Dobra wersja (`/demo/04/4c-fixed`)
- Pole ma `aria-describedby` wskazujące instrukcję.

### 6.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Przeczytaj instrukcję. Czy wizualnie widać różnicę między wersjami?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola. Zanotuj, czy instrukcja jest widoczna obok.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pola „O mnie”. Zanotuj, czy instrukcja jest odczytywana razem z polem.
   2. **VoiceOver:** przejdź do pola i zanotuj, czy instrukcja jest odczytywana (może pojawić się po krótkiej pauzie).
   3. **TalkBack:** przesuń palcem do pola. Zanotuj, czy instrukcja jest odczytywana razem z polem.
4. **Narzędzia:**
   1. W DevTools sprawdź „Opis” pola (Description).

### 6.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wejście w pole | ≈ „O mnie, pole edycji, wiele wierszy” | ≈ „O mnie, pole edycji, wiele wierszy. Napisz co najmniej 50 znaków. Nie podawaj numeru telefonu ani adresu.” |
| DevTools | „Opis” pusty | „Opis”: tekst instrukcji |

### 6.6 Werdykt
- 🟡 **Żółta flaga:** instrukcja nie jest powiązana z polem, więc użytkownik czytnika usłyszy ją tylko, jeśli trafi na nią przypadkiem.

**Komentarz Ally:** „Podpowiedź stoi tuż obok, ale nikt jej nie przedstawił polu. Znają się tylko z widzenia.”

### 6.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest brak `aria-describedby`.

---

## 7. Test 4D: „Każdy sobie”

**Cel:** przyciski opcji z widocznym pytaniem, ale bez grupy w kodzie.

### 7.1 Wspólne elementy
- `h1`: „Ulubiona pora randki”
- Kontekst (obie wersje): „Pan Profil zaznacza, kiedy najchętniej się umawia.”
- Widoczne pytanie nad opcjami: **„Kiedy najchętniej się umawiasz?”**. Trzy przyciski opcji z podpisami (`<label for>`): „Rano” · „Po południu” · „Wieczorem”. Przycisk „Zapisz profil”, region statusu: „Zapisano: [opcja]”. Fokus zostaje na przycisku.

### 7.2 Zła wersja (`/demo/04/4d`)
- **Błąd:** pytanie jest zwykłym akapitem (`<p>`), a opcje nie są w `fieldset` ani w `role="group"` / `role="radiogroup"` z nazwą. Opcje mają wspólną nazwę `name`, więc działają jak grupa (strzałki działają).

### 7.3 Dobra wersja (`/demo/04/4d-fixed`)
- `fieldset` z `legend` „Kiedy najchętniej się umawiasz?” (wizualnie tak samo jak akapit w złej wersji).

### 7.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Spójrz na pytanie i opcje. Czy wizualnie widać różnicę między wersjami?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do opcji i poruszaj się strzałkami. Zanotuj, czy obie wersje działają tak samo.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pierwszej opcji. Zanotuj, czy przed nią słychać pytanie.
   2. **VoiceOver:** przejdź do pierwszej opcji. Zanotuj, czy słychać pytanie.
   3. **TalkBack:** przesuń palcem do pierwszej opcji. Zanotuj, czy TalkBack ogłasza pytanie albo nazwę grupy.
4. **Narzędzia:**
   1. W DevTools sprawdź, czy opcje są w elemencie z rolą „group” albo „radiogroup” i jaką ma nazwę.

### 7.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Tab do pierwszej opcji | ≈ „Rano, przycisk opcji, niezaznaczony, 1 z 3”. Bez pytania | ≈ „Kiedy najchętniej się umawiasz?, grupa. Rano, przycisk opcji, niezaznaczony, 1 z 3” |

🔧 Notatka dla zespołu: różnica względem testu 1D: tam pytania nie było w ogóle (🚩 czerwona flaga). Tu pytanie widać, tylko nie jest powiązane w kodzie (🟡 żółta flaga według wytycznych).

### 7.6 Werdykt
- 🟡 **Żółta flaga:** przyciski opcji nie są poprawnie zgrupowane. Działają, ale użytkownik czytnika nie słyszy pytania, na które odpowiada.

**Komentarz Ally:** „Stoją obok siebie, ale udają, że się nie znają. Trudno zgadnąć, że to odpowiedzi na to samo pytanie.”

### 7.7 Kryteria akceptacji testu
- [ ] Wersje identyczne na ekranie (legenda wystylowana jak akapit).
- [ ] W obu wersjach strzałki przenoszą między opcjami.

---

## 8. Test 4E: „Gwiazdki dla ozdoby”

**Cel:** pola obowiązkowe oznaczone tylko wizualnie.

### 8.1 Wspólne elementy
- `h1`: „Twój profil”
- Kontekst (obie wersje): „Pan Profil zaznaczył, które pola są obowiązkowe.”
- Nad formularzem: **„* oznacza pole obowiązkowe”**. Formularz z 3.3. „Imię wyświetlane w profilu *” i „E-mail *” są obowiązkowe, „Miasto” jest opcjonalne.
- Walidacja: po „Zapisz profil” z pustym polem obowiązkowym pod nim pojawia się tekst błędu „To pole jest obowiązkowe.” (powiązany przez `aria-describedby`, z `aria-invalid="true"`), a fokus przechodzi na pierwsze pole z błędem. Identycznie w obu wersjach.

### 8.2 Zła wersja (`/demo/04/4e`)
- **Błąd:** pola obowiązkowe nie mają `required` ani `aria-required`. Formularz ma `novalidate`, a walidacja jest nasza (3.1), więc działa tak samo.

### 8.3 Dobra wersja (`/demo/04/4e-fixed`)
- Pola obowiązkowe mają `aria-required="true"` (formularz nadal z `novalidate`, żeby walidacja była identyczna).

🔧 Notatka dla zespołu: używamy `aria-required`, a nie `required`, żeby przeglądarka nie pokazywała własnych dymków i obie wersje zachowywały się tak samo.

### 8.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Spójrz na formularz. Czy wiesz, które pola są obowiązkowe?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola. Zanotuj, czy obie wersje wyglądają tak samo.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pola „E-mail” i zanotuj, czy słychać „wymagane”.
   2. **VoiceOver:** przejdź do pola „E-mail” i zanotuj, czy słychać „wymagane”.
   3. **TalkBack:** przesuń palcem do pola „E-mail” i zanotuj, czy TalkBack ogłasza, że pole jest wymagane.
4. **Narzędzia:**
   1. W DevTools sprawdź, czy pole ma właściwość „required”.

### 8.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Pole „E-mail” | ≈ „E-mail gwiazdka, pole edycji” | ≈ „E-mail gwiazdka, pole edycji, wymagane” |

### 8.6 Werdykt
- 🟡 **Żółta flaga:** brakuje informacji o polach obowiązkowych w kodzie. Gwiazdka bywa odczytywana, ale czytnik nie mówi, że pole jest wymagane.

**Komentarz Ally:** „Gwiazdki ładnie wyglądają w opisie profilu. Tylko czytnik nie wie, że coś znaczą.”

### 8.7 Kryteria akceptacji testu
- [ ] Walidacja i komunikaty identyczne w obu wersjach.
- [ ] Zła wersja: jedyną różnicą jest brak `aria-required`.

---

## 9. Test 4F: „Grafik bez podpisów”

**Cel:** pola wyboru w tabeli, bez nagłówków w kodzie i bez nazw.

### 9.1 Wspólne elementy
- `h1`: „Kiedy masz czas?”
- Kontekst (obie wersje): „Pan Profil zaznacza w tabeli, kiedy ma czas na randkę.”
- Tabela z podpisem (`<caption>`) **„Kiedy masz czas?”**: wiersze „Piątek”, „Sobota”, „Niedziela”, kolumny „Rano”, „Wieczorem”. W każdej komórce danych jedno pole wyboru (6 pól).
- Przycisk „Zapisz profil”, region statusu: „Zapisano: [lista wybranych, np. piątek wieczorem, sobota rano]” albo „Zapisano: brak wolnych terminów.”. Fokus zostaje na przycisku.

### 9.2 Zła wersja (`/demo/04/4f`)
- **Błąd (jeden wzorzec):** komórki nagłówków są zwykłymi komórkami `<td>` (pogrubionymi), bez `<th>` i `scope`, a pola wyboru nie mają żadnej nazwy (bez `label`, `aria-label`, `aria-labelledby`).

🔧 Notatka dla zespołu: to jeden wzorzec, a nie dwa błędy. W takiej tabeli pole wyboru dostaje znaczenie wyłącznie z nagłówków wiersza i kolumny. Bez nagłówków w kodzie i bez nazwy pola nie ma skąd go wziąć. W „Co sprawdzić” wymieniamy obie cechy.

### 9.3 Dobra wersja (`/demo/04/4f-fixed`)
- Nagłówki jako `<th scope="col">` i `<th scope="row">` (wizualnie tak samo). Każde pole wyboru ma nazwę z nagłówków przez `aria-labelledby` (wiersz i kolumna), np. „Piątek Wieczorem”.

### 9.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Zaznacz „Piątek, Wieczorem”. Czy wizualnie widać różnicę między wersjami?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola wyboru. Zanotuj, czy widać, który termin zaznaczasz.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem przez pola wyboru i zanotuj, co słychać. Potem wejdź w tabelę i poruszaj się Ctrl + Alt + strzałki. Zanotuj, czy czytnik ogłasza nagłówki wierszy i kolumn.
   2. **VoiceOver:** przejdź Tabem przez pola wyboru i zanotuj, co słychać. Potem poruszaj się po tabeli VO + strzałki i zanotuj, czy słychać nagłówki.
   3. **TalkBack:** przesuwaj palcem przez tabelę. Zanotuj, co TalkBack ogłasza przy każdym polu.
4. **Narzędzia:**
   1. W DevTools sprawdź „Nazwę” pól wyboru i to, czy nagłówki mają rolę „columnheader” i „rowheader”.
   2. Uruchom skaner dostępności i zanotuj, co zgłasza.

### 9.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Tab przez pola | ≈ „pole wyboru, niezaznaczone” sześć razy | ≈ „Piątek Rano, pole wyboru, niezaznaczone”, „Piątek Wieczorem, pole wyboru, niezaznaczone”… |
| Nawigacja po tabeli | czytnik nie ogłasza nagłówków | ≈ „Wieczorem, kolumna 3, Piątek, wiersz 2…” (dokładna forma zależy od czytnika) |
| DevTools i skaner | pola bez nazwy, skaner zgłasza brak etykiet | pola z nazwą, nagłówki z rolami |

### 9.6 Werdykt
- 🚩 **Czerwona flaga:** pola wyboru nie mają etykiet. Bez nagłówków w kodzie nie da się ustalić, który termin się zaznacza.

**Komentarz Ally:** „Sześć kratek i żadnego podpisu. Umówić się na »trzecią kratkę od góry« to dość ryzykowny plan.”

### 9.7 Kryteria akceptacji testu
- [ ] Wersje identyczne na ekranie.
- [ ] Dobra wersja: każda nazwa pola zawiera nagłówek wiersza i kolumny.

---

## 10. Test 4G: „Echo”

**Cel:** etykieta poprawnie powiązana, ale odczytywana dwa razy.

### 10.1 Wspólne elementy
- `h1`: „Twój profil”
- Kontekst (obie wersje): „Pan Profil lubi, jak się go słucha.”
- Formularz z 3.3, wszystkie etykiety jako `<label for>`.

### 10.2 Zła wersja (`/demo/04/4g`)
- **Błąd:** pole „E-mail” ma dodatkowo `aria-describedby` wskazujące **tę samą etykietę**, więc nazwa i opis pola to ten sam tekst.

### 10.3 Dobra wersja (`/demo/04/4g-fixed`)
- Bez `aria-describedby` na polu „E-mail”.

### 10.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Spójrz na formularz. Czy wizualnie widać różnicę między wersjami?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola. Zanotuj, czy widać różnicę.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pola „E-mail” i zanotuj, co słychać.
   2. **VoiceOver:** przejdź do pola „E-mail” i zanotuj, co słychać (opis może pojawić się po krótkiej pauzie).
   3. **TalkBack:** przesuń palcem do pola „E-mail” i zanotuj, co TalkBack ogłasza.
4. **Narzędzia:**
   1. W DevTools porównaj „Nazwę” i „Opis” pola „E-mail”.

### 10.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Pole „E-mail” | ≈ „E-mail, pole edycji, E-mail” | ≈ „E-mail, pole edycji” |
| DevTools | „Nazwa” i „Opis”: „E-mail” | „Nazwa”: „E-mail”, „Opis” pusty |

### 10.6 Werdykt
- 💬 **Do przegadania:** etykieta jest odczytywana dwa razy. Nie przeszkadza w wypełnieniu, ale męczy i wydłuża każdy odczyt.

**Komentarz Ally:** „Przedstawił się dwa razy z rzędu. Wolę to niż wcale, ale za trzecim razem zaczęłabym się martwić.”

### 10.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest `aria-describedby` na polu „E-mail”.

---

## 11. Do uzupełnienia

- [ ] zweryfikowane transkrypcje dla 3 zestawów,
- [ ] czy VoiceOver i TalkBack odczytują opis z `aria-describedby` (4C, 4G) od razu, po pauzie czy wcale,
- [ ] dokładna forma odczytu nagłówków tabeli w 4F na każdym zestawie,
- [ ] potwierdzenie sterowania głosem w 4B (jeśli PO ma dostęp).
