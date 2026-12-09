# Scenariusz: Randka 7, „Nie mówi, co się zmieniło”

Status: **PACZKA D, do akceptacji PO** (nie budować przed decyzją go po pilocie) · Transkrypcje: **niezweryfikowane** (bez „≈”, D-061)
Decyzje: D-011, D-051, D-013, D-016, D-021, D-023, D-029, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-050 · Poprawka wytycznych: P-01 (objęta decyzją D-013)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 7 |
| Adres strony randki | `/dates/07` |
| Tytuł | Nie mówi, co się zmieniło |
| Kandydatka | Pani Wyszukiwarka |
| Kontekst | Pani Wyszukiwarka proponuje wspólne gotowanie |
| Obszar wytycznych | Walidacja dynamiczna i powiadomienie o zmianach |
| KS | 4.1.3 Komunikaty o stanie (AA), 4.1.2 Nazwa, rola, wartość (A). Pomocniczo: 1.3.2 Zrozumiała kolejność (A), 2.4.3 Kolejność fokusu (A), 3.3.1 Identyfikacja błędu (A) |
| Narzędzia | czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome (D-021, D-047) |
| Liczba mikro-scen | 5 testów (7A: 4 etapy; 7B: para; 7C: 3 etapy; 7D: para; 7E: wersja do testu + 2 wersje poprawione) |

**Szczególna cecha tej randki:** jedna kandydatka przechodzi przemianę. Uczymy nie tylko pierwszego audytu, ale też **retestu po poprawce** (D-011).

### Reguła KS dla tej randki (D-013)
- **4.1.3:** informacja o zmianie dociera do czytnika, **a fokus się nie rusza**.
- **4.1.2:** zmiana stanu samej kontrolki (np. „nieprawidłowe”) jest poprawnie zakomunikowana.
- **Fokus przenoszony** na podsumowanie albo potwierdzenie to zarządzanie fokusem (2.4.3), nie 4.1.3.

---

## 2. Treść strony randki (`/dates/07`)

### 2.1 Kandydatka w skrócie
- **Kandydatka:** Pani Wyszukiwarka
- **Kontekst:** wspólne gotowanie
- **Obszar:** Walidacja dynamiczna i powiadomienie o zmianach
- **Kryteria sukcesu:** 4.1.3 Komunikaty o stanie (AA), 4.1.2 Nazwa, rola, wartość (A)

### 2.2 Scena

> Pani Wyszukiwarka uśmiecha się: „A może zamiast restauracji ugotujemy coś razem? Znajdę nam przepis”. Brzmi świetnie. Zaczynasz mówić, na co masz ochotę, a ona przerzuca książki kucharskie: na stole pojawiają się nowe przepisy, inne znikają, połowa menu się zmienia, a ona… nic nie mówi. Nie wiesz nawet, czy coś znalazła.
>
> W końcu prosisz: „Możesz mi mówić, co się dzieje?”. Pani Wyszukiwarka bierze to sobie do serca, aż za bardzo. Od tej chwili komentuje każde Twoje słowo, przerywając w pół zdania: „Pomidor! Nie, pomidory! Pomidorowa! Dwanaście przepisów! Dziewięć! Cztery!”. Przestajesz słyszeć własne myśli.
>
> Prosisz więc: „Spokojniej, proszę”. Ścisza się, a potem czasem coś powie, czasem nie. Nie wiadomo, czy jeszcze szuka, czy już zapomniała o pytaniu.
>
> Dopiero za czwartym razem wychodzi jej idealnie: czeka, aż skończysz mówić, i mówi raz, spokojnie: „Mamy cztery przepisy”.

**Ally:** „Na początku nie mówiła nic, potem mówiła wszystko. Dobra komunikacja leży pośrodku, i jak widać, da się jej nauczyć”.

### 2.3 A w formularzu to znaczy…

Gdy formularz coś zmienia na stronie (pokazuje wyniki wyszukiwania, dodaje pole, wyświetla błąd albo potwierdzenie), użytkownik czytnika ekranu musi się o tym dowiedzieć. Jeśli fokus zostaje na miejscu, informację przekazuje komunikat o stanie (4.1.3): spokojnie, raz i we właściwym momencie. Jeśli zmiana jest na tyle ważna, że przenosimy fokus, musi trafić we właściwe miejsce. Zmiana stanu samej kontrolki, np. „pole nieprawidłowe”, musi być zapisana w kodzie (4.1.2). Za mało komunikatów to cisza, za dużo to hałas, a jedno i drugie przeszkadza.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 7A: Co ugotujemy?” (tak samo 7B–7E). Pytanie: „Twój werdykt: test 7B”, a w testach etapowych osobne pytanie przy każdym złym etapie: „Twój werdykt: test 7A, Etap 2, Megafon” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty, pod „Werdykt swatki Ally”) |
|---|---|---|---|---|
| 7A | Co ugotujemy? | Wyszukiwanie przepisu w czterech etapach przemiany Pani Wyszukiwarki. | „Wersja do testu: Etap 1, Milczy” `/demo/07/7a-1` · „Wersja do testu: Etap 2, Megafon” `/demo/07/7a-2` · „Wersja do testu: Etap 3, Roztargniona” `/demo/07/7a-3` | `/demo/07/7a-fixed` (etap 4) |
| 7B | Masz jakieś alergie? | Pole, które pojawia się po wyborze opcji. | `/demo/07/7b` | `/demo/07/7b-fixed` |
| 7C | Gdzie wysłać listę zakupów? | Komunikat o błędzie: cichy, natrętny i w sam raz. | „Wersja do testu: Etap 1, Milczy” `/demo/07/7c-1` · „Wersja do testu: Etap 2, Megafon” `/demo/07/7c-2` | `/demo/07/7c-fixed` (etap 3) |
| 7D | Umówmy się | Podsumowanie błędów po wysłaniu formularza. | `/demo/07/7d` | `/demo/07/7d-fixed` |
| 7E | Umówione! | Komunikat sukcesu: zgubiony i dwa dobre sposoby. | `/demo/07/7e` | „Wersja poprawiona: fokus” `/demo/07/7e-fixed-focus` · „Wersja poprawiona: komunikat” `/demo/07/7e-fixed-status` |

