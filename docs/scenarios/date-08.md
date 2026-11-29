# Scenariusz: Randka 8, „Ma focha i nie mówi o co”

Status: **PACZKA A, do akceptacji PO** (nie budować przed decyzją go po pilocie) · Transkrypcje: **niezweryfikowane (≈)**
Decyzje: D-005, D-006, D-016, D-019, D-021, D-023, D-027 · Otwarte: **O-004 (wariant A czy B, patrz sekcja 0)** · Proponowane poprawki wytycznych: P-11, P-12 (w przeglądzie PO)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.

---

## 0. Decyzja PO: wariant A czy B (O-004)

Obie wersje uczą tego samego. Różnią się tym, czy pierwsze dwa błędy pokazujemy osobno, czy jako **historię poprawki** (motyw znany z randki 7).

| | Wariant A: osobne sceny | Wariant B: historia poprawki |
|---|---|---|
| Sceny | 8A Tylko kolor · 8B Ogólny komunikat · 8C Zapominalski · 8D Pamiętliwy · 8E Obrażony z góry | 8A **trzy etapy**: foch → „Nieprawidłowe dane” → idealnie · 8C · 8D · 8E (bez osobnej 8B) |
| Liczba dem | 10 stron (5 par) | 9 stron (3 etapy + 3 pary) |
| Plus | każdy błąd czysto osobno, łatwo podlinkować w raporcie | uczy retestu: poprawka „dodaj komunikat” nadal może nie spełniać 3.3.1 |
| Minus | brak lekcji o reteście | motyw powtarza się po randce 7, a etap 2 łączy dwa błędy (kolor i ogólny komunikat) |

**Rekomendacja:** wariant B. W randce 7 retest dotyczy komunikatów, tutaj komunikatów o błędach. To dwa różne, częste scenariusze z prawdziwych audytów.

Poniżej pełna specyfikacja wariantu A, a w sekcji 9 zmiany potrzebne dla wariantu B.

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
| KS | 3.3.1 Identyfikacja błędów (A). Pomocniczo: 1.4.1 Użycie koloru (A), 4.1.2, 1.3.1 |
| Narzędzia | DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Brave, TalkBack + Chrome |
| Liczba mikro-scen | wariant A: 5 par (8A–8E) |

🔧 Notatka dla zespołu: zmiana kontekstu względem czatu. Zamiast „zakładania konta” jest zapis na kurs tańca, bo lepiej pasuje do randek. Granice: **czy błąd jest wskazany i opisany** to ta randka. **Jak go poprawić** to randka 9. **Fokus na podsumowaniu błędów** to randka 7 (7D).

---

## 2. Treść strony randki (`/dates/08`)

### 2.1 Kandydat w skrócie
- **Kandydat:** Pan Rejestracja
- **Kontekst:** zapis na kurs tańca dla par
- **Obszar:** Identyfikacja błędów
- **Kryterium sukcesu:** 3.3.1 Identyfikacja błędów (poziom A)

### 2.2 Scena

> Pan Rejestracja zaprasza na kurs tańca dla par. Wypełniasz wszystko starannie i mówisz: „Zapisz nas”. Cisza. Pan Rejestracja czerwienieje, dosłownie: ramka jednego z pól robi się czerwona. „Coś się stało?” „Nic.” „Na pewno?” „Dobrze wiesz, o co chodzi.” Nie wiesz. A jeśli nie rozróżniasz czerwieni albo nie widzisz ekranu, nie masz nawet szansy się domyślić.
>
> Innym razem mówi tylko: „Nieprawidłowe dane”. Które? Jego humory też bywają nieprzewidywalne: czasem obraża się, zanim w ogóle cokolwiek powiesz, czasem zapomina o problemie, gdy tylko odwrócisz wzrok, a czasem pamięta Ci go jeszcze długo po tym, jak wszystko naprawisz.

**Ally:** „Fochy nie są komunikacją. Jeśli coś jest nie tak, powiedz, co i gdzie. Słowami, nie tylko kolorem”.

### 2.3 A w formularzu to znaczy…

