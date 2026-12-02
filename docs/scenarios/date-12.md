# Scenariusz: Randka 12, „Quiz z pamięci na drugiej randce”

Status: **PACZKA D, do akceptacji PO** (nie budować przed decyzją go po pilocie) · Transkrypcje: **niezweryfikowane** (bez „≈”, D-061)
Decyzje: D-012, D-014, D-015, D-016, D-021, D-023, D-036, D-037, D-038, D-039, D-040, D-042, D-044, D-045, D-047, D-048, D-049, D-050 · Otwarte: O-007 (12E) · Poprawki wytycznych: P-06, P-07 (**w przeglądzie PO**, do tego czasu oryginalne brzmienie)

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” to informacje dla budujących i testujących. **Nie trafiają na stronę.** Wszystko inne w sekcjach z treścią dla czytelnika (odczyty, werdykty, teksty) przenosimy słowo w słowo.
>
> **Nazwy wersji:** w tym dokumencie „zła wersja” i „dobra wersja” to nazwy robocze. Na stronie: „Wersja do testu” i „Wersja poprawiona” (D-037).

---

## 1. Metadane

| Pole | Wartość |
|---|---|
| Numer | 12 |
| Adres strony randki | `/dates/12` |
| Tytuł | Quiz z pamięci na drugiej randce |
| Kandydat | Pan Logowanie |
| Kontekst | logowanie do wspólnego albumu „Nasze zdjęcia” |
| Obszar wytycznych | Dostępne uwierzytelnianie (minimum) |
| KS | 3.3.8 Dostępne uwierzytelnianie (minimum) (AA). Pomocniczo: 1.1.1 Treść nietekstowa (A), 3.2.2 Podczas wprowadzania danych (A), 3.3.7 Ponowny wpis (A) |
| Narzędzia | klawiatura, menedżer haseł przeglądarki, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome (D-021, D-047) |
| Liczba scen | 5: 12A, 12B, 12D, 12E jako pary (wersja do testu i wersja poprawiona); 12C jako **opis przypadku** na stronie randki (D-014) |

---

## 2. Treść strony randki (`/dates/12`)

### 2.1 Kandydat w skrócie
- **Kandydat:** Pan Logowanie
- **Kontekst:** logowanie do wspólnego albumu „Nasze zdjęcia”
- **Obszar:** Dostępne uwierzytelnianie (minimum)
- **Kryterium sukcesu:** 3.3.8 Dostępne uwierzytelnianie (minimum) (poziom AA)

### 2.2 Scena

> Po pierwszej randce Pan Logowanie pisze: „Wrzuciłem nasze zdjęcia do albumu! Zaloguj się i zobacz”. Miło. Klikasz.
>
> „Nasze zdjęcia” wita Cię formularzem. Wklejasz hasło z notatki i nic się nie dzieje, bo wklejanie jest zabronione. Wpisujesz ręcznie. „Świetnie, a teraz podaj 2., 5. i 9. znak hasła”. Liczysz na palcach. „Teraz przepisz te pokręcone literki”. Mrużysz oczy. W końcu klikasz „Nie pamiętam hasła” i dostajesz pytanie: „Gdzie byliśmy na pierwszej randce?”. Restauracja? Kawiarnia? Jak ona się nazywała…?
>
> „To dla Twojego bezpieczeństwa”, tłumaczy Pan Logowanie. „Te zdjęcia są bardzo prywatne”.

**Ally:** „Bezpieczeństwo jest ważne. Ale jeśli żeby zobaczyć wspólne zdjęcia, musisz zdać egzamin z pamięci, to coś tu nie gra. Da się bezpiecznie i bez quizu”.

### 2.3 A w formularzu to znaczy…

Logowanie nie może wymagać testu funkcji poznawczych (zapamiętania hasła, przepisania znaków, rozwiązania zagadki, przeliczenia), chyba że użytkownik ma alternatywę bez takiego testu albo mechanizm, który mu pomaga. Najważniejszy mechanizm pomocniczy to menedżer haseł i możliwość wklejania. Dlatego blokowanie wklejania i autouzupełniania odbiera użytkownikowi pomoc. Alternatywą może być link logowania w e-mailu, klucz dostępu (passkey) albo logowanie przez zewnętrzny serwis.

### 2.4 Sceny (lista na stronie randki)

Nagłówek karty: „Test 12A: Wklej hasło” (tak samo 12B–12E). Pytanie: „Twój werdykt: test 12A” (D-037).