🔧 Notatka dla zespołu: w 7E są dwie wersje poprawione, więc na końcu karty stoją dwa linki z dopiskiem po dwukropku (ikona zaznaczenia w kółku przy obu).

### 2.5 Jak sprawdzić? (kroki na stronie randki)

**Narzędzia:** czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048).

Na podstawie wytycznych, sekcja „Walidacja dynamiczna i powiadomienie o zmianach”:

1. **Znajdź zmiany wywołane przez formularz:** pola warunkowe, wyniki pojawiające się podczas pisania, komunikaty walidacji po wyjściu z pola, podsumowania błędów, potwierdzenia.
2. **Czytnik ekranu (NVDA, VoiceOver, TalkBack):**
   1. Wybierz opcję, która pokazuje dodatkowe pola. Pojawienie się nowych pól musi zostać ogłoszone.
   2. Opuść pole, żeby uruchomić walidację. Komunikat o błędzie musi zostać odczytany.
   3. Wpisz tekst w pole wyszukiwania na żywo. Liczba wyników musi zostać ogłoszona, ale nie przy każdej literze.
3. **Regiony komunikatów:** w DevTools sprawdź kontenery zmieniającej się treści. Powinny mieć `role="status"` lub `aria-live="polite"`, a `role="alert"` tylko przy pilnych sprawach. **Region musi istnieć na stronie, zanim pojawi się w nim treść.**
4. **Zarządzanie fokusem:** gdy pojawia się nowa, istotna sekcja, fokus przechodzi do niej albo jej pojawienie się jest ogłaszane.
5. **Podsumowanie błędów:** jeśli po wysłaniu formularza z błędami pojawia się podsumowanie z linkami do pól z błędami, fokus trafia na podsumowanie, a każdy błąd jest powiązany z polem (`aria-describedby`).
6. **Sukces:** po wysłaniu poprawnego formularza potwierdzenie jest ogłaszane (`role="status"`) albo fokus trafia na komunikat.
7. **Retest po poprawce:** jeśli wcześniej zgłoszono „brak komunikatów”, sprawdź, czy poprawka nie zrobiła z formularza megafonu.

Ramka „Z życia audytora” pod krokami (D-091, teksty zaakceptowane przez PO 2026-12-09):

> Zamiast ogłaszać nowe pole, formularz może też przenieść na nie fokus. Zmianą, o której trzeba poinformować, jest też przejście do kolejnego kroku w formularzu wieloetapowym (np. „Krok 2 z 3”). To też może działać dobrze, ale trzeba je sprawdzić z czytnikiem ekranu i klawiaturą.
>
> Regiony komunikatów spotkasz w dwóch zapisach, które można stosować wymiennie, z jedną różnicą: `role="status"` działa jak `aria-live="polite"`, a `role="alert"` jak `aria-live="assertive"`, ale role same ustawiają `aria-atomic="true"`, więc czytnik odczytuje cały komunikat, a nie tylko zmieniony fragment. Przy samym `aria-live` trzeba dopisać `aria-atomic="true"` w kodzie.

🔧 Notatka dla zespołu: kroki 1, 2.1 i 5 oraz ramka według D-091 (decyzje PO 2026-12-09); krok 3 bez zmian. Pozostała część scenariusza czeka na aktualizację do obowiązujących zasad.

**Reguła do zapamiętania:** fokus zostaje → 4.1.3. Zmienia się stan kontrolki → 4.1.2. Fokus się przenosi → zarządzanie fokusem.

### 2.6 Werdykt Ally (ogólny, dla obszaru)

- 🚩 **Czerwona flaga:** zmiany treści wywołane przez formularz nie docierają do technologii wspomagających albo fokus jest przenoszony nieprawidłowo. Komunikaty walidacji nie są odczytywane albo są odczytywane tak, że walidacja jest niezrozumiała.
- 🟡 **Żółta flaga:** komunikaty są odczytywane zbyt często albo w niewłaściwy sposób. Walidacja dociera tylko częściowo albo fokus w trakcie walidacji nie jest dobrze obsłużony.
- 💬 **Do przegadania:** są drobne problemy z komunikatami potwierdzającymi, ale całość jest jasna i dostępna.

**Reguła raportu (D-023):** gdy krytyczność zależy od platformy, w raporcie zgłaszamy najwyższą i podajemy platformę.

### 2.7 Ramka „Z życia audytora” (przy etapie 2 testu 7A)

🔧 Notatka dla zespołu: ramka stoi w sekcji „Werdykt swatki Ally” karty 7A, przy werdykcie etapu 2 (pole `link` ramki wskazuje `/demo/07/7a-2`).

