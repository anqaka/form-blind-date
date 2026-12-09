# Strona „Narzędzia” (`/tools`)

Status: **do akceptacji PO**, z wyjątkiem sekcji „Czytniki ekranu” (wstęp i podsekcje „Kroki w »Co sprawdzić«”, „Jak dojść do pola formularza”, „Dokumentacja czytników ekranu”): **zaakceptowane przez PO 2026-12-09 i opublikowane** (D-101). · Treść na stronę słowo w słowo.

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” nie trafiają na stronę.

🔧 Notatka dla zespołu: adres `/tools`, link w stopce „Narzędzia”. Każda sekcja `##` dostaje stałą kotwicę (podaną w nawiasie klamrowym), żeby podpowiedzi „?” i kroki „Co sprawdzić” mogły linkować prosto do niej, np. `/tools#skanery`. Wszystkie linki zewnętrzne przez `ExternalLink` (D-049). Skróty klawiszowe w znaczniku `<kbd>`. Nazwy menu w systemach zmieniają się między wersjami, dlatego przy nich jest uwaga „nazwy mogą się różnić”. Przed publikacją PO sprawdza skróty na swoich urządzeniach.

---

# Narzędzia

Ta strona zbiera narzędzia, których używasz w randkach: od zwykłej klawiatury, przez skanery i DevTools, po czytniki ekranu na komputerze i telefonie. Przy każdym narzędziu jest krótko: do czego służy, jak je włączyć i czego używamy w testach.

**Ally:** „Na randkę idzie się przygotowanym. Na test dostępności też”.

## Zanim zaczniesz {#zanim-zaczniesz}

- **Automaty wyłapują tylko część problemów.** Skaner powie, że pole nie ma etykiety, ale nie powie, czy etykieta „Pole 1” ma sens. Dlatego w randkach łączymy narzędzia automatyczne z testami ręcznymi.
- **Najpierw narzędzia, potem test ręczny.** Skaner i drzewo dostępności szybko pokazują, gdzie szukać. Klawiatura i czytnik ekranu pokazują, jak to naprawdę działa.
- **Nazwy menu mogą się różnić** między wersjami systemów, przeglądarek i producentami telefonów. Jeśli nie znajdujesz opcji pod podaną nazwą, poszukaj jej w ustawieniach dostępności.

## Klawiatura {#klawiatura}

Najprostsze i najważniejsze narzędzie. Wiele osób korzysta z komputera bez myszy, a czytniki ekranu na komputerze też obsługuje się klawiaturą.

| Klawisz | Co robi |
|---|---|
| `Tab` | przechodzi do następnego elementu, z którym można coś zrobić |
| `Shift` + `Tab` | wraca do poprzedniego elementu |
| `Enter` | aktywuje link albo przycisk, wysyła formularz |
| `Spacja` | zaznacza pole wyboru, naciska przycisk |
| strzałki | przechodzą między opcjami w grupie przycisków opcji i na liście rozwijanej |
| `Alt` + strzałka w dół (Windows) | otwiera listę rozwijaną bez zmiany wartości |
| `Esc` | zamyka okno, menu albo podpowiedź |

**Na co patrzysz:** czy widać, gdzie jest fokus, czy kolejność przechodzenia jest logiczna i czy da się wszystko zrobić bez myszy.

**Uwaga dla macOS:** domyślnie `Tab` w niektórych miejscach pomija część elementów. Włącz nawigację klawiaturą: Ustawienia systemowe → Klawiatura → „Nawigacja klawiaturą” (nazwy mogą się różnić).

## Skanery dostępności {#skanery}

Skaner to rozszerzenie przeglądarki albo narzędzie wbudowane w DevTools, które automatycznie sprawdza stronę i wypisuje znalezione problemy.

| Skaner | Gdzie | Jak uruchomić |
|---|---|---|
| **axe DevTools** (Deque) | rozszerzenie do Chrome, darmowa wersja wystarczy | otwórz DevTools (`F12` albo `Cmd` + `Option` + `I`), przejdź do karty „axe DevTools” i uruchom skanowanie całej strony |
| **WAVE** (WebAIM) | rozszerzenie do Chrome | kliknij ikonę WAVE na pasku przeglądarki. Problemy pojawią się jako ikony bezpośrednio na stronie |
| **Lighthouse** | wbudowany w DevTools Chrome | DevTools → karta „Lighthouse” → zaznacz „Accessibility” i uruchom analizę |

