# Scenariusz: Randka 7, „Nie mówi, co się zmieniło”

Status: **PACZKA D, do akceptacji PO** (nie budować przed decyzją go po pilocie) · Transkrypcje: **niezweryfikowane (≈)**
Decyzje: D-011, D-013, D-016, D-019, D-021, D-023 · Poprawka wytycznych: P-01 (objęta decyzją D-013)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 7 |
| Adres strony randki | `/dates/07` |
| Tytuł | Nie mówi, co się zmieniło |
| Kandydatka | Pani Tajemnicza |
| Kontekst | Pani Tajemnicza proponuje wspólne gotowanie |
| Obszar wytycznych | Walidacja dynamiczna i powiadomienie o zmianach |
| KS | 4.1.3 Komunikaty o stanie (AA), 4.1.2 Nazwa, rola, wartość (A). Pomocniczo: 1.3.2, 2.4.3, 3.3.1 |
| Narzędzia | czytniki ekranu: NVDA + Chrome, VoiceOver + Brave, TalkBack + Chrome (D-021) |
| Liczba mikro-scen | 5 (7A: 4 etapy; 7B: para; 7C: 3 etapy; 7D: para; 7E: zła + 2 dobre) |

**Szczególna cecha tej randki:** jedna kandydatka przechodzi przemianę. Uczymy nie tylko pierwszego audytu, ale też **retestu po poprawce** (D-011).

### Reguła KS dla tej randki (D-013)
- **4.1.3:** informacja o zmianie dociera do czytnika, **a fokus się nie rusza**.
- **4.1.2:** zmiana stanu samej kontrolki (np. „nieprawidłowe”) jest poprawnie zakomunikowana.
- **Fokus przenoszony** na podsumowanie albo potwierdzenie to zarządzanie fokusem (2.4.3), nie 4.1.3.

---

## 2. Treść strony randki (`/dates/07`)

### 2.1 Kandydatka w skrócie
- **Kandydatka:** Pani Tajemnicza
- **Kontekst:** wspólne gotowanie
- **Obszar:** Walidacja dynamiczna i powiadomienie o zmianach
- **Kryteria sukcesu:** 4.1.3 Komunikaty o stanie (AA), 4.1.2 Nazwa, rola, wartość (A)

### 2.2 Scena

> Pani Tajemnicza uśmiecha się zagadkowo: „A może zamiast restauracji ugotujemy coś razem?”. Brzmi świetnie. Zaczynacie wybierać przepis i nagle na stole pojawiają się inne książki kucharskie, ktoś dokłada składniki, połowa menu znika, a ona… nic nie mówi. Uśmiecha się tajemniczo.
>
> W końcu prosisz: „Możesz mi mówić, co się dzieje?”. Pani Tajemnicza bierze to sobie do serca, aż za bardzo. Od tej chwili komentuje każde Twoje słowo, przerywając w pół zdania: „Pomidor! Nie, pomidory! Pomidorowa! Dwanaście przepisów! Dziewięć! Cztery!”. Przestajesz słyszeć własne myśli.
>
> Prosisz więc: „Spokojniej, proszę”. Ścisza się, a potem czasem coś powie, czasem nie. Nie wiadomo, czy to jeszcze tajemniczość, czy już roztargnienie.
>
> Dopiero za czwartym razem wychodzi jej idealnie: czeka, aż skończysz mówić, i mówi raz, spokojnie: „Mamy cztery przepisy”.

**Ally:** „Na początku nie mówiła nic, potem mówiła wszystko. Dobra komunikacja leży pośrodku, i jak widać, da się jej nauczyć”.

### 2.3 A w formularzu to znaczy…

Gdy formularz coś zmienia na stronie (pokazuje wyniki wyszukiwania, dodaje pole, wyświetla błąd albo potwierdzenie), użytkownik czytnika ekranu musi się o tym dowiedzieć. Jeśli fokus zostaje na miejscu, informację przekazuje komunikat o stanie (4.1.3): spokojnie, raz i we właściwym momencie. Jeśli zmiana jest na tyle ważna, że przenosimy fokus, musi trafić we właściwe miejsce. Zmiana stanu samej kontrolki, np. „pole nieprawidłowe”, musi być zapisana w kodzie (4.1.2). Za mało komunikatów to cisza, za dużo to hałas, a jedno i drugie przeszkadza.

