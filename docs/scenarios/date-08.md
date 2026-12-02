# Scenariusz: Randka 8, „Ma focha i nie mówi o co”

Status: **PACZKA A, do akceptacji PO** (nie budować przed decyzją go po pilocie) · Transkrypcje: **niezweryfikowane** (bez „≈”, D-061)
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-050 · Otwarte: **O-004 (wariant A czy B, patrz sekcja 0)** · Proponowane poprawki wytycznych: P-11, P-12 (w przeglądzie PO)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

---

## 0. Decyzja PO: wariant A czy B (O-004)

Obie wersje uczą tego samego. Różnią się tym, czy pierwsze dwa błędy pokazujemy osobno, czy jako **historię poprawki** (motyw znany z randki 7).

| | Wariant A: osobne testy | Wariant B: historia poprawki |
|---|---|---|
| Testy | 8A Foch · 8B „Nieprawidłowe dane” · 8C Zapominalski · 8D Pamiętliwy · 8E Obrażony z góry | 8A **trzy etapy**: Foch → Po prośbie („Nieprawidłowe dane”) → Idealnie · potem Zapominalski, Pamiętliwy, Obrażony z góry jako 8B–8D |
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
| KS | 3.3.1 Identyfikacja błędu (A). Pomocniczo: 1.4.1 Użycie koloru (A), 4.1.2 Nazwa, rola, wartość (A), 1.3.1 Informacje i relacje (A) |
| Narzędzia | DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome (D-021, D-047) |
| Liczba mikro-scen | wariant A: 5 testów (8A–8E), każdy jako para |

🔧 Notatka dla zespołu: zmiana kontekstu względem czatu. Zamiast „zakładania konta” jest zapis na kurs tańca, bo lepiej pasuje do randek. Granice: **czy błąd jest wskazany i opisany** to ta randka. **Jak go poprawić** to randka 9. **Fokus na podsumowaniu błędów** to randka 7 (7D). Nazwa obszaru wytycznych („Identyfikacja błędów”) zostaje jak w wytycznych, a nazwa KS 3.3.1 jest z tłumaczenia irdpl („Identyfikacja błędu”, D-045).

---

## 2. Treść strony randki (`/dates/08`)

### 2.1 Kandydat w skrócie
- **Kandydat:** Pan Rejestracja
- **Kontekst:** zapis na kurs tańca dla par
- **Obszar:** Identyfikacja błędów
- **Kryterium sukcesu:** 3.3.1 Identyfikacja błędu (poziom A)

### 2.2 Scena

> Pan Rejestracja zaprasza na kurs tańca dla par. Wypełniasz wszystko starannie i mówisz: „Zapisz nas”. Cisza. Pan Rejestracja czerwienieje, dosłownie: ramka jednego z pól robi się czerwona. „Coś się stało?” „Nic.” „Na pewno?” „Dobrze wiesz, o co chodzi.” Nie wiesz. A jeśli nie rozróżniasz czerwieni albo nie widzisz ekranu, nie masz nawet szansy się domyślić.
>
> Innym razem mówi tylko: „Nieprawidłowe dane”. Które? Jego humory też bywają nieprzewidywalne: czasem obraża się, zanim w ogóle cokolwiek powiesz, czasem zapomina o problemie, gdy tylko odwrócisz wzrok, a czasem pamięta Ci go jeszcze długo po tym, jak wszystko naprawisz.

**Ally:** „Fochy nie są komunikacją. Jeśli coś jest nie tak, powiedz, co i gdzie. Słowami, nie tylko kolorem”.

### 2.3 A w formularzu to znaczy…

Gdy formularz wykryje błąd, musi **wskazać pole** i **opisać błąd tekstem**, np. „Adres e-mail musi zawierać znak @”, a nie tylko „Nieprawidłowe dane”. Sam kolor (czerwona ramka) nie wystarczy. Potrzebny jest tekst, a do tego może być ikona. Komunikat musi być dostępny dla technologii wspomagających: pole dostaje stan „nieprawidłowe” (`aria-invalid`) dopiero po wykryciu błędu, a tekst błędu jest powiązany z polem (`aria-describedby`). Błąd jest widoczny, dopóki użytkownik go nie poprawi, i znika, gdy dane są już poprawne.

### 2.4 Mikro-sceny (lista na stronie randki, wariant A)