| Test | Tytuł | Jedno zdanie | „Wersja do testu” (pod opisem) | „Wersja poprawiona” (na końcu karty, pod „Werdykt swatki Ally”) |
|---|---|---|---|---|
| 12A | Wklej hasło | Pole hasła, które nie pozwala wkleić hasła z notatki. | `/demo/12/12a` | `/demo/12/12a-fixed` |
| 12B | Podaj 2., 5. i 9. znak | Hasło maskowane, przy którym menedżer haseł jest bezradny. | `/demo/12/12b` | `/demo/12/12b-fixed` |
| 12C | Przepisz literki | CAPTCHA, opis przypadku z audytu. | brak (opis przypadku w karcie, 2.8) | brak |
| 12D | Gdzie byliśmy na pierwszej randce? | Pytanie zabezpieczające jako jedyna droga albo z alternatywami. | `/demo/12/12d` | `/demo/12/12d-fixed` |
| 12E | Kod z SMS-a | Kod jednorazowy w sześciu polach albo w jednym. | `/demo/12/12e` | `/demo/12/12e-fixed` |

### 2.5 Jak sprawdzić? (kroki na stronie randki)

**Narzędzia:** klawiatura, menedżer haseł przeglądarki, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome.

> 🔧 Notatka dla zespołu: przy linii „Narzędzia” link „Dlaczego te zestawy?” do `/test-setups` (D-048).

Na podstawie wytycznych, sekcja „Dostępne uwierzytelnianie (minimum)”:

1. **Prześledź cały proces logowania:** login i hasło, kod 2FA, CAPTCHA, pytania zabezpieczające, łamigłówki obrazkowe, wzory i gesty, reset hasła.
2. **Na każdym etapie ustal, czy wymaga testu funkcji poznawczych:** zapamiętania, przepisania, przeliczenia, rozwiązania zagadki, rozpoznania wzoru.
3. **Dla każdego testu sprawdź, czy jest co najmniej jedno z poniższych:**
   1. **alternatywa** bez testu poznawczego: link w e-mailu, klucz dostępu (passkey/WebAuthn), logowanie przez zewnętrzny serwis, kod SMS do skopiowania (nie do zapamiętania),
   2. **mechanizm pomocniczy:** działa menedżer haseł i autouzupełnianie, kopiowanie i wklejanie nie jest blokowane, dostępna jest biometria,
   3. **rozpoznawanie obiektów** (np. „zaznacz rowery”) jest wyjątkiem w 3.3.8. *(Wytyczne wymagają tu alternatywy dźwiękowej; poprawka P-07 w przeglądzie PO.)*
   4. **treści osobiste:** test polega na rozpoznaniu treści nietekstowych, które użytkownik sam wcześniej dodał.
4. **Test wklejania:** wklej hasło w pole hasła. Blokada wklejania oznacza prawdopodobne niepowodzenie.
5. **Test menedżera haseł:** sprawdź, czy menedżer proponuje i wypełnia dane.
6. **CAPTCHA:** sprawdź, czy jest alternatywa, i przejdź ją klawiaturą i czytnikiem ekranu.

🔧 Notatka dla zespołu: dopisek kursywą w punkcie 3.3 zawiera numer P-07, więc **nie trafia na stronę w tej postaci** (D-027). Na stronie zostaje: „(Wytyczne wymagają tu alternatywy dźwiękowej.)” albo nic, do decyzji przy budowie po rozstrzygnięciu O-003.

### 2.6 Werdykt Ally (ogólny, dla obszaru)

- 🚩 **Czerwona flaga:** proces uwierzytelniania opiera się wyłącznie na jednym zmyśle, bez alternatyw. W procesie uwierzytelniania przeprowadzany jest test poznawczy. *(Brzmienie oryginalne; poprawka P-06 „…bez żadnej alternatywy ani mechanizmu pomocniczego” w przeglądzie PO.)*
- 🟡 **Żółta flaga:** alternatywa dla testów poznawczych lub opartych na jednym zmyśle istnieje, ale jest niedostępna dla technologii wspomagających albo bardzo trudna w użyciu.
- 💬 **Do przegadania:** alternatywy są, ale można je ulepszyć.

🔧 Notatka dla zespołu: dopisek kursywą przy czerwonej fladze to informacja dla zespołu (zawiera P-06), nie trafia na stronę (D-027).

**Reguła raportu (D-023):** gdy krytyczność zależy od platformy, zgłaszamy najwyższą i podajemy platformę.

### 2.7 Ramka Ally przy 12D: „Czy pytanie o pierwszą randkę to »treść osobista«?”

🔧 Notatka dla zespołu: na stronie randki ramka stoi w sekcji „Werdykt swatki Ally” karty 12D.

> Brzmi osobiście, ale to nadal test pamięci. Wyjątek „treści osobiste” w 3.3.8 dotyczy rozpoznania treści nietekstowych, które sam dodajesz, np. „wskaż zdjęcie, które zostało przez Ciebie dodane do albumu”. Nie obejmuje przypominania sobie faktów, nazw ani dat.

### 2.8 Opis przypadku 12C: „Przepisz literki” (D-014)

