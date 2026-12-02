# Proponowane poprawki do wytycznych „WCAG Audyt 7 – Formularze”

Status: **PROPONOWANE**, czekają na akceptację PO (decyzja O-003).
Oryginał wytycznych: `forms-audit.md` (bez zmian).

Do czasu akceptacji strona korzysta z oryginalnych opisów. Wyjątki: poprawka P-01, którą obejmuje decyzja D-013, i przyjęte poprawki P-10 (D-053), P-11 i P-12 (D-065) i P-14 (D-062).

| ID | Sekcja | Problem | Proponowana poprawka | Dotyczy randki |
|---|---|---|---|---|
| P-01 | Walidacja dynamiczna i powiadomienie o zmianach | Przypisane tylko KS 4.1.2. Większość opisanych sytuacji (liczba wyników, komunikat sukcesu, komunikat walidacji bez przenoszenia fokusa) to KS 4.1.3 Komunikaty o stanie (AA). | Dopisać **4.1.3 (AA)** i regułę: „Informacja o zmianie bez przenoszenia fokusa → 4.1.3. Zmiana stanu kontrolki (np. nieprawidłowe, rozwinięte) → 4.1.2. Przeniesienie fokusa → zarządzanie fokusem.” (D-013) | 7 |
| P-02 | Określenie pożądanej wartości | Krytyczność „Marginalny: – (??)”. | „Marginalny: tokeny autocomplete są poprawne, ale niekompletne (np. brak tokenu na polu mniej istotnym dla użytkownika).” Ewentualnie „nie dotyczy”. | 5 |
| P-03 | Sugestie korekty błędów | Krytyczny i Znaczący mają ten sam opis („Brakuje informacji, jak poprawić dane”). | Krytyczny: „Sugestia jest błędna lub wprowadza w błąd.” Znaczący: „Brakuje informacji, jak poprawić dane, pojawia się tylko ogólny komunikat. Sugestia nie jest powiązana z polem.” | 9 |
| P-04 | Sugestie korekty błędów, techniki WCAG | „Wykorzystanie atrybutu »aria-alertdialog«”. Taki atrybut nie istnieje. | „Wykorzystanie roli `role="alertdialog"` do identyfikacji błędów.” | 9 |
| P-05 | Zapobieganie błędom prawnym i finansowym | W opisie Znaczącego zbędne „Podsumowując:” (ślad tłumaczenia). | Usunąć „Podsumowując:”. | 10 |
| P-06 | Dostępne uwierzytelnianie | Krytyczny: „W ramach procesu uwierzytelniania przeprowadzany jest test poznawczy.” Tak sformułowane, obejmuje każde logowanie hasłem. | „…przeprowadzany jest test poznawczy **bez żadnej alternatywy ani mechanizmu pomocniczego**.” | 12 |
| P-07 | Dostępne uwierzytelnianie, Jak testować 3.3 | Przy rozpoznawaniu obiektów wymagana jest „alternatywa dźwiękowa”. KS 3.3.8 dopuszcza rozpoznawanie obiektów jako wyjątek sam w sobie. Wymóg alternatywy wynika raczej z 1.1.1. | Przenieść do dobrych praktyk albo dopisać odwołanie do **1.1.1**. | 12 |
| P-08 | Podczas wprowadzania danych | Brak wzmianki, że **automatyczne przenoszenie fokusa** podczas wpisywania (np. pola daty, kodu) to też zmiana kontekstu. | Dodać punkt w „Jak testować?”: „Wpisz wartość w polu podzielonym na części (data, kod). Fokus nie może sam przeskakiwać do kolejnego pola bez uprzedzenia.” | 6 |
| P-09 | (ogólne) Krytyczność a platformy | Brak reguły, gdy krytyczność zależy od platformy. | Dopisać zasadę z decyzji O-001 po jej przyjęciu. | 6 i kolejne |
| P-10 | Etykieta obecna | Brak wyjaśnienia, co oznacza gwiazdka przy polach obowiązkowych, nie ma przypisanej krytyczności w tym obszarze (w obszarze „Etykieta i instrukcje zdefiniowane programistycznie” to Znaczący). | Dopisać w Znaczącym: „Brakuje informacji o tym, co oznacza oznaczenie pól obowiązkowych.” **Przyjęta: D-053** (randka 1, test 1E: 🟡 żółta flaga). | 1 |
| P-11 | Identyfikacja błędów | `aria-invalid` ustawione domyślnie, zanim użytkownik cokolwiek zrobił (punkt 5.1 „Jak testować?”), nie ma przypisanej krytyczności. | Dopisać w Znaczącym: „Pole jest oznaczone jako nieprawidłowe (`aria-invalid`), zanim zaczęliśmy je wypełniać. Nietknięte pole nie może przecież zawierać błędu.” **Przyjęta: D-065** (randka 8, test 8D: 🟡 żółta flaga). | 8 |
| P-12 | Identyfikacja błędów | Komunikat o błędzie znikający przed poprawieniem danych (trwałość, punkt 7 „Jak testować?”) nie ma przypisanej krytyczności. | Dopisać w Znaczącym: „Komunikat o błędzie znika, zanim dane zostaną poprawione.” **Przyjęta: D-065** (randka 8, test 8B: 🟡 żółta flaga). | 8 |
| P-14 | Etykieta obecna | Brak etykiety grupy przycisków opcji lub pól wyboru (gdy same opcje są podpisane) nie ma przypisanej krytyczności w tym obszarze. | Dopisać w Znaczącym: „Grupa przycisków opcji lub pól wyboru nie ma etykiety grupy (opcje są podpisane).” **Przyjęta: D-062** (randka 1, test 1D: 🟡 żółta flaga). | 1 |
