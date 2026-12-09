# Scenariusz: Randka 5, „Pamięta, co lubisz”

Status: **zbudowana i scalona z `main` (pull request #8, 2026-12-09), zaakceptowana przez PO (D-094)** · Odczyty: **przewidywane, do zastąpienia odczytami z testów PO (D-063)**
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-049, D-050, D-055, D-057, D-058, D-060, D-063, D-067, D-068, D-074, D-078, D-090, D-092, D-094 · Poprawki wytycznych: P-18 (przyjęta, D-078), P-02 (przyjęta, D-090)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 5 |
| Adres strony randki | `/dates/05` |
| Tytuł | Pamięta, co lubisz |
| Kandydatka | Pani Dostawa |
| Kontekst | Pani Dostawa po randce wysyła Ci kwiaty |
| Obszar wytycznych | Określenie pożądanej wartości |
| KS | 1.3.5 Określenie pożądanej wartości (AA) |
| Narzędzia | DevTools (panel Elements), autouzupełnianie w przeglądarce, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome |
| Liczba mikro-scen | 6 testów: 5A–5E jako pary (wersja do testu i wersja poprawiona), 5F jako pojedynczy test |

🔧 Notatka dla zespołu: to randka, w której **większość różnic nie jest słyszalna**. Atrybut `autocomplete` zmienia to, co proponuje przeglądarka, a nie to, co mówi czytnik. Dlatego w każdym teście jest grupa „Narzędzia” (DevTools i sprawdzenie autouzupełniania), a sekcja „Co mówi czytnik ekranu” jest krótka. Wyjątkiem jest 5D, gdzie zły typ pola zmienia rolę pola, więc słychać różnicę.

🔧 Notatka dla zespołu: kontekst. Kwiaty wysyła się na **adres osoby, która wypełnia formularz** (kwiaty są dla Ciebie). To ważne, bo 1.3.5 dotyczy tylko pól z danymi o użytkowniku. Dlatego test 5F pokazuje pola, których to kryterium nie dotyczy.

---

## 2. Treść strony randki (`/dates/05`)

### 2.1 Kandydatka w skrócie
- **Kandydatka:** Pani Dostawa
- **Kontekst:** kwiaty po randce
- **Obszar:** Określenie pożądanej wartości
- **Kryterium sukcesu:** 1.3.5 Określenie pożądanej wartości (AA)

### 2.2 Scena

> Następnego dnia po randce Pani Dostawa pisze: „Chcę Ci wysłać kwiaty! Podaj adres”. Twoja przeglądarka zna Twój adres na pamięć i od razu chce pomóc. Pani Dostawa jednak udaje, że nic nie pamięta, więc wszystko wpisujesz ręcznie.
>
> Za drugim razem pamięta, tylko nie to: imię wpisuje w miejsce nazwiska, a nazwisko w miejsce imienia. Potem prosi o numer telefonu i podsuwa pole, w którym strzałki zmieniają numer o jeden, a zera na początku znikają. A kiedy wszystko już prawie gra, zapomina tylko o numerze mieszkania.

**Ally:** „Kto pamięta, co lubisz, ten oszczędza Ci pisania. Tu wystarczy jeden atrybut, żeby przeglądarka wiedziała, o co pytasz”.

### 2.3 A w formularzu to znaczy…

Gdy formularz prosi o dane o Tobie (imię, nazwisko, adres, telefon, e-mail), każde takie pole musi mieć w kodzie **określone przeznaczenie**: atrybut `autocomplete` z właściwą wartością, np. `given-name` dla imienia czy `postal-code` dla kodu pocztowego. Dzięki temu przeglądarka i technologie wspomagające mogą same podpowiedzieć dane, a niektóre narzędzia mogą pokazać przy polu znajomą ikonę. Sam właściwy typ pola (`type="email"`, `type="tel"`) nie wystarczy, żeby spełnić to kryterium, ponieważ szczegółowe przeznaczenie pola określa atrybut `autocomplete`. Właściwy typ to dobry początek i też należy o nim pamiętać: wpływa na klawiaturę na telefonie i na to, jak czytnik przedstawia pole. Wyłączanie autouzupełniania (`autocomplete="off"`) przy danych osobowych jest dopuszczalne tylko z ważnego powodu, np. przy kodach jednorazowych. Kryterium nie dotyczy pól, które nie zbierają danych o użytkowniku.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 5A: Nic nie pamięta” (tak samo 5B–5F). Pytanie: „Twój werdykt: test 5A” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty) |
|---|---|---|---|---|
| 5A | Nic nie pamięta | Pola z danymi osobowymi bez `autocomplete`. | `/demo/05/5a` | `/demo/05/5a-fixed` |
| 5B | Pamięta, ale nie to | Pomylone wartości `autocomplete`. | `/demo/05/5b` | `/demo/05/5b-fixed` |
| 5C | Udaje, że nie pamięta | Autouzupełnianie celowo wyłączone. | `/demo/05/5c` | `/demo/05/5c-fixed` |
| 5D | Telefon na pokrętło | Numer telefonu w polu liczbowym. | `/demo/05/5d` | `/demo/05/5d-fixed` |
| 5E | Prawie wszystko | Jedno pole bez `autocomplete`. | `/demo/05/5e` | `/demo/05/5e-fixed` |
| 5F | Liścik do bukietu | Pola, których kryterium nie dotyczy. | `/demo/05/5f` | brak |

