# Scenariusz: Randka 4, „Catfishing”

Status: **PACZKA B, zbudowana i scalona z `main`** (pull request #5, 2026-12-04); 4E: komunikaty o błędach według D-082, D-085–D-087 (D-089, 2026-12-07) · Odczyty: **zweryfikowane** (testy PO na 3 zestawach, 2026-12-03, D-063; bez „≈”, D-061)
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-050, D-055, D-056, D-057, D-058, D-059, D-060, D-061, D-062, D-063, D-065, D-066, D-067, D-068, D-069, D-073 · Poprawki wytycznych: P-16 (skala, D-073)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Słowa angielskie (D-057):** tytuł randki {en:Catfishing} (w nagłówkach), {en:catfishing} w tekstach, {en:DevTools}, {en:VoiceOver}, {en:TalkBack}, {en:Voice Access} (oraz {en:axe DevTools}, {en:ARC Toolkit}, {en:WAVE} w podpowiedzi o skanerze) mają na stronie `lang="en"`. **„input_23” bez `lang="en"`** (odpowiedź PO, 2026-12-03). „E-mail” to słowo w polszczyźnie, bez oznaczenia.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).
>
> **Odpowiedzi PO (2026-12-03):** „Powiązane: 2.5.3” w karcie: tak; pusty formularz i brak wyboru: jak w randkach 1 i 3; kontekst „profil w aplikacji randkowej”: tak; „input_23” bez `lang="en"`; 4C: bez sprawdzania długości opisu (decyzja PO, po zmianie zdania); skala „Jak ocenić?”: nieunikalne etykiety jak w randce 3 (D-073, P-16); pozostałe propozycje z sekcji 11 przyjęte bez zmian; PO poprawił też kilka tekstów („Jak sprawdzić?” 1 i 3, krok sterowania głosem w 4B).
>
> **Zmiany po testach PO (2026-12-03):** zdanie o „{en:catfishing}” pod nagłówkiem randki (2.1); nowy werdykt 4D (7.6); werdykty 4G osobno dla platform, z ramką (10.6); odczyty z testów (x.5). W odczytach tylko nazwy czytników, bez systemów (D-068).
>
> **Propozycje do akceptacji:** miejsca oznaczone **„(propozycja)”** dopisał Claude Code przy aktualizacji do obowiązujących decyzji. Wchodzą do budowy dopiero po akceptacji PO (lista w sekcji 11).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 4 |
| Adres strony randki | `/dates/04` |
| Tytuł | {en:Catfishing} |
| Kandydat | Pan Profil |
| Kontekst | Pan Profil uzupełnia swój profil w aplikacji randkowej |
| Obszar wytycznych | Etykieta i instrukcje są zdefiniowane programistycznie (w kodzie) |
| KS | 1.3.1 Informacje i relacje (A), 3.3.2 Etykiety lub instrukcje (A), 4.1.2 Nazwa, rola, wartość (A). Powiązane: 2.5.3 Etykieta w nazwie (A) |
| Narzędzia | skanery dostępności, drzewo dostępności w {en:DevTools}, czytniki ekranu: NVDA + Chrome, {en:VoiceOver} + Chrome, {en:TalkBack} + Chrome (D-021, D-047) |
| Liczba mikro-scen | 7 testów (4A–4G), każdy jako para: wersja do testu i wersja poprawiona (14 stron demo) |

🔧 Notatka dla zespołu: to najbardziej techniczna randka. **Wizualnie wersje do testu i wersje poprawione wyglądają tak samo** (to jest sedno „catfishingu”: na zdjęciu wszystko się zgadza). Różnica jest tylko w kodzie, więc w każdym teście jest grupa „Narzędzia” z drzewem dostępności w {en:DevTools}. Granica z randką 1: tam etykiety nie ma albo nie widać. Tutaj widać ją zawsze, a sprawdzamy, czy jest powiązana w kodzie i czy kod mówi to samo co ekran. Granica z randką 3: tam etykiety są powiązane poprawnie, a różni się ich treść.

🔧 Notatka dla zespołu: zmiana kontekstu względem opisu z czatu. Zamiast „edycji profilu użytkownika” jest profil w aplikacji randkowej, bo pasuje do „catfishingu”. Kontekst na karcie randki (`src/data/dates.ts`) i w tabeli w `product.md`: „profil w aplikacji randkowej” (odpowiedź PO, 2026-12-03).

---

## 2. Treść strony randki (`/dates/04`)

### 2.1 Zdanie pod nagłówkiem i kandydat w skrócie

Pod nagłówkiem randki, przed „Kandydat w skrócie”:

„{en:Catfishing} to udawanie w sieci kogoś innego, np. profil randkowy ze zdjęciami, które nie pasują do osoby po drugiej stronie.”

🔧 Notatka dla zespołu: zdanie dodane po testach PO (2026-12-03), pole `lead` w treści randki (opcjonalne, inne randki go nie mają). „{en:Catfishing}” z `lang="en"`.

**Kandydat w skrócie:**
- **Kandydat:** Pan Profil
- **Kontekst:** profil w aplikacji randkowej
- **Obszar:** Etykieta i instrukcje są zdefiniowane programistycznie
- **Kryteria sukcesu:** 1.3.1 Informacje i relacje (A), 3.3.2 Etykiety lub instrukcje (A), 4.1.2 Nazwa, rola, wartość (A)
  - Powiązane: 2.5.3 Etykieta w nazwie (A)

🔧 Notatka dla zespołu: „Powiązane” to dodatkowy punkt na liście KS karty, nie osobna linia (D-067). KS 2.5.3 dotyczy 4B: nazwa dostępna „input_23” nie zawiera widocznej etykiety „E-mail” (w odróżnieniu od randki 3, tutaj test rzeczywiście narusza ten KS). Nazwa z tłumaczenia irdpl (D-045), już w `src/data/wcag.ts`.

### 2.2 Scena