Gdy formularz wykryje błąd, musi **wskazać pole** i **opisać błąd tekstem**, np. „Adres e-mail musi zawierać znak @”, a nie tylko „Nieprawidłowe dane”. Sam kolor (czerwona ramka) nie wystarczy. Potrzebny jest tekst, a do tego może być ikona. Komunikat musi być dostępny dla technologii wspomagających: pole dostaje stan „nieprawidłowe” (`aria-invalid`) dopiero po wykryciu błędu, a tekst błędu jest powiązany z polem (`aria-describedby`). Błąd jest widoczny, dopóki użytkownik go nie poprawi, i znika, gdy dane są już poprawne.

### 2.4 Mikro-sceny (wariant A)

| Scena | Tytuł | Jedno zdanie | Linki |
|---|---|---|---|
| 8A | Foch | Błąd zaznaczony tylko kolorem. | `/demo/08/8a-bad` · `/demo/08/8a-good` |
| 8B | „Nieprawidłowe dane” | Ogólny komunikat bez wskazania pola. | `/demo/08/8b-bad` · `/demo/08/8b-good` |
| 8C | Zapominalski | Błąd znika, zanim zostanie poprawiony. | `/demo/08/8c-bad` · `/demo/08/8c-good` |
| 8D | Pamiętliwy | Błąd zostaje po poprawieniu. | `/demo/08/8d-bad` · `/demo/08/8d-good` |
| 8E | Obrażony z góry | Pole „nieprawidłowe”, zanim cokolwiek wpiszesz. | `/demo/08/8e-bad` · `/demo/08/8e-good` |

### 2.5 Jak sprawdzić?

**Narzędzia:** DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Brave, TalkBack + Chrome.

1. **Wywołaj błędy:** zostaw pola obowiązkowe puste, wpisz dane w złym formacie (np. litery w numerze telefonu, adres e-mail bez @).
2. **Sprawdź komunikaty.** Upewnij się, że:
   1. pojawia się komunikat tekstowy (nie tylko kolor ramki albo ikona),
   2. komunikat jasno wskazuje, **którego** pola dotyczy,
   3. komunikat opisuje, **co** jest nie tak.
3. **Powiązanie z polem:** komunikat jest powiązany z polem przez `aria-describedby`.
4. **Nie tylko kolor:** czerwona ramka bez tekstu nie wystarczy. Oprócz koloru jest tekst, a do tego może być ikona.
5. **`aria-invalid` w DevTools:** pole z błędem ma `aria-invalid="true"`, ustawiane **po** interakcji, a nie domyślnie.
6. **Czytnik ekranu:** wyślij pusty formularz i formularz z błędami. Komunikaty muszą być odczytywane. Najlepiej, gdy fokus trafia na podsumowanie błędów albo na pierwsze pole z błędem.
7. **Trwałość:** błąd zostaje widoczny, dopóki nie zostanie poprawiony, i nie znika przedwcześnie po zmianie fokusa. Po poprawieniu znika.
8. **Klawiatura (zalecane):** po wysłaniu fokus trafia na podsumowanie błędów z linkami albo na pierwsze pole z błędem.

### 2.6 Werdykt Ally (ogólny)

- 🚩 **Czerwona flaga:** nie pojawia się żaden komunikat, a pole jest tylko wyróżnione kolorem. Komunikaty pojawiają się, ale nie mówią, które pole jest nieprawidłowe ani co jest nie tak. Komunikat jest niedostępny dla klawiatury lub technologii wspomagających.
- 🟡 **Żółta flaga:** komunikat nie jest powiązany z polem (`aria-describedby`), jest zbyt ogólny albo pozostaje widoczny po poprawieniu danych.
- 💬 **Do przegadania:** komunikaty są dostępne, ale można je ulepszyć.

### 2.7 Ściąga

- **KS 3.3.1:** https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
- **KS 1.4.1 (powiązane, kolor):** https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- **Techniki:**
  - G83: tekstowy opis wymaganych pól, które nie zostały wypełnione
  - ARIA21: `aria-invalid` do oznaczenia pola z błędem
  - ARIA19: `role="alert"` lub regiony live do identyfikacji błędów
  - SCR32: walidacja po stronie klienta i dodawanie tekstu błędu przez DOM
  - G84 i G85: opis tekstowy, gdy wartość jest spoza listy dozwolonych albo w złym formacie
  - zalecane: G139 (mechanizm przejścia do błędów), G199 (komunikat o udanym wysłaniu)

---

## 3. Wspólne dane dla dem

