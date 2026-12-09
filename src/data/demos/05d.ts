/**
 * Test 5D „Telefon na pokrętło”: tester steps for both demo pages, verbatim from docs/scenarios/date-05.md,
 * section 7 (form: 05-delivery.ts).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 7.4 Kroki testera („Co sprawdzić”): the same list on both pages. */
export const steps: TestStep[] = [
  {
    text: '**Narzędzia:**',
    substeps: [
      'W {en:DevTools} sprawdź atrybuty `type` i `autocomplete` pola „Telefon do kuriera”.',
    ],
  },
  {
    text: '**Mysz:**',
    substeps: [
      'Wpisz „600 100 200”. Zanotuj, co widać w polu.',
      'Kliknij „Wyślij kwiaty” i sprawdź, czy numer dotarł w całości (komunikat pod przyciskiem pokazuje wysłany numer).',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: [
      'Wpisz numer, a potem naciśnij strzałkę w górę. Zanotuj, co stało się z numerem.',
    ],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** przejdź Tabem do pola i zanotuj, jak czytnik je przedstawia.',
      '**{en:VoiceOver}:** to samo.',
      '**{en:TalkBack}:** stuknij dwukrotnie w pole. Zanotuj, jak {en:TalkBack} je przedstawia i jaka klawiatura ekranowa się pojawia.',
    ],
  },
];
