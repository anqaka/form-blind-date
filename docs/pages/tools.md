# Strona „Narzędzia” (`/tools`)

Status: **zaakceptowane przez PO 2026-12-10, opublikowane** (cała strona; bez sekcji „Menedżer haseł”, przeniesionej do backlogu do czasu randki 12; nowa sekcja „Wtyczka do audytu ręcznego”; sekcja „Czytniki ekranu”: wstęp i trzy pierwsze podsekcje bez zmian, zaakceptowane 2026-12-09, D-101) · Treść na stronę słowo w słowo.

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” nie trafiają na stronę.

🔧 Notatka dla zespołu: adres `/tools`, link w stopce „Narzędzia”. Każda sekcja `##` ma stałą kotwicę (w nawiasie klamrowym), żeby podpowiedzi „?”, kroki „Co sprawdzić” i ramki mogły linkować prosto do niej, np. `/tools#skanery`. Linki w nawiasach kwadratowych do innych domen przez `ExternalLink` (D-049), linki do `/…` i `#…` to zwykłe linki. Skróty klawiszowe w `<kbd>`. Angielskie nazwy z `{en:…}` (D-057). Nazwy menu zmieniają się między wersjami, dlatego przy nich jest uwaga „nazwy mogą się różnić”. Do sprawdzenia przez PO na swoich urządzeniach przed publikacją: polskie nazwy menu Chrome w sekcji „Autouzupełnianie w przeglądarce” i opcja Safari w sekcji „Klawiatura”. Materiał D-065 (skala szarości) został włączony do sekcji „Filtry kolorów i skala szarości”; wtyczka {en:Pour} pominięta (niesprawdzona, nie wiadomo, czy wysyła treść strony poza przeglądarkę).

---

# Narzędzia

Ta strona zbiera narzędzia, których używasz w randkach: od zwykłej klawiatury, przez skanery i {en:DevTools}, po czytniki ekranu na komputerze i telefonie. Przy każdym narzędziu jest krótko: do czego służy, jak je włączyć i w których randkach się przydaje.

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

**Uwaga dla macOS:** domyślnie `Tab` pomija część elementów, np. linki. Włącz nawigację klawiaturą: Ustawienia systemowe → Klawiatura → „Nawigacja klawiaturą”. W Safari włącz dodatkowo: Safari → Ustawienia → Zaawansowane → „Naciśnięcie Tab wyróżnia każdy element na stronie”. Nazwy mogą się różnić.

**W randkach:** we wszystkich, a najbardziej w randce 6, gdzie strzałka na liście rozwijanej zachowuje się inaczej w Windows i w macOS.

## Skanery dostępności {#skanery}

Skaner to rozszerzenie przeglądarki albo narzędzie wbudowane w {en:DevTools}, które automatycznie sprawdza stronę i wypisuje znalezione problemy. Wszystkie działają podobnie, więc użyj tego, które lubisz.

| Skaner | Gdzie | Jak uruchomić |
|---|---|---|
| **{en:axe DevTools}** ({en:Deque}) | rozszerzenie do Chrome, darmowa wersja wystarczy | otwórz {en:DevTools} (`F12` albo `Cmd` + `Option` + `I`), przejdź do karty „{en:axe DevTools}” i uruchom skanowanie całej strony |
| **{en:WAVE}** ({en:WebAIM}) | rozszerzenie do Chrome | kliknij ikonę {en:WAVE} na pasku przeglądarki. Problemy pojawią się jako ikony bezpośrednio na stronie |
| **{en:ARC Toolkit}** ({en:TPGi}) | rozszerzenie do Chrome | otwórz {en:DevTools}, przejdź do karty „{en:ARC Toolkit}” i uruchom sprawdzanie |
| **{en:Lighthouse}** | wbudowany w {en:DevTools} Chrome | {en:DevTools} → karta „{en:Lighthouse}” → zaznacz „{en:Accessibility}” i uruchom analizę |

**Co skanery wyłapują dobrze:** brak etykiet i nazw, zbyt niski kontrast, brak tekstów alternatywnych, błędy w atrybutach ARIA, brakujące nagłówki tabel.