> To typowy efekt poprawki po audycie. Zgłoszenie „brak komunikatów o wynikach” bywa naprawiane tak, że strona ogłasza wszystko, natychmiast i z przerywaniem. Przy reteście sprawdzaj nie tylko, czy komunikat jest, ale też czy nie przeszkadza.

### 2.8 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 4.1.3 Komunikaty o stanie (AA):** https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- **KS 4.1.2 Nazwa, rola, wartość (A):** https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
- **Techniki:**
  - ARIA22: `role="status"` dla komunikatów o stanie
  - ARIA19: `role="alert"` lub regiony live do identyfikacji błędów
  - z wytycznych: wykorzystanie API dostępności technologii do udostępnienia nazw i powiadomień; komponenty zbudowane w technologii obsługującej powiadomienia o zmianach
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
Jak w randce 6 (`docs/scenarios/date-06.md`, 3.1), z numerem 7:
- tytuł strony: „Test 7B: Masz jakieś alergie? · Wersja do testu · Randka w ciemno z formularzem” (na wersji poprawionej „… · Wersja poprawiona · …”),
- okruszki „Randka 7 › Test 7B”, link „Wróć do randki 7” przed formularzem (D-042),
- banery wersji do testu i wersji poprawionej (D-037), informacja „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”,
- zwinięte „Co sprawdzić” (ta sama lista na wszystkich wersjach i etapach testu, D-044) i „Co mówi czytnik ekranu” z odczytem tylko tej wersji lub etapu (D-036),
- na dole, tylko na wersji do testu, najpierw „Wróć do randki i oceń kandydatkę” (D-042, D-060), pod nim „Zobacz wersję poprawioną” / „Zobacz wersję do testu” (D-040).

**7E (dwie wersje poprawione):** na dole wersji do testu dwa linki: „Zobacz wersję poprawioną: fokus” i „Zobacz wersję poprawioną: komunikat”. Obie wersje poprawione mają „Zobacz wersję do testu” (do `/demo/07/7e`).

### 3.2 Strony etapów (7A, 7C, D-050)
- **Tytuł strony:** „Test 7A: Co ugotujemy? · Wersja do testu: Etap 2, Megafon · Randka w ciemno z formularzem”. Końcowy, dobry etap: „Test 7A: Co ugotujemy? · Wersja poprawiona · Randka w ciemno z formularzem”.
- **Okruszki:** „Randka 7 › Test 7A, Etap 2” („Randka 7” to link).
- **Baner:** zwykły baner wersji do testu (etapy złe) albo wersji poprawionej (etap końcowy), bez nazw roboczych i bez opisu błędu.
- **Linia etapu** pod banerem, zwykły tekst: „Etap 2 z 4: Megafon” (7A: Milczy, Megafon, Roztargniona, Idealnie; 7C: „Etap N z 3”: Milczy, Megafon, Idealnie).
- **Na dole złego etapu**, w tej kolejności (D-060):
  1. „Wróć do randki i oceń kandydatkę”, prowadzi do grupy „Twój werdykt: test 7A, Etap N, Nazwa” tego etapu,
  2. link do kolejnego etapu z prośbą do Pani Wyszukiwarki (ikona lupy, gdy prowadzi do złego etapu, ikona zaznaczenia w kółku, gdy prowadzi do etapu końcowego):
     - 7A: etap 1 → 2 „Poproś, żeby mówiła, co się dzieje”, etap 2 → 3 „Poproś, żeby się uspokoiła”, etap 3 → 4 „Daj jej jeszcze jedną szansę”,
     - 7C: etap 1 → 2 „Poproś, żeby mówiła, co się dzieje”, etap 2 → 3 „Poproś, żeby się uspokoiła”,
  3. „Zobacz wersję poprawioną” (do etapu końcowego), **tylko gdy kolejny etap nie jest już etapem końcowym** (inaczej dwa linki prowadziłyby w to samo miejsce).
- **Na dole etapu końcowego:** „Zobacz wersję do testu” (ikona lupy), prowadzi do etapu 1. Bez linku dalej i bez drugiego linku powrotu.

---

## 4. Wspólne dane dla dem (treść)

### 4.1 Przepisy (7A), 30 pozycji

Dokładnie **4** przepisy zawierają ciąg „pomidor” (wielkość liter bez znaczenia):

1. Zupa pomidorowa
2. Makaron z pomidorami i bazylią
3. Sałatka z pomidorów i mozzarelli
4. Pomidory faszerowane kaszą

Pozostałe 26 (bez ciągu „pomidor”):
Pierogi ruskie · Placki ziemniaczane · Bigos domowy · Żurek na zakwasie · Gołąbki w sosie grzybowym · Kotlet schabowy z ziemniakami · Naleśniki z serem · Racuchy z jabłkami · Leczo z cukinią · Risotto z grzybami · Curry z ciecierzycą · Pad thai z tofu · Tortilla z warzywami · Zupa krem z dyni · Rosół z makaronem · Kluski śląskie · Kopytka z masłem · Szakszuka · Spaghetti carbonara · Pizza margherita · Ciasto drożdżowe ze śliwkami · Sernik na zimno · Szarlotka babci · Owsianka z malinami · Chłodnik litewski · Sushi domowe

> 🔧 Notatka dla zespołu: „Szakszuka” i „Pizza margherita” zawierają pomidory w składzie, ale nie w nazwie. Wyszukiwanie przeszukuje tylko nazwy, więc się nie liczą.

