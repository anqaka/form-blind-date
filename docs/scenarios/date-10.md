# Scenariusz: Randka 10, „Oświadczyny na pierwszej randce”

Status: **PACZKA C, do akceptacji PO** · Odczyty: **przewidywane, do zastąpienia odczytami z testów PO (D-063)**
Decyzje: D-005, D-006, D-016, D-021, D-023, D-027, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-049, D-050, D-055, D-057, D-058, D-060, D-063, D-066, D-067, D-068, D-074, D-075 · O-005 rozwiązana przez PO 2026-12-04 (sekcja 3.4) · Proponowana poprawka wytycznych: P-05 (w przeglądzie PO)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika przenosimy słowo w słowo.
>
> **Nazwy wersji:** „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 10 |
| Adres strony randki | `/dates/10` |
| Tytuł | Oświadczyny na pierwszej randce |
| Kandydat | Pan Zamówienie |
| Kontekst | Pan Zamówienie kupuje bilety do kina |
| Obszar wytycznych | Zapobieganie błędom (prawnym, finansowym, w danych) |
| KS | 3.3.4 Zapobieganie błędom (prawnym, finansowym, w danych) (AA) |
| Narzędzia | czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome |
| Liczba mikro-scen | 5 testów: 10A–10D jako pary (wersja do testu i wersja poprawiona), 10E jako pojedynczy test |

🔧 Notatka dla zespołu: to pierwsza randka z **przepływami wieloetapowymi** (koszyk → podsumowanie → potwierdzenie). Wszystkie kroki są na jednej stronie demo (bez przeładowania), kolejne kroki pokazuje i ukrywa JS. Wzór przejścia między krokami jest w 3.3 i jest wspólny z randką 11.

---

## 2. Treść strony randki (`/dates/10`)

### 2.1 Kandydat w skrócie
- **Kandydat:** Pan Zamówienie
- **Kontekst:** bilety do kina
- **Obszar:** Zapobieganie błędom (prawnym, finansowym, w danych)
- **Kryterium sukcesu:** 3.3.4 Zapobieganie błędom (prawnym, finansowym, w danych) (AA)
- **Powiązane:** Randka 11 (Pani Kreator). Podsumowanie przed wysłaniem pomaga też nie wpisywać danych drugi raz.

### 2.2 Scena

> Pan Zamówienie jest bardzo zdecydowany. Mówisz, że kino to dobry pomysł na kiedyś, a on już klika „Kup”. Bilety kupione, pieniądze poszły, a Ty nawet nie wiesz, na jaki film.
>
> Następnym razem pokazuje Ci podsumowanie, ale gdy chcesz coś zmienić, zaczyna wszystko od zera. Pyta, czy na pewno usunąć popcorn, tylko tak cicho, że nikt tego nie słyszy. A kiedy w końcu można się wycofać, informacja o tym leży schowana na samym dole.

**Ally:** „Oświadczyny na pierwszej randce to zły pomysł. Zakupy też: przed płaceniem chcę zobaczyć, co kupuję, i móc się rozmyślić”.

### 2.3 A w formularzu to znaczy…

Gdy formularz zawiera zobowiązanie prawne lub finansowe (zamówienie, płatność, umowa), zmienia albo usuwa dane użytkownika w systemie albo wysyła odpowiedzi na test, musi spełniać co najmniej jeden z warunków:
- **Odwracalność:** wysłanie można cofnąć, np. anulować zamówienie w określonym czasie albo przywrócić usunięte dane.
- **Sprawdzenie:** dane są sprawdzane pod kątem błędów, a Ty możesz je poprawić.
- **Potwierdzenie:** przed ostatecznym wysłaniem możesz przejrzeć dane, poprawić je i potwierdzić.

Sposób potwierdzenia też musi być dostępny: z klawiatury i dla czytnika ekranu.

### 2.4 Mikro-sceny (lista na stronie randki)