Karta testu 12C w „Twojej kolei”, bez dema. Układ karty:
- **widoczne od razu:** tytuł „Test 12C: Przepisz literki”, punkty 1–3 poniżej i pytanie „Twój werdykt: test 12C” z przyciskiem „Porównaj z Ally”,
- **w zwiniętej sekcji „Werdykt swatki Ally”:** punkty 4 i 5 oraz komentarz Ally (po werdykcie), bo werdykt widoczny od razu zdradzałby odpowiedź (product.md 5.1),
- bez linku „Wersja do testu” i bez linku „Wersja poprawiona”.

1. **Co zastaliśmy:** „Formularz logowania do albumu wymaga przepisania zniekształconego tekstu z obrazka. Obrazek ma tekst alternatywny »captcha«. Nie ma wersji dźwiękowej ani innej drogi logowania.”
2. **Dlaczego to problem:** to test poznawczy (rozpoznaj i przepisz) i test oparty na jednym zmyśle (wzrok), bez alternatywy. Osoba niewidoma nie przejdzie go wcale, a osoba z dysleksją albo słabszym wzrokiem może potrzebować wielu prób.
3. **Jak to sprawdzić w prawdziwym serwisie:**
   - przejdź CAPTCHA wyłącznie klawiaturą,
   - przejdź ją z czytnikiem ekranu przy wygaszonym ekranie (kurtyna ekranu: NVDA+Ctrl+Esc, VoiceOver VO+Shift+F11, TalkBack: przyciemnienie ekranu w ustawieniach TalkBack),
   - poszukaj alternatywy: wersji dźwiękowej, innej metody logowania, kontaktu z obsługą,
   - przy łamigłówkach obrazkowych („zaznacz rowery”) sprawdź teksty alternatywne obrazków (1.1.1).
4. **Werdykt:** 🚩 **Czerwona flaga**, bo CAPTCHA tekstowa bez alternatywy jest jedyną drogą.
5. **Co by pomogło:** weryfikacja w tle bez zagadki (np. rozwiązania w stylu Altcha czy Friendly Captcha), alternatywne metody logowania, link logowania w e-mailu.
   - Linki z wytycznych (każdy przez `ExternalLink`, D-049): https://altcha.org/ · https://www.ux-bulletin.com/accessible-captcha-alternatives/ · https://www.w3.org/WAI/GL/wiki/Captcha_Alternatives_and_thoughts · https://friendlycaptcha.com/insights/captcha-alternative/

**Komentarz Ally:** „Pokręcone literki nie chronią zdjęć przed obcymi, tylko przed Tobą.”

🔧 Notatka dla zespołu: 12C ma jeden werdykt Ally (🚩, bez zależności od platformy), więc „Porównaj z Ally” działa jak w innych testach. Ten układ karty to D-050.

### 2.9 Ściąga

> 🔧 Notatka dla zespołu: każdy link poza stronę przez komponent `ExternalLink` (D-049).

- **KS 3.3.8 Dostępne uwierzytelnianie (minimum) (AA):** https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
- **Techniki (z wytycznych):** uwierzytelnianie linkiem w e-mailu · odpowiednio sformatowane pola e-mail i hasła (autouzupełnianie) · WebAuthn jako alternatywa dla loginu i hasła · logowanie przez zewnętrzny serwis (OAuth) · uwierzytelnianie dwuskładnikowe
- **Powiązane:** 3.3.7 Ponowny wpis (wyjątek: ponowne wpisanie wygasłego kodu jest dozwolone), 3.2.2 Podczas wprowadzania danych (automatyczne przeskakiwanie fokusa w polach kodu), 1.1.1 Treść nietekstowa (teksty alternatywne w łamigłówkach obrazkowych)
- **Zestawy testowe:** NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android)

---

## 3. Wspólne dane dla dem

### 3.1 Teksty w każdym demie (z `DemoLayout`)
Jak w randce 6 (`docs/scenarios/date-06.md`, 3.1), z numerem 12:
- tytuł strony: „Test 12A: Wklej hasło · Wersja do testu · Randka w ciemno z formularzem” (na wersji poprawionej „… · Wersja poprawiona · …”),
- okruszki „Randka 12 › Test 12A”, link „Wróć do randki 12” przed formularzem (D-042),
- banery wersji do testu i wersji poprawionej (D-037), informacja „Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.”,
- zwinięte „Co sprawdzić” (ta sama lista na obu wersjach, D-044) i „Co mówi czytnik ekranu” z odczytem tylko tej wersji, z linią „Przybliżony odczyt, ujednolicony dla osób, które nie korzystają z czytnika ekranu na co dzień.” (D-036, D-061),
- na dole, tylko na wersji do testu, najpierw „Wróć do randki i oceń kandydata” (D-042, D-060), pod nim „Zobacz wersję poprawioną” / „Zobacz wersję do testu” (D-040).

