# Scenariusz: Randka 1, „Nie przedstawił się”

Status: **PACZKA A, do akceptacji PO** (nie budować przed decyzją go po pilocie) · Transkrypcje: **niezweryfikowane (≈)**
Decyzje: D-005, D-006, D-016, D-019, D-021, D-023, D-027 · Proponowana poprawka wytycznych: P-10 (w przeglądzie PO)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.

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
| Narzędzia | skanery dostępności, drzewo dostępności w DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Brave, TalkBack + Chrome |
| Liczba mikro-scen | 5 par (1A–1E) |

🔧 Notatka dla zespołu: to pierwsza randka, więc działa jak wprowadzenie. Sceny są proste, a ton łagodniejszy. Granica z randką 4 („Catfishing”): tutaj sprawdzamy, **czy etykieta istnieje i jest widoczna**. Randka 4 sprawdza, **czy widoczna etykieta jest poprawnie powiązana w kodzie**.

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

### 2.4 Mikro-sceny

| Scena | Tytuł | Jedno zdanie | Linki |
|---|---|---|---|
| 1A | Jak masz na imię? | Pola bez żadnej etykiety. | `/demo/01/1a-bad` · `/demo/01/1a-good` |
| 1B | Placeholder znika | Placeholder w roli etykiety. | `/demo/01/1b-bad` · `/demo/01/1b-good` |
| 1C | Trzy kółka | Przyciski opcji bez podpisów. | `/demo/01/1c-bad` · `/demo/01/1c-good` |
| 1D | „To kiedy?” | Grupa opcji bez pytania. | `/demo/01/1d-bad` · `/demo/01/1d-good` |
| 1E | Tajemnicze gwiazdki | Gwiazdki bez wyjaśnienia. | `/demo/01/1e-bad` · `/demo/01/1e-good` |

### 2.5 Jak sprawdzić?

**Narzędzia:** skanery dostępności, drzewo dostępności w DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Brave, TalkBack + Chrome.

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

Według wytycznych każdy problem w tym obszarze jest krytyczny. Żółtych flag i spraw „do przegadania” tu nie ma.

🔧 Notatka dla zespołu: wyjątek to scena 1E (gwiazdki). Wytyczne nie przypisują jej krytyczności w tym obszarze. Proponujemy 🟡 żółtą flagę zgodnie z randką 4 („brakuje informacji o polach obowiązkowych” = Znaczący), patrz P-10.

### 2.7 Ściąga

- **KS 1.3.1:** https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
- **KS 3.3.2:** https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
- **KS 4.1.2:** https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
- **Techniki:**
  - H44: element `label` powiązany z kontrolką formularza
  - ARIA9: `aria-labelledby` łączący etykietę z kilku fragmentów tekstu
  - H71: `fieldset` i `legend` dla grup kontrolek
  - G162: położenie etykiet, które ułatwia rozpoznanie relacji z polem
- **Więcej:** https://www.w3.org/WAI/tutorials/forms/labels/

---

## 3. Wspólne dane dla dem

### 3.1 Formularz „Napisz do mnie” (1A, 1B, 1E)

| Pole | Etykieta | Typ | Atrybuty |
|---|---|---|---|
| imię | Twoje imię | text | `autocomplete="given-name"` |
| e-mail | Twój e-mail | email | `autocomplete="email"` |
| wiadomość | Wiadomość | textarea | 4 wiersze |

Przycisk: **„Wyślij wiadomość”**. Po wysłaniu (przechwyconym w JS) region statusu: **„Wiadomość wysłana. Pan Kontakt odpisze… kiedyś.”** We wszystkich wersjach identycznie.

### 3.2 Opcje kontaktu (1C)
Grupa **„Jak wolisz się kontaktować?”**: Telefon · E-mail · SMS. Ikony (dekoracyjne, `aria-hidden="true"`): słuchawka, koperta, dymek.

### 3.3 Pory spotkania (1D)
Opcje: Rano · Po południu · Wieczorem. Pytanie: **„Kiedy możemy się spotkać?”**

---

## 4. Scena 1A: „Jak masz na imię?”

**Cel:** pole bez żadnej etykiety, ani widocznej, ani w kodzie.

### 4.1 Wspólne
- `h1`: „Napisz do Pana Kontakta”
- Kontekst: „Pan Kontakt prosi o wiadomość. Spróbuj zgadnąć, czego od Ciebie chce.” (dobra wersja: „Pan Kontakt prosi o wiadomość.”)
- Formularz z 3.1.

### 4.2 Zła wersja (`/demo/01/1a-bad`)
- **Błąd:** trzy pola **bez etykiet**: brak `label`, `aria-label`, `aria-labelledby`, `title` i `placeholder`. Wizualnie trzy puste ramki jedna pod drugą.

### 4.3 Dobra wersja (`/demo/01/1a-good`)
- Widoczne etykiety z 3.1 nad polami, powiązane przez `<label for>`.

### 4.4 Kroki testera
1. Spójrz na formularz: czy wiesz, co wpisać w każde pole?
2. Przejdź Tabem przez pola (TalkBack: przesuwaj palcem).
3. W DevTools (panel Accessibility) sprawdź „Nazwę” każdego pola.
4. Uruchom skaner dostępności.