> Na zdjęciach w aplikacji Pan Profil wygląda świetnie: schludne podpisy przy każdym polu, eleganckie grupy, pomocna podpowiedź pod opisem. Umawiacie się. Na żywo przedstawia się jako „input_23”.
>
> Podpowiedź o opisie zna tylko z widzenia, bo nikt ich sobie nie przedstawił. Przyciski opcji niby stoją razem, ale każdy udaje, że nie zna pozostałych. Gwiazdki przy polach są tylko dla ozdoby. A kiedy pytasz, kiedy ma czas, pokazuje tabelkę, w której nic nie jest podpisane. Czasem za to powtarza się jak echo: „E-mail… e-mail”.

**Ally:** „Na zdjęciu wszystko się zgadza. Tylko technologie wspomagające poznały zupełnie inną osobę”.

### 2.3 A w formularzu to znaczy…

Widoczna etykieta to dopiero połowa. Druga połowa to **kod**: etykieta musi być powiązana z polem (`<label for>`, `aria-labelledby` albo `aria-label`), a nazwa w kodzie musi zawierać to, co widać na ekranie. Instrukcje są powiązane z polem przez `aria-describedby`. Grupy przycisków opcji i pól wyboru mają nazwę grupy (`fieldset` i `legend` albo `role="group"` z nazwą). Pola obowiązkowe są oznaczone w kodzie (`required` albo `aria-required`). Pola w tabeli mają nazwy wynikające z nagłówków wierszy i kolumn. Technologie wspomagające znają tylko to, co jest w kodzie.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 4A: Podpis tylko na zdjęciu” (tak samo 4B–4G). Pytanie: „Twój werdykt: test 4A” (D-037). Grupy „Twój werdykt” widać od razu, bez wyboru platformy (D-058).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty, pod „Werdykt swatki Ally”) |
|---|---|---|---|---|
| 4A | Podpis tylko na zdjęciu | Etykieta widoczna, ale niepowiązana z polem. | `/demo/04/4a` | `/demo/04/4a-fixed` |
| 4B | Przedstawia się jako input_23 | Nazwa w kodzie inna niż widoczna etykieta. | `/demo/04/4b` | `/demo/04/4b-fixed` |
| 4C | Podpowiedź z widzenia | Instrukcja widoczna, ale niepowiązana z polem. | `/demo/04/4c` | `/demo/04/4c-fixed` |
| 4D | Każdy sobie | Przyciski opcji bez grupy w kodzie. | `/demo/04/4d` | `/demo/04/4d-fixed` |
| 4E | Gwiazdki dla ozdoby | Pola obowiązkowe oznaczone tylko wizualnie. | `/demo/04/4e` | `/demo/04/4e-fixed` |
| 4F | Grafik bez podpisów | Pola w tabeli bez nagłówków i nazw. | `/demo/04/4f` | `/demo/04/4f-fixed` |
| 4G | Echo | Etykieta odczytywana dwa razy. | `/demo/04/4g` | `/demo/04/4g-fixed` |

🔧 Notatka dla zespołu: na stronie startowej i na liście randek karta randki 4 dostaje link „Przejdź do randki 4” (D-056), gdy randka jest zbudowana. Tytuł randki w nagłówkach z `lang="en"` (już w `dates.ts`: `{en:Catfishing}`).

### 2.5 Jak sprawdzić?

**Narzędzia:** skanery dostępności, drzewo dostępności w {en:DevTools}, czytniki ekranu: NVDA + Chrome, {en:VoiceOver} + Chrome, {en:TalkBack} + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048). Przy „skanery dostępności” (tu i w punkcie 1) przycisk „?” z podpowiedzią (D-055), jak w randkach 1 i 3.

1. **Skaner dostępności:** sprawdź, czy nie zgłasza błędów dotyczących pól formularzy.
2. **Etykieta wizualna a etykieta w kodzie.** Dla każdego pola sprawdź, czy:
   1. jest widoczna etykieta,
   2. jest powiązana w kodzie przez `<label for>`, `aria-labelledby` albo `aria-label`,
   3. przy `aria-labelledby` wskazany tekst jest zgodny z widoczną etykietą albo ją zawiera.
3. **Drzewo dostępności w {en:DevTools}:** kliknij każde pole i sprawdź, czy „Nazwa” nie jest pusta i czy jest sensowna.
4. **Ukryte etykiety:** jeśli etykiety nie widać, sprawdź, czy jest w kodzie (`aria-label`, `aria-labelledby`) i czy jest zrozumiała.
5. **Grupy:** grupy przycisków opcji i pól wyboru mają nazwę (`legend` w `fieldset` albo `role="group"` z `aria-labelledby` lub `aria-label`).
6. **Formularze w tabeli:** komórki z polami są powiązane z nagłówkami kolumn i wierszy (`scope="col"` i `scope="row"` albo `id` i `headers`).
7. **Instrukcje:** dodatkowe podpowiedzi są powiązane z polem przez `aria-describedby` i odczytywane po przejściu do pola Tabem.
8. **Czytnik ekranu:** przejdź Tabem do każdego pola (na {en:TalkBack} przesuwaj palcem). Czytnik musi odczytać etykietę, gdy pole dostaje fokus.
9. **Pola obowiązkowe:** są oznaczone wizualnie (z wyjaśnieniem oznaczenia) i w kodzie (`aria-required`).

Ramka „Z życia audytora” pod krokami (D-091):

> Pola obowiązkowe w kodzie oznacza też atrybut `required`. Działa prawie tak samo jak `aria-required`, ale dodatkowo włącza walidację przeglądarki: przy próbie wysłania pustego pola przeglądarka pokazuje własny dymek z komunikatem. To też może działać dobrze, ale trzeba je sprawdzić z czytnikiem ekranu i klawiaturą.

### 2.6 Jak ocenić? (skala dla obszaru)