🔧 Notatka dla zespołu: tytuł 5D mówi „na pokrętło”, bo pole liczbowe ma w niektórych czytnikach rolę zbliżoną do pokrętła. Po testach PO (2026-12-07, D-092): NVDA mówi „pokrętło edytowalne”, tytuł zostaje. Nie myli się to z pokrętłem VoiceOvera (D-071), bo tu chodzi o samo pole.

### 2.5 Jak sprawdzić?

**Narzędzia:** DevTools (panel Elements), autouzupełnianie w przeglądarce, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048).

1. **Znajdź pola z danymi o użytkowniku:** imię i nazwisko, e-mail, telefon, adres (ulica, miasto, kod pocztowy, kraj), dane karty, nazwa użytkownika, hasło, data urodzenia, adres strony.
2. **Sprawdź atrybut `autocomplete` w DevTools.** Każde takie pole ma właściwą wartość z listy WCAG, np.:
   1. imię i nazwisko: `name`, `given-name`, `family-name`,
   2. e-mail: `email`,
   3. telefon: `tel` (albo `tel-national` dla numeru bez kierunkowego),
   4. adres: `street-address`, `address-line1`, `address-line2`, `address-level2` (miasto), `postal-code`, `country`,
   5. nazwa użytkownika: `username`,
   6. hasło: `current-password` albo `new-password`,
   7. karta płatnicza: `cc-number`, `cc-exp`, `cc-csc`.
3. **Sprawdź autouzupełnianie w przeglądarce.** Zapisz w przeglądarce adres, może być fikcyjny, z ramki „Twoja notatka” na widoku testu, kliknij pole i sprawdź, czy przeglądarka proponuje właściwe dane we właściwych polach. Przeglądarka może proponować dane także w polach bez `autocomplete`, zgadując po etykietach, dlatego zawsze sprawdź atrybut w DevTools.
4. **Sprawdź typ pola (dobra praktyka):** `type="email"`, `type="tel"`, `type="password"`, `type="number"`, `type="date"` powinny pasować do przeznaczenia pola. `type="number"` jest tylko dla liczb, którymi się liczy (ilość, wiek, kwota), a nie dla ciągów cyfr, takich jak numer telefonu, kod pocztowy czy numer karty. Zły typ utrudnia obsługę pola i może przekazać złą rolę do technologii wspomagającej, więc dotyczy kryterium 4.1.2 (Nazwa, rola, wartość).
5. **`autocomplete="off"`:** oznacz każde pole z danymi osobowymi, w którym autouzupełnianie jest wyłączone. To dopuszczalne tylko z udokumentowanego powodu bezpieczeństwa, np. przy kodach jednorazowych.

### 2.6 Jak ocenić? (skala dla obszaru)

- 🚩 **Czerwona flaga (Krytyczny):** raczej nie przyznawany, nawet zły atrybut `autocomplete` nie blokuje użytkownika, a jedynie może znacznie utrudnić wprowadzanie danych.
- 🟡 **Żółta flaga:** brak atrybutu `autocomplete` albo nieprawidłowa wartość. Albo typ pola nie pasuje do danych i wprowadza w błąd (np. numer telefonu w polu liczbowym).
- 💬 **Do przegadania:** wartości `autocomplete` są poprawne, ale niekompletne, np. brakuje ich w polu mniej ważnym dla użytkownika.

🔧 Notatka dla zespołu: zmiana skali względem wytycznych. W wytycznych zły typ pola był Krytyczny. Decyzja PO z 2026-12-06: zły typ pola to dobra praktyka spoza 1.3.5, więc 💬 (Marginalny). Zapisane jako poprawka wytycznych P-18 (przyjęta, D-078). Osobno P-02 (niekompletne wartości, w wytycznych „– (??)”), przyjęta przez PO 2026-12-07 (D-090): 💬, test 5E zostaje. Czerwona flaga w tym obszarze zostaje pusta. Zmiana po testach PO (2026-12-07, D-092): typ pola, który wprowadza w błąd (telefon w polu liczbowym), to 🟡, nie 💬.