### 2.4 Mikro-sceny (lista na stronie randki)

| Scena | Tytuł | Jedno zdanie | Linki |
|---|---|---|---|
| 7A | Co ugotujemy? | Wyszukiwanie przepisu w czterech etapach przemiany Pani Tajemniczej. | Etap 1: `/demo/07/7a-silent` · Etap 2: `/demo/07/7a-megaphone` · Etap 3: `/demo/07/7a-distracted` · Etap 4: `/demo/07/7a-good` |
| 7B | Masz jakieś alergie? | Pole, które pojawia się po wyborze opcji. | `/demo/07/7b-bad` · `/demo/07/7b-good` |
| 7C | Gdzie wysłać listę zakupów? | Komunikat o błędzie: cichy, natrętny i w sam raz. | `/demo/07/7c-silent` · `/demo/07/7c-megaphone` · `/demo/07/7c-good` |
| 7D | Umówmy się | Podsumowanie błędów po wysłaniu formularza. | `/demo/07/7d-bad` · `/demo/07/7d-good` |
| 7E | Umówione! | Komunikat sukcesu: zgubiony i dwa dobre sposoby. | `/demo/07/7e-bad` · `/demo/07/7e-good-focus` · `/demo/07/7e-good-status` |

### 2.5 Jak sprawdzić? (kroki na stronie randki)

Na podstawie wytycznych, sekcja „Walidacja dynamiczna i powiadomienie o zmianach”:

1. **Znajdź zmiany wywołane przez formularz:** pola warunkowe, wyniki pojawiające się podczas pisania, komunikaty walidacji po wyjściu z pola, kroki postępu, podsumowania błędów, potwierdzenia.
2. **Czytnik ekranu (NVDA, VoiceOver, TalkBack):**
   1. Wybierz opcję, która pokazuje dodatkowe pola. Pojawienie się nowych pól musi zostać ogłoszone albo fokus musi do nich trafić.
   2. Opuść pole, żeby uruchomić walidację. Komunikat o błędzie musi zostać odczytany.
   3. Wpisz tekst w pole wyszukiwania na żywo. Liczba wyników musi zostać ogłoszona, ale nie przy każdej literze.
3. **Regiony komunikatów:** w DevTools sprawdź kontenery zmieniającej się treści. Powinny mieć `role="status"` lub `aria-live="polite"`, a `role="alert"` tylko przy pilnych sprawach. **Region musi istnieć na stronie, zanim pojawi się w nim treść.**
4. **Zarządzanie fokusem:** gdy pojawia się nowa, istotna sekcja, fokus przechodzi do niej albo jej pojawienie się jest ogłaszane.
5. **Podsumowanie błędów:** po wysłaniu formularza z błędami fokus trafia na podsumowanie, a każdy błąd jest powiązany z polem (`aria-describedby`).
6. **Sukces:** po wysłaniu poprawnego formularza potwierdzenie jest ogłaszane (`role="status"`) albo fokus trafia na komunikat.
7. **Retest po poprawce:** jeśli wcześniej zgłoszono „brak komunikatów”, sprawdź, czy poprawka nie zrobiła z formularza megafonu.

**Reguła do zapamiętania:** fokus zostaje → 4.1.3. Zmienia się stan kontrolki → 4.1.2. Fokus się przenosi → zarządzanie fokusem.

### 2.6 Werdykt Ally (ogólny, dla obszaru)

- 🚩 **Czerwona flaga:** zmiany treści wywołane przez formularz nie docierają do technologii wspomagających albo fokus jest przenoszony nieprawidłowo. Komunikaty walidacji nie są odczytywane albo są odczytywane tak, że walidacja jest niezrozumiała.
- 🟡 **Żółta flaga:** komunikaty są odczytywane zbyt często albo w niewłaściwy sposób. Walidacja dociera tylko częściowo albo fokus w trakcie walidacji nie jest dobrze obsłużony.
- 💬 **Do przegadania:** są drobne problemy z komunikatami potwierdzającymi, ale całość jest jasna i dostępna.