- 🚩 **Czerwona flaga:** brak etykiety, etykieta podana wyłącznie wizualnie, etykieta w kodzie różni się od widocznej albo etykieta nie jest unikalna i nie jest możliwa do zrozumienia nawet z kontekstu.
- 🟡 **Żółta flaga:** przyciski opcji i pola wyboru nie są poprawnie zgrupowane (choć działają), brakuje informacji o polach obowiązkowych, instrukcje nie są powiązane z polami, etykieta nie jest unikalna, ale pola da się odróżnić z kontekstu, albo etykieta (nie placeholder) przestaje być widoczna przy interakcji.
- 💬 **Do przegadania:** etykieta jest odczytywana dwa razy, nie wszystkie instrukcje są dostępne dla technologii wspomagających albo powiązania są niepełne, ale częściowo zrozumiałe i pomocne.

🔧 Notatka dla zespołu: skala według poprawki P-16 (przyjęta, D-073): nieunikalna etykieta jak w randce 3 (P-13, D-072): 🚩, jeśli pól nie da się odróżnić nawet z kontekstu, 🟡, jeśli się da; „znika” zmienione na „przestaje być widoczna” (PO, 2026-12-03). Reszta w oryginalnym brzmieniu wytycznych (O-003). Nazwy krytyczności w nawiasach strona dodaje sama, jak w innych randkach. Werdykty 4A–4G zgadzają się ze skalą: 4A „wyłącznie wizualnie”, 4B „różni się od widocznej”, 4F „brak etykiety” (🚩); 4C instrukcje, 4D grupy, 4E pola obowiązkowe (🟡); 4G „odczytywana dwa razy” (💬 na macOS i Androidzie; na Windows ✅, bo NVDA nie powtarza opisu, testy PO).

### 2.7 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049). Kody technik linkują do W3C.

- **KS 1.3.1 Informacje i relacje (A):** https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
- **KS 3.3.2 Etykiety lub instrukcje (A):** https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
- **KS 4.1.2 Nazwa, rola, wartość (A):** https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
- **Powiązane:** KS 2.5.3 Etykieta w nazwie (A): https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html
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
- **Zestawy testowe:** NVDA + Chrome (Windows), {en:VoiceOver} + Chrome (macOS), {en:TalkBack} + Chrome (Android)

🔧 Notatka dla zespołu: tekst linku „Więcej” według wzoru z randki 1 („W3C WAI, „{en:Labeling Controls}””): „WebAIM, „{en:Accessible Form Controls}”” (tytuł strony WebAIM do sprawdzenia przy budowie, propozycja).

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
- Tytuł strony (`<title>`), nigdy nie zdradza odpowiedzi: „Test 4A: Podpis tylko na zdjęciu · Wersja do testu · Randka w ciemno z formularzem”, na wersji poprawionej „… · Wersja poprawiona · …” (z numerem i tytułem danego testu).
- Nagłówek `h1`: jak w opisie danego testu, bo jest częścią dema i jego odczytu.
- Okruszki nad `h1`: „Randka 4 › Test 4A”. „Randka 4” to link do strony randki, „Test 4A” to bieżąca strona (bez linku).
- Link „Wróć do randki 4” (ze strzałką w lewo jako ikoną), przed formularzem, prowadzi do karty testu na stronie randki (D-042).
- Baner wersji do testu: „**Wersja do testu.** Ta strona jest częścią ćwiczenia i może zawierać celowe błędy.”
- Baner wersji poprawionej: „**Wersja poprawiona.** Tak powinno to działać.”
- Informacja: „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”
- Po formularzu: zwinięta sekcja „Co sprawdzić” z krokami testera (ta sama lista na obu wersjach, D-044; grupa „Narzędzia” na początku, D-055) i zwinięta sekcja „Co mówi czytnik ekranu” z odczytem tej wersji (D-036).
- Odczyty: wersja do testu pokazuje tylko kolumnę „Zła wersja”, wersja poprawiona tylko kolumnę „Dobra wersja”, bez tych nazw. Pod nagłówkiem sekcji linia „Przybliżony odczyt. Służy jako informacja dla osób, które nie korzystają z czytnika ekranu na co dzień, a nie jako dokumentacja poszczególnych czytników. Może się różnić w zależności od czytnika, przeglądarki i systemu.” (D-061, D-063). Wiersze z „nie dotyczy” pomijamy. Jedno pole na sytuację: gdy czytniki mówią to samo, sam tekst; gdy się różnią, wiersze czytników z samą nazwą („NVDA”, „VoiceOver”, „TalkBack”), w kolejności NVDA, VoiceOver, TalkBack, a komentarz dla wszystkich na końcu tego samego pola (D-068).
- Wyniki narzędzi ({en:DevTools}, skaner, sterowanie głosem) nie trafiają do „Co mówi czytnik ekranu”. Są w notatkach dla zespołu przy każdym teście (D-055).
- Tylko na wersji do testu, na dole jako pierwszy link (D-060): „Wróć do randki i oceń kandydata” (bez ikony), prowadzi do grupy „Twój werdykt” tego testu, fokus na tej grupie (D-042, D-058).
- Pod nim link do drugiej wersji (D-040): „Zobacz wersję poprawioną” (ikona zaznaczenia w kółku) na wersji do testu, „Zobacz wersję do testu” (ikona lupy) na wersji poprawionej.
- `<meta name="robots" content="noindex">`.

### 3.2 Zasada wspólna dla całej randki
**Obie wersje każdego testu wyglądają na ekranie identycznie.** Różnią się wyłącznie kodem. Automatyczne porównanie obu wersji sprawdza też, że zrzuty ekranu są takie same.

🔧 Notatka dla zespołu: zrzuty ekranu porównujemy **dla samego dema** (od `h1` do regionu statusu pod przyciskiem), bo baner, tytuł strony i linki na dole celowo się różnią. Porównanie w stanie początkowym, przy tej samej szerokości okna, w trybie jasnym i ciemnym. W 4E dodatkowo po „Zapisz profil” z błędem (komunikaty o błędzie też muszą wyglądać tak samo). Wyjątek: kursor myszy nad tekstem etykiety w 4A (zrzut go nie obejmuje).

### 3.3 Formularz „Twój profil” (4A, 4B, 4E, 4G)

