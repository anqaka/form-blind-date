# Scenariusz: Randka 8, „Ma focha i nie mówi o co”

Status: **PACZKA A, zbudowana i scalona z `main`** (pull request #3, wariant B); komunikaty o błędach według D-082, D-085–D-087 (D-089, 2026-12-07) · Transkrypcje: **niezweryfikowane** (bez „≈”, D-061); ogłoszenia po wysłaniu do sprawdzenia w testach PO
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-050, D-055, D-057, D-058, D-060, D-061, D-063, D-065, D-067, D-082, D-085, D-086, D-087, D-089 · Poprawki wytycznych: P-11 i P-12 (przyjęte, D-065)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).
>
> **Słowa angielskie (D-057):** {en:DevTools}, {en:VoiceOver}, {en:TalkBack}, {en:Pour} oraz angielskie nazwy z menu {en:DevTools} ({en:More tools}, {en:Rendering}, {en:Emulate vision deficiencies}, {en:Achromatopsia}) mają na stronie `lang="en"`. „E-mail” nie.

---

## 0. Decyzje PO (D-065)

- **Wariant B: historia poprawki** (zamyka O-004). Test 8A ma trzy etapy: Foch → Po prośbie („Nieprawidłowe dane”) → Idealnie. Potem Zapominalski, Pamiętliwy i Obrażony z góry jako 8B–8D. Razem 9 stron demo. Wcześniejszy wariant A (pięć osobnych par) nie jest budowany.
- **P-11 i P-12 przyjęte:** błąd, który znika przed poprawieniem danych, i pole oznaczone jako nieprawidłowe, zanim zaczęliśmy je wypełniać, to 🟡 żółta flaga. Opis żółtej flagi w „Jak ocenić?” (2.6) obejmuje oba przypadki. Bez dopisku „(do weryfikacji)”.
- **Komentarz Ally w testach etapowych:** każdy zły etap ma własny komentarz, pokazany zaraz po werdykcie tego etapu (zmienia D-037 „jeden komentarz na test” dla testów etapowych). Ramka przypięta do etapu stoi po komentarzu tego etapu.
- **Skala szarości w 8A:** kilka sposobów, każdy z linkiem do dokumentacji, najpierw {en:DevTools} (4.4). Szczegóły narzędzi na stronie „Narzędzia” (`/tools`, materiał w `docs/pages/tools.md`).
- **Ikona błędu:** w demach komunikat o błędzie ma ikonę ostrzeżenia (Lucide `circle-alert`), ukrytą przed czytnikiem. Nowe znaczenie ikony (uzupełnia D-039): tylko komunikat o błędzie w formularzu demo.
- **Kolor błędu:** nowy token `--color-error` (tekst błędu i czerwona ramka pola), kontrast sprawdzony w obu trybach.

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 8 |
| Adres strony randki | `/dates/08` |
| Tytuł | Ma focha i nie mówi o co |
| Kandydat | Pan Rejestracja |
| Kontekst | Pan Rejestracja zapisuje Was na kurs tańca dla par |
| Obszar wytycznych | Identyfikacja błędów |
| KS | 3.3.1 Identyfikacja błędu (A). Pomocniczo: 1.4.1 Użycie koloru (A), 4.1.2 Nazwa, rola, wartość (A), 1.3.1 Informacje i relacje (A) |
| Narzędzia | {en:DevTools}, filtry kolorów albo skala szarości, czytniki ekranu: NVDA + Chrome, {en:VoiceOver} + Chrome, {en:TalkBack} + Chrome (D-021, D-047) |
| Liczba mikro-scen | 4 testy: 8A (3 etapy) i 8B–8D (pary), 9 stron demo |

🔧 Notatka dla zespołu: zmiana kontekstu względem czatu. Zamiast „zakładania konta” jest zapis na kurs tańca, bo lepiej pasuje do randek. Granice: **czy błąd jest wskazany i opisany** to ta randka. **Jak go poprawić** to randka 9. **Fokus na podsumowaniu błędów** to randka 7 (7D). Nazwa obszaru wytycznych („Identyfikacja błędów”) zostaje jak w wytycznych, a nazwa KS 3.3.1 jest z tłumaczenia irdpl („Identyfikacja błędu”, D-045).

---

## 2. Treść strony randki (`/dates/08`)

### 2.1 Kandydat w skrócie
- **Kandydat:** Pan Rejestracja
- **Kontekst:** zapis na kurs tańca dla par
- **Obszar:** Identyfikacja błędów
- **Kryterium sukcesu:** 3.3.1 Identyfikacja błędu (poziom A)
  - Powiązane: 1.4.1 Użycie koloru (A)

🔧 Notatka dla zespołu: „Powiązane” to dodatkowy punkt na liście KS karty, nie osobna linia (D-067).

### 2.2 Scena