### 4.2 Odmiana liczebników (wszystkie komunikaty 7A)
- 1 → „1 przepis”
- 2–4, 22–24, 32–34… (bez 12–14) → „N przepisy”
- pozostałe (0, 5–21, 25–31…) → „N przepisów”

### 4.3 Dane do formularzy 7D i 7E
- Terminy (radio, grupa „Kiedy?”): Piątek, 19:00 · Sobota, 18:00 · Niedziela, 13:00
- Dane wypełnione w 7E: imię „Ola”, termin „Sobota, 18:00”, e-mail `ola.test@example.com`

---

## 5. Test 7A: „Co ugotujemy?”, cztery etapy jednej randki

**Cel:** pokazać trzy sposoby na zepsucie komunikatu o wynikach i jeden dobry.

### 5.1 Wspólne elementy (wszystkie etapy)
- Nagłówek `h1`: „Co ugotujemy?”
- Kontekst etapu (pod `h1`), patrz tabela 5.2.
- Pole wyszukiwania: etykieta **„Szukaj przepisu”**, `type="search"`.
- Pod polem lista `ul` z przepisami z tabeli 4.1, filtrowana na żywo przy każdej zmianie wartości pola (porównanie bez względu na wielkość liter, z polskimi znakami).
- Przy pustym polu widać wszystkie 30 przepisów.

🔧 Notatka dla zespołu: wcześniejsza wersja bez JS (przycisk „Szukaj” i wysyłka GET) została usunięta, bo JavaScript jest dozwolony (D-029), a dodatkowy przycisk zmieniałby badane zachowanie.

### 5.2 Etapy

| Etap | URL | Kontekst | Zachowanie komunikatu | Werdykt |
|---|---|---|---|---|
| 1. Milczy | `/demo/07/7a-1` | „Pani Wyszukiwarka szuka w milczeniu.” | **brak** regionu komunikatów. Lista się zmienia, czytnik nie dostaje żadnej informacji | 🚩 Czerwona flaga |
| 2. Megafon | `/demo/07/7a-2` | „Po prośbie, żeby mówiła, co się dzieje.” | region `aria-live="assertive"` obecny od początku. Treść aktualizowana **przy każdym** zdarzeniu `input`, bez opóźnienia: „N przepisów” | 🟡 Żółta flaga |
| 3. Roztargniona | `/demo/07/7a-3` | „Po prośbie, żeby się uspokoiła.” | element z `role="status"` **tworzony i wstawiany do strony dopiero przy pierwszej zmianie** (wcześniej go nie ma), a kolejne aktualizacje podmieniają go na nowy element. Komunikat z opóźnieniem jak w etapie 4 | 🟡 Żółta flaga |
| 4. Idealnie | `/demo/07/7a-fixed` | „Za czwartym razem: czeka, aż skończysz.” | region `role="status"` **obecny od załadowania strony**, pusty. Komunikat ok. **500 ms po ostatnim znaku** | ✅ Zielona flaga |

### 5.3 Komunikaty (etapy 3 i 4)
- wyniki: „Znaleźliśmy N przepisów” (odmiana wg 4.2), np. „Znaleźliśmy 4 przepisy”,
- zero wyników: „Nie mamy przepisu na: [zapytanie]”,
- po wyczyszczeniu pola: „Pokazujemy wszystkie przepisy (30)”.

🔧 Notatka dla zespołu: **etap 4, uwaga techniczna:** VoiceOver bywa „głuchy” na ten sam tekst wstawiony drugi raz. Przy każdej aktualizacji najpierw wyczyść region, a po krótkiej chwili (ok. 100 ms) wstaw nowy tekst.

### 5.4 Kroki testera

Ta sama lista na wszystkich czterech etapach.

1. **Mysz:**
   1. Kliknij pole „Szukaj przepisu” i wpisz „pomidor”. Zanotuj, co zmienia się na stronie.
   2. Wymaż wpis i wpisz „xyz”.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola „Szukaj przepisu” i wpisz powoli „pomidor”.
   2. Wymaż i wpisz „xyz”. Zanotuj, czy fokus cały czas zostaje w polu.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź Tabem do pola i wpisz powoli „pomidor”. Zanotuj, co słychać i kiedy. Wymaż i wpisz „xyz”.
   2. **VoiceOver:** przejdź Tabem do pola i wpisz powoli „pomidor”. Zanotuj, co słychać i kiedy. Wymaż i wpisz „xyz”.
   3. **TalkBack:** stuknij dwukrotnie w pole, wpisuj „pomidor” na klawiaturze ekranowej i nie zamykaj jej. Zanotuj, czy komunikaty nie zagłuszają echa klawiatury.
   4. Kontrola komunikatu powtórzonego: wpisz „pomidor”, wymaż ostatnią literę i wpisz ją ponownie. Zanotuj, czy komunikat pada znowu.

### 5.5 Oczekiwany wynik

Każda strona etapu pokazuje tylko swój wiersz.

| Etap | Co słychać |
|---|---|
| 1. Milczy | tylko echo wpisywanych liter |
| 2. Megafon | „p… 21 przepisów… o… 9 przepisów… m… 4 przepisy…”. Komunikaty przerywają echo liter |
| 3. Roztargniona | niestabilnie: część zestawów odczyta pierwszy komunikat, część nie. **To właśnie pokazujemy.** |
| 4. Idealnie | echo liter, a po przerwie „Znaleźliśmy 4 przepisy”. Dla „xyz”: „Nie mamy przepisu na: xyz” |

