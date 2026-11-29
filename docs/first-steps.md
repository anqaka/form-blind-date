# Pierwsze kroki z Claude Code: pilot (randka 6)

Gotowe prompty do skopiowania, w tej kolejności. **Jedno zadanie na sesję.** Po zakończeniu każdego zadania wpisz `/clear` i dopiero wtedy wklej kolejny prompt.

---
## Zawsze przed zadaniem
> Read CLAUDE.md and [the script file]. Show the plan first.

## Krok 1: Projekt Astro

> Przeczytaj CLAUDE.md oraz pliki w docs/. Utwórz w tym folderze nowy projekt Astro (pusty szablon, TypeScript strict) z użyciem pnpm. Nie usuwaj ani nie nadpisuj CLAUDE.md i folderu docs/. Dodaj .nvmrc, netlify.toml i .gitignore. Zainicjuj repozytorium git i zrób pierwszy commit. Najpierw pokaż plan. Tłumacz mi po kolei, co robisz, bo robię to pierwszy raz.

## Krok 2: GitHub

Najpierw utwórz na github.com puste repozytorium `form-blind-date` (bez README i bez .gitignore), a potem napisz:

> Podłącz to repozytorium do github.com/TWOJA-NAZWA/form-blind-date i wyślij kod na gałąź main. Jeśli trzeba się zalogować do GitHuba, przeprowadź mnie przez to krok po kroku.

## Krok 3: Netlify

W Netlify wybierz Add new project → Import an existing project → GitHub → `form-blind-date`. Sprawdź, czy build command to `pnpm build`, a publish directory to `dist`, i kliknij Deploy.

## Krok 4: Szkielet

> Utwórz gałąź feat/skeleton. Zbuduj szkielet strony według CLAUDE.md i docs/product.md: BaseLayout (link „Przejdź do treści”, nagłówek, stopka, tryb ciemny, ograniczony ruch, style druku), src/data/wcag.ts, src/data/dates.ts (12 randek, aktywna tylko 6), stronę startową i listę randek (pozostałe randki jako „Wkrótce”, bez linku). Bez treści randki 6. Najpierw plan.

## Krok 5: Wspólne komponenty

> Na gałęzi feat/components zbuduj komponenty z CLAUDE.md: Verdict (także osobne werdykty dla każdej platformy), TestSteps, ScreenReaderTranscript (z dopiskiem „Przybliżony odczyt, do weryfikacji”), DemoLinks, CheatSheet, DateNav oraz DemoLayout według docs/product.md, sekcja 6. Najpierw plan.

## Krok 6: Strona randki 6

> Na gałęzi feat/date-06-page zbuduj stronę /dates/06 według docs/scenarios/date-06.md. Treść w src/content/dates/06.md. Weź: sekcje 2.1–2.7 i 8, odczyty czytnika z sekcji „Oczekiwany wynik” każdej sceny (oznaczone „Przybliżony odczyt, do weryfikacji”) i werdykty każdej sceny. Nie przenoś danych do dem (sekcja 3), kroków testera ze scen, sekcji „Po pilocie” ani niczego oznaczonego „🔧 Notatka dla zespołu”. Elementy renderowane przez komponenty zapisz jako pola we frontmatterze, teksty ciągłe w treści pliku. Schemat ma pasować też do kolejnych randek: scen z kilkoma etapami lub kilkoma dobrymi wersjami (randka 7), opisu przypadku bez dema (randka 12) i ramek przypiętych do konkretnej sceny lub werdyktu. Linki do dem mogą jeszcze prowadzić do nieistniejących stron. Najpierw pokaż plan schematu.

## Krok 7: Dema, każda scena osobno

> Na gałęzi feat/date-06-scene-6a zbuduj dema /demo/06/6a i /demo/06/6a-fixed dokładnie według docs/scenarios/date-06.md, sekcje 3 i 4. Zła wersja ma zawierać tylko opisany błąd. Na koniec podaj mi kroki testu.

Powtórz ten prompt dla 6B (sekcja 5), 6C (sekcja 6) i 6D (sekcja 7), zmieniając nazwę gałęzi i numery sekcji.

## Krok 8: Test i poprawki

- Uruchom podgląd: „Uruchom pnpm dev i powiedz, pod jakim adresem jest randka 6”.
- Przetestuj na 3 zestawach testowych i zapisz, co słychać: NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android). Na telefon otwórz Deploy Preview z Netlify albo adres podglądu w sieci lokalnej (poproś Claude Code: „Uruchom podgląd dostępny z telefonu w tej samej sieci Wi-Fi”).
- Opisz różnice objawem, np. „W 6A dobra wersja, VoiceOver nie odczytał komunikatu po naciśnięciu »Wybieram, gdzie chcę jechać«”.

## Krok 9: Wysyłka

> Zrób commit, wyślij gałąź na GitHuba i utwórz pull request do main z opisem zmian.

Netlify zbuduje Deploy Preview (link pojawi się w pull requeście). Gdy wszystko działa, scal pull request.

## Krok 10: Decyzja go / no-go

Sprawdź kryteria akceptacji z docs/product.md, sekcja 8. Zweryfikowane transkrypcje i wnioski wróć wkleić do czatu z Claude, żeby zaktualizować scenariusz i przygotować paczkę A.