> Pan Rejestracja zaprasza na kurs tańca dla par. Wypełniasz wszystko starannie i mówisz: „Zapisz nas”. Cisza. Pan Rejestracja czerwienieje, dosłownie: ramka jednego z pól robi się czerwona. „Coś się stało?” „Nic.” „Na pewno?” „Dobrze wiesz, o co chodzi.” Nie wiesz. A jeśli nie rozróżniasz czerwieni albo nie widzisz ekranu, nie masz nawet szansy się domyślić.
>
> Innym razem mówi tylko: „Nieprawidłowe dane”. Które? Jego humory też bywają nieprzewidywalne: czasem obraża się, zanim w ogóle cokolwiek powiesz, czasem zapomina o problemie, gdy tylko odwrócisz wzrok, a czasem pamięta Ci go jeszcze długo po tym, jak wszystko naprawisz.

**Ally:** „Fochy nie są komunikacją. Jeśli coś jest nie tak, powiedz, co i gdzie. Słowami, nie tylko kolorem”.

🔧 Notatka dla zespołu: zdanie o „Nieprawidłowych danych” opisuje etap 2 testu 8A.

### 2.3 A w formularzu to znaczy…

Gdy formularz wykryje błąd, musi **wskazać pole** i **opisać błąd tekstem**, np. „Adres e-mail musi zawierać znak @”, a nie tylko „Nieprawidłowe dane”. Sam kolor (czerwona ramka) nie wystarczy. Potrzebny jest tekst, a do tego może być ikona. Komunikat musi być dostępny dla technologii wspomagających: pole dostaje stan „nieprawidłowe” (`aria-invalid`) dopiero po wykryciu błędu, a tekst błędu jest powiązany z polem (`aria-describedby`). Błąd jest widoczny, dopóki użytkownik go nie poprawi, i znika, gdy dane są już poprawne.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 8A: Foch i „Nieprawidłowe dane”” (tak samo 8B–8D). Pytanie: „Twój werdykt: test 8B”, a w teście etapowym osobne pytanie przy każdym złym etapie: „Twój werdykt: test 8A, Etap 1, Foch” i „Twój werdykt: test 8A, Etap 2, Po prośbie” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty, pod „Werdykt swatki Ally”) |
|---|---|---|---|---|
| 8A | Foch i „Nieprawidłowe dane” | Historia poprawki w trzech etapach. | „Wersja do testu: Etap 1, Foch” `/demo/08/8a-1` · „Wersja do testu: Etap 2, Po prośbie” `/demo/08/8a-2` | `/demo/08/8a-fixed` (etap 3) |
| 8B | Zapominalski | Błąd znika, zanim zostanie poprawiony. | `/demo/08/8b` | `/demo/08/8b-fixed` |
| 8C | Pamiętliwy | Błąd zostaje po poprawieniu. | `/demo/08/8c` | `/demo/08/8c-fixed` |
| 8D | Obrażony z góry | Pole „nieprawidłowe”, zanim cokolwiek wpiszesz. | `/demo/08/8d` | `/demo/08/8d-fixed` |

### 2.5 Jak sprawdzić?

**Narzędzia:** {en:DevTools}, filtry kolorów albo skala szarości, czytniki ekranu: NVDA + Chrome, {en:VoiceOver} + Chrome, {en:TalkBack} + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048).

1. **Wywołaj błędy:** zostaw pola obowiązkowe puste, wpisz dane w złym formacie (np. litery w numerze telefonu, adres e-mail bez @).
2. **Sprawdź komunikaty.** Upewnij się, że:
   1. pojawia się komunikat tekstowy (nie tylko kolor ramki albo ikona),
   2. komunikat jasno wskazuje, **którego** pola dotyczy,
   3. komunikat opisuje, **co** jest nie tak.
3. **Powiązanie z polem:** komunikat jest powiązany z polem przez `aria-describedby`.
4. **Nie tylko kolor:** czerwona ramka bez tekstu nie wystarczy. Oprócz koloru jest tekst, a do tego może być ikona.
5. **`aria-invalid` w {en:DevTools}:** pole z błędem ma `aria-invalid="true"`, ustawiane **po** interakcji, a nie domyślnie.
6. **Czytnik ekranu:** wyślij pusty formularz i formularz z błędami. Błędy muszą zostać ogłoszone po wysłaniu albo po próbie wysłania formularza.
7. **Trwałość:** błąd zostaje widoczny, dopóki nie zostanie poprawiony, i nie znika przedwcześnie po zmianie fokusa. Po poprawieniu znika.
8. **Klawiatura:** po wysłaniu da się łatwo dotrzeć do pól z błędami.

Ramka „Z życia audytora” pod krokami (D-091):

> Ogłoszenie błędów to nie jedyne rozwiązanie. Często spotkasz też przeniesienie fokusu na pierwsze pole z błędem albo na podsumowanie błędów z linkami do tych pól. Każde z nich może działać dobrze, ale każde trzeba sprawdzić z czytnikiem ekranu: komunikat ma być zrozumiały i niezbyt długi.

🔧 Notatka dla zespołu: w krokach tylko rozwiązania, które są w testach; inne dobre praktyki w ramce (decyzja PO, 2026-12-07, D-091).

### 2.6 Jak ocenić?

