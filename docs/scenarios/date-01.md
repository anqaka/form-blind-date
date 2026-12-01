# Scenariusz: Randka 1, „Nie przedstawił się”

Status: **PACZKA A, w budowie** (gałąź `feat/date-01`) · Transkrypcje: **niezweryfikowane (≈)**
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-050, D-052, D-053, D-055 · Poprawka wytycznych: P-10 (przyjęta, D-053)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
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
| Narzędzia | skanery dostępności, drzewo dostępności w DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome (D-021, D-047) |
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

**Narzędzia:** skanery dostępności, drzewo dostępności w DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048). Przy „skanery dostępności” przycisk „?” z podpowiedzią (D-055), tekst w 2.5.1.

#### 2.5.1 Podpowiedź „skaner dostępności” (D-055)

Przycisk „?” o nazwie „Co to jest skaner dostępności?” po słowach „skaner dostępności” / „skanery dostępności” (strona randki, linia „Narzędzia”; test 1A, „Co sprawdzić”). Tekst podpowiedzi:

> Narzędzia automatyczne sprawdzające dostępność. Nie podajemy tutaj konkretnego narzędzia, ponieważ wszystkie działają podobnie. Użyj tego, które lubisz najbardziej, może być w formie wtyczki do przeglądarki, np. axe DevTools, ARC Toolkit, WAVE itd. Jeśli nie wiesz, czego użyć, sprawdź link „Narzędzia” w stopce.

1. **Czy etykieta jest widoczna?** Sprawdź wszystkie formularze na stronie. Każde pole, lista, obszar tekstowy i kontrolka niestandardowa ma wyraźnie widoczną etykietę, która:
   1. jest blisko pola i wyraźnie z nim związana (zwykle nad nim albo po lewej),
   2. nie znika po najechaniu kursorem ani podczas wpisywania.
2. **Placeholder:** placeholder nie zastępuje etykiety. Znika po wpisaniu danych, często ma za słaby kontrast i nie wszystkie czytniki odczytują go niezawodnie.
3. **Opcje do wyboru:** w przyciskach opcji, polach wyboru i listach każda opcja ma podpis, który mówi dokładnie, co się wybiera.
4. **Czytnik ekranu:** przechodź Tabem przez formularz (na TalkBack przesuwaj palcem). Każde pole musi zostać odczytane razem z etykietą. Pole bez etykiety czytnik przedstawi tylko typem, np. „pole edycji”.
5. **Grupy:** każda grupa pól (np. przyciski opcji) ma widoczną nazwę grupy. Grupa w `fieldset` ma `legend` albo nazwę przez `aria-label` lub `aria-labelledby`.
6. **Pola obowiązkowe:** jeśli są oznaczone gwiazdką, na początku formularza jest wyjaśnienie („* oznacza pole obowiązkowe”).

### 2.6 Werdykt Ally (ogólny)

- 🚩 **Czerwona flaga:** pole nie ma etykiety, opcja do wyboru nie ma etykiety, etykieta nie jest widoczna albo jako etykieta służy placeholder.
- 🟡 **Żółta flaga (do weryfikacji):** brakuje informacji o tym, co oznacza oznaczenie pól obowiązkowych.

Według wytycznych prawie każdy problem w tym obszarze jest krytyczny. Wyjątek to brak wyjaśnienia oznaczenia pól obowiązkowych.

🔧 Notatka dla zespołu: żółta flaga to przyjęta poprawka P-10 (D-053), zgodna z randką 4 („brakuje informacji o polach obowiązkowych” = Znaczący). Dopisek „(do weryfikacji)” jest widoczny na stronie, na prośbę PO.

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
- Odczyty: wersja do testu pokazuje tylko kolumnę „Zła wersja”, wersja poprawiona tylko kolumnę „Dobra wersja”, bez tych nazw, z dopiskiem „Przybliżony odczyt, do weryfikacji”. Wiersze z „nie dotyczy” pomijamy.
- Na dole link do drugiej wersji (D-040): „Zobacz wersję poprawioną” (ikona zaznaczenia w kółku) na wersji do testu, „Zobacz wersję do testu” (ikona lupy) na wersji poprawionej.
- Tylko na wersji do testu, na samym końcu: „Wróć do randki i oceń kandydata” (bez ikony), prowadzi do grupy „Twój werdykt” tego testu (D-042).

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
   2. Uruchom skaner dostępności (z podpowiedzią, 2.5.1) i zanotuj, co zgłasza.
