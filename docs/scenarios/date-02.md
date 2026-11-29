# Scenariusz: Randka 2, „Nie wiem, czego ode mnie oczekujesz”

Status: **PACZKA A, do akceptacji PO** (nie budować przed decyzją go po pilocie) · Transkrypcje: **niezweryfikowane (≈)**
Decyzje: D-005, D-006, D-016, D-019, D-021, D-023, D-027

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.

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
| Narzędzia | czytniki ekranu: NVDA + Chrome, VoiceOver + Brave, TalkBack + Chrome |
| Liczba mikro-scen | 3 pary (2A–2C), po jednej na każdy poziom krytyczności |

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

### 2.4 Mikro-sceny

| Scena | Tytuł | Jedno zdanie | Linki |
|---|---|---|---|
| 2A | Podaj mi datę | Pole daty bez żadnej informacji o formacie. | `/demo/02/2a-bad` · `/demo/02/2a-good` |
| 2B | Mignęło i zniknęło | Wymagania tylko w placeholderze. | `/demo/02/2b-bad` · `/demo/02/2b-good` |
| 2C | Na samym dole strony | Instrukcja daleko od pola. | `/demo/02/2c-bad` · `/demo/02/2c-good` |

### 2.5 Jak sprawdzić?

**Narzędzia:** czytniki ekranu: NVDA + Chrome, VoiceOver + Brave, TalkBack + Chrome.

1. **Kontrola wizualna:** przejrzyj formularze i sprawdź, czy pola nie wymagają dodatkowych informacji, w szczególności:
   1. formatu danych (data, numer telefonu, wymagania hasła),
   2. wyjaśnień, gdy dane są niestandardowe (limity, zakresy, zasady).
2. **Placeholder:** placeholder nie jest jedynym sposobem przekazania tych informacji.
3. **Czytnik ekranu:** spróbuj wypełnić formularz i sprawdź, czy wszystkie pola są opisane etykietami lub instrukcjami. Upewnij się, że masz wszystkie informacje potrzebne do poprawnego wypełnienia, zanim zaczniesz pisać.
4. **Pola obowiązkowe:** są odpowiednio oznaczone, a na początku formularza jest wyjaśnienie oznaczenia.

### 2.6 Werdykt Ally (ogólny)

- 🚩 **Czerwona flaga:** brakuje informacji o wymaganym formacie (brak placeholdera, etykiety i instrukcji), przez co bardzo trudno albo wręcz nie da się zrozumieć, jakie dane są wymagane.
- 🟡 **Żółta flaga:** brakuje części informacji o wymaganym formacie lub danych, instrukcji albo szczegółów.
- 💬 **Do przegadania:** informacje są podane, ale trudno je znaleźć, np. gdzieś na stronie, daleko od pola.

### 2.7 Ściąga

- **KS 3.3.2:** https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
- **Techniki:**
  - G89: podanie oczekiwanego formatu danych i przykładu
  - G184: instrukcje tekstowe na początku formularza lub zestawu pól
  - G131: opisowe etykiety
  - ARIA1: `aria-describedby` do powiązania instrukcji z polem
- **Więcej:** https://www.w3.org/WAI/tutorials/forms/instructions/

---

## 3. Wspólne dane dla dem

- `h1` każdego dema: „Zarezerwuj nam stolik”
- Każde demo ma jedno pole (temat sceny), przycisk **„Zarezerwuj”** i region statusu.
- Komunikaty po wysłaniu są **identyczne w obu wersjach** (scena nie dotyczy komunikatów o błędach):
  - poprawnie: „Zarezerwowane: [wartość]”,
  - niepoprawnie: tekst z kolumny „Komunikat błędu” w tabeli danej sceny, powiązany z polem (`aria-describedby`) i ogłoszony w regionie statusu.