- 🚩 **Czerwona flaga:** nie pojawia się żaden komunikat, a pole jest tylko wyróżnione kolorem. Komunikaty pojawiają się, ale nie mówią, które pole jest nieprawidłowe ani co jest nie tak. Komunikat jest niedostępny dla klawiatury lub technologii wspomagających.
- 🟡 **Żółta flaga:** komunikat nie jest powiązany z polem (`aria-describedby`), jest zbyt ogólny, znika, zanim dane zostaną poprawione, albo pozostaje widoczny po ich poprawieniu. Pole jest oznaczone jako nieprawidłowe (`aria-invalid`), zanim zaczęliśmy je wypełniać. Nietknięte pole nie może przecież zawierać błędu.
- 💬 **Do przegadania:** komunikaty są dostępne, ale można je ulepszyć.

🔧 Notatka dla zespołu: żółta flaga obejmuje przyjęte poprawki P-12 („znika, zanim dane zostaną poprawione”) i P-11 (zdanie o `aria-invalid`), D-065.

### 2.7 Ramka „Z życia audytora” (przy etapie 2 testu 8A)

🔧 Notatka dla zespołu: ramka stoi w sekcji „Werdykt swatki Ally” karty 8A, po werdykcie i komentarzu etapu 2 (pole `link` ramki wskazuje `8a-2`).

> Po zgłoszeniu „błąd sygnalizowany tylko kolorem” poprawka bywa minimalna: dochodzi jeden ogólny komunikat. Kolor plus „Nieprawidłowe dane” nadal nie mówi, które pole i co poprawić, więc przy reteście 3.3.1 wciąż nie jest spełnione.

### 2.8 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 3.3.1 Identyfikacja błędu (A):** https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
- **KS 1.4.1 Użycie koloru (A), powiązane:** https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- **Techniki:**
  - G83: tekstowy opis wymaganych pól, które nie zostały wypełnione
  - ARIA21: `aria-invalid` do oznaczenia pola z błędem
  - ARIA19: `role="alert"` lub regiony live do identyfikacji błędów
  - SCR32: walidacja po stronie klienta i dodawanie tekstu błędu przez DOM
  - G84: opis tekstowy, gdy wartość jest spoza listy dozwolonych
  - G85: opis tekstowy, gdy wartość jest w złym formacie
  - G139: mechanizm przejścia do błędów (zalecana)
  - G199: komunikat o udanym wysłaniu (zalecana)
- **Zestawy testowe:** NVDA + Chrome (Windows), {en:VoiceOver} + Chrome (macOS), {en:TalkBack} + Chrome (Android)

🔧 Notatka dla zespołu: „G84 i G85” oraz „zalecane: G139 (…), G199 (…)” rozdzielone na osobne pozycje, bo każdy kod jest linkiem do swojej techniki W3C.

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
Jak w randce 6 (`docs/scenarios/date-06.md`, 3.1), z numerem 8:
- tytuł strony: „Test 8B: Zapominalski · Wersja do testu · Randka w ciemno z formularzem” (na wersji poprawionej „… · Wersja poprawiona · …”),
- okruszki „Randka 8 › Test 8B”, link „Wróć do randki 8” przed formularzem (D-042),
- banery wersji do testu i wersji poprawionej (D-037), informacja „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”,
- zwinięte „Co sprawdzić” (ta sama lista na obu wersjach, D-044) i „Co mówi czytnik ekranu” z odczytem tylko tej wersji. Pod nagłówkiem sekcji linia: „Przybliżony odczyt. Służy jako informacja dla osób, które nie korzystają z czytnika ekranu na co dzień, a nie jako dokumentacja poszczególnych czytników. Może się różnić w zależności od czytnika, przeglądarki i systemu.” Gdy czytniki mówią to samo, sam tekst; gdy się różnią, jedno pole na sytuację z wierszami czytników z samą nazwą („NVDA”, „{en:VoiceOver}”, „{en:TalkBack}”), komentarz dla wszystkich na końcu tego pola (D-061, D-063, D-068),
- na dole, tylko na wersji do testu, najpierw „Wróć do randki i oceń kandydata” (D-042, D-060), pod nim „Zobacz wersję poprawioną”. Na wersji poprawionej „Zobacz wersję do testu” (D-040).

### 3.2 Strony etapów (8A, D-050)
- **Tytuł strony:** „Test 8A: Foch i „Nieprawidłowe dane” · Wersja do testu: Etap 2, Po prośbie · Randka w ciemno z formularzem”. Etap końcowy: „Test 8A: Foch i „Nieprawidłowe dane” · Wersja poprawiona · Randka w ciemno z formularzem”.
- **Okruszki:** „Randka 8 › Test 8A, Etap 2” („Randka 8” to link). Etap końcowy: „Randka 8 › Test 8A, Etap 3”.
- **Baner:** zwykły baner wersji do testu (etapy 1 i 2) albo wersji poprawionej (etap 3), bez nazw roboczych i bez opisu błędu.
- **Linia etapu** pod banerem, zwykły tekst: „Etap 1 z 3: Foch”, „Etap 2 z 3: Po prośbie”, „Etap 3 z 3: Idealnie”.
- **Na dole etapu 1** (D-060): „Wróć do randki i oceń kandydata” (do grupy „Twój werdykt: test 8A, Etap 1, Foch”), „Poproś, żeby powiedział, o co chodzi” (do etapu 2, ikona lupy), „Zobacz wersję poprawioną”.
- **Na dole etapu 2** (D-060): „Wróć do randki i oceń kandydata” (do grupy „Twój werdykt: test 8A, Etap 2, Po prośbie”), „Daj mu jeszcze jedną szansę” (do etapu końcowego, ikona zaznaczenia w kółku). Bez „Zobacz wersję poprawioną”, bo prowadziłby w to samo miejsce.
- **Na dole etapu końcowego:** „Zobacz wersję do testu” (do etapu 1, ikona lupy).
- Link „Wróć do randki 8” tylko na górze (D-042).

