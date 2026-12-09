/**
 * Test 9F „Nie zdradza sekretów”: tester steps, verbatim from docs/scenarios/date-09.md, section 9
 * (form and texts: 09-account.ts, login).
 */
import type { TestStep } from '../../components/TestSteps.astro';

/** 9.2 Kroki testera („Co sprawdzić”). */
export const steps: TestStep[] = [
  {
    text: '**Mysz:**',
    substeps: [
      'Wpisz e-mail z notatki i błędne hasło „Rower-Plaza-41” (inne niż w notatce). Kliknij „Zaloguj się” i przeczytaj komunikat.',
      'Zastanów się: czy komunikat powinien podpowiedzieć, jak poprawić hasło?',
    ],
  },
  {
    text: '**Klawiatura (bez czytnika ekranu):**',
    substeps: ['Zrób to samo klawiaturą. Zanotuj, gdzie jest fokus po błędzie.'],
  },
  {
    text: '**Czytnik ekranu:**',
    group: 'screen-reader',
    substeps: [
      '**NVDA:** zaloguj się z błędnym hasłem i posłuchaj, co słychać na polu „E-mail” i „Hasło”.',
      '**{en:VoiceOver}:** to samo.',
      '**{en:TalkBack}:** to samo.',
    ],
  },
];