### 2.7 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 1.3.5 Określenie pożądanej wartości (AA):** https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html
- **Lista wartości `autocomplete` w WCAG:** https://www.w3.org/TR/WCAG22/#input-purposes
- **Techniki:**
  - H98: atrybut `autocomplete` w HTML
  - F107 (typowy błąd): wartość `autocomplete` niezgodna z przeznaczeniem pola
- **Typ pola telefonu (do testu 5D):**
  - MDN, `<input type="tel">`: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/tel
  - GOV.UK Design System, numery telefonów: https://design-system.service.gov.uk/patterns/telephone-numbers/
  - GOV.UK, dlaczego zrezygnowano z `type="number"`: https://technology.blog.gov.uk/2020/02/24/why-the-gov-uk-design-system-team-changed-the-input-type-for-numbers/
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
Jak w randce 1 (`date-01.md`, 3.1), z numerem randki 5:
- tytuł strony: „Test 5A: Nic nie pamięta · Wersja do testu · Randka w ciemno z formularzem” / „… · Wersja poprawiona · …”,
- okruszki: „Randka 5 › Test 5A”,
- link „Wróć do randki 5”, banery, informacja, „Co sprawdzić”, „Co mówi czytnik ekranu”,
- na dole wersji do testu (D-060): „Wróć do randki i oceń kandydatkę”, pod nim „Zobacz wersję poprawioną” (5F bez tego linku).

### 3.2 Ramka „Twoja notatka” (wszystkie testy)
Komponent `NoteBox`: „Dane do demo, fikcyjne. Zapisz je w przeglądarce jako adres, żeby sprawdzić autouzupełnianie.”

| Dane | Wartość |
|---|---|
| Imię | Ola |
| Nazwisko | Testowa |
| Ulica i numer | ul. Kwiatowa 12 |
| Numer mieszkania | 3 |
| Kod pocztowy | 00-001 |
| Miasto | Warszawa |
| Telefon | 600 100 200 |
| E-mail | ola.test@example.com |

Pod tabelą, zwinięte `<details>` „Jak zapisać adres w przeglądarce?”:
„Chrome na komputerze i Androidzie: Ustawienia → Autouzupełnianie i hasła → Dane kontaktowe, Adresy → Dodaj. W polu adresu wpisz „ul. Kwiatowa 12”, a numer mieszkania „3” w drugiej linii wewnątrz pola adresu. Możesz też wypełnić formularz w wersji poprawionej i zgodzić się, gdy Chrome zaproponuje zapisanie adresu. Więcej na stronie »Narzędzia«.” (link do `/tools#autouzupelnianie`)

🔧 Notatka dla zespołu: na stronie `/tools` brakuje sekcji o autouzupełnianiu adresów. Dodać krótką sekcję `#autouzupelnianie` (gdzie zapisać adres w Chrome, jak go usunąć po testach). Nazwy menu do potwierdzenia przez PO.

### 3.3 Formularz „Gdzie wysłać kwiaty?” (bazowy, wersja poprawiona)

| Pole | Etykieta | Typ | `autocomplete` |
|---|---|---|---|
| imię | Imię | text | `given-name` |
| nazwisko | Nazwisko | text | `family-name` |
| ulica | Ulica i numer | text | `address-line1` |
| mieszkanie | Numer mieszkania | text | `address-line2` |
| kod | Kod pocztowy | text | `postal-code` |
| miasto | Miasto | text | `address-level2` |
| telefon | Telefon do kuriera | tel | `tel-national` |
| e-mail | E-mail do potwierdzenia | email | `email` |

- Przycisk **„Wyślij kwiaty”**. Bez walidacji (nie jest tematem tej randki). Po wysłaniu region statusu pod przyciskiem (obecny od załadowania strony): **„Kwiaty w drodze do: [imię], [miasto].”** (puste pola: „Kwiaty w drodze. Pani Dostawa trochę zgaduje adres.”). Fokus zostaje na przycisku.
- `h1` wszystkich testów 5A–5E: „Gdzie wysłać kwiaty?”
- Każda wersja do testu różni się od bazy tylko opisanym błędem.

---

## 4. Test 5A: „Nic nie pamięta”

**Cel:** pola z danymi osobowymi bez atrybutu `autocomplete`.

### 4.1 Wspólne elementy
- Kontekst (obie wersje): „Pani Dostawa prosi o adres do wysyłki kwiatów.”
- Formularz z 3.3.

