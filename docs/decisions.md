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
| D-019 | 2026-11-28 | Nazwy folderów, plików i kodu po angielsku, treść po polsku. Adresy URL oparte na numerach: `/dates/06`, `/demo/06/6a-bad`, `/demo/06/6a-good`. |
| D-020 | 2026-11-28 | Nazwa techniczna projektu (repozytorium, folder, projekt Netlify): **`form-blind-date`**. Tytuł na stronie zostaje po polsku: „Randka w ciemno z formularzem”. |
| D-021 | 2026-11-28 | **Zestawy testowe:** (1) **NVDA + Chrome** (Windows), (2) **VoiceOver + Brave** (macOS, silnik Chromium), (3) **TalkBack + Chrome** (Android). Testy klawiaturą na zestawach 1 i 2, testy gestami na zestawie 3. Firefox i Safari poza zakresem. |
| D-022 | 2026-11-28 | Środowisko: **macOS, Node 26, pnpm 12**. Ta sama wersja Node lokalnie i na Netlify (`.nvmrc`, `NODE_VERSION`). |

## Otwarte (do decyzji)

| ID | Temat | Propozycja | Kiedy zdecydować |
|---|---|---|---|
| O-001 | Reguła w raporcie z audytu przy różnicach platform | Zgłaszamy najwyższą krytyczność i podajemy platformę | przed paczką A |
| O-002 | Ilustracje kandydatów | Na start bez ilustracji albo proste SVG. Grafik później | po pilocie |
| O-003 | Poprawki w wytycznych (`guidelines/proposed-corrections.md`) | Zaakceptować wszystkie | przed paczką A |
| O-004 | Motyw „poprawki, która psuje coś innego” poza randką 7 (np. w randce 8) | Rozważyć przy scenariuszach paczki A | paczka A |
| O-005 | Randka 10 (płatności): pełne demo czy częściowo „Opis przypadku” | Częściowo „Opis przypadku” | paczka C |
| O-006 | Domena: `*.netlify.app` czy własna | do decyzji | przed publikacją |

## Plan etapów

1. **Pilot:** randka 6, szkielet strony, wspólne komponenty, testy na 3 zestawach, decyzja go/no-go.
2. **Paczka A:** randki 1, 2, 8.
3. **Paczka B:** randki 3, 4, 9.
4. **Paczka C:** randki 5, 10, 11.
5. **Paczka D:** randki 7 i 12 (scenariusze już opisane w czacie, do przeniesienia do `docs/scenarios/`).
6. **Strony zbiorcze:** start, bilans randek (checklista), finał „Ten jedyny”.
7. **Audyt własny**, przegląd tonu, publikacja i domena.