### 3.2 Ramka „Twoja notatka” (na każdej stronie demo, D-015)
Komponent `NoteBox`, wyraźnie oznaczony jako dane fikcyjne:
- E-mail: `ola.test@example.com`
- Hasło: `Rower-Plaza-42`
- Kod z SMS-a: `482915` (w demie zawsze ten sam)

Tekst nad danymi: „Dane do demo, fikcyjne. Możesz je zaznaczyć i skopiować.”
**Brak** odpowiedzi na pytanie zabezpieczające (patrz 12D).

### 3.3 Logika logowania (wszystkie dema)
- Poprawne dane: e-mail i hasło z notatki (e-mail bez względu na wielkość liter, hasło dokładnie).
- Błędne dane: komunikat przy formularzu „Nieprawidłowy e-mail lub hasło.” (identycznie w obu wersjach, powiązany z formularzem i ogłaszany w regionie statusu obecnym od załadowania strony). Fokus zostaje na przycisku.
- **Hasło nigdy nie trafia do adresu URL.** Formularze logowania są przechwytywane w JS, bez wysyłki GET.

### 3.4 Widok „Nasze zdjęcia” (nagroda po zalogowaniu)
Po poprawnym zalogowaniu formularz znika, w jego miejscu pojawia się nagłówek `h2` **„Nasze zdjęcia”** (fokus przechodzi na nagłówek, `tabindex="-1"`) i lista 6 kart „zdjęć”. To fikcyjne opisy bez grafik (ilustracje: decyzja O-002):
1. Dwie filiżanki kawy na stoliku w kawiarni
2. Dwa rowery oparte o ławkę w parku
3. Zachód słońca nad jeziorem
4. Gofry z bitą śmietaną na papierowej tacce
5. Bilety do kina na wieczorny seans
6. Parasol w deszczu przed wejściem do restauracji

Każda karta: `figure` z ramką-zaślepką (neutralny prostokąt z ikoną aparatu, `aria-hidden`) i `figcaption` z opisem. **Bez zdjęć ludzi.**
Ten widok jest identyczny we wszystkich wersjach, które pozwalają się zalogować.

---

## 4. Test 12A: „Wklej hasło”

**Cel:** pokazać, że blokada wklejania odbiera mechanizm pomocniczy (kopiowanie z notatki lub menedżera haseł).

### 4.1 Wspólne elementy
- Nagłówek `h1`: „Zaloguj się do albumu Nasze zdjęcia”
- Kontekst: „Pan Logowanie wrzucił zdjęcia z randki. Hasło masz w notatce.”
- Ramka „Twoja notatka”.
- Formularz:
  - **„E-mail”**: `type="email"`, `autocomplete="username"`,
  - **„Hasło do albumu”**: `type="password"`, `autocomplete="current-password"`,
  - przycisk przełączający **„Pokaż hasło”** (`aria-pressed`; tekst zmienia się na „Ukryj hasło”), typ pola zmienia się na `text`,
  - przycisk **„Zaloguj się”**.

### 4.2 Zła wersja (`/demo/12/12a`)
- **Błąd:** w polu „Hasło do albumu” **wklejanie jest zablokowane** (`paste` z `preventDefault`), po cichu i bez komunikatu. Pole e-mail pozwala wklejać.
- Wpisanie hasła ręcznie działa, więc logowanie jest możliwe.

### 4.3 Dobra wersja (`/demo/12/12a-fixed`)
- Wklejanie działa w obu polach.

### 4.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Zaznacz hasło w notatce i skopiuj je (menu kontekstowe → Kopiuj).
   2. Kliknij pole „Hasło do albumu” i wklej (menu kontekstowe → Wklej).
   3. Kliknij „Pokaż hasło” i sprawdź, co jest w polu.
2. **Klawiatura (bez czytnika ekranu):**
   1. Skopiuj hasło z notatki (Ctrl + C na Windows, Cmd + C na macOS).
   2. Przejdź Tabem do „Hasło do albumu” i wklej (Ctrl + V albo Cmd + V).
   3. Przejdź do „Pokaż hasło”, naciśnij spację i sprawdź, co jest w polu.
3. **Czytnik ekranu:**
   1. **NVDA:** wklej hasło jak wyżej i posłuchaj, co czytnik mówi o polu. Naciśnij „Pokaż hasło” i posłuchaj.
   2. **VoiceOver:** wklej hasło jak wyżej i posłuchaj, co VoiceOver mówi o polu. Naciśnij „Pokaż hasło” i posłuchaj.
   3. **TalkBack:** przytrzymaj tekst hasła w notatce, wybierz „Kopiuj”, potem w polu hasła użyj „Wklej” z menu kontekstowego albo z menu TalkBack. Zanotuj, co jest w polu.
   4. Spróbuj się zalogować i zanotuj, co słychać.