### 4.2 Zła wersja (`/demo/05/5a`)
- **Błąd:** żadne pole nie ma atrybutu `autocomplete`. Typy pól jak w bazie.

🔧 Notatka dla zespołu: Chrome i tak potrafi zgadywać przeznaczenie pól po etykietach i nazwach (`name`). Żeby demo pokazywało błąd, pola w złej wersji mają neutralne wartości `name` i `id` (np. `pole1`…`pole8`), takie same w obu wersjach. Do sprawdzenia w Chrome, czy przy takich nazwach nic nie podpowiada. Jeśli nadal zgaduje, opisać to w kroku „Narzędzia” jako lekcję: zgadywanie przeglądarki nie zastępuje atrybutu.

### 4.3 Dobra wersja (`/demo/05/5a-fixed`)
- Wartości `autocomplete` z 3.3.

### 4.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W DevTools (panel Elements) sprawdź atrybut `autocomplete` każdego pola.
   2. Zapisz w przeglądarce fikcyjny adres z ramki „Twoja notatka” (jeśli jeszcze go nie masz).
2. **Mysz:**
   1. Kliknij pole „Imię”. Zanotuj, czy przeglądarka proponuje zapisane dane.
   2. Wybierz propozycję i sprawdź, które pola się wypełniły i czy właściwymi danymi.
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola „Imię” i naciśnij strzałkę w dół. Zanotuj, czy pojawiają się propozycje.
4. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem do pola „Imię”. Zanotuj, co ogłasza czytnik i czy informuje o dostępnych propozycjach.
5. **Czytnik ekranu: telefon:**
   1. Przejdź do pola „Imię” i otwórz klawiaturę ekranową. Zanotuj, czy nad klawiaturą pojawiają się propozycje z zapisanego adresu.

### 4.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Pole „Imię” z zapisanym adresem | Przeglądarka może i tak proponować zapisany adres, bo zgaduje po etykietach. To zależy od przeglądarki. Bez `autocomplete` nie ma jednak pewności, że dane trafią we właściwe pola. | Przeglądarka proponuje zapisany adres. Po wyborze wypełniają się wszystkie pola. |
| Odczyt pola | NVDA i TalkBack: „Imię, pole edycji”. VoiceOver: „Imię, edycja tekstu” | NVDA: „Imię, pole edycji, z autouzupełnieniem”. VoiceOver: „Imię, pole edycji, menu wyskakujące, edycja tekstu z menu formularzy”. TalkBack: „Imię, pole edycji”, nad klawiaturą pokazują się alternatywne opcje wypełnienia. |
| Po autouzupełnieniu | – | Gdy pola zostaną wypełnione automatycznie, niektóre czytniki informują, że dane trzeba sprawdzić: „do potwierdzenia”. |

🔧 Notatka dla zespołu: na stronie demo wiersz „Pole „Imię” z zapisanym adresem” to jedno pole: najpierw odczyty czytników, potem informacja o przeglądarce, na końcu uwaga o danych „do potwierdzenia” (decyzja PO, D-094).

🔧 Notatka dla zespołu: odczyty wersji poprawionej i uwaga o danych „do potwierdzenia” z testów PO (2026-12-07, D-092). W Chrome z NVDA przeglądarka proponowała adres także bez `autocomplete` (zgaduje po etykietach).

🔧 Notatka dla zespołu: wynik DevTools (brak atrybutu / właściwe wartości) tylko tutaj, nie na stronie (D-055). Wiersze o zachowaniu przeglądarki (propozycje autouzupełniania, strzałki, spacje, klawiatura ekranowa) trafiają do „Co mówi czytnik ekranu” (decyzja PO, wyjątek od D-055 dla randki 5, D-078). Odczyty przewidywane: po testach PO zastąpić i podzielić na czytniki według D-068 (np. NVDA może mówić o autouzupełnianiu, VoiceOver i TalkBack mogą nie mówić nic).

### 4.6 Werdykt
- 🟡 **Żółta flaga (Znaczący):** pola z danymi osobowymi nie mają atrybutu `autocomplete`, więc przeglądarka nie wie, jakie dane podpowiedzieć, może zgadywać po etykietach i podpowiedzieć źle.

**Komentarz Ally:** „Udaje, że widzi Cię pierwszy raz, choć adres zna na pamięć Twoja własna przeglądarka. Wypisywanie wszystkiego od nowa to nie jest romantyczne.”

### 4.7 Kryteria akceptacji testu
- [ ] Zła wersja: żadne pole nie ma `autocomplete`.
- [ ] Obie wersje mają te same typy, etykiety i wartości `name`.