### 3.1 Formularz „Zapisz nas na kurs tańca”
- `h1`: „Zapisz nas na kurs tańca”
- `novalidate` (walidacja tylko nasza).
- Na początku formularza: „* oznacza pole obowiązkowe”.

| Pole | Etykieta | Typ / atrybuty | Instrukcja (obie wersje) |
|---|---|---|---|
| imię | Twoje imię * | text, `autocomplete="given-name"`, `required` | — |
| e-mail | E-mail * | email, `autocomplete="email"`, `required` | — |
| telefon | Telefon * | tel, `autocomplete="tel-national"`, `required` | „9 cyfr, np. 600100200” (`aria-describedby`) |

Przycisk: **„Zapisz nas”**.

### 3.2 Reguły i teksty błędów (identyczne we wszystkich demach)

| Pole | Warunek | Tekst błędu |
|---|---|---|
| imię | puste | „Wpisz swoje imię.” |
| e-mail | puste | „Wpisz adres e-mail.” |
| e-mail | brak „@” | „Adres e-mail musi zawierać znak @, np. ola@example.com.” |
| telefon | puste | „Wpisz numer telefonu.” |
| telefon | nie 9 cyfr | „Numer telefonu musi mieć 9 cyfr.” |

### 3.3 Zachowanie bazowe = dobra wersja każdej sceny
1. Po „Zapisz nas” z błędami:
   - pod każdym polem z błędem pojawia się tekst błędu z ikoną ostrzeżenia (ikona `aria-hidden`, tekst zaczyna się od „Błąd:” w `sr-only`),
   - pole dostaje czerwoną ramkę **i** `aria-invalid="true"` oraz `aria-describedby` wskazujące tekst błędu (obok ewentualnej instrukcji),
   - **fokus przechodzi na pierwsze pole z błędem.**
2. Błąd danego pola znika, gdy wartość staje się poprawna (sprawdzane przy każdej zmianie wartości po pierwszym wysłaniu). Wtedy `aria-invalid` jest usuwane.
3. Błąd **nie znika** przy wyjściu z pola, jeśli wartość nadal jest błędna.
4. Przy pierwszym wejściu na stronę żadne pole nie ma `aria-invalid`.
5. Po poprawnym wysłaniu region statusu: **„Zapisani! Pierwsza lekcja w czwartek o 19:00.”**

Każda zła wersja odbiera **jeden** z tych elementów (opis w scenach).

---

## 4. Scena 8A: „Foch”

- Kontekst: „Pan Rejestracja czerwienieje. Ale nie mówi, o co chodzi.”
- **Zła (`/demo/08/8a-bad`). Błąd:** po wysłaniu pola z błędem mają **tylko czerwoną ramkę**: bez tekstu, ikony, `aria-invalid` i `aria-describedby`. Fokus przechodzi na pierwsze pole z błędem (jak w bazie).
- **Dobra (`/demo/08/8a-good`):** zachowanie bazowe.

**Kroki testera:**
1. Wpisz e-mail bez „@”, zostaw imię puste i naciśnij „Zapisz nas”.
2. Spójrz: czy wiesz, co poprawić? Zrób to samo w trybie skali szarości (macOS: Ustawienia → Dostępność → Ekran → Filtry kolorów; Android: Ustawienia → Ułatwienia dostępu → Korekcja kolorów lub Skala szarości).
3. Z czytnikiem posłuchaj, co słychać po wysłaniu.

**Oczekiwany wynik (≈):**
- **Zła:** ≈ „Twoje imię gwiazdka, pole edycji, wymagane”. Nic nie wskazuje na błąd. W skali szarości ramka jest ledwo odróżnialna.
- **Dobra:** ≈ „Twoje imię gwiazdka, pole edycji, wymagane, nieprawidłowe. Błąd: Wpisz swoje imię.”

**Werdykt:** 🚩 **Czerwona flaga:** nie pojawia się żaden komunikat, a pole jest tylko wyróżnione kolorem.

**Kryteria akceptacji:**
- [ ] Zła wersja: tylko kolor ramki, fokus jak w bazie.
- [ ] W złej wersji czerwona ramka ma wystarczający kontrast z tłem (3:1), żeby błąd dotyczył wyłącznie braku tekstu.

---

## 5. Scena 8B: „Nieprawidłowe dane”