Nagłówek karty: „Test 8A: Foch” (tak samo 8B–8E). Pytanie: „Twój werdykt: test 8A” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty, pod „Werdykt swatki Ally”) |
|---|---|---|---|---|
| 8A | Foch | Błąd zaznaczony tylko kolorem. | `/demo/08/8a` | `/demo/08/8a-fixed` |
| 8B | „Nieprawidłowe dane” | Ogólny komunikat bez wskazania pola. | `/demo/08/8b` | `/demo/08/8b-fixed` |
| 8C | Zapominalski | Błąd znika, zanim zostanie poprawiony. | `/demo/08/8c` | `/demo/08/8c-fixed` |
| 8D | Pamiętliwy | Błąd zostaje po poprawieniu. | `/demo/08/8d` | `/demo/08/8d-fixed` |
| 8E | Obrażony z góry | Pole „nieprawidłowe”, zanim cokolwiek wpiszesz. | `/demo/08/8e` | `/demo/08/8e-fixed` |

### 2.5 Jak sprawdzić?

**Narzędzia:** DevTools, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048).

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

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 3.3.1 Identyfikacja błędu (A):** https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
- **KS 1.4.1 Użycie koloru (A), powiązane:** https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- **Techniki:**
  - G83: tekstowy opis wymaganych pól, które nie zostały wypełnione
  - ARIA21: `aria-invalid` do oznaczenia pola z błędem
  - ARIA19: `role="alert"` lub regiony live do identyfikacji błędów
  - SCR32: walidacja po stronie klienta i dodawanie tekstu błędu przez DOM
  - G84 i G85: opis tekstowy, gdy wartość jest spoza listy dozwolonych albo w złym formacie
  - zalecane: G139 (mechanizm przejścia do błędów), G199 (komunikat o udanym wysłaniu)
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
Jak w randce 6 (`docs/scenarios/date-06.md`, 3.1), z numerem 8:
- tytuł strony: „Test 8A: Foch · Wersja do testu · Randka w ciemno z formularzem” (na wersji poprawionej „… · Wersja poprawiona · …”),
- okruszki „Randka 8 › Test 8A”, link „Wróć do randki 8” przed formularzem (D-042),
- banery wersji do testu i wersji poprawionej (D-037), informacja „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”,
- zwinięte „Co sprawdzić” (ta sama lista na obu wersjach, D-044) i „Co mówi czytnik ekranu” z odczytem tylko tej wersji, z linią „Przybliżony odczyt, ujednolicony dla osób, które nie korzystają z czytnika ekranu na co dzień.” (D-036, D-061),
- na dole, tylko na wersji do testu, najpierw „Wróć do randki i oceń kandydata” (D-042, D-060), pod nim „Zobacz wersję poprawioną” / „Zobacz wersję do testu” (D-040).

### 3.2 Formularz „Zapisz nas na kurs tańca”
- `h1`: „Zapisz nas na kurs tańca”
- `novalidate` (walidacja tylko nasza).
- Na początku formularza: „* oznacza pole obowiązkowe”.

| Pole | Etykieta | Typ / atrybuty | Instrukcja (obie wersje) |
|---|---|---|---|
| imię | Twoje imię * | text, `autocomplete="given-name"`, `required` | — |
| e-mail | E-mail * | email, `autocomplete="email"`, `required` | — |
| telefon | Telefon * | tel, `autocomplete="tel-national"`, `required` | „9 cyfr, np. 600100200” (`aria-describedby`) |

Przycisk: **„Zapisz nas”**.

### 3.3 Reguły i teksty błędów (identyczne we wszystkich demach)

| Pole | Warunek | Tekst błędu |
|---|---|---|
| imię | puste | „Wpisz swoje imię.” |
| e-mail | puste | „Wpisz adres e-mail.” |
| e-mail | brak „@” | „Adres e-mail musi zawierać znak @, np. ola@example.com.” |
| telefon | puste | „Wpisz numer telefonu.” |
| telefon | nie 9 cyfr | „Numer telefonu musi mieć 9 cyfr.” |

### 3.4 Zachowanie bazowe = dobra wersja każdego testu
1. Po „Zapisz nas” z błędami:
   - pod każdym polem z błędem pojawia się tekst błędu z ikoną ostrzeżenia (ikona `aria-hidden`, tekst zaczyna się od „Błąd:” w `sr-only`),
   - pole dostaje czerwoną ramkę **i** `aria-invalid="true"` oraz `aria-describedby` wskazujące tekst błędu (obok ewentualnej instrukcji),
   - **fokus przechodzi na pierwsze pole z błędem.**