Nagłówek karty: „Test 10A: Od razu tak” (tak samo 10B–10E). Pytanie: „Twój werdykt: test 10A” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” | „Wersja poprawiona” |
|---|---|---|---|---|
| 10A | Od razu tak | Zakup jednym kliknięciem, bez podsumowania i bez anulowania. | `/demo/10/10a` | `/demo/10/10a-fixed` |
| 10B | Zacznijmy od nowa | Podsumowanie jest, ale poprawka kasuje dane. | `/demo/10/10b` | `/demo/10/10b-fixed` |
| 10C | Pytanie szeptem | Okno potwierdzenia niedostępne dla czytnika. | `/demo/10/10c` | `/demo/10/10c-fixed` |
| 10D | Drobnym druczkiem | Anulowanie jest, ale trudno je znaleźć. | `/demo/10/10d` | `/demo/10/10d-fixed` |
| 10E | Na kiedyś | Lista życzeń, której kryterium nie dotyczy. | `/demo/10/10e` | brak |

### 2.5 Jak sprawdzić?

**Narzędzia:** czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048).

1. **Znajdź formularze, które niosą skutki:** zakup, płatność, umowa, zmiana lub usunięcie danych w koncie, wysłanie testu.
2. **Sprawdź, czy przed ostatecznym wysłaniem jest podsumowanie.** Czy widać na nim wszystkie ważne dane (co, ile, za ile, dokąd)?
3. **Sprawdź, czy z podsumowania da się wrócić i poprawić dane.** Czy po powrocie wpisane dane zostają?
4. **Sprawdź odwracalność:** czy można anulować zamówienie albo cofnąć usunięcie? Czy informacja o tym jest łatwa do znalezienia?
5. **Sprawdź okno potwierdzenia** (np. „Czy na pewno usunąć?”):
   1. Klawiatura: czy fokus przechodzi do okna, czy da się je obsłużyć i zamknąć klawiszem Escape, czy fokus wraca potem w sensowne miejsce.
   2. Czytnik ekranu: czy okno jest ogłaszane jako okno dialogowe, z nazwą i treścią pytania.

### 2.6 Jak ocenić? (skala dla obszaru)

- 🚩 **Czerwona flaga:** brak podsumowania i brak możliwości cofnięcia. Albo po powrocie do wcześniejszego kroku nie da się poprawić danych.
- 🟡 **Żółta flaga:** potwierdzenie niedostępne dla technologii wspomagających. Brak podsumowania przed wysłaniem, gdy jest inny sposób zabezpieczenia (np. możliwość anulowania).
- 💬 **Do przegadania:** potwierdzenie lub anulowanie jest, ale niejasne albo trudne do znalezienia.

🔧 Notatka dla zespołu: w żółtej fladze wytyczne mają „Podsumowując: brak podglądu przed wysłaniem”. Proponowana poprawka P-05 usuwa słowo „Podsumowując:” i doprecyzowuje, kiedy brak podsumowania jest żółty, a kiedy czerwony (patrz wyżej). Do potwierdzenia przez PO.

### 2.7 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 3.3.4 Zapobieganie błędom (prawnym, finansowym, w danych) (AA):** https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html
- **Techniki:**
  - G98: możliwość przejrzenia i poprawienia odpowiedzi przed wysłaniem
  - G99: możliwość przywrócenia usuniętych informacji
  - G155: pole wyboru obok przycisku wysłania
  - G164: czas na anulowanie zamówienia
  - G168: prośba o potwierdzenie przed kontynuacją
- **Okno dialogowe:** wzorzec „Dialog (Modal)” w ARIA APG: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
Jak w randce 1 (`date-01.md`, 3.1), z numerem randki 10:
- tytuł strony: „Test 10A: Od razu tak · Wersja do testu · Randka w ciemno z formularzem”,
- okruszki: „Randka 10 › Test 10A”,
- na dole wersji do testu (D-060): „Wróć do randki i oceń kandydata”, pod nim „Zobacz wersję poprawioną” (10E bez tego linku).