| Pole | Widoczna etykieta | Typ | Atrybuty |
|---|---|---|---|
| imię | Imię wyświetlane w profilu | text | `autocomplete="given-name"` |
| miasto | Miasto | text | `autocomplete="address-level2"` |
| e-mail | E-mail | email | `autocomplete="email"` |

Przycisk: **„Zapisz profil”**. Po zapisaniu (przechwyconym w JS) region statusu (obecny od załadowania strony, pod przyciskiem): **„Profil zapisany. Wygląda świetnie, przynajmniej na zdjęciu.”** Fokus zostaje na przycisku. W całej randce ten sam wzór komunikatu.

**Pusty formularz** (wszystkie pola puste po przycięciu spacji; 4A, 4B, 4C, 4G), w obu wersjach identycznie, jak w randkach 1 i 3: region statusu pokazuje **„Pusto? Napisz choć kilka słów.”** zamiast komunikatu o zapisaniu. **Brak wyboru** (4D): **„Najpierw wybierz opcję.”** Fokus zostaje na przycisku (odpowiedź PO, 2026-12-03).

🔧 Notatka dla zespołu: formularze mają `novalidate`, żeby przeglądarka nie pokazywała własnych dymków (np. przy `type="email"`). 4A, 4B, 4C, 4D, 4F i 4G nie sprawdzają pól (bez `aria-invalid`), więc komunikaty dotyczą całego formularza i stoją w regionie statusu pod przyciskiem (D-066, „Zakres”). Tylko 4E sprawdza pola (wzorzec randki 8, 8.1). 4F ma własny komunikat dla braku wyboru („Zapisano: brak wolnych terminów.”), więc nie dostaje „Najpierw wybierz opcję.”.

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

1. **Narzędzia:**
   1. W {en:DevTools} (panel Accessibility) sprawdź „Nazwę” każdego pola.
   2. Uruchom skaner dostępności i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet.
2. **Mysz:**
   1. Kliknij w tekst etykiety „Miasto”. Zanotuj, czy kursor trafił do pola.
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola. Zanotuj, czy wizualnie widać różnicę między wersjami.
4. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem przez pola i zanotuj, co słychać.
   2. **VoiceOver:** przejdź Tabem przez pola i zanotuj, co słychać.
   3. **TalkBack:** przesuwaj palcem przez stronę. Zanotuj, czy etykieta jest odczytywana razem z polem, czy osobno.

🔧 Notatka dla zespołu: grupa „Narzędzia” przeniesiona na początek (D-055), krok ze skanerem w brzmieniu z D-059, przy „skaner dostępności” przycisk „?”. „panel Accessibility” bez `lang="en"`, jak w randkach 1 i 3.

### 4.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| **Przejście przez pola** | | |
| NVDA i {en:TalkBack} | „Pole edycji”, trzy razy | „Imię wyświetlane w profilu, pole edycji”, „Miasto, pole edycji”, „E-mail, pole edycji” |
| {en:VoiceOver} | „Edycja tekstu”, dwa razy, „Edycja tekstu, e-mail” | „Imię wyświetlane w profilu, edycja tekstu”, „Miasto, edycja tekstu”, „E-mail, e-mail” |
| (komentarz na końcu pola) | Gdy czytamy stronę element po elemencie, czytnik przeczyta etykietę jako osobny tekst. Nie przeczyta jej jednak, gdy jesteśmy na polu (nawigacja Tabem, po polach formularza, w trybie formularza). | nie dotyczy |

🔧 Notatka dla zespołu: odczyty z testów PO na 3 zestawach (2026-12-03), słowo w słowo. Układ D-068: wiersze czytników tylko tam, gdzie się różnią, z samą nazwą czytnika. Komentarz dotyczy tylko wersji do testu.

🔧 Notatka dla zespołu: oczekiwany wynik narzędzi (nie trafia do „Co mówi czytnik ekranu”, D-055): wersja do testu: „Nazwa” pól pusta, skaner zgłasza brak etykiety. Wersja poprawiona: „Nazwa” to tekst etykiety, skaner bez błędu.

### 4.6 Werdykt
- 🚩 **Czerwona flaga:** etykieta jest podana wyłącznie wizualnie.

**Komentarz Ally:** „Na zdjęciu podpis się zgadza. Szkoda, że pole nigdy nie dowiedziało się, jak ma na imię.”

### 4.7 Kryteria akceptacji testu
- [ ] Wersje identyczne na ekranie (porównanie zrzutów, 3.2).
- [ ] Zła wersja: pola bez nazwy dostępnej (sprawdzić w {en:DevTools} i w teście automatycznym).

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

1. **Narzędzia:**
   1. W {en:DevTools} sprawdź „Nazwę” pola „E-mail” i skąd pochodzi (panel Accessibility pokazuje źródło nazwy).
   2. Jeśli masz sterowanie głosem (Sterowanie głosem w macOS, {en:Voice Access} w Androidzie), spróbuj aktywować pole głosem: powiedz „kliknij E-mail” i zanotuj, co się stało.
2. **Mysz:**
   1. Spójrz na formularz. Czy coś zdradza różnicę między wersjami?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola. Zanotuj, czy wizualnie widać różnicę.
4. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pola „E-mail” i zanotuj, co słychać.
   2. **VoiceOver:** przejdź do pola „E-mail” i zanotuj, co słychać.
   3. **TalkBack:** przesuń palcem do pola „E-mail” i zanotuj, co {en:TalkBack} ogłasza.

🔧 Notatka dla zespołu: skaner dostępności zwykle **nie zgłosi** tego błędu (reguła axe o zgodności etykiety z nazwą jest eksperymentalna i domyślnie wyłączona), więc krok ze skanerem pomijamy (propozycja). Przy poleceniu głosowym w macOS polska nazwa może brzmieć inaczej („kliknij”, „stuknij”); do sprawdzenia przez PO.

### 5.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| **Pole „E-mail”** | | |
| NVDA i {en:TalkBack} | „input_23, pole edycji” | „E-mail, pole edycji” |
| {en:VoiceOver} | „input_23, e-mail” | „E-mail, e-mail” |