- Kontekst: „Pan Rejestracja mówi tylko: »Nieprawidłowe dane«. Które?”
- **Zła (`/demo/08/8b-bad`). Błąd:** po wysłaniu z błędami nad formularzem pojawia się jeden komunikat w `role="alert"`: **„Nieprawidłowe dane. Popraw formularz.”** Przy polach nie ma żadnych oznaczeń (bez ramek, tekstów i `aria-invalid`). Fokus zostaje na przycisku.
- **Dobra (`/demo/08/8b-good`):** zachowanie bazowe.

🔧 Notatka dla zespołu: tu zła wersja różni się od bazy także fokusem (zostaje na przycisku), bo nie ma pola, na które można by go przenieść. To naturalna konsekwencja tego wzorca, a nie drugi błąd.

**Kroki testera:**
1. Wypełnij imię, wpisz telefon „600 100” i naciśnij „Zapisz nas”.
2. Spróbuj ustalić, które pole jest złe i dlaczego.

**Oczekiwany wynik (≈):**
- **Zła:** ≈ „Nieprawidłowe dane. Popraw formularz.” Nie wiadomo, które pole ani co poprawić.
- **Dobra:** fokus na ≈ „E-mail gwiazdka, pole edycji, wymagane, nieprawidłowe. Błąd: Wpisz adres e-mail.”

**Werdykt:** 🚩 **Czerwona flaga:** komunikat się pojawia, ale nie mówi, które pole jest nieprawidłowe ani co jest nie tak.

---

## 6. Scena 8C: „Zapominalski”

- Kontekst: „Pan Rejestracja zapomina o problemie, gdy tylko odwrócisz wzrok.”
- **Zła (`/demo/08/8c-bad`). Błąd:** jak w bazie, ale tekst błędu, ramka i `aria-invalid` **znikają przy wyjściu z pola** (blur), nawet jeśli wartość nadal jest błędna.
- **Dobra (`/demo/08/8c-good`):** zachowanie bazowe.

**Kroki testera:**
1. Zostaw wszystkie pola puste i naciśnij „Zapisz nas”. Fokus trafi na „Twoje imię”.
2. Naciśnij Tab, nic nie wpisując. Spójrz na pole „Twoje imię”.
3. Wróć Shift+Tab i posłuchaj.

**Oczekiwany wynik (≈):**
- **Zła:** po Tab błąd przy imieniu znika. Po powrocie ≈ „Twoje imię gwiazdka, pole edycji, wymagane”, bez błędu.
- **Dobra:** błąd zostaje. Po powrocie ≈ „…nieprawidłowe. Błąd: Wpisz swoje imię.”

**Werdykt:** 🟡 **Żółta flaga:** komunikat o błędzie znika, zanim dane zostaną poprawione.

🔧 Notatka dla zespołu: wytyczne wymagają trwałości (punkt 7), ale nie przypisują jej krytyczności. Propozycja P-12: dopisać do Znaczącego.

---

## 7. Scena 8D: „Pamiętliwy”

- Kontekst: „Pan Rejestracja długo pamięta Ci błąd, nawet gdy już wszystko naprawisz.”
- **Zła (`/demo/08/8d-bad`). Błąd:** jak w bazie, ale po poprawieniu wartości **tekst błędu, ramka i `aria-invalid` zostają** aż do kolejnego naciśnięcia „Zapisz nas”.
- **Dobra (`/demo/08/8d-good`):** zachowanie bazowe.

**Kroki testera:**
1. Wpisz e-mail „ola” i naciśnij „Zapisz nas”.
2. Popraw e-mail na „ola@example.com”. Spójrz i posłuchaj.

**Oczekiwany wynik (≈):**
- **Zła:** ≈ „E-mail gwiazdka, pole edycji, wymagane, nieprawidłowe, ola@example.com. Błąd: Adres e-mail musi zawierać znak @…”, mimo że adres jest już poprawny.
- **Dobra:** po poprawie ≈ „E-mail gwiazdka, pole edycji, wymagane, ola@example.com”, bez błędu.

**Werdykt:** 🟡 **Żółta flaga:** komunikat o błędzie pozostaje widoczny po poprawieniu danych.

---

## 8. Scena 8E: „Obrażony z góry”

- Kontekst: „Pan Rejestracja obraża się, zanim w ogóle cokolwiek powiesz.”
- **Zła (`/demo/08/8e-bad`). Błąd:** od załadowania strony wszystkie trzy pola mają **`aria-invalid="true"`**, choć niczego jeszcze nie wpisano. Wizualnie nic tego nie zdradza. Reszta jak w bazie.
- **Dobra (`/demo/08/8e-good`):** zachowanie bazowe.