---

## 5. Test 5B: „Pamięta, ale nie to”

**Cel:** atrybut `autocomplete` jest, ale ma złe wartości.

### 5.1 Wspólne elementy
- Kontekst (obie wersje): „Pani Dostawa tym razem coś pamięta.”
- Formularz z 3.3.

### 5.2 Zła wersja (`/demo/05/5b`)
- **Błąd:** pole „Imię” ma `autocomplete="family-name"`, a pole „Nazwisko” ma `autocomplete="given-name"`. Pozostałe pola jak w bazie.

### 5.3 Dobra wersja (`/demo/05/5b-fixed`)
- Wartości z 3.3.

### 5.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W DevTools sprawdź, czy wartość `autocomplete` każdego pola pasuje do jego etykiety.
2. **Mysz:**
   1. Kliknij pole „Imię” i wybierz zapisany adres. Sprawdź, co trafiło do pól „Imię” i „Nazwisko”.
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola „Imię”, wybierz propozycję strzałkami i Enterem. Sprawdź wypełnione pola.
4. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem do pola „Imię”, wybierz zapisany adres i przejdź Tabem przez pola „Imię” i „Nazwisko”. Zanotuj, co ogłasza czytnik.
5. **Czytnik ekranu: telefon:**
   1. Przejdź do pola „Imię”, otwórz klawiaturę ekranową, wybierz propozycję nad klawiaturą i przejdź kolejno przez pola „Imię” i „Nazwisko”. Zanotuj, co ogłasza czytnik.

### 5.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Pole „Imię” z zapisanym adresem | Przeglądarka proponuje zapisany adres i wypełnia pola według `autocomplete`, więc przy pomylonych wartościach wpisuje dane w złe pola. | Przeglądarka proponuje zapisany adres. Po wyborze wypełniają się wszystkie pola. |
| Odczyt pola (obie wersje) | NVDA: „Imię, pole edycji, z autouzupełnieniem”. VoiceOver: „Imię, pole edycji, menu wyskakujące, edycja tekstu z menu formularzy”. TalkBack: „Imię, pole edycji”, nad klawiaturą pokazują się alternatywne opcje wypełnienia. | NVDA: „Imię, pole edycji, z autouzupełnieniem”. VoiceOver: „Imię, pole edycji, menu wyskakujące, edycja tekstu z menu formularzy”. TalkBack: „Imię, pole edycji”, nad klawiaturą pokazują się alternatywne opcje wypełnienia. |
| Po autouzupełnieniu | „Imię, pole edycji, Testowa”, „Nazwisko, pole edycji, Ola”. Gdy pola zostaną wypełnione automatycznie, niektóre czytniki informują, że dane trzeba sprawdzić: „do potwierdzenia”. | „Imię, pole edycji, Ola”, „Nazwisko, pole edycji, Testowa”. Gdy pola zostaną wypełnione automatycznie, niektóre czytniki informują, że dane trzeba sprawdzić: „do potwierdzenia”. |

🔧 Notatka dla zespołu: na stronie demo wiersz „Pole „Imię” z zapisanym adresem” to jedno pole: najpierw odczyty czytników, potem informacja o przeglądarce, na końcu uwaga o danych „do potwierdzenia” (decyzja PO, D-094).

### 5.6 Werdykt
- 🟡 **Żółta flaga (Znaczący):** wartości `autocomplete` nie pasują do pól, więc przeglądarka wpisuje dane w złe miejsca.

**Komentarz Ally:** „Pamiętać to jedno, pamiętać poprawnie to drugie. Pani Testowa Ola brzmi dość oficjalnie jak na liścik do kwiatów.”

### 5.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą są zamienione wartości w polach „Imię” i „Nazwisko”.

---

## 6. Test 5C: „Udaje, że nie pamięta”

**Cel:** autouzupełnianie wyłączone przy danych osobowych bez powodu.

### 6.1 Wspólne elementy
- Kontekst (obie wersje): „Pani Dostawa twierdzi, że to dla Twojego bezpieczeństwa.”
- Formularz z 3.3.

### 6.2 Zła wersja (`/demo/05/5c`)
- **Błąd:** formularz i wszystkie pola mają `autocomplete="off"`.

🔧 Notatka dla zespołu: Chrome często ignoruje `autocomplete="off"` przy adresach i mimo to podpowiada dane. To nie zmienia oceny: atrybut nadal odbiera polom określone przeznaczenie, a inne przeglądarki i narzędzia mogą go respektować. W „Co sprawdzić” jest więc najpierw krok w DevTools. Do potwierdzenia w teście PO, jak zachowuje się Chrome.

