# Strona „Narzędzia” (`/tools`)

Status: **treść do dostarczenia przez PO** · Treść na stronę słowo w słowo.

> **Konwencja:** fragmenty oznaczone „🔧 Notatka dla zespołu” nie trafiają na stronę.

🔧 Notatka dla zespołu: adres URL `/tools` (D-055). Link w stopce: „Narzędzia”, między „Na czym testować?” a „Kontakt”. Podpowiedź przy „skaner dostępności” odsyła do tej strony („sprawdź link „Narzędzia” w stopce”). Do czasu dostarczenia treści strona ma tylko nagłówek i zdanie poniżej.

---

# Narzędzia

Treść w przygotowaniu.

---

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