### 3.2 Koszyk „Kino z Panem Zamówieniem”

| Pozycja | Ilość | Cena |
|---|---|---|
| Bilet do kina, seans „Miłość w czasach formularzy”, sobota 20:00 | 2 | 64 zł |
| Popcorn duży | 1 | 24 zł |
| **Razem** | | **88 zł** |

- Tabela z `<caption>` „Twój koszyk”, nagłówki kolumn `th scope="col"`.
- Ilość biletów: pole `type="number"`, etykieta „Liczba biletów”, min 1, max 6 (to nie jest numer telefonu, więc `number` jest tu w porządku). Popcorn ma przycisk „Usuń popcorn”.
- Dane do odbioru biletów: pole „E-mail do biletów” (`type="email"`, `autocomplete="email"`), wartość z ramki „Twoja notatka”.
- Płatność: grupa `fieldset` „Sposób płatności” z dwiema opcjami: „Zapłacę w kasie kina” i „Portfel randkowy (fikcyjny)”. **Bez pól na dane karty** (patrz 3.4).

Ramka „Twoja notatka”: „Dane do demo, fikcyjne. E-mail: ola.test@example.com. Nic nie zostanie kupione ani wysłane.”

Tytuł filmu „Miłość w czasach formularzy” jest fikcyjny. 🔧 Notatka dla zespołu: sprawdzić przed budową, że nie istnieje film o takim tytule.

### 3.3 Wzór kroków (wspólny z randką 11)

- Każdy krok to `<section>` z nagłówkiem `h2`, np. „Krok 1 z 3: Koszyk”. Pozostałe kroki są ukryte (`hidden`).
- Po przejściu do kolejnego lub poprzedniego kroku fokus przechodzi na nagłówek nowego kroku (`tabindex="-1"`). Czytnik odczytuje nagłówek.
- Przyciski: „Dalej” (do następnego kroku), „Wstecz” (do poprzedniego). Na podsumowaniu przy każdej sekcji danych link w formie przycisku „Zmień: [nazwa sekcji]”, np. „Zmień: koszyk”.
- `h1` demo jest stały: „Kino z Panem Zamówieniem”. Tytuł strony (`<title>`) się nie zmienia.
- Walidacja nie jest tematem tej randki. Pole „E-mail do biletów” jest wypełnione od początku. Jeśli tester je wyczyści, krok i tak przechodzi dalej.

### 3.4 Rozwiązanie O-005 (zaakceptowane przez PO 2026-12-04)

Randka 10 **nie symuluje płatności kartą**. Żadne demo nie ma pól na numer karty, datę ważności ani kod CVC, nawet z danymi testowymi. Powody:
- tematem jest podsumowanie, cofnięcie i potwierdzenie, a nie dane karty,
- pola karty zachęcają do wpisania prawdziwych danych, mimo komunikatu „Ten formularz niczego nie wysyła”,
- wygląd zbliżony do bramki płatniczej mógłby przypominać prawdziwą usługę.

Zamiast tego: „Zapłacę w kasie kina” albo „Portfel randkowy (fikcyjny)”, bez nazw i logotypów prawdziwych operatorów. Komunikat sukcesu mówi o „zamówieniu”, a nie o „płatności”. Pola `cc-*` z randki 5 zostają tylko na liście w „Jak sprawdzić?” randki 5, bez dema.

---

## 4. Test 10A: „Od razu tak”

**Cel:** zakup bez podsumowania i bez możliwości cofnięcia.

### 4.1 Wspólne elementy
- Kontekst (obie wersje): „Pan Zamówienie ma już bilety w koszyku.”
- Koszyk z 3.2.

### 4.2 Zła wersja (`/demo/10/10a`)
- Jeden krok: koszyk, e-mail, sposób płatności i przycisk **„Kupuję”**.
- **Błąd:** kliknięcie „Kupuję” od razu składa zamówienie. Nie ma podsumowania, a w komunikacie nie ma możliwości anulowania.
- Po kliknięciu: koszyk znika, fokus przechodzi na nagłówek `h2` „Zamówienie złożone” (`tabindex="-1"`), pod nim tekst: „Kupione: 2 bilety i popcorn za 88 zł. Bilety wyślemy na ola.test@example.com.”