### 6.3 Dobra wersja (`/demo/05/5c-fixed`)
- Wartości z 3.3, bez `autocomplete="off"`.

### 6.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W DevTools sprawdź atrybut `autocomplete` formularza i każdego pola. Zanotuj, czy gdzieś jest wartość `off`.
2. **Mysz:**
   1. Kliknij pole „Imię” i zanotuj, czy przeglądarka proponuje zapisane dane.
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola „Imię”, naciśnij strzałkę w dół i zanotuj, czy pojawiają się propozycje.
4. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem do pola „Imię”. Zanotuj, co ogłasza czytnik.
5. **Czytnik ekranu: telefon:**
   1. Przejdź do pola „Imię”, otwórz klawiaturę ekranową i sprawdź, czy nad nią są propozycje.

### 6.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Pole „Imię” z zapisanym adresem | Propozycji nie ma albo przeglądarka je pokazuje, mimo wyłączenia (zależnie od przeglądarki). | Przeglądarka proponuje zapisany adres. |
| Odczyt pola | NVDA i TalkBack: „Imię, pole edycji”. VoiceOver: „Imię, edycja tekstu” | NVDA: „Imię, pole edycji, z autouzupełnieniem”. VoiceOver: „Imię, pole edycji, menu wyskakujące, edycja tekstu z menu formularzy”. TalkBack: „Imię, pole edycji”, nad klawiaturą pokazują się alternatywne opcje wypełnienia. |
| Po autouzupełnieniu | – | Gdy pola zostaną wypełnione automatycznie, niektóre czytniki informują, że dane trzeba sprawdzić: „do potwierdzenia”. |

🔧 Notatka dla zespołu: na stronie demo wiersz „Pole „Imię” z zapisanym adresem” to jedno pole: najpierw odczyty czytników, potem informacja o przeglądarce, na końcu uwaga o danych „do potwierdzenia” (decyzja PO, D-094).

### 6.6 Werdykt
- 🟡 **Żółta flaga (Znaczący):** autouzupełnianie jest wyłączone przy danych osobowych bez uzasadnienia. Pola nie mają określonego przeznaczenia, nawet jeśli Chrome i tak coś podpowie.

**Komentarz Ally:** „»Dla Twojego bezpieczeństwa« to piękna wymówka. Ale adres do kwiatów to nie tajny szyfr.”

### 6.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest `autocomplete="off"` zamiast wartości z 3.3.

---

## 7. Test 5D: „Telefon na pokrętło”

**Cel:** numer telefonu w polu liczbowym (`type="number"`). Dobra praktyka spoza 1.3.5: przeznaczenie pola jest poprawnie określone przez `autocomplete`, problemem jest sam typ pola.

### 7.1 Wspólne elementy
- Kontekst (obie wersje): „Pani Dostawa potrzebuje numeru dla kuriera.”
- Formularz z 3.3, w tym `autocomplete="tel-national"` w obu wersjach.

### 7.2 Zła wersja (`/demo/05/5d`)
- **Błąd:** pole „Telefon do kuriera” ma `type="number"`.
- Skutki, które tester ma zauważyć:
  - strzałka w górę i w dół zmienia numer o 1,
  - przeglądarka po cichu odrzuca to, co nie jest liczbą, np. spacje w „600 100 200”, i nikt o tym nie informuje,
  - zero na początku numeru może zniknąć (ważne przy numerach zagranicznych),
  - pole ma przyciski do zwiększania i zmniejszania wartości, a czytnik przedstawia je jako pole liczbowe.

🔧 Notatka dla zespołu: zachowanie spacji, „+” i kółka myszy w Chrome sprawdzić w teście PO i opisać tylko to, co się potwierdzi. Nie twierdzić, że „+” jest blokowany (Chrome go przyjmuje).

### 7.3 Dobra wersja (`/demo/05/5d-fixed`)
- Pole „Telefon do kuriera” ma `type="tel"`. Na telefonie nadal pojawia się klawiatura numeryczna (telefoniczna).

### 7.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W DevTools sprawdź atrybuty `type` i `autocomplete` pola „Telefon do kuriera”.
2. **Mysz:**
   1. Wpisz „600 100 200”. Zanotuj, co widać w polu.
   2. Kliknij „Wyślij kwiaty” i sprawdź, czy numer dotarł w całości (komunikat pod przyciskiem pokazuje wysłany numer).
3. **Klawiatura (bez czytnika ekranu):**
   1. Wpisz numer, a potem naciśnij strzałkę w górę. Zanotuj, co stało się z numerem.
4. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem do pola. Zanotuj, jak czytnik je przedstawia.
   2. Wpisz „600 100 200” i aktywuj „Wyślij kwiaty”. Zanotuj, czy w komunikacie numer jest w całości.
5. **Czytnik ekranu: telefon:**
   1. Przejdź do pola i otwórz klawiaturę ekranową. Zanotuj, jak czytnik przedstawia pole i jaka klawiatura ekranowa się pojawia.
   2. Wpisz „600 100 200” i aktywuj „Wyślij kwiaty”. Zanotuj, czy w komunikacie numer jest w całości.

🔧 Notatka dla zespołu: w 5D komunikat sukcesu w obu wersjach dopisuje numer: „Kwiaty w drodze do: [imię], [miasto]. Kurier zadzwoni pod: [telefon].” (pusty numer: „Kurier zadzwoni pod: brak numeru.”). To jedyny test randki 5 z tym dopiskiem, bo bez niego nie widać, że numer się zgubił. Ten sam tekst w obu wersjach (D-006).

### 7.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wejście w pole | czytnik przedstawia pole jako liczbowe. NVDA: „pokrętło edytowalne”. VoiceOver: „element kroczący”. TalkBack: „przycisk przewijany” | „Telefon do kuriera, pole edycji” |
| Strzałka w górę po wpisaniu numeru | numer zwiększa się o 1, np. z 600100200 na 600100201 | nic się nie zmienia, kursor zostaje w tekście |
| Numer ze spacjami | odrzucony albo okrojony, bez żadnego komunikatu | zapisany tak, jak go wpisano |

🔧 Notatka dla zespołu: odczyty pola liczbowego z testów PO (2026-12-07, D-092). Zachowanie w Chrome (Playwright): spacje z „600 100 200” znikają bez komunikatu, po strzałce w górę „0048600100200” zmienia się w „48600100201”.

### 7.6 Werdykt
- 🟡 **Żółta flaga (Znaczący):** `autocomplete` jest poprawny, ale typ pola wprowadza w błąd: pole liczbowe zmienia numer strzałkami, po cichu usuwa spacje i zera na początku, a czytnik przedstawia je jako pokrętło. Numer telefonu powinien mieć `type="tel"`.
- Ramka **„Z życia audytora”** przy werdykcie: **„Kryterium 1.3.5 dotyczy atrybutu autocomplete, a ten jest tu poprawny, jednak jest zastosowany na złym typie pola (type="number") i dlatego dajemy żółtą flagę. Argument o klawiaturze numerycznej na telefonie nas nie przekonuje: wersja poprawiona używa type="tel" i na telefonie nadal pokazuje klawiaturę numeryczną.”**

🔧 Notatka dla zespołu: w ramce `autocomplete`, `type="number"` i `type="tel"` w znacznikach kodu. Wiersz „Klawiatura ekranowa (TalkBack)” usunięty z odczytów obu wersji (D-094).

**Komentarz Ally:** „Numer telefonu to nie liczba do podkręcania. Jedno przypadkowe naciśnięcie strzałki i kurier dzwoni do kogoś zupełnie innego.”

### 7.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest `type="number"` w polu telefonu.
- [ ] Obie wersje: ten sam komunikat sukcesu z numerem.
- [ ] Opisane skutki potwierdzone w Chrome (patrz notatka w 7.2).

---

## 8. Test 5E: „Prawie wszystko”

**Cel:** wartości `autocomplete` poprawne, ale w jednym polu brakuje atrybutu.

### 8.1 Wspólne elementy
- Kontekst (obie wersje): „Pani Dostawa pamięta prawie wszystko.”
- Formularz z 3.3.

### 8.2 Zła wersja (`/demo/05/5e`)
- **Błąd:** pole „Numer mieszkania” nie ma atrybutu `autocomplete`. Pozostałe pola jak w bazie.

### 8.3 Dobra wersja (`/demo/05/5e-fixed`)
- Pole „Numer mieszkania” ma `autocomplete="address-line2"`.

### 8.4 Kroki testera

Ta sama lista na obu stronach.

1. **Narzędzia:**
   1. W DevTools sprawdź atrybut `autocomplete` każdego pola. Zanotuj, czy któregoś brakuje.
2. **Mysz:**
   1. Kliknij pole „Imię” i wybierz zapisany adres. Sprawdź, czy wypełniły się wszystkie pola, także „Numer mieszkania”.
3. **Klawiatura (bez czytnika ekranu):**
   1. To samo klawiaturą.
4. **Czytnik ekranu: komputer:**
   1. Po autouzupełnieniu przejdź Tabem przez pola. Zanotuj, które zostały puste.