🔧 Notatka dla zespołu: w złych wersjach komunikat błędu ujawnia format dopiero po fakcie. To celowe, bo pokazuje różnicę między „powiedz wcześniej” (ta randka) a „podpowiedz po błędzie” (randka 9).

---

## 4. Scena 2A: „Podaj mi datę”

**Cel:** pole o niestandardowym formacie bez żadnej informacji. Poziom: 🚩 czerwona flaga.

| Element | Wartość |
|---|---|
| Kontekst | „Pani Rezerwacja pyta o datę randki.” |
| Pole | etykieta **„Data rezerwacji”**, `type="text"`, `inputmode="numeric"` |
| Poprawny format | DD.MM.RRRR, np. 12.12.2026 (dwie cyfry dnia, dwie miesiąca, cztery roku, kropki) |
| Komunikat błędu | „Wpisz datę w formacie DD.MM.RRRR, np. 12.12.2026.” |

### 4.1 Zła wersja (`/demo/02/2a-bad`)
- **Błąd:** brak jakiejkolwiek informacji o formacie: bez instrukcji, przykładu i placeholdera.

### 4.2 Dobra wersja (`/demo/02/2a-good`)
- Pod etykietą, nad polem, instrukcja powiązana przez `aria-describedby`: **„Format: DD.MM.RRRR, np. 12.12.2026”**.

### 4.3 Kroki testera
1. Zanim cokolwiek wpiszesz: czy wiesz, w jakim formacie podać datę?
2. Wpisz „27 listopada” i naciśnij „Zarezerwuj”.
3. Z czytnikiem przejdź do pola i posłuchaj, co zostaje odczytane (TalkBack: przesuń palcem do pola).

### 4.4 Oczekiwany wynik (≈)
- **Zła:** ≈ „Data rezerwacji, pole edycji”. Format poznajesz dopiero z komunikatu błędu.
- **Dobra:** ≈ „Data rezerwacji, pole edycji. Format: DD.MM.RRRR, np. 12.12.2026”.

### 4.5 Werdykt
- 🚩 **Czerwona flaga:** brakuje jakiejkolwiek informacji o formacie, więc nie da się zgadnąć, czego oczekuje pole.

### 4.6 Kryteria akceptacji
- [ ] Walidacja i komunikat błędu identyczne w obu wersjach.
- [ ] Dobra wersja: instrukcja widoczna przed wpisaniem i powiązana z polem.

---

## 5. Scena 2B: „Mignęło i zniknęło”

**Cel:** wymagania przekazane tylko w placeholderze. Poziom: 🟡 żółta flaga.

| Element | Wartość |
|---|---|
| Kontekst | „Pani Rezerwacja potrzebuje numeru, żeby potwierdzić rezerwację SMS-em.” |
| Pole | etykieta **„Telefon do potwierdzenia”**, `type="tel"`, `autocomplete="tel-national"` |
| Poprawny format | dokładnie 9 cyfr, bez spacji i bez +48 |
| Komunikat błędu | „Numer musi mieć 9 cyfr, bez spacji i bez +48.” |

### 5.1 Zła wersja (`/demo/02/2b-bad`)
- **Błąd:** wymaganie jest **tylko w placeholderze**: „9 cyfr, bez spacji, bez +48”. Etykieta jest (to nie randka 1), ale instrukcji poza placeholderem nie ma. Kolor placeholdera domyślny.

### 5.2 Dobra wersja (`/demo/02/2b-good`)
- Instrukcja pod etykietą, powiązana przez `aria-describedby`: **„9 cyfr, bez spacji i bez +48, np. 600100200”**. Bez placeholdera.

### 5.3 Kroki testera
1. Zacznij wpisywać numer ze spacjami („600 100 200”). Czy po pierwszej cyfrze nadal widzisz wymagania?
2. Sprawdź kontrast placeholdera.
3. Z czytnikiem przejdź do pustego pola, a potem do wypełnionego.

