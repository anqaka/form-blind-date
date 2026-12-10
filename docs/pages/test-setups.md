# Strona „Na czym testować?” (`/test-setups`)

Status: **zaakceptowane przez PO 2026-12-10, opublikowane** · Treść na stronę słowo w słowo.

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” nie trafiają na stronę.

🔧 Notatka dla zespołu: adres URL `/test-setups`. Link w stopce: „Na czym testować?”. Na każdej stronie randki, w sekcji „Jak sprawdzić?”, w linii „Ally sprawdziła te testy na: …” link „Na czym testować?” prowadzi tutaj (D-102). Dane z badań pochodzą z WebAIM Screen Reader User Survey #11 (lipiec–sierpień 2026). Liczby sprawdzone przez PO ze źródłem 2026-12-09. Przy kolejnej edycji ankiety zaktualizować liczby i datę.

---

# Na czym testować?

Ten sam formularz może działać inaczej w różnych systemach, przeglądarkach i czytnikach ekranu. Dlatego dostępność testujemy na kilku **zestawach testowych**. Zestaw to połączenie systemu, przeglądarki i technologii wspomagającej, najczęściej czytnika ekranu.

**Ally:** „Na pierwszej randce nie poznasz nikogo w każdej sytuacji. Formularza też nie poznasz na jednym zestawie”.

## Zakres testów w tym projekcie

Wszystkie randki na tej stronie są sprawdzane na trzech zestawach:

| Zestaw | System | Urządzenie | Jak testujemy |
|---|---|---|---|
| NVDA + Chrome | Windows | komputer | klawiatura i czytnik ekranu |
| VoiceOver + Chrome | macOS | komputer | klawiatura i czytnik ekranu |
| TalkBack + Chrome | Android | telefon | gesty i czytnik ekranu |

**Dlaczego te trzy?** Są dostępne dla autorki, obejmują trzy systemy, komputer i telefon oraz trzy różne czytniki ekranu. To na początek wystarcza, żeby pokazać, że ten sam kod potrafi działać różnie. Zakres jest ograniczony, aby skrócić czas pracy nad pierwszym etapem projektu.