### 3.3 Formularz „Zapisz nas na kurs tańca”
- `h1`: „Zapisz nas na kurs tańca”
- `novalidate` (walidacja tylko nasza).
- Na początku formularza: „* oznacza pole obowiązkowe”.

| Pole | Etykieta | Typ / atrybuty | Instrukcja (obie wersje) |
|---|---|---|---|
| imię | Twoje imię * | text, `autocomplete="given-name"`, `required` | — |
| e-mail | E-mail * | email, `autocomplete="email"`, `required` | — |
| telefon | Telefon * | tel, `autocomplete="tel-national"`, `required` | „9 cyfr, np. 600100200” (`aria-describedby`) |

Przycisk: **„Zapisz nas”**.

### 3.4 Reguły i teksty błędów (identyczne we wszystkich demach)

| Pole | Warunek | Tekst błędu |
|---|---|---|
| imię | puste | „Wpisz swoje imię.” |
| e-mail | puste | „Wpisz adres e-mail.” |
| e-mail | brak „@” | „Adres e-mail musi zawierać znak @, np. ola@example.com.” |
| telefon | puste | „Wpisz numer telefonu.” |
| telefon | nie 9 cyfr | „Numer telefonu musi mieć 9 cyfr.” |

🔧 Notatka dla zespołu: wartości porównujemy po usunięciu spacji z początku i końca. Telefon: spacje w środku nie przeszkadzają („600 100 200” to 9 cyfr), każdy inny znak niż cyfra daje błąd „Numer telefonu musi mieć 9 cyfr.”

### 3.5 Zachowanie bazowe = wersja poprawiona każdego testu
1. Po „Zapisz nas” z błędami:
   - pod każdym polem z błędem pojawia się tekst błędu z ikoną ostrzeżenia (ikona `aria-hidden`, tekst zaczyna się od „Błąd:” w `sr-only`),
   - pole dostaje czerwoną ramkę **i** `aria-invalid="true"` oraz `aria-describedby` wskazujące tekst błędu (obok ewentualnej instrukcji),
   - Pod przyciskiem region na żywo (`role="status"`, `aria-atomic="true"`, bez `aria-relevant`, obecny od załadowania strony, pusty) pokazuje podsumowanie z ikoną ostrzeżenia i „Błąd:” w `sr-only`: **„Popraw pole: [etykieta].”** albo **„Popraw pola: [etykieta], [etykieta].”** (etykiety bez gwiazdki, D-085). Teksty błędów pod polami **nie są** regionami na żywo. **Fokus zostaje na przycisku** (D-082). (Wcześniej fokus przechodził na pierwsze pole z błędem; zmiana po testach PO z {en:TalkBack}, który nie zawsze ogłaszał błąd po przeniesieniu fokusu, D-089.)
2. Błąd danego pola znika, gdy wartość staje się poprawna (sprawdzane przy każdej zmianie wartości po pierwszym wysłaniu). Wtedy `aria-invalid` jest usuwane od razu. Podsumowanie zmienia się po przerwie w pisaniu (około 1 sekundy, D-087), a gdy nie ma już błędów, znika od razu. Zmieniona treść błędu przy polu (np. z „Wpisz adres e-mail.” na „Adres e-mail musi zawierać znak @…”) też pojawia się po przerwie w pisaniu. Podsumowanie zawsze wymienia pola, które w tej chwili pokazują błąd, więc błąd z 8B i 8C dotyczy też podsumowania.
3. Błąd **nie znika** przy wyjściu z pola, jeśli wartość nadal jest błędna.
4. Przy pierwszym wejściu na stronę żadne pole nie ma `aria-invalid`.
5. Po poprawnym wysłaniu region statusu (obecny od załadowania strony): **„Zapisani! Pierwsza lekcja w czwartek o 19:00.”** Fokus zostaje na przycisku.

Każda zła wersja (i każdy zły etap) odbiera **jeden** z tych elementów (opis w testach).

🔧 Notatka dla zespołu: tekst „Błąd:” w `sr-only` zaczyna się od spacji albo stoi w osobnym elemencie, bo Chrome dokleja spację przed ukrytym tekstem w nazwie dostępnej. Przy zmianie wartości po pierwszym wysłaniu błąd, który już jest, może zmienić treść (np. z „Wpisz adres e-mail.” na „Adres e-mail musi zawierać znak @…”), ale nowe błędy pojawiają się dopiero po kolejnym „Zapisz nas”.

---

## 4. Test 8A: „Foch i „Nieprawidłowe dane””, trzy etapy

**Cel:** pokazać historię poprawki. Najpierw błąd sygnalizowany tylko kolorem, potem poprawka „dodaj komunikat”, która nadal nie spełnia 3.3.1, a na końcu wersja dobra.

