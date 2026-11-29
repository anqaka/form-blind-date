# Rejestr decyzji

Obowiązujące ustalenia produktowe. Nowe decyzje dopisujemy na końcu, a zmienione oznaczamy jako „zastąpiona przez D-xxx”.

**Etap projektu: PILOT (randka 6)**

## Zaakceptowane

| ID | Data | Decyzja |
|---|---|---|
| D-001 | 2026-11-27 | Jeden projekt Astro. Na start tylko „Randka w ciemno z formularzem”. „Rodzina Formularzowskich” to osobny, późniejszy etap na tych samych komponentach. |
| D-002 | 2026-11-27 | Statyczne pliki, bez backendu, bazy danych i kont. Hosting: repozytorium na GitHubie i Netlify. Domena (Netlify lub własna) do decyzji na końcu prac. |
| D-003 | 2026-11-27 | Narratorka: swatka **Ally** (gra słów: a11y). |
| D-004 | 2026-11-27 | Ton: śmiejemy się z formularzy, nigdy z ludzi. „Ty” bez założeń o płci, kandydaci na zmianę Pan / Pani. |
| D-005 | 2026-11-27 | Krytyczność jako flagi: Krytyczny = 🚩 Czerwona flaga, Znaczący = 🟡 Żółta flaga, Marginalny = 💬 Do przegadania. Zawsze z tekstem. |
| D-006 | 2026-11-27 | Dema: jeden błąd na demo, para bliźniaków zła/dobra, mikro-sceny zamiast jednego dużego formularza. |
| D-007 | 2026-11-27 | Każde demo na osobnej pełnej stronie `/demo/...`. Złe wersje nie zaśmiecają wyników skanerów na stronach randek. |
| D-008 | 2026-11-27 | Nic nie jest wysyłane poza przeglądarkę. Brak pułapek klawiaturowych także w złych wersjach. |
| D-009 | 2026-11-27 | ~~Zestawy testowe: NVDA + Chrome, NVDA + Firefox, VoiceOver + Safari.~~ **Zastąpiona przez D-021.** |
| D-010 | 2026-11-28 | Randka 6: kontekst „Pan Filtr planuje z Tobą wspólny weekend”. Sceny: 6A dokąd jedziemy (lista), 6B co musi być na miejscu (checkboxy), 6C kiedy jedziemy (data w 3 polach), 6D co zjemy po drodze (zmiana z uprzedzeniem). |
| D-011 | 2026-11-28 | Randka 7: kandydatka **Pani Tajemnicza**, kontekst „wspólne gotowanie”. Bez siostry Gaduły. Pani Tajemnicza przechodzi przemianę: milczy → megafon (po prośbie, żeby mówiła) → roztargniona → idealnie. Motyw „poprawki, która psuje coś innego” i ramka „Z życia audytora”. |
| D-012 | 2026-11-28 | Randka 12: kontekst „logowanie do wspólnego albumu **Nasze zdjęcia**”. Pytanie zabezpieczające: „Gdzie byliśmy na pierwszej randce?” (lekcja: to nadal test pamięci, a nie wyjątek „treści osobiste”). |
| D-013 | 2026-11-28 | Rozdział KS w obszarze komunikatów: **4.1.3** obejmuje informację o zmianie bez ruszania fokusa, a **4.1.2** zmianę stanu kontrolki i poprawne informowanie o zmianach. Przeniesienie fokusa to zarządzanie fokusem, nie 4.1.3. |
| D-014 | 2026-11-28 | Nie budujemy własnej CAPTCHA. Scena 12C to **„Opis przypadku”** (karta: co zastaliśmy, dlaczego to problem, jak sprawdzić, werdykt, co by pomogło). |
| D-015 | 2026-11-28 | Bez symulowanej skrzynki e-mail i SMS-a. Zamiast tego informacja „W prawdziwym serwisie…” i opis, co sprawdzić. Kod SMS podajemy w ramce „Twoja notatka”. |
| D-016 | 2026-11-28 | Gdy wynik zależy od platformy, pokazujemy **werdykt dla każdej platformy** i ramką „Dlaczego różne werdykty?”. |
| D-017 | 2026-11-28 | **Pilot = tylko randka 6.** Po akceptacji pilota przygotowujemy kolejne randki w paczkach. |
| D-018 | 2026-11-28 | Menedżer pakietów: **pnpm**. |
| D-019 | 2026-11-28 | Nazwy folderów, plików i kodu po angielsku, treść po polsku. Adresy URL oparte na numerach: `/dates/06`, ~~`/demo/06/6a-bad`, `/demo/06/6a-good`~~. **Adresy dem zastąpione przez D-038.** |
| D-020 | 2026-11-28 | Nazwa techniczna projektu (repozytorium, folder, projekt Netlify): **`form-blind-date`**. Tytuł na stronie zostaje po polsku: „Randka w ciemno z formularzem”. |
| D-021 | 2026-11-28 | **Zestawy testowe:** (1) **NVDA + Chrome** (Windows), (2) ~~**VoiceOver + Brave** (macOS, silnik Chromium)~~ **zastąpione przez D-047: VoiceOver + Chrome**, (3) **TalkBack + Chrome** (Android). Testy klawiaturą na zestawach 1 i 2, testy gestami na zestawie 3. Firefox i Safari poza zakresem. |
| D-022 | 2026-11-28 | Środowisko: **macOS, Node 26, pnpm 12**. Ta sama wersja Node lokalnie i na Netlify (`.nvmrc`, `NODE_VERSION`). |
| D-023 | 2026-11-28 | **Reguła raportu:** gdy krytyczność zależy od platformy, zgłaszamy **najwyższą** i podajemy platformę (zamyka O-001). Na stronach randek nadal pokazujemy werdykt dla każdej platformy (D-016). |
| D-024 | 2026-11-28 | Scenariusze kolejnych randek powstają **równolegle** z budową pilota. Budowa kolejnych randek dopiero po decyzji go/no-go. Kolejność: paczka D (7, 12), potem A, B, C. |
| D-025 | 2026-11-28 | Style CSS: **Tailwind** (zastępuje wcześniejsze „bez Tailwind” w `CLAUDE.md`). Instalacja oficjalną integracją Astro, budowanie lokalne (bez CDN). Warunki dostępności: nie usuwać obrysu fokusa bez zamiennika (`focus-visible:` zamiast samego `outline-none`), tryb ciemny przez `prefers-color-scheme` (wariant `dark:`), animacje tylko z wariantem `motion-safe:`, ukrywanie wizualne przez `sr-only`, kolory sprawdzone pod kątem kontrastu (4.5:1 tekst, 3:1 elementy interfejsu i fokus), wersja do druku przez wariant `print:`. |
| D-026 | 2026-11-29 | Język pracy z Claude Code: **prompty po angielsku**. Teksty interfejsu i treść aplikacji **po polsku**, w promptach podawane dosłownie w cudzysłowie. |
| D-027 | 2026-11-29 | Numery wewnętrzne (D-…, P-…, O-…) i notatki oznaczone „🔧 Notatka dla zespołu” nigdy nie trafiają na stronę. |
| D-028 | 2026-11-29 | ~~**Podpisy linków do dem:** „Zła wersja” / „Dobra wersja”, w scenach etapowych „Etap N: Nazwa (zła wersja)” / „(dobra wersja)”.~~ **Podpisy zastąpione przez D-037.** Nadal obowiązuje: tekst widoczny dla wszystkich, bez emoji flag. Poziom flagi tylko w werdykcie. Wewnętrznie: `kind: test | fixed` (D-037) + opcjonalny numer etapu + `label`. |
| D-029 | 2026-11-29 | **JavaScript jest dozwolony** (zastępuje wymóg „treść stron randek działa bez JS”). Twardy zakaz: **baza danych i backend**. Dane użytkownika tylko w przeglądarce (`localStorage`). |
| D-030 | 2026-11-29 | **Framework do wysp: Vue**, z umiarem. Domyślnie TypeScript w `<script>` komponentów Astro. Vue tylko dla elementów interfejsu aplikacji ze stanem współdzielonym albo dynamicznie renderowanymi listami (np. werdykty z porównaniem, wybór platformy, bilans randek). **Dema formularzy zawsze bez frameworka**, w czystym DOM, bo muszą dokładnie odtwarzać zachowanie (fokus, regiony live, kolejność w DOM). Walidacja w demach: własny kod, bez bibliotek. Claude Code przed dodaniem Vue przedstawia uzasadnienie. |
| D-031 | 2026-11-29 | **Nowa anatomia strony randki** (product.md, sekcja 5): Kandydat w skrócie (karta) → Scena → A w formularzu to znaczy… → Jak sprawdzić? → Jak ocenić? → Twoja kolej → Ściąga → Nawigacja. Odczyty czytnika i werdykty scen przenoszą się do kart scen w „Twoja kolej”, do części rozwijanej. |
| D-032 | 2026-11-29 | **Werdykty testera:** pytanie „Twój werdykt” przy każdej złej wersji (w scenach etapowych przy każdym złym etapie), przycisk „Porównaj z Ally”, komunikat bez oceniania. **Platforma testera** wybierana raz (stopka + wskaźnik w „Twoja kolej”), werdykty zapisywane osobno dla każdej platformy. |
| D-033 | 2026-11-29 | **Zapis werdyktów od razu**, w `localStorage`, od pierwszej zbudowanej randki. Przyciski czyszczenia: dla randki i dla wszystkich. Dane zasilą bilans randek. |
| D-034 | 2026-11-29 | „Pilot” i „paczki” to tylko etapy budowy. **Zalecana ścieżka użytkownika zaczyna się od randki 1**, a każdą randkę można też otworzyć bezpośrednio. Nazwa sekcji ćwiczeń: „Twoja kolej”, z podtytułem „Przetestuj kandydata samodzielnie” / „Przetestuj kandydatkę samodzielnie”. |
| D-035 | 2026-11-29 | **Szczegóły „Twojej kolei”** (product.md 5.1–5.4): randka 6 w zwykłym TypeScripcie, bez Vue · wybór platformy bez stron demo · „Zmień” rozwija wybór platformy w miejscu, zsynchronizowany ze stopką · czyszczenie werdyktów randki ze wszystkich platform, bez potwierdzenia · legenda z numerem sceny · jeden przycisk „Porównaj z Ally” na każdą grupę werdyktu · pole `predicted: true` dla przewidywanych werdyktów Ally · **emoji w komunikatach zostają** (z nazwą flagi, `aria-hidden`) i testujemy je w pilocie · teksty komunikatów w product.md 5.4. |
| D-036 | 2026-11-29 | **Odczyty czytnika na stronach demo**, nie na stronie randki: zwinięta sekcja „Co mówi czytnik ekranu” po formularzu i po „Co sprawdzić”, z odczytem tej wersji. Sekcja rozwijana w karcie sceny to teraz „Werdykt swatki Ally”. Zmienia część D-031. |
| D-037 | 2026-11-29 | **„Test” zamiast numeru sceny i nowy przepływ karty testu** (product.md 5.1 i 6). Teksty dla użytkownika: „Test 6A: Dokąd jedziemy?”, „Twój werdykt: test 6A” (etapy: „Twój werdykt: test 7A, Etap 2, Megafon”), na stronach demo ~~„Wróć do testu 6A”~~ (zastąpione przez D-042). W tekstach dla użytkownika ćwiczenie to „test”, a „scena” zostaje tylko w sekcji „Scena” (opowieść). W kodzie zostaje „scene”, a rodzaj linku to `kind: test | fixed`. W karcie tylko link „Wersja do testu” (etapy: „Wersja do testu: Etap N, Nazwa”, każdy zły etap z własnym pytaniem). Link „Wersja poprawiona” jest na końcu karty, pod „Werdykt swatki Ally” i poza tą sekcją (w etapach jeden, do końcowego, dobrego etapu). 6D też ma pytanie „Twój werdykt” (odpowiedź Ally: ✅ Zielona flaga, z uwagą 💬 Do przegadania). Banery: „Wersja do testu. Ta strona jest częścią ćwiczenia i może zawierać celowe błędy.” / „Wersja poprawiona. Tak powinno to działać.” ~~Strona wersji do testu nie linkuje do wersji poprawionej~~ (zastąpione przez D-040), a wersja poprawiona ma na dole „Zobacz wersję do testu”. Nowe pole `allyComment`: jeden komentarz Ally na test, po werdykcie (w 6A raz, po wszystkich werdyktach platform). Zastępuje podpisy linków z D-028 i link do bliźniaczej wersji (product.md 6, punkt 8). |
| D-038 | 2026-11-29 | **Adresy dem nie zdradzają odpowiedzi** (aktualizacja D-019): wersja do testu `/demo/06/6a` (bez przyrostka), wersja poprawiona `/demo/06/6a-fixed`, pojedynczy test `/demo/06/6d`, etapy `/demo/07/7a-1`, `/demo/07/7a-2`, `/demo/07/7a-3` i końcowy, dobry etap `/demo/07/7a-fixed`, kilka wersji poprawionych `/demo/07/7e-fixed-focus`, `/demo/07/7e-fixed-status`. Jeden wzór we wszystkich scenariuszach. |
| D-039 | 2026-11-29 | **Ikony przy linkach do dem:** lupa (link do wersji do testu, także „Zobacz wersję do testu”), zaznaczenie w kółku (link do wersji poprawionej), strzałka w lewo (link powrotu, „Wróć do testu 6A”, zamiast znaku „←”). Ta sama ikona zawsze znaczy to samo na całej stronie. SVG w obrysie, `stroke="currentColor"`, `aria-hidden="true"` i `focusable="false"`, ok. 1.25em, zawsze obok tekstu, nigdy zamiast niego. Linki pozostają podkreślone. Emoji tylko dla flag werdyktu. Ikony skopiowane z Lucide (licencja ISC), bez zależności od biblioteki. |
| D-040 | 2026-11-29 | **Strona wersji do testu ma na dole link „Zobacz wersję poprawioną”** (z ikoną zaznaczenia w kółku), po „Co mówi czytnik ekranu”. Zastępuje w D-037 zasadę, że wersja do testu nie linkuje do wersji poprawionej. Link jest na samym dole, po teście, więc nie przeszkadza w samodzielnym sprawdzeniu. Pojedynczy test bez wersji poprawionej (np. 6D) nie ma tego linku. Na karcie testu link „Wersja poprawiona” zostaje na końcu karty, a pod opisem nadal jest tylko „Wersja do testu”. |
| D-042 | 2026-11-29 | **Linki ze strony demo do strony randki mówią, dokąd prowadzą.** Na górze (wszystkie strony demo): „Wróć do randki 6” (ze strzałką), prowadzi do karty testu; zastępuje „Wróć do testu 6A” z D-037, bo użytkownik już jest na teście. Na samym końcu strony wersji do testu (także 6D): „Wróć do randki i oceń kandydata” albo „…kandydatkę” (z `candidateLabel`), bez ikony. Prowadzi do grupy „Twój werdykt” tego testu, a fokus trafia na tę grupę (bez platformy: na „Na czym testujesz?”). Dwa różne teksty, bo linki prowadzą w różne miejsca. Wersja poprawiona nie ma drugiego linku, bo jej nie oceniamy. |
| D-043 | 2026-11-30 | **Testy automatyczne:** Playwright (`pnpm test`) i axe (`@axe-core/playwright`) tylko jako zależności deweloperskie, na Google Chrome zainstalowanym lokalnie (bez pobierania przeglądarek). Nie trafiają na stronę i nie działają w buildzie Netlify (`PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD`). Test axe obejmuje wszystkie strony poza wersjami do testu z celowym błędem. |
| D-044 | 2026-11-30 | **Zasady stron demo z pilotu:** (1) komunikat po własnym przeładowaniu wersji do testu stoi tuż przed formularzem i jest zwykłą treścią, nie regionem na żywo; (2) komunikaty o stanie mówią też, co zmieniło się na stronie (KS 4.1.3); (3) „Co sprawdzić” w trzech grupach: Mysz, Klawiatura (bez czytnika ekranu), Czytnik ekranu („NVDA:”, „VoiceOver:”, „TalkBack:”), ta sama lista na obu wersjach; (4) odczyty na stronie demo tylko dla tej wersji, bez nazw wersji, bez wierszy „nie dotyczy”, z „(Twoja platforma)” tylko do odczytu. |
| D-045 | 2026-11-30 | **Polskie nazwy kryteriów WCAG** z tłumaczenia https://wcag.irdpl.pl/guidelines/22/ (np. 3.2.2 „Podczas wprowadzania danych”), także gdy scenariusz podaje inne brzmienie. |
| D-046 | 2026-11-30 | **Scalanie i pull requesty tylko na prośbę PO.** Claude Code commituje na gałęzi roboczej. Scala z `main` albo tworzy pull request tylko, gdy PO wyraźnie o to poprosi; w przeciwnym razie na koniec zadania pyta, co zrobić. Zmienia kryterium 7 pilota (product.md 8). |
| D-047 | 2026-11-30 | **Zestaw testowy macOS: VoiceOver + Chrome** zamiast VoiceOver + Brave (zastępuje tę część D-021). Zestawy: NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android). Identyfikator platformy w kodzie zostaje `macos`, więc zapisane werdykty działają dalej. Wyniki sprawdzone wcześniej na VoiceOver + Brave zostają zapisane jako takie i trzeba je potwierdzić na Chrome. |