2. **Mysz:**
   1. Spójrz na formularz. Czy wiesz, co wpisać w każde pole?
   2. Kliknij w każde pole po kolei i zanotuj, czy coś mówi Ci, czego dotyczy.
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez wszystkie pola.
   2. Przy każdym polu zanotuj, czy widać, czego dotyczy.
4. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem przez pola i zanotuj, co czytnik ogłasza przy każdym z nich.
   2. **VoiceOver:** przejdź Tabem przez pola i zanotuj, co słychać przy każdym z nich.
   3. **TalkBack:** przesuwaj palcem w prawo przez pola i zanotuj, co TalkBack ogłasza przy każdym z nich.

### 4.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Przejście przez pola | ≈ „Pole edycji, puste” trzy razy (przy obszarze tekstowym ≈ „Pole edycji, wiele wierszy”) | ≈ „Twoje imię, pole edycji”, „Twój e-mail, pole edycji”, „Wiadomość, pole edycji, wiele wierszy” |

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
- Formularz z 3.2.

### 5.2 Zła wersja (`/demo/01/1b`)
- **Błąd:** brak `label`. Każde pole ma tylko `placeholder` o treści etykiety: „Twoje imię”, „Twój e-mail”, „Wiadomość”.
- Kolor placeholdera: domyślny przeglądarki (bez podnoszenia kontrastu), bo tak zwykle wygląda w praktyce.

### 5.3 Dobra wersja (`/demo/01/1b-fixed`)
- Widoczne etykiety nad polami (jak 1A dobra), bez placeholderów.

### 5.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. Sprawdź kontrast tekstu w pustym polu (np. w DevTools albo narzędziem do kontrastu).
2. **Mysz:**
   1. Kliknij pole „Twoje imię”, wpisz coś i kliknij następne pole. Wróć wzrokiem: czy wiesz, co to było za pole?
   2. Wypełnij wszystkie pola, a potem sprawdź, czy da się poznać przeznaczenie każdego z nich.
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pierwszego pola, wpisz coś i przejdź Tabem dalej.
   2. Wypełnij wszystkie pola i zanotuj, czy nadal widać, czego dotyczy każde z nich.
4. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem przez puste pola, a potem przez wypełnione. Zanotuj, co słychać w obu przypadkach.
   2. **VoiceOver:** przejdź Tabem przez puste pola, a potem przez wypełnione. Zanotuj, co słychać w obu przypadkach.
   3. **TalkBack:** przesuwaj palcem przez puste pola, wypełnij jedno na klawiaturze ekranowej i wróć do niego. Zanotuj, co słychać w obu przypadkach.
   4. Niezależnie od tego, co słychać, spójrz na ekran: czy przy wypełnionym polu widać, czego dotyczy?

### 5.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Puste pole | część czytników odczyta placeholder jako nazwę, np. ≈ „Twoje imię, pole edycji”. Odczyt zależy od czytnika i przeglądarki | ≈ „Twoje imię, pole edycji” |
| Wypełnione pole | wizualnie znika jakakolwiek informacja o przeznaczeniu pola | etykieta jest widoczna i odczytywana niezależnie od tego, czy pole jest puste |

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

1. **Mysz:**
   1. Spójrz na opcje. Czy wiesz, co oznacza każda z nich? Czy bez ikon też byłoby to jasne?
   2. Kliknij jedną opcję i „Zapisz”. Zanotuj, co pokazuje komunikat.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do grupy i poruszaj się strzałkami między opcjami.
   2. Zanotuj, czy przy każdej opcji widać, co się wybiera.
3. **Czytnik ekranu:**
   1. **NVDA:** wejdź Tabem w grupę i poruszaj się strzałkami. Zanotuj, co czytnik ogłasza przy każdej opcji.
   2. **VoiceOver:** wejdź Tabem w grupę i poruszaj się strzałkami. Zanotuj, co słychać przy każdej opcji.
   3. **TalkBack:** przesuwaj palcem w prawo przez opcje. Zanotuj, co TalkBack ogłasza przy każdej z nich.