### 4.1 Etapy

| Etap | URL | Kontekst | Zachowanie | Werdykt |
|---|---|---|---|---|
| 1. Foch | `/demo/08/8a-1` | „Pan Rejestracja czerwienieje. Ale nie mówi, o co chodzi.” | po wysłaniu pola z błędem mają **tylko czerwoną ramkę**: bez tekstu, ikony, `aria-invalid` i `aria-describedby`. **Fokus zostaje na przycisku**, nic nie jest ogłaszane (D-067) | 🚩 Czerwona flaga |
| 2. Po prośbie | `/demo/08/8a-2` | „Po prośbie, żeby powiedział, o co chodzi.” | czerwone ramki jak w etapie 1 **plus** komunikat w regionie podsumowania pod przyciskiem (D-085, to samo miejsce i wygląd co podsumowanie w etapie 3): **„Nieprawidłowe dane. Popraw formularz.”** Bez tekstów przy polach i bez `aria-invalid`. Komunikat nie zmienia się w trakcie poprawiania pól, znika, gdy żadne pole nie ma już błędu. Fokus zostaje na przycisku | 🚩 Czerwona flaga |
| 3. Idealnie | `/demo/08/8a-fixed` | „Za trzecim razem: mówi, co i gdzie.” | zachowanie bazowe | ✅ Zielona flaga |

🔧 Notatka dla zespołu: etapy budują się na sobie (D-067): etap 1 to fokus na przycisku i tylko kolor, etap 2 to fokus na przycisku i ogólny komunikat, etap 3 (wersja poprawiona) to konkretny komunikat przy polu i podsumowanie z nazwami pól pod przyciskiem, fokus na przycisku (D-089).

🔧 Notatka dla zespołu: etap 2 łączy dwa błędy (kolor i ogólny komunikat), bo to historia poprawki. Fokus zostaje na przycisku, jak we wszystkich etapach. Region pod przyciskiem istnieje od załadowania strony (pusty), żeby ogłoszenie było niezawodne (wcześniej `role="alert"` nad formularzem, zmiana D-089). Czerwona ramka w etapach 1 i 2 ma kontrast co najmniej 3:1 z tłem, żeby błąd dotyczył wyłącznie braku tekstu.

### 4.2 Kroki testera

Ta sama lista na wszystkich trzech etapach (połączone kroki dawnych testów 8A i 8B).

1. **Narzędzia:**
   1. Włącz skalę szarości. Możesz to zrobić na kilka sposobów:
      - **{en:DevTools} w Chrome:** otwórz {en:DevTools} (F12 albo Cmd+Option+I), potem menu z trzema kropkami → {en:More tools} → {en:Rendering} i w sekcji {en:Emulate vision deficiencies} wybierz {en:Achromatopsia}. Link: „Instrukcja: {en:Emulate vision deficiencies}” https://developer.chrome.com/docs/devtools/rendering/apply-effects?hl=pl
      - **Ustawienia systemu na komputerze:** „Windows: filtry kolorów” https://support.microsoft.com/pl-pl/accessibility/windows/use-color-filters-in-windows, „macOS: filtry kolorów” https://support.apple.com/pl-pl/guide/mac-help/mchl11ddd4b3/mac
      - **Wtyczka do przeglądarki z symulacją widzenia barw**, np. „{en:Pour}” https://chromewebstore.google.com/detail/pour-accessibility-checke/cmebappepecpgihmahkfmaahmajglgch
      - **Telefon z Androidem:** „Android: korekcja kolorów, opcja Skala szarości” https://support.google.com/accessibility/android/answer/11183305?hl=pl
      - **iPhone:** Ustawienia → Dostępność → Ekran i wielkość tekstu → Filtry kolorów → Skala szarości. „iPhone: filtry kolorów” https://support.apple.com/pl-pl/guide/iphone/iph3e2e1fb0/ios

      Więcej o tych narzędziach na stronie „Narzędzia” (link do `/tools`).
   2. Jeszcze raz sprawdź, czy widać, które pole jest błędne.
2. **Mysz:**
   1. Zostaw imię puste, wpisz e-mail bez „@” i kliknij „Zapisz nas”.
   2. Spójrz: czy wiesz, co i gdzie poprawić?
   3. Wpisz imię, wyczyść e-mail, wpisz telefon „600 100” i kliknij „Zapisz nas” jeszcze raz. Spróbuj ustalić, które pole jest złe i dlaczego.
3. **Klawiatura (bez czytnika ekranu):**
   1. Zostaw imię puste, wpisz e-mail bez „@”, przejdź Tabem do „Zapisz nas” i naciśnij Enter.
   2. Zanotuj, gdzie jest fokus i czy przy polu widać, co jest nie tak.
4. **Czytnik ekranu: komputer:**
   1. Zostaw imię puste, wpisz e-mail bez „@” i aktywuj „Zapisz nas”. Zanotuj, co ogłasza czytnik po wysłaniu i gdzie jest fokus.
   2. Przejdź do pola „Twoje imię”. Zanotuj, czy wiesz, co poprawić.
   3. Wpisz imię, wyczyść e-mail, wpisz telefon „600 100” i aktywuj „Zapisz nas” jeszcze raz. Zanotuj, czy wiesz, które pole jest złe i dlaczego.