### 4.5 Oczekiwany wynik (≈)
- **Zła:** ≈ „Pole edycji, puste” trzy razy (przy obszarze tekstowym ≈ „Pole edycji, wiele wierszy”). „Nazwa” w drzewie dostępności jest pusta. Skaner zgłasza błąd „Elementy formularza muszą mieć etykiety”.
- **Dobra:** ≈ „Twoje imię, pole edycji”, „Twój e-mail, pole edycji”, „Wiadomość, pole edycji, wiele wierszy”.

### 4.6 Werdykt
- 🚩 **Czerwona flaga:** pole wprowadzania danych nie ma etykiety.

### 4.7 Kryteria akceptacji
- [ ] Zła wersja: pola nie mają żadnej nazwy dostępnej (sprawdzić w DevTools).
- [ ] Dobra wersja: widoczne etykiety powiązane z polami.

---

## 5. Scena 1B: „Placeholder znika”

**Cel:** placeholder jako jedyna etykieta.

### 5.1 Wspólne
- `h1`: „Napisz do Pana Kontakta”
- Kontekst: „Pan Kontakt przysłał kolegę, Placeholdera, żeby się za niego przedstawił.”
- Formularz z 3.1.

### 5.2 Zła wersja (`/demo/01/1b-bad`)
- **Błąd:** brak `label`. Każde pole ma tylko `placeholder` o treści etykiety: „Twoje imię”, „Twój e-mail”, „Wiadomość”.
- Kolor placeholdera: domyślny przeglądarki (bez podnoszenia kontrastu), bo tak zwykle wygląda w praktyce.

### 5.3 Dobra wersja (`/demo/01/1b-good`)
- Widoczne etykiety nad polami (jak 1A dobra), bez placeholderów.

### 5.4 Kroki testera
1. Wpisz coś w pole „Twoje imię” i przejdź do następnego. Wróć wzrokiem: czy wiesz, co to było za pole?
2. Wypełnij wszystkie pola, a potem sprawdź, czy da się poznać przeznaczenie każdego z nich.
3. Przejdź Tabem z czytnikiem po pustych i wypełnionych polach.
4. Sprawdź kontrast tekstu placeholdera.

### 5.5 Oczekiwany wynik (≈)
- **Zła:** puste pole: część czytników odczyta placeholder jako nazwę, np. ≈ „Twoje imię, pole edycji”. Wypełnione pole: wizualnie znika jakakolwiek informacja o przeznaczeniu pola. Odczyt zależy od czytnika i przeglądarki.
- **Dobra:** etykieta jest widoczna i odczytywana niezależnie od tego, czy pole jest puste.

🔧 Notatka dla zespołu: przeglądarki Chromium zwykle używają placeholdera jako nazwy zastępczej, więc czytnik może „brzmieć dobrze”. Lekcja dla testera: **ten błąd łatwo przeoczyć, testując tylko czytnikiem**. Trzeba też patrzeć. Dopisać to zdanie do ramki pod werdyktem (patrz 5.6).

### 5.6 Werdykt
- 🚩 **Czerwona flaga:** jako etykieta używany jest placeholder.
- Ramka przy werdykcie: **„Czytnik może tu brzmieć poprawnie, bo przeglądarka użyje placeholdera jako nazwy. Dlatego ten błąd łatwo przeoczyć, testując tylko ze słuchu. Patrz też na ekran.”**

### 5.7 Kryteria akceptacji
- [ ] Zła wersja: tylko `placeholder`, brak innych źródeł nazwy.
- [ ] Ramka pod werdyktem obecna.

---

## 6. Scena 1C: „Trzy kółka”

**Cel:** przyciski opcji bez podpisów.

### 6.1 Wspólne
- `h1`: „Jak wolisz się kontaktować?”
- Kontekst: „Pan Kontakt pyta, jak się z Tobą kontaktować, i pokazuje trzy kółka.”
- `fieldset` z `legend` **„Jak wolisz się kontaktować?”** (w obu wersjach, bo grupa to temat 1D).
- Trzy przyciski opcji z 3.2, przycisk **„Zapisz”**, region statusu: „Zapisano: [opcja]” (dobra) / „Zapisano: opcja [numer]” (zła, bo nie ma nazwy).

### 6.2 Zła wersja (`/demo/01/1c-bad`)
- **Błąd:** opcje **bez tekstu**. Przy każdym kółku tylko ikona (`aria-hidden="true"`), brak `label` i jakiejkolwiek nazwy.

### 6.3 Dobra wersja (`/demo/01/1c-good`)
- Każda opcja ma `label` z tekstem („Telefon”, „E-mail”, „SMS”) i ikonę obok (dekoracyjną).

### 6.4 Kroki testera
1. Spójrz: czy bez ikon wiesz, co oznacza każda opcja? A z ikonami?
2. Wejdź w grupę Tabem i poruszaj się strzałkami (TalkBack: przesuwaj palcem).

