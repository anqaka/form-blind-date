# Randka w ciemno z formularzem: instrukcje dla Claude Code

## O projekcie

Statyczna strona edukacyjna zbudowana w Astro. Uczy ręcznego testowania dostępności formularzy przez serię 12 „randek”: każda randka to jeden obszar wytycznych audytowych, a każdy kandydat to formularz z „czerwoną flagą” (błędem) albo „zieloną flagą” (dobrym rozwiązaniem).

- Pełny opis produktu: `docs/product.md`
- Rejestr decyzji (obowiązujący): `docs/decisions.md`
- Scenariusze randek (specyfikacja do budowy): `docs/scenarios/`
- Wytyczne źródłowe: `docs/guidelines/forms-audit.md` + `docs/guidelines/proposed-corrections.md`

**Obecny etap: MVP, randki 1–9 i strony stałe** (D-093). Randki 5 i 7 zaakceptowane i scalone z `main` (pull requesty #8 i #9), `docs/how-to-check` (D-091) też. Poprawka ramki o `aria-atomic` w randce 7 (D-098) i cudzysłowy (D-099) scalone (pull request #10). Teraz wdrożenie decyzji D-100–D-106: układ strony demo (D-104, D-105) oraz „Jak sprawdzić?” i sekcja „Czytniki ekranu” na „Narzędziach” (D-100 (6), D-101, D-102) scalone, przełącznik trybu (D-106) i przepisane kroki randek 1–9 (D-100) scalone. Bilans randek `/summary` (D-107–D-109) scalony (pull request #11). Dalej: pozostałe strony stałe. Paczki A (randki 1, 2, 8) i B (randki 3, 4, 9) zakończone i scalone z `main`; pilot z randką 6 zakończony: GO (D-052).
Buduj tylko randki z bieżącego etapu i tylko tę, o którą prosi PO. **Randek 10, 11 i 12 nie budujemy przed końcem MVP**, dopóki `docs/decisions.md` nie zmieni etapu. Strona startowa i lista randek pokazują niezbudowane randki jako nieklikalne: randki 10–12 „W przygotowaniu” ze zdaniem „Ally ustala termin, prawdopodobnie dopiero po Nowym Roku.” (D-093).

## Zawsze, przy każdym zadaniu

1. Przeczytaj ten plik, `docs/product.md`, `docs/decisions.md` i scenariusz, którego dotyczy zadanie.
2. **Najpierw przedstaw plan** i poczekaj na akceptację. Dopiero potem zmieniaj pliki. Wyjątek: drobne poprawki, o które poproszono wprost.
3. Product Owner pracuje z Claude Code pierwszy raz. **Tłumacz prostym językiem**, co robisz i dlaczego. Zanim uruchomisz polecenie w terminalu, powiedz w jednym zdaniu, co ono zrobi.
4. Po zakończeniu: krótko podsumuj zmiany i **podaj listę kroków do ręcznego przetestowania** (klawiatura, NVDA + Chrome, VoiceOver + Chrome, TalkBack), z adresami stron w podglądzie lokalnym.
5. Jeśli scenariusz jest niejasny, sprzeczny albo coś jest technicznie niewykonalne: **zapytaj, nie zgaduj**.

## Technologia

- **Astro** (najnowsza stabilna wersja), **TypeScript**, wyłącznie statyczny output. Bez SSR, backendu, bazy danych i kont użytkowników. **Dane użytkownika tylko w przeglądarce (`localStorage`; stan „Co sprawdzić” w `sessionStorage`, D-104)**, nic nie jest wysyłane (D-029, D-033).
- **JavaScript jest dozwolony** (D-029). Twardy zakaz: baza danych i backend.
- **Menedżer pakietów: pnpm.** Nigdy nie używaj npm ani yarn i nie twórz `package-lock.json` ani `yarn.lock`. W `package.json` ustaw pole `packageManager` (aktualna wersja pnpm).
- **Node 26** (wersja na komputerze Product Ownera). Wpisz `26` do `.nvmrc` i ustaw tę samą wersję dla Netlify w `netlify.toml` (`NODE_VERSION`), żeby lokalnie i na Netlify budowało się na tym samym Node. Wersję pnpm w polu `packageManager` ustaw na zainstalowaną lokalnie (`pnpm --version`).
- **Skrypty i wyspy Vue (D-030):**
  - **Domyślnie TypeScript w `<script>` komponentów Astro.**
  - **Vue (wyspy) z umiarem**, tylko dla interfejsu aplikacji ze stanem współdzielonym albo dynamicznie renderowanymi listami: werdykty testera z porównaniem. Bilans randek jest bez Vue (D-108). Inne frameworki (React, Svelte…) nie.
  - **Dema formularzy zawsze bez frameworka**, w czystym DOM, bo muszą dokładnie odtwarzać zachowanie (fokus, regiony live, kolejność w DOM).
  - **Walidacja w demach: własny kod**, bez bibliotek.
  - **Zanim dodasz Vue**, wyjaśnij Product Ownerowi, dlaczego jest potrzebne i dlaczego zwykły `<script>` nie wystarczy.
- **Style (Tailwind, D-025):**
  - Tailwind 4 przez wtyczkę `@tailwindcss/vite` w `astro.config.mjs` (to instaluje `astro add tailwind`), budowany lokalnie, bez CDN. Nie używaj starej integracji `@astrojs/tailwind` (tylko Tailwind 3).
  - **Kolory tylko z tokenów** w `src/styles/global.css` (`@theme`; domyślna paleta Tailwinda jest wyłączona). Każdy token ma sprawdzony kontrast: 4.5:1 tekst, 3:1 elementy interfejsu i fokus. Nowy kolor = nowy token ze sprawdzonym kontrastem w obu trybach.
  - **Tryb ciemny:** każdy token ma obie wartości w jednym miejscu, `light-dark(jasna, ciemna)` w `@theme`. Którą widać, decyduje `color-scheme` na `<html>`: `light dark` bez wyboru (system), `light` albo `dark` po wyborze (`data-theme` na `<html>`, ustawiany przed pierwszym wyświetleniem przez skrypt inline w `<head>` w `BaseLayout`). Komponenty nie potrzebują klas `dark:`. Wariant `dark:` tylko wyjątkowo; `@custom-variant dark` w `global.css` idzie za tą samą zasadą (wybór albo system bez wyboru).
  - **Przełącznik trybu (D-106):** przycisk „Tryb ciemny” w nagłówku (`aria-pressed`, ikona księżyca, tekst się nie zmienia). Domyślnie jak w systemie; wybór użytkownika zapisany w `localStorage` i obowiązuje na wszystkich stronach, także na stronach dem. Tokeny zmieniają wartości według systemu albo według wyboru. Bez osobnej kontrolki „jak w systemie”.
  - **Fokus:** wspólny obrys `:focus-visible` w `global.css`. Nigdy nie usuwaj obrysu (`outline-none`) bez widocznego zamiennika.
  - **Ruch:** `prefers-reduced-motion` wyłącza animacje globalnie w `global.css`. Nowe animacje i przejścia dodatkowo tylko z wariantem `motion-safe:`.
  - Tekst ukryty wizualnie, ale czytany przez czytnik: `sr-only`.
  - **Druk:** wspólne style w `@media print` w `global.css` (czarno na białym niezależnie od wybranego trybu, adresy linków). Elementy do ukrycia na wydruku: `print:hidden`.
  - Powtarzające się zestawy klas wydzielaj do komponentów Astro zamiast kopiować długie listy klas między plikami.
- Treść randek w **Content Collections** (`src/content/dates/`), schemat w `src/content.config.ts`.
- **Hosting: Netlify** (build: `pnpm build`, publish: `dist`). Konfiguracja w `netlify.toml`.
- **Testy automatyczne (D-043):** Playwright i axe tylko jako zależności deweloperskie (`devDependencies`), na lokalnym Chrome. Nigdy nie trafiają na stronę ani do builda na Netlify. Uruchamianie: `pnpm test`.
- **Zero zasobów z zewnątrz:** bez CDN, fontów Google, zewnętrznych skryptów, cookies i analityki. Fonty systemowe.

## Nazewnictwo

- Foldery, pliki, komponenty, zmienne, klasy CSS, nazwy gałęzi i opisy commitów: **po angielsku**.
- Cała treść widoczna dla użytkownika: **po polsku**. `<html lang="pl">`.
- Adresy URL oparte na numerach: `/dates/06`, wersja do testu `/demo/06/6a`, wersja poprawiona `/demo/06/6a-fixed` (decyzje D-019, D-038). Adresy dem nie zdradzają odpowiedzi.

### Docelowa struktura

```
src/
  content.config.ts
  content/dates/06.md            # treść strony randki (frontmatter + sekcje)
  data/wcag.ts                   # KS: numer, nazwa PL, poziom, link do W3C
  data/dates.ts                  # lista 12 randek (numer, tytuł, kandydat, status)
  layouts/BaseLayout.astro
  layouts/DemoLayout.astro
  components/
    Verdict.astro                # werdykt flagowy (także osobny dla każdej platformy)
    TestSteps.astro              # „Jak sprawdzić?” / zwinięte „Co sprawdzić”
    YourTurn.astro               # „Twoja kolej”: karty testów, czyszczenie
    SceneCard.astro              # karta testu: „Wersja do testu”, „Twój werdykt”, „Werdykt swatki Ally”
    TesterVerdict.astro          # „Twój werdykt” + „Porównaj z Ally”
    DemoLinkList.astro           # linki do dem z ikonami (wersja do testu / poprawiona)
    Icon.astro, IconLink.astro   # ikony SVG (Lucide) przy linkach
    DemoReadings.astro           # „Co mówi czytnik ekranu” na stronach demo
    CheatSheet.astro             # „Ściąga”: KS, techniki, linki
    DateNav.astro                # poprzednia / następna randka
    demos/ReloadNotice.astro     # komunikat po przeładowaniu w wersji do testu (nie region na żywo)
    demos/06/*.astro             # formularze testów 6A–6D (wspólne dla obu wersji)
  data/demos/                    # teksty i dane dem (06a.ts…), demoPage.ts
  scripts/testerStore.ts         # werdykty testera w localStorage (bez platformy, D-058)
  scripts/checklistStore.ts      # zaznaczenia checklisty bilansu (stałe id kroków, D-107)
  data/summaryTexts.ts           # teksty bilansu i „Co na to swatka Ally?” (progi, D-109)
  pages/
    index.astro
    dates/index.astro
    dates/[slug].astro
    summary.astro                # bilans randek (D-107, bez Vue: D-108)
    demo/06/...                  # strony dem randki 6 (6a, 6a-fixed, …, 6d)
  styles/global.css
tests/                           # testy Playwright (pnpm test)
docs/                            # dokumentacja produktu (nie jest publikowana)
```

## Dostępność strony (warunek konieczny)

Strona o dostępności z błędami dostępności traci wiarygodność.

- Strona spełnia **WCAG 2.2 AA**. Jedyny wyjątek: celowy błąd w złej wersji demo, i tylko ten jeden, opisany w scenariuszu.
- Semantyczny HTML przed ARIA. Jeden `h1` na stronę, logiczna hierarchia nagłówków, landmarki (`header`, `nav`, `main`, `footer`), link „Przejdź do treści”.
- Obszary dotyku co najmniej 24 × 24 px (KS 2.5.8), bo testujemy też na telefonie z TalkBack.
- Wyraźnie widoczny fokus. Kontrast co najmniej 4.5:1 dla tekstu i 3:1 dla elementów interfejsu i fokusa.
- Działa przy powiększeniu do 400% i szerokości 320 px, bez przewijania w poziomie.
- Obsługa `prefers-color-scheme` (tryb ciemny, z przełącznikiem „Tryb ciemny”, D-106) i `prefers-reduced-motion`.
- Werdykty (flagi) zawsze mają tekst. Emoji to tylko dodatek, oznaczony `aria-hidden="true"`. Nigdy nie przekazuj znaczenia samym kolorem.
- Ikony (D-039): SVG w obrysie, w kolorze tekstu, `aria-hidden="true"` i `focusable="false"`, zawsze obok tekstu, nigdy zamiast niego; emoji tylko dla flag. Ta sama ikona zawsze znaczy to samo: lupa = link do wersji do testu, zaznaczenie w kółku = link do wersji poprawionej, strzałka w lewo = link powrotu, flaga (Lucide `flag`) = link do oceny, czyli do grupy „Twój werdykt” (D-105), księżyc (Lucide `moon`) = tryb ciemny (D-106), przełącznik (własny rysunek `SwitchIcon`: wyłączony = pusty kontur z kółkiem po lewej, włączony = wypełniony z kółkiem po prawej) = stan przycisku przełączającego, za tekstem (D-106), kwadrat ze strzałką wychodzącą w prawo w górę (Lucide `external-link`) = link zewnętrzny. W demach wykrzyknik w kółku (Lucide `circle-alert`) = komunikat o błędzie w formularzu (D-065), nigdy przy linku.
- **Linki zewnętrzne (D-049):** zawsze przez komponent `ExternalLink`: `target="_blank"` z `rel="noopener"`, ikona „link zewnętrzny” na końcu linku (po tekście) (`aria-hidden="true"`, `focusable="false"`), ukryty tekst „ (otwiera się w nowej karcie)” po widocznym tekście (nazwa dostępna zaczyna się od widocznego tekstu) i podpowiedź „Otwiera się w nowej karcie” przy najechaniu i fokusie (znika po Esc, nie zasłania linku). Nigdy zwykłe `<a>` do innej domeny.
- `@media print` dla stron randek (czytelny wydruk bez nawigacji).
- **Słowa angielskie (D-057):** oznaczaj `lang="en"`, żeby czytnik wymawiał je poprawnie. W tekstach z treści (scenariusze, dane, frontmatter) znacznik `{en:ghosting}`, w Markdownie i w szablonach `<span lang="en">…</span>`.
  - **Oznaczaj:** słowa angielskie i angielskie nazwy produktów: ghosting, catfishing (także tytuł randki 4 w nagłówkach), DevTools, Lighthouse, axe DevTools, ARC Toolkit, WAVE, VoiceOver, TalkBack, Voice Access, Colour Contrast Analyser; angielskie tytuły stron w linkach (np. „Labeling Controls”).
  - **Nie oznaczaj:** skrótowców (NVDA, WCAG, ARIA), kodu (już w `<code>`), słów, które weszły do polszczyzny i odmieniają się po polsku (e-mail, newsletter, SMS, placeholder, także Placeholder jako imię postaci), marek obecnych w codziennej polszczyźnie (Chrome, Windows, Android, macOS, GitHub, LinkedIn).
  - Tytułu strony (`<title>`) nie da się oznaczyć częściowo, więc tam bez oznaczenia.

## Zasady dem (najważniejsze)

1. **Jeden błąd na demo.** Zła wersja zawiera wyłącznie błąd opisany w scenariuszu, a wszystko inne jest w niej poprawne.
2. **Para bliźniaków.** Zła i dobra wersja mają identyczną treść, układ i pola. Różnią się tylko badaną cechą. Wspólne fragmenty wydziel do komponentów, żeby wersje się nie rozjechały.
3. **Każde demo to osobna, pełna strona** pod `/demo/...`, z `DemoLayout`, który zawiera:
   - tytuł strony, który nie zdradza odpowiedzi: „Test 6A: Dokąd jedziemy? · Wersja do testu · Randka w ciemno z formularzem” (albo „… · Wersja poprawiona · …”); `h1` jak w scenariuszu testu,
   - okruszki nad `h1`: „Randka 6 › Test 6A” („Randka 6” to link, „Test 6A” to bieżąca strona),
   - baner (tekstem, nie tylko kolorem): „Wersja do testu. Ta strona jest częścią ćwiczenia i może zawierać celowe błędy.” albo „Wersja poprawiona. Tak powinno to działać.” (D-037),
   - link „Wróć do randki 6” (ze strzałką w lewo jako ikoną), dostępny z klawiatury **przed** formularzem demo, prowadzi do karty testu na stronie randki (D-042),
   - informację: „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”,
   - **kolejność (D-104):** okruszki → `h1` → „Wróć do randki N” → baner → (linia etapu) → „Ten formularz niczego nie wysyła…” → „Co sprawdzić” (zwinięte, stan w `sessionStorage` dla testu) → kontekst → formularz → „Co mówi czytnik ekranu” → „Co dalej z kandydatem?”,
   - na dole, na wersji do testu i na wersji poprawionej (także na etapach i w teście pojedynczym), nagłówek `h2` „Co dalej z kandydatem?” albo „Co dalej z kandydatką?” (z `candidateLabel`, D-105), a pod nim:
     - jako pierwszy (D-060): „Wróć do randki i oceń kandydata” (albo „kandydatkę”), prowadzi do grupy „Twój werdykt” tego testu (D-042); z wersji poprawionej testu etapowego albo z kilkoma wersjami poprawionymi do pierwszej grupy werdyktu w karcie testu. Wygląda jak przycisk: `ButtonLink` w wariancie wypełnionym (główne działanie, jedno na stronę), z ikoną flagi przed tekstem (D-105),
     - pod nim link do drugiej wersji (D-040): „Zobacz wersję poprawioną” na wersji do testu, „Zobacz wersję do testu” na wersji poprawionej. Pojedynczy test bez wersji poprawionej (np. 6D) go nie ma.
4. **Nic nie opuszcza przeglądarki.** Formularze wysyłają się metodą GET do tej samej strony albo są przechwytywane w JS.
5. **Żadnych pułapek klawiaturowych**, także w złych wersjach.
6. Strony demo mają `<meta name="robots" content="noindex">`.
7. **Buduj dokładnie według scenariusza.** Teksty (etykiety, komunikaty, nagłówki) bierz ze scenariusza dosłownie. Nie dodawaj zachowań, których scenariusz nie opisuje.
8. **Po przeładowaniu w wersji do testu** komunikat (np. „Jedziemy: W góry!”) jest zwykłą treścią strony tuż przed formularzem, **nie regionem na żywo** (D-044).
9. **Komunikaty o stanie** mówią też, co zmieniło się na stronie, jeśli ta zmiana nie jest ogłaszana inaczej (KS 4.1.3, D-044).
10. **„Co sprawdzić” (D-100):** grupy (Narzędzia), Mysz, Klawiatura (bez czytnika ekranu), Czytnik ekranu: komputer, Czytnik ekranu: telefon; ta sama lista na obu wersjach (D-044). Grupa „Narzędzia” tylko w testach, które jej wymagają, zawsze na początku (D-050, D-055).
    - **Kroki czytnika są ogólne:** co zrobić i co sprawdzić, nie którymi klawiszami albo gestami. Bez skrótów konkretnych czytników („VO + spacja”, „NVDA + F7”); obsługę czytników opisuje strona „Narzędzia”. Czasowniki: „przejdź do”, „przeglądaj opcje” (bez zatwierdzania), „otwórz listę”, „wybierz i zatwierdź”, „aktywuj” (przycisk, pole wyboru, link), „wpisz”. Dopisek „(Android: …)” albo „(iPhone: …)” tylko, gdy zachowanie systemu jest inne i nie da się go opisać ogólnie. Wzór: test 6A w `docs/product.md`, sekcja 6.
    - W grupie Klawiatura klawisze zostają, bo to one są testowane.
    - Kroki czytnika podają te same dane i działania co Mysz i Klawiatura (wartości, opcje, kiedy wysłać), bez zbędnych szczegółów obsługi telefonu. Bez odwołań do zmysłów: „Zanotuj, co ogłasza czytnik” (nie „co słychać”), „zweryfikuj wizualnie” (nie „spójrz na ekran”).
    - Gdy w krokach jest grupa czytnika, `TestSteps` dodaje na górze linię „Kroki mówią, co sprawdzić, a nie którymi klawiszami. Jak obsługiwać czytnik ekranu” (link do `/tools#czytniki-ekranu`).
    - Odczyty („Co mówi czytnik ekranu”) bez zmian: NVDA, VoiceOver, TalkBack (punkt 12).
11. **Komunikaty o błędach (D-082, D-084–D-087, D-089):** fokus po wysłaniu zostaje na przycisku. Każdy region na żywo (`role="status"`) istnieje od załadowania strony (pusty, nigdy `display:none`), ma jawny `aria-atomic="true"` (także przy rolach, D-098) i **nie ma** `aria-relevant`. Informacja ogłaszana przez region na żywo jest też widoczna.
    - **Formularz z jednym sprawdzanym polem:** komunikat pod polem, w regionie na żywo powiązanym z polem przez `aria-describedby` (wzór z randki 2).
    - **Więcej pól:** komunikaty pod polami bez regionu na żywo (powiązane przez `aria-describedby`), a pod przyciskiem jeden region na żywo z podsumowaniem: „Popraw pole: [etykieta].”, „Popraw pola: [etykieta], [etykieta].” (do 3 pól), powyżej tylko liczba („Popraw 5 pól w formularzu.”), `src/scripts/errorSummary.ts`. Komunikaty o całym formularzu w tym samym miejscu.
    - **Podsumowanie błędów z linkami do pól** (D-091, D-095): fokus po wysłaniu przechodzi na podsumowanie (test 7D). Bez linków fokus zostaje na przycisku, jak wyżej.
    - **W trakcie wpisywania:** nowy albo zmieniony komunikat dopiero po przerwie w pisaniu (`src/scripts/typingPause.ts`), znikający od razu. Po przycisku bez przerwy.
12. **Odczyty czytnika ekranu** („Co mówi czytnik ekranu”) bez znaku „≈”. Pod nagłówkiem sekcji zawsze jedna linia: „Przybliżony odczyt. Służy jako informacja dla osób, które nie korzystają z czytnika ekranu na co dzień, a nie jako dokumentacja poszczególnych czytników. Może się różnić w zależności od czytnika, przeglądarki i systemu.” (D-061, D-063). Gdy wszystkie czytniki mówią to samo, sam tekst, bez nazw czytników. Jedno pole na sytuację: pogrubiona sytuacja, tekst wspólny dla wszystkich czytników, potem czytniki, które mówią co innego, w osobnych wierszach z samą nazwą czytnika („NVDA”, „VoiceOver”, „TalkBack”, razem np. „NVDA i TalkBack”), zawsze w kolejności NVDA, VoiceOver, TalkBack, a na końcu tego samego pola komentarz dla wszystkich czytników (D-068). Odczyty bierz ze scenariusza dosłownie. **Nigdy nie wymyślaj odczytów.** Bez dopisku „(Twoja platforma)”: strona nie zna platformy testera (D-058).

## Ton i treść

- Teksty scen, werdyktów i komunikatów pochodzą ze scenariusza. Nie dopisuj własnych żartów bez prośby.
- Śmiejemy się z formularzy, nigdy z ludzi ani z niepełnosprawności.
- Użytkownik to „Ty”, bez założeń o płci. Unikaj form rodzajowych w tekstach skierowanych do „Ty”, chyba że scenariusz podaje je dosłownie.
- **Cudzysłowy (D-099):** zawsze polskie „…”. »…« tylko wewnątrz „…” (np. w komentarzu Ally, który strona otacza „…”).
- Narratorka: **Ally**, swatka (gra słów: a11y).
- **Forma „ja” (D-113):** pierwsza osoba (głos autorki) tylko na stronie „O stronie”. Na pozostałych stronach „my” albo forma bezosobowa („autorka”, „w projekcie”). Nie dotyczy kwestii Ally ani przycisków z perspektywy użytkownika („Wyczyść moje werdykty”).
- W tekstach dla użytkownika ćwiczenie to „test” („Test 6A”). Słowo „scena” tylko w sekcji „Scena”, czyli w opowieści (D-037).
- Polskie nazwy kryteriów WCAG z tłumaczenia na https://wcag.irdpl.pl/guidelines/22/ (np. 3.2.2 „Podczas wprowadzania danych”), także gdy scenariusz podaje inne brzmienie (D-045).
- **VoiceOver na macOS:** skrót VO + U to „lista elementów (VO + U)”, nigdy „pokrętło”. „Pokrętło” tylko dla VoiceOver na iPhonie (D-071).
- **„Jak sprawdzić?” (D-091):** w krokach tylko rozwiązania, które pokazują testy randki. Inne dobre praktyki (np. sposoby spotykane na innych stronach) w ramce „Z życia audytora” pod krokami.
- Numery wewnętrzne (D-…, P-…, O-…) i fragmenty oznaczone „🔧 Notatka dla zespołu” nigdy nie trafiają na stronę (D-027).

## Git

- **Jedna gałąź i jeden pull request na randkę** (D-054), np. `feat/date-01`, **jeden commit na test** (1A, 1B…). Wspólne zmiany i dokumentacja w osobnych commitach. Inne zadania: osobna gałąź, małe commity. Opisy commitów po angielsku.
- Na koniec randki: `pnpm test`, wysłanie gałęzi, pull request (Netlify zbuduje Deploy Preview), lista ręcznych testów i link do Deploy Preview.
- **Scalanie z `main` tylko na wyraźną prośbę Product Ownera (D-046).** Pull request randki otwierasz sam (D-054). Przy zadaniach spoza randek zapytaj na koniec: scalić z `main` czy utworzyć pull request?
- Nie commituj `node_modules/`, `dist/`, `.astro/` ani `.env`.

## Polecenia

| Polecenie | Co robi |
|---|---|
| `pnpm install` | instaluje zależności |
| `pnpm dev` | podgląd lokalny pod http://localhost:4321 |
| `pnpm build` | buduje statyczną stronę do `dist/` |
| `pnpm preview` | podgląd zbudowanej wersji |
| `pnpm test` | testy automatyczne (Playwright i axe, na lokalnym Chrome; buduje stronę) |
| `pnpm test:headed` | to samo, z widocznym oknem przeglądarki |

## Słowniczek (PL → nazwy w kodzie)

| PL | EN (kod) |
|---|---|
| randka | date |
| kandydat / kandydatka | candidate |
| scena (mikro-scena) | scene |
| wersja do testu / wersja poprawiona (robocze: zła / dobra) | test / fixed |
| czerwona flaga / żółta flaga / do przegadania | red flag / yellow flag / talk-about |
| werdykt | verdict |
| ściąga | cheat sheet |
| bilans randek | dates summary / checklist |
| opis przypadku | case study |
