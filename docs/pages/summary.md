# Strona „Bilans randek” (`/summary`)

Status: **zaakceptowane przez PO (2026-12-10)**, zbudowane · Treść na stronę słowo w słowo. W nawiasach kwadratowych `[liczba]` są liczby, które wstawia strona.

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” nie trafiają na stronę.

🔧 Notatka dla zespołu: decyzje D-107 (bilans), D-108 (bez Vue), D-109 („Co na to swatka Ally?”, dawniej „Rozmowa ze swatką”). Bilans obejmuje randki 1–9 (D-093). Kolejność na stronie: `h1`, wstęp, „Co na to swatka Ally?”, „Twoje werdykty”, „Checklista do audytu”.

---

# Bilans randek

Tu zbierasz swoje werdykty ze wszystkich randek i checklistę do audytu formularzy. Wszystko zapisuje się tylko w tej przeglądarce. Nic nie jest wysyłane.

Bilans obejmuje randki 1–9. Randki 10, 11 i 12 są w przygotowaniu: Ally ustala termin, prawdopodobnie dopiero po Nowym Roku.

**Komunikat, gdy przeglądarka nie pozwala zapisywać danych** (jeden wspólny dla całej strony, pod wstępem):

> Ta przeglądarka nie pozwala zapisywać danych, więc bilans nie widzi Twoich werdyktów z innych stron. Checklistę możesz odhaczać dalej, ale po zamknięciu strony zaznaczenia znikną.

---

## Co na to swatka Ally?

🔧 Notatka dla zespołu: zmiana nazwy (PO, 2026-12-10): wcześniej „Rozmowa ze swatką”. Ally mówi sama, to nie rozmowa. Identyfikator nagłówka `ally-says-heading`.

🔧 Notatka dla zespołu: zasady w D-109. Kwestie to zwykłe akapity, każdy zaczyna się od pogrubionego „Ally:”. Teksty w `src/data/summaryTexts.ts`. Sekcja ukryta na wydruku. Bez ogłaszania zmian (nie jest regionem na żywo).

### Kwestie według stanu

**Bez JavaScriptu albo przy zablokowanym zapisie:**

> **Ally:** Pokaż mi swoje werdykty, a powiem Ci, czy do siebie pasujemy.

**Brak werdyktów:**

> **Ally:** Zaglądasz na koniec przed pierwszą randką? Rozumiem, też czytam ostatnią stronę najpierw. Ale tu zakończenie piszesz Ty.

Pod kwestią link wyglądający jak przycisk: „Zacznij od pierwszej randki” (do `/dates/01`).

**Mniej niż 5 ocen:**

> **Ally:** Po [liczba] [ocenie / ocenach] nawet ja nie wiem, czy do siebie pasujemy. Wróć, jak poznasz więcej kandydatów.

Odmiana: „Po 1 ocenie”, „Po 2 ocenach”, „Po 3 ocenach”, „Po 4 ocenach”.

**Od 5 ocen, zgodność wysoka (od 80%):**

> **Ally:** Zgadzamy się w [X] z [Y] testów. Zaczynam się zastanawiać, czy w ogóle jestem Ci potrzebna. Może czas przejąć moje biuro matrymonialne?

**Od 5 ocen, zgodność średnia (50–79%):**

> **Ally:** Zgadzamy się w [X] z [Y] testów. Dobra para, każde z własnym zdaniem. Przy reszcie mamy o czym porozmawiać przy kawie.

**Od 5 ocen, zgodność niska (poniżej 50%):**

> **Ally:** Zgadzamy się w [X] z [Y] testów. Chyba do siebie nie pasujemy. Albo ja się nie sprawdziłam jako swatka, albo masz po prostu inny gust. W audycie i tak liczy się jedno: czy umiesz swój werdykt uzasadnić.

[X] = liczba testów zgodnych, [Y] = liczba ocenionych testów. „z [Y] testów” zawsze w tej formie, bo [Y] to co najmniej 5.

**Kierunek różnic** (druga kwestia, tylko przy zgodności średniej i niskiej):

- surowiej:
  > **Ally:** Tam, gdzie ja daję żółtą flagę, Ty od razu wyciągasz czerwoną. Klienci będą Cię kochać. Programiści trochę mniej.
- łagodniej:
  > **Ally:** Dajesz formularzom drugą szansę. Pięknie. Tylko pamiętaj, że niektórzy kandydaci na nią nie zasłużyli.
- raz tak, raz tak:
  > **Ally:** Raz surowiej, raz łagodniej. Jak w życiu.

**Nieocenione testy** (gdy są, a ocen jest co najmniej 5):

> **Ally:** [Został Ci jeszcze 1 test / Zostały Ci jeszcze [liczba] testy / Zostało Ci jeszcze [liczba] testów]. Nie oceniam, ale kandydaci czekają.

Odmiana: 1 → „Został Ci jeszcze 1 test.”; 2–4, 22–24, 32–34, 42–44 → „Zostały Ci jeszcze [liczba] testy.”; pozostałe (5–21, 25–31, 35–41, 45) → „Zostało Ci jeszcze [liczba] testów.”

**Zawsze na końcu** (gdy jest co najmniej 5 ocen):

> **Ally:** Mam jeszcze trzech kandydatów. Ustalam terminy, pewnie po Nowym Roku. A potem? Kto wie, może poznasz tego jedynego.

**Pod kwestiami Ally, gdy są różnice:** link „Zobacz różnice w werdyktach” (do sekcji „Twoje werdykty”, `#twoje-werdykty`).

### Kolejność kwestii