**Czego skaner nie oceni:** czy etykieta ma sens, czy komunikat o błędzie mówi, jak go poprawić, czy fokus trafia we właściwe miejsce, czy strona nie przeładowuje się niespodziewanie. To sprawdzasz ręcznie.

**W randkach:** 1, 3 i 4. Brak zgłoszeń w skanerze nie znaczy, że formularz jest dostępny.

## Wtyczka do audytu ręcznego {#wtyczka-audytowa}

Skaner szuka błędów za Ciebie. Wtyczka do audytu ręcznego robi coś innego: pokazuje na stronie to, co zwykle trzeba sprawdzać krok po kroku, a ocenę zostawia Tobie.

**[{en:Accessibility Audit Helper}](https://chromewebstore.google.com/detail/accessibility-audit-helpe/egcnoejodlnihkgfbhdcnflmffpkilfe)** (rozszerzenie do Chrome) wspiera ręczny audyt według WCAG 2.2. Przy formularzach przydaje się do:
- podglądu kolejności przechodzenia klawiszem `Tab` i widoczności fokusu,
- sprawdzania nazw dostępnych pól i kolejności odczytu przez czytnik ekranu,
- kontroli formularzy i autouzupełniania,
- testu powiększenia do 400% i wąskiego ekranu (320 px),
- pomiaru kontrastu i rozmiaru celu.

**Kto ją stworzył:** Yevhen (Eugeniusz) Mykhno z firmy Nautil, prywatnie kolega autorki tej strony. Zanim trafiła na tę listę, sprawdziliśmy ją na randkach.

Według opisu twórcy cała analiza odbywa się w przeglądarce, a treść badanej strony nie jest nigdzie wysyłana. Wtyczka nie mówi, czy strona spełnia WCAG: pomaga zebrać informacje, a werdykt należy do Ciebie.

**W randkach:** we wszystkich, np. do sprawdzenia kolejności i fokusu (randka 6) albo autouzupełniania (randka 5).

🔧 Notatka dla zespołu: rekomendacja PO (2026-12-10). Informacja o autorze i znajomości z autorką strony celowo jawna (rzetelność rekomendacji). PO przetestowała wtyczkę na randkach. Dane z Chrome Web Store sprawdzone 2026-12-10: wydawca Nautil Sp. z o.o., wersja 0.9.1 z 2026-12-03, deklaracja: analiza lokalna, bez wysyłania treści stron i bez statystyk. Przy publikacji sprawdzić, czy link działa i czy opis się nie zmienił. Link przez `ExternalLink`.

## Drzewo dostępności w {en:DevTools} {#drzewo-dostepnosci}

Drzewo dostępności to „wersja strony”, którą przeglądarka przekazuje czytnikom ekranu i innym technologiom wspomagającym. Pokazuje, jak element się przedstawia, a nie jak wygląda.

**Jak otworzyć (Chrome):**
1. Kliknij prawym przyciskiem myszy pole formularza i wybierz „Zbadaj”.
2. W panelu „{en:Elements}” znajdź kartę „{en:Accessibility}” (zwykle obok „{en:Styles}”).
3. W sekcji „{en:Computed Properties}” zobaczysz m.in.:
   - **{en:Name}** (nazwa): jak element się przedstawia, np. „Twój e-mail”,
   - **{en:Role}** (rola): czym jest, np. pole tekstowe, przycisk opcji,
   - **{en:Description}** (opis): dodatkowa informacja, np. instrukcja z `aria-describedby`,
   - **{en:Invalid}**, **{en:Required}** i inne stany pola.

Przy nazwie widać też, **skąd pochodzi**: z elementu `label`, z `aria-label`, z `aria-labelledby` albo z placeholdera.

**Kod w panelu {en:Elements}:** w tym samym panelu widzisz atrybuty pola, np. `autocomplete`, `type` albo `aria-describedby`. Kliknij pole prawym przyciskiem myszy, wybierz „Zbadaj” i przeczytaj atrybuty w zaznaczonym fragmencie kodu.

**W randkach:** to główne narzędzie w randce 4 („{en:Catfishing}”), gdzie obie wersje wyglądają tak samo, a różnią się tylko kodem. Przydaje się też w randkach 1, 3 i 9. Panel {en:Elements} jest potrzebny w randkach 5, 7 i 8.

## Kontrast {#kontrast}

| Narzędzie | Jak używać |
|---|---|
| **Próbnik kolorów w {en:DevTools}** | zbadaj element z tekstem, w panelu „{en:Styles}” kliknij kwadracik koloru przy `color`. Próbnik pokazuje współczynnik kontrastu i czy spełnia wymagania |
| **[{en:Colour Contrast Analyser}](https://vispero.com/colour-contrast-analyser/)** ({en:Vispero}) | darmowa aplikacja na Windows i macOS. Pipetą wybierasz kolor tekstu i tła, a aplikacja liczy kontrast |

**Wymagania (WCAG, poziom AA):** co najmniej 4,5:1 dla zwykłego tekstu, 3:1 dla dużego tekstu oraz elementów interfejsu, np. ramki pola czy obrysu fokusa.

**W randkach:** kontrast placeholdera w randkach 1 i 2.

## Czytniki ekranu {#czytniki-ekranu}

Czytnik ekranu odczytuje na głos (albo przekazuje na monitor brajlowski) to, co jest na ekranie i w drzewie dostępności. Na komputerze obsługuje się go klawiaturą, na telefonie gestami (albo klawiaturą zewnętrzną podłączoną do telefonu).

**Dobra rada na start:** jeśli używasz czytnika ekranu pierwszy raz, zanim zaczniesz testować, poćwicz kilka minut na zwykłej stronie, np. na stronie jednej z randek. Czytnik na początku mówi dużo i szybko. Tempo mowy możesz zmienić w ustawieniach.

**Zanim włączysz czytnik, sprawdź, jak go wyłączyć.** Skróty do włączania i wyłączania są przy każdym czytniku poniżej.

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

🔧 Notatka dla zespołu: bez zmian względem wersji opublikowanej (D-101). Zdanie „Opis na podstawie dokumentacji Apple…” zostaje do czasu sprawdzenia na iPhonie.

### Dokumentacja czytników ekranu {#dokumentacja-czytnikow}

- [NVDA: podręcznik użytkownika](https://download.nvaccess.org/documentation/pl/userGuide.html) (Windows)
- [JAWS: dokumentacja](https://support.freedomscientific.com/products/blindness/jawsdocumentation) (Windows, po angielsku)
- [Narrator: pełny przewodnik](https://support.microsoft.com/pl-pl/accessibility/windows/narrator/complete-guide-to-narrator) (Windows)
- [{en:VoiceOver} na Macu: podręcznik użytkownika](https://support.apple.com/pl-pl/guide/voiceover/welcome/mac)
- [{en:VoiceOver} na iPhonie: włączanie i ćwiczenie gestów](https://support.apple.com/pl-pl/guide/iphone/iph3e2e415f/ios)
- [{en:TalkBack}: pierwsze kroki na Androidzie](https://support.google.com/accessibility/android/answer/6283677?hl=pl)

### NVDA (Windows) {#nvda}

Darmowy czytnik ekranu dla Windows.

- **Instalacja:** pobierz ze strony [{en:NV Access}](https://www.nvaccess.org/download/).
- **Włączenie:** `Ctrl` + `Alt` + `N` (jeśli przy instalacji utworzono skrót) albo z menu Start.
- **Wyłączenie:** `NVDA` + `Q`, potem potwierdź.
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

### {en:VoiceOver} (macOS) {#voiceover-macos}

Czytnik ekranu wbudowany w macOS.

- **Włączenie i wyłączenie:** `Cmd` + `F5`. Na Macu z {en:Touch ID}: przytrzymaj `Cmd` i szybko naciśnij {en:Touch ID} trzy razy.
- **Klawisz VO:** `Control` + `Option`.

| Skrót | Co robi |
|---|---|
| `Control` | zatrzymuje mowę |
| `Tab`, `Shift` + `Tab` | przechodzi między elementami interaktywnymi |
| `VO` + strzałka w prawo / w lewo | przechodzi do następnego / poprzedniego elementu |
| `VO` + `Spacja` | aktywuje element, np. otwiera listę rozwijaną |
| `VO` + `U` | lista elementów: nagłówki, linki, pola formularza, przyciski. Strzałki w lewo i w prawo zmieniają listę. W dokumentacji Apple ta funkcja nazywa się „pokrętło” ({en:rotor}). W Chrome lista może nie pokazywać wszystkich elementów. |
| `VO` + `Shift` + `F11` | kurtyna ekranu |

**W naszym zakresie** używamy {en:VoiceOver}a z Chrome. Apple projektuje {en:VoiceOver}a przede wszystkim pod Safari, więc wyniki mogą się różnić. Więcej na stronie [Na czym testować?](/test-setups).

### {en:VoiceOver} (iPhone i iPad) {#voiceover-ios}

Czytnik ekranu wbudowany w iOS i iPadOS. To najpopularniejszy czytnik na telefonach, choć nie ma go w naszym zakresie testów.

- **Włączenie:** Ustawienia → Dostępność → {en:VoiceOver} (nazwy mogą się różnić).
- **Szybkie włączanie i wyłączanie:** ustaw Skrót dostępności (Ustawienia → Dostępność → Skrót dostępności → {en:VoiceOver}), a potem naciśnij trzy razy przycisk boczny.
- **Ważne:** po włączeniu {en:VoiceOver}a telefon obsługuje się inaczej. Jedno dotknięcie zaznacza element, a dopiero dwukrotne stuknięcie go aktywuje. Przewijanie wymaga trzech palców.

| Gest | Co robi |
|---|---|
| przesunięcie jednym palcem w prawo / w lewo | następny / poprzedni element |
| dwukrotne stuknięcie | aktywuje zaznaczony element |
| przesunięcie dwoma palcami w górę | czyta cały ekran od góry |
| przesunięcie trzema palcami w górę / w dół | przewija ekran |
| obrót dwoma palcami (jak pokrętło) | pokrętło: wybór, po czym się poruszasz (nagłówki, pola formularza, linki) |
| przesunięcie jednym palcem w górę / w dół | następny / poprzedni element według wybranej pozycji pokrętła |
| stuknięcie dwoma palcami | zatrzymuje i wznawia mowę |
| trzykrotne stuknięcie trzema palcami | kurtyna ekranu |

**Domyślna przeglądarka:** Safari. Inne przeglądarki na iPhonie zwykle korzystają z tego samego silnika co Safari.

### {en:TalkBack} (Android) {#talkback}

Czytnik ekranu w telefonach z Androidem.

- **Włączenie:** Ustawienia → Ułatwienia dostępu → {en:TalkBack} (nazwy różnią się zależnie od producenta telefonu).
- **Szybkie włączanie i wyłączanie:** po ustawieniu skrótu przytrzymaj oba przyciski głośności przez około 3 sekundy.
- **Ważne:** po włączeniu {en:TalkBack}a jedno dotknięcie zaznacza element, a dwukrotne stuknięcie go aktywuje. Przewijanie wymaga dwóch palców.

| Gest | Co robi |
|---|---|
| przesunięcie jednym palcem w prawo / w lewo | następny / poprzedni element |
| dwukrotne stuknięcie | aktywuje zaznaczony element |
| przesunięcie dwoma palcami | przewija ekran |
| przesunięcie trzema palcami w prawo / w lewo | zmienia ustawienie czytania, np. „Nagłówki” albo „Elementy sterujące” |
| menu {en:TalkBack} (stuknięcie trzema palcami albo, w starszych wersjach, przesunięcie w dół i w prawo) | ustawienia i dodatkowe opcje |

**Klawiatura ekranowa:** przy wpisywaniu tekstu {en:TalkBack} odczytuje litery pod palcem. Literę wpisujesz, podnosząc palec (albo dwukrotnym stuknięciem, zależnie od ustawień).

**Ukrycie ekranu:** {en:TalkBack} ma opcję przyciemnienia ekranu w swoim menu albo ustawieniach (nazwa zależy od wersji).

## Powiększenie {#powiekszenie}

- **Powiększenie przeglądarki:** `Ctrl` + `+` (Windows) albo `Cmd` + `+` (macOS). Sprawdzamy 200% i 400%. Przy 400% strona nie powinna wymagać przewijania w poziomie.
- **Powiększenie całego ekranu:** Lupa w Windows (`Win` + `+`), Powiększenie w macOS i iOS (w ustawieniach dostępności).

**Na co patrzysz:** czy etykiety, instrukcje i komunikaty o błędach są nadal przy swoich polach i czy nic się nie ucina.

**W randkach:** randka 3 (ucięte podpisy opcji).

## Filtry kolorów i skala szarości {#filtry-kolorow}

Pozwalają sprawdzić, czy informacja nie jest przekazywana wyłącznie kolorem, np. błąd zaznaczony tylko czerwoną ramką (KS 1.4.1 Użycie koloru).

| Gdzie | Jak włączyć |
|---|---|
| **{en:DevTools} w Chrome** | menu „⋮” → {en:More tools} → {en:Rendering} → {en:Emulate vision deficiencies}, np. {en:Achromatopsia} (skala szarości). Działa tylko na bieżącej karcie, bez instalowania czegokolwiek. [Dokumentacja Chrome](https://developer.chrome.com/docs/devtools/rendering/apply-effects?hl=pl) |
| **Windows** | Ustawienia → Dostępność → Filtry kolorów. [Instrukcja Microsoft](https://support.microsoft.com/pl-pl/accessibility/windows/use-color-filters-in-windows) |
| **macOS** | Ustawienia systemowe → Dostępność → Ekran → Filtry kolorów. [Instrukcja Apple](https://support.apple.com/pl-pl/guide/mac-help/mchl11ddd4b3/mac) |
| **Android** | Ustawienia → Ułatwienia dostępu → Korekcja kolorów, opcja „Skala szarości”. [Instrukcja Google](https://support.google.com/accessibility/android/answer/11183305?hl=pl) |
| **iPhone** | Ustawienia → Dostępność → Ekran i wielkość tekstu → Filtry kolorów → Skala szarości. [Instrukcja Apple](https://support.apple.com/pl-pl/guide/iphone/iph3e2e1fb0/ios) |

Filtry w systemie zmieniają cały ekran, a nie tylko przeglądarkę. Nazwy menu mogą się różnić, na Androidzie także w zależności od producenta telefonu.

**W randkach:** randka 8 (test 8A).

## Autouzupełnianie w przeglądarce {#autouzupelnianie}

Przeglądarka może zapamiętać Twój adres, telefon i e-mail i wpisać je za Ciebie. Dla osób, którym pisanie sprawia trudność, to duża pomoc, a wszystkim innym oszczędza czas i literówki, zwłaszcza na telefonie. Działa dobrze tylko wtedy, gdy pola mają właściwy atrybut `autocomplete` (KS 1.3.5 Określenie pożądanej wartości).

**Najpierw ważna rada:** do testów zapisuj w przeglądarce dane fikcyjne, np. z ramki „Twoja notatka” w randce 5. Najwygodniej w osobnym profilu Chrome do testów, żeby fikcyjne dane nie mieszały się z Twoimi.

**Chrome na komputerze:**
1. Wpisz w pasku adresu `chrome://settings/addresses` albo otwórz: menu „⋮” → Ustawienia → Autouzupełnianie i hasła → Adresy i inne informacje.
2. Wybierz „Dodaj” i wpisz fikcyjne dane.
3. **Po testach:** w tym samym miejscu przy zapisanym adresie wybierz menu „⋮” → „Usuń”.

**Chrome na Androidzie:** menu „⋮” → Ustawienia → Adresy i inne informacje → „Dodaj adres”. Usuwasz w tym samym miejscu.

**Safari na iPhonie:** Safari wypełnia dane z Twojej karty kontaktowej („Moje informacje” w aplikacji Kontakty), a nie z osobnej listy adresów. Do testów z fikcyjnymi danymi utwórz fikcyjny kontakt, wybierz go w Ustawieniach Safari w sekcji Autouzupełnianie jako „Moje informacje”, a po testach przywróć swój kontakt. Nazwy mogą się różnić w zależności od wersji iOS.

**Na co patrzysz:**
- czy po kliknięciu pola przeglądarka proponuje zapisane dane,
- które pola wypełniają się po wybraniu propozycji i czy właściwymi danymi (np. kod pocztowy w polu kodu, a nie w polu miasta),
- czy propozycje działają też z klawiatury (strzałka w dół w polu) i na telefonie nad klawiaturą ekranową.

**Uwaga:** przeglądarka potrafi zgadywać po etykietach i proponować dane także w polach bez `autocomplete`. Dlatego zawsze sprawdź sam atrybut w panelu {en:Elements} (zobacz [Drzewo dostępności w {en:DevTools}](#drzewo-dostepnosci)).

**W randkach:** randka 5.

🔧 Notatka dla zespołu: sekcja z backlogu (`scenarios/date-05.md` 3.2, D-078). Po publikacji link z ramki „Twoja notatka” w randce 5 prowadzi tutaj (`/tools#autouzupelnianie`), a pozycję usuwamy z `docs/backlog.md`. PO sprawdza polskie nazwy menu Chrome („Autouzupełnianie i hasła”, „Adresy i inne informacje”) i ścieżkę w Safari na iPhonie (do weryfikacji, jak cały iPhone).

## Sterowanie głosem {#sterowanie-glosem}

Osoby, które nie używają rąk do obsługi komputera, mówią polecenia, np. „kliknij E-mail”. Działa to tylko wtedy, gdy nazwa pola w kodzie zawiera tekst widocznej etykiety (KS 2.5.3 Etykieta w nazwie).

- **macOS i iOS:** Sterowanie głosem (Ustawienia → Dostępność → Sterowanie głosem).
- **Android:** {en:Voice Access}.
- **Windows:** dostęp głosowy w Windows 11 albo {en:Dragon}.

Sprawdź, czy narzędzie obsługuje język polski. Jeśli nie, możesz testować po angielsku, wymawiając polskie nazwy pól.

**W randkach:** randka 4 (pole o nazwie „input_23” zamiast widocznej etykiety).

## Więcej {#wiecej}

- [Chrome {en:DevTools}: przegląd](https://developer.chrome.com/docs/devtools/overview?hl=pl)
- [{en:WebAIM}: testowanie z czytnikami ekranu](https://webaim.org/articles/screenreader_testing/) (po angielsku)
- [Chrome {en:DevTools}: funkcje dostępności](https://developer.chrome.com/docs/devtools/accessibility/reference) (po angielsku)
- [Na czym testować?](/test-setups): jak dobrać zestawy testowe do własnego projektu

🔧 Notatka dla zespołu: linki sprawdzone 2026-12-10 (strona odpowiada i ma oczekiwany tytuł): Chrome Web Store „Accessibility Audit Helper”; NVDA „Podręcznik użytkownika - NVDA 2026.3.2” (adres bieżącej wersji); NV Access „Download NVDA”; Microsoft „Pełny przewodnik Narratora”, „Używanie kolorowych filtrów w systemie Windows”; Apple „Podręcznik użytkownika VoiceOver na Macu”, „Włączanie VoiceOver i ćwiczenie gestów na iPhonie”, „Pokrętło VoiceOver na iPhonie lub iPadzie”, „Zmienianie kolorów wyświetlacza na Macu…”, „Zmienianie kolorów wyświetlacza na iPhonie…”; Google „Poruszanie się po urządzeniu z użyciem TalkBack”, „Pierwsze kroki na Androidzie z TalkBack”, „Zmienianie ustawień tekstu i wyświetlania” (strona z korekcją kolorów i skalą szarości); Chrome for Developers „Stosuj inne efekty…” (Rendering), „Accessibility features reference”; WebAIM „Testing with Screen Readers”; Chrome for Developers „Przegląd | Chrome DevTools” (dodany 2026-12-10); Vispero „Colour Contrast Analyser, Free for Windows and Mac” (dodany 2026-12-10). JAWS (Freedom Scientific): automatyczne sprawdzenie zwraca 403 (ochrona przed botami), link sprawdzony ręcznie przez PO (commit 7bf4f9f). Nazwy kryteriów WCAG 1.3.5, 1.4.1 i 2.5.3 zgodne z wcag.irdpl.pl (D-045), sprawdzone 2026-12-10.