### 4.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Po wklejeniu | pole zostaje puste. „Hasło do albumu, pole edycji chronione, puste” | pole zawiera hasło |
| „Pokaż hasło” i logowanie | pole puste, logowanie tylko po ręcznym wpisaniu | „Pokaż hasło, przycisk przełącznika, wciśnięty”, a logowanie się udaje: „Nasze zdjęcia, nagłówek poziom 2” |

### 4.6 Werdykt
- 🚩 **Czerwona flaga:** jeśli to jedyna droga logowania, bo zostaje tylko pamięć i przepisywanie znak po znaku.

**Komentarz Ally:** „Nie pozwala skorzystać z notatki, a potem dziwi się, że hasło się nie zgadza. Ostrożność nie powinna wyglądać jak sabotaż.”

### 4.7 Kryteria akceptacji testu
- [ ] Blokada wklejania tylko w polu hasła i tylko w złej wersji.
- [ ] „Pokaż hasło” działa w obu wersjach i ma stan `aria-pressed`.
- [ ] Hasło nie trafia do adresu URL.

---

## 5. Test 12B: „Podaj 2., 5. i 9. znak hasła”

**Cel:** pokazać hasło maskowane (wzorzec znany z bankowości), które łamie menedżery haseł i wymaga liczenia znaków w pamięci.

🔧 Notatka dla zespołu: tu błędem jest **cały wzorzec logowania**, więc obie wersje różnią się budową formularza i kontekstem. To nie łamie zasady jednego błędu: badana cecha to „czy menedżer haseł i wklejanie mogą pomóc”.

### 5.1 Przygotowanie testera (tekst na obu stronach demo, w `<details>` „Zanim zaczniesz”)
„Zapisz dane z notatki w menedżerze haseł przeglądarki dla tej strony:
- Chrome (Windows, macOS, Android): Menedżer haseł Google → Dodaj.
Możesz też zalogować się raz w wersji poprawionej i zgodzić się na zapisanie hasła.”

> 🔧 Notatka dla zespołu: nazwy menu mogą się różnić między wersjami przeglądarek. Do potwierdzenia w pilocie. Wcześniej tekst mówił „w dobrej wersji”, a na stronie używamy nazwy „wersja poprawiona” (D-037).

### 5.2 Zła wersja (`/demo/12/12b`)
- Nagłówek `h1`: „Zaloguj się do albumu Nasze zdjęcia”
- Kontekst: „Ze względu na prywatność zdjęć Pan Logowanie prosi tylko o wybrane znaki hasła.”
- Krok 1: pole **„E-mail”** (`autocomplete="username"`) i przycisk **„Dalej”**.
- Krok 2 (po „Dalej”, na tej samej stronie, fokus na nagłówek kroku `h2` „Podaj 2., 5. i 9. znak hasła”):
  - `fieldset` z `legend` **„Podaj 2., 5. i 9. znak hasła”**,
  - 14 pól jednoznakowych `type="password"`, `maxlength="1"`, `autocomplete="off"`, z etykietami „Znak 1”…„Znak 14” (widoczne cyfry nad polami),
  - aktywne tylko pola 2, 5 i 9, pozostałe `disabled`,
  - **bez** automatycznego przeskakiwania (to temat 12E i randki 6),
  - przycisk **„Zaloguj się”**.
- Poprawna odpowiedź dla `Rower-Plaza-42`: znak 2 = `o`, znak 5 = `r`, znak 9 = `a` (wielkość liter ma znaczenie).
- **Błąd:** wzorzec jako całość, czyli test poznawczy (zapamiętaj i przelicz), przy którym menedżer haseł nie pomoże.

### 5.3 Dobra wersja (`/demo/12/12b-fixed`)
- Ten sam nagłówek, kontekst: „Ze względu na prywatność zdjęć Pan Logowanie prosi o hasło.”
- Jeden formularz: „E-mail” (`autocomplete="username"`), „Hasło do albumu” (`autocomplete="current-password"`), „Pokaż hasło”, „Zaloguj się”.
- 🔧 Notatka dla zespołu: menedżery haseł rozpoznają udane logowanie po wysłaniu formularza i zniknięciu go ze strony. Po sukcesie usuń formularz z DOM i pokaż widok „Nasze zdjęcia”. Czy przeglądarka zaproponuje zapisanie hasła, sprawdzamy w pilocie.

### 5.4 Kroki testera

Ta sama lista na obu stronach, więc nie nazywa pól, które ma tylko jedna wersja.

1. **Mysz:**
   1. Kliknij pole „E-mail” i wybierz zapisane konto z podpowiedzi menedżera haseł.
   2. Spróbuj zalogować się do końca. Jeśli formularz prosi o wybrane znaki hasła, podaj je bez zapisywania hasła na kartce.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do „E-mail” i wybierz zapisane konto strzałkami z podpowiedzi menedżera haseł.
   2. Przejdź przez cały formularz do „Zaloguj się”. Zanotuj, co menedżer haseł wypełnił, a co trzeba wpisać z pamięci.