### 6.5 Oczekiwany wynik (≈)
- **Zła:** ≈ „Jak wolisz się kontaktować?, grupa. Przycisk opcji, niezaznaczony, 1 z 3.” Bez nazwy opcji.
- **Dobra:** ≈ „Jak wolisz się kontaktować?, grupa. Telefon, przycisk opcji, niezaznaczony, 1 z 3.”

### 6.6 Werdykt
- 🚩 **Czerwona flaga:** opcja do wyboru nie ma etykiety.

### 6.7 Kryteria akceptacji
- [ ] Obie wersje mają identyczną grupę i `legend`.
- [ ] Zła wersja: opcje bez nazwy dostępnej, ikony ukryte przed czytnikiem.

---

## 7. Scena 1D: „To kiedy?”

**Cel:** grupa opcji bez widocznego pytania i bez nazwy grupy.

### 7.1 Wspólne
- `h1`: „Umówmy się”
- Kontekst: „Pan Kontakt rzuca: »To kiedy?«. Zgadnij, o co pyta.” (dobra wersja: „Pan Kontakt pyta, kiedy możecie się spotkać.”)
- Trzy przyciski opcji z 3.3, **każda z podpisem**, przycisk „Zapisz”, region statusu: „Zapisano: [opcja]”.

### 7.2 Zła wersja (`/demo/01/1d-bad`)
- **Błąd:** brak widocznego pytania, brak `fieldset`/`legend` i brak `role="group"` z nazwą. Same trzy podpisane opcje.

### 7.3 Dobra wersja (`/demo/01/1d-good`)
- `fieldset` z widoczną `legend` **„Kiedy możemy się spotkać?”**

### 7.4 Kroki testera
1. Spójrz: czy wiesz, czego dotyczy wybór („Rano” czego)?
2. Wejdź w grupę Tabem (TalkBack: przesuń palcem do pierwszej opcji).

### 7.5 Oczekiwany wynik (≈)
- **Zła:** ≈ „Rano, przycisk opcji, niezaznaczony, 1 z 3.” Bez nazwy grupy.
- **Dobra:** ≈ „Kiedy możemy się spotkać?, grupa. Rano, przycisk opcji, niezaznaczony, 1 z 3.”

### 7.6 Werdykt
- 🚩 **Czerwona flaga:** etykieta grupy nie jest widoczna (i nie ma jej w kodzie).

🔧 Notatka dla zespołu: przypadek, gdy pytanie **jest widoczne**, ale nie jest powiązane z grupą w kodzie, należy do randki 4 (🟡 żółta flaga według wytycznych).

### 7.7 Kryteria akceptacji
- [ ] Opcje w obu wersjach identyczne i podpisane.
- [ ] Zła wersja: brak pytania i nazwy grupy.

---

## 8. Scena 1E: „Tajemnicze gwiazdki”

**Cel:** oznaczenie pól obowiązkowych bez wyjaśnienia.

### 8.1 Wspólne
- `h1`: „Napisz do Pana Kontakta”
- Kontekst: „Pan Kontakt wszędzie stawia gwiazdki. Ciekawe, co znaczą.”
- Formularz z 3.1. Pola „Twoje imię” i „Twój e-mail” są obowiązkowe: gwiazdka w etykiecie („Twoje imię *”) i atrybut `required` w obu wersjach. „Wiadomość” jest opcjonalna.
- Walidacja: natywna przeglądarki (`required`), identycznie w obu wersjach.

### 8.2 Zła wersja (`/demo/01/1e-bad`)
- **Błąd:** brak wyjaśnienia, co oznacza gwiazdka.

### 8.3 Dobra wersja (`/demo/01/1e-good`)
- Nad formularzem, przed pierwszym polem: **„* oznacza pole obowiązkowe”**.

### 8.4 Kroki testera
1. Spójrz: czy wiesz, które pola musisz wypełnić?
2. Przejdź od początku formularza z czytnikiem i sprawdź, czy wyjaśnienie zostaje odczytane przed pierwszym polem.

### 8.5 Oczekiwany wynik (≈)
- **Zła:** ≈ „Twoje imię gwiazdka, pole edycji, wymagane”. Czytnik powie „wymagane”, ale osoba patrząca nie dostaje wyjaśnienia gwiazdki.
- **Dobra:** ≈ „* oznacza pole obowiązkowe”, potem ≈ „Twoje imię gwiazdka, pole edycji, wymagane”.

### 8.6 Werdykt
- 🟡 **Żółta flaga:** brakuje informacji o tym, co oznacza oznaczenie pól obowiązkowych.

### 8.7 Kryteria akceptacji
- [ ] `required` i gwiazdki identyczne w obu wersjach.
- [ ] Dobra wersja: wyjaśnienie przed pierwszym polem, w kolejności czytania.

---

## 9. Po pilocie: do uzupełnienia

- [ ] zweryfikowane transkrypcje dla 3 zestawów,
- [ ] jak każdy zestaw odczytuje placeholder w 1B (jako nazwę, opis, czy wcale),
- [ ] czy czytniki odczytują znak „*” w etykiecie i jak,
- [ ] decyzja o P-10 (krytyczność 1E).