**Kroki testera:**
1. Wejdź na stronę i przejdź Tabem do pierwszego pola, nic nie wpisując.
2. W DevTools sprawdź atrybut `aria-invalid` przed jakąkolwiek interakcją.

**Oczekiwany wynik (≈):**
- **Zła:** ≈ „Twoje imię gwiazdka, pole edycji, wymagane, nieprawidłowe”, jeszcze przed wpisaniem czegokolwiek.
- **Dobra:** ≈ „Twoje imię gwiazdka, pole edycji, wymagane”.

**Werdykt:** 🟡 **Żółta flaga:** pole jest oznaczone jako nieprawidłowe, zanim użytkownik cokolwiek zrobił. Wprowadza to w błąd użytkowników czytników.

🔧 Notatka dla zespołu: wytyczne mówią, że `aria-invalid` nie powinno być domyślne (punkt 5.1), ale nie podają krytyczności. Propozycja P-11: Znaczący.

---

## 9. Wariant B: zmiany względem wariantu A

1. **Sceny 8A i 8B łączą się w jedną scenę 8A z trzema etapami:**

| Etap | URL | Kontekst | Zachowanie | Werdykt |
|---|---|---|---|---|
| 1. Foch | `/demo/08/8a-sulk` | „Pan Rejestracja czerwienieje. Ale nie mówi, o co chodzi.” | jak 8A zła | 🚩 Czerwona flaga |
| 2. Po prośbie | `/demo/08/8a-generic` | „Po prośbie, żeby powiedział, o co chodzi.” | czerwone ramki jak w etapie 1 **plus** komunikat nad formularzem w `role="alert"`: „Nieprawidłowe dane. Popraw formularz.” Bez tekstów przy polach i bez `aria-invalid`. Fokus zostaje na przycisku | 🚩 Czerwona flaga |
| 3. Idealnie | `/demo/08/8a-good` | „Za trzecim razem: mówi, co i gdzie.” | zachowanie bazowe | ✅ Zielona flaga |

   Linki „dalej” na dole stron: „Poproś, żeby powiedział, o co chodzi” · „Daj mu jeszcze jedną szansę” · „Wróć do randki 8”.

2. **Ramka „Z życia audytora”** przy etapie 2:
   > Po zgłoszeniu „błąd sygnalizowany tylko kolorem” poprawka bywa minimalna: dochodzi jeden ogólny komunikat nad formularzem. Kolor plus „Nieprawidłowe dane” nadal nie mówi, które pole i co poprawić, więc przy reteście 3.3.1 wciąż nie jest spełnione.

3. **Scena (2.2)** zostaje bez zmian. Zdanie o „Nieprawidłowych danych” opisuje wtedy etap 2.
4. **Sceny 8C, 8D i 8E** bez zmian, ale **przenumerowane na 8B, 8C, 8D** (URL-e odpowiednio).
5. **Tabela 2.4** w wersji B:

| Scena | Tytuł | Jedno zdanie | Linki |
|---|---|---|---|
| 8A | Foch i „Nieprawidłowe dane” | Historia poprawki w trzech etapach. | Etap 1: `/demo/08/8a-sulk` · Etap 2: `/demo/08/8a-generic` · Etap 3: `/demo/08/8a-good` |
| 8B | Zapominalski | Błąd znika, zanim zostanie poprawiony. | `/demo/08/8b-bad` · `/demo/08/8b-good` |
| 8C | Pamiętliwy | Błąd zostaje po poprawieniu. | `/demo/08/8c-bad` · `/demo/08/8c-good` |
| 8D | Obrażony z góry | Pole „nieprawidłowe”, zanim cokolwiek wpiszesz. | `/demo/08/8d-bad` · `/demo/08/8d-good` |

---

## 10. Po pilocie: do uzupełnienia

- [ ] decyzja PO: wariant A czy B (O-004),
- [ ] zweryfikowane transkrypcje dla 3 zestawów,
- [ ] jak zestawy odczytują `sr-only` „Błąd:” przed tekstem błędu,
- [ ] nazwy ustawień skali szarości w używanych wersjach macOS i Androida,
- [ ] decyzja o P-11 i P-12.