3. **Czytnik ekranu:**
   1. **NVDA:** przejdź przez logowanie i zanotuj, co czytnik ogłasza przy polach hasła i czy menedżer haseł pomaga.
   2. **VoiceOver:** przejdź przez logowanie i zanotuj, co VoiceOver ogłasza przy polach hasła i czy menedżer haseł pomaga.
   3. **TalkBack:** stuknij dwukrotnie w „E-mail” i sprawdź, czy menedżer haseł Google proponuje dane nad klawiaturą ekranową. Przejdź logowanie do końca.

### 5.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Menedżer haseł | menedżer może wypełnić e-mail, ale nie wypełni znaków hasła. „Znak 2, pole edycji chronione”. Trzeba liczyć litery w pamięci | przeglądarka proponuje zapisane konto, a logowanie trwa kilka naciśnięć klawisza |

### 5.6 Werdykt
- 🚩 **Czerwona flaga:** test poznawczy bez alternatywy i bez mechanizmu pomocniczego.

**Komentarz Ally:** „Liczenie znaków hasła na palcach to nie romantyczna gra. To egzamin, na który nikt się nie zapisywał.”

### 5.7 Kryteria akceptacji testu
- [ ] Zła wersja: dwa kroki, 14 pól, aktywne 2, 5 i 9, poprawna walidacja znaków.
- [ ] Dobra wersja: pełne atrybuty autouzupełniania, formularz znika po sukcesie.
- [ ] Hasło ani znaki nie trafiają do adresu URL.

---

## 6. Test 12D: „Gdzie byliśmy na pierwszej randce?”

**Cel:** pokazać, że test poznawczy jest dopuszczalny tylko wtedy, gdy istnieje droga bez niego.

### 6.1 Wspólne elementy
- Nagłówek `h1`: „Nie pamiętasz hasła do albumu?”
- Kontekst: „Pan Logowanie ma na to sposób. Bardzo osobisty.”
- Ramka „Twoja notatka” z dopiskiem: **„Odpowiedzi na pytanie zabezpieczające w notatce nie ma, tak jak w życiu. Znajdziesz ją w sekcji »Co sprawdzić«.”**
- Formularz pytania:
  - etykieta **„Gdzie byliśmy na pierwszej randce?”**, pole tekstowe,
  - przycisk **„Sprawdź odpowiedź”**.
- Poprawna odpowiedź: **„Kawiarnia Pod Filiżanką”**. Porównanie bez względu na wielkość liter i spacje na końcach, ale **z polskimi znakami**, bo dokładność jest częścią lekcji o kruchości takich pytań.
- Błędna odpowiedź: „Odpowiedź nieprawidłowa.” (powiązana z polem i ogłoszona w regionie statusu). Poprawna: widok „Nasze zdjęcia”.
- W `<details>` „Co sprawdzić”: kroki testera i odpowiedź („Odpowiedź na pytanie: Kawiarnia Pod Filiżanką”), na obu wersjach.

### 6.2 Zła wersja (`/demo/12/12d`)
- **Błąd:** pytanie zabezpieczające jest **jedyną drogą**. Nie ma innych metod.

### 6.3 Dobra wersja (`/demo/12/12d-fixed`)
- Ten sam formularz pytania, a pod nim `h2` **„Albo zaloguj się bez pamiętania czegokolwiek”** i dwa przyciski:
  - **„Wyślij mi link do albumu”**,
  - **„Użyj klucza dostępu”**.
- Po naciśnięciu przycisku pod spodem pojawia się panel informacyjny (D-015), a fokus przechodzi na jego nagłówek (`h3`, `tabindex="-1"`):
  - **Link:** nagłówek „Link logowania”. Tekst: „W prawdziwym serwisie na adres ola.test@example.com przyszedłby teraz e-mail z linkiem. Kliknięcie linku loguje do albumu bez hasła.” Lista „Co sprawdzić w prawdziwym serwisie”: przycisk działa z klawiatury · po kliknięciu pojawia się komunikat, a fokus trafia na niego albo komunikat jest ogłaszany · link w e-mailu ma czytelny tekst · proces nie wymaga przepisywania kodu z pamięci. Przycisk **„Udawaj, że link został kliknięty”** → widok „Nasze zdjęcia”.
  - **Klucz dostępu:** nagłówek „Klucz dostępu”. Tekst: „W prawdziwym serwisie pojawiłoby się teraz systemowe okno z prośbą o potwierdzenie odciskiem palca, twarzą albo kodem urządzenia.” Lista „Co sprawdzić”: okno systemowe jest dostępne z czytnikiem · po anulowaniu fokus wraca do przycisku · jest informacja, co zrobić, jeśli urządzenie nie ma klucza. Przycisk **„Udawaj, że potwierdzono”** → widok „Nasze zdjęcia”.