**Co skanery wyłapują dobrze:** brak etykiet i nazw, zbyt niski kontrast, brak tekstów alternatywnych, błędy w atrybutach ARIA, brakujące nagłówki tabel.

**Czego skaner nie oceni:** czy etykieta ma sens, czy komunikat o błędzie mówi, jak go poprawić, czy fokus trafia we właściwe miejsce, czy strona nie przeładowuje się niespodziewanie. To sprawdzasz ręcznie.

**W randkach:** skanery przydają się szczególnie w randkach 1 i 4. Pamiętaj, że brak zgłoszeń w skanerze nie znaczy, że formularz jest dostępny.

## Drzewo dostępności w DevTools {#drzewo-dostepnosci}

Drzewo dostępności to „wersja strony”, którą przeglądarka przekazuje czytnikom ekranu i innym technologiom wspomagającym. Pokazuje, jak element się przedstawia, a nie jak wygląda.

**Jak otworzyć (Chrome):**
1. Kliknij prawym przyciskiem myszy pole formularza i wybierz „Zbadaj”.
2. W panelu „Elements” znajdź kartę „Accessibility” (zwykle obok „Styles”).
3. W sekcji „Computed Properties” zobaczysz m.in.:
   - **Name** (nazwa): jak element się przedstawia, np. „Twój e-mail”,
   - **Role** (rola): czym jest, np. pole tekstowe, przycisk opcji,
   - **Description** (opis): dodatkowa informacja, np. instrukcja z `aria-describedby`,
   - **Invalid**, **Required** i inne stany pola.

Przy nazwie widać też, **skąd pochodzi**: z elementu `label`, z `aria-label`, z `aria-labelledby` albo z placeholdera.

**W randkach:** to główne narzędzie w randce 4 („Catfishing”), gdzie obie wersje wyglądają tak samo, a różnią się tylko kodem. Przydaje się też w randkach 1, 3 i 9.

## Kontrast {#kontrast}

| Narzędzie | Jak używać |
|---|---|
| **Próbnik kolorów w DevTools** | zbadaj element z tekstem, w panelu „Styles” kliknij kwadracik koloru przy `color`. Próbnik pokazuje współczynnik kontrastu i czy spełnia wymagania |
| **Colour Contrast Analyser** (TPGi) | darmowa aplikacja na Windows i macOS. Pipetą wybierasz kolor tekstu i tła, a aplikacja liczy kontrast |

**Wymagania (WCAG, poziom AA):** co najmniej 4,5:1 dla zwykłego tekstu, 3:1 dla dużego tekstu oraz elementów interfejsu, np. ramki pola czy obrysu fokusa.

**W randkach:** kontrast placeholdera w randkach 1 i 2.

## Czytniki ekranu {#czytniki-ekranu}

Czytnik ekranu odczytuje na głos (albo przekazuje na monitor brajlowski) to, co jest na ekranie i w drzewie dostępności. Na komputerze obsługuje się go klawiaturą, na telefonie gestami (albo klawiaturą zewnętrzną podłączoną do telefonu).

**Dobra rada na start:** jeśli używasz czytnika ekranu pierwszy raz, zanim zaczniesz testować, poćwicz kilka minut na zwykłej stronie, np. na stronie jednej z randek. Czytnik na początku mówi dużo i szybko. Tempo mowy możesz zmienić w ustawieniach.

🔧 Notatka dla zespołu: na stronie są na razie tylko wstęp tej sekcji i trzy podsekcje poniżej (zaakceptowane przez PO 2026-12-09). Opisy poszczególnych czytników (NVDA, {en:VoiceOver}, {en:TalkBack}) czekają, aż PO sprawdzi skróty. Trzy podsekcje poniżej („Kroki w »Co sprawdzić«”, „Jak dojść do pola formularza”, „Dokumentacja czytników ekranu”) dopisane według D-101 (PO, 2026-12-09), do akceptacji PO. Do nich prowadzą link „Jak obsługiwać czytnik ekranu” nad krokami „Co sprawdzić” (D-100) i w linii „Narzędzia” na stronie randki (D-102), dlatego stoją na początku sekcji, przed opisami poszczególnych czytników.

### Kroki w „Co sprawdzić” {#kroki}

Kroki dla czytnika ekranu w „Co sprawdzić” są ogólne: mówią, co zrobić i co sprawdzić, a nie którymi klawiszami albo gestami. Dzięki temu nadają się do każdego czytnika. Czasowniki w krokach znaczą:

- **Przejdź do:** przenieś fokus czytnika na wskazany element, np. Tabem na komputerze albo przesuwaniem palca na telefonie.
- **Przeglądaj opcje:** posłuchaj kolejnych opcji listy albo grupy, ale żadnej nie zatwierdzaj.
- **Otwórz listę:** rozwiń listę rozwijaną, żeby usłyszeć jej opcje.
- **Wybierz i zatwierdź:** przejdź do opcji i potwierdź wybór, tak jak zrobiłby to użytkownik.
- **Aktywuj:** naciśnij przycisk, zaznacz albo odznacz pole wyboru, otwórz link.
- **Wpisz:** wpisz tekst w pole, na komputerze z klawiatury, na telefonie klawiaturą ekranową.

Gdy telefon z Androidem i iPhone zachowują się inaczej, krok ma krótki dopisek, np. „(Android: …)”.

### Jak dojść do pola formularza {#jak-dojsc-do-pola}

**Na komputerze:** kroki mówią zwykle „Przejdź Tabem”, bo `Tab` działa tak samo w każdym czytniku. Czytniki mają też skróty, które przenoszą prosto do następnego pola formularza, i listę elementów strony, np. wszystkich pól albo przycisków. Każdy czytnik ma do tego własne klawisze: znajdziesz je w jego dokumentacji (lista niżej).

**{en:TalkBack} (Android):**
- przesuwaj jednym palcem w prawo, żeby przechodzić element po elemencie (w lewo: poprzedni element),
- albo ustaw czytanie „Elementy sterujące”: przesuwaj trzema palcami w prawo lub w lewo, aż usłyszysz „Elementy sterujące”, a potem przesuń jednym palcem w dół, żeby przejść do następnego elementu sterującego (w górę: do poprzedniego). Elementy sterujące to m.in. pola tekstowe, pola wyboru, przełączniki i przyciski.

