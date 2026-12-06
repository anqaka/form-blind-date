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

test('corrected version (4.3): the message lists what is missing, in order, with „i” before the last', async ({ page }) => {
  await page.goto(FIXED);
  for (const [value, missing] of [
    ['rower', 'co najmniej 8 znaków, cyfry i wielkiej litery'],
    ['rower1', 'co najmniej 8 znaków i wielkiej litery'],
    ['Rower', 'co najmniej 8 znaków i cyfry'],
    ['Rower1', 'co najmniej 8 znaków'],
    ['rowerowy', 'cyfry i wielkiej litery'],
    ['rowerek1', 'wielkiej litery'],
    ['Rowerowy', 'cyfry'],
    ['Łódź', 'co najmniej 8 znaków i cyfry'],
  ] as const) {
    await send(page, BUTTON, value);
    await expectError(page, `Hasło jest zbyt słabe. Brakuje: ${missing}.`);
  }
  await send(page, BUTTON, 'rower1');
  await expect(theField(page)).toHaveAccessibleDescription(`${HINT} Błąd: Hasło jest zbyt słabe. Brakuje: co najmniej 8 znaków i wielkiej litery.`);
  // While typing (3.2, point 3) the list follows the value.
  await theField(page).fill('rowerek1');
  expect(await errorTexts(page)).toEqual(['Hasło jest zbyt słabe. Brakuje: wielkiej litery.']);
});

test('only one bug: the pages are the same until the first error („Zasady dem” 1 and 2)', async ({ page }) => {
  expect(await mainHtml(page, FIXED)).toBe(await mainHtml(page, TEST));
});

test('readings (D-068, D-079): one box per situation, NVDA, VoiceOver and TalkBack in separate lines', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Po wysłaniu »rower1«',
      readers: [
        ['NVDA', '„Hasło do kalendarza, pole edycji chronione, nieprawidłowy wpis. Wprowadź silne hasło. Błąd: Hasło jest zbyt słabe.”'],
        ['VoiceOver', '„Hasło do kalendarza. Wprowadź silne hasło. Błąd, hasło jest zbyt słabe, nieprawidłowe dane, pole edycji chronione.”'],
        ['TalkBack', '„Błąd, nieprawidłowy wpis. Hasło do kalendarza, pole edycji chronione. Wprowadź silne hasło. Błąd: hasło jest zbyt słabe.”'],
      ],
      after: 'Ani instrukcja, ani komunikat nie mówią, czego brakuje.',
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Po wysłaniu »rower1«',
      readers: [
        ['NVDA', '„Hasło do kalendarza, pole edycji chronione, nieprawidłowy wpis. Wprowadź silne hasło. Błąd: Hasło jest zbyt słabe. Brakuje: co najmniej 8 znaków i wielkiej litery.”'],
        ['VoiceOver', '„Hasło do kalendarza. Wprowadź silne hasło. Błąd, hasło jest zbyt słabe. Brakuje: co najmniej 8 znaków i wielkiej litery, nieprawidłowe dane, pole edycji chronione.”'],
        ['TalkBack', '„Błąd, nieprawidłowy wpis. Hasło do kalendarza, pole edycji chronione. Wprowadź silne hasło. Błąd: hasło jest zbyt słabe. Brakuje: co najmniej 8 znaków i wielkiej litery.”'],
      ],
    },
  ]);
});

test('„Co sprawdzić”: three groups, the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:', 'NVDA:', 'VoiceOver:', 'TalkBack:']) expect(steps).toContain(text);
  expect(steps).toContain('Popraw hasło na podstawie komunikatu. Ile prób było potrzebnych?');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link only on the test page', async ({ page }) => {
  await expectDemoLinks(page, 9, '9a', 'kandydatkę');
});

test('axe: no violations on either page', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