### 4.3 Dobra wersja (`/demo/10/10a-fixed`)
- Trzy kroki według 3.3:
  1. „Krok 1 z 3: Koszyk” (koszyk, e-mail, sposób płatności), przycisk „Dalej”.
  2. „Krok 2 z 3: Sprawdź zamówienie”: lista opisowa `<dl>` (Bilety, Popcorn, Razem, E-mail do biletów, Sposób płatności), przy każdej grupie „Zmień: …”, na dole „Wstecz” i **„Kupuję”**.
  3. „Krok 3 z 3: Zamówienie złożone” z tym samym tekstem co w złej wersji.

🔧 Notatka dla zespołu: przycisk „Kupuję” ma tę samą treść w obu wersjach (D-006). W dobrej wersji pojawia się dopiero na podsumowaniu.

### 4.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Zmień liczbę biletów na 3 i kliknij przycisk, który jest pod koszykiem.
   2. Zanotuj, czy przed złożeniem zamówienia widzisz podsumowanie i czy możesz coś zmienić.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź przez formularz Tabem i zatwierdź przyciski Enterem.
   2. Zanotuj, gdzie trafia fokus po każdym kroku.
3. **Czytnik ekranu:**
   1. **NVDA, VoiceOver, TalkBack:** przejdź cały proces. Zanotuj, co słychać po każdym przycisku i czy wiesz, że zamówienie jest już złożone.

### 4.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po pierwszym przycisku pod koszykiem | „Zamówienie złożone, nagłówek, poziom 2” | „Krok 2 z 3: Sprawdź zamówienie, nagłówek, poziom 2” |
| Możliwość zmiany przed zakupem | brak | „Zmień: koszyk, przycisk” i „Wstecz, przycisk” |

### 4.6 Werdykt
- 🚩 **Czerwona flaga (Krytyczny):** zamówienie finansowe jest składane jednym kliknięciem, bez podsumowania i bez możliwości anulowania.

**Komentarz Ally:** „Nawet nie zapytał, czy lubię popcorn. Pieniądze poszły, zanim zdążyłam mrugnąć.”

### 4.7 Kryteria akceptacji testu
- [ ] Zła wersja: jeden krok, zakup od razu po „Kupuję”.
- [ ] Obie wersje: te same pola, ceny, etykiety i komunikat końcowy.

---

## 5. Test 10B: „Zacznijmy od nowa”

**Cel:** podsumowanie jest, ale powrót do poprawki kasuje wpisane dane.

### 5.1 Wspólne elementy
- Kontekst (obie wersje): „Pan Zamówienie pokazuje podsumowanie.”
- Trzy kroki jak w dobrej wersji 10A.

### 5.2 Zła wersja (`/demo/10/10b`)
- **Błąd:** „Zmień: …” i „Wstecz” przywracają krok 1 z wartościami **domyślnymi**: liczba biletów wraca do 2, e-mail jest pusty, sposób płatności nie jest zaznaczony. Zmiany wprowadzone wcześniej znikają.

🔧 Notatka dla zespołu: e-mail w złej wersji po powrocie jest pusty (w pierwszym wejściu jest wypełniony). To część jednego błędu: krok 1 jest budowany od nowa.

### 5.3 Dobra wersja (`/demo/10/10b-fixed`)
- „Zmień: …” i „Wstecz” wracają do kroku 1 z zachowanymi danymi. „Zmień: …” przenosi fokus na pole, którego dotyczy (np. „Zmień: e-mail” na pole „E-mail do biletów”), a „Wstecz” na nagłówek kroku.