🔧 Notatka dla zespołu: wcześniej przy formularzu dobrej wersji stała ramka Ally „Czy pytanie o pierwszą randkę to »treść osobista«?”. Taka ramka tylko w jednej wersji łamałaby zasadę bliźniaków, więc zostaje wyłącznie na stronie randki (2.7), w „Werdykt swatki Ally” testu 12D (zaakceptowane przez PO, 2026-11-30).

### 6.4 Kroki testera

Ta sama lista na obu stronach, więc nie nazywa przycisków, które ma tylko wersja poprawiona.

1. **Mysz:**
   1. Spróbuj odpowiedzieć na pytanie z pamięci.
   2. Odpowiedz jeszcze raz odpowiedzią z tej sekcji, ale bez polskich znaków. Zanotuj wynik.
   3. Poszukaj na stronie innej drogi logowania niż pytanie. Jeśli jest, przejdź ją do końca.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem przez całą stronę i zanotuj, czy jest inna droga logowania niż pytanie.
   2. Jeśli jest, przejdź ją wyłącznie klawiaturą. Po każdym kroku zanotuj, gdzie jest fokus.
3. **Czytnik ekranu:**
   1. **NVDA:** odpowiedz błędnie i zanotuj, co słychać. Poszukaj innej drogi logowania i przejdź ją, notując, co słychać po każdym kroku.
   2. **VoiceOver:** odpowiedz błędnie i zanotuj, co słychać. Poszukaj innej drogi logowania i przejdź ją, notując, co słychać po każdym kroku.
   3. **TalkBack:** odpowiedz błędnie i zanotuj, co słychać. Poszukaj innej drogi logowania i przejdź ją gestami. Zanotuj, czy fokus TalkBack trafia na nowe informacje.

Odpowiedź na pytanie: Kawiarnia Pod Filiżanką.

### 6.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Błędna odpowiedź | „Odpowiedź nieprawidłowa.” Bez dokładnej odpowiedzi nie ma dalszej drogi | „Odpowiedź nieprawidłowa.” |
| Inna droga logowania | brak | „Link logowania, nagłówek poziom 3”, potem „Udawaj, że link został kliknięty, przycisk”, a na końcu „Nasze zdjęcia, nagłówek poziom 2” |

🔧 Notatka dla zespołu: wiersz „Inna droga logowania” na wersji do testu pomijamy („brak” = nie dotyczy).

### 6.6 Werdykt
- 🚩 **Czerwona flaga** w złej wersji: test pamięci bez alternatywy.
- Wariant do omówienia na stronie randki (bez osobnego dema), w sekcji „Werdykt swatki Ally”: gdy alternatywa istnieje, ale nie działa z klawiaturą albo czytnikiem, to 🟡 **Żółta flaga**.

**Komentarz Ally:** „Wspomnienia z pierwszej randki są piękne, ale nie powinny być hasłem do albumu.”

### 6.7 Kryteria akceptacji testu
- [ ] Obie wersje mają identyczny formularz pytania, logikę odpowiedzi i „Co sprawdzić”.
- [ ] Dobra wersja ma dwie alternatywy z panelami informacyjnymi i przeniesieniem fokusa.
- [ ] Panele wyraźnie mówią, że to symulacja („W prawdziwym serwisie…”).

---

## 7. Test 12E: „Kod z SMS-a”

**Cel:** pokazać, że kod jednorazowy też można zrobić źle. Przy okazji wyjątek z 3.3.7 Ponowny wpis: ponowne wpisanie wygasłego kodu jest dozwolone.

> 🔧 Notatka dla zespołu: **wyjątek od zasady „jeden błąd na demo” (O-007, do decyzji PO):** zła wersja pokazuje typowy wzorzec w całości, czyli 6 pól z przeskakiwaniem, blokadę wklejania i wygaśnięcie bez ostrzeżenia, bo w praktyce te cechy występują razem. W „Co sprawdzić” wymieniamy wszystkie trzy osobno. Alternatywa: rozbić na trzy mikro-sceny.

### 7.1 Wspólne elementy
- Nagłówek `h1`: „Jeszcze tylko kod”
- Kontekst: „Pan Logowanie wysłał Ci kod SMS-em, żeby nikt obcy nie zobaczył zdjęć. Kod masz w notatce.”
- Tekst: „Wysłaliśmy kod na numer kończący się na 42.”
- Przycisk **„Zaloguj się”**, a po poprawnym kodzie widok „Nasze zdjęcia”.
- Błędny kod: „Kod jest nieprawidłowy.” (powiązany i ogłoszony w regionie statusu obecnym od początku).