🔧 Notatka dla zespołu: odczyty z testów PO na 3 zestawach (2026-12-03), słowo w słowo. Układ D-068: wiersze czytników tylko tam, gdzie się różnią, z samą nazwą czytnika. Oczekiwany wynik narzędzi (nie trafia do „Co mówi czytnik ekranu”, D-055): wersja do testu: „Nazwa”: „input_23”, źródło: `aria-label`; wersja poprawiona: „Nazwa”: „E-mail”, źródło: `label`. Sterowanie głosem: w wersji do testu „kliknij E-mail” nie znajduje pola, w wersji poprawionej przenosi do pola. Wcześniej były to wiersze „DevTools” i „Sterowanie głosem” w tabeli odczytów.

### 5.6 Werdykt
- 🚩 **Czerwona flaga:** etykieta w kodzie różni się od widocznej. Użytkownik czytnika słyszy co innego, niż widać, a osoba sterująca głosem nie może wywołać pola po nazwie. Narusza też KS 2.5.3 Etykieta w nazwie: nazwa w kodzie nie zawiera widocznej etykiety »E-mail«.

**Komentarz Ally:** „Na zdjęciu »E-mail«, na żywo »input_23«. To nie jest drobna różnica, to klasyczny {en:catfishing}.”

🔧 Notatka dla zespołu: zdanie o KS 2.5.3 dodane po testach PO (2026-12-03), jak 3F wymienia KS 1.1.1 (zmienia wcześniejszą odpowiedź „bez wymieniania KS 2.5.3”).

### 5.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest `aria-label` na polu „E-mail”.

---

## 6. Test 4C: „Podpowiedź z widzenia”

**Cel:** instrukcja widoczna pod polem, ale niepowiązana z nim w kodzie.

### 6.1 Wspólne elementy
- `h1`: „O mnie”
- Kontekst (obie wersje): „Pan Profil pisze kilka zdań o sobie.”
- Pole `textarea` z etykietą **„O mnie”** (`<label for>`), 5 wierszy, a pod nim instrukcja: **„Napisz co najmniej 50 znaków. Nie podawaj numeru telefonu ani adresu.”**
- Przycisk „Zapisz profil”, komunikat po zapisaniu jak w 3.3.
- Bez sprawdzania długości: instrukcja nie jest egzekwowana (decyzja PO, 2026-12-03). Pusty formularz: „Pusto? Napisz choć kilka słów.” (3.3).

🔧 Notatka dla zespołu: PO najpierw poprosił o sprawdzanie 50 znaków, potem tę decyzję cofnął (2026-12-03), żeby w demach nie przybywało błędów i komunikatów o błędach. 4C bada tylko powiązanie instrukcji z polem. Formularz zapisuje się przy każdej niepustej treści.

### 6.2 Zła wersja (`/demo/04/4c`)
- **Błąd:** instrukcja jest zwykłym akapitem pod polem, bez `aria-describedby`.

### 6.3 Dobra wersja (`/demo/04/4c-fixed`)
- Pole ma `aria-describedby` wskazujące instrukcję.

### 6.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W {en:DevTools} sprawdź „Opis” pola (Description).
2. **Mysz:**
   1. Przeczytaj instrukcję. Czy wizualnie widać różnicę między wersjami?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola. Zanotuj, czy instrukcja jest widoczna obok.
4. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pola „O mnie”. Zanotuj, czy instrukcja jest odczytywana razem z polem.
   2. **VoiceOver:** przejdź do pola i zanotuj, czy instrukcja jest odczytywana (może pojawić się po krótkiej pauzie).
   3. **TalkBack:** przesuń palcem do pola. Zanotuj, czy instrukcja jest odczytywana razem z polem.

### 6.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| **Wejście w pole** | | |
| NVDA | „O mnie, pole edycji, wielowierszowe” | „O mnie, pole edycji, wielowierszowe. Napisz co najmniej 50 znaków. Nie podawaj numeru telefonu ani adresu.” |
| {en:VoiceOver} | „O mnie, obszar wprowadzania tekstu” | „O mnie, Napisz co najmniej 50 znaków. Nie podawaj numeru telefonu ani adresu. Obszar wprowadzania tekstu” |
| {en:TalkBack} | „O mnie, pole edycji” | „O mnie, pole edycji. Napisz co najmniej 50 znaków. Nie podawaj numeru telefonu ani adresu.” |

🔧 Notatka dla zespołu: odczyty z testów PO na 3 zestawach (2026-12-03), słowo w słowo. Układ D-068: wiersze czytników tylko tam, gdzie się różnią, z samą nazwą czytnika. Wszystkie trzy czytniki odczytują opis od razu, razem z polem. Oczekiwany wynik narzędzi (D-055): wersja do testu: „Opis” pusty; wersja poprawiona: „Opis”: tekst instrukcji.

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
- Widoczne pytanie nad opcjami: **„Kiedy najchętniej się umawiasz?”**. Trzy przyciski opcji z podpisami (`<label for>`): „Rano” · „Po południu” · „Wieczorem”. Przycisk „Zapisz profil”, region statusu pod przyciskiem: „Zapisano: [opcja]”, a gdy nic nie wybrano: „Najpierw wybierz opcję.” (3.3). Fokus zostaje na przycisku.

### 7.2 Zła wersja (`/demo/04/4d`)
- **Błąd:** pytanie jest zwykłym akapitem (`<p>`), a opcje nie są w `fieldset` ani w `role="group"` / `role="radiogroup"` z nazwą. Opcje mają wspólną nazwę `name`, więc działają jak grupa (strzałki działają).

### 7.3 Dobra wersja (`/demo/04/4d-fixed`)
- `fieldset` z `legend` „Kiedy najchętniej się umawiasz?” (wizualnie tak samo jak akapit w złej wersji).