5. **Czytnik ekranu: telefon:**
   1. Po autouzupełnieniu przejdź kolejno przez pola. Zanotuj, które zostały puste.

### 8.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po autouzupełnieniu | wszystkie pola wypełnione poza „Numer mieszkania, pole edycji” (puste) | wszystkie pola wypełnione, także „Numer mieszkania, pole edycji, 3” |

### 8.6 Werdykt
- 💬 **Do przegadania (Marginalny):** wartości `autocomplete` są poprawne, ale niekompletne. Jedno pole trzeba wpisać ręcznie.

**Komentarz Ally:** „Pamiętała ulicę, kod i miasto, a zapomniała o mieszkaniu. Kwiaty dojadą pod blok i będą czekać na schodach.”

### 8.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest brak `autocomplete` w polu „Numer mieszkania”.

---

## 9. Test 5F: „Liścik do bukietu” (zielona flaga)

**Cel:** pokazać, że 1.3.5 dotyczy tylko pól z danymi o użytkowniku. Pola, które pytają o coś innego, nie potrzebują `autocomplete`.

**Typ:** pojedyncza wersja (`/demo/05/5f`), czyli wersja do testu, z banerem wersji do testu. Bez wersji poprawionej. Na stronie randki pytanie „Twój werdykt: test 5F” i „Porównaj z Ally”.

### 9.1 Elementy
- `h1`: „Liścik do bukietu”
- Kontekst: „Pani Dostawa pyta jeszcze, co napisać na liściku i jaką wstążkę wybrać.”
- Pola:
  - **„Treść liściku”**: `textarea`, 3 wiersze, bez `autocomplete`,
  - **„Kolor wstążki”**: lista `<select>` (Czerwona · Różowa · Złota · Bez wstążki), bez `autocomplete`.
- Przycisk **„Dodaj liścik”**. Sukces w regionie statusu: „Liścik dodany. Wstążka: [kolor].” Fokus zostaje na przycisku.

### 9.2 Kroki testera

1. **Narzędzia:**
   1. W DevTools sprawdź, czy pola mają atrybut `autocomplete`.
2. **Mysz:**
   1. Zastanów się: czy te pola pytają o dane o Tobie?
3. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez pola i wyślij formularz.
4. **Czytnik ekranu: komputer:**
   1. Przejdź Tabem przez pola. Zanotuj, co ogłasza czytnik.
5. **Czytnik ekranu: telefon:**
   1. Przejdź kolejno przez pola. Zanotuj, co ogłasza czytnik.

### 9.3 Oczekiwany wynik
- „Treść liściku, pole edycji, wielowierszowe”, „Kolor wstążki, lista rozwijana, Czerwona” (nazwy ról zależą od czytnika).
- Przeglądarka nie proponuje danych osobowych.

### 9.4 Werdykt
- ✅ **Zielona flaga:** pola nie zbierają danych o użytkowniku, więc 1.3.5 ich nie dotyczy. Brak `autocomplete` nie jest tu błędem.
- Ramka przy werdykcie: **„1.3.5 dotyczy tylko pól z danymi o osobie, która wypełnia formularz: imienia, adresu, telefonu i podobnych. Treść liściku czy kolor wstążki to nie dane osobowe, więc nie potrzebują atrybutu autocomplete.”**

🔧 Notatka dla zespołu: w porównaniu „Porównaj z Ally” odpowiedzią Ally jest ✅ Zielona flaga. W ramce słowo `autocomplete` w znaczniku kodu.

**Komentarz Ally:** „Nie wszystko trzeba pamiętać. Treść liściku zawsze warto napisać od serca.”

### 9.5 Kryteria akceptacji testu
- [ ] Pola bez `autocomplete`, poprawnie podpisane i zgrupowane jak w bazie.

---

## 10. Do uzupełnienia

- [x] decyzja PO o P-02: przyjęta, 💬 dla 5E (D-090); P-18 (zły typ pola) przyjęta, D-078,
- [ ] odczyty z testów PO dla 5A–5F (D-063), zwłaszcza czy czytniki informują o propozycjach autouzupełniania,
- [ ] dokładna rola pola liczbowego w 5D na każdym czytniku, zachowanie spacji i kółka myszy w Chrome, ewentualna zmiana tytułu 5D,
- [ ] zachowanie Chrome przy `autocomplete="off"` (5C) i przy neutralnych nazwach pól (5A),
- [ ] sekcja `#autouzupelnianie` na stronie „Narzędzia” (nazwy menu do potwierdzenia przez PO): na liście `docs/backlog.md`, decyzja PO z 2026-12-06 (D-078).