2. Błąd danego pola znika, gdy wartość staje się poprawna (sprawdzane przy każdej zmianie wartości po pierwszym wysłaniu). Wtedy `aria-invalid` jest usuwane.
3. Błąd **nie znika** przy wyjściu z pola, jeśli wartość nadal jest błędna.
4. Przy pierwszym wejściu na stronę żadne pole nie ma `aria-invalid`.
5. Po poprawnym wysłaniu region statusu (obecny od załadowania strony): **„Zapisani! Pierwsza lekcja w czwartek o 19:00.”** Fokus zostaje na przycisku.

Każda zła wersja odbiera **jeden** z tych elementów (opis w testach).

🔧 Notatka dla zespołu: tekst „Błąd:” w `sr-only` zaczyna się od spacji albo stoi w osobnym elemencie, bo Chrome dokleja spację przed ukrytym tekstem w nazwie dostępnej.

---

## 4. Test 8A: „Foch”

- Kontekst: „Pan Rejestracja czerwienieje. Ale nie mówi, o co chodzi.”
- **Zła (`/demo/08/8a`). Błąd:** po wysłaniu pola z błędem mają **tylko czerwoną ramkę**: bez tekstu, ikony, `aria-invalid` i `aria-describedby`. Fokus przechodzi na pierwsze pole z błędem (jak w bazie).
- **Dobra (`/demo/08/8a-fixed`):** zachowanie bazowe.

### 4.1 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. Włącz skalę szarości (macOS: Ustawienia → Dostępność → Ekran → Filtry kolorów; Android: Ustawienia → Ułatwienia dostępu → Korekcja kolorów lub Skala szarości) i jeszcze raz sprawdź, czy widać, które pole jest błędne.
2. **Mysz:**
   1. Zostaw imię puste, wpisz e-mail bez „@” i kliknij „Zapisz nas”.
   2. Spójrz: czy wiesz, co i gdzie poprawić?
3. **Klawiatura (bez czytnika ekranu):**
   1. Wypełnij formularz jak wyżej, przejdź Tabem do „Zapisz nas” i naciśnij Enter.
   2. Zanotuj, gdzie jest fokus i czy przy polu widać, co jest nie tak.
4. **Czytnik ekranu:**
   1. **NVDA:** wyślij formularz jak wyżej i zanotuj, co słychać na polu, na które trafił fokus.
   2. **VoiceOver:** wyślij formularz jak wyżej i zanotuj, co słychać na polu, na które trafił kursor VoiceOver.
   3. **TalkBack:** wyślij formularz jak wyżej i przesuwaj palcem przez pola. Zanotuj, czy TalkBack informuje o błędzie.

### 4.2 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Pole po wysłaniu | „Twoje imię gwiazdka, pole edycji, wymagane”. Nic nie wskazuje na błąd | „Twoje imię gwiazdka, pole edycji, wymagane, nieprawidłowe. Błąd: Wpisz swoje imię.” |
| Skala szarości | ramka jest ledwo odróżnialna | tekst błędu i ikona są widoczne |

### 4.3 Werdykt
- 🚩 **Czerwona flaga:** nie pojawia się żaden komunikat, a pole jest tylko wyróżnione kolorem.

**Komentarz Ally:** „Czerwienienie się ze złości to jeszcze nie komunikacja. Powiedz, o co chodzi.”

### 4.4 Kryteria akceptacji testu
- [ ] Zła wersja: tylko kolor ramki, fokus jak w bazie.
- [ ] W złej wersji czerwona ramka ma wystarczający kontrast z tłem (3:1), żeby błąd dotyczył wyłącznie braku tekstu.

---

## 5. Test 8B: „Nieprawidłowe dane”

- Kontekst: „Pan Rejestracja mówi tylko: »Nieprawidłowe dane«. Które?”
- **Zła (`/demo/08/8b`). Błąd:** po wysłaniu z błędami nad formularzem pojawia się jeden komunikat w `role="alert"`: **„Nieprawidłowe dane. Popraw formularz.”** Przy polach nie ma żadnych oznaczeń (bez ramek, tekstów i `aria-invalid`). Fokus zostaje na przycisku.
- **Dobra (`/demo/08/8b-fixed`):** zachowanie bazowe.