> 🔧 Notatka dla zespołu: liczby w etapie 2 są przykładowe, a dokładne zależą od listy. Nie wpisuj ich w transkrypcję przed pomiarem. Żaden wiersz nie jest przypisany do jednej platformy.

### 5.6 Werdykt (osobny dla każdego złego etapu)
- **Etap 1, Milczy:** 🚩 **Czerwona flaga.**
  **Komentarz Ally:** „Szukała w milczeniu, a Ty nie wiesz nawet, czy coś znalazła. Przy wspólnym gotowaniu to prosta droga do przypalonego obiadu.”
- **Etap 2, Megafon:** 🟡 **Żółta flaga.** Przy tym werdykcie ramka „Z życia audytora” (2.7).
  **Komentarz Ally:** „Prośba była o informację, a nie o relację na żywo z każdej sekundy.”
- **Etap 3, Roztargniona:** 🟡 **Żółta flaga.**
  **Komentarz Ally:** „Czasem powie, czasem nie. Na kimś takim trudno polegać, nawet przy krojeniu cebuli.”
- Etap 4 to wersja poprawiona (✅ Zielona flaga), bez pytania „Twój werdykt”.

🔧 Notatka dla zespołu: werdykty etapów nie mają jeszcze zdania uzasadnienia. Do uzupełnienia przez PO (sekcja 10).

### 5.7 Kryteria akceptacji testu
- [ ] Wszystkie 4 etapy mają identyczne pole, listę i filtrowanie. Różni się tylko komunikat.
- [ ] Etap 1 nie ma żadnego regionu live.
- [ ] Etap 3 tworzy region dopiero w momencie zmiany.
- [ ] Etap 4: region istnieje od początku, komunikat pojawia się po przerwie w pisaniu i powtarza się przy tym samym wyniku.
- [ ] Odmiana liczebników zgodna z 4.2.
- [ ] Linki „Poproś, żeby…” i „Daj jej jeszcze jedną szansę” prowadzą do kolejnych etapów (3.2).

---

## 6. Test 7B: „Masz jakieś alergie?”

**Cel:** pokazać pole warunkowe, o którym czytnik się nie dowiaduje. **KS:** 4.1.3 (+ 1.3.2 w złej wersji).

### 6.1 Wspólne elementy
- Nagłówek `h1`: „Masz jakieś alergie?”
- Kontekst: „Zanim ugotujecie coś razem, Pani Wyszukiwarka pyta o alergie.”
- Formularz (wysyłka przechwytywana w JS):
  - `fieldset` z `legend` **„Masz jakieś alergie pokarmowe?”**, opcje radio: **Nie** (domyślnie zaznaczona), **Tak**,
  - pole warunkowe (widoczne tylko po wyborze „Tak”): etykieta **„Na co masz alergię?”**, pole tekstowe, `required`,
  - przycisk **„Gotujemy!”**.
- Wybór „Nie” po „Tak” usuwa pole warunkowe.
- Po wysłaniu (obie wersje identycznie): jeśli „Tak” i puste pole, działa natywna walidacja przeglądarki (`required`). W przeciwnym razie region statusu pod przyciskiem (obecny od początku) pokazuje: „Zapisane. Gotujemy bez: [wpis]” albo „Zapisane. Gotujemy bez ograniczeń.” Fokus zostaje na przycisku.

### 6.2 Zła wersja (`/demo/07/7b`)
- **Błąd:**
  - pole warunkowe jest w kodzie (DOM) **na końcu formularza, za przyciskiem „Gotujemy!”**, a wizualnie wyświetla się pod pytaniem (np. przez CSS `order` w kontenerze flex lub grid),
  - **brak komunikatu** o pojawieniu się pola,
  - opcja „Tak” **bez** opisu „Zapytamy, na co”.
- Kolejność Tab: „Tak” → „Gotujemy!” → „Na co masz alergię?”.

### 6.3 Dobra wersja (`/demo/07/7b-fixed`)
- Pole warunkowe jest w DOM **zaraz po grupie**, przed przyciskiem.
- Opcja „Tak” ma opis powiązany przez `aria-describedby`: **„Zapytamy, na co.”**
- Po wyborze „Tak” region statusu (obecny od początku) ogłasza: **„Dodano pole: Na co masz alergię?”**. Po wyborze „Nie”: **„Usunięto pole: Na co masz alergię?”**
- Fokus **zostaje** na opcji radio.

### 6.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Kliknij „Tak”. Zanotuj, co zmieniło się na stronie i gdzie pojawiło się nowe pole.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do grupy i wybierz strzałką „Tak”.
   2. Naciśnij Tab. Zanotuj, dokąd trafia fokus.
3. **Czytnik ekranu:**
   1. **NVDA:** wybierz strzałką „Tak” i posłuchaj. Naciśnij Tab i zanotuj, co słychać.
   2. **VoiceOver:** wybierz strzałką „Tak” i posłuchaj. Naciśnij Tab i zanotuj, co słychać.
   3. **TalkBack:** przesuń palcem do „Tak”, stuknij dwukrotnie, a potem przesuń w prawo. Zanotuj, jaki element jest następny.