**Kroki i odczyty.** Kroki w „Co sprawdzić” są ogólne i nadają się do każdego czytnika ekranu, a odczyty i werdykty Ally pochodzą z tych trzech zestawów. Testujesz na iPhonie? [Napisz, co słychać](/about#kontakt).

🔧 Notatka dla zespołu: D-103. Link wewnętrzny (zwykłe `<a>`, nie `ExternalLink`).

**To zakres minimalny, a nie pełny.** Nie było testów na:
- JAWS-ie,
- VoiceOverze na iPhonie,
- przeglądarkach Safari, Firefox i Edge.

**Uwaga o VoiceOverze:** Apple projektuje VoiceOvera przede wszystkim pod Safari. Używamy Chrome, więc wyniki w projekcie dla „VoiceOver + Chrome” nie zawsze przenoszą się na VoiceOvera z Safari.

## Pełniejszy zakres

W prawdziwym audycie warto sięgnąć szerzej. Typowe zestawy:

**Komputer**

| Zestaw | System |
|---|---|
| JAWS + Chrome lub Edge | Windows |
| NVDA + Chrome lub Firefox | Windows |
| VoiceOver + Safari | macOS |
| Narrator + Edge (opcjonalnie) | Windows |

**Telefon i tablet**

| Zestaw | System |
|---|---|
| VoiceOver + Safari | iOS i iPadOS |
| TalkBack + Chrome | Android |

**Nie tylko czytniki ekranu.** Z formularzy korzystają też osoby, które:
- używają wyłącznie klawiatury,
- powiększają stronę (powiększenie przeglądarki do 200% i 400%) albo cały ekran (Lupa w Windows, Powiększenie w macOS i iOS),
- sterują komputerem lub telefonem głosem (Sterowanie głosem w macOS i iOS, {en:Voice Access} w Androidzie, dostęp głosowy albo {en:Dragon} w Windows),
- korzystają z trybów wysokiego kontrastu (np. motywy kontrastowe w Windows),
- zwiększają rozmiar tekstu systemowego albo obracają telefon.

Część z tych sytuacji warto sprawdzić w każdym audycie, niezależnie od czytnika ekranu.

Jak włączyć te narzędzia, opisuje strona [Narzędzia](/tools).

## Co mówią badania

Najczęściej cytowane dane pochodzą z ankiety WebAIM wśród użytkowników czytników ekranu. Ostatnia edycja odbyła się w lipcu i sierpniu 2026 roku i zebrała 1780 odpowiedzi.

**Główny czytnik ekranu na komputerze:** JAWS 55,0%, NVDA 32,9%, VoiceOver 6,5%.

**Najczęstsze połączenia czytnika i przeglądarki:** JAWS z Chrome 31,2%, NVDA z Chrome 17,3%, JAWS z Edge 17,0%, NVDA z Firefoksem 9,1%, NVDA z Edge 5,4%, JAWS z Firefoksem 5,0%, VoiceOver z Safari 4,3%, VoiceOver z Chrome 1,6%.

**Telefony i tablety:** iOS 73,3%, Android 24,0%. Najczęściej używane czytniki mobilne: VoiceOver 72,2%, TalkBack 29,5% (można było wskazać więcej niż jeden, dlatego suma przekracza 100%).

**Jak czytać te liczby:** to dobrowolna, ogólnoświatowa ankieta. Nie pokazuje dokładnie, z czego korzystają użytkownicy w Polsce ani w konkretnym serwisie. Traktuj ją jako punkt odniesienia, a nie jako jedyne źródło.

## Jak dobrać zestawy do testowanego serwisu

1. **Sprawdź dane analityczne serwisu:** jakie systemy i przeglądarki są najpopularniejsze i ile osób korzysta z telefonu, a ile z komputera.
2. **Poznaj użytkowników:** serwis publiczny wymaga szerokiego zakresu. Aplikacja wewnętrzna firmy może działać tylko na sprzęcie służbowym.
3. **Ustal zakres z klientem** i zapisz go w planie testów albo w umowie.
4. **Uzupełnij danymi z badań**, np. z ankiety WebAIM.
5. **Zasada minimum:** co najmniej jeden zestaw na komputer i jeden na telefon. Wybieraj połączenia, które twórcy czytników wspierają najlepiej: NVDA lub JAWS z Chrome, Edge albo Firefoksem, VoiceOver z Safari, TalkBack z Chrome.
6. **Przy małym budżecie** zacznij od zestawów, które według danych analitycznych są najczęstsze w danym serwisie.

## Czego analityka nie powie

Serwis nie wie, kto używa czytnika ekranu. Przeglądarki nie przekazują tej informacji i dobrze, bo to chroni prywatność użytkowników. Nie próbuj tego wykrywać. Zamiast tego łącz dane o systemach i przeglądarkach z wynikami badań.

## Jak zapisać zakres w raporcie

- **Zestaw razem z wersjami:** system, przeglądarka i czytnik ekranu, np. „Windows 11 · Chrome (wersja) · NVDA (wersja)”.
- **Co testowano, a czego nie:** np. „Nie testowano na JAWS ani na iOS”.
- **Różne wyniki na różnych zestawach:** zgłaszaj najwyższą krytyczność i podawaj, na którym zestawie występuje problem. Tak samo robimy w werdyktach Ally.

## Więcej

- [{en:WebAIM}: {en:Screen Reader User Survey} #11](https://webaim.org/projects/screenreadersurvey11/) (po angielsku)
- [W3C: {en:Understanding Conformance}, część „{en:Accessibility Support}”](https://www.w3.org/WAI/WCAG22/Understanding/conformance) (po angielsku)