### 5.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Zmień liczbę biletów na 3, wybierz „Portfel randkowy (fikcyjny)” i kliknij „Dalej”.
   2. Na podsumowaniu kliknij „Zmień: koszyk”. Zanotuj, czy Twoje zmiany zostały.
2. **Klawiatura (bez czytnika ekranu):**
   1. To samo klawiaturą. Zanotuj, gdzie trafia fokus po „Zmień: koszyk”.
3. **Czytnik ekranu:**
   1. **NVDA, VoiceOver, TalkBack:** po powrocie przejdź przez pola. Zanotuj wartości, które słyszysz.

### 5.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Liczba biletów po powrocie | „Liczba biletów, 2” | „Liczba biletów, 3” |
| E-mail po powrocie | „E-mail do biletów, pole edycji, puste” | „E-mail do biletów, pole edycji, ola.test@example.com” |
| Sposób płatności | żadna opcja niezaznaczona | „Portfel randkowy (fikcyjny), przycisk opcji, zaznaczony” |

🔧 Notatka dla zespołu: rola pola liczbowego zależy od czytnika (patrz randka 5, test 5D). Dokładne odczyty po testach PO (D-068).

### 5.6 Werdykt
- 🚩 **Czerwona flaga (Krytyczny):** po powrocie do wcześniejszego kroku nie da się poprawić danych bez wpisywania wszystkiego od nowa. Podsumowanie nie spełnia swojej roli.

**Komentarz Ally:** „Chciałam tylko dobrać jeden bilet, a on zaczął randkę od »Cześć, jak masz na imię?«.”

### 5.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest reset kroku 1 po powrocie.

---

## 6. Test 10C: „Pytanie szeptem”

**Cel:** okno potwierdzenia, którego nie słychać i nie da się obsłużyć klawiaturą zgodnie z oczekiwaniami.

### 6.1 Wspólne elementy
- Kontekst (obie wersje): „Popcorn jednak nie jest dobrym pomysłem.”
- Krok 1 z koszykiem (bez kolejnych kroków, wystarczy koszyk z przyciskiem „Usuń popcorn”).
- Okno potwierdzenia: tytuł **„Usunąć popcorn z koszyka?”**, tekst „Popcorn duży, 24 zł.”, przyciski **„Usuń”** i **„Anuluj”**.
- Po „Usuń”: wiersz znika, „Razem” zmienia się na 64 zł, w regionie statusu pod tabelą: „Usunięto popcorn. Razem: 64 zł.”
- Po „Anuluj”: nic się nie zmienia.

### 6.2 Zła wersja (`/demo/10/10c`)
- **Błąd:** okno to zwykły `<div>` pokazany na stronie, bez roli dialogu, bez nazwy, bez przeniesienia fokusu. Fokus zostaje na „Usuń popcorn”. Tab prowadzi dalej przez stronę pod oknem, a do przycisków okna dochodzi się dopiero na końcu (okno jest na końcu kodu). Escape nic nie robi.

### 6.3 Dobra wersja (`/demo/10/10c-fixed`)
- Element `<dialog>` otwierany przez `showModal()`, nazwa z tytułu (`aria-labelledby`), opis z tekstu (`aria-describedby`).
- Fokus na „Anuluj” (bezpieczniejsza opcja). Escape zamyka jak „Anuluj”.
- Po zamknięciu fokus wraca na „Usuń popcorn”, a jeśli popcorn usunięto, na nagłówek tabeli (`caption` z `tabindex="-1"`) albo na pole „Liczba biletów”.

🔧 Notatka dla zespołu: wybrać jedno miejsce powrotu fokusu po usunięciu i zapisać je tutaj. Propozycja: pole „Liczba biletów”, bo to najbliższy element interaktywny w koszyku.

### 6.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Kliknij „Usuń popcorn”. Zanotuj, gdzie pojawia się pytanie.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do „Usuń popcorn” i naciśnij Enter. Zanotuj, gdzie jest fokus.
   2. Naciśnij Escape. Zanotuj, czy okno się zamknęło.
   3. Otwórz okno jeszcze raz i naciskaj Tab. Zanotuj, czy fokus zostaje w oknie.