### 7.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W {en:DevTools} sprawdź, czy opcje są w elemencie z rolą „group” albo „radiogroup” i jaką ma nazwę.
2. **Mysz:**
   1. Spójrz na pytanie i opcje. Czy wizualnie widać różnicę między wersjami?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do opcji i poruszaj się strzałkami. Zanotuj, czy obie wersje działają tak samo.
4. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pierwszej opcji. Zanotuj, czy przed nią słychać pytanie.
   2. **VoiceOver:** przejdź do pierwszej opcji. Zanotuj, czy słychać pytanie.
   3. **TalkBack:** przesuń palcem do pierwszej opcji. Zanotuj, czy {en:TalkBack} ogłasza pytanie albo nazwę grupy.

### 7.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| **Przejście do pierwszej opcji** | „Rano, przycisk opcji, niezaznaczony, 1 z 3”. Bez pytania. | |
| NVDA | | „Kiedy najchętniej się umawiasz?, grupa. Rano, przycisk opcji, niezaznaczony, 1 z 3” |
| {en:VoiceOver} i {en:TalkBack} | | „Rano, przycisk opcji, niezaznaczony, 1 z 3, Kiedy najchętniej się umawiasz?, grupa” |

🔧 Notatka dla zespołu: odczyty z testów PO na 3 zestawach (2026-12-03), słowo w słowo. Układ D-068: wiersze czytników tylko tam, gdzie się różnią, z samą nazwą czytnika. Wersja do testu: jeden tekst dla wszystkich czytników (bez zmian po testach). Na {en:TalkBack} przejście to przesunięcie palcem, a nie Tab, stąd nazwa sytuacji „Przejście do pierwszej opcji” (wcześniej „Tab do pierwszej opcji”, propozycja).

🔧 Notatka dla zespołu: różnica względem testu 1D: tam pytanie na ekranie było ogólnikowe („To kiedy?”) i grupa nie miała nazwy w kodzie, więc pytania brakowało wszystkim. Tu pytanie widać, tylko nie jest powiązane w kodzie, więc brakuje go tylko osobom korzystającym z czytnika ekranu. Oba testy dają 🟡 żółtą flagę (1D według przyjętej poprawki P-14, D-062; 4D według wytycznych). Wcześniej ta notatka podawała dla 1D 🚩, co zmieniła D-062.

### 7.6 Werdykt
- 🟡 **Żółta flaga:** przyciski opcji nie są poprawnie zgrupowane, bo pytanie nie jest powiązane z grupą w kodzie. Opcje działają, ale użytkownik czytnika nie słyszy pytania, na które odpowiada. Może je znaleźć, czytając tekst nad opcjami i zgadywać, że chodzi właśnie o to pytanie.

🔧 Notatka dla zespołu: tekst werdyktu po testach PO (2026-12-03).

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
- Walidacja (wzorzec randki 8, `date-08.md` 3.5, identycznie w obu wersjach):
  - po „Zapisz profil” z pustym polem obowiązkowym (po przycięciu spacji) pod tym polem pojawia się tekst błędu **„To pole jest obowiązkowe.”** z ikoną ostrzeżenia (Lucide `circle-alert`, `aria-hidden`), w kolorze `--color-error`, z „Błąd:” w `sr-only` na początku (D-065, propozycja),
  - pole dostaje ramkę w kolorze błędu, `aria-invalid="true"` i `aria-describedby` wskazujące tekst błędu,
  - tekst błędu pod polem nie jest regionem na żywo; pod przyciskiem region na żywo (`role="status"`, `aria-atomic="true"`, bez `aria-relevant`) pokazuje podsumowanie: **„Popraw pole: [etykieta].”** albo **„Popraw pola: Imię wyświetlane w profilu, E-mail.”** (D-085),
  - fokus zostaje na przycisku (D-082; wcześniej przechodził na pierwsze pole z błędem, zmiana D-089),
  - błąd danego pola znika od razu, gdy pole przestaje być puste (sprawdzane przy każdej zmianie po pierwszym wysłaniu); wtedy `aria-invalid` jest usuwane. Podsumowanie zmienia się po przerwie w pisaniu (około 1 sekundy, D-087), a gdy nie ma już błędów, znika od razu,
  - przy pierwszym wejściu na stronę żadne pole nie ma `aria-invalid`,
  - po poprawnym zapisaniu komunikat z 3.3 w regionie statusu pod przyciskiem, fokus zostaje na przycisku.

🔧 Notatka dla zespołu: wcześniej scenariusz mówił tylko o tekście błędu i fokusie. Szczegóły (ikona, kolor, „Błąd:”, znikanie błędu po poprawieniu) dopisane według randki 8 (D-065), propozycja. Sprawdzamy tylko, czy pole jest puste, a nie format e-maila, bo scenariusz tego nie opisuje. Pusty formularz nie dostaje tu „Pusto? Napisz choć kilka słów.”, tylko błędy pól obowiązkowych.

### 8.2 Zła wersja (`/demo/04/4e`)
- **Błąd:** pola obowiązkowe nie mają `required` ani `aria-required`. Formularz ma `novalidate`, a walidacja jest nasza (8.1), więc działa tak samo.

### 8.3 Dobra wersja (`/demo/04/4e-fixed`)
- Pola obowiązkowe mają `aria-required="true"` (formularz nadal z `novalidate`, żeby walidacja była identyczna).

🔧 Notatka dla zespołu: używamy `aria-required`, a nie `required`, żeby przeglądarka nie pokazywała własnych dymków i obie wersje zachowywały się tak samo.

### 8.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W {en:DevTools} sprawdź, czy pole ma właściwość „required”.
2. **Mysz:**
   1. Spójrz na formularz. Czy wiesz, które pola są obowiązkowe?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola. Zanotuj, czy obie wersje wyglądają tak samo.
4. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pola „E-mail” i zanotuj, czy słychać „wymagane”.
   2. **VoiceOver:** przejdź do pola „E-mail” i zanotuj, czy słychać „wymagane”.
   3. **TalkBack:** przesuń palcem do pola „E-mail” i zanotuj, czy {en:TalkBack} ogłasza, że pole jest wymagane.