### 5.4 Oczekiwany wynik (≈)
- **Zła:** puste pole: część zestawów odczyta placeholder, np. ≈ „Telefon do potwierdzenia, pole edycji, 9 cyfr, bez spacji, bez +48”. Po wpisaniu pierwszej cyfry wymaganie znika z ekranu i z odczytu.
- **Dobra:** ≈ „Telefon do potwierdzenia, pole edycji. 9 cyfr, bez spacji i bez +48, np. 600100200”, niezależnie od tego, czy pole jest puste.

### 5.5 Werdykt
- 🟡 **Żółta flaga:** informacja o formacie jest, ale znika w trakcie wpisywania i ma słaby kontrast, więc łatwo ją przeoczyć albo zapomnieć.

🔧 Notatka dla zespołu: przypisanie 🟡 żółtej flagi wynika z opisu „Brakuje informacji dotyczących wymaganego formatu… Brakuje instrukcji”. Informacja jest częściowo, więc to nie 🚩 czerwona flaga.

### 5.6 Kryteria akceptacji
- [ ] Zła wersja: etykieta obecna, wymaganie tylko w `placeholder`.
- [ ] Walidacja i komunikat identyczne w obu wersjach.

---

## 6. Scena 2C: „Na samym dole strony”

**Cel:** instrukcja jest, ale daleko od pola. Poziom: 💬 do przegadania.

| Element | Wartość |
|---|---|
| Kontekst | „Pani Rezerwacja pyta, dla ilu osób rezerwować.” |
| Pole | etykieta **„Liczba osób”**, `type="text"`, `inputmode="numeric"` |
| Zasada | od 1 do 6 osób. Większe grupy rezerwują telefonicznie |
| Komunikat błędu | „Online rezerwujemy stoliki dla 1–6 osób. Większą grupę zarezerwuj telefonicznie.” |

### 6.1 Zła wersja (`/demo/02/2c-bad`)
- **Błąd:** zasada jest tylko w stopce strony, pod sekcją „Regulamin rezerwacji” (`h2`), po kilku akapitach innego tekstu regulaminu (3 krótkie akapity wypełniacza, np. o godzinach otwarcia i odwoływaniu rezerwacji): „Rezerwacje online przyjmujemy dla 1–6 osób. Większe grupy prosimy o kontakt telefoniczny.”
- Przy polu brak instrukcji.

### 6.2 Dobra wersja (`/demo/02/2c-good`)
- Ta sama stopka z regulaminem **i** instrukcja przy polu, powiązana przez `aria-describedby`: **„Od 1 do 6 osób. Większą grupę zarezerwuj telefonicznie.”**

### 6.3 Kroki testera
1. Wpisz „8” i naciśnij „Zarezerwuj”.
2. Poszukaj tej zasady na stronie. Gdzie jest?
3. Z czytnikiem przejdź do pola i sprawdź, czy zasada jest odczytywana razem z nim.

### 6.4 Oczekiwany wynik (≈)
- **Zła:** ≈ „Liczba osób, pole edycji”. Zasadę zna tylko ktoś, kto przeczytał regulamin na dole.
- **Dobra:** ≈ „Liczba osób, pole edycji. Od 1 do 6 osób. Większą grupę zarezerwuj telefonicznie.”

### 6.5 Werdykt
- 💬 **Do przegadania:** informacja jest podana, ale trudno ją znaleźć, bo jest daleko od pola.

### 6.6 Kryteria akceptacji
- [ ] Regulamin w stopce identyczny w obu wersjach.
- [ ] Dobra wersja: dodatkowa instrukcja przy polu.

---

## 7. Po pilocie: do uzupełnienia

- [ ] zweryfikowane transkrypcje dla 3 zestawów,
- [ ] jak każdy zestaw odczytuje placeholder w 2B, gdy pole ma etykietę (jako opis czy wcale),
- [ ] czy TalkBack odczytuje instrukcję z `aria-describedby` od razu, czy po pauzie.
