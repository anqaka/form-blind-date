/**
 * Test 9A „Za słabe” (docs/scenarios/date-09.md, sections 3 and 4).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingBoxes, expectNarrowOk, expectDemoLinks } from './helpers/demo';
import { theField, send, expectError, expectSuccess, errorTexts } from './helpers/account';

const TEST = '/demo/09/9a';
const FIXED = '/demo/09/9a-fixed';
const BUTTON = 'Załóż konto';
// D-079: a general instruction, the same in both versions.
const HINT = 'Wprowadź silne hasło.';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, password field with its instruction`, async ({ page }) => {
    await expectFrame(page, path, `Test 9A: Za słabe · ${version} · Randka w ciemno z formularzem`, 'Załóż wspólne konto', 'Randka 9');
    await expect(page.getByText('Pani Hasło prosi o hasło do Waszego wspólnego kalendarza.', { exact: true })).toBeVisible();
    const field = page.getByLabel('Hasło do kalendarza');
    await expect(field).toHaveAttribute('type', 'password');
    await expect(field).toHaveAttribute('autocomplete', 'new-password');
    await expect(field).toHaveAccessibleDescription(HINT);
    await expect(field).not.toHaveAttribute('aria-invalid');
  });

  test(`${path}: „Pokaż hasło” shows the password and becomes „Ukryj hasło”, without aria-pressed (D-075)`, async ({ page }) => {
    await page.goto(path);
    const toggle = page.getByRole('button', { name: 'Pokaż hasło' });
    await expect(toggle).not.toHaveAttribute('aria-pressed');
    await toggle.click();
    await expect(theField(page)).toHaveAttribute('type', 'text');
    const hide = page.getByRole('button', { name: 'Ukryj hasło' });
    await expect(hide).toBeFocused();
    await expect(hide).not.toHaveAttribute('aria-pressed');
    await hide.click();
    await expect(theField(page)).toHaveAttribute('type', 'password');
    await expect(page.getByRole('button', { name: 'Pokaż hasło' })).toBeFocused();
  });

  test(`${path}: an empty field gets „Podaj hasło.”, not „nieprawidłowe” (3.4, D-075)`, async ({ page }) => {
    await page.goto(path);
    await page.getByRole('button', { name: BUTTON }).click();
    await expectError(page, 'Podaj hasło.');
    await expect(theField(page)).toHaveAccessibleDescription(`${HINT} Błąd: Podaj hasło.`);
    await send(page, BUTTON, '   ');
    await expectError(page, 'Podaj hasło.');
  });

  test(`${path}: a correct password is accepted; the error goes away while typing`, async ({ page }) => {
    await page.goto(path);
    await send(page, BUTTON, 'rower1');
    await theField(page).fill('Rowerek1');
    expect(await errorTexts(page)).toEqual([]);
    await expect(theField(page)).not.toHaveAttribute('aria-invalid');
    await expect(theField(page)).toHaveAccessibleDescription(HINT);
    await page.getByRole('button', { name: BUTTON }).click();
    await expectSuccess(page, BUTTON, 'Konto założone. Pani Hasło jest pod wrażeniem.');
  });
}

test('test version, the bug (4.2): always „Hasło jest zbyt słabe.”', async ({ page }) => {
  await page.goto(TEST);
  for (const value of ['rower', 'rower1', 'rowerowy', 'Rowerowy', 'rowerek1']) {
    await send(page, BUTTON, value);
    await expectError(page, 'Hasło jest zbyt słabe.');
  }
  await expect(theField(page)).toHaveAccessibleDescription(`${HINT} Błąd: Hasło jest zbyt słabe.`);
});

test('corrected version (4.3, D-081): the message always gives every requirement', async ({ page }) => {
  await page.goto(FIXED);
  const message = 'Hasło jest zbyt słabe. Hasło musi zawierać co najmniej 8 znaków, 1 cyfrę i jedną wielką literę.';
  for (const value of ['rower', 'rower1', 'Rower', 'Rower1', 'rowerowy', 'rowerek1', 'Rowerowy', 'Łódź']) {
    await send(page, BUTTON, value);
    await expectError(page, message);
  }
  await expect(theField(page)).toHaveAccessibleDescription(`${HINT} Błąd: ${message}`);
  await theField(page).fill('Rowerek1');
  expect(await errorTexts(page)).toEqual([]);
});

test('live error region (D-082): the same message is put in again after the button, but not while typing', async ({ page }) => {
  await page.goto(TEST);
  await send(page, BUTTON, 'rower1');
  await expectError(page, 'Hasło jest zbyt słabe.');
  const changes = () =>
    page.evaluate(() => {
      const region = document.querySelector('[data-demo-09-form] [data-error]')!;
      const w = window as unknown as { __changes: number };
      w.__changes = 0;
      new MutationObserver(() => w.__changes++).observe(region, { childList: true, subtree: true });
    });
  await changes();
  await theField(page).pressSequentially('ab');
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => (window as unknown as { __changes: number }).__changes)).toBe(0);
  await page.getByRole('button', { name: BUTTON }).click();
  await expectError(page, 'Hasło jest zbyt słabe.');
  expect(await page.evaluate(() => (window as unknown as { __changes: number }).__changes)).toBeGreaterThan(0);
});

test('typing pause (D-087): a changed message waits about 1 s after the last key; going away is at once', async ({ page }) => {
  await page.goto(TEST);
  await page.getByRole('button', { name: BUTTON }).click();
  await expectError(page, 'Podaj hasło.');
  await theField(page).pressSequentially('ro');
  await page.waitForTimeout(400);
  expect(await errorTexts(page)).toEqual(['Podaj hasło.']);
  await expect.poll(() => errorTexts(page)).toEqual(['Hasło jest zbyt słabe.']);
  await theField(page).fill('');
  await page.waitForTimeout(400);
  expect(await errorTexts(page)).toEqual(['Hasło jest zbyt słabe.']);
  await expect.poll(() => errorTexts(page)).toEqual(['Podaj hasło.']);
  // A correct value: the error goes away without waiting.
  await theField(page).fill('Rowerek1');
  expect(await errorTexts(page)).toEqual([]);
});

test('only one bug: the pages are the same until the first error („Zasady dem” 1 and 2)', async ({ page }) => {
  expect(await mainHtml(page, FIXED)).toBe(await mainHtml(page, TEST));
});

test('readings (D-068, D-079): one box per situation, NVDA, VoiceOver and TalkBack in separate lines', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Po wpisaniu wartości „rower1” i wysłaniu formularza',
      text: '„Błąd: Hasło jest zbyt słabe.” Fokus zostaje na przycisku.',
    },
    {
      situation: 'Po powrocie do pola',
      readers: [
        ['NVDA', '„Hasło do kalendarza. Pole edycji zabezpieczone. Nieprawidłowy wpis. Wprowadź silne hasło. Błąd, hasło jest zbyt słabe.”'],
        ['VoiceOver', '„Hasło do kalendarza. Wprowadź silne hasło. Błąd, hasło jest zbyt słabe, nieprawidłowe dane, bezpieczne pole tekstowe”'],
        ['TalkBack', '„Błąd, nieprawidłowy wpis. hasło 6 znaków. Hasło do kalendarza, pole edycji. Wprowadź silne hasło. Błąd: hasło jest zbyt słabe.”'],
      ],
      after: 'Ani instrukcja, ani komunikat nie mówią, jakie wymagania musi spełnić hasło.',
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Po wpisaniu wartości „rower1” i wysłaniu formularza',
      text: '„Błąd: Hasło jest zbyt słabe. Hasło musi zawierać co najmniej 8 znaków, 1 cyfrę i jedną wielką literę.” Fokus zostaje na przycisku.',
    },
    {
      situation: 'Po powrocie do pola',
      readers: [
        ['NVDA', '„Hasło do kalendarza. Pole edycji zabezpieczone. Nieprawidłowy wpis. Wprowadź silne hasło. Błąd, hasło jest zbyt słabe. Hasło musi zawierać co najmniej 8 znaków, 1 cyfrę i jedną wielką literę.”'],
        ['VoiceOver', '„Hasło do kalendarza. Wprowadź silne hasło. Błąd, hasło jest zbyt słabe. Hasło musi zawierać co najmniej 8 znaków, 1 cyfrę i jedną wielką literę, nieprawidłowe dane, bezpieczne pole tekstowe”'],
        ['TalkBack', '„Błąd, nieprawidłowy wpis. hasło 6 znaków. Hasło do kalendarza, pole edycji. Wprowadź silne hasło. Błąd: hasło jest zbyt słabe. Hasło musi zawierać co najmniej 8 znaków, 1 cyfrę i jedną wielką literę.”'],
      ],
    },
  ]);
});

test('„Co sprawdzić”: three groups, the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:']) expect(steps).toContain(text);
  expect(steps).toContain('Popraw hasło na podstawie komunikatu. Ile prób było potrzebnych?');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 9, '9a', 'kandydatkę');
});

test('axe: no violations on either page', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