5. **Czytnik ekranu: telefon:**
   1. Zostaw imię puste, wpisz e-mail bez „@” i aktywuj „Zapisz nas”. Zanotuj, co ogłasza czytnik po wysłaniu i gdzie jest fokus.
   2. Przejdź kolejno przez pola. Zanotuj, czy czytnik informuje o błędzie przy polu.
   3. Wpisz imię, wyczyść e-mail, wpisz telefon „600 100” i aktywuj „Zapisz nas” jeszcze raz. Zanotuj, czy wiesz, które pole jest złe i dlaczego.

🔧 Notatka dla zespołu: w „Co sprawdzić” linki do dokumentacji przez `ExternalLink` (D-049), link „Narzędzia” to zwykły link wewnętrzny. Teksty linków: „Instrukcja: {en:Emulate vision deficiencies}”, „Windows: filtry kolorów”, „macOS: filtry kolorów”, „{en:Pour}”, „Android: korekcja kolorów, opcja Skala szarości”, „iPhone: filtry kolorów”, „Narzędzia”.

### 4.3 Oczekiwany wynik

Każda strona etapu pokazuje tylko swoje wiersze.

| Etap | Sytuacja | Co słychać |
|---|---|---|
| 1. Foch | Po „Zapisz nas” | Nic nie jest ogłaszane. Fokus zostaje na przycisku. |
| 1. Foch | Po powrocie do pola | |
| 1. Foch | NVDA | Twoje imię gwiazdka, pole edycji, wymagane |
| 1. Foch | VoiceOver | Twoje imię gwiazdka, wymagane, edycja tekstu |
| 1. Foch | TalkBack | Wymagany, Twoje imię gwiazdka, pole edycji |
| 1. Foch | (na końcu, dla wszystkich czytników) | Nic nie wskazuje na błąd. |
| 2. Po prośbie | Po „Zapisz nas” z nieprawidłowymi danymi | „Błąd: Nieprawidłowe dane. Popraw formularz.” Nie wiadomo, które pole ani co poprawić. Fokus zostaje na przycisku. |
| 3. Idealnie | Po „Zapisz nas” z pustym formularzem | „Błąd: Popraw pola: Twoje imię, E-mail, Telefon.” Fokus zostaje na przycisku. |
| 3. Idealnie | Po powrocie do pola „Twoje imię” | |
| 3. Idealnie | NVDA | Twoje imię gwiazdka, pole edycji, wymagane, nieprawidłowy wpis. Błąd: Wpisz swoje imię. |
| 3. Idealnie | VoiceOver | Twoje imię gwiazdka. Błąd, wpisz swoje imię, wymagane, nieprawidłowe dane, edycja tekstu. |
| 3. Idealnie | TalkBack | Błąd, nieprawidłowy wpis. Wymagany. Twoje imię gwiazdka, pole edycji. Błąd: wpisz swoje imię. |
| 3. Idealnie | Po ponownym wysłaniu (imię i telefon uzupełnione, e-mail pusty) | „Błąd: Popraw pole: E-mail.” Fokus zostaje na przycisku. |
| 3. Idealnie | Po powrocie do pola „E-mail” | |
| 3. Idealnie | NVDA | E-mail gwiazdka, pole edycji, wymagane, nieprawidłowy wpis. Błąd: Wpisz adres e-mail. |
| 3. Idealnie | VoiceOver | E-mail gwiazdka. Błąd, wpisz adres e-mail, wymagane, nieprawidłowe dane, e-mail. |
| 3. Idealnie | TalkBack | Błąd, nieprawidłowy wpis. Wymagany. E-mail gwiazdka, pole edycji. Błąd: wpisz adres e-mail. |

🔧 Notatka dla zespołu: odczyty z testów PO (2026-12-03), słowo w słowo (D-063). Wtedy fokus przechodził na pole, więc odczyty pola trafiły do sytuacji „Po powrocie do pola”. Ogłoszenia po wysłaniu (etap 2 i 3) są wyprowadzone z D-085, do sprawdzenia w testach PO (D-089). Różnice między czytnikami zostają dokładnie tak, jak w testach: „wymagany” w {en:TalkBack}, „wymagane” w NVDA i {en:VoiceOver}, „nieprawidłowy wpis” w NVDA i {en:TalkBack}, „nieprawidłowe dane” w {en:VoiceOver}. Końcowe „e-mail” w odczycie {en:VoiceOver} to typ pola. Wiersze czytników pod wierszem sytuacji mają nagłówek z samą nazwą czytnika (D-067, D-068).

🔧 Notatka dla zespołu: wynik w skali szarości (etapy 1 i 2: ramka jest ledwo odróżnialna; etap 3: tekst błędu i ikona są widoczne) to obserwacja wzrokowa, a nie odczyt czytnika, więc nie trafia do „Co mówi czytnik ekranu” (D-055).

### 4.4 Werdykt (osobny dla każdego złego etapu)
- **Etap 1, Foch:** 🚩 **Czerwona flaga:** nie pojawia się żaden komunikat, a pole jest tylko wyróżnione kolorem. Narusza też KS 1.4.1 Użycie koloru: błąd jest sygnalizowany wyłącznie kolorem ramki.
  **Komentarz Ally:** „Czerwienienie się ze złości to jeszcze nie komunikacja. Powiedz, o co chodzi.”
