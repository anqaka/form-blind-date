# Lista rzeczy na później

Zadania, które nie należą do bieżącego etapu. Plik nie jest publikowany. Gdy zadanie trafi do pracy, przenosimy je do decyzji albo scenariusza i usuwamy stąd.

| Zadanie | Skąd | Kiedy |
|---|---|---|
| **Randki 10, 11 i 12** (po MVP, D-093). Scenariusze `scenarios/date-10.md`, `date-11.md`, `date-12.md` czekają na aktualizację do obowiązujących zasad i akceptację PO. Do tego czasu na stronie „W przygotowaniu” ze zdaniem „Ally ustala termin, prawdopodobnie dopiero po Nowym Roku.” Sprawy z nimi związane: O-007 (12E), O-009 (wzorzec dema wieloetapowego), P-05 (randka 10), P-06 i P-07 (randka 12). | decyzja PO 2026-12-08, D-093 | po MVP |
| Krótka sekcja `#autouzupelnianie` na stronie „Narzędzia” (`docs/pages/tools.md`, `/tools`): gdzie zapisać adres w Chrome i jak go usunąć po testach. Nazwy menu do potwierdzenia przez PO. Do tej sekcji prowadzi link z ramki „Twoja notatka” w randce 5. | `scenarios/date-05.md`, 3.2 | później (decyzja PO 2026-12-06, D-078); do tego czasu link z randki 5 prowadzi na początek strony „Narzędzia” |
| **`aria-atomic` tylko tam, gdzie potrzebny** (PO, 2026-12-09, D-096). `role="status"` i `role="alert"` mają `aria-atomic="true"` domyślnie, więc jawny atrybut zostaje tylko przy samym `aria-live`. Sprawdzić i poprawić we wszystkich randkach, zaktualizować D-086 i D-089, regułę 11 w `CLAUDE.md` i testy; odczyty do ponownego sprawdzenia w testach PO. | D-096 | po akceptacji randki 7 |
| **Polskie cudzysłowy w „Co mówi czytnik ekranu”** (PO, 2026-12-09, D-096): sytuacje z »…« (np. „Po »Zapisz nas«”) zamienić na „…” we wszystkich randkach (5, 8, 9 i inne), w treści, scenariuszach i testach. | D-096 | po akceptacji randki 7 |