Nazwy menu i ustawień mogą się różnić w zależności od producenta telefonu. Instrukcja: [Poruszanie się po urządzeniu z użyciem {en:TalkBack}](https://support.google.com/accessibility/android/answer/6006598?hl=pl).

**{en:VoiceOver} (iPhone):**
- przesuwaj jednym palcem w prawo, żeby przechodzić element po elemencie (w lewo: poprzedni element),
- albo użyj pokrętła: obracaj dwoma palcami na ekranie, aż usłyszysz „Narzędzia formularzy”, a potem przesuń jednym palcem w dół, żeby przejść do następnego elementu formularza (w górę: do poprzedniego).

Opis na podstawie dokumentacji Apple, jeszcze niesprawdzony na iPhonie. Instrukcja: [Pokrętło {en:VoiceOver} na iPhonie lub iPadzie](https://support.apple.com/pl-pl/111796).

🔧 Notatka dla zespołu: do weryfikacji na iPhonie (PO jeszcze nie sprawdziła). Propozycja: do czasu sprawdzenia na stronie zostaje zdanie „Opis na podstawie dokumentacji Apple, jeszcze niesprawdzony na iPhonie.” jako zwykły tekst pod listą, bez ikony i bez wyróżnienia kolorem; po sprawdzeniu usuwamy je. Według Apple pozycja „Narzędzia formularzy” przechodzi „między przyciskami i menu w formularzach”, a pola tekstowe mają osobną pozycję „Pola tekstowe”: przy weryfikacji sprawdzić, czy „Narzędzia formularzy” trafia też do pól tekstowych, i w razie potrzeby wymienić obie pozycje. Słowo „pokrętło” tylko dla iPhone'a (D-071). Źródło dla {en:TalkBack} sprawdzone przez PO na telefonie.

### Dokumentacja czytników ekranu {#dokumentacja-czytnikow}

- [NVDA: podręcznik użytkownika](https://download.nvaccess.org/documentation/pl/userGuide.html) (Windows)
- [JAWS: dokumentacja](https://support.freedomscientific.com/products/blindness/jawsdocumentation) (Windows, po angielsku)
- [Narrator: pełny przewodnik](https://support.microsoft.com/pl-pl/accessibility/windows/narrator/complete-guide-to-narrator) (Windows)
- [{en:VoiceOver} na Macu: podręcznik użytkownika](https://support.apple.com/pl-pl/guide/voiceover/welcome/mac)
- [{en:VoiceOver} na iPhonie: włączanie i ćwiczenie gestów](https://support.apple.com/pl-pl/guide/iphone/iph3e2e415f/ios)
- [{en:TalkBack}: pierwsze kroki na Androidzie](https://support.google.com/accessibility/android/answer/6283677?hl=pl)

🔧 Notatka dla zespołu: linki sprawdzone 2026-12-09 (strona odpowiada i ma oczekiwany tytuł): NVDA „Podręcznik użytkownika - NVDA 2026.3.2” (adres bieżącej wersji, zmienia się z nowymi wydaniami); Microsoft „Pełny przewodnik Narratora” (stary adres przekierowuje na podany); Apple „Podręcznik użytkownika VoiceOver na Macu”, „Włączanie VoiceOver i ćwiczenie gestów na iPhonie”, „Pokrętło VoiceOver na iPhonie lub iPadzie”; Google „Pierwsze kroki na Androidzie z TalkBack”, „Poruszanie się po urządzeniu z użyciem TalkBack”. **JAWS:** strona Freedom Scientific blokuje automatyczne sprawdzanie (ochrona przed botami), więc adres oficjalnej strony dokumentacji pochodzi z wyszukiwarki; PO sprawdziła go w przeglądarce 2026-12-09 (działa). Polskiej dokumentacji JAWS-a u producenta nie znaleziono. Wszystkie linki przez `ExternalLink` (D-049).

### NVDA (Windows) {#nvda}

Darmowy czytnik ekranu dla Windows.

- **Instalacja:** pobierz ze strony nvaccess.org.
- **Włączenie:** `Ctrl` + `Alt` + `N` (jeśli przy instalacji utworzono skrót) albo z menu Start.
- **Wyłączenie:** `NVDA` + `Q`.
- **Klawisz NVDA:** domyślnie `Insert`. Można ustawić także `Caps Lock`.

| Skrót | Co robi |
|---|---|
| `Ctrl` | zatrzymuje mowę |
| `Tab`, `Shift` + `Tab` | przechodzi między elementami interaktywnymi |
| strzałka w dół / w górę | czyta stronę po kolei |
| `NVDA` + `Spacja` | przełącza tryb przeglądania i tryb formularza |
| `H`, `F`, `B`, `T` | przechodzi do następnego nagłówka, pola formularza, przycisku, tabeli |
| `NVDA` + `F7` | lista elementów: linki, nagłówki, pola formularza, przyciski |
| `Ctrl` + `Alt` + strzałki | porusza się po komórkach tabeli |
| `NVDA` + `Ctrl` + `Esc` | kurtyna ekranu: wygasza obraz, a czytnik działa dalej |

**Tryb formularza:** gdy przejdziesz `Tab` do pola, NVDA zwykle sam przełącza się w tryb formularza. Wtedy litery wpisują tekst, a nie przenoszą do nagłówków.

### VoiceOver (macOS) {#voiceover-macos}

Czytnik ekranu wbudowany w macOS.

- **Włączenie i wyłączenie:** `Cmd` + `F5` (albo trzykrotne naciśnięcie Touch ID).
- **Klawisz VO:** `Control` + `Option`.

| Skrót | Co robi |
|---|---|
| `Control` | zatrzymuje mowę |
| `Tab`, `Shift` + `Tab` | przechodzi między elementami interaktywnymi |
| `VO` + strzałka w prawo / w lewo | przechodzi do następnego / poprzedniego elementu |
| `VO` + `Spacja` | aktywuje element, np. otwiera listę rozwijaną |
| `VO` + `U` | lista elementów: nagłówki, linki, pola formularza, przyciski. Strzałki w lewo i w prawo zmieniają listę. W dokumentacji Apple ta funkcja nazywa się „pokrętło” ({en:rotor}). |
| `VO` + `Shift` + `F11` | kurtyna ekranu |

**W naszym zakresie** używamy VoiceOvera z Chrome. Apple projektuje VoiceOvera przede wszystkim pod Safari, więc wyniki mogą się różnić. Więcej na stronie „Na czym testować?”.

### VoiceOver (iPhone i iPad) {#voiceover-ios}

Czytnik ekranu wbudowany w iOS i iPadOS. To najpopularniejszy czytnik na telefonach, choć nie ma go w naszym zakresie testów.

- **Włączenie:** Ustawienia → Dostępność → VoiceOver (nazwy mogą się różnić).
- **Szybkie włączanie i wyłączanie:** ustaw Skrót dostępności (Ustawienia → Dostępność → Skrót dostępności → VoiceOver), a potem naciśnij trzy razy przycisk boczny.
- **Ważne:** po włączeniu VoiceOvera telefon obsługuje się inaczej. Jedno dotknięcie zaznacza element, a dopiero dwukrotne stuknięcie go aktywuje. Zanim go włączysz, upewnij się, jak go wyłączyć.

| Gest | Co robi |
|---|---|
| przesunięcie jednym palcem w prawo / w lewo | następny / poprzedni element |
| dwukrotne stuknięcie | aktywuje zaznaczony element |
| przesunięcie dwoma palcami w górę | czyta cały ekran od góry |
| obrót dwoma palcami (jak pokrętło) | pokrętło: wybór, po czym się poruszasz (nagłówki, pola formularza, linki) |
| przesunięcie jednym palcem w górę / w dół | następny / poprzedni element według wybranej pozycji pokrętła |
| stuknięcie dwoma palcami | zatrzymuje i wznawia mowę |
| trzykrotne stuknięcie trzema palcami | kurtyna ekranu |

**Domyślna przeglądarka:** Safari. Na iPhonie inne przeglądarki też korzystają z silnika Safari.

### TalkBack (Android) {#talkback}

Czytnik ekranu w telefonach z Androidem.

- **Włączenie:** Ustawienia → Ułatwienia dostępu → TalkBack (nazwy różnią się zależnie od producenta telefonu).
- **Szybkie włączanie i wyłączanie:** po ustawieniu skrótu przytrzymaj oba przyciski głośności przez około 3 sekundy.
- **Ważne:** po włączeniu TalkBacka jedno dotknięcie zaznacza element, a dwukrotne stuknięcie go aktywuje. Przewijanie wymaga dwóch palców.

| Gest | Co robi |
|---|---|
| przesunięcie jednym palcem w prawo / w lewo | następny / poprzedni element |
| dwukrotne stuknięcie | aktywuje zaznaczony element |
| przesunięcie dwoma palcami | przewija ekran |
| menu TalkBack (stuknięcie trzema palcami albo, w starszych wersjach, przesunięcie w dół i w prawo) | ustawienia czytania, w tym nawigacja po nagłówkach i polach formularza |

**Klawiatura ekranowa:** przy wpisywaniu tekstu TalkBack odczytuje litery pod palcem. Literę wpisujesz, podnosząc palec (albo dwukrotnym stuknięciem, zależnie od ustawień).

**Ukrycie ekranu:** TalkBack ma opcję przyciemnienia ekranu w swoim menu albo ustawieniach (nazwa zależy od wersji).

## Powiększenie {#powiekszenie}

- **Powiększenie przeglądarki:** `Ctrl` + `+` (Windows) albo `Cmd` + `+` (macOS). Sprawdzamy 200% i 400%. Przy 400% strona nie powinna wymagać przewijania w poziomie.
- **Powiększenie całego ekranu:** Lupa w Windows (`Win` + `+`), Powiększenie w macOS i iOS (w ustawieniach dostępności).

**Na co patrzysz:** czy etykiety, instrukcje i komunikaty o błędach są nadal przy swoich polach i czy nic się nie ucina (randka 3, test z uciętymi opcjami).

## Filtry kolorów i skala szarości {#filtry-kolorow}

Pozwalają sprawdzić, czy informacja nie jest przekazywana wyłącznie kolorem, np. czerwona ramka bez tekstu.

| Gdzie | Jak włączyć |
|---|---|
| **DevTools (Chrome)** | DevTools → menu „⋮” → More tools → Rendering → „Emulate vision deficiencies”, np. achromatopsja (skala szarości) |
| **macOS** | Ustawienia systemowe → Dostępność → Ekran → Filtry kolorów |
| **Windows** | Ustawienia → Dostępność → Filtry kolorów |
| **Android** | Ustawienia → Ułatwienia dostępu → Korekcja kolorów albo Skala szarości |

Nazwy menu mogą się różnić.

**W randkach:** randka 8 (błąd zaznaczony tylko kolorem).

## Menedżer haseł {#menedzer-hasel}

Menedżer haseł zapamiętuje i wypełnia dane logowania. Dla wielu osób to podstawowy sposób na hasła, więc formularz nie może go blokować.

- **Chrome (komputer i Android):** Menedżer haseł Google. Ustawienia Chrome → Autouzupełnianie i hasła → Menedżer haseł Google. Możesz tu ręcznie dodać fikcyjne dane z randki.
- **iPhone:** aplikacja Hasła (albo Ustawienia → Hasła, zależnie od wersji iOS).

**Na co patrzysz:** czy menedżer proponuje zapisane dane i czy da się wkleić hasło.

**W randkach:** randka 12 (logowanie do albumu „Nasze zdjęcia”).

## Sterowanie głosem {#sterowanie-glosem}

Osoby, które nie używają rąk do obsługi komputera, mówią polecenia, np. „kliknij E-mail”. Działa to tylko wtedy, gdy nazwa pola w kodzie zawiera tekst widocznej etykiety.

- **macOS i iOS:** Sterowanie głosem (Ustawienia → Dostępność → Sterowanie głosem).
- **Android:** Voice Access.
- **Windows:** dostęp głosowy (Voice access) w Windows 11 albo Dragon.

Sprawdź, czy narzędzie obsługuje język polski. Jeśli nie, możesz testować po angielsku, wymawiając polskie nazwy pól.

**W randkach:** randka 4 (pole z nazwą „input_23” zamiast widocznej etykiety).

## Więcej {#wiecej}

- NVDA, pobieranie: https://www.nvaccess.org/
- WebAIM, testowanie z czytnikami ekranu: https://webaim.org/articles/screenreader_testing/
- Chrome DevTools, funkcje dostępności: https://developer.chrome.com/docs/devtools/accessibility/reference

🔧 Notatka dla zespołu: dokumentacja czytników przeniesiona do sekcji „Czytniki ekranu” (D-101), tu bez powtórzeń. Przed publikacją sprawdzić, czy wszystkie linki z sekcji „Więcej” działają (zwłaszcza polskie wersje stron Apple i Google). Jeśli któryś prowadzi donikąd, zastąpić go wersją angielską albo usunąć.

---

🔧 Notatka dla zespołu: materiał poniżej był w `main` (D-065), a szkic strony z gałęzi `docs/tools-page` go pominął. Przywrócony przy scaleniu szkicu (D-101), żeby nie zginęły linki sprawdzone 2026-12-02. Przy akceptacji strony PO decyduje, co z niego przenieść do sekcji „Filtry kolorów i skala szarości”.

## Materiał dla PO: skala szarości i symulacja widzenia barw (D-065)

🔧 Notatka dla zespołu: szkic do treści strony, przygotowany przy randce 8 (test 8A, „Co sprawdzić” odsyła na tę stronę). **Nie jest jeszcze publikowany.** Trafi na stronę dopiero, gdy PO włączy go do swojej treści. Linki sprawdzone 2026-12-02. Przed publikacją: sprawdzić, co dokładnie symuluje {en:Pour} i czy nie wysyła treści strony poza przeglądarkę, oraz polskie nazwy menu.

### Skala szarości i symulacja widzenia barw

Pomaga sprawdzić, czy informacja nie jest przekazywana samym kolorem (KS 1.4.1 Użycie koloru), np. czy błąd w formularzu to coś więcej niż czerwona ramka.

**Na komputerze:**
- **{en:DevTools} w Chrome**, bez instalowania czegokolwiek: menu z trzema kropkami → {en:More tools} → {en:Rendering} → {en:Emulate vision deficiencies}. Do wyboru m.in. {en:Achromatopsia} (skala szarości) i symulacje różnych zaburzeń widzenia barw. Działa tylko na bieżącej karcie. Dokumentacja: https://developer.chrome.com/docs/devtools/rendering/apply-effects?hl=pl
- **Ustawienia systemu:** filtry kolorów w Windows (https://support.microsoft.com/pl-pl/accessibility/windows/use-color-filters-in-windows) i macOS (https://support.apple.com/pl-pl/guide/mac-help/mchl11ddd4b3/mac). Zmieniają cały ekran, nie tylko przeglądarkę.
- **Wtyczki do przeglądarki**, np. {en:Pour} (https://chromewebstore.google.com/detail/pour-accessibility-checke/cmebappepecpgihmahkfmaahmajglgch). Uwaga: nie każda wtyczka do testowania dostępności ma symulację kolorów, np. {en:axe DevTools} jej nie ma.

**Na telefonie:**
- **Android:** ustawienia systemu, korekcja kolorów z opcją „Skala szarości”. Instrukcja: https://support.google.com/accessibility/android/answer/11183305?hl=pl. Nazwy menu różnią się w zależności od producenta telefonu.
- **iPhone:** Ustawienia → Dostępność → Ekran i wielkość tekstu → Filtry kolorów → Skala szarości. Instrukcja: https://support.apple.com/pl-pl/guide/iphone/iph3e2e1fb0/ios