- **Etap 2, Po prośbie:** 🚩 **Czerwona flaga:** komunikat się pojawia, ale nie mówi, które pole jest nieprawidłowe ani co jest nie tak.
  **Komentarz Ally:** „»Coś jest nie tak« bez szczegółów to zaproszenie do zgadywania. A zgadywanie na kursie tańca kończy się nadepnięciem na stopę.”
  Po komentarzu ramka „Z życia audytora” (2.7).
- Etap 3 to wersja poprawiona (✅ Zielona flaga), bez pytania „Twój werdykt”.

### 4.5 Kryteria akceptacji testu
- [ ] Wszystkie 3 etapy mają identyczny formularz, teksty i reguły. Różni się tylko sposób pokazania błędu.
- [ ] Etap 1: tylko kolor ramki (kontrast co najmniej 3:1), fokus zostaje na przycisku, nic nie jest ogłaszane (D-067).
- [ ] Etap 2: ramki z etapu 1 i jeden ogólny komunikat w `role="alert"` (obecnym od początku), fokus zostaje na przycisku.
- [ ] Linki „Poproś, żeby powiedział, o co chodzi” i „Daj mu jeszcze jedną szansę” prowadzą do kolejnych etapów (3.2).

---

## 5. Test 8B: „Zapominalski”

- Kontekst: „Pan Rejestracja zapomina o problemie, gdy tylko odwrócisz wzrok.”
- **Zła (`/demo/08/8b`). Błąd:** jak w bazie, ale tekst błędu, ramka i `aria-invalid` **znikają przy wyjściu z pola** (blur), nawet jeśli wartość nadal jest błędna.
- **Dobra (`/demo/08/8b-fixed`):** zachowanie bazowe.

### 5.1 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Zostaw wszystkie pola puste i kliknij „Zapisz nas”.
   2. Kliknij w pole „Twoje imię”, a później „E-mail”, nic nie wpisując. Spójrz na pole „Twoje imię”.
2. **Klawiatura (bez czytnika ekranu):**
   1. Zostaw wszystkie pola puste i naciśnij Enter na „Zapisz nas”. Wróć do pola „Twoje imię” (Shift + Tab).
   2. Naciśnij Tab, nic nie wpisując. Spójrz na pole „Twoje imię”.
3. **Czytnik ekranu: komputer:**
   1. Zostaw wszystkie pola puste i aktywuj „Zapisz nas”. Wróć do pola „Twoje imię”.
   2. Przejdź Tabem do następnego pola, nic nie wpisując, a potem wróć. Zanotuj, czy przy „Twoje imię” czytnik nadal ogłasza błąd.
4. **Czytnik ekranu: telefon:**
   1. Zostaw wszystkie pola puste i aktywuj „Zapisz nas”. Wróć do pola „Twoje imię”.
   2. Przejdź do następnego pola, nic nie wpisując, a potem wróć. Zanotuj, czy przy „Twoje imię” czytnik nadal ogłasza błąd.

### 5.2 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po wyjściu z pola i powrocie | Błąd przy polu znika. Po powrocie: „Twoje imię gwiazdka, pole edycji, wymagane”. Brak informacji o błędzie, mimo że wartość nie została poprawiona. | Błąd zostaje. Po powrocie do pola: „…nieprawidłowy wpis. Błąd: Wpisz swoje imię.” Komunikat znika dopiero wtedy, gdy w polu jest poprawna wartość. |

### 5.3 Werdykt
- 🟡 **Żółta flaga:** komunikat o błędzie znika, zanim dane zostaną poprawione.

**Komentarz Ally:** „Zapomniał o problemie po jednym kroku w bok. Tylko że problem nie zniknął.”

🔧 Notatka dla zespołu: trwałość (punkt 7 wytycznych) bez przypisanej krytyczności w wytycznych; przyjęta poprawka P-12 (D-065): Znaczący.

---

## 6. Test 8C: „Pamiętliwy”

- Kontekst: „Pan Rejestracja długo pamięta Ci błąd, nawet gdy już wszystko naprawisz.”
- **Zła (`/demo/08/8c`). Błąd:** jak w bazie, ale po poprawieniu wartości **tekst błędu, ramka i `aria-invalid` zostają** aż do kolejnego naciśnięcia „Zapisz nas”.
- **Dobra (`/demo/08/8c-fixed`):** zachowanie bazowe.

### 6.1 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wpisz e-mail „ola” i kliknij „Zapisz nas”.
   2. Popraw e-mail na „ola@example.com”. Zanotuj, czy błąd zniknął.
2. **Klawiatura (bez czytnika ekranu):**
   1. Wpisz e-mail „ola” i naciśnij Enter na „Zapisz nas”.
   2. Przejdź do pola „E-mail” i popraw na „ola@example.com”. Zanotuj, czy błąd zniknął.