### 6.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wybór „Tak” | brak informacji o nowym polu | „Tak, przycisk opcji, zaznaczony, 2 z 2. Zapytamy, na co.”, potem komunikat „Dodano pole: Na co masz alergię?” |
| Tab po „Tak” | „Gotujemy!, przycisk”. Pole o alergii jest „za plecami” | „Na co masz alergię?, pole edycji, wymagane” |
| TalkBack: przesunięcie w prawo po „Tak” | następny element to przycisk, a pole pojawia się dopiero za nim | następny element to pole „Na co masz alergię?” |

> 🔧 Notatka dla zespołu: platforma wiersza „TalkBack: przesunięcie w prawo po „Tak”” → Android. Pozostałe bez platformy.

### 6.6 Werdykt
- 🚩 **Czerwona flaga:** wymagane pole jest praktycznie niewidoczne dla czytnika, więc formularza nie da się zrozumiale wypełnić.

**Komentarz Ally:** „O orzechy w deserze pyta się przed gotowaniem. Tu pytanie było, tylko schowane za drzwiami.”

### 6.7 Kryteria akceptacji testu
- [ ] W złej wersji pole jest za przyciskiem w DOM, a wizualnie pod pytaniem.
- [ ] Dobra wersja ogłasza dodanie i usunięcie pola bez ruszania fokusa.
- [ ] Poza tym obie wersje są identyczne.

---

## 7. Test 7C: „Gdzie wysłać listę zakupów?”, trzy etapy

**Cel:** pokazać komunikat o błędzie: cichy, natrętny i dobry. **KS:** 4.1.2 (stan „nieprawidłowe”) + 4.1.3 (komunikat bez ruszania fokusa).

### 7.1 Wspólne elementy
- Nagłówek `h1`: „Gdzie wysłać listę zakupów?”
- Kontekst: „Pani Wyszukiwarka chce wysłać Ci listę zakupów przed gotowaniem.”
- Formularz z `novalidate` (walidacja tylko nasza, bez dymków przeglądarki):
  - **„Twój e-mail (wyślę listę zakupów)”**: `type="email"`, `autocomplete="email"`,
  - **„Twój telefon (gdybym się spóźniła)”**: `type="tel"`, `autocomplete="tel"`, bez walidacji,
  - przycisk **„Wyślij mi listę”**.
- Reguła poprawności e-maila: zawiera znak „@”. Tekst błędu: **„Adres musi zawierać znak @, np. ola@example.com”**.
- Po poprawieniu (gdy wartość staje się poprawna) błąd znika we wszystkich etapach.
- „Wyślij mi listę” z poprawnym e-mailem: region statusu „Lista zakupów poleci na: [e-mail]”. W każdym etapie identycznie, to nie jest przedmiot testu.

### 7.2 Etapy

| Etap | URL | Zachowanie | Werdykt |
|---|---|---|---|
| 1. Milczy | `/demo/07/7c-1` | po wyjściu z pola e-mail (blur) pod polem pojawia się czerwony tekst błędu **z ikoną ostrzeżenia**, ale **niepowiązany** z polem (bez `aria-describedby`), **bez** `aria-invalid` i **bez** komunikatu dla czytnika | 🚩 Czerwona flaga |
| 2. Megafon | `/demo/07/7c-2` | od pierwszego znaku, przy **każdym** zdarzeniu `input`, gdy wartość jest niepoprawna: tekst błędu w elemencie `role="alert"` aktualizowany za każdym razem (ogłaszany przy każdej literze). Pole ma `aria-invalid` i `aria-describedby`, tak jak w etapie 3 | 🟡 Żółta flaga |
| 3. Idealnie | `/demo/07/7c-fixed` | błąd dopiero po wyjściu z pola (blur): pole dostaje `aria-invalid="true"` i `aria-describedby` wskazujące tekst błędu. Region statusu (obecny od początku) ogłasza krótko: **„E-mail: brakuje znaku @”** | ✅ Zielona flaga |

### 7.3 Kroki testera

Ta sama lista na wszystkich trzech etapach.

1. **Mysz:**
   1. Kliknij pole e-mail, wpisz „ola” i kliknij pole telefonu.
   2. Zanotuj, co pojawia się przy polu e-mail i kiedy.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola e-mail i wpisz „ola”.
   2. Naciśnij Tab (przejście do telefonu), a potem Shift+Tab z powrotem. Zanotuj, co widać przy polu e-mail.
3. **Czytnik ekranu:**
   1. **NVDA:** wpisz „ola” w polu e-mail i posłuchaj przy każdej literze. Naciśnij Tab, a potem Shift+Tab. Zanotuj, czy czytnik informuje o błędzie i kiedy.
   2. **VoiceOver:** wpisz „ola” w polu e-mail i posłuchaj przy każdej literze. Naciśnij Tab, a potem Shift+Tab. Zanotuj, czy VoiceOver informuje o błędzie i kiedy.
   3. **TalkBack:** wpisz „ola” na klawiaturze ekranowej, zamknij ją, przesuń palcem do pola telefonu, a potem z powrotem do e-maila. Zanotuj, czy TalkBack informuje o błędzie.

### 7.4 Oczekiwany wynik

Każda strona etapu pokazuje tylko swój wiersz.

| Etap | Co słychać |
|---|---|
| 1. Milczy | po powrocie „Twój e-mail (wyślę listę zakupów), pole edycji, ola”, bez informacji o błędzie |
| 2. Megafon | już po „o” „Adres musi zawierać znak @…” i tak przy każdej literze |
| 3. Idealnie | po Tab „E-mail: brakuje znaku @”. Po powrocie „Twój e-mail (wyślę listę zakupów), pole edycji, nieprawidłowe, ola. Adres musi zawierać znak @, np. ola@example.com” |

