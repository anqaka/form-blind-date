/**
 * Test 3D „Tak, chętnie spotkam się…”: texts and options for both demo pages, verbatim from
 * docs/scenarios/date-03.md, sections 3.4 and 7.
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 7.1, the same on both versions. */
export const texts = {
  h1: 'Czy spotkamy się znowu?',
  context: 'Pan Ankieta zadaje najważniejsze pytanie.',
  legend: 'Czy spotkamy się znowu?',
};

/** 3.4, in this order. */
export const options = [
  { value: 'tak', label: 'Tak, chętnie spotkam się ponownie' },
  { value: 'znajomi', label: 'Tak, chętnie spotkam się ponownie, ale jako znajomi' },
  { value: 'nie', label: 'Nie, dziękuję' },
];

/** 7.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: [
      'Przeczytaj opcje. Czy wiesz, czym różnią się dwie pierwsze?',
      'Zmniejsz okno przeglądarki albo powiększ stronę do 200% i sprawdź ponownie.',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Przejdź Tabem do grupy i poruszaj się strzałkami. Zanotuj, czy przy każdej opcji widać, co wybierasz.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** wejdź w grupę i poruszaj się strzałkami. Zanotuj, co słychać przy każdej opcji.',
      '**{en:VoiceOver}:** wejdź w grupę i poruszaj się strzałkami. Zanotuj, co słychać.',
      '**{en:TalkBack}:** przesuwaj palcem przez opcje. Zanotuj, co {en:TalkBack} ogłasza.',
      'Niezależnie od tego, co słychać, spójrz na ekran: czy widać pełną treść opcji?',
    ],
  },
];
