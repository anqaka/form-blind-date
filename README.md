# Randka w ciemno z formularzem

Strona edukacyjna o ręcznym testowaniu dostępności formularzy, w formie serii randek. Każdy kandydat to formularz, a Twoim zadaniem jest sprawdzić, czy jest taki, za jakiego się podaje.

**Strona:** https://form-blind-date.netlify.app/

## O projekcie

Zamiast suchej listy kryteriów masz serię randek. Każda randka to jeden obszar testowania formularzy (np. etykiety, instrukcje, komunikaty o błędach, autouzupełnianie). Większość testów ma wersję do testu z celowym błędem i wersję poprawioną. Niektórzy kandydaci są w porządku: wtedy jest tylko wersja do testu. Testujesz je samodzielnie myszą, klawiaturą, czytnikiem ekranu i w DevTools, wydajesz werdykt (czerwona flaga, żółta flaga, do przegadania, zielona flaga) i porównujesz go z werdyktem swatki Ally.

Strona jest dla testerów i audytorów, ale też dla programistów, projektantów i wszystkich, którzy chcą zrozumieć, jak formularz działa z klawiaturą i czytnikiem ekranu.

Obecnie dostępne są randki 1–9 i bilans randek z checklistą do audytu. Randki 10–12 i finał są w przygotowaniu.

**Ważne:** wersje do testu celowo zawierają błędy dostępności. Nie kopiuj z nich kodu.

## Jak powstał

Projekt hobbystyczny Anny Karoń, oparty na jej wytycznych audytowych opracowanych przez lata pracy przy audytach dostępności, w oparciu o WCAG. Przy scenariuszach i kodzie pomagała sztuczna inteligencja (Claude). Treści i dema autorka sprawdza sama, także z czytnikami ekranu. To nie jest oficjalny standard ani zamiennik profesjonalnego audytu.

Odczyty czytników ekranu pochodzą z trzech zestawów: NVDA + Chrome (Windows), VoiceOver + Chrome (macOS) i TalkBack + Chrome (Android).

## Technologia

- [Astro](https://astro.build/) i TypeScript, wyłącznie statyczna strona (bez backendu i bazy danych)
- Tailwind CSS 4
- Dane użytkownika (werdykty, checklista, wybrany tryb kolorów) tylko w przeglądarce (`localStorage`), nic nie jest wysyłane
- Bez cookies, analityki i zasobów z zewnątrz
- Testy automatyczne: Playwright i axe
- Hosting: Netlify

## Uruchomienie lokalne

Wymagania: Node 26 (wersja w `.nvmrc`) i [pnpm](https://pnpm.io/).

| Polecenie | Co robi |
|---|---|
| `pnpm install` | instaluje zależności |
| `pnpm dev` | podgląd lokalny pod http://localhost:4321 |
| `pnpm build` | buduje statyczną stronę do `dist/` |
| `pnpm preview` | podgląd zbudowanej wersji |
| `pnpm test` | testy automatyczne (Playwright i axe, na lokalnym Chrome) |

## Struktura

- `src/content/dates/`: treść stron randek
- `src/data/`: teksty i dane dem, werdyktów i stron
- `src/pages/demo/`: strony dem (wersje do testu i wersje poprawione)
- `docs/`: dokumentacja produktu, scenariusze randek i rejestr decyzji (nie jest publikowana na stronie)
- `tests/`: testy Playwright

## Dostępność

Strona ma spełniać WCAG 2.2 na poziomie AA. Jedyny wyjątek to celowe błędy w wersjach do testu, opisane w scenariuszach. Jeśli znajdziesz błąd dostępności poza nimi, [zgłoś go](https://github.com/anqaka/form-blind-date/issues/new). Więcej: [ACCESSIBILITY.md](ACCESSIBILITY.md).

## Kontakt i zgłoszenia

- Błędy, pomysły na randki, inne zdanie niż Ally: [zgłoszenie na GitHubie](https://github.com/anqaka/form-blind-date/issues/new)
- [LinkedIn: Anna Karoń](https://www.linkedin.com/in/anna-karon/)

## Licencja

- **Kod** (komponenty, skrypty, style, konfiguracja i testy): [MIT](LICENSE).
- **Treści** (teksty widoczne na stronie: scenki, werdykty, kroki testowania, odczyty czytników ekranu, strony informacyjne, a także dokumentacja w `docs/`): [CC BY-NC 4.0](LICENSE-CONTENT). Możesz je udostępniać i przerabiać, także na bezpłatnych szkoleniach i zajęciach, z podaniem autorki i źródła. Na wykorzystanie komercyjne potrzebna jest zgoda autorki: [napisz](https://www.linkedin.com/in/anna-karon/).
- Nazwy i cytaty z WCAG (W3C, polskie tłumaczenie) oraz dane z innych źródeł pozostają na licencjach ich autorów.

© 2026 Anna Karoń

---

## In English

*Randka w ciemno z formularzem* ("A blind date with a form") is a Polish-language educational site about manual accessibility testing of web forms, presented as a series of dates. Most tests have a version with a deliberate accessibility bug and a corrected version. Code is licensed under MIT, content under CC BY-NC 4.0.
