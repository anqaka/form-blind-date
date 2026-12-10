/**
 * „Narzędzia” page text (/tools), verbatim from docs/pages/tools.md without „🔧 Notatka dla zespołu”
 * (accepted by the PO 2026-12-10; the „Czytniki ekranu” intro and first three subsections: D-101).
 * Generated once from the Markdown; when the text changes, change both (tests/tools-page.spec.ts
 * compares them). Text markers: **bold**, {en:…}, [link](…), `code`; keys in backticks become <kbd>.
 */
export type ToolsBlock =
  | { type: 'h1' | 'p'; text: string }
  | { type: 'h2' | 'h3'; text: string; id: string }
  | { type: 'ul' | 'ol'; items: { text: string; sub?: string[] }[] }
  | { type: 'table'; head: string[]; rows: string[][] };

export const toolsPage: ToolsBlock[] = [
  {
    "type": "h1",
    "text": "Narzędzia"
  },
  {
    "type": "p",
    "text": "Ta strona zbiera narzędzia, których używasz w randkach: od zwykłej klawiatury, przez skanery i {en:DevTools}, po czytniki ekranu na komputerze i telefonie. Przy każdym narzędziu jest krótko: do czego służy, jak je włączyć i w których randkach się przydaje."
  },
  {
    "type": "p",
    "text": "**Ally:** „Na randkę idzie się przygotowanym. Na test dostępności też”."
  },
  {
    "type": "h2",
    "text": "Zanim zaczniesz",
    "id": "zanim-zaczniesz"
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "**Automaty wyłapują tylko część problemów.** Skaner powie, że pole nie ma etykiety, ale nie powie, czy etykieta „Pole 1” ma sens. Dlatego w randkach łączymy narzędzia automatyczne z testami ręcznymi."
      },
      {
        "text": "**Najpierw narzędzia, potem test ręczny.** Skaner i drzewo dostępności szybko pokazują, gdzie szukać. Klawiatura i czytnik ekranu pokazują, jak to naprawdę działa."
      },
      {
        "text": "**Nazwy menu mogą się różnić** między wersjami systemów, przeglądarek i producentami telefonów. Jeśli nie znajdujesz opcji pod podaną nazwą, poszukaj jej w ustawieniach dostępności."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Klawiatura",
    "id": "klawiatura"
  },
  {
    "type": "p",
    "text": "Najprostsze i najważniejsze narzędzie. Wiele osób korzysta z komputera bez myszy, a czytniki ekranu na komputerze też obsługuje się klawiaturą."
  },
  {
    "type": "table",
    "head": [
      "Klawisz",
      "Co robi"
    ],
    "rows": [
      [
        "`Tab`",
        "przechodzi do następnego elementu, z którym można coś zrobić"
      ],
      [
        "`Shift` + `Tab`",
        "wraca do poprzedniego elementu"
      ],
      [
        "`Enter`",
        "aktywuje link albo przycisk, wysyła formularz"
      ],
      [
        "`Spacja`",
        "zaznacza pole wyboru, naciska przycisk"
      ],
      [
        "strzałki",
        "przechodzą między opcjami w grupie przycisków opcji i na liście rozwijanej"
      ],
      [
        "`Alt` + strzałka w dół (Windows)",
        "otwiera listę rozwijaną bez zmiany wartości"
      ],
      [
        "`Esc`",
        "zamyka okno, menu albo podpowiedź"
      ]
    ]
  },
  {
    "type": "p",
    "text": "**Na co patrzysz:** czy widać, gdzie jest fokus, czy kolejność przechodzenia jest logiczna i czy da się wszystko zrobić bez myszy."
  },
  {
    "type": "p",
    "text": "**Uwaga dla macOS:** domyślnie `Tab` pomija część elementów, np. linki. Włącz nawigację klawiaturą: Ustawienia systemowe → Klawiatura → „Nawigacja klawiaturą”. W Safari włącz dodatkowo: Safari → Ustawienia → Zaawansowane → „Naciśnięcie Tab wyróżnia każdy element na stronie”. Nazwy mogą się różnić."
  },
  {
    "type": "p",
    "text": "**W randkach:** we wszystkich, a najbardziej w randce 6, gdzie strzałka na liście rozwijanej zachowuje się inaczej w Windows i w macOS."
  },
  {
    "type": "h2",
    "text": "Skanery dostępności",
    "id": "skanery"
  },
  {
    "type": "p",
    "text": "Skaner to rozszerzenie przeglądarki albo narzędzie wbudowane w {en:DevTools}, które automatycznie sprawdza stronę i wypisuje znalezione problemy. Wszystkie działają podobnie, więc użyj tego, które lubisz."
  },
  {
    "type": "table",
    "head": [
      "Skaner",
      "Gdzie",
      "Jak uruchomić"
    ],
    "rows": [
      [
        "**{en:axe DevTools}** ({en:Deque})",
        "rozszerzenie do Chrome, darmowa wersja wystarczy",
        "otwórz {en:DevTools} (`F12` albo `Cmd` + `Option` + `I`), przejdź do karty „{en:axe DevTools}” i uruchom skanowanie całej strony"
      ],
      [
        "**{en:WAVE}** ({en:WebAIM})",
        "rozszerzenie do Chrome",
        "kliknij ikonę {en:WAVE} na pasku przeglądarki. Problemy pojawią się jako ikony bezpośrednio na stronie"
      ],
      [
        "**{en:ARC Toolkit}** ({en:TPGi})",
        "rozszerzenie do Chrome",
        "otwórz {en:DevTools}, przejdź do karty „{en:ARC Toolkit}” i uruchom sprawdzanie"
      ],
      [
        "**{en:Lighthouse}**",
        "wbudowany w {en:DevTools} Chrome",
        "{en:DevTools} → karta „{en:Lighthouse}” → zaznacz „{en:Accessibility}” i uruchom analizę"
      ]
    ]
  },
  {
    "type": "p",
    "text": "**Co skanery wyłapują dobrze:** brak etykiet i nazw, zbyt niski kontrast, brak tekstów alternatywnych, błędy w atrybutach ARIA, brakujące nagłówki tabel."
  },
  {
    "type": "p",
    "text": "**Czego skaner nie oceni:** czy etykieta ma sens, czy komunikat o błędzie mówi, jak go poprawić, czy fokus trafia we właściwe miejsce, czy strona nie przeładowuje się niespodziewanie. To sprawdzasz ręcznie."
  },
  {
    "type": "p",
    "text": "**W randkach:** 1, 3 i 4. Brak zgłoszeń w skanerze nie znaczy, że formularz jest dostępny."
  },
  {
    "type": "h2",
    "text": "Wtyczka do audytu ręcznego",
    "id": "wtyczka-audytowa"
  },
  {
    "type": "p",
    "text": "Skaner szuka błędów za Ciebie. Wtyczka do audytu ręcznego robi coś innego: pokazuje na stronie to, co zwykle trzeba sprawdzać krok po kroku, a ocenę zostawia Tobie."
  },
  {
    "type": "p",
    "text": "**[{en:Accessibility Audit Helper}](https://chromewebstore.google.com/detail/accessibility-audit-helpe/egcnoejodlnihkgfbhdcnflmffpkilfe)** (rozszerzenie do Chrome) wspiera ręczny audyt według WCAG 2.2. Przy formularzach przydaje się do:"
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "podglądu kolejności przechodzenia klawiszem `Tab` i widoczności fokusu,"
      },
      {
        "text": "sprawdzania nazw dostępnych pól i kolejności odczytu przez czytnik ekranu,"
      },
      {
        "text": "kontroli formularzy i autouzupełniania,"
      },
      {
        "text": "testu powiększenia do 400% i wąskiego ekranu (320 px),"
      },
      {
        "text": "pomiaru kontrastu i rozmiaru celu."
      }
    ]
  },
  {
    "type": "p",
    "text": "**Kto ją stworzył:** Yevhen (Eugeniusz) Mykhno z firmy Nautil, prywatnie kolega autorki tej strony. Zanim trafiła na tę listę, sprawdziliśmy ją na randkach."
  },
  {
    "type": "p",
    "text": "Według opisu twórcy cała analiza odbywa się w przeglądarce, a treść badanej strony nie jest nigdzie wysyłana. Wtyczka nie mówi, czy strona spełnia WCAG: pomaga zebrać informacje, a werdykt należy do Ciebie."
  },
  {
    "type": "p",
    "text": "**W randkach:** we wszystkich, np. do sprawdzenia kolejności i fokusu (randka 6) albo autouzupełniania (randka 5)."
  },
  {
    "type": "h2",
    "text": "Drzewo dostępności w {en:DevTools}",
    "id": "drzewo-dostepnosci"
  },
  {
    "type": "p",
    "text": "Drzewo dostępności to „wersja strony”, którą przeglądarka przekazuje czytnikom ekranu i innym technologiom wspomagającym. Pokazuje, jak element się przedstawia, a nie jak wygląda."
  },
  {
    "type": "p",
    "text": "**Jak otworzyć (Chrome):**"
  },
  {
    "type": "ol",
    "items": [
      {
        "text": "Kliknij prawym przyciskiem myszy pole formularza i wybierz „Zbadaj”."
      },
      {
        "text": "W panelu „{en:Elements}” znajdź kartę „{en:Accessibility}” (zwykle obok „{en:Styles}”)."
      },
      {
        "text": "W sekcji „{en:Computed Properties}” zobaczysz m.in.:",
        "sub": [
          "**{en:Name}** (nazwa): jak element się przedstawia, np. „Twój e-mail”,",
          "**{en:Role}** (rola): czym jest, np. pole tekstowe, przycisk opcji,",
          "**{en:Description}** (opis): dodatkowa informacja, np. instrukcja z `aria-describedby`,",
          "**{en:Invalid}**, **{en:Required}** i inne stany pola."
        ]
      }
    ]
  },
  {
    "type": "p",
    "text": "Przy nazwie widać też, **skąd pochodzi**: z elementu `label`, z `aria-label`, z `aria-labelledby` albo z placeholdera."
  },
  {
    "type": "p",
    "text": "**Kod w panelu {en:Elements}:** w tym samym panelu widzisz atrybuty pola, np. `autocomplete`, `type` albo `aria-describedby`. Kliknij pole prawym przyciskiem myszy, wybierz „Zbadaj” i przeczytaj atrybuty w zaznaczonym fragmencie kodu."
  },
  {
    "type": "p",
    "text": "**W randkach:** to główne narzędzie w randce 4 („{en:Catfishing}”), gdzie obie wersje wyglądają tak samo, a różnią się tylko kodem. Przydaje się też w randkach 1, 3 i 9. Panel {en:Elements} jest potrzebny w randkach 5, 7 i 8."
  },
  {
    "type": "h2",
    "text": "Kontrast",
    "id": "kontrast"
  },
  {
    "type": "table",
    "head": [
      "Narzędzie",
      "Jak używać"
    ],
    "rows": [
      [
        "**Próbnik kolorów w {en:DevTools}**",
        "zbadaj element z tekstem, w panelu „{en:Styles}” kliknij kwadracik koloru przy `color`. Próbnik pokazuje współczynnik kontrastu i czy spełnia wymagania"
      ],
      [
        "**[{en:Colour Contrast Analyser}](https://vispero.com/colour-contrast-analyser/)** ({en:Vispero})",
        "darmowa aplikacja na Windows i macOS. Pipetą wybierasz kolor tekstu i tła, a aplikacja liczy kontrast"
      ]
    ]
  },
  {
    "type": "p",
    "text": "**Wymagania (WCAG, poziom AA):** co najmniej 4,5:1 dla zwykłego tekstu, 3:1 dla dużego tekstu oraz elementów interfejsu, np. ramki pola czy obrysu fokusa."
  },
  {
    "type": "p",
    "text": "**W randkach:** kontrast placeholdera w randkach 1 i 2."
  },
  {
    "type": "h2",
    "text": "Czytniki ekranu",
    "id": "czytniki-ekranu"
  },
  {
    "type": "p",
    "text": "Czytnik ekranu odczytuje na głos (albo przekazuje na monitor brajlowski) to, co jest na ekranie i w drzewie dostępności. Na komputerze obsługuje się go klawiaturą, na telefonie gestami (albo klawiaturą zewnętrzną podłączoną do telefonu)."
  },
  {
    "type": "p",
    "text": "**Dobra rada na start:** jeśli używasz czytnika ekranu pierwszy raz, zanim zaczniesz testować, poćwicz kilka minut na zwykłej stronie, np. na stronie jednej z randek. Czytnik na początku mówi dużo i szybko. Tempo mowy możesz zmienić w ustawieniach."
  },
  {
    "type": "p",
    "text": "**Zanim włączysz czytnik, sprawdź, jak go wyłączyć.** Skróty do włączania i wyłączania są przy każdym czytniku poniżej."
  },
  {
    "type": "h3",
    "text": "Kroki w „Co sprawdzić”",
    "id": "kroki"
  },
  {
    "type": "p",
    "text": "Kroki dla czytnika ekranu w „Co sprawdzić” są ogólne: mówią, co zrobić i co sprawdzić, a nie którymi klawiszami albo gestami. Dzięki temu nadają się do każdego czytnika. Czasowniki w krokach znaczą:"
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "**Przejdź do:** przenieś fokus czytnika na wskazany element, np. Tabem na komputerze albo przesuwaniem palca na telefonie."
      },
      {
        "text": "**Przeglądaj opcje:** posłuchaj kolejnych opcji listy albo grupy, ale żadnej nie zatwierdzaj."
      },
      {
        "text": "**Otwórz listę:** rozwiń listę rozwijaną, żeby usłyszeć jej opcje."
      },
      {
        "text": "**Wybierz i zatwierdź:** przejdź do opcji i potwierdź wybór, tak jak zrobiłby to użytkownik."
      },
      {
        "text": "**Aktywuj:** naciśnij przycisk, zaznacz albo odznacz pole wyboru, otwórz link."
      },
      {
        "text": "**Wpisz:** wpisz tekst w pole, na komputerze z klawiatury, na telefonie klawiaturą ekranową."
      }
    ]
  },
  {
    "type": "p",
    "text": "Gdy telefon z Androidem i iPhone zachowują się inaczej, krok ma krótki dopisek, np. „(Android: …)”."
  },
  {
    "type": "h3",
    "text": "Jak dojść do pola formularza",
    "id": "jak-dojsc-do-pola"
  },
  {
    "type": "p",
    "text": "**Na komputerze:** kroki mówią zwykle „Przejdź Tabem”, bo `Tab` działa tak samo w każdym czytniku. Czytniki mają też skróty, które przenoszą prosto do następnego pola formularza, i listę elementów strony, np. wszystkich pól albo przycisków. Każdy czytnik ma do tego własne klawisze: znajdziesz je w jego dokumentacji (lista niżej)."
  },
  {
    "type": "p",
    "text": "**{en:TalkBack} (Android):**"
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "przesuwaj jednym palcem w prawo, żeby przechodzić element po elemencie (w lewo: poprzedni element),"
      },
      {
        "text": "albo ustaw czytanie „Elementy sterujące”: przesuwaj trzema palcami w prawo lub w lewo, aż usłyszysz „Elementy sterujące”, a potem przesuń jednym palcem w dół, żeby przejść do następnego elementu sterującego (w górę: do poprzedniego). Elementy sterujące to m.in. pola tekstowe, pola wyboru, przełączniki i przyciski."
      }
    ]
  },
  {
    "type": "p",
    "text": "Nazwy menu i ustawień mogą się różnić w zależności od producenta telefonu. Instrukcja: [Poruszanie się po urządzeniu z użyciem {en:TalkBack}](https://support.google.com/accessibility/android/answer/6006598?hl=pl)."
  },
  {
    "type": "p",
    "text": "**{en:VoiceOver} (iPhone):**"
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "przesuwaj jednym palcem w prawo, żeby przechodzić element po elemencie (w lewo: poprzedni element),"
      },
      {
        "text": "albo użyj pokrętła: obracaj dwoma palcami na ekranie, aż usłyszysz „Narzędzia formularzy”, a potem przesuń jednym palcem w dół, żeby przejść do następnego elementu formularza (w górę: do poprzedniego)."
      }
    ]
  },
  {
    "type": "p",
    "text": "Opis na podstawie dokumentacji Apple, jeszcze niesprawdzony na iPhonie. Instrukcja: [Pokrętło {en:VoiceOver} na iPhonie lub iPadzie](https://support.apple.com/pl-pl/111796)."
  },
  {
    "type": "h3",
    "text": "Dokumentacja czytników ekranu",
    "id": "dokumentacja-czytnikow"
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "[NVDA: podręcznik użytkownika](https://download.nvaccess.org/documentation/pl/userGuide.html) (Windows)"
      },
      {
        "text": "[JAWS: dokumentacja](https://support.freedomscientific.com/products/blindness/jawsdocumentation) (Windows, po angielsku)"
      },
      {
        "text": "[Narrator: pełny przewodnik](https://support.microsoft.com/pl-pl/accessibility/windows/narrator/complete-guide-to-narrator) (Windows)"
      },
      {
        "text": "[{en:VoiceOver} na Macu: podręcznik użytkownika](https://support.apple.com/pl-pl/guide/voiceover/welcome/mac)"
      },
      {
        "text": "[{en:VoiceOver} na iPhonie: włączanie i ćwiczenie gestów](https://support.apple.com/pl-pl/guide/iphone/iph3e2e415f/ios)"
      },
      {
        "text": "[{en:TalkBack}: pierwsze kroki na Androidzie](https://support.google.com/accessibility/android/answer/6283677?hl=pl)"
      }
    ]
  },
  {
    "type": "h3",
    "text": "NVDA (Windows)",
    "id": "nvda"
  },
  {
    "type": "p",
    "text": "Darmowy czytnik ekranu dla Windows."
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "**Instalacja:** pobierz ze strony [{en:NV Access}](https://www.nvaccess.org/download/)."
      },
      {
        "text": "**Włączenie:** `Ctrl` + `Alt` + `N` (jeśli przy instalacji utworzono skrót) albo z menu Start."
      },
      {
        "text": "**Wyłączenie:** `NVDA` + `Q`, potem potwierdź."
      },
      {
        "text": "**Klawisz NVDA:** domyślnie `Insert`. Można ustawić także `Caps Lock`."
      }
    ]
  },
  {
    "type": "table",
    "head": [
      "Skrót",
      "Co robi"
    ],
    "rows": [
      [
        "`Ctrl`",
        "zatrzymuje mowę"
      ],
      [
        "`Tab`, `Shift` + `Tab`",
        "przechodzi między elementami interaktywnymi"
      ],
      [
        "strzałka w dół / w górę",
        "czyta stronę po kolei"
      ],
      [
        "`NVDA` + `Spacja`",
        "przełącza tryb przeglądania i tryb formularza"
      ],
      [
        "`H`, `F`, `B`, `T`",
        "przechodzi do następnego nagłówka, pola formularza, przycisku, tabeli"
      ],
      [
        "`NVDA` + `F7`",
        "lista elementów: linki, nagłówki, pola formularza, przyciski"
      ],
      [
        "`Ctrl` + `Alt` + strzałki",
        "porusza się po komórkach tabeli"
      ],
      [
        "`NVDA` + `Ctrl` + `Esc`",
        "kurtyna ekranu: wygasza obraz, a czytnik działa dalej"
      ]
    ]
  },
  {
    "type": "p",
    "text": "**Tryb formularza:** gdy przejdziesz `Tab` do pola, NVDA zwykle sam przełącza się w tryb formularza. Wtedy litery wpisują tekst, a nie przenoszą do nagłówków."
  },
  {
    "type": "h3",
    "text": "{en:VoiceOver} (macOS)",
    "id": "voiceover-macos"
  },
  {
    "type": "p",
    "text": "Czytnik ekranu wbudowany w macOS."
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "**Włączenie i wyłączenie:** `Cmd` + `F5`. Na Macu z {en:Touch ID}: przytrzymaj `Cmd` i szybko naciśnij {en:Touch ID} trzy razy."
      },
      {
        "text": "**Klawisz VO:** `Control` + `Option`."
      }
    ]
  },
  {
    "type": "table",
    "head": [
      "Skrót",
      "Co robi"
    ],
    "rows": [
      [
        "`Control`",
        "zatrzymuje mowę"
      ],
      [
        "`Tab`, `Shift` + `Tab`",
        "przechodzi między elementami interaktywnymi"
      ],
      [
        "`VO` + strzałka w prawo / w lewo",
        "przechodzi do następnego / poprzedniego elementu"
      ],
      [
        "`VO` + `Spacja`",
        "aktywuje element, np. otwiera listę rozwijaną"
      ],
      [
        "`VO` + `U`",
        "lista elementów: nagłówki, linki, pola formularza, przyciski. Strzałki w lewo i w prawo zmieniają listę. W dokumentacji Apple ta funkcja nazywa się „pokrętło” ({en:rotor}). W Chrome lista może nie pokazywać wszystkich elementów."
      ],
      [
        "`VO` + `Shift` + `F11`",
        "kurtyna ekranu"
      ]
    ]
  },
  {
    "type": "p",
    "text": "**W naszym zakresie** używamy {en:VoiceOver}a z Chrome. Apple projektuje {en:VoiceOver}a przede wszystkim pod Safari, więc wyniki mogą się różnić. Więcej na stronie [Na czym testować?](/test-setups)."
  },
  {
    "type": "h3",
    "text": "{en:VoiceOver} (iPhone i iPad)",
    "id": "voiceover-ios"
  },
  {
    "type": "p",
    "text": "Czytnik ekranu wbudowany w iOS i iPadOS. To najpopularniejszy czytnik na telefonach, choć nie ma go w naszym zakresie testów."
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "**Włączenie:** Ustawienia → Dostępność → {en:VoiceOver} (nazwy mogą się różnić)."
      },
      {
        "text": "**Szybkie włączanie i wyłączanie:** ustaw Skrót dostępności (Ustawienia → Dostępność → Skrót dostępności → {en:VoiceOver}), a potem naciśnij trzy razy przycisk boczny."
      },
      {
        "text": "**Ważne:** po włączeniu {en:VoiceOver}a telefon obsługuje się inaczej. Jedno dotknięcie zaznacza element, a dopiero dwukrotne stuknięcie go aktywuje. Przewijanie wymaga trzech palców."
      }
    ]
  },
  {
    "type": "table",
    "head": [
      "Gest",
      "Co robi"
    ],
    "rows": [
      [
        "przesunięcie jednym palcem w prawo / w lewo",
        "następny / poprzedni element"
      ],
      [
        "dwukrotne stuknięcie",
        "aktywuje zaznaczony element"
      ],
      [
        "przesunięcie dwoma palcami w górę",
        "czyta cały ekran od góry"
      ],
      [
        "przesunięcie trzema palcami w górę / w dół",
        "przewija ekran"
      ],
      [
        "obrót dwoma palcami (jak pokrętło)",
        "pokrętło: wybór, po czym się poruszasz (nagłówki, pola formularza, linki)"
      ],
      [
        "przesunięcie jednym palcem w górę / w dół",
        "następny / poprzedni element według wybranej pozycji pokrętła"
      ],
      [
        "stuknięcie dwoma palcami",
        "zatrzymuje i wznawia mowę"
      ],
      [
        "trzykrotne stuknięcie trzema palcami",
        "kurtyna ekranu"
      ]
    ]
  },
  {
    "type": "p",
    "text": "**Domyślna przeglądarka:** Safari. Inne przeglądarki na iPhonie zwykle korzystają z tego samego silnika co Safari."
  },
  {
    "type": "h3",
    "text": "{en:TalkBack} (Android)",
    "id": "talkback"
  },
  {
    "type": "p",
    "text": "Czytnik ekranu w telefonach z Androidem."
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "**Włączenie:** Ustawienia → Ułatwienia dostępu → {en:TalkBack} (nazwy różnią się zależnie od producenta telefonu)."
      },
      {
        "text": "**Szybkie włączanie i wyłączanie:** po ustawieniu skrótu przytrzymaj oba przyciski głośności przez około 3 sekundy."
      },
      {
        "text": "**Ważne:** po włączeniu {en:TalkBack}a jedno dotknięcie zaznacza element, a dwukrotne stuknięcie go aktywuje. Przewijanie wymaga dwóch palców."
      }
    ]
  },
  {
    "type": "table",
    "head": [
      "Gest",
      "Co robi"
    ],
    "rows": [
      [
        "przesunięcie jednym palcem w prawo / w lewo",
        "następny / poprzedni element"
      ],
      [
        "dwukrotne stuknięcie",
        "aktywuje zaznaczony element"
      ],
      [
        "przesunięcie dwoma palcami",
        "przewija ekran"
      ],
      [
        "przesunięcie trzema palcami w prawo / w lewo",
        "zmienia ustawienie czytania, np. „Nagłówki” albo „Elementy sterujące”"
      ],
      [
        "menu {en:TalkBack} (stuknięcie trzema palcami albo, w starszych wersjach, przesunięcie w dół i w prawo)",
        "ustawienia i dodatkowe opcje"
      ]
    ]
  },
  {
    "type": "p",
    "text": "**Klawiatura ekranowa:** przy wpisywaniu tekstu {en:TalkBack} odczytuje litery pod palcem. Literę wpisujesz, podnosząc palec (albo dwukrotnym stuknięciem, zależnie od ustawień)."
  },
  {
    "type": "p",
    "text": "**Ukrycie ekranu:** {en:TalkBack} ma opcję przyciemnienia ekranu w swoim menu albo ustawieniach (nazwa zależy od wersji)."
  },
  {
    "type": "h2",
    "text": "Powiększenie",
    "id": "powiekszenie"
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "**Powiększenie przeglądarki:** `Ctrl` + `+` (Windows) albo `Cmd` + `+` (macOS). Sprawdzamy 200% i 400%. Przy 400% strona nie powinna wymagać przewijania w poziomie."
      },
      {
        "text": "**Powiększenie całego ekranu:** Lupa w Windows (`Win` + `+`), Powiększenie w macOS i iOS (w ustawieniach dostępności)."
      }
    ]
  },
  {
    "type": "p",
    "text": "**Na co patrzysz:** czy etykiety, instrukcje i komunikaty o błędach są nadal przy swoich polach i czy nic się nie ucina."
  },
  {
    "type": "p",
    "text": "**W randkach:** randka 3 (ucięte podpisy opcji)."
  },
  {
    "type": "h2",
    "text": "Filtry kolorów i skala szarości",
    "id": "filtry-kolorow"
  },
  {
    "type": "p",
    "text": "Pozwalają sprawdzić, czy informacja nie jest przekazywana wyłącznie kolorem, np. błąd zaznaczony tylko czerwoną ramką (KS 1.4.1 Użycie koloru)."
  },
  {
    "type": "table",
    "head": [
      "Gdzie",
      "Jak włączyć"
    ],
    "rows": [
      [
        "**{en:DevTools} w Chrome**",
        "menu „⋮” → {en:More tools} → {en:Rendering} → {en:Emulate vision deficiencies}, np. {en:Achromatopsia} (skala szarości). Działa tylko na bieżącej karcie, bez instalowania czegokolwiek. [Dokumentacja Chrome](https://developer.chrome.com/docs/devtools/rendering/apply-effects?hl=pl)"
      ],
      [
        "**Windows**",
        "Ustawienia → Dostępność → Filtry kolorów. [Instrukcja Microsoft](https://support.microsoft.com/pl-pl/accessibility/windows/use-color-filters-in-windows)"
      ],
      [
        "**macOS**",
        "Ustawienia systemowe → Dostępność → Ekran → Filtry kolorów. [Instrukcja Apple](https://support.apple.com/pl-pl/guide/mac-help/mchl11ddd4b3/mac)"
      ],
      [
        "**Android**",
        "Ustawienia → Ułatwienia dostępu → Korekcja kolorów, opcja „Skala szarości”. [Instrukcja Google](https://support.google.com/accessibility/android/answer/11183305?hl=pl)"
      ],
      [
        "**iPhone**",
        "Ustawienia → Dostępność → Ekran i wielkość tekstu → Filtry kolorów → Skala szarości. [Instrukcja Apple](https://support.apple.com/pl-pl/guide/iphone/iph3e2e1fb0/ios)"
      ]
    ]
  },
  {
    "type": "p",
    "text": "Filtry w systemie zmieniają cały ekran, a nie tylko przeglądarkę. Nazwy menu mogą się różnić, na Androidzie także w zależności od producenta telefonu."
  },
  {
    "type": "p",
    "text": "**W randkach:** randka 8 (test 8A)."
  },
  {
    "type": "h2",
    "text": "Autouzupełnianie w przeglądarce",
    "id": "autouzupelnianie"
  },
  {
    "type": "p",
    "text": "Przeglądarka może zapamiętać Twój adres, telefon i e-mail i wpisać je za Ciebie. Dla osób, którym pisanie sprawia trudność, to duża pomoc, a wszystkim innym oszczędza czas i literówki, zwłaszcza na telefonie. Działa dobrze tylko wtedy, gdy pola mają właściwy atrybut `autocomplete` (KS 1.3.5 Określenie pożądanej wartości)."
  },
  {
    "type": "p",
    "text": "**Najpierw ważna rada:** do testów zapisuj w przeglądarce dane fikcyjne, np. z ramki „Twoja notatka” w randce 5. Najwygodniej w osobnym profilu Chrome do testów, żeby fikcyjne dane nie mieszały się z Twoimi."
  },
  {
    "type": "p",
    "text": "**Chrome na komputerze:**"
  },
  {
    "type": "ol",
    "items": [
      {
        "text": "Wpisz w pasku adresu `chrome://settings/addresses` albo otwórz: menu „⋮” → Ustawienia → Autouzupełnianie i hasła → Adresy i inne informacje."
      },
      {
        "text": "Wybierz „Dodaj” i wpisz fikcyjne dane."
      },
      {
        "text": "**Po testach:** w tym samym miejscu przy zapisanym adresie wybierz menu „⋮” → „Usuń”."
      }
    ]
  },
  {
    "type": "p",
    "text": "**Chrome na Androidzie:** menu „⋮” → Ustawienia → Adresy i inne informacje → „Dodaj adres”. Usuwasz w tym samym miejscu."
  },
  {
    "type": "p",
    "text": "**Safari na iPhonie:** Safari wypełnia dane z Twojej karty kontaktowej („Moje informacje” w aplikacji Kontakty), a nie z osobnej listy adresów. Do testów z fikcyjnymi danymi utwórz fikcyjny kontakt, wybierz go w Ustawieniach Safari w sekcji Autouzupełnianie jako „Moje informacje”, a po testach przywróć swój kontakt. Nazwy mogą się różnić w zależności od wersji iOS."
  },
  {
    "type": "p",
    "text": "**Na co patrzysz:**"
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "czy po kliknięciu pola przeglądarka proponuje zapisane dane,"
      },
      {
        "text": "które pola wypełniają się po wybraniu propozycji i czy właściwymi danymi (np. kod pocztowy w polu kodu, a nie w polu miasta),"
      },
      {
        "text": "czy propozycje działają też z klawiatury (strzałka w dół w polu) i na telefonie nad klawiaturą ekranową."
      }
    ]
  },
  {
    "type": "p",
    "text": "**Uwaga:** przeglądarka potrafi zgadywać po etykietach i proponować dane także w polach bez `autocomplete`. Dlatego zawsze sprawdź sam atrybut w panelu {en:Elements} (zobacz [Drzewo dostępności w {en:DevTools}](#drzewo-dostepnosci))."
  },
  {
    "type": "p",
    "text": "**W randkach:** randka 5."
  },
  {
    "type": "h2",
    "text": "Sterowanie głosem",
    "id": "sterowanie-glosem"
  },
  {
    "type": "p",
    "text": "Osoby, które nie używają rąk do obsługi komputera, mówią polecenia, np. „kliknij E-mail”. Działa to tylko wtedy, gdy nazwa pola w kodzie zawiera tekst widocznej etykiety (KS 2.5.3 Etykieta w nazwie)."
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "**macOS i iOS:** Sterowanie głosem (Ustawienia → Dostępność → Sterowanie głosem)."
      },
      {
        "text": "**Android:** {en:Voice Access}."
      },
      {
        "text": "**Windows:** dostęp głosowy w Windows 11 albo {en:Dragon}."
      }
    ]
  },
  {
    "type": "p",
    "text": "Sprawdź, czy narzędzie obsługuje język polski. Jeśli nie, możesz testować po angielsku, wymawiając polskie nazwy pól."
  },
  {
    "type": "p",
    "text": "**W randkach:** randka 4 (pole o nazwie „input_23” zamiast widocznej etykiety)."
  },
  {
    "type": "h2",
    "text": "Więcej",
    "id": "wiecej"
  },
  {
    "type": "ul",
    "items": [
      {
        "text": "[Chrome {en:DevTools}: przegląd](https://developer.chrome.com/docs/devtools/overview?hl=pl)"
      },
      {
        "text": "[{en:WebAIM}: testowanie z czytnikami ekranu](https://webaim.org/articles/screenreader_testing/) (po angielsku)"
      },
      {
        "text": "[Chrome {en:DevTools}: funkcje dostępności](https://developer.chrome.com/docs/devtools/accessibility/reference) (po angielsku)"
      },
      {
        "text": "[Na czym testować?](/test-setups): jak dobrać zestawy testowe do własnego projektu"
      }
    ]
  }
];