**Reguła raportu (D-023):** gdy krytyczność zależy od platformy, w raporcie zgłaszamy najwyższą i podajemy platformę.

### 2.7 Ramka „Z życia audytora” (przy etapie 2 sceny 7A)

> To typowy efekt poprawki po audycie. Zgłoszenie „brak komunikatów o wynikach” bywa naprawiane tak, że strona ogłasza wszystko, natychmiast i z przerywaniem. Przy reteście sprawdzaj nie tylko, czy komunikat jest, ale też czy nie przeszkadza.

### 2.8 Ściąga

- **KS 4.1.3 Komunikaty o stanie (AA):** https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- **KS 4.1.2 Nazwa, rola, wartość (A):** https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
- **Techniki:**
  - ARIA22: `role="status"` dla komunikatów o stanie
  - ARIA19: `role="alert"` lub regiony live do identyfikacji błędów
  - z wytycznych: wykorzystanie API dostępności technologii do udostępnienia nazw i powiadomień; komponenty zbudowane w technologii obsługującej powiadomienia o zmianach
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Brave (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie
Jak w randce 6 (`DemoLayout`). **Dodatkowo dla scen etapowych (7A, 7C):**
- baner etapu, np. „**Etap 2 z 4: zła wersja (celowy błąd).** Pani Tajemnicza mówi za dużo.”
- na dole strony przycisk-link do kolejnego etapu z prośbą do Pani Tajemniczej:
  - etap 1 → 2: „Poproś, żeby mówiła, co się dzieje”
  - etap 2 → 3: „Poproś, żeby się uspokoiła”
  - etap 3 → 4: „Daj jej jeszcze jedną szansę”
  - etap 4: „Wróć do randki 7”
- w 7C (3 etapy) etapy 1 → 2 → 3 z tymi samymi prośbami, bez „roztargnionej”.

### 3.2 Przepisy (7A), 30 pozycji

Dokładnie **4** przepisy zawierają ciąg „pomidor” (wielkość liter bez znaczenia):

1. Zupa pomidorowa
2. Makaron z pomidorami i bazylią
3. Sałatka z pomidorów i mozzarelli
4. Pomidory faszerowane kaszą

Pozostałe 26 (bez ciągu „pomidor”):
Pierogi ruskie · Placki ziemniaczane · Bigos domowy · Żurek na zakwasie · Gołąbki w sosie grzybowym · Kotlet schabowy z ziemniakami · Naleśniki z serem · Racuchy z jabłkami · Leczo z cukinią · Risotto z grzybami · Curry z ciecierzycą · Pad thai z tofu · Tortilla z warzywami · Zupa krem z dyni · Rosół z makaronem · Kluski śląskie · Kopytka z masłem · Szakszuka · Spaghetti carbonara · Pizza margherita · Ciasto drożdżowe ze śliwkami · Sernik na zimno · Szarlotka babci · Owsianka z malinami · Chłodnik litewski · Sushi domowe

> 🔧 Notatka dla zespołu: „Szakszuka” i „Pizza margherita” zawierają pomidory w składzie, ale nie w nazwie. Wyszukiwanie przeszukuje tylko nazwy, więc się nie liczą.

### 3.3 Odmiana liczebników (wszystkie komunikaty 7A)
- 1 → „1 przepis”
- 2–4, 22–24, 32–34… (bez 12–14) → „N przepisy”
- pozostałe (0, 5–21, 25–31…) → „N przepisów”

### 3.4 Dane do formularzy 7D i 7E
- Terminy (radio, grupa „Kiedy?”): Piątek, 19:00 · Sobota, 18:00 · Niedziela, 13:00
- Dane wypełnione w 7E: imię „Ola”, termin „Sobota, 18:00”, e-mail `ola.test@example.com`

---

## 4. Scena 7A: „Co ugotujemy?”, cztery etapy jednej randki

**Cel:** pokazać trzy sposoby na zepsucie komunikatu o wynikach i jeden dobry.

### 4.1 Wspólne elementy (wszystkie etapy)
- Nagłówek `h1`: „Co ugotujemy?”
- Kontekst etapu (pod `h1`), patrz tabela 4.2.
- Pole wyszukiwania: etykieta **„Szukaj przepisu”**, `type="search"`.
- Pod polem lista `ul` z przepisami z tabeli 3.2, filtrowana na żywo przy każdej zmianie wartości pola (porównanie bez względu na wielkość liter, z polskimi znakami).
- Przy pustym polu widać wszystkie 30 przepisów.
- Bez JS: pole i przycisk „Szukaj” wysyłają GET, a strona pokazuje przefiltrowaną listę z tekstem „Znaleźliśmy N przepisów” (z odmianą).

### 4.2 Etapy

| Etap | URL | Kontekst | Zachowanie komunikatu | Werdykt |
|---|---|---|---|---|
| 1. Milczy | `/demo/07/7a-silent` | „Pani Tajemnicza uśmiecha się tajemniczo.” | **brak** regionu komunikatów. Lista się zmienia, czytnik nie dostaje żadnej informacji | 🚩 Czerwona flaga |
| 2. Megafon | `/demo/07/7a-megaphone` | „Po prośbie, żeby mówiła, co się dzieje.” | region `aria-live="assertive"` obecny od początku. Treść aktualizowana **przy każdym** zdarzeniu `input`, bez opóźnienia: „N przepisów” | 🟡 Żółta flaga |
| 3. Roztargniona | `/demo/07/7a-distracted` | „Po prośbie, żeby się uspokoiła.” | element z `role="status"` **tworzony i wstawiany do strony dopiero przy pierwszej zmianie** (wcześniej go nie ma), a kolejne aktualizacje podmieniają go na nowy element. Komunikat z opóźnieniem jak w etapie 4 | 🟡 Żółta flaga |
| 4. Idealnie | `/demo/07/7a-good` | „Za czwartym razem: czeka, aż skończysz.” | region `role="status"` **obecny od załadowania strony**, pusty. Komunikat ok. **500 ms po ostatnim znaku** | ✅ Zielona flaga |

### 4.3 Komunikaty (etapy 3 i 4)
- wyniki: „Znaleźliśmy N przepisów” (odmiana wg 3.3), np. „Znaleźliśmy 4 przepisy”,
- zero wyników: „Nie mamy przepisu na: [zapytanie]”,
- po wyczyszczeniu pola: „Pokazujemy wszystkie przepisy (30)”.

🔧 Notatka dla zespołu: **etap 4, uwaga techniczna:** VoiceOver bywa „głuchy” na ten sam tekst wstawiony drugi raz. Przy każdej aktualizacji najpierw wyczyść region, a po krótkiej chwili (ok. 100 ms) wstaw nowy tekst.

### 4.4 Kroki testera
1. Tabem przejdź do pola „Szukaj przepisu”.
2. Wpisz powoli „pomidor”.
3. Wymaż i wpisz „xyz”.
4. Kontrola komunikatu powtórzonego: wpisz „pomidor”, wymaż ostatnią literę, wpisz ją ponownie. Komunikat powinien paść znowu.
5. Powtórz dla każdego etapu, korzystając z linków na dole strony.
6. **TalkBack:** stuknij dwukrotnie w pole, wpisuj na klawiaturze ekranowej i nie zamykaj jej. Zwróć uwagę, czy komunikaty nie zagłuszają echa klawiatury.

### 4.5 Oczekiwany wynik (≈)

| Etap | Co słychać |
|---|---|
| 1. Milczy | tylko echo wpisywanych liter |
| 2. Megafon | ≈ „p… 21 przepisów… o… 9 przepisów… m… 4 przepisy…”. Komunikaty przerywają echo liter |
| 3. Roztargniona | niestabilnie: część zestawów odczyta pierwszy komunikat, część nie. **To właśnie pokazujemy.** |
| 4. Idealnie | echo liter, a po przerwie ≈ „Znaleźliśmy 4 przepisy”. Dla „xyz”: ≈ „Nie mamy przepisu na: xyz” |

> 🔧 Notatka dla zespołu: liczby w etapie 2 są przykładowe, a dokładne zależą od listy. Nie wpisuj ich w transkrypcję przed pomiarem.

### 4.6 Kryteria akceptacji sceny
- [ ] Wszystkie 4 etapy mają identyczne pole, listę i filtrowanie. Różni się tylko komunikat.
- [ ] Etap 1 nie ma żadnego regionu live.
- [ ] Etap 3 tworzy region dopiero w momencie zmiany.
- [ ] Etap 4: region istnieje od początku, komunikat pojawia się po przerwie w pisaniu i powtarza się przy tym samym wyniku.
- [ ] Odmiana liczebników zgodna z 3.3.
- [ ] Linki „Poproś, żeby…” prowadzą do kolejnych etapów.

---

## 5. Scena 7B: „Masz jakieś alergie?”

**Cel:** pokazać pole warunkowe, o którym czytnik się nie dowiaduje. **KS:** 4.1.3 (+ 1.3.2 w złej wersji).

### 5.1 Wspólne elementy
- Nagłówek `h1`: „Masz jakieś alergie?”
- Kontekst: „Zanim ugotujecie coś razem, Pani Tajemnicza pyta o alergie.”
- Formularz (wysyłka przechwytywana w JS):
  - `fieldset` z `legend` **„Masz jakieś alergie pokarmowe?”**, opcje radio: **Nie** (domyślnie zaznaczona), **Tak**,
  - pole warunkowe (widoczne tylko po wyborze „Tak”): etykieta **„Na co masz alergię?”**, pole tekstowe, `required`,
  - przycisk **„Gotujemy!”**.
- Wybór „Nie” po „Tak” usuwa pole warunkowe.
- Po wysłaniu (obie wersje identycznie): jeśli „Tak” i puste pole, działa natywna walidacja przeglądarki (`required`). W przeciwnym razie region statusu pod przyciskiem pokazuje: „Zapisane. Gotujemy bez: [wpis]” albo „Zapisane. Gotujemy bez ograniczeń.”

### 5.2 Zła wersja (`/demo/07/7b-bad`)
- **Błąd:**
  - pole warunkowe jest w kodzie (DOM) **na końcu formularza, za przyciskiem „Gotujemy!”**, a wizualnie wyświetla się pod pytaniem (np. przez CSS `order` w kontenerze flex lub grid),
  - **brak komunikatu** o pojawieniu się pola,
  - opcja „Tak” **bez** opisu „Zapytamy, na co”.
- Kolejność Tab: „Tak” → „Gotujemy!” → „Na co masz alergię?”.

### 5.3 Dobra wersja (`/demo/07/7b-good`)
- Pole warunkowe jest w DOM **zaraz po grupie**, przed przyciskiem.
- Opcja „Tak” ma opis powiązany przez `aria-describedby`: **„Zapytamy, na co.”**
- Po wyborze „Tak” region statusu (obecny od początku) ogłasza: **„Dodano pole: Na co masz alergię?”**. Po wyborze „Nie”: **„Usunięto pole: Na co masz alergię?”**
- Fokus **zostaje** na opcji radio.

### 5.4 Kroki testera
1. W grupie wybierz strzałką „Tak”.
2. Naciśnij Tab.
3. **TalkBack:** przesuń palcem do „Tak”, stuknij dwukrotnie, a potem przesuń w prawo.

### 5.5 Oczekiwany wynik (≈)
- **Zła:** po Tab ≈ „Gotujemy!, przycisk”. Pole o alergii jest „za plecami”. TalkBack: następny element po „Tak” to przycisk, a pole pojawia się dopiero za nim.
- **Dobra:** ≈ „Tak, przycisk opcji, zaznaczony, 2 z 2. Zapytamy, na co.”, potem komunikat ≈ „Dodano pole: Na co masz alergię?”, a po Tab ≈ „Na co masz alergię?, pole edycji, wymagane”.

### 5.6 Werdykt
- 🚩 **Czerwona flaga:** wymagane pole jest praktycznie niewidoczne dla czytnika, więc formularza nie da się zrozumiale wypełnić.

**Ally:** „Tu brak informacji to nie tylko niewygoda. Wyobraź sobie orzechy w deserze”.

### 5.7 Kryteria akceptacji sceny
- [ ] W złej wersji pole jest za przyciskiem w DOM, a wizualnie pod pytaniem.
- [ ] Dobra wersja ogłasza dodanie i usunięcie pola bez ruszania fokusa.
- [ ] Poza tym obie wersje są identyczne.

---

## 6. Scena 7C: „Gdzie wysłać listę zakupów?”, trzy etapy

**Cel:** pokazać komunikat o błędzie: cichy, natrętny i dobry. **KS:** 4.1.2 (stan „nieprawidłowe”) + 4.1.3 (komunikat bez ruszania fokusa).

### 6.1 Wspólne elementy
- Nagłówek `h1`: „Gdzie wysłać listę zakupów?”
- Kontekst: „Pani Tajemnicza chce wysłać Ci listę zakupów przed gotowaniem.”
- Formularz z `novalidate` (walidacja tylko nasza, bez dymków przeglądarki):
  - **„Twój e-mail (wyślę listę zakupów)”**: `type="email"`, `autocomplete="email"`,
  - **„Twój telefon (gdybym się spóźniła)”**: `type="tel"`, `autocomplete="tel"`, bez walidacji,
  - przycisk **„Wyślij mi listę”**.
- Reguła poprawności e-maila: zawiera znak „@”. Tekst błędu: **„Adres musi zawierać znak @, np. ola@example.com”**.
- Po poprawieniu (gdy wartość staje się poprawna) błąd znika we wszystkich etapach.
- „Wyślij mi listę” z poprawnym e-mailem: region statusu „Lista zakupów poleci na: [e-mail]”. W każdym etapie identycznie, to nie jest przedmiot testu.

### 6.2 Etapy

| Etap | URL | Zachowanie | Werdykt |
|---|---|---|---|
| 1. Milczy | `/demo/07/7c-silent` | po wyjściu z pola e-mail (blur) pod polem pojawia się czerwony tekst błędu **z ikoną ostrzeżenia**, ale **niepowiązany** z polem (bez `aria-describedby`), **bez** `aria-invalid` i **bez** komunikatu dla czytnika | 🚩 Czerwona flaga |
| 2. Megafon | `/demo/07/7c-megaphone` | od pierwszego znaku, przy **każdym** zdarzeniu `input`, gdy wartość jest niepoprawna: tekst błędu w elemencie `role="alert"` aktualizowany za każdym razem (ogłaszany przy każdej literze). Pole ma `aria-invalid` i `aria-describedby`, tak jak w etapie 3 | 🟡 Żółta flaga |
| 3. Idealnie | `/demo/07/7c-good` | błąd dopiero po wyjściu z pola (blur): pole dostaje `aria-invalid="true"` i `aria-describedby` wskazujące tekst błędu. Region statusu (obecny od początku) ogłasza krótko: **„E-mail: brakuje znaku @”** | ✅ Zielona flaga |

### 6.3 Kroki testera
1. Wpisz „ola” w polu e-mail.
2. Tab do telefonu.
3. Shift+Tab z powrotem.
4. **TalkBack:** wpisz „ola”, zamknij klawiaturę, przesuń palcem do pola telefonu, a potem z powrotem do e-maila.

### 6.4 Oczekiwany wynik (≈)
- **Milczy:** po powrocie ≈ „Twój e-mail (wyślę listę zakupów), pole edycji, ola”, bez informacji o błędzie.
- **Megafon:** już po „o” ≈ „Adres musi zawierać znak @…” i tak przy każdej literze.
- **Idealnie:** po Tab ≈ „E-mail: brakuje znaku @”. Po powrocie ≈ „Twój e-mail (wyślę listę zakupów), pole edycji, nieprawidłowe, ola. Adres musi zawierać znak @, np. ola@example.com”.

### 6.5 Kryteria akceptacji sceny
- [ ] Wszystkie etapy mają identyczne pola, teksty i regułę walidacji.
- [ ] Etap 1: błąd jest widoczny (tekst + ikona), ale niedostępny programowo.
- [ ] Etap 2: ogłasza przy każdej literze.
- [ ] Etap 3: `aria-invalid` i `aria-describedby` dopiero po blur, komunikat bez ruszania fokusa, błąd znika po poprawie.

---

## 7. Scena 7D: „Umówmy się”

**Cel:** pokazać zarządzanie fokusem przy wysyłaniu formularza z błędami. **KS:** 4.1.2 (wg wytycznych), 3.3.1, 2.4.3.

> 🔧 Notatka dla zespołu: **zmiana względem wersji z czatu:** dla zasady „jeden błąd na demo” obie wersje mają **tę samą treść podsumowania i te same błędy przy polach**. Różnica jest wyłącznie w tym, czy fokus trafia na podsumowanie (i czy jest ono ogłaszane). Treść „Coś jest nie tak” to temat randki 8.

### 7.1 Wspólne elementy
- Nagłówek `h1`: „Umówmy się na gotowanie”
- Kontekst: „Pani Tajemnicza chce ustalić szczegóły.”
- Formularz z `novalidate`:
  - **„Twoje imię”**: pole tekstowe, `autocomplete="given-name"`, wymagane,
  - `fieldset` z `legend` **„Kiedy?”**: radio z terminami z 3.4, wymagane (żaden domyślnie niezaznaczony),
  - **„Twój e-mail”**: `type="email"`, wymagane,
  - przycisk **„Umówmy się”**.
- Po wysłaniu z błędami (obie wersje):
  - nad formularzem pojawia się podsumowanie z nagłówkiem `h2` **„Brakuje jeszcze 3 rzeczy”** (odmiana: „jednej rzeczy” / „2 rzeczy” / „3 rzeczy”) i listą linków:
    - „Twoje imię: jak się do Ciebie zwracać?” → pole imienia,
    - „Kiedy?: wybierz termin” → pierwsza opcja radio,
    - „Twój e-mail: gdzie wysłać listę zakupów?” → pole e-mail,
  - przy każdym polu z błędem: ten sam tekst błędu, `aria-invalid="true"`, `aria-describedby`.
- Aktywacja linku w podsumowaniu przenosi fokus do pola.
- Poprawne wysłanie: region statusu „Umówione!” (szczegóły sukcesu to scena 7E).

### 7.2 Zła wersja (`/demo/07/7d-bad`)
- **Błąd:** po wysłaniu z błędami **fokus zostaje na przycisku**, a podsumowanie **nie jest ogłaszane** (brak regionu live i brak przeniesienia fokusa).

### 7.3 Dobra wersja (`/demo/07/7d-good`)
- Po wysłaniu z błędami **fokus przechodzi na kontener podsumowania** (`tabindex="-1"`, z nagłówkiem w środku). Czytnik odczytuje nagłówek i listę.

### 7.4 Kroki testera
1. Bez wypełniania naciśnij „Umówmy się”.
2. Sprawdź fokus i odczyt.
3. Aktywuj pierwszy link w podsumowaniu.
4. **TalkBack:** stuknij dwukrotnie „Umówmy się” i sprawdź, gdzie jest fokus TalkBack.

### 7.5 Oczekiwany wynik (≈)
- **Zła:** cisza po naciśnięciu. Fokus na ≈ „Umówmy się, przycisk”.
- **Dobra:** ≈ „Brakuje jeszcze 3 rzeczy, nagłówek poziom 2. Lista, 3 elementy. Twoje imię: jak się do Ciebie zwracać?, link…”, a po Enter ≈ „Twoje imię, pole edycji, wymagane, nieprawidłowe. Twoje imię: jak się do Ciebie zwracać?”.

### 7.6 Werdykt
- 🚩 **Czerwona flaga:** użytkownik czytnika nie dowiaduje się, że formularz nie został wysłany ani co poprawić.

### 7.7 Kryteria akceptacji sceny
- [ ] Obie wersje mają identyczne podsumowanie i błędy przy polach.
- [ ] Różnica tylko w fokusie (zła: zostaje na przycisku, dobra: przechodzi na podsumowanie).
- [ ] Linki w podsumowaniu przenoszą fokus do pól (w grupie radio na pierwszą opcję).

---

## 8. Scena 7E: „Umówione!”

**Cel:** pokazać, że sukces też trzeba ogłosić, i pokazać **granicę między 4.1.3 a zarządzaniem fokusem** na jednym przykładzie (D-013).

### 8.1 Wspólne elementy
- Nagłówek `h1`: „Umówione?”
- Kontekst: „Wszystko wypełnione. Zostało tylko kliknąć.”
- Formularz jak w 7D, **wstępnie wypełniony** danymi z 3.4 (bez błędów), przycisk „Umówmy się”.
- Tekst sukcesu: **„Umówione! Sobota, 18:00. Listę zakupów wyślę na ola.test@example.com”** (termin i e-mail z formularza).

### 8.2 Wersje

| Wersja | URL | Zachowanie po „Umówmy się” | KS | Werdykt |
|---|---|---|---|---|
| Zła | `/demo/07/7e-bad` | formularz **znika** (usunięty z DOM), w jego miejscu zwykły akapit z tekstem sukcesu. Fokus „ginie” razem z przyciskiem. Brak komunikatu | — | 🟡 Żółta flaga |
| Dobra: fokus | `/demo/07/7e-good-focus` | formularz znika, w jego miejscu nagłówek `h2` z tekstem sukcesu (`tabindex="-1"`), a **fokus przechodzi na nagłówek** | zarządzanie fokusem (2.4.3) | ✅ Zielona flaga |
| Dobra: komunikat | `/demo/07/7e-good-status` | formularz **zostaje**, a region statusu pod przyciskiem (obecny od początku) ogłasza tekst sukcesu. **Fokus zostaje na przycisku** | **4.1.3** | ✅ Zielona flaga |

### 8.3 Kroki testera
1. Naciśnij „Umówmy się”.
2. Sprawdź, co słychać i gdzie jest fokus. Naciśnij Tab i sprawdź, dokąd prowadzi.
3. **TalkBack:** stuknij dwukrotnie przycisk i przesuń palcem w prawo.

### 8.4 Oczekiwany wynik (≈)
- **Zła:** cisza albo odczyt od początku strony. Kolejny Tab prowadzi w nieprzewidywalne miejsce, zależnie od zestawu.
- **Dobra, fokus:** ≈ „Umówione! Sobota, 18:00…, nagłówek poziom 2”.
- **Dobra, komunikat:** ≈ „Umówione! Sobota, 18:00…”, a fokus nadal na ≈ „Umówmy się, przycisk”.

**Ally:** „Najgorsze, co może zrobić Tajemnicza, to zgodzić się na randkę tak, że nawet o tym nie wiesz”.

### 8.5 Kryteria akceptacji sceny
- [ ] Trzy wersje mają identyczny formularz i tekst sukcesu.
- [ ] Zła: fokus ginie, brak komunikatu.
- [ ] Dobra, fokus: fokus na nagłówku sukcesu.
- [ ] Dobra, komunikat: fokus na przycisku, komunikat z regionu obecnego od początku.
- [ ] Na stronie randki przy 7E jest jedno zdanie o regule z D-013.

---

## 9. Po pilocie: do uzupełnienia

- [ ] zweryfikowane transkrypcje dla 3 zestawów (zastępują „≈”),
- [ ] wynik etapu „roztargniona” na każdym zestawie (który odczytuje, który nie),
- [ ] zachowanie fokusa w 7E (zła wersja) na każdym zestawie (dokąd prowadzi kolejny Tab),
- [ ] dokładne liczby w transkrypcji etapu 2 sceny 7A (po pomiarze),
- [ ] czy echo klawiatury ekranowej w TalkBack nie zagłusza komunikatów z 7A, etap 4.
