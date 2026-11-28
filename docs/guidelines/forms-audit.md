# WCAG Audyt \- Formularze

## Etykieta obecna

## Warunki testowe:

* Każde pole formularza posiada etykietę  
* Każda etykieta do pola formularza jest widoczna  
* Każda opcja musi mieć odpowiednią etykietę

## WCAG

WCAG SC A, AA: 1.3.1, 3.3.2, 4.1.2 (A)  
WCAG SC AAA: \-

## Narzędzia:

A11y skanery,Drzewo dostępności w DevTools, czytnik ekranu

## WCAG Techniki:

* Użycie elementu label do powiązania etykiet tekstowych z kontrolkami formularzy  
* Użycie atrybutu aria-labelledby, aby połączyć etykietę z kilku węzłów tekstowych

## Jak testować?

1. Czy etykieta jest widoczna?: Sprawdź wszystkie formularze na stronie. Każde pole wprowadzania danych, lista rozwijana, obszar tekstowy i kontrolka niestandardowa muszą posiadać wyraźnie widoczną etykietę. Etykiety muszą:  
   1. Być umieszczone w pobliżu pola i wyraźnie z nim powiązane (zazwyczaj powyżej lub po lewej stronie)  
   2. Nie znikają po najechaniu kursorem (sam placeholder nie wystarcza jako etykieta)  
2. Sprawdzanie placeholdera: Placeholder nie zastępuje widocznej etykiety. Jeśli w polu jako etykieta używany jest wyłącznie placeholder, stanowi to naruszenie zasad (symbol zastępczy znika po wprowadzeniu danych, ma niewystarczający kontrast i nie zawsze jest niezawodnie odczytywany przez wszystkie czytniki ekranu).  
3. Pola z opcjami do zaznaczenia: w przypadku przycisków opcji, pól wyboru, list rozwijanych (combobox / list wyboru) lub podobnych elementów sterujących, które przedstawiają użytkownikom opcje do wyboru, każda opcja powinna mieć odpowiednią etykietę, dzięki czemu użytkownicy będą dokładnie wiedzieć, co wybierają.  
4. Czytnik ekranu: Użyj NVDA lub VoiceOver. Przechodź klawiszem Tab przez formularz i sprawdź, czy każde pole jest odczytywane wraz z etykietą. Pola bez etykiet będą odczytywane wyłącznie według typu (np. „puste pole edycji”) — zaznacz je.  
   Bez zmiany ustawień, oba czytniki (NVDA i VoiceOver) przełączają się w tryb formularzy po użyciu klawisza Tab i sfokusowaniu pierwszego pola formularza.   