### 6.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wejście w grupę | ≈ „Jak wolisz się kontaktować?, grupa. Przycisk opcji, niezaznaczony, 1 z 3.” Bez nazwy opcji | ≈ „Jak wolisz się kontaktować?, grupa. Telefon, przycisk opcji, niezaznaczony, 1 z 3.” |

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

1. **Mysz:**
   1. Spójrz na opcje. Czy wiesz, czego dotyczy wybór („Rano” czego)?
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pierwszej opcji i poruszaj się strzałkami.
   2. Zanotuj, czy widać pytanie, na które odpowiadasz.
3. **Czytnik ekranu:**
   1. **NVDA:** wejdź Tabem w grupę. Zanotuj, czy czytnik ogłasza nazwę grupy przed pierwszą opcją.
   2. **VoiceOver:** wejdź Tabem w grupę. Zanotuj, czy słychać nazwę grupy przed pierwszą opcją.
   3. **TalkBack:** przesuń palcem do pierwszej opcji. Zanotuj, czy TalkBack ogłasza nazwę grupy.

### 7.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wejście w grupę | ≈ „Rano, przycisk opcji, niezaznaczony, 1 z 3.” Bez nazwy grupy | ≈ „Kiedy możemy się spotkać?, grupa. Rano, przycisk opcji, niezaznaczony, 1 z 3.” |

### 7.6 Werdykt
- 🚩 **Czerwona flaga:** etykieta grupy nie jest widoczna (i nie ma jej w kodzie).

**Komentarz Ally:** „»To kiedy?« bez pytania to jak zaproszenie bez daty i miejsca. Brzmi miło, ale nikt nie wie, na co się zgadza.”

🔧 Notatka dla zespołu: przypadek, gdy pytanie **jest widoczne**, ale nie jest powiązane z grupą w kodzie, należy do randki 4 (🟡 żółta flaga według wytycznych).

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
3. **Czytnik ekranu:**
   1. **NVDA:** czytaj stronę od początku formularza strzałką w dół. Zanotuj, czy przed pierwszym polem pada wyjaśnienie gwiazdki i jak czytnik odczytuje „*”.
   2. **VoiceOver:** czytaj od początku formularza (VO + strzałka w prawo). Zanotuj, czy przed pierwszym polem pada wyjaśnienie gwiazdki i jak VoiceOver odczytuje „*”.
   3. **TalkBack:** przesuwaj palcem w prawo od początku formularza. Zanotuj, czy przed pierwszym polem pada wyjaśnienie gwiazdki.

### 8.5 Oczekiwany wynik (≈)

| | Zła wersja | Dobra wersja |
|---|---|---|
| Od początku formularza | ≈ „Twoje imię gwiazdka, pole edycji, wymagane”. Czytnik powie „wymagane”, ale osoba patrząca nie dostaje wyjaśnienia gwiazdki | ≈ „* oznacza pole obowiązkowe”, potem ≈ „Twoje imię gwiazdka, pole edycji, wymagane” |

### 8.6 Werdykt
- 🟡 **Żółta flaga:** brakuje informacji o tym, co oznacza oznaczenie pól obowiązkowych.

**Komentarz Ally:** „Gwiazdki są piękne na niebie. W formularzu bez wyjaśnienia tylko budzą niepokój.”

### 8.7 Kryteria akceptacji testu
- [ ] `required` i gwiazdki identyczne w obu wersjach.
- [ ] Dobra wersja: wyjaśnienie przed pierwszym polem, w kolejności czytania.

---

## 9. Po pilocie: do uzupełnienia

- [ ] zweryfikowane transkrypcje dla 3 zestawów,
- [ ] jak każdy zestaw odczytuje placeholder w 1B (jako nazwę, opis, czy wcale),
- [ ] czy czytniki odczytują znak „*” w etykiecie i jak,
- [x] decyzja o P-10 (krytyczność 1E): 🟡 żółta flaga, D-053.