### 7.5 Werdykt (osobny dla każdego złego etapu)
- **Etap 1, Milczy:** 🚩 **Czerwona flaga.**
  **Komentarz Ally:** „Pokazała problem tylko tym, którzy akurat patrzyli we właściwą stronę.”
- **Etap 2, Megafon:** 🟡 **Żółta flaga.**
  **Komentarz Ally:** „Poprawianie w połowie każdego słowa to nie troska, to presja.”
- Etap 3 to wersja poprawiona (✅ Zielona flaga), bez pytania „Twój werdykt”.

🔧 Notatka dla zespołu: werdykty etapów nie mają jeszcze zdania uzasadnienia. Do uzupełnienia przez PO (sekcja 10).

### 7.6 Kryteria akceptacji testu
- [ ] Wszystkie etapy mają identyczne pola, teksty i regułę walidacji.
- [ ] Etap 1: błąd jest widoczny (tekst + ikona), ale niedostępny programowo.
- [ ] Etap 2: ogłasza przy każdej literze.
- [ ] Etap 3: `aria-invalid` i `aria-describedby` dopiero po blur, komunikat bez ruszania fokusa, błąd znika po poprawie.

---

## 8. Test 7D: „Umówmy się”

**Cel:** pokazać zarządzanie fokusem przy wysyłaniu formularza z błędami. **KS:** 4.1.2 (wg wytycznych), 3.3.1, 2.4.3.

> 🔧 Notatka dla zespołu: **zmiana względem wersji z czatu:** dla zasady „jeden błąd na demo” obie wersje mają **tę samą treść podsumowania i te same błędy przy polach**. Różnica jest wyłącznie w tym, czy fokus trafia na podsumowanie (i czy jest ono ogłaszane). Treść „Coś jest nie tak” to temat randki 8.

### 8.1 Wspólne elementy
- Nagłówek `h1`: „Umówmy się na gotowanie”
- Kontekst: „Pani Wyszukiwarka chce ustalić szczegóły.”
- Formularz z `novalidate`:
  - **„Twoje imię”**: pole tekstowe, `autocomplete="given-name"`, wymagane,
  - `fieldset` z `legend` **„Kiedy?”**: radio z terminami z 4.3, wymagane (żaden domyślnie niezaznaczony),
  - **„Twój e-mail”**: `type="email"`, wymagane,
  - przycisk **„Umówmy się”**.
- Po wysłaniu z błędami (obie wersje):
  - nad formularzem pojawia się podsumowanie z nagłówkiem `h2` **„Brakuje jeszcze 3 rzeczy”** (odmiana: „jednej rzeczy” / „2 rzeczy” / „3 rzeczy”) i listą linków:
    - „Twoje imię: jak się do Ciebie zwracać?” → pole imienia,
    - „Kiedy?: wybierz termin” → pierwsza opcja radio,
    - „Twój e-mail: gdzie wysłać listę zakupów?” → pole e-mail,
  - przy każdym polu z błędem: ten sam tekst błędu, `aria-invalid="true"`, `aria-describedby`.
- Aktywacja linku w podsumowaniu przenosi fokus do pola.
- Poprawne wysłanie: region statusu „Umówione!” (szczegóły sukcesu to test 7E).

### 8.2 Zła wersja (`/demo/07/7d`)
- **Błąd:** po wysłaniu z błędami **fokus zostaje na przycisku**, a podsumowanie **nie jest ogłaszane** (brak regionu live i brak przeniesienia fokusa).

### 8.3 Dobra wersja (`/demo/07/7d-fixed`)
- Po wysłaniu z błędami **fokus przechodzi na kontener podsumowania** (`tabindex="-1"`, z nagłówkiem w środku). Czytnik odczytuje nagłówek i listę.

### 8.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Bez wypełniania kliknij „Umówmy się”. Zanotuj, co pojawiło się na stronie.
   2. Kliknij pierwszy link w podsumowaniu i zanotuj, dokąd prowadzi.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do „Umówmy się” i naciśnij Enter. Zanotuj, gdzie jest fokus.
   2. Dojdź do pierwszego linku w podsumowaniu i naciśnij Enter. Zanotuj, gdzie jest fokus.
3. **Czytnik ekranu:**
   1. **NVDA:** bez wypełniania naciśnij „Umówmy się”. Zanotuj, co słychać i gdzie jest fokus. Potem aktywuj pierwszy link w podsumowaniu.
   2. **VoiceOver:** bez wypełniania naciśnij „Umówmy się”. Zanotuj, co słychać i gdzie jest kursor VoiceOver. Potem aktywuj pierwszy link w podsumowaniu.
   3. **TalkBack:** stuknij dwukrotnie „Umówmy się” i zanotuj, co słychać i gdzie jest fokus TalkBack.

### 8.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po „Umówmy się” | cisza po naciśnięciu. Fokus na „Umówmy się, przycisk” | „Brakuje jeszcze 3 rzeczy, nagłówek poziom 2. Lista, 3 elementy. Twoje imię: jak się do Ciebie zwracać?, link…” |
| Po pierwszym linku w podsumowaniu | „Twoje imię, pole edycji, wymagane, nieprawidłowe. Twoje imię: jak się do Ciebie zwracać?” | „Twoje imię, pole edycji, wymagane, nieprawidłowe. Twoje imię: jak się do Ciebie zwracać?” |