5. Grupy formularzy (Fieldset / legend): każda grupa pól wprowadzania danych powinna mieć etykietę  
   1. Grupa oznaczona elementem \`fieldset\` powinna zawierać element \`\<legend\>\` lub etykietę z atrybutem \`aria-label\` lub \`aria-labelledby\` (automaty)  
   2. Grupy przycisków radio i grupy pól wyboru checkbox muszą mieć widoczną etykietę dla grupy.  
6. Oznaczenie pól obowiązkowych: Należy sprawdzić, czy pola obowiązkowe są odpowiednio oznaczone. Należy upewnić się, czy na początku formularza znajduje się wyjaśnienie dotyczące oznaczenia pola obowiązkowego (np. gwiazdka \*) („\* oznacza pole obowiązkowe”).

## Krytyczność błędu:

**Krytyczny**: Pole wprowadzania danych nie ma etykiety, opcja do wyboru nie ma etykiety, etykieta nie jest widoczna, jako etykieta używany jest placeholder  
**Znaczący**: \-  
**Marginalny**: \-

## Dodatkowe linki:

* [https\://www\.w3.org/WAI/tutorials/forms/labels/](https://www.w3.org/WAI/tutorials/forms/labels/) 

## Pole posiada instrukcje (jeśli jest potrzebna)

## Warunki testowe:

* Instrukcja jest użyta do określenia pola formularza, tak aby każdy użytkownik wiedział, jakie dane ma wprowadzić. Instrukcja jest dopełnieniem etykiety, ewentualnie może ją zastępować.  
* Instrukcje lub etykiety mogą również określać formaty danych dla pól formularzy, zwłaszcza jeśli nie są one standardowymi formatami lub jeśli istnieją określone zasady poprawnego wprowadzania danych.  
* Instrukcje mogą być udostępnione użytkownikom tylko wtedy, gdy konkretna kontrolka jest aktywna, zwłaszcza gdy instrukcje są długie i szczegółowe.

## WCAG

WCAG SC A, AA: 3.3.2 (A)

## Jak testować?

1. Kontrola wizualna: Przejrzyj wszystkie formularze na stronie. Sprawdź, czy pola formularza wymagają dodatkowych informacji dotyczących danych, o których podanie proszony jest użytkownik, a w szczególności:  
   1. Format danych – w przypadku, gdy wymagany jest określony format danych, na przykład: format daty, format numeru telefonu, wymagania dotyczące hasła itp.  
   2. Dodatkowe informacje i wyjaśnienia w przypadku, gdy dane nie są standardowe  
2. Sprawdzanie placeholdera: placeholder nie jest to jedyny sposób na przekazanie dodatkowych informacji dotyczących żądanych danych  
3. Czytnik ekranu: Użyj NVDA lub VoiceOver a następnie spróbuj wypełnić formularz i sprawdź, czy wszystkie pola są odpowiednio opisane za pomocą etykiet i/lub instrukcji. Upewnij się, że masz wszystkimi informacje niezbędne do prawidłowego wypełnienia formularza.  
4. Oznaczenie pól obowiązkowych: Sprawdź, czy pola obowiązkowe są odpowiednio oznaczone. Upewnij się, czy na początku formularza znajduje się wyjaśnienie dotyczące oznaczenia pola obowiązkowego (np. gwiazdka \*) („\* oznacza pole obowiązkowe”).

## Dodatkowe linki:

* [https\://www\.w3.org/WAI/tutorials/forms/instructions/](https://www.w3.org/WAI/tutorials/forms/instructions/) 

## Krytyczność błędu:

**Krytyczny**: Brakuje informacji na temat wymaganego formatu (brak symbolu zastępczego, brak etykiety, brak instrukcji), przez co bardzo trudno, a wręcz niemożliwe jest zrozumienie, jakie dane są wymagane.  
**Znaczący**: Brakuje informacji dotyczących wymaganego formatu lub żądanych danych. Brakuje instrukcji lub szczegółowych informacji.  
**Marginalny**: Informacje dotyczące wymaganego formatu lub żądanych danych są podane, ale trudno je znaleźć (np. gdzieś na stronie, w kontekście, z dala od pola).

## Etykiety i instrukcje są zrozumiałe i jasno informują o danych, które użytkownik ma wprowadzić

## Warunki testowe:

Każda etykieta oraz instrukcja (jeśli została użyta) pola formularza jest wystarczająco opisowa, jasna i łatwa do zrozumienia dla użytkownika.

## WCAG

WCAG SC A, AA: 3.3.2 (A), 2.4.6 (AA)  
WCAG SC AAA: \-

## Narzędzia:

 Drzewo dostępności w DevTools, czytnik ekranu

## WCAG Techniki:

* Dodanie opisowych etykiet i instrukcji dla każdego pola formularza

## Jak testować?

1. Przeczytaj wszystkie widoczne elementy: przejrzyj wszystkie etykiety pól formularza. Każda etykieta musi jasno opisywać przeznaczenie danego pola, nie opierając się wyłącznie na kontekście (teksty, ikony, obrazki) który to pola otacza.  
2. Sprawdź, czy etykiety są unikalne: jeśli istnieje wiele podobnych danych wejściowych (np. wiele pól „Nazwa” dla różnych osób), upewnij się, że każda etykieta pozwala je rozróżnić (np. „Nazwa głównego kontaktu”, „Nazwa dodatkowego kontaktu”).  
3. Etykieta, która jest łatwa do zrozumienia: Zadaj sobie pytanie: czy jako użytkownik rozumiem, co mam wpisać, opierając się wyłącznie na etykiecie, bez zaglądania do otaczającej treści? Etykiety takie jak „Pole 1”, „Wpisz tutaj” lub pola wprowadzania danych bez etykiet nie spełniają tego kryterium.  
4. Sprawdzenie instrukcji: Jeśli sama etykieta nie wystarcza, by użytkownik zrozumiał, jakie dane musi podać, należy sprawdzić, czy dostępna jest dodatkowa instrukcja oraz czy jest ona jasna i zrozumiała.  
5. Etykieta listy rozwijanej (select / combobox): upewnij się, że etykiety listy rozwijanej opisują kategorię wyboru, a nie tylko pierwszą opcję (np. „Kraj”, a nie „Wybierz…”).  
6. Etykieta opcji: W przypadku pól, w których należy wybrać opcję(e), sprawdź, czy wszystkie etykiety opcji są wystarczająco jasne i w pełni widoczne (bez wielokropka \[...\])  
7. Etykiety przycisków: sprawdź, czy przyciski przesyłania/działania mają opisowe etykiety, które wyjaśniają, jaką czynność wykonują (np. „Zapisz się do newslettera” zamiast „Wyślij”, gdy na jednej stronie znajduje się wiele formularzy).  
8. Etykiety ikon: Jeśli etykieta zawiera wyłącznie ikonę, należy upewnić się, że podano dostępną alternatywę tekstową. Widoczny tekst etykiety powinien być zgodny z dostępną nazwą.  
9. Czytnik ekranu: Użyj NVDA lub VoiceOver, przejdź przez formularz za pomocą klawisza Tab. Sprawdź, czy odczytywane etykiety i instrukcje zawierają wystarczające informacje, aby zrozumieć, jakie dane należy wprowadzić w poszczególnych polach.

## Krytyczność błędu:

**Krytyczny**: Etykiety i/lub instrukcje są błędne lub bardzo trudne do zrozumienia. Etykiety i/lub instrukcje zawierają informacje wprowadzające w błąd.  
**Znaczący**: Etykiety i/lub instrukcje są niezrozumiałe lub zbyt ogólne, nie zawierają wystarczających informacji.  
**Marginalny**: Dołączono etykiety i/lub instrukcje, ale można by je ulepszyć (są niejasne, zbyt ogólne).

## Etykieta i instrukcje są zdefiniowane programistycznie (w kodzie)

## Warunki testowe:

1. Każde pole wprowadzania danych jest opisane poprzez połączenie nazwy dostępności, opisu dostępności oraz innych powiązań w kodzie (np. powiązań z kolumnami i/lub wierszami tabeli, grup) i jest określane w kodzie. 

## WCAG

WCAG SC A, AA: 1.3.1, 3.3.2, 4.1.2 (A)  
WCAG SC AAA: \-

## Narzędzia:

A11y skanery, Drzewo dostępności w DevTools, czytnik ekranu

## WCAG Techniki:

* Użycie elementu label do powiązania etykiet tekstowych z kontrolkami formularzy  
* Użycie atrybutu aria-labelledby, aby połączyć etykietę z kilku węzłów tekstowych  
* Użycie ról grupowania do identyfikowania powiązanych kontrolek formularzy  
* Zapewnienie opisu dla grup kontrolek formularzy przy użyciu elementów fieldset i legend  
* Użycie optgroup do grupowania elementów option wewnątrz select  
* Użycie właściwości aria-describedby, aby zapewnić opisowe etykiety dla kontrolek interfejsu użytkownika

## Jak testować?

1. Użyj narzędzi automatycznych (skanerów) i sprawdź, czy nie występują naruszenia związane z etykietami formularza: „Elementy formularza muszą mieć etykiety”, „Pola wprowadzania danych muszą mieć nazwy dostępne dla osób niepełnosprawnych”, „Elementy typu select muszą mieć nazwy dostępne dla osób niepełnosprawnych”.  
2. Etykieta wizualna a etykieta w kodzie: Dla każdego elementu formularza (pole tekstowe, pole wyboru, przycisk opcji, lista rozwijana, obszar tekstowy, selektor daty) należy sprawdzić, czy:  
   1. Istnieje widoczna etykieta oraz  
   2. Jest powiązana w kodzie przy użyciu \<label for="inputId"\>, aria-labelledby lub aria-label.  
   3. Jeśli jest użyty atrybut aria-labelledby, sprawdź, czy tekst elementu, do którego odwołuje się link, jest zgodny z widoczną etykietą lub zawiera ją.  
3. Sprawdzanie w Drzewie dostępności w Devtools → panel Accessibility, Kliknij każde pole formularza i sprawdź, czy w polu „Nazwa” znajduje się sensowna etykieta i czy to pole nie jest puste. \[dodatkowo\]  
4. Ukryte etykiety: Jeśli etykieta nie jest widoczna, sprawdź, czy została ona zdefiniowana za pomocą atrybutów \`aria-label\`, \`aria-labelledby\` lub innej techniki etykietowania oraz czy jest zrozumiała dla technologii wspomagających.  
5. Pola zgrupowane: w przypadku grup przycisków opcji i grup pól wyboru sprawdź, czy do przekazania nazwy pytania/etykiety grupy użyto elementu \<legend\> (dla \<fieldset\>) lub atrybutu role="group" wraz z atrybutem aria-labelledby lub aria-label.  
6. Formularze w tabeli: sprawdź, czy komórki danych i ich nagłówki kolumn/wierszy są prawidłowo powiązane za pomocą atrybutów scope="col/row" lub id/headers.  
7. Opis (instrukcja) a etykieta: W przypadku pól niestandardowych lub bardziej wymagających określonych danych, może być konieczne użycie atrybutu \`aria-describedby\` w celu dodania dodatkowego tekstu podpowiedzi (np. „Hasło musi mieć co najmniej 8 znaków”). Sprawdź, czy podpowiedzi są podlinkowane i odczytywane przez czytnik ekranu po przejściu do pola za pomocą klawisza Tab, lub sprawdź w Drzewie dostępności (DevTools), czy instrukcja jest prawidłowo powiązana z polem.  
8. Czytnik ekranu: Użyj NVDA lub Voice Over, Przejdź klawiszem Tab do każdego pola wprowadzania danych. Czytnik ekranu musi odczytać etykietę, gdy pole otrzyma fokus.  
9. Oznaczenie pól obowiązkowych: sprawdź, czy pola obowiązkowe są odpowiednio oznaczone i zidentyfikowane w kodzie: sprawdź, czy na początku formularza znajduje się wyjaśnienie dotyczące oznaczenia pola obowiązkowego (np. gwiazdka \*) („\* oznacza pole obowiązkowe”) lub czy w polu formularza zastosowano atrybut „required” lub „aria-required”.

## Krytyczność błędu:

**Krytyczny**: Brak etykiety, etykieta podana wyłącznie w formie wizualnej, etykieta programowa różni się od wizualnej, etykieta nie jest unikalna.  
**Znaczący**: Pola wyboru radio i checkbox nie są prawidłowo pogrupowane (chociaż działają i użytkownik może wybrać opcję), brakuje informacji o polach obowiązkowych, instrukcje nie są prawidłowo powiązane z polami, a etykieta (nie placeholder) znika, gdy użytkownik rozpocznie interakcję z polem  
**Marginalny**: Etykieta jest odczytywana dwukrotnie przez czytnik ekranu, nie wszystkie instrukcje są dostępne dla technologii wspomagających, a połączenie etykiet i instrukcji nie zostało w pełni poprawnie zaimplementowane, jednak jest częściowo zrozumiałe i pomocne.

## Dodatkowe linki:

* [https\://webaim.org/techniques/forms/controls](https://webaim.org/techniques/forms/controls)   
* [https\://www\.deque.com/blog/anatomy-of-accessible-forms-best-practices/](https://www.deque.com/blog/anatomy-of-accessible-forms-best-practices/)   
* [https\://www\.a11y-collective.com/blog/accessible-html-forms/](https://www.a11y-collective.com/blog/accessible-html-forms/) 

## Określenie pożądanej wartości

## Warunki testowe:

Typ danych wejściowych i funkcja autouzupełniania (autocomplete) są poprawne i poprawnie określone w kodzie.

## WCAG

WCAG SC A, AA: 1.3.5 (AA)  
WCAG SC AAA: \-

## Narzędzia:

 A11y skanery, Drzewo dostępności w DevTools, czytnik ekranu

## WCAG Techniki:

* Korzystanie z atrybutów autouzupełniania w HTML  
* Prawidłowe stosowanie atrybutu “type” dla pola formularza w HTML

## Jak testować?

1. Zidentyfikuj pola wprowadzania danych: Znajdź wszystkie pola służące do gromadzenia danych osobowych: imię i nazwisko, adres e-mail, numer telefonu, adres (ulica, miasto, kod pocztowy, kraj), numer karty kredytowej, nazwa użytkownika, hasło, data urodzenia, adres URL.  
2. Sprawdzenie atrybutu autocomplete w HTML: Sprawdź każde pole wprowadzania danych osobowych w DevTools. Upewnij się, że zawiera ono prawidłowy atrybut autocomplete z listy tokenów zdefiniowanej przez WCAG:  
   1. Imię / nazwa: autocomplete="name", "given-name", "family-name"  
   2. Email: autocomplete="email"  
   3. Telefon: autocomplete="tel"  
   4. Adres: autocomplete="street-address", "address-line1", "address-level2" (city), "postal-code", "country"  
   5. Nazwa użytkownika (username): autocomplete="username"  
   6. Hasło: autocomplete="current-password" or "new-password"  
   7. Karta kredytowa: autocomplete="cc-number", "cc-exp", "cc-csc"  
3. Test automatycznego wypełniania w przeglądarce: Otwórz formularz w oknie przeglądarki (najlepiej w trybie incognito lub przy użyciu nowego profilu przeglądarki), w którym zapisano dane do automatycznego wypełniania. (Jeśli korzystasz z trybu incognito, uprawnienie przeglądarki pozwala nam korzystać z funkcji automatycznego wypełniania w trybie incognito). Kliknij w pola danych osobowych i sprawdź, czy przeglądarka wyświetla propozycje automatycznego wypełniania — potwierdza to, że tokeny autouzupełniania są poprawne.  
4. Sprawdzenie typu pola wprowadzania danych: Należy upewnić się, że typy pól odpowiadają ich przeznaczeniu: type="email", type="tel", type="password", type="number", type="date" – w zależności od sytuacji. Nieprawidłowe typy uniemożliwiają przeglądarce automatyczne wypełnianie danych oraz utrudniają technologiom wspomagającym rozpoznanie przeznaczenia pola.  
5. Autocomplete="off" test: oznacz wszelkie pola zawierające dane osobowe należy oznaczyć atrybutem autocomplete="off" — blokuje to działanie technologii wspomagających oraz narzędzi do automatycznego wypełniania. Należy to dopuszczać wyłącznie w przypadku udokumentowanego uzasadnienia ze względów bezpieczeństwa (np. kody jednorazowe).

## Krytyczność błędu:

**Krytyczny:** Nieprawidłowy typ danych wejściowych, który wpływa na interakcję z polem lub dostarcza mylących informacji  
**Znaczący:** Brak atrybutu autocomplete lub nieprawidłowy atrybut autocomplete.  
**Marginalny:** \- (??)

## Podczas wprowadzania danych

## Warunki testowe:

* Podczas wprowadzania danych, kontekst użytkownika nie zmienia się w nieoczekiwany sposób bez aktywacji lub ostrzeżenia.

## WCAG

WCAG SC A, AA: 3.2.2 (A)  
WCAG SC AAA: \-

## Narzędzia:

Klawiatura, czytnik ekranu

## WCAG Techniki:

* Zapewnienie przycisku przesyłania (submit) w celu zainicjowania zmiany kontekstu  
* Opisywanie, co się stanie, zanim nastąpi zmiana w kontrolce formularza, który powoduje zmianę kontekstu  
* Użycie zdarzenia onchange na wybranym elemencie bez powodowania zmiany kontekstu.

## Jak testować?

1.  Sprawdź działanie każdego elementu formularza (pola wprowadzania danych oraz przycisku akcji/przesyłania) za pomocą klawiatury:  
   1. Przejdź do pola tekstowego za pomocą klawisza Tab i zacznij pisać → strona nie może się odświeżyć, przekierować ani otworzyć okna dialogowego  
   2. Przejdź do pola wyboru checkbox za pomocą klawisza Tab i naciśnij spację, aby przełączyć stan → sprawdź tylko zmiany stanu pola wyboru  
   3. Poruszaj się po grupie pól wyboru radio za pomocą klawiszy strzałek → sprawdź, czy zmienia się tylko zaznaczenie  
   4. Otwórz menu rozwijane \<select\> za pomocą klawiatury i zmień wybór → upewnij się, że nie dochodzi do automatycznego przesłania formularza ani przejścia do innej strony  
2. Sprawdź działanie każdego elementu sterującego za pomocą myszy:  
   1. Kliknij w pole tekstowe i wpisz → brak zmiany kontekstu  
   2. Kliknij przycisk opcji → brak automatycznego wysłania formularza  
   3. Zmiana wartości w menu rozwijanym → brak automatycznej nawigacji (przesłanie danych przy zdarzeniu „onChange” to częsty powód błędów)  
3. Niestandardowe komponenty w formularzu: sprawdź niestandardowe pola wyboru, przełączniki, wybór daty czy godziny i sprawdź, czy interakcje powodują tylko zmiany stanu komponentu, a nie zmianę kontekstu.  
4. Dopuszczalne zachowania interfejsu:   
   1. Jeśli po wprowadzeniu danych musi nastąpić zmiana kontekstu (np. wybór „kraju” powoduje ponowne załadowanie opcji wysyłki), upewnij się, że użytkownik zostanie o tym wyraźnie ostrzeżony z wyprzedzeniem za pomocą komunikatu w stylu: „Wybranie kraju spowoduje ponowne załadowanie sekcji dotyczącej wysyłki”.  
   2. Jeśli po wprowadzeniu danych musi nastąpić zmiana kontekstu, np przeładowanie strony, upewnij się, że  fokus powraca do pola, które użytkownik wypełniał, a zmiana jest anonsowana czytnikom ekranu  
5. Czytnik ekranu: Użyj NVDA lub VoiceOver, zmienić wartości pól formularza i upewnić się, że fokus nie przeskakuje w nieoczekiwany sposób.

## Krytyczność błędu:

**Krytyczny**: Nieoczekiwane zmiany kontekstu powodują, że element formularza nie jest możliwy do obsłużenia dla technologii wspomagających lub klawiatury,   
np. po otrzymaniu fokusu, zanim użytkownik wprowadził dane, zaznaczył opcję, zmienił wartość odbywa się zmiana kontekstu (odświeżenie strony, przeniesienie fokusu itd…).  
Zmiana kontekstu jest niepoprawnie zaimplementowana i podczas wprowadzania danych z użyciem technologii wspomagających odbywa się zmiana kontekstu, która blokuje użytkownika.    
**Znaczący**: Zmiany kontekstu znacznie przeszkadzają w wypełnieniu formularza, np. Podczas wprowadzania danych, fokus przenoszony jest na górę strony i użytkownik musi jeszcze raz powracać do pola; zmiany pojawiają się w sposób irytujący i przeszkadzają we wprowadzaniu danych.  
**Marginalny**: Zmiana kontekstu jest, ale nie przeszkadza w wypełnieniu formularza, jej usunięcie spowodowałoby lepsze doświadczenie użytkownika i przyspieszyłoby pracę. 

## Walidacja dynamiczna i powiadomienie o zmianach

## Warunki testowe:

* Na stronie pojawiają się powiadomienia o każdej zmianie treści związanej z formularzem.  
* Zmiany w formularzu są zgłaszane czytnikowi ekranu

## WCAG

WCAG SC A, AA: 4.1.2 (A)  
WCAG SC AAA: \-

## Narzędzia:

Czytnik ekranu

## WCAG Techniki:

* Wykorzystanie funkcji interfejsu API dostępności danej technologii w celu udostępnienia nazw i powiadomień  
* Tworzenie komponentów przy użyciu technologii obsługującej powiadomienia o zmianach w ramach dostępności

## Jak testować?

1. Zidentyfikuj zmiany treści wywołane przez formularz: Znajdź interakcje z formularzem, które powodują pojawienie się, aktualizację lub zniknięcie treści w innym miejscu na stronie: pola warunkowe, które wyświetlają się lub ukrywają w zależności od dokonanego wyboru, wyniki wyszukiwania pojawiające się na bieżąco podczas wpisywania, komunikaty o walidacji wyświetlane po utracie fokusu, aktualizowane etapy postępu oraz podsumowania błędów.  
2. Czytnik ekranu: Użyj NVDA lub VoiceOver. Wypełnij pola formularza i wprowadź zmiany:  
   1. Wybierz opcję z listy rozwijanej, która spowoduje wyświetlenie dodatkowych pól — upewnij się, że pojawienie się nowych pól zostanie zgłoszone  
   2. Opuść pole, aby uruchomić walidację — sprawdź, czy wyświetla się komunikat o błędzie  
   3. Wpisz tekst w polu wyszukiwania, które na bieżąco aktualizuje listę wyników — sprawdź liczbę wyników; pojawiają się powiadomienia o nowych wynikach lub informacje o nowych wynikach  
3. Sprawdzanie atrybutu aria-live: Sprawdź dynamicznie zmieniające się elementy kontenerowe. Upewnij się, że zawierają one atrybut aria-live=„polite” lub role=”status/alert”, w zależności od sytuacji.  
4. Zarządzanie fokusem: Gdy pojawia się nowa, istotna sekcja formularza (np. krok 2 w formularzu wieloetapowym), należy sprawdzić, czy fokus został przeniesiony do nagłówka nowej sekcji lub pierwszego pola wprowadzania danych, albo czy pojawienie się tej sekcji zostało ogłoszone za pośrednictwem aria-live.  
5. Podsumowanie błędów: W przypadku przesłania formularza zawierającego błędy sprawdź, czy wyświetla się podsumowanie błędów i czy fokus jest na to podsumowanie przeniesiony i/lub czy każdy błąd w poszczególnych polach jest powiązany z odpowiednim polem za pomocą atrybutu \`aria-describedby\`, a czytnik ekranu jest poinformowany o podsumowaniu (ewentualnie o błędach).  
6. Informacja o sukcesie: Po pomyślnym przesłaniu formularza należy sprawdzić, czy wyświetlono potwierdzenie powodzenia (np. poprzez atrybut role="status", przeniesienie fokusu na komunikat o powodzeniu lub przejście do następnego ekranu po ponownym załadowaniu strony).

## Krytyczność błędu:

**Krytyczny:** Zmiany treści wywołane przez formularz nie są odczytywane przez technologie wspomagające lub kursor nie jest prawidłowo przesuwany. Komunikaty dotyczące walidacji nie są odczytywane przez technologie wspomagające, co powoduje, że proces walidacji jest niejasny, niedostępny lub bardzo trudny do zrozumienia dla użytkowników korzystających z technologii wspomagających. Komunikaty dotyczące walidacji są odczytywane nieprawidłowo, co sprawia, że walidacja formularza jest całkowicie niezrozumiała.  
**Znaczący:** Komunikaty dotyczące walidacji są odtwarzane zbyt często i w niewłaściwy sposób. Walidacja jest częściowo odtwarzana dla technologii wspomagających lub jest odtwarzana, ale fokus w trakcie procesu walidacji nie jest odpowiednio zarządzany.  
**Marginalny:** W procesie tym występują pewne problemy z wyświetlaniem komunikatów potwierdzających, ale są one dość jasne, zrozumiałe i dostępne dla użytkowników czytników ekranu.

## Identyfikacja błędów

## Warunki testowe:

* Element, w którym wystąpił błąd, jest wskazany w tekście i odpowiednio opisany dla użytkownika wiadomością tekstową. Nie opiera się wyłącznie na kolorze.  
* Komunikat o błędzie jest poprawnie zaimplementowany w kodzie i jest dostępny dla technologii wspomagających.

## WCAG

WCAG SC A, AA: 3.3.1 (A)  
WCAG SC AAA: \-

## Narzędzia:

Czytnik ekranu 

## WCAG Techniki:

* Dodawanie opisów tekstowych w celu wskazania wymaganych pól, które nie zostały wypełnione  
* Wykorzystanie atrybutu „aria-invalid” do zaznaczenia pola z błędem  
* Wykorzystanie atrybutu ARIA role=alert lub aria-live do identyfikacji błędów  
* Zapewnienie walidacji po stronie klienta oraz wyświetlanie powiadomień  
* Wprowadzanie walidacji po stronie klienta i dodawanie komunikatów o błędach za pomocą DOM  
* Wyświetlanie opisu tekstowego, gdy użytkownik wprowadzi informację, której nie ma na liście dozwolonych wartości  
* Wyświetlanie opisu tekstowego, gdy dane wprowadzone przez użytkownika nie odpowiadają wymaganemu formatowi lub wartościom  
* Zalecane: Stworzenie mechanizmu umożliwiającego użytkownikom przejście bezpośrednio do błędów  
* Zalecane: Wyświetlanie komunikatu o pomyślnym przesłaniu danych


## Jak testować?

1. Wywołaj błędy w formularzu: Prześlij formularze zawierające nieprawidłowe dane: pozostaw pola obowiązkowe puste, wpisz dane w nieprawidłowym formacie (np. tekst w polu przeznaczonym na numer telefonu, nieprawidłowy adres e-mail, datę przyszłą w miejscu, gdzie wymagana jest data przeszła).  
2. Sprawdź komunikaty o błędach: Upewnij się, że:  
   1. Pojawia się komunikat o błędzie w postaci tekstu (a nie tylko inny kolor ramki lub ikona)  
   2. Komunikat jasno wskazuje, w KTÓRYM polu wystąpił błąd  
   3. Komunikat opisuje, CO jest nie tak (np. „Adres e-mail musi zawierać znak @”, a nie tylko „Nieprawidłowe dane”)  
3. Sprawdź, czy komunikaty o błędach są prawidłowo powiązane z polami: za pomocą atrybutu \`aria-describedby\`  
4. Użycie tylko koloru: sprawdź, czy stan błędu NIE jest sygnalizowany wyłącznie poprzez zmianę koloru. Czerwona ramka bez tekstu jest niewystarczająca. Oprócz zmiany koloru muszą być obecne dodatkowe wskazówki wizualne (ikona, pogrubiony tekst, etykieta błędu).  
5. aria-invalid: W DevTools, Sprawdź pola wprowadzania danych, w których wystąpił błąd. Upewnij się, że atrybut \`aria-invalid=„true”\` jest ustawiany programowo w przypadku wystąpienia błędu walidacji.  
   1. Atrybut „Aria-invalid” powinien pojawić się po interakcji użytkownika z polem; nie powinien być domyślnie obecny w polu  
6. Czytnik ekranu test: Użyj NVDA lub VoiceOver. Prześlij pusty formularz oraz formularz zawierający błędy. Sprawdź, czy czytnik ekranu odczytuje komunikaty o błędach. Najlepiej, aby fokus przeniosł się na podsumowanie błędów lub pierwsze pole z błędem, przy czym komunikat o błędzie powinien być powiązany za pomocą atrybutu \`aria-describedby\`.  
7. Trwałość informacji o błędzie: Należy sprawdzić, czy błędy pozostają widoczne w trakcie ich poprawiania przez użytkownika (nie powinny znikać przedwcześnie po zmianie fokusu).  
8. Klawiatura: zalecane: po wysłaniu formularza z nieprawidłowymi danymi fokus klawiatury powinien zostać przeniesiony do podsumowania błędów zawierającego klikalne linki lub do pierwszego pola z nieprawidłowymi danymi.

## Krytyczność błędu:

**Krytyczny**: Nie pojawia się żaden komunikat o błędzie, a nieprawidłowe pole jest jedynie wyróżnione innym kolorem. Komunikaty o błędach pojawiają się, ale nie ma informacji, które pole jest nieprawidłowe ani jakie dane są nieprawidłowe. Komunikat o błędzie nie jest dostępny dla użytkowników korzystających z klawiatury lub technologii wspomagających.  
**Znaczący**: Komunikat o błędzie nie jest prawidłowo powiązany z polem wprowadzania danych (za pomocą atrybutu \`aria-describedby\`). Komunikat o błędzie jest wyświetlany, ale ma zbyt ogólny charakter. Komunikaty o błędach pozostają widoczne nawet po poprawieniu nieprawidłowych danych przez użytkownika.   
**Marginalny**: Komunikaty o błędach są dostępne, ale można by je ulepszyć.

## Sugestie korekty błędów

## Warunki testowe:

W przypadku błędnie wypełnionych pól formularza wyświetlane są wskazówki (np. propozycje poprawnego wpisu) dotyczące sposobu korygowania błędów.

## WCAG

WCAG SC A, AA: 3.3.3 (AA)  
WCAG SC AAA: \-

## Narzędzia:

Czytnik ekranu

## WCAG Techniki:

* Wyświetlanie opisu tekstowego, gdy dane wprowadzone przez użytkownika nie odpowiadają wymaganemu formatowi lub wartościom  
* Sugerowanie proponowanego tekstu poprawionego  
* Wykorzystanie atrybutu „aria-alertdialog” do identyfikacji błędów  
* Wyświetlanie opisu tekstowego, gdy użytkownik wprowadzi informację, której nie ma na liście dozwolonych wartości  
* Wyświetlanie opisu tekstowego, gdy dane wprowadzone przez użytkownika nie odpowiadają wymaganemu formatowi lub wartościom  
* Zalecane: Stworzenie mechanizmu umożliwiającego użytkownikom przejście bezpośrednio do błędów  
* Zalecane: Wyświetlanie komunikatu o pomyślnym przesłaniu danych

## Jak testować?

1. Wywołanie błędów walidacji: Celowo wprowadź nieprawidłowe dane w polach formularza, na przykład:  
   1. Nieprawidłowy format: wpisanie „abc” w polu daty, liter w polu numeru telefonu  
   2. Wartość poza zakresem: wprowadź rok spoza dozwolonego zakresu  
   3. Brakuje wymaganych informacji: pozostaw pola obowiązkowe puste  
   4. Niezgodność wzorca: wprowadź hasło bez wymaganych znaków specjalnych  
2. Sprawdź wskazówki dotyczące poprawiania błędów: W przypadku każdego błędu upewnij się, że komunikat o błędzie informuje użytkownika, JAK rozwiązać problem, na przykład:  
   1. „Wprowadź datę w formacie DD/MM/RRRR” (a nie tylko „Nieprawidłowa data”)  
   2. „Hasło musi składać się z co najmniej 8 znaków i zawierać cyfrę” (a nie tylko „Hasło jest zbyt słabe”)  
   3. „Wybierz wartość z przedziału od 1 do 100”  
3. Obecność sugestii: Sugestia musi znajdować się w samym tekście komunikatu o błędzie — nie może być ukryta za podpowiedzią ani widoczna wyłącznie w placeholderze.  
4. Czytnik ekranu: Użyj NVDA lub VoiceOver, upewnij się, że komunikat o propozycji poprawki pojawia się, gdy fokus znajdzie się na nieprawidłowo wypełnionym polu lub w podsumowaniu błędów.  
5. Sugestia prawidłowo powiązana z polem za pomocą atrybutu \`aria-describedby\`: Sprawdź pole wprowadzania danych w DevTools. Upewnij się, że atrybut \`aria-describedby\` odwołuje się do elementu zawierającego sugestię poprawki.  
6. Wyjątek: To KS nie ma to zastosowania w przypadku, gdy przedstawienie sugestii zagroziłoby bezpieczeństwu lub celowi danej treści.

## Krytyczność błędu:

**Krytyczny:** Sugestia dotycząca błędu jest błędna lub wprowadza w błąd. Brakuje informacji, jak poprawić dane (subiektywna ocena)  
**Znaczący:** Brakuje informacji o tym, jak poprawić dane (subiektywne); pojawia się jedynie ogólny komunikat o błędzie. Sugerowana poprawka nie jest prawidłowo powiązana z polem wprowadzania danych za pomocą atrybutu \`aria-describedby\`.  
**Marginalny:** Istnieją propozycje błędów, ale można je ulepszyć.

## Zapobieganie błędom prawnym i finansowym

## Warunki testowe:

Strona internetowa umożliwia użytkownikowi sprawdzenie, cofnięcie i/lub potwierdzenie wysłania danych (w przypadku stron internetowych, które wiążą się z zobowiązaniami prawnymi lub transakcjami finansowymi).

## WCAG

WCAG SC A, AA: 3.3.4 (AA)  
WCAG SC AAA: \-

## Narzędzia:

Czytnik ekranu

## WCAG Techniki:

* Zapewnienie użytkownikowi możliwości przejrzenia i poprawienia odpowiedzi przed ich przesłaniem  
* Dodanie pola wyboru obok przycisku „Wyślij”  
* Zapewnienie możliwości odzyskania usuniętych danych  
* Proszę o potwierdzenie, aby kontynuować wybraną czynność  
* Określenie czasu, w którym użytkownik może zmienić lub anulować zgłoszenie (lub transakcję) online po jego złożeniu

## Jak testować?

1. Zidentyfikuj formularze o znaczeniu prawnym i/lub finansowym: Znajdź formularze lub działania, które wiążą się z zobowiązaniami prawnymi, transakcjami finansowymi, modyfikacją lub usunięciem danych albo zgłoszeniami testowymi (zakupy, zmiany na koncie, rejestracja subskrypcji, usunięcie danych, ostateczne przesłanie wieloetapowego formularza).  
2. Etap sprawdzania: upewnij się, że przed ostatecznym przesłaniem użytkownikowi wyświetla się ekran podsumowujący/sprawdzający, zawierający wszystkie wprowadzone dane, i ma on możliwość ich poprawienia.  
3. Sprawdź mechanizm odrwacalności: Po przesłaniu sprawdź co najmniej jedną z poniższych opcji:  
   1. Czynność tę można cofnąć (np. przycisk „Anuluj zamówienie” w określonym przedziale czasowym, opcja „Cofnij usunięcie”)  
   2. Pojawia się okno dialogowe z prośbą o potwierdzenie przed zakończeniem operacji (np. „Czy na pewno chcesz usunąć swoje konto?”)  
   3. Przewidziano okres, w którym można anulować działanie (np. „Twoje zamówienie zostanie zrealizowane za 30 minut — anuluj tutaj”)  
4. Test klawiatury: Należy wykonać wszystkie czynności sprawdzające i potwierdzające, korzystając wyłącznie z klawiatury, w celu zweryfikowania dostępności tego mechanizmu.  
5. Czytnik ekranu: Upewnij się, że okna dialogowe potwierdzenia są dostępne dla czytników ekranu; oczekiwanym zachowaniem jest przeniesienie fokusu do okna dialogowego.

## Krytyczność błędu:

**Krytyczny:** W przypadku zobowiązań prawnych lub transakcji finansowych nie ma możliwości sprawdzenia ani cofnięcia wprowadzonych danych. Po powrocie do poprzedniego kroku formularza nie ma możliwości zmiany danych wprowadzonych wcześniej.  
**Znaczący:** Podsumowując: po kliknięciu przycisku „Wyślij” proces potwierdzenia nie jest dostępny dla użytkowników korzystających z technologii wspomagających. Nie ma możliwości sprawdzenia danych przed wysłaniem formularza.  
**Marginalny:** Istnieje proces potwierdzania, ale nie jest on jasny lub trudno go znaleźć i/lub zrozumieć, dlatego warto go ulepszyć.

## Ponowne wprowadzanie danych

## Warunki testowe:

Informacje wprowadzone wcześniej przez użytkownika lub mu przekazane, które należy ponownie wprowadzić w ramach tego samego procesu, są albo: automatycznie uzupełniane, LUB udostępniane użytkownikowi do wyboru.

## WCAG

WCAG SC A, AA: 3.3.7 (A)  
WCAG SC AAA: \-

## Narzędzia:

Klawiatura, czytnik ekranu

## WCAG Techniki:

* Przedstaw dane z poprzednich etapów procesu  
* Unikanie dwukrotnego żądania tych samych informacji (potencjalna przyszła technika)

## Jak testować?

1. Zidentyfikuj formularze wieloetapowe i pola, w których wymagane jest wprowadzanie tych samych danych: znajdź wszystkie ścieżki, w których użytkownik musi wprowadzać te same informacje więcej niż raz: kreator rejestracji, który dwukrotnie prosi o podanie adresu e-mail; proces realizacji zamówienia, w którym po wprowadzeniu adresu wysyłki wymagane jest podanie adresu rozliczeniowego; wieloetapowe formularze, w których na każdej stronie trzeba podawać imię i nazwisko.  
2. Test wcześniej wprowadzonych danych:  
   1. W przypadku formularzy wieloetapowych: wróć do poprzednich etapów i sprawdź, czy wcześniej wprowadzone dane zostały zapisane  
   2. Po wypełnieniu formularza odśwież stronę i sprawdź, czy podane dane zostały zapisane  
   3. Jeśli strona posiada mechanizm wylogowania (na przykład ze względów bezpieczeństwa), sprawdź, czy po ponownym zalogowaniu się wcześniej wprowadzone dane są zachowane lub czy istnieje funkcja umożliwiająca zapisanie danych przed wylogowaniem.  
3. Test automatycznego wypełniania: Przejdź przez cały wieloetapowy proces. Jeśli dana informacja została już wcześniej wprowadzona, sprawdź, czy:  
   1. Jest ono automatycznie wpisywane w kolejnym polu, LUB  
   2. Użytkownik ma do dyspozycji pole wyboru/opcję umożliwiającą skopiowanie danych (np. „Tak samo jak adres wysyłki”), LUB  
   3. Pole jest wyświetlane do potwierdzenia z wcześniej wprowadzoną wartością, a użytkownik musi jedynie je potwierdzić  
4. Możliwość kopiowania i wklejania: sprawdź, czy użytkownik jest w stanie przynajmniej skopiować zawartość z jednego pola i wkleić ją do innego (nie jest to idealne rozwiązanie, ale stanowi minimalne zabezpieczenie).  
5. Pole potwierdzenia danych: dotyczy typowego schematu danych, np. „Adres e-mail” \+ „Potwierdź adres e-mail”. Należy sprawdzić, czy: pole potwierdzenia wypełnia się automatycznie (z możliwością zmiany przez użytkownika), LUB czy prośba o potwierdzenie jest rzeczywiście niezbędna do zapobiegania błędom (np. adres e-mail jest jedynym identyfikatorem logowania i nie można go odzyskać).  
6.  WYJĄTEK: Ponowne wprowadzanie tych samych danych jest dopuszczalne, jeśli:  
   1. jest to kluczowe (zgodnie z wytycznymi WCAG: „jeśli zostałoby to usunięte, zasadniczo zmieniłoby to informacje lub funkcjonalność treści, a informacji i funkcjonalności nie da się osiągnąć w inny sposób, który byłby zgodny z wytycznymi”)  
   2. informacje te są niezbędne do zapewnienia bezpieczeństwa treści, np.: wymagane jest potwierdzenie hasła  
   3. jeśli dane straciły ważność (np. w przypadku ponownego wprowadzenia kodu jednorazowego).  
7. Test czytnika ekranu: Sprawdź, czy pola wypełniane automatycznie są poprawnie odczytywane i czy użytkownicy korzystający z klawiatury lub czytnika ekranu mogą je edytować.

## Krytyczność błędu:

**Krytyczny:** \-  
**Znaczący:** Dane podane w formularzu nie są zapisywane po stronie klienta, więc użytkownik musi wprowadzać te same dane wielokrotnie. Po powrocie do poprzedniego kroku dane nie są zapisywane.  
**Marginalny:** Po odświeżeniu strony dane podane przez użytkownika nie są zapisywane.

## Dostępne uwierzytelnianie (minimum)

## Warunki testowe:

* Test funkcji poznawczych (taki jak zapamiętanie hasła lub rozwiązanie łamigłówki) nie jest wymagany na żadnym etapie procesu uwierzytelniania, chyba że etap ten zapewnia co najmniej jedną z poniższych funkcji:  
  1. Alternatywa: Inna metoda uwierzytelniania, która nie opiera się na teście funkcji poznawczych.  
  2. Mechanizm pomagający: Dostępny jest mechanizm pomagający użytkownikowi w wykonaniu testu funkcji poznawczych.  
  3. Rozpoznawanie przedmiotów: Test funkcji poznawczych polega na rozpoznawaniu przedmiotów.  
  4. Treści osobiste: Test funkcji poznawczych ma na celu identyfikację treści innych niż tekstowe, które użytkownik udostępnił na stronie internetowej.

## WCAG

WCAG SC A, AA: 3.3.8 (AA)  
WCAG SC AAA: \-

## Narzędzia:

Czytnik ekranu

## WCAG Techniki:

* Uwierzytelnianie za pomocą linku w wiadomości e-mail  
* Zapewnienie odpowiednio sformatowanych pól wprowadzania adresu e-mail i hasła  
* Wprowadzenie WebAuth jako alternatywy dla logowania za pomocą nazwy użytkownika i hasła  
* Wprowadzenie logowania za pośrednictwem serwisu zewnętrznego przy użyciu protokołu OAuth  
* Wykorzystanie dwóch metod w celu zapewnienia uwierzytelniania dwuskładnikowego

## Jak testować?

1. Określ etapy uwierzytelniania: prześledź cały proces logowania/uwierzytelniania: formularz z polem na nazwę użytkownika i hasło, wprowadzenie kodu 2FA, CAPTCHA, pytania zabezpieczające, łamigłówki polegające na wyborze obrazków, wprowadzanie wzorów/gestów.  
2. Sprawdzenie, czy wymagane jest wykonanie testu funkcji poznawczych: W przypadku każdego etapu należy ustalić, czy wymaga on wykonania testu funkcji poznawczych — zapamiętania hasła, rozwiązania zagadki CAPTCHA, udzielenia odpowiedzi na pytanie zabezpieczające lub rozpoznania określonego wzoru.  
3. Sprawdź alternatywne rozwiązania lub mechanizmy: dla każdego testu poznawczego należy potwierdzić co najmniej jedną z poniższych opcji:  
   1. Metoda alternatywna: Dostępna jest inna metoda uwierzytelniania, która nie wymaga użycia funkcji poznawczych (np. magiczny link w wiadomości e-mail, WebAuthn/klucz dostępu, OAuth za pośrednictwem Google/Apple/Microsoft, jednorazowy kod OTP wysyłany SMS-em, którego nie trzeba zapamiętywać)  
   2. Mechanizm: Narzędzie wspomaga użytkownika — w przypadku haseł dozwolone jest automatyczne wypełnianie przez przeglądarkę lub menedżera haseł; kopiowanie i wklejanie z menedżera haseł NIE MOŻE być blokowane; dopuszczalne jest uwierzytelnianie biometryczne (odcisk palca, Face ID)  
   3. Rozpoznawanie obiektów: Test poznawczy polega na rozpoznawaniu obiektów (np. „kliknij wszystkie obrazki przedstawiające sygnalizację świetlną”) — jest to dozwolone, ale musi istnieć alternatywa dźwiękowa  
   4. Treści dostarczone przez użytkownika: W teście użytkownik ma za zadanie zidentyfikować treści, które sam wcześniej przesłał lub stworzył  
4. Test „kopiuj-wklej”: Spróbuj wkleić hasło w polu przeznaczonym na hasło. Jeśli wklejenie zostanie zablokowane, prawdopodobnie oznacza to niepowodzenie.  
5. Test menedżera haseł: Skorzystaj z menedżera haseł (Bitwarden, 1Password) w celu automatycznego wypełniania pól — upewnij się, że funkcja automatycznego wypełniania nie jest blokowana programowo.  
6. Sprawdzenie CAPTCHA: Jeśli wyświetla się wizualny kod CAPTCHA, należy upewnić się, że dostępna jest alternatywna wersja dźwiękowa, a następnie przetestować CAPTCHA przy użyciu klawiatury i czytnika ekranu.

## Krytyczność błędu:

**Krytyczny:** Proces uwierzytelniania opiera się wyłącznie na jednym zmyśle, bez żadnych alternatyw. W ramach procesu uwierzytelniania przeprowadzany jest test poznawczy.  
**Znaczący:** istnieje alternatywa dla testów poznawczych lub testów opartych na jednym zmyśle, ale alternatywa ta nie jest dostępna w przypadku technologii wspomagających lub jest bardzo trudna w użyciu  
**Marginalny:** Istnieją alternatywne metody przeprowadzania testów poznawczych, ale można je udoskonalić.

## Dodatkowe linki:

* [https\://altcha.org/](https://altcha.org/)  
* [https\://www\.ux-bulletin.com/accessible-captcha-alternatives/](https://www.ux-bulletin.com/accessible-captcha-alternatives/)   
* [https\://www\.w3.org/WAI/GL/wiki/Captcha\_Alternatives\_and\_thoughts](https://www.w3.org/WAI/GL/wiki/Captcha_Alternatives_and_thoughts)   
* [https\://friendlycaptcha.com/insights/captcha-alternative/](https://friendlycaptcha.com/insights/captcha-alternative/) 

