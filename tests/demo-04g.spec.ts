/**
 * Test 4G „Echo” (docs/scenarios/date-04.md, section 10).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes, expectSameLook } from './helpers/demo';

const TEST = '/demo/04/4g';
const FIXED = '/demo/04/4g-fixed';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, „E-mail” named by its label, saving as in 3.3`, async ({ page }) => {
    await expectFrame(page, path, `Test 4G: Echo · ${version} · Randka w ciemno z formularzem`, 'Twój profil', 'Randka 4');
    await expect(page.getByText('Pan Profil lubi, jak się go słucha.', { exact: true })).toBeVisible();
    await expect(page.locator('#email')).toHaveAccessibleName('E-mail');
    const button = page.getByRole('button', { name: 'Zapisz profil' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Pusto? Napisz choć kilka słów.');
    await page.locator('#imie').fill('Profil');
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Profil zapisany. Wygląda świetnie, przynajmniej na zdjęciu.');
    await expect(button).toBeFocused();
  });
}

test('test version: the bug (10.2): „E-mail” is described by its own label', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.locator('#email')).toHaveAttribute('aria-describedby', 'email-label');
  await expect(page.locator('#email')).toHaveAccessibleDescription('E-mail');
});

test('corrected version (10.3): no description', async ({ page }) => {
  await page.goto(FIXED);
  await expect(page.locator('#email')).not.toHaveAttribute('aria-describedby');
  await expect(page.locator('#email')).toHaveAccessibleDescription('');
});

test('only one bug: without the aria-describedby, the test page is the corrected page', async ({ page }) => {
  const test_ = await mainHtml(page, TEST, (main) => main.querySelector('#email')!.removeAttribute('aria-describedby'));
  expect(test_).toBe(await mainHtml(page, FIXED));
});

test('both versions look the same on screen (3.2)', async ({ page }) => {
  await expectSameLook(page, TEST, FIXED);
});

test('axe: nothing in either version', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings (PO tests, 2026-12-03, D-068): one line per screen reader; NVDA reads the label once in both versions', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      "situation": "Pole „E-mail”",
      "readers": [
        [
          "NVDA",
          "„E-mail, pole edycji”"
        ],
        [
          "VoiceOver",
          "„E-mail, e-mail, e-mail”"
        ],
        [
          "TalkBack",
          "„E-mail, pole edycji, e-mail”"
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
          "„E-mail, pole edycji”"
        ],
        [
          "VoiceOver",
          "„E-mail, e-mail”"
        ],
        [
          "TalkBack",
          "„E-mail, pole edycji”"
        ]
      ]
    }
  ]);
});

test('„Co sprawdzić”: tools first, then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  expect(steps).toContain('W DevTools porównaj „Nazwę” i „Opis” pola „E-mail”.');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 4, '4g', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