🔧 Notatka dla zespołu: tu zła wersja różni się od bazy także fokusem (zostaje na przycisku), bo nie ma pola, na które można by go przenieść. To naturalna konsekwencja tego wzorca, a nie drugi błąd. Element `role="alert"` istnieje od załadowania strony (pusty), żeby ogłoszenie było niezawodne.

### 5.1 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wypełnij imię, zostaw e-mail pusty, wpisz telefon „600 100” i kliknij „Zapisz nas”.
   2. Spróbuj ustalić, które pole jest złe i dlaczego.
2. **Klawiatura (bez czytnika ekranu):**
   1. Wypełnij formularz jak wyżej i naciśnij Enter na „Zapisz nas”.
   2. Zanotuj, gdzie jest fokus i czy wiesz, które pola poprawić.
3. **Czytnik ekranu:**
   1. **NVDA:** wyślij formularz jak wyżej. Zanotuj, co słychać i czy wiesz, które pole poprawić.
   2. **VoiceOver:** wyślij formularz jak wyżej. Zanotuj, co słychać i czy wiesz, które pole poprawić.
   3. **TalkBack:** wyślij formularz jak wyżej. Zanotuj, co słychać i czy wiesz, które pole poprawić.

### 5.2 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po „Zapisz nas” | „Nieprawidłowe dane. Popraw formularz.” Nie wiadomo, które pole ani co poprawić | fokus na „E-mail gwiazdka, pole edycji, wymagane, nieprawidłowe. Błąd: Wpisz adres e-mail.” |

### 5.3 Werdykt
- 🚩 **Czerwona flaga:** komunikat się pojawia, ale nie mówi, które pole jest nieprawidłowe ani co jest nie tak.

**Komentarz Ally:** „»Coś jest nie tak« bez szczegółów to zaproszenie do zgadywania. A zgadywanie na kursie tańca kończy się nadepnięciem na stopę.”

---

## 6. Test 8C: „Zapominalski”

- Kontekst: „Pan Rejestracja zapomina o problemie, gdy tylko odwrócisz wzrok.”
- **Zła (`/demo/08/8c`). Błąd:** jak w bazie, ale tekst błędu, ramka i `aria-invalid` **znikają przy wyjściu z pola** (blur), nawet jeśli wartość nadal jest błędna.
- **Dobra (`/demo/08/8c-fixed`):** zachowanie bazowe.

### 6.1 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Zostaw wszystkie pola puste i kliknij „Zapisz nas”.
   2. Kliknij w pole „E-mail”, nic nie wpisując. Spójrz na pole „Twoje imię”.
2. **Klawiatura (bez czytnika ekranu):**
   1. Zostaw wszystkie pola puste i naciśnij Enter na „Zapisz nas”. Fokus trafi na „Twoje imię”.
   2. Naciśnij Tab, nic nie wpisując. Spójrz na pole „Twoje imię”.
3. **Czytnik ekranu:**
   1. **NVDA:** wyślij pusty formularz, naciśnij Tab, a potem Shift+Tab. Zanotuj, czy przy „Twoje imię” nadal słychać błąd.
   2. **VoiceOver:** wyślij pusty formularz, naciśnij Tab, a potem Shift+Tab. Zanotuj, czy przy „Twoje imię” nadal słychać błąd.
   3. **TalkBack:** wyślij pusty formularz, przesuń palcem w prawo, a potem w lewo. Zanotuj, czy przy „Twoje imię” nadal słychać błąd.

### 6.2 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po wyjściu z pola i powrocie | błąd przy imieniu znika. Po powrocie „Twoje imię gwiazdka, pole edycji, wymagane”, bez błędu | błąd zostaje. Po powrocie „…nieprawidłowe. Błąd: Wpisz swoje imię.” |

### 6.3 Werdykt
- 🟡 **Żółta flaga:** komunikat o błędzie znika, zanim dane zostaną poprawione.

**Komentarz Ally:** „Zapomniał o problemie po jednym kroku w bok. Tylko że problem nie zniknął.”

🔧 Notatka dla zespołu: wytyczne wymagają trwałości (punkt 7), ale nie przypisują jej krytyczności. Propozycja P-12: dopisać do Znaczącego.

---

## 7. Test 8D: „Pamiętliwy”

- Kontekst: „Pan Rejestracja długo pamięta Ci błąd, nawet gdy już wszystko naprawisz.”
- **Zła (`/demo/08/8d`). Błąd:** jak w bazie, ale po poprawieniu wartości **tekst błędu, ramka i `aria-invalid` zostają** aż do kolejnego naciśnięcia „Zapisz nas”.
- **Dobra (`/demo/08/8d-fixed`):** zachowanie bazowe.

