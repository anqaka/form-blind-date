/**
 * Test 8A „Foch i „Nieprawidłowe dane””, three stages (docs/scenarios/date-08.md, 3.2 and 4; D-050, D-060, D-065).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, readingBoxes } from './helpers/demo';
import { field, button, submit, redFields, invalidFields, errorTexts, borderContrast, expectBaseErrors, expectSent, summary, summaryText, expectSummaryRegion } from './helpers/dance';

const S1 = '/demo/08/8a-1';
const S2 = '/demo/08/8a-2';
const FIXED = '/demo/08/8a-fixed';
const TITLE = 'Test 8A: Foch i „Nieprawidłowe dane”';
const SITE = 'Randka w ciemno z formularzem';

const PAGES = [
  [S1, `${TITLE} · Wersja do testu: Etap 1, Foch · ${SITE}`, 'Randka 8 › Test 8A, Etap 1', 'Etap 1 z 3: Foch', 'Pan Rejestracja czerwienieje. Ale nie mówi, o co chodzi.'],
  [S2, `${TITLE} · Wersja do testu: Etap 2, Po prośbie · ${SITE}`, 'Randka 8 › Test 8A, Etap 2', 'Etap 2 z 3: Po prośbie', 'Po prośbie, żeby powiedział, o co chodzi.'],
  [FIXED, `${TITLE} · Wersja poprawiona · ${SITE}`, 'Randka 8 › Test 8A, Etap 3', 'Etap 3 z 3: Idealnie', 'Za trzecim razem: mówi, co i gdzie.'],
] as const;

for (const [path, title, breadcrumb, stageLine, context] of PAGES) {
  test(`${path}: frame, stage line, context, form`, async ({ page }) => {
    await expectFrame(page, path, title, 'Zapisz nas na kurs tańca', 'Randka 8');
    await expect(page.locator('nav [aria-current="page"]')).toHaveText(breadcrumb.replace('Randka 8 › ', ''));
    await expect(page.locator('[data-demo-stage]')).toHaveText(stageLine);
    await expect(page.getByText(context, { exact: true })).toBeVisible();
    await expect(page.getByText('* oznacza pole obowiązkowe', { exact: true })).toBeVisible();
    await expect(field(page, 'Telefon *')).toHaveAccessibleDescription('9 cyfr, np. 600100200');
    for (const name of ['Twoje imię *', 'E-mail *', 'Telefon *'] as const) {
      await expect(field(page, name)).toHaveAttribute('required', '');
      await expect(field(page, name)).not.toHaveAttribute('aria-invalid');
    }
  });

  test(`${path}: a correct form is „Zapisani!”, focus stays on the button`, async ({ page }) => {
    await page.goto(path);
    await expectSent(page);
  });
}

test('stage 1 „Foch” (4.1, D-067): only the red border; focus stays on the button, nothing is said', async ({ page }) => {
  await page.goto(S1);
  await submit(page, { imie: '', email: 'ola', telefon: '' });
  expect(await redFields(page)).toEqual(['imie', 'email', 'telefon']);
  expect(await invalidFields(page)).toEqual([]);
  expect(await errorTexts(page)).toEqual([]);
  await expect(page.locator('main svg[class*="size-5"]')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Zapisz nas' })).toBeFocused();
  for (const region of await page.locator('main [role="status"], main [role="alert"]').all()) await expect(region).toBeEmpty();
  await expect(field(page, 'Twoje imię *')).toHaveAccessibleDescription('');
  // The border alone has enough contrast, so the bug is only the missing text (4.1, team note).
  expect(await borderContrast(page, 'imie')).toBeGreaterThanOrEqual(3);
  // As in the base: a corrected value loses its border.
  await field(page, 'Twoje imię *').fill('Ola');
  expect(await redFields(page)).toEqual(['email', 'telefon']);
});

test('stage 2 „Po prośbie” (4.1, D-085): red borders and one general message under the button; focus stays on the button', async ({ page }) => {
  await page.goto(S2);
  await expect(summary(page)).toBeEmpty();
  await submit(page, { imie: 'Ola', email: '', telefon: '600 100' });
  await expect.poll(() => summaryText(page)).toBe('Nieprawidłowe dane. Popraw formularz.');
  expect(await redFields(page)).toEqual(['email', 'telefon']);
  expect(await invalidFields(page)).toEqual([]);
  expect(await errorTexts(page)).toEqual([]);
  await expect(button(page)).toBeFocused();
  await expectSummaryRegion(page);
  // The general message does not change while fields are being fixed; it goes away when nothing is wrong.
  await field(page, 'E-mail *').fill('ola@example.com');
  await page.waitForTimeout(1300);
  expect(await summaryText(page)).toBe('Nieprawidłowe dane. Popraw formularz.');
  await field(page, 'Telefon *').fill('600 100 200');
  expect(await summaryText(page)).toBe('');
});

test('stage 3 „Idealnie” (3.5, D-085): errors in words, linked to the fields, the summary under the button, focus stays on the button', async ({ page }) => {
  await page.goto(FIXED);
  await expectBaseErrors(page);
});

test('stage 3: a corrected value loses its error at once; leaving a wrong field keeps it', async ({ page }) => {
  await page.goto(FIXED);
  await submit(page, { imie: '', email: 'ola', telefon: '' });
  await page.keyboard.press('Tab');
  expect(await invalidFields(page)).toEqual(['imie', 'email', 'telefon']);
  await field(page, 'E-mail *').fill('ola@example.com');
  expect(await invalidFields(page)).toEqual(['imie', 'telefon']);
  await expect(page.locator('#email-error')).toHaveCount(0);
  await expect(field(page, 'E-mail *')).toHaveAccessibleDescription('');
  // The summary follows after a pause in typing (D-087).
  await page.waitForTimeout(400);
  expect(await summaryText(page)).toBe('Popraw pola: Twoje imię, E-mail, Telefon.');
  await expect.poll(() => summaryText(page)).toBe('Popraw pola: Twoje imię, Telefon.');
  // A still wrong value may change the text, after the pause; no new error appears before the next „Zapisz nas”.
  await field(page, 'Telefon *').fill('60');
  await page.waitForTimeout(400);
  expect(await errorTexts(page)).toEqual(['Wpisz swoje imię.', 'Wpisz numer telefonu.']);
  await expect.poll(() => errorTexts(page)).toEqual(['Wpisz swoje imię.', 'Numer telefonu musi mieć 9 cyfr.']);
  // Nothing left: the summary goes away at once.
  await field(page, 'Twoje imię *').fill('Ola');
  await field(page, 'Telefon *').fill('600100200');
  expect(await summaryText(page)).toBe('');
});

test('stage 3, resubmission with the e-mail empty (4.3): the summary names „E-mail” and „Telefon”, focus stays on the button', async ({ page }) => {
  await page.goto(FIXED);
  await submit(page, { imie: '', email: 'ola', telefon: '' });
  await submit(page, { imie: 'Ola', email: '', telefon: '600 100' });
  await expect(button(page)).toBeFocused();
  await expect.poll(() => summaryText(page)).toBe('Popraw pola: E-mail, Telefon.');
  await expect(field(page, 'E-mail *')).toHaveAccessibleDescription('Błąd: Wpisz adres e-mail.');
  expect(await errorTexts(page)).toEqual(['Wpisz adres e-mail.', 'Numer telefonu musi mieć 9 cyfr.']);
});

test('only one difference: every stage has the same form („Zasady dem” 1 and 2)', async ({ page }) => {
  const normalize = (main: HTMLElement) => {
    main.querySelector('[data-mode]')?.removeAttribute('data-mode');
    // The context sentence and the stage in the breadcrumbs are the stage's own (4.1, 3.2).
    main.querySelector('p.text-lg')?.remove();
    main.querySelector('nav [aria-current="page"]')?.remove();
  };
  const fixed = await mainHtml(page, FIXED, normalize);
  expect(await mainHtml(page, S1, normalize)).toBe(fixed);
  expect(await mainHtml(page, S2, normalize)).toBe(fixed);
});

test('bottom links in the D-060 order; „Wróć do randki 8” on every stage', async ({ page }) => {
  const lastLinks = () => page.evaluate(() => [...document.querySelectorAll('main a')].slice(-3).map((a) => a.textContent?.trim()));
  await page.goto(S1);
  expect(await lastLinks()).toEqual(['Wróć do randki i oceń kandydata', 'Poproś, żeby powiedział, o co chodzi', 'Zobacz wersję poprawioną']);
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' })).toHaveAttribute('href', '/dates/08#werdykt-8a-1');
  await expect(page.getByRole('link', { name: 'Poproś, żeby powiedział, o co chodzi' })).toHaveAttribute('href', S2);
  await expect(page.locator('[data-demo-next-link] svg path')).toHaveAttribute('d', 'm21 21-4.3-4.3'); // magnifier: to a test stage
  await expect(page.getByRole('link', { name: 'Zobacz wersję poprawioną' })).toHaveAttribute('href', FIXED);

  await page.goto(S2);
  const s2Links = await page.evaluate(() => [...document.querySelectorAll('main a')].slice(-2).map((a) => a.textContent?.trim()));
  expect(s2Links).toEqual(['Wróć do randki i oceń kandydata', 'Daj mu jeszcze jedną szansę']);
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' })).toHaveAttribute('href', '/dates/08#werdykt-8a-2');
  await expect(page.getByRole('link', { name: 'Daj mu jeszcze jedną szansę' })).toHaveAttribute('href', FIXED);
  await expect(page.locator('[data-demo-next-link] svg path')).toHaveAttribute('d', 'm9 12 2 2 4-4'); // check mark: to the corrected stage
  await expect(page.getByRole('link', { name: 'Zobacz wersję poprawioną' })).toHaveCount(0);

  await page.goto(FIXED);
  await expect(page.getByRole('link', { name: 'Zobacz wersję do testu' })).toHaveAttribute('href', S1);
  // D-105: the corrected stage rates too, to the card's first group (stage 1).
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' })).toHaveAttribute('href', '/dates/08#werdykt-8a-1');
  await expect(page.locator('[data-demo-next-link]')).toHaveCount(0);

  for (const path of [S1, S2, FIXED]) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Wróć do randki 8', exact: true })).toHaveAttribute('href', '/dates/08#test-8a');
  }
});

test('rating link of stage 2 lands on its own verdict group with focus', async ({ page }) => {
  await page.goto(S2);
  await page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' }).click();
  await expect(page.getByRole('group', { name: 'Twój werdykt: test 8A, Etap 2, Po prośbie' })).toBeFocused();
});

test('readings (D-068): one box per situation, screen readers that differ as lines with names only, NVDA, VoiceOver, TalkBack', async ({ page }) => {
  expect(await readingBoxes(page, S1)).toEqual([
    {
      "situation": "Po „Zapisz nas”",
      "text": "Nic nie jest ogłaszane. Fokus zostaje na przycisku."
    },
    {
      "situation": "Po powrocie do pola",
      "readers": [
        [
          "NVDA",
          "Twoje imię gwiazdka, pole edycji, wymagane"
        ],
        [
          "VoiceOver",
          "Twoje imię gwiazdka, wymagane, edycja tekstu"
        ],
        [
          "TalkBack",
          "Wymagany, Twoje imię gwiazdka, pole edycji"
        ]
      ],
      "after": "Nic nie wskazuje na błąd."
    }
  ]);
  expect(await readingBoxes(page, S2)).toEqual([
    {
      "situation": "Po „Zapisz nas” z nieprawidłowymi danymi",
      "text": "„Błąd: Nieprawidłowe dane. Popraw formularz.” Nie wiadomo, które pole ani co poprawić. Fokus zostaje na przycisku."
    }
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      "situation": "Po „Zapisz nas” z pustym formularzem",
      "text": "„Błąd: Popraw pola: Twoje imię, E-mail, Telefon.” Fokus zostaje na przycisku."
    },
    {
      "situation": "Po powrocie do pola „Twoje imię”",
      "readers": [
        [
          "NVDA",
          "Twoje imię gwiazdka, pole edycji, wymagane, nieprawidłowy wpis. Błąd: Wpisz swoje imię."
        ],
        [
          "VoiceOver",
          "Twoje imię gwiazdka. Błąd, wpisz swoje imię, wymagane, nieprawidłowe dane, edycja tekstu."
        ],
        [
          "TalkBack",
          "Błąd, nieprawidłowy wpis. Wymagany. Twoje imię gwiazdka, pole edycji. Błąd: wpisz swoje imię."
        ]
      ]
    },
    {
      "situation": "Po ponownym wysłaniu (imię i telefon uzupełnione, e-mail pusty)",
      "text": "„Błąd: Popraw pole: E-mail.” Fokus zostaje na przycisku."
    },
    {
      "situation": "Po powrocie do pola „E-mail”",
      "readers": [
        [
          "NVDA",
          "E-mail gwiazdka, pole edycji, wymagane, nieprawidłowy wpis. Błąd: Wpisz adres e-mail."
        ],
        [
          "VoiceOver",
          "E-mail gwiazdka. Błąd, wpisz adres e-mail, wymagane, nieprawidłowe dane, e-mail."
        ],
        [
          "TalkBack",
          "Błąd, nieprawidłowy wpis. Wymagany. E-mail gwiazdka, pole edycji. Błąd: wpisz adres e-mail."
        ]
      ]
    }
  ]);
  // Reader names in English are marked lang="en" (D-057).
  await page.goto(FIXED);
  await expect(page.locator('[data-reader-name] [lang="en"]').first()).toHaveText('VoiceOver');
});

test('„Co sprawdzić”: tools first, grayscale ways with links, the same list on every stage', async ({ page }) => {
  const steps = await stepsText(page, S1);
  const groups = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:'].map((g) => steps.indexOf(g));
  // D-067: in stages 1 and 2 focus stays on the button, so the steps do not assume it is on a field.
  expect(steps).toContain('Zanotuj, co słychać po wysłaniu i gdzie jest fokus. Potem przejdź do pola „Twoje imię” i zanotuj, czy wiesz, co poprawić.');
  expect(steps).toContain('Zanotuj, co słychać po wysłaniu i gdzie jest kursor VoiceOver. Potem przejdź do pola „Twoje imię” i zanotuj, czy wiesz, co poprawić.');
  expect(steps).not.toContain('na polu, na którym jest');
  expect(groups.every((at, i) => at >= 0 && (i === 0 || at > groups[i - 1]))).toBe(true);
  expect(await stepsText(page, S2)).toBe(steps);
  expect(await stepsText(page, FIXED)).toBe(steps);

  await page.goto(S1);
  const details = page.locator('details').filter({ has: page.locator('summary', { hasText: 'Co sprawdzić' }) });
  // Already open: the state is shared by all stages of the test (D-104).
  await expect(details).toHaveAttribute('open', '');
  for (const [name, href] of [
    ['Instrukcja: Emulate vision deficiencies', 'https://developer.chrome.com/docs/devtools/rendering/apply-effects?hl=pl'],
    ['Windows: filtry kolorów', 'https://support.microsoft.com/pl-pl/accessibility/windows/use-color-filters-in-windows'],
    ['macOS: filtry kolorów', 'https://support.apple.com/pl-pl/guide/mac-help/mchl11ddd4b3/mac'],
    ['Pour', 'https://chromewebstore.google.com/detail/pour-accessibility-checke/cmebappepecpgihmahkfmaahmajglgch'],
    ['Android: korekcja kolorów, opcja Skala szarości', 'https://support.google.com/accessibility/android/answer/11183305?hl=pl'],
    ['iPhone: filtry kolorów', 'https://support.apple.com/pl-pl/guide/iphone/iph3e2e1fb0/ios'],
  ] as const) {
    // External links (D-049): new tab, name starts with the visible text.
    const link = details.getByRole('link', { name: `${name} (otwiera się w nowej karcie)`, exact: true });
    await expect(link).toHaveAttribute('href', href);
    await expect(link).toHaveAttribute('target', '_blank');
  }
  await expect(details.getByRole('link', { name: 'Narzędzia', exact: true })).toHaveAttribute('href', '/tools');
  await expect(details.locator('[lang="en"]', { hasText: 'Achromatopsia' })).toHaveCount(1);
  await expect(details.locator('[lang="en"]', { hasText: 'Pour' })).toHaveCount(1);
});

test('axe: no violations on any stage (the bugs are not machine-detectable)', async ({ page }) => {
  for (const path of [S1, S2, FIXED]) expect(await axeRuleIds(page, path), path).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [S1, S2, FIXED]);
});