### 7.2 Zła wersja (`/demo/12/12e`)
- `fieldset` z `legend` **„Kod z SMS-a”**, 6 pól jednocyfrowych, `inputmode="numeric"`, `maxlength="1"`, z etykietami dostępnymi „Cyfra 1 z 6”…„Cyfra 6 z 6”.
- **Błędy wzorca:**
  1. po wpisaniu cyfry fokus **sam przeskakuje** do następnego pola,
  2. **wklejanie zablokowane** we wszystkich polach,
  3. kod **wygasa po 30 sekundach** od załadowania strony, **bez wcześniejszej informacji**. Pola się czyszczą i pojawia się komunikat „Kod wygasł.” z przyciskiem „Wyślij nowy kod” (resetuje licznik, kod w demie ten sam).

### 7.3 Dobra wersja (`/demo/12/12e-fixed`)
- Jedno pole: etykieta **„Kod z SMS-a”**, `inputmode="numeric"`, `autocomplete="one-time-code"`.
- Podpowiedź powiązana z polem: **„Kod ma 6 cyfr i jest ważny 5 minut.”**
- Wklejanie działa, nie ma przeskakiwania. Wygaśnięcia w demie nie symulujemy.

### 7.4 Kroki testera

Ta sama lista na obu stronach.

1. **Mysz:**
   1. Skopiuj kod z notatki i wklej go w pole kodu (menu kontekstowe → Wklej). Zanotuj, co się stało.
   2. Poczekaj chwilę i zanotuj, czy strona informuje, ile czasu masz na wpisanie kodu.
2. **Klawiatura (bez czytnika ekranu):**
   1. Przejdź Tabem do pola kodu i wklej kod (Ctrl + V albo Cmd + V).
   2. Wpisz kod ręcznie w normalnym tempie: najpierw przeczytaj notatkę, potem wpisuj. Zanotuj, gdzie jest fokus po każdej cyfrze.
   3. Spróbuj poprawić drugą cyfrę.
3. **Czytnik ekranu:**
   1. **NVDA:** wpisz kod w normalnym tempie i zanotuj, co słychać po każdej cyfrze i czy czytnik informuje o czasie ważności kodu.
   2. **VoiceOver:** wpisz kod w normalnym tempie i zanotuj, co słychać po każdej cyfrze i czy VoiceOver informuje o czasie ważności kodu.
   3. **TalkBack:** wpisz kod na klawiaturze ekranowej. Zwróć uwagę, czy przeskok fokusa nie zamyka klawiatury i czy TalkBack ogłasza kolejne pola.

### 7.5 Oczekiwany wynik

| | Zła wersja | Dobra wersja |
|---|---|---|
| Wklejenie | nic nie daje | działa, logowanie się udaje |
| Wpisywanie | po każdej cyfrze „Cyfra 2 z 6, pole edycji” itd. Kod potrafi wygasnąć w trakcie: „Kod wygasł.” | „Kod z SMS-a, pole edycji. Kod ma 6 cyfr i jest ważny 5 minut.” |

### 7.6 Werdykt
- 🟡 **Żółta flaga:** kod jest „do przepisania”, a nie „do zapamiętania”, ale blokada wklejania i przeskakiwanie mocno utrudniają.
- 🚩 **Czerwona flaga:** gdy blokada wklejania łączy się z wygaśnięciem w czasie, którego nie da się realnie dotrzymać (w wersji do testu: 30 sekund).

Werdykt końcowy dla wersji do testu: 🚩 Czerwona flaga, bo liczy się najwyższa krytyczność.

**Komentarz Ally:** „Kod ważny pół minuty i zakaz wklejania to wyścig, którego nie da się wygrać. A miało być romantycznie.”

🔧 Notatka dla zespołu: w „Porównaj z Ally” odpowiedzią Ally jest 🚩 Czerwona flaga. Żółta flaga to opis łagodniejszego przypadku, nie odpowiedź.

### 7.7 Kryteria akceptacji testu
- [ ] Zła wersja: przeskakiwanie, blokada wklejania, wygaśnięcie po 30 s bez ostrzeżenia, „Wyślij nowy kod”.
- [ ] Dobra wersja: jedno pole, `autocomplete="one-time-code"`, podpowiedź o ważności, wklejanie działa.
- [ ] Licznik w złej wersji nie odbiera fokusa i nie przeładowuje strony.

---

## 8. Po pilocie: do uzupełnienia

- [ ] zweryfikowane transkrypcje dla 3 zestawów, w tym dokładne brzmienie pustego pola hasła (4.5) i czy „Kod wygasł.” jest odczytywany (7.5),
- [ ] czy przeglądarki proponują zapisanie hasła po logowaniu w 12B (wersja poprawiona),
- [ ] nazwy menu menedżera haseł w Chrome (5.1),
- [ ] zachowanie klawiatury ekranowej TalkBack przy przeskakiwaniu w 12E,
- [ ] decyzja PO: wyjątek od zasady jednego błędu w 12E czy trzy osobne mikro-sceny (O-007),
- [ ] brzmienie werdyktu ogólnego po decyzji o P-06 i P-07.