### 7.1 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Wpisz e-mail „ola” i kliknij „Zapisz nas”.
   2. Popraw e-mail na „ola@example.com”. Zanotuj, czy błąd zniknął.
2. **Klawiatura (bez czytnika ekranu):**
   1. Wpisz e-mail „ola” i naciśnij Enter na „Zapisz nas”.
   2. Przejdź do pola „E-mail” i popraw na „ola@example.com”. Zanotuj, czy błąd zniknął.
3. **Czytnik ekranu:**
   1. **NVDA:** po poprawieniu e-maila wyjdź z pola i wróć do niego. Zanotuj, czy nadal słychać błąd.
   2. **VoiceOver:** po poprawieniu e-maila wyjdź z pola i wróć do niego. Zanotuj, czy nadal słychać błąd.
   3. **TalkBack:** po poprawieniu e-maila zamknij klawiaturę ekranową, przesuń palcem do innego pola i wróć. Zanotuj, czy nadal słychać błąd.

### 7.2 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po poprawieniu e-maila | „E-mail gwiazdka, pole edycji, wymagane, nieprawidłowe, ola@example.com. Błąd: Adres e-mail musi zawierać znak @…”, mimo że adres jest już poprawny | „E-mail gwiazdka, pole edycji, wymagane, ola@example.com”, bez błędu |

### 7.3 Werdykt
- 🟡 **Żółta flaga:** komunikat o błędzie pozostaje widoczny po poprawieniu danych.

**Komentarz Ally:** „Wypominanie błędu, który został już naprawiony, nikomu nie służy. Ani w związku, ani w formularzu.”

---

## 8. Test 8E: „Obrażony z góry”

- Kontekst: „Pan Rejestracja obraża się, zanim w ogóle cokolwiek powiesz.”
- **Zła (`/demo/08/8e`). Błąd:** od załadowania strony wszystkie trzy pola mają **`aria-invalid="true"`**, choć niczego jeszcze nie wpisano. Wizualnie nic tego nie zdradza. Reszta jak w bazie.
- **Dobra (`/demo/08/8e-fixed`):** zachowanie bazowe.

### 8.1 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W DevTools sprawdź atrybut `aria-invalid` przed jakąkolwiek interakcją.
2. **Mysz:**
   1. Spójrz na formularz przed wpisaniem czegokolwiek. Czy coś wskazuje na błąd?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola, nic nie wpisując. Zanotuj, czy coś wskazuje na błąd.
4. **Czytnik ekranu:**
   1. **NVDA:** zaraz po wejściu na stronę przejdź Tabem do pierwszego pola. Zanotuj, co słychać.
   2. **VoiceOver:** zaraz po wejściu na stronę przejdź Tabem do pierwszego pola. Zanotuj, co słychać.
   3. **TalkBack:** zaraz po wejściu na stronę przesuń palcem do pierwszego pola. Zanotuj, co słychać.

### 8.2 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Pierwsze pole przed wpisaniem | „Twoje imię gwiazdka, pole edycji, wymagane, nieprawidłowe”, jeszcze przed wpisaniem czegokolwiek | „Twoje imię gwiazdka, pole edycji, wymagane” |

### 8.3 Werdykt
- 🟡 **Żółta flaga:** pole jest oznaczone jako nieprawidłowe, zanim użytkownik cokolwiek zrobił. Wprowadza to w błąd użytkowników czytników.

**Komentarz Ally:** „Obrazić się, zanim padło pierwsze słowo, to rekord nawet jak na Pana Rejestrację.”

🔧 Notatka dla zespołu: wytyczne mówią, że `aria-invalid` nie powinno być domyślne (punkt 5.1), ale nie podają krytyczności. Propozycja P-11: Znaczący.

---

## 9. Wariant B: zmiany względem wariantu A

1. **Testy 8A i 8B łączą się w jeden test 8A z trzema etapami:**

