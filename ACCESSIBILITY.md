# Dostępność

Ta strona uczy testowania dostępności, więc sama musi być dostępna. Strona dostępności z błędami dostępności traci wiarygodność.

**Strona:** https://form-blind-date.netlify.app/
**Ostatnia aktualizacja:** 10 grudnia 2026

## Cel i standard

Strona jest zgodna z **WCAG 2.2 na poziomie AA**.

**Ocena:** 10 grudnia 2026 r. przeprowadziłam ręczny audyt dostępności według WCAG 2.2 AA. Zakres: strona startowa, randki 1–9 z wersjami do testu i wersjami poprawionymi, bilans randek, strony „O stronie”, „Narzędzia”, „Na czym testować?” i strona błędu 404. Metoda: testy ręczne i automatyczne opisane niżej. Ocena: Anna Karoń, audytorka dostępności.

**Jedyny wyjątek to celowe błędy w wersjach do testu.** Każdy test ma wersję do testu, która zawiera dokładnie jeden celowy błąd dostępności, opisany w scenariuszu randki. Wszystko inne na tej stronie, także w wersji do testu, ma działać poprawnie. Wersje do testu:

- mają na górze baner „Wersja do testu. Ta strona jest częścią ćwiczenia i może zawierać celowe błędy.”,
- mają w tytule strony „Wersja do testu”,
- nie są indeksowane przez wyszukiwarki (`noindex`),
- nie zawierają pułapek klawiaturowych, nawet jeśli testowany błąd dotyczy klawiatury.

Wersje poprawione i pozostałe strony (strona startowa, strony randek, bilans randek, strony informacyjne) nie mają celowych błędów.

## Jak testuję

Regularnie testuję dostępność w projekcie.

**Testy ręczne** (wykonuję je sama, jako audytorka dostępności):
- obsługa wyłącznie klawiaturą: kolejność fokusu, widoczny fokus, brak pułapek,
- czytniki ekranu na trzech zestawach:
  - NVDA + Chrome (Windows),
  - VoiceOver + Chrome (macOS),
  - TalkBack + Chrome (Android),
- ręczny przegląd według WCAG 2.2 AA, m.in. powiększenie do 200% i 400%, szerokość 320 px, kontrast, tryb jasny i ciemny, ograniczenie ruchu, wydruk.

**Testy automatyczne** (przy każdej zmianie, `pnpm test`):
- Playwright z axe na stronach w trybie jasnym i ciemnym,
- testy zachowania: fokus, regiony na żywo, nazwy dostępne, kotwice, brak przewijania w poziomie przy 320 px.

Testy automatyczne wyłapują tylko część problemów, dlatego każdą randkę sprawdzam też ręcznie.

## Co robi strona

- Semantyczny HTML przed ARIA, jeden `h1` na stronę, logiczne nagłówki i landmarki, link „Przejdź do treści”.
- Wyraźny fokus i kontrast co najmniej 4,5:1 dla tekstu oraz 3:1 dla elementów interfejsu i fokusa, w obu trybach.
- Tryb jasny i ciemny: domyślnie według ustawień systemu, z przełącznikiem w nagłówku.
- `prefers-reduced-motion` wyłącza animacje.
- Obszary dotyku co najmniej 24 × 24 px, większość przycisków i linków co najmniej 44 px wysokości.
- Werdykty (flagi) zawsze mają tekst. Emoji to tylko dodatek, ukryty przed czytnikami. Znaczenie nigdy nie jest przekazywane samym kolorem.
- Słowa angielskie są oznaczone `lang="en"`, żeby czytniki wymawiały je poprawnie.
- Linki zewnętrzne zapowiadają, że otwierają się w nowej karcie.
- Bez zasobów z zewnątrz, cookies i analityki. Dane użytkownika zostają w przeglądarce.

## Znane ograniczenia

- **Zakres zestawów testowych.** Nie testuję strony z JAWS-em, VoiceOverem na iPhonie ani w przeglądarkach Safari, Firefox i Edge. Wyniki na innych zestawach mogą się różnić. Dlaczego taki zakres, piszę na stronie [Na czym testować?](https://form-blind-date.netlify.app/test-setups).
- **Odczyty czytników ekranu** w sekcjach „Co mówi czytnik ekranu” są przybliżone i ujednolicone. Pochodzą z trzech zestawów wymienionych wyżej i mogą się różnić w zależności od wersji czytnika, przeglądarki i systemu.
- **Opisy dla iPhone’a** na stronie „Narzędzia” powstały na podstawie dokumentacji Apple i nie sprawdziłam ich jeszcze na iPhonie. Strona mówi o tym wprost.
- **Strony zewnętrzne**, do których prowadzą linki (dokumentacja WCAG, czytników, przeglądarek), są poza kontrolą tego projektu.

## Zgłoś problem z dostępnością

Jeśli coś na stronie utrudnia Ci korzystanie z niej (poza celowym błędem w wersji do testu), daj znać:

- [zgłoszenie na GitHubie](https://github.com/anqaka/form-blind-date/issues/new) (wymaga konta na GitHubie),
- [LinkedIn: Anna Karoń](https://www.linkedin.com/in/anna-karon/).

Napisz, na której stronie jest problem, czego używasz (np. system, przeglądarka, czytnik ekranu albo inna technologia wspomagająca) i co się dzieje. Jeśli nie masz pewności, czy to celowy błąd w teście, i tak napisz. Zrzuty ekranu i nagrania nie są potrzebne. Nie musisz też pisać nic o sobie.

**Co dzieje się ze zgłoszeniem:** potwierdzam, że je dostałam, sprawdzam problem i oznaczam zgłoszenie na GitHubie etykietą `accessibility`. W zgłoszeniu piszę, co i kiedy poprawiam. Projekt jest hobbystyczny, więc nie mogę obiecać terminu odpowiedzi, ale zgłoszenia dotyczące dostępności mają pierwszeństwo.

## Kto odpowiada za dostępność

Anna Karoń, autorka projektu.

## Dla osób, które chcą pomóc

Każda zmiana musi zachować zgodność z WCAG 2.2 AA. Przed zgłoszeniem zmian:
- uruchom `pnpm test` (testy Playwright i axe),
- sprawdź zmianę klawiaturą i co najmniej jednym czytnikiem ekranu,
- nie dodawaj błędów do wersji do testu poza tym jednym opisanym w scenariuszu.

Szczegółowe zasady projektu opisałam w pliku [CLAUDE.md](CLAUDE.md) (sekcje „Dostępność strony” i „Zasady dem”). Te same zasady obowiązują asystentów AI, którzy pomagają w kodzie.

---

## In English

This site teaches accessibility testing. It conforms to **WCAG 2.2 Level AA**. The only exceptions are the deliberate bugs in the "test versions" (*Wersja do testu*) of the demo forms: each contains exactly one intentional accessibility issue, is clearly labelled with a banner, and is excluded from search engines. Corrected versions and all other pages contain no deliberate issues.

I test the site manually with keyboard only and with screen readers (NVDA + Chrome on Windows, VoiceOver + Chrome on macOS, TalkBack + Chrome on Android), plus automated tests (Playwright and axe) in light and dark mode. I don't test it with JAWS, VoiceOver on iOS, Safari, Firefox or Edge. In December 2026 I completed a manual accessibility audit against WCAG 2.2 AA (all pages of the current release).

To report an accessibility barrier, please [open an issue](https://github.com/anqaka/form-blind-date/issues/new). Screenshots and recordings are optional, and you do not need to share anything about yourself.
