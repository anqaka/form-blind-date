# Strona „O stronie” (`/about`)

Status: **zaakceptowane przez PO 2026-12-10, opublikowane** · Treść na stronę słowo w słowo. Linki do innych domen przez `ExternalLink` (D-049), linki do /… i #… zwykłe.

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” nie trafiają na stronę.

🔧 Notatka dla zespołu: strona jest w pierwszej osobie, w formie żeńskiej, bo to głos autorki (jedyna taka strona, D-113). Teksty skierowane do czytelnika są neutralne. Adres URL: `/about`. Link w stopce: „O stronie”. Link „Kontakt” w stopce prowadzi do sekcji `#kontakt` na tej stronie.

---

# O stronie

## Po co ta strona

„Randka w ciemno z formularzem” to strona edukacyjna o ręcznym testowaniu dostępności formularzy. Zamiast suchej listy kryteriów masz serię randek: każdy kandydat to formularz, a Twoim zadaniem jest sprawdzić, czy jest taki, za jakiego się podaje.

Strona jest dla testerów i audytorów, ale też dla programistów, projektantów i wszystkich, którzy chcą zrozumieć, jak formularz działa z klawiaturą i czytnikiem ekranu.

## Jak powstała

Stworzyłam ją w wolnym czasie, na podstawie moich własnych wytycznych audytowych. Opracowałam je przez lata pracy przy audytach dostępności, w oparciu o standard WCAG.

Przy scenariuszach i kodzie pomagała mi sztuczna inteligencja (Claude). Treści i dema sprawdzam sama, także z czytnikami ekranu, ale to projekt hobbystyczny, a nie oficjalny standard.

Kod strony jest publiczny: [repozytorium na GitHubie](https://github.com/anqaka/form-blind-date).

## Zanim zaczniesz: kilka zastrzeżeń

- Strona może zawierać błędy, zarówno w treści, jak i w demach. Jeśli coś zauważysz, [daj znać: sprawdź sekcję „Kontakt”](#kontakt).
- Krytyczność błędu (czerwona flaga, żółta flaga, do przegadania) to ocena, a nie wyrok. Zależy od kontekstu, użytkowników i platformy, więc nie wszyscy muszą się z nią zgadzać. Jeśli Twój werdykt różni się od werdyktu Ally, to nie zawsze znaczy, że jest zły. Ważne, żeby umieć go uzasadnić, a najlepiej potwierdzić testami z użytkownikami.
- Odczyty czytników ekranu są przybliżone i ujednolicone dla osób, które nie korzystają z czytnika ekranu na co dzień. Czytniki zmieniają się zresztą z każdą aktualizacją.
- Testuję na trzech zestawach, a nie na wszystkich możliwych: NVDA + Chrome (Windows), VoiceOver + Chrome (macOS) i TalkBack + Chrome (Android). Z nich pochodzą odczyty czytników ekranu. Kroki w „Co sprawdzić” są ogólne i nadają się do każdego czytnika. Dlaczego akurat na tych i jak dobrać zestawy do własnego projektu, opisuję na stronie [Na czym testować?](/test-setups).
- Wersje do testu celowo zawierają błędy. Nie kopiuj z nich kodu.
- Strona nie zastępuje WCAG ani profesjonalnego audytu.

## Twoje dane

Strona nie używa cookies ani analityki. Twoje werdykty i zaznaczenia na checkliście w bilansie randek zapisują się tylko w Twojej przeglądarce i nigdzie nie są wysyłane. Możesz je w każdej chwili wyczyścić na stronach randek i w bilansie.

W przeglądarce zapisuje się też wybór trybu jasnego lub ciemnego. Jeśli wyczyścisz dane strony w przeglądarce, strona znów dopasuje tryb do ustawień systemu. Strona pamięta też, czy lista „Co sprawdzić” na stronie testu jest rozwinięta. Ta informacja znika po zamknięciu karty.

🔧 Notatka dla zespołu: D-103. Tryb w `localStorage` (D-106), stan „Co sprawdzić” w `sessionStorage` (D-104). Zaznaczenia checklisty bilansu też w `localStorage` (D-107).

## Kontakt {#kontakt}

Widzisz błąd, masz pomysł na nową randkę, nie zgadzasz się z werdyktem Ally? A może chcesz dodać wyniki testów z innych zestawów testowych (technologie wspomagające, przeglądarki)? Chcesz po prostu pogadać o tym projekcie? Odezwij się:

- [LinkedIn: Anna Karoń](https://www.linkedin.com/in/anna-karon/),
- [zgłoś problem na GitHubie](https://github.com/anqaka/form-blind-date/issues/new) (wymaga konta na GitHubie).

🔧 Notatka dla zespołu: link do GitHuba prowadzi do strony nowego zgłoszenia, np. `https://github.com/[nazwa]/form-blind-date/issues/new`. Przy obu linkach widoczny tekst mówi, dokąd prowadzą. Linki otwierają się w nowej karcie, jak wszystkie linki zewnętrzne (D-049).