3. **Czytnik ekranu:**
   1. **NVDA:** naciśnij Enter na „Usuń popcorn”. Zanotuj, co słychać.
   2. **VoiceOver:** to samo (VO + Spacja).
   3. **TalkBack:** stuknij dwukrotnie w „Usuń popcorn”. Zanotuj, co słychać i czy przesuwanie palcem prowadzi do przycisków okna.

### 6.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po „Usuń popcorn” | cisza albo ponowny odczyt przycisku. Fokus zostaje na przycisku | „Usunąć popcorn z koszyka?, okno dialogowe, Popcorn duży, 24 zł., Anuluj, przycisk” |
| Escape | nic się nie dzieje | okno się zamyka, fokus wraca na „Usuń popcorn” |
| Tab w oknie | prowadzi przez stronę pod oknem | zostaje w oknie (Anuluj, Usuń) |

### 6.6 Werdykt
- 🟡 **Żółta flaga (Znaczący):** potwierdzenie istnieje, ale nie jest dostępne dla technologii wspomagających. Czytnik nie informuje o oknie, a fokus do niego nie przechodzi.

**Komentarz Ally:** „Zapytał, ale tak cicho, że usłyszałam dopiero po trzech minutach przeklikiwania strony. To nie jest pytanie, to szept do nikogo.”

### 6.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest okno jako `<div>` (bez roli, nazwy, fokusu i Escape).
- [ ] Obie wersje: te same teksty okna i komunikat w regionie statusu.

---

## 7. Test 10D: „Drobnym druczkiem”

**Cel:** zamówienie da się anulować, ale informacja o tym jest trudna do znalezienia.

### 7.1 Wspólne elementy
- Kontekst (obie wersje): „Pan Zamówienie mówi, że wszystko można odkręcić.”
- Przepływ jak w złej wersji 10A (jeden krok, bez podsumowania), bo zabezpieczeniem jest tu **odwracalność**.
- Anulowanie możliwe przez 30 minut. Po kliknięciu **„Anuluj zamówienie”** okno potwierdzenia z 10C (dobra wersja) z tytułem „Anulować zamówienie?”, tekstem „2 bilety i popcorn, 88 zł.” i przyciskami „Anuluj zamówienie” i „Zostaw zamówienie”. Po potwierdzeniu fokus na `h2` „Zamówienie anulowane”.

### 7.2 Zła wersja (`/demo/10/10d`)
- **Błąd:** po złożeniu zamówienia komunikat mówi tylko: „Kupione: 2 bilety i popcorn za 88 zł. Bilety wyślemy na ola.test@example.com.” Informacja o anulowaniu jest w stopce demo, małym szarym tekstem: „Regulamin: zamówienie można anulować w ciągu 30 minut.” z przyciskiem „Anuluj zamówienie” wyglądającym jak zwykły link.

🔧 Notatka dla zespołu: szary tekst w stopce musi mieć wystarczający kontrast (4.5:1). Błąd ma dotyczyć tylko miejsca i widoczności informacji, a nie kontrastu, żeby był jeden błąd (D-006).

### 7.3 Dobra wersja (`/demo/10/10d-fixed`)
- Komunikat po złożeniu zamówienia: „Kupione: 2 bilety i popcorn za 88 zł. Bilety wyślemy na ola.test@example.com. Możesz anulować zamówienie w ciągu 30 minut.”, a bezpośrednio pod nim przycisk „Anuluj zamówienie”.

### 7.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Złóż zamówienie. Zanotuj, czy od razu wiesz, że możesz je anulować i jak.
2. **Klawiatura (bez czytnika ekranu):**
   1. Po złożeniu zamówienia naciskaj Tab. Zanotuj, po ilu naciśnięciach docierasz do „Anuluj zamówienie”.