### 8.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| **Pole „E-mail”** | | |
| NVDA | „E-mail gwiazdka, pole edycji” | „E-mail gwiazdka, pole edycji, wymagane” |
| {en:VoiceOver} | „E-mail gwiazdka, e-mail” | „E-mail gwiazdka, wymagane, e-mail” |
| {en:TalkBack} | „E-mail gwiazdka, pole edycji” | „Wymagany, E-mail gwiazdka, pole edycji” |

🔧 Notatka dla zespołu: odczyty z testów PO na 3 zestawach (2026-12-03), słowo w słowo. Układ D-068: wiersze czytników tylko tam, gdzie się różnią, z samą nazwą czytnika. Odczytu komunikatu o błędzie jeszcze nie ma. W wersji do testu po nieudanym zapisaniu czytnik ogłosi „nieprawidłowe” i „To pole jest obowiązkowe.”, więc o wymaganym polu da się dowiedzieć dopiero po błędzie (to zgodne z żółtą flagą: informacji brakuje, zanim zaczniesz wypełniać).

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
- Przycisk „Zapisz profil”, region statusu pod przyciskiem: „Zapisano: [lista wybranych, np. piątek wieczorem, sobota rano]” albo „Zapisano: brak wolnych terminów.”. Fokus zostaje na przycisku.

🔧 Notatka dla zespołu: pola wyboru mają obszar dotyku co najmniej 24 × 24 px w obu wersjach (KS 2.5.8), a tabela mieści się w 320 px bez przewijania w poziomie.

### 9.2 Zła wersja (`/demo/04/4f`)
- **Błąd (jeden wzorzec):** komórki nagłówków są zwykłymi komórkami `<td>` (pogrubionymi), bez `<th>` i `scope`, a pola wyboru nie mają żadnej nazwy (bez `label`, `aria-label`, `aria-labelledby`).

🔧 Notatka dla zespołu: to jeden wzorzec, a nie dwa błędy. W takiej tabeli pole wyboru dostaje znaczenie wyłącznie z nagłówków wiersza i kolumny. Bez nagłówków w kodzie i bez nazwy pola nie ma skąd go wziąć. W „Co sprawdzić” wymieniamy obie cechy.

### 9.3 Dobra wersja (`/demo/04/4f-fixed`)
- Nagłówki jako `<th scope="col">` i `<th scope="row">` (wizualnie tak samo). Każde pole wyboru ma nazwę z nagłówków przez `aria-labelledby` (wiersz i kolumna), np. „Piątek Wieczorem”.

### 9.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W {en:DevTools} sprawdź „Nazwę” pól wyboru i to, czy nagłówki mają rolę „columnheader” i „rowheader”.
   2. Uruchom skaner dostępności i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet.
2. **Mysz:**
   1. Zaznacz „Piątek, Wieczorem”. Czy wizualnie widać różnicę między wersjami?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola wyboru. Zanotuj, czy widać, który termin zaznaczasz.
4. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem przez pola wyboru i zanotuj, co słychać. Potem wejdź w tabelę i poruszaj się Ctrl + Alt + strzałki. Zanotuj, czy czytnik ogłasza nagłówki wierszy i kolumn.
   2. **VoiceOver:** przejdź Tabem przez pola wyboru i zanotuj, co słychać. Potem poruszaj się po tabeli VO + strzałki i zanotuj, czy słychać nagłówki.
   3. **TalkBack:** przesuwaj palcem przez tabelę. Zanotuj, co {en:TalkBack} ogłasza przy każdym polu.

🔧 Notatka dla zespołu: krok ze skanerem w brzmieniu z D-059, przy „skaner dostępności” przycisk „?”.

### 9.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| **Wejście w pierwsze pole** | | |
| NVDA | „Sekcja Kiedy masz czas?, tabela z 4 wierszami i 3 kolumnami, linia 2, kolumna 2, pole wyboru, nieoznaczone” | „Sekcja Kiedy masz czas?, tabela z 4 wierszami i 3 kolumnami, Piątek, linia 2, Rano, kolumna 2, pole wyboru, nieoznaczone” |
| {en:VoiceOver} | „Niezaznaczone, pole wyboru, Kiedy masz czas?, tabela, 3 kolumny, 4 wiersze” | „Piątek Rano, niezaznaczone, pole wyboru, Kiedy masz czas?, tabela, 3 kolumny, 4 wiersze” |
| {en:TalkBack} | „Nie zaznaczono, pole wyboru, wiersz 2, kolumna 2. W siatce. 4 wiersze, 3 kolumny” | „Nie zaznaczono, Piątek Rano, pole wyboru, Piątek, Rano. W siatce. 4 wiersze, 3 kolumny” |
| **Kolejne pola (nawigacja po polach formularza)** | | |
| NVDA | „Kolumna 3, pole wyboru, nieoznaczone”, „Linia 3, kolumna 2, pole wyboru, nieoznaczone” | „Wieczorem, kolumna 3, Piątek Wieczorem, pole wyboru, nieoznaczone”, „Sobota, linia 3, Rano, kolumna 2, Sobota Rano, pole wyboru, nieoznaczone” |
| {en:VoiceOver} | „Niezaznaczone, pole wyboru” | „Piątek Wieczorem, niezaznaczone, pole wyboru” |
| {en:TalkBack} | „Nie zaznaczono, pole wyboru, kolumna 3” | „Nie zaznaczono, Piątek Wieczorem, pole wyboru, Wieczorem” |

🔧 Notatka dla zespołu: odczyty z testów PO na 3 zestawach (2026-12-03), słowo w słowo. Układ D-068: wiersze czytników tylko tam, gdzie się różnią, z samą nazwą czytnika. Nazwy sytuacji z testów PO: „Wejście w pierwsze pole” i „Kolejne pola (nawigacja po polach formularza)”, jedna nazwa dla obu wersji (odpowiedź PO); wiersze „Przejście przez pola” i „Poruszanie się po tabeli” usunięte. Oczekiwany wynik narzędzi (D-055): wersja do testu: pola bez nazwy, skaner zgłasza brak etykiet; wersja poprawiona: pola z nazwą, nagłówki z rolami.

