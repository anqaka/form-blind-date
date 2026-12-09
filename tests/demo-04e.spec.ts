/**
 * Test 4E „Gwiazdki dla ozdoby” (docs/scenarios/date-04.md, section 8).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes, expectSameLook } from './helpers/demo';

const TEST = '/demo/04/4e';
const FIXED = '/demo/04/4e-fixed';
const ERROR = 'To pole jest obowiązkowe.';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, note about the asterisk, asterisks on the obligatory fields`, async ({ page }) => {
    await expectFrame(page, path, `Test 4E: Gwiazdki dla ozdoby · ${version} · Randka w ciemno z formularzem`, 'Twój profil', 'Randka 4');
    await expect(page.getByText('Pan Profil zaznaczył, które pola są obowiązkowe.', { exact: true })).toBeVisible();
    await expect(page.getByText('* oznacza pole obowiązkowe', { exact: true })).toBeVisible();
    await expect(page.locator('#imie')).toHaveAccessibleName('Imię wyświetlane w profilu *');
    await expect(page.locator('#miasto')).toHaveAccessibleName('Miasto');
    await expect(page.locator('#email')).toHaveAccessibleName('E-mail *');
    await expect(page.locator('main [aria-invalid], main [required]')).toHaveCount(0);
    await expect(page.locator('form')).toHaveAttribute('novalidate', '');
  });

  test(`${path}: validation as in date 8 (8.1, D-085): errors under the empty obligatory fields, the summary under the button, focus stays on the button`, async ({ page }) => {
    await page.goto(path);
    const button = page.getByRole('button', { name: 'Zapisz profil' });
    const summary = page.locator('#form-error');
    const status = page.locator('[data-status]');
    const summaryText = () => page.evaluate(() => document.querySelector('#form-error [data-error-text]')?.lastChild?.textContent?.trim() ?? '');
    await page.locator('#miasto').fill('Kraków');
    await button.click();
    for (const id of ['imie', 'email']) {
      const field = page.locator(`#${id}`);
      await expect(field).toHaveAttribute('aria-invalid', 'true');
      await expect(field).toHaveAttribute('aria-describedby', `${id}-error`);
      await expect(field).toHaveAccessibleDescription(`Błąd: ${ERROR}`);
      await expect(page.locator(`#${id}-error`)).toBeVisible();
      await expect(page.locator(`#${id}-error`)).not.toHaveAttribute('role');
      await expect(page.locator(`#${id}-error svg`)).toHaveAttribute('aria-hidden', 'true');
    }
    await expect(page.locator('#miasto')).not.toHaveAttribute('aria-invalid');
    await expect(button).toBeFocused();
    await expect(status).toBeEmpty();
    await expect.poll(summaryText).toBe('Popraw pola: Imię wyświetlane w profilu, E-mail.');
    await expect(summary).toHaveAttribute('role', 'status');
    await expect(summary).toHaveAttribute('aria-atomic', 'true');
    await expect(summary).not.toHaveAttribute('aria-relevant');

    // The error goes away as soon as the field is not empty; the summary follows after a pause (D-087).
    await page.locator('#imie').fill('Profil');
    await expect(page.locator('#imie')).not.toHaveAttribute('aria-invalid');
    await expect(page.locator('#imie-error')).toHaveCount(0);
    await expect.poll(summaryText).toBe('Popraw pole: E-mail.');
    await button.click();
    await expect(button).toBeFocused();
    await expect.poll(summaryText).toBe('Popraw pole: E-mail.');

    // Nothing left: the summary goes away at once.
    await page.locator('#email').fill('profil@example.com');
    expect(await summaryText()).toBe('');
    await button.click();
    await expect(page.locator('main [aria-invalid]')).toHaveCount(0);
    await expect(status).toHaveText('Profil zapisany. Wygląda świetnie, przynajmniej na zdjęciu.');
    await expect(button).toBeFocused();
  });
}

test('test version: the bug (8.2): no required and no aria-required', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.locator('main [aria-required], main [required]')).toHaveCount(0);
});

test('corrected version (8.3): aria-required="true" on the obligatory fields only', async ({ page }) => {
  await page.goto(FIXED);
  await expect(page.locator('#imie')).toHaveAttribute('aria-required', 'true');
  await expect(page.locator('#email')).toHaveAttribute('aria-required', 'true');
  await expect(page.locator('#miasto')).not.toHaveAttribute('aria-required');
  await expect(page.locator('main [required]')).toHaveCount(0);
});

test('only one bug: without aria-required, the corrected page is the test page', async ({ page }) => {
  const fixed = await mainHtml(page, FIXED, (main) => main.querySelectorAll('[aria-required]').forEach((el) => el.removeAttribute('aria-required')));
  expect(fixed).toBe(await mainHtml(page, TEST));
});

test('both versions look the same on screen (3.2), also with the error messages', async ({ page }) => {
  await expectSameLook(page, TEST, FIXED);
  await expectSameLook(page, TEST, FIXED, (p) => p.getByRole('button', { name: 'Zapisz profil' }).click());
});

test('axe: nothing in either version, also with the error messages', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings (PO tests, 2026-12-03, D-068): one line per screen reader', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      "situation": "Pole „E-mail”",
      "readers": [
        [
          "NVDA",
          "„E-mail gwiazdka, pole edycji”"
        ],
        [
          "VoiceOver",
          "„E-mail gwiazdka, e-mail”"
        ],
        [
          "TalkBack",
          "„E-mail gwiazdka, pole edycji”"
        ]
      ]
    }
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      "situation": "Pole „E-mail”",
      "readers": [
        [
          "NVDA",
          "„E-mail gwiazdka, pole edycji, wymagane”"
        ],
        [
          "VoiceOver",
          "„E-mail gwiazdka, wymagane, e-mail”"
        ],
        [
          "TalkBack",
          "„Wymagany, E-mail gwiazdka, pole edycji”"
        ]
      ]
    }
  ]);
});

test('„Co sprawdzić”: tools first, then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  expect(steps).toContain('W DevTools sprawdź, czy pole ma właściwość „required”.');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 4, '4e', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