### 8.6 Werdykt
- 🚩 **Czerwona flaga:** użytkownik czytnika nie dowiaduje się, że formularz nie został wysłany ani co poprawić.

**Komentarz Ally:** „Odmowa bez słowa zostawia z pytaniem, co poszło nie tak. Tu nawet nie wiadomo, że coś poszło nie tak.”

### 8.7 Kryteria akceptacji testu
- [ ] Obie wersje mają identyczne podsumowanie i błędy przy polach.
- [ ] Różnica tylko w fokusie (zła: zostaje na przycisku, dobra: przechodzi na podsumowanie).
- [ ] Linki w podsumowaniu przenoszą fokus do pól (w grupie radio na pierwszą opcję).

---

## 9. Test 7E: „Umówione!”

**Cel:** pokazać, że sukces też trzeba ogłosić, i pokazać **granicę między 4.1.3 a zarządzaniem fokusem** na jednym przykładzie (D-013).

### 9.1 Wspólne elementy
- Nagłówek `h1`: „Umówione?”
- Kontekst: „Wszystko wypełnione. Zostało tylko kliknąć.”
- Formularz jak w 7D, **wstępnie wypełniony** danymi z 4.3 (bez błędów), przycisk „Umówmy się”.
- Tekst sukcesu: **„Umówione! Sobota, 18:00. Listę zakupów wyślę na ola.test@example.com”** (termin i e-mail z formularza).

### 9.2 Wersje

| Wersja | URL | Zachowanie po „Umówmy się” | KS | Werdykt |
|---|---|---|---|---|
| Zła | `/demo/07/7e` | formularz **znika** (usunięty z DOM), w jego miejscu zwykły akapit z tekstem sukcesu. Fokus „ginie” razem z przyciskiem. Brak komunikatu | — | 🟡 Żółta flaga |
| Dobra: fokus | `/demo/07/7e-fixed-focus` | formularz znika, w jego miejscu nagłówek `h2` z tekstem sukcesu (`tabindex="-1"`), a **fokus przechodzi na nagłówek** | zarządzanie fokusem (2.4.3) | ✅ Zielona flaga |
| Dobra: komunikat | `/demo/07/7e-fixed-status` | formularz **zostaje**, a region statusu pod przyciskiem (obecny od początku) ogłasza tekst sukcesu. **Fokus zostaje na przycisku** | **4.1.3** | ✅ Zielona flaga |

### 9.3 Kroki testera

Ta sama lista na wszystkich trzech stronach.

1. **Mysz:**
   1. Kliknij „Umówmy się”. Zanotuj, co zmieniło się na stronie.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do „Umówmy się” i naciśnij Enter. Zanotuj, gdzie jest fokus.
   2. Naciśnij Tab i zanotuj, dokąd prowadzi.
3. **Czytnik ekranu:**
   1. **NVDA:** naciśnij „Umówmy się”. Zanotuj, co słychać i gdzie jest fokus. Naciśnij Tab i zanotuj, dokąd prowadzi.
   2. **VoiceOver:** naciśnij „Umówmy się”. Zanotuj, co słychać i gdzie jest kursor VoiceOver. Naciśnij Tab i zanotuj, dokąd prowadzi.
   3. **TalkBack:** stuknij dwukrotnie „Umówmy się” i przesuń palcem w prawo. Zanotuj, co słychać i gdzie jest fokus TalkBack.

### 9.4 Oczekiwany wynik

Każda strona pokazuje tylko swój wiersz.

| Wersja | Co słychać |
|---|---|
| Zła | cisza albo odczyt od początku strony. Kolejny Tab prowadzi w nieprzewidywalne miejsce, zależnie od zestawu |
| Dobra: fokus | „Umówione! Sobota, 18:00…, nagłówek poziom 2” |
| Dobra: komunikat | „Umówione! Sobota, 18:00…”, a fokus nadal na „Umówmy się, przycisk” |

### 9.5 Werdykt
- 🟡 **Żółta flaga:** po zapisaniu formularz znika razem z fokusem, a czytnik nie dostaje informacji o sukcesie, więc nie wiadomo, czy randka jest umówiona.

**Komentarz Ally:** „Zgodziła się na randkę, tylko o tym nie powiedziała. Trudno przyjść, jeśli nie wiesz, że randka się odbędzie.”

### 9.6 Kryteria akceptacji testu
- [ ] Trzy wersje mają identyczny formularz i tekst sukcesu.
- [ ] Zła: fokus ginie, brak komunikatu.
- [ ] Dobra, fokus: fokus na nagłówku sukcesu.
- [ ] Dobra, komunikat: fokus na przycisku, komunikat z regionu obecnego od początku.
- [ ] Na stronie randki przy 7E jest jedno zdanie o regule z D-013 (bez numeru decyzji).

---

## 10. Po pilocie: do uzupełnienia

- [ ] zweryfikowane transkrypcje dla 3 zestawów,
- [ ] wynik etapu „roztargniona” na każdym zestawie (który odczytuje, który nie),
- [ ] zachowanie fokusa w 7E (zła wersja) na każdym zestawie (dokąd prowadzi kolejny Tab),
- [ ] dokładne liczby w transkrypcji etapu 2 testu 7A (po pomiarze),
- [ ] czy echo klawiatury ekranowej w TalkBack nie zagłusza komunikatów z 7A, etap 4,
- [ ] zdanie uzasadnienia przy werdyktach etapów 7A (1–3) i 7C (1–2): do napisania przez PO.