### 9.6 Werdykt
- 🚩 **Czerwona flaga:** pola wyboru nie mają etykiet. Bez nagłówków w kodzie nie da się ustalić, który termin się zaznacza.

**Komentarz Ally:** „Sześć kratek i żadnego podpisu. Umówić się na »trzecią kratkę od góry« to dość ryzykowny plan.”

### 9.7 Kryteria akceptacji testu
- [ ] Wersje identyczne na ekranie (porównanie zrzutów, 3.2).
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

1. **Narzędzia:**
   1. W {en:DevTools} porównaj „Nazwę” i „Opis” pola „E-mail”.
2. **Mysz:**
   1. Spójrz na formularz. Czy wizualnie widać różnicę między wersjami?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola. Zanotuj, czy widać różnicę.
4. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pola „E-mail” i zanotuj, co słychać.
   2. **VoiceOver:** przejdź do pola „E-mail” i zanotuj, co słychać (opis może pojawić się po krótkiej pauzie).
   3. **TalkBack:** przesuń palcem do pola „E-mail” i zanotuj, co {en:TalkBack} ogłasza.

### 10.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| **Pole „E-mail”** | | |
| NVDA | „E-mail, pole edycji” | „E-mail, pole edycji” |
| {en:VoiceOver} | „E-mail, e-mail, e-mail” | „E-mail, e-mail” |
| {en:TalkBack} | „E-mail, pole edycji, e-mail” | „E-mail, pole edycji” |

🔧 Notatka dla zespołu: odczyty z testów PO na 3 zestawach (2026-12-03), słowo w słowo. Układ D-068: wiersze czytników tylko tam, gdzie się różnią, z samą nazwą czytnika. NVDA pomija opis, który brzmi tak samo jak nazwa, więc obie wersje brzmią tak samo. Oczekiwany wynik narzędzi (D-055): wersja do testu: „Nazwa” i „Opis”: „E-mail”; wersja poprawiona: „Nazwa”: „E-mail”, „Opis” pusty.

### 10.6 Werdykt
Werdykty osobno dla platform (testy PO, 2026-12-03):

- ✅ **Zielona flaga: NVDA + Chrome (Windows).** NVDA nie powtarza opisu, który brzmi tak samo jak nazwa pola, więc etykieta jest odczytywana tylko raz.
- 💬 **Do przegadania (Marginalny): {en:VoiceOver} + Chrome (macOS) i {en:TalkBack} + Chrome (Android).** Etykieta jest odczytywana kilka razy: {en:VoiceOver} mówi »e-mail« trzy razy, {en:TalkBack} dwa.

**Ramka „Dlaczego różne werdykty?”:** „Zielona flaga dla NVDA nie znaczy, że kod jest w porządku. Pole nadal ma zbędne powiązanie opisu z etykietą, tylko NVDA je pomija. Dlatego nie oceniamy kodu po jednym czytniku.”

🔧 Notatka dla zespołu: jak 6A (D-016, D-064): nazwy platform i krytyczność strona dodaje sama. „Porównaj z Ally” pokazuje wszystkie werdykty platform; odpowiedzi: Windows ✅, macOS i Android 💬. Komunikat po wyborze 💬: „Zgadza się z werdyktem Ally dla: macOS ({en:VoiceOver} + Chrome), Android ({en:TalkBack} + Chrome). Na Windowsie z NVDA Ally widzi to inaczej. Zobacz dlaczego poniżej.” (D-074). Wcześniej jeden werdykt 💬 dla wszystkich („etykieta jest odczytywana dwa razy…”).

**Komentarz Ally:** „Przedstawił się dwa razy z rzędu. Wolę to niż wcale, ale za trzecim razem zaczęłabym się martwić.”

### 10.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest `aria-describedby` na polu „E-mail”.

---

## 11. Do uzupełnienia

**Decyzje PO przed budową (przyjęte 2026-12-03, propozycje bez zmian):**
- [x] 4B: bez kroku ze skanerem (5.4). Werdykt wymienia KS 2.5.3 (zmiana po testach PO, 2026-12-03; wcześniej bez).
- [x] 4E: wygląd i zachowanie błędów według randki 8 (8.1).
- [x] Tekst linku „Więcej” w „Ściądze”: „WebAIM, „Accessible Form Controls”” (2.7).
- [x] Nazwy sytuacji w odczytach: „Przejście przez pola” (4A, 4F), „Przejście do pierwszej opcji” (4D), „Poruszanie się po tabeli” (4F).
- [x] Skala „Jak ocenić?”: P-16 (D-073).

**Przy budowie:**
- [x] kontekst „profil w aplikacji randkowej” w `src/data/dates.ts` (w `product.md` już zmieniony),
- [x] karta randki 4 aktywna, link „Przejdź do randki 4” (D-056),
- [x] automatyczne porównanie zrzutów obu wersji (3.2) (`expectSameLook` w `tests/helpers/demo.ts`: piksele z małą tolerancją na wygładzanie krawędzi; 4E także z błędami, 4F także z zaznaczonym polem).

**Po budowie (testy PO):**
- [x] odczyty z testów PO na 3 zestawach (D-063), układ według D-068 (2026-12-03),
- [ ] odczyt komunikatu o błędzie w 4E (od D-089: ogłoszenie podsumowania pod przyciskiem i odczyt pola po powrocie),
- [x] czy {en:VoiceOver} i {en:TalkBack} odczytują opis z `aria-describedby` (4C, 4G) od razu, po pauzie czy wcale: od razu (4C); w 4G {en:VoiceOver} i {en:TalkBack} powtarzają „e-mail”, NVDA nie,
- [x] dokładna forma odczytu nagłówków tabeli w 4F na każdym zestawie,
- [ ] potwierdzenie sterowania głosem w 4B (jeśli PO ma dostęp) i polskiego brzmienia polecenia.