3. **Czytnik ekranu: komputer:**
   1. Wpisz e-mail „ola” i aktywuj „Zapisz nas”. Zanotuj, co ogłasza czytnik.
   2. Przejdź do pola „E-mail” i popraw na „ola@example.com”. Wyjdź z pola i wróć do niego. Zanotuj, czy czytnik nadal ogłasza błąd.
4. **Czytnik ekranu: telefon:**
   1. Wpisz e-mail „ola” i aktywuj „Zapisz nas”. Zanotuj, co ogłasza czytnik.
   2. Przejdź do pola „E-mail” i popraw na „ola@example.com”. Przejdź do innego pola i wróć. Zanotuj, czy czytnik nadal ogłasza błąd.

### 6.2 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po poprawieniu e-maila | „E-mail gwiazdka, pole edycji, wymagane, nieprawidłowe, ola@example.com. Błąd: Adres e-mail musi zawierać znak @…”, mimo że adres jest już poprawny. | „E-mail gwiazdka, pole edycji, wymagane, ola@example.com”. Gdy wartość jest poprawna, błąd się nie wyświetla. |

### 6.3 Werdykt
- 🟡 **Żółta flaga:** komunikat o błędzie pozostaje widoczny po poprawieniu danych.

**Komentarz Ally:** „Wypominanie błędu, który został już naprawiony, nikomu nie służy. Ani w związku, ani w formularzu.”

---

## 7. Test 8D: „Obrażony z góry”

- Kontekst: „Pan Rejestracja obraża się, zanim w ogóle cokolwiek powiesz.”
- **Zła (`/demo/08/8d`). Błąd:** od załadowania strony wszystkie trzy pola mają **`aria-invalid="true"`**, choć niczego jeszcze nie wpisano. Wizualnie nic tego nie zdradza. Reszta jak w bazie.
- **Dobra (`/demo/08/8d-fixed`):** zachowanie bazowe.

🔧 Notatka dla zespołu: „reszta jak w bazie” znaczy, że po pierwszym „Zapisz nas” stan pól odpowiada już wynikowi sprawdzenia (pola poprawne tracą `aria-invalid`). Błąd dotyczy tylko stanu przed jakąkolwiek interakcją.

### 7.1 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W {en:DevTools} sprawdź atrybut `aria-invalid` przed jakąkolwiek interakcją.
2. **Mysz:**
   1. Spójrz na formularz przed wpisaniem czegokolwiek. Czy coś wskazuje na błąd?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola, nic nie wpisując. Zanotuj, czy coś wskazuje na błąd.
4. **Czytnik ekranu: komputer:**
   1. Zaraz po wejściu na stronę przejdź Tabem do pierwszego pola. Zanotuj, co ogłasza czytnik.
5. **Czytnik ekranu: telefon:**
   1. Zaraz po wejściu na stronę przejdź do pierwszego pola. Zanotuj, co ogłasza czytnik.

### 7.2 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Pierwsze pole przed wpisaniem | | |
| NVDA | Twoje imię gwiazdka, pole edycji, wymagane, nieprawidłowy wpis | Twoje imię gwiazdka, pole edycji, wymagane |
| VoiceOver | Twoje imię gwiazdka, wymagane, nieprawidłowe dane, edycja tekstu. | Twoje imię gwiazdka, wymagane, edycja tekstu. |
| TalkBack | Błąd, nieprawidłowy wpis. Wymagany. Twoje imię gwiazdka, pole edycji. | Wymagany. Twoje imię gwiazdka, pole edycji. |
| (na końcu, dla wszystkich czytników) | Jeszcze przed wpisaniem czegokolwiek. | nie dotyczy |

🔧 Notatka dla zespołu: odczyty 8B–8D z testów PO (2026-12-03), słowo w słowo (D-063); 8C wersja do testu bez zmian, z kropką na końcu. Na stronie wiersz „Pierwsze pole przed wpisaniem” jest nagłówkiem sytuacji, a pod nim wiersze czytników.

### 7.3 Werdykt
- 🟡 **Żółta flaga:** pole jest oznaczone jako nieprawidłowe, zanim użytkownik cokolwiek zrobił. Wprowadza to w błąd użytkowników czytników.

**Komentarz Ally:** „Obrazić się, zanim padło pierwsze słowo, to rekord nawet jak na Pana Rejestrację.”

🔧 Notatka dla zespołu: `aria-invalid` nie powinno być domyślne (punkt 5.1 wytycznych), bez przypisanej krytyczności w wytycznych; przyjęta poprawka P-11 (D-065): Znaczący.

---

## 8. Po budowie: do uzupełnienia

- [x] odczyty z testów PO dla 3 zestawów (2026-12-03, D-067),
- [ ] jak zestawy odczytują `sr-only` „Błąd:” przed tekstem błędu,
- [ ] ogłoszenia podsumowania pod przyciskiem (D-089): etap 2 i 3 testu 8A, 8B (podsumowanie zmienia się po wyjściu z pola), 8C (podsumowanie zostaje), czy przerwa w pisaniu wystarcza,
- [ ] polskie nazwy menu skali szarości w {en:DevTools} (przy polskim interfejsie Chrome), Windows, macOS, Androidzie i iPhonie,
- [ ] co dokładnie symuluje wtyczka {en:Pour} i czy nie wysyła treści strony poza przeglądarkę (przed publikacją).
