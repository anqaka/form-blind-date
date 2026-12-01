/**
 * Test 2A „Podaj mi datę” (docs/scenarios/date-02.md, section 4).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingsText, expectNarrowOk, expectDemoLinks } from './helpers/demo';

const TEST = '/demo/02/2a';
const FIXED = '/demo/02/2a-fixed';
const HINT = 'Format: DD.MM.RRRR, np. 12.12.2026';
const ERROR = 'Wpisz datę w formacie DD.MM.RRRR, np. 12.12.2026.';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, the field`, async ({ page }) => {
    await expectFrame(page, path, `Test 2A: Podaj mi datę · ${version} · Randka w ciemno z formularzem`, 'Zarezerwuj nam stolik', 'Randka 2');
    await expect(page.getByText('Pani Rezerwacja pyta o datę randki.')).toBeVisible();
    const field = page.getByRole('textbox', { name: 'Data rezerwacji', exact: true });
    await expect(field).toHaveAttribute('type', 'text');
    await expect(field).toHaveAttribute('inputmode', 'text');
  });

  test(`${path}: validation identical in both versions (4.6), focus stays on the button`, async ({ page }) => {
    await page.goto(path);
    const field = page.getByRole('textbox', { name: 'Data rezerwacji', exact: true });
    const button = page.getByRole('button', { name: 'Zarezerwuj' });
    const status = page.getByRole('status');

    await field.fill('27 listopada');
    await button.click();
    await expect(status).toHaveText(ERROR);
    await expect(button).toBeFocused();
    await expect(page.locator('#data-rezerwacji-blad')).toBeVisible();
    await expect(field).toHaveAccessibleDescription(path === FIXED ? `${HINT} ${ERROR}` : ERROR);

    // Empty is wrong too.
    await field.fill('');
    await button.click();
    await expect(status).toHaveText(ERROR);

    await field.fill('12.12.2026');
    await button.click();
    await expect(status).toHaveText('Zarezerwowane: 12.12.2026');
    await expect(button).toBeFocused();
    await expect(page.locator('#data-rezerwacji-blad')).toBeHidden();
    await expect(field).toHaveAccessibleDescription(path === FIXED ? HINT : '');
  });
}

test('test version: the bug (4.1): no instruction, example or placeholder', async ({ page }) => {
  await page.goto(TEST);
  const field = page.getByRole('textbox', { name: 'Data rezerwacji', exact: true });
  for (const attr of ['placeholder', 'aria-describedby', 'title']) await expect(field).not.toHaveAttribute(attr);
  await expect(page.locator('main')).not.toContainText('DD.MM.RRRR');
});

test('corrected version (4.2): the instruction is visible before typing, between label and field, and linked', async ({ page }) => {
  await page.goto(FIXED);
  const field = page.getByRole('textbox', { name: 'Data rezerwacji', exact: true });
  const hint = page.getByText(HINT, { exact: true });
  await expect(hint).toBeVisible();
  await expect(field).toHaveAccessibleDescription(HINT);
  const [label, hintBox, fieldBox] = await Promise.all([page.locator('label[for="data-rezerwacji"]').boundingBox(), hint.boundingBox(), field.boundingBox()]);
  expect(label!.y).toBeLessThan(hintBox!.y);
  expect(hintBox!.y).toBeLessThan(fieldBox!.y);
  await field.fill('1');
  await expect(hint).toBeVisible();
});

test('only one bug: the instruction is the only difference („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) => {
    main.querySelectorAll('[data-hint]').forEach((el) => el.remove());
    main.querySelectorAll('[aria-describedby]').forEach((el) => el.removeAttribute('aria-describedby'));
  });
  expect(fixed).toBe(test_);
});

test('axe: the scanner does not catch the test version; the corrected version passes', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings: only this version', async ({ page }) => {
  const testReadings = await readingsText(page, TEST);
  expect(testReadings).toContain('Format poznajesz dopiero z komunikatu błędu');
  expect(testReadings).not.toContain('12.12.2026');
  const fixedReadings = await readingsText(page, FIXED);
  expect(fixedReadings).toContain('Format: DD.MM.RRRR, np. 12.12.2026');
  expect(fixedReadings).not.toContain('dopiero z komunikatu');
});

test('„Co sprawdzić”: mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  for (const text of ['NVDA:', 'VoiceOver:', 'TalkBack:']) expect(steps).toContain(text);
  expect(steps).not.toContain('Narzędzia:');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link only on the test page', async ({ page }) => {
  await expectDemoLinks(page, 2, '2a', 'kandydatkę');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