3. **Czytnik ekranu:**
   1. **NVDA, VoiceOver, TalkBack:** po złożeniu zamówienia czytaj dalej od nagłówka „Zamówienie złożone”. Zanotuj, czy i kiedy słyszysz o anulowaniu.

### 7.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po nagłówku „Zamówienie złożone” | tekst o zakupie, potem reszta strony. O anulowaniu dopiero na końcu, w stopce | tekst o zakupie, „Możesz anulować zamówienie w ciągu 30 minut.”, „Anuluj zamówienie, przycisk” |

### 7.6 Werdykt
- 💬 **Do przegadania (Marginalny):** zamówienie można anulować, więc kryterium jest spełnione, ale informacja o tym jest trudna do znalezienia.

**Komentarz Ally:** „Odwrót jest, tylko schowany w regulaminie. Kto czyta regulamin na randce?”

### 7.7 Kryteria akceptacji testu
- [ ] Zła wersja: jedyną różnicą jest miejsce i forma informacji o anulowaniu.

---

## 8. Test 10E: „Na kiedyś” (zielona flaga)

**Cel:** pokazać, że 3.3.4 nie dotyczy każdego formularza. Dodanie do listy życzeń nie jest zobowiązaniem i łatwo je cofnąć.

**Typ:** pojedyncza wersja (`/demo/10/10e`), z banerem wersji do testu. Bez wersji poprawionej. Na stronie randki pytanie „Twój werdykt: test 10E” i „Porównaj z Ally”.

### 8.1 Elementy
- `h1`: „Filmy na kiedyś”
- Kontekst: „Pan Zamówienie odkłada pomysły na później.”
- Lista trzech fikcyjnych filmów, przy każdym przycisk **„Dodaj do listy »Na kiedyś«”** (po dodaniu zmienia treść na „Usuń z listy »Na kiedyś«”).
- Region statusu: „Dodano: [tytuł].” / „Usunięto: [tytuł].” Fokus zostaje na przycisku.
- Bez podsumowania i bez okna potwierdzenia.

🔧 Notatka dla zespołu: zmiana treści przycisku (a nie `aria-pressed`) zgodnie z D-075. Tytuły filmów fikcyjne, do sprawdzenia przed budową.

### 8.2 Kroki testera
1. **Mysz:** dodaj film i usuń go. Zastanów się, czy ta czynność niesie skutki prawne, finansowe albo zmienia ważne dane.
2. **Klawiatura (bez czytnika ekranu):** to samo klawiaturą.
3. **Czytnik ekranu:**
   1. **NVDA, VoiceOver, TalkBack:** dodaj film. Zanotuj, co słychać.

### 8.3 Oczekiwany wynik
- „Dodano: [tytuł].” Przycisk ma teraz treść „Usuń z listy »Na kiedyś«”.

### 8.4 Werdykt
- ✅ **Zielona flaga:** lista życzeń nie jest zakupem, umową ani zmianą ważnych danych, a dodanie można od razu cofnąć. Podsumowanie ani potwierdzenie nie są tu potrzebne.
- Ramka przy werdykcie: **„3.3.4 dotyczy zobowiązań prawnych i finansowych, zmian lub usunięcia danych w systemie oraz wysyłania odpowiedzi na test. Lista życzeń do nich nie należy. Gdyby każde kliknięcie pytało »Czy na pewno?«, formularz byłby po prostu męczący.”**

**Komentarz Ally:** „Odłożyć coś na kiedyś to nie oświadczyny. Tu nie trzeba pytać trzy razy.”

### 8.5 Kryteria akceptacji testu
- [ ] Brak okien potwierdzenia, komunikat w regionie statusu.

---

## 9. Do uzupełnienia

- [ ] decyzja PO o P-05 (skala żółtej flagi),
- [ ] miejsce powrotu fokusu po usunięciu popcornu (10C),
- [ ] sprawdzenie fikcyjnych tytułów filmów,
- [ ] odczyty z testów PO dla 10A–10E (D-063), zwłaszcza odczyt `<dialog>` w TalkBack i VoiceOver.