| Etap | URL | Kontekst | Zachowanie | Werdykt |
|---|---|---|---|---|
| 1. Foch | `/demo/08/8a-1` | „Pan Rejestracja czerwienieje. Ale nie mówi, o co chodzi.” | jak 8A zła | 🚩 Czerwona flaga |
| 2. Po prośbie | `/demo/08/8a-2` | „Po prośbie, żeby powiedział, o co chodzi.” | czerwone ramki jak w etapie 1 **plus** komunikat nad formularzem w `role="alert"`: „Nieprawidłowe dane. Popraw formularz.” Bez tekstów przy polach i bez `aria-invalid`. Fokus zostaje na przycisku | 🚩 Czerwona flaga |
| 3. Idealnie | `/demo/08/8a-fixed` | „Za trzecim razem: mówi, co i gdzie.” | zachowanie bazowe | ✅ Zielona flaga |

2. **Karta 8A:** „Wersja do testu: Etap 1, Foch” (`/demo/08/8a-1`) i „Wersja do testu: Etap 2, Po prośbie” (`/demo/08/8a-2`), każdy z własnym pytaniem „Twój werdykt: test 8A, Etap 1, Foch” / „…Etap 2, Po prośbie”. Na końcu karty jeden link „Wersja poprawiona” do `/demo/08/8a-fixed` (D-037).

3. **Strony etapów** jak w randce 7 (`docs/scenarios/date-07.md`, 3.2, D-050):
   - tytuł strony: „Test 8A: Foch i „Nieprawidłowe dane” · Wersja do testu: Etap 2, Po prośbie · Randka w ciemno z formularzem”, na etapie końcowym „… · Wersja poprawiona · …”,
   - okruszki „Randka 8 › Test 8A, Etap 2”, linia etapu pod banerem: „Etap 2 z 3: Po prośbie”,
   - na dole etapu 1 (D-060): „Wróć do randki i oceń kandydata”, „Poproś, żeby powiedział, o co chodzi” (do etapu 2, ikona lupy), „Zobacz wersję poprawioną”,
   - na dole etapu 2 (D-060): „Wróć do randki i oceń kandydata”, „Daj mu jeszcze jedną szansę” (do etapu końcowego, ikona zaznaczenia w kółku),
   - na dole etapu końcowego: „Zobacz wersję do testu” (do etapu 1).
   - Kroki testera: lista z testów 8A i 8B połączona w jedną, ta sama na wszystkich trzech etapach.

4. **Ramka „Z życia audytora”** przy werdykcie etapu 2 (w sekcji „Werdykt swatki Ally”):
   > Po zgłoszeniu „błąd sygnalizowany tylko kolorem” poprawka bywa minimalna: dochodzi jeden ogólny komunikat nad formularzem. Kolor plus „Nieprawidłowe dane” nadal nie mówi, które pole i co poprawić, więc przy reteście 3.3.1 wciąż nie jest spełnione.

5. **Komentarze Ally w wariancie B:** etap 1 (Foch) ma komentarz z 8A wariantu A, etap 2 (Po prośbie) komentarz z 8B („»Coś jest nie tak« bez szczegółów…”). Testy 8B–8D mają komentarze z 8C–8E wariantu A.
6. **Scena (2.2)** zostaje bez zmian. Zdanie o „Nieprawidłowych danych” opisuje wtedy etap 2.
7. **Testy 8C, 8D i 8E** bez zmian, ale **przenumerowane na 8B, 8C, 8D** (adresy odpowiednio).
8. **Tabela 2.4** w wariancie B:

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty) |
|---|---|---|---|---|
| 8A | Foch i „Nieprawidłowe dane” | Historia poprawki w trzech etapach. | „Wersja do testu: Etap 1, Foch” `/demo/08/8a-1` · „Wersja do testu: Etap 2, Po prośbie” `/demo/08/8a-2` | `/demo/08/8a-fixed` (etap 3) |
| 8B | Zapominalski | Błąd znika, zanim zostanie poprawiony. | `/demo/08/8b` | `/demo/08/8b-fixed` |
| 8C | Pamiętliwy | Błąd zostaje po poprawieniu. | `/demo/08/8c` | `/demo/08/8c-fixed` |
| 8D | Obrażony z góry | Pole „nieprawidłowe”, zanim cokolwiek wpiszesz. | `/demo/08/8d` | `/demo/08/8d-fixed` |

---

## 10. Po pilocie: do uzupełnienia

- [ ] decyzja PO: wariant A czy B (O-004),
- [ ] zweryfikowane transkrypcje dla 3 zestawów,
- [ ] jak zestawy odczytują `sr-only` „Błąd:” przed tekstem błędu,
- [ ] nazwy ustawień skali szarości w używanych wersjach macOS i Androida,
- [ ] decyzja o P-11 i P-12.