## Otwarte (do decyzji)

| ID | Temat | Propozycja | Kiedy zdecydować |
|---|---|---|---|
| O-002 | Ilustracje kandydatów | Na start bez ilustracji albo proste SVG. Grafik później | po pilocie |
| O-003 | Poprawki w wytycznych (`guidelines/proposed-corrections.md`) | **PO przegląda je osobno.** Do czasu decyzji scenariusze używają oryginalnego brzmienia i oznaczają miejsca, których dotyczy poprawka | przed paczką A |
| O-004 | Motyw „poprawki, która psuje coś innego” w randce 8 | Rozpisane oba warianty w `scenarios/date-08.md`, sekcja 0. Rekomendacja: wariant B (historia poprawki) | przed budową randki 8 |
| O-007 | Randka 12, scena 12E: wyjątek od zasady jednego błędu (cały wzorzec w jednym demie) czy trzy osobne mikro-sceny | Wyjątek, z rozpisaniem cech w „Co sprawdzić” | przed budową randki 12 |
| O-005 | Randka 10 (płatności): pełne demo czy częściowo „Opis przypadku” | Częściowo „Opis przypadku” | paczka C |
| O-006 | Domena: `*.netlify.app` czy własna | do decyzji | przed publikacją |
| O-008 | Kiedy strona staje się publiczna: po zbudowaniu wszystkich 12 randek, czy wcześniej, z randkami dodawanymi stopniowo (wtedy start „od randki 1” wymaga gotowej randki 1) | Publicznie dopiero od gotowych randek 1–6; do tego czasu tylko Deploy Preview | po pilocie |

## Plan etapów

1. **Pilot:** randka 6, szkielet strony, wspólne komponenty, testy na 3 zestawach, decyzja go/no-go.
2. **Paczka A:** randki 1, 2, 8. Scenariusze gotowe (`scenarios/date-01.md`, `date-02.md`, `date-08.md`), czekają na akceptację PO.
3. **Paczka B:** randki 3, 4, 9.
4. **Paczka C:** randki 5, 10, 11.
5. **Paczka D:** randki 7 i 12. Scenariusze gotowe (`scenarios/date-07.md`, `date-12.md`), czekają na akceptację PO i decyzję go po pilocie.
6. **Strony zbiorcze:** start, bilans randek (checklista), finał „Ten jedyny”.
7. **Audyt własny**, przegląd tonu, publikacja i domena.