1. Bez JavaScriptu / zablokowany zapis: tylko jedna ogólna kwestia.
2. Brak werdyktów: kwestia i „Zacznij od pierwszej randki”.
3. 1–4 oceny: jedna kwestia.
4. Od 5 ocen: zgodność → (kierunek, przy średniej i niskiej) → (nieocenione testy) → „Mam jeszcze trzech kandydatów…” → (link „Zobacz różnice w werdyktach”).

🔧 Notatka dla zespołu: teksty Ally bez zmian względem szkicu PO. Odmiana liczebników jak wyżej. Przy 1 nieocenionym teście „kandydaci czekają” zostaje w liczbie mnogiej (to ogólne zdanie o kandydatach).

---

## Twoje werdykty

Oceniono [liczba] z [liczba] testów.

🔧 Notatka dla zespołu: dziś 50 testów (etapy 7A, 7C i 8A liczą się osobno, D-109 (3)). Licznik bez zgodności; zgodność komentuje Ally.

Dla każdej randki 1–9:

**Nagłówek (`h3`):** „Randka [N]: [tytuł]”, np. „Randka 1: Nie przedstawił się”.

**Tabela** (podpis `caption`: „Werdykty z randki [N]”):

| Test | Twój werdykt | Werdykt Ally | Zgodność |
|---|---|---|---|
| Test 1A: [nazwa testu] (nagłówek wiersza, link do karty testu) | 🚩 Czerwona flaga | 🟡 Żółta flaga | Różni się |
| Test 1B: … | Brak werdyktu | Pokaże się po Twojej ocenie | Brak werdyktu |

Teksty w komórkach:

- **Twój werdykt:** emoji flagi (ukryte przed czytnikiem) i nazwa flagi, np. „🚩 Czerwona flaga”; bez oceny: „Brak werdyktu”.
- **Werdykt Ally:** tylko przy ocenionych testach. Przy nieocenionych: „Pokaże się po Twojej ocenie”. Werdykt zależny od platformy: każda platforma w osobnym wierszu komórki, np. „macOS i Android: 🚩 Czerwona flaga”, „Windows: 🟡 Żółta flaga”.
- **Zgodność:** „Zgadza się”, „Różni się”; przy werdykcie zależnym od platformy, gdy pasuje do części platform: „Zgadza się dla: macOS i Android”; bez oceny: „Brak werdyktu”.

Etapy (7A, 7C, 8A) mają osobne wiersze, np. „Test 7A, etap 2: Megafon”.

**Pod tabelami:** przycisk „Wyczyść wszystkie moje werdykty”.

**Okno potwierdzenia:**

> Usunąć werdykty ze wszystkich randek? Tego nie da się cofnąć.

Przyciski: „Wyczyść wszystko”, „Anuluj”.

**Komunikat po wyczyszczeniu:** „Wyczyszczono wszystkie Twoje werdykty.”

---

## Checklista do audytu

Kroki z „Jak sprawdzić?” wszystkich randek. Odhaczaj je w trakcie audytu albo wydrukuj.

Dla każdego obszaru (randki 1–9):

**Nagłówek (`h3`):** „[obszar] (randka [N])”, np. „Etykieta obecna (randka 1)”.

Pod nagłówkiem kryteria sukcesu WCAG z linkami, jak na stronie randki.

**Punkty checklisty:** każdy krok „Jak sprawdzić?” tej randki to jedno pole wyboru. Etykietą pola jest pogrubiony początek kroku (bez dwukropka na końcu), np. „Klawiatura: każdy element formularza”. Reszta zdania jest opisem pola. Podpunkty kroku są zwykłą listą pod nim.

**„Z życia audytora”** (randki, które mają tę ramkę): pod punktami checklisty obszaru zwykła uwaga, nie pole wyboru, z nagłówkiem „Z życia audytora” i tekstem ramki ze strony randki.

**Pod checklistą:** przycisk „Wyczyść checklistę”.

**Okno potwierdzenia:**

> Usunąć wszystkie zaznaczenia z checklisty? Tego nie da się cofnąć.

Przyciski: „Wyczyść wszystko”, „Anuluj”.

**Komunikat po wyczyszczeniu:** „Wyczyszczono checklistę.”

---

## Dojście do bilansu (inne strony)

- **Strona startowa**, pod siatką randek: linki wyglądające jak przyciski „Zacznij od pierwszej randki” i „Przejdź do bilansu randek”.
- **Nagłówek strony**, nawigacja „Główna”: „Start”, „Randki”, „Bilans randek”.
- **Strona każdej randki, nawigacja „Poprzednia i następna randka” na dole:** pod kartami poprzedniej i następnej randki zwykłe linki „Wszystkie randki” i „Bilans randek”, na każdej randce w tym samym miejscu (PO, 2026-12-10). Na wydruku nawigacja jest ukryta.
- **Randka 9 (ostatnia zbudowana):** zamiast karty „Następna randka” karta „Na koniec” z linkiem „Bilans randek →”, żeby po ostatniej randce łatwo było trafić do bilansu. Link „Bilans randek” w dolnym rzędzie zostaje jak na każdej randce, więc na randce 9 są celowo dwa linki do bilansu (PO, 2026-12-10). Karty randki 10 „W przygotowaniu” na randce 9 nie ma.
- „Twoja kolej” nie ma linku do bilansu: „Wyczyść moje werdykty z tej randki” zostaje pod kartami testów.

---

## Wydruk

🔧 Notatka dla zespołu: zaakceptowane przez PO (2026-12-10): na wydruku tylko `h1`, wstęp i „Checklista do audytu”. „Co na to swatka Ally?”, „Twoje werdykty”, przyciski, okna i komunikaty są ukryte. Zaznaczone punkty drukują się jako zaznaczone, puste jako puste kwadraty. Dlaczego bez tabel werdyktów: wydruk służy do audytu (odhaczanie długopisem), a werdykty to Twoja nauka na demach, nie część audytu; tabele zajęłyby kilka stron.
