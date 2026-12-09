/**
 * Test 4B „Przedstawia się jako input_23” (docs/scenarios/date-04.md, section 5).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes, expectSameLook } from './helpers/demo';

const TEST = '/demo/04/4b';
const FIXED = '/demo/04/4b-fixed';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, labels linked with for, saving as in 3.3`, async ({ page }) => {
    await expectFrame(page, path, `Test 4B: Przedstawia się jako input_23 · ${version} · Randka w ciemno z formularzem`, 'Twój profil', 'Randka 4');
    await expect(page.getByText('Pan Profil uzupełnia podstawowe dane.', { exact: true })).toBeVisible();
    await expect(page.locator('#imie')).toHaveAccessibleName('Imię wyświetlane w profilu');
    await expect(page.locator('#miasto')).toHaveAccessibleName('Miasto');
    const button = page.getByRole('button', { name: 'Zapisz profil' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Pusto? Napisz choć kilka słów.');
    await page.locator('#email').fill('profil@example.com');
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Profil zapisany. Wygląda świetnie, przynajmniej na zdjęciu.');
    await expect(button).toBeFocused();
  });
}

test('test version: the bug (5.2): „E-mail” is called „input_23” (aria-label), without lang="en"', async ({ page }) => {
  await page.goto(TEST);
  const email = page.locator('#email');
  await expect(email).toHaveAccessibleName('input_23');
  await expect(email).toHaveAttribute('aria-label', 'input_23');
  await expect(page.locator('label[for="email"]')).toHaveText('E-mail');
  await expect(page.locator('main [lang="en"]').filter({ hasText: 'input_23' })).toHaveCount(0);
});

test('corrected version (5.3): the name comes from the label', async ({ page }) => {
  await page.goto(FIXED);
  await expect(page.locator('#email')).toHaveAccessibleName('E-mail');
  await expect(page.locator('#email')).not.toHaveAttribute('aria-label');
});

test('only one bug: without the aria-label, the test page is the corrected page', async ({ page }) => {
  const test_ = await mainHtml(page, TEST, (main) => main.querySelector('#email')!.removeAttribute('aria-label'));
  expect(test_).toBe(await mainHtml(page, FIXED));
});

test('both versions look the same on screen (3.2)', async ({ page }) => {
  await expectSameLook(page, TEST, FIXED);
});

test('axe: the scanner finds nothing in either version (why „Co sprawdzić” has no scanner step)', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings (PO tests, 2026-12-03, D-068): NVDA and TalkBack together, VoiceOver apart', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      "situation": "Pole „E-mail”",
      "readers": [
        [
          "NVDA i TalkBack",
          "„input_23, pole edycji”"
        ],
        [
          "VoiceOver",
          "„input_23, e-mail”"
        ]
      ]
    }
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      "situation": "Pole „E-mail”",
      "readers": [
        [
          "NVDA i TalkBack",
          "„E-mail, pole edycji”"
        ],
        [
          "VoiceOver",
          "„E-mail, e-mail”"
        ]
      ]
    }
  ]);
});

test('„Co sprawdzić”: tools first (DevTools, voice control), no scanner step; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  expect(steps).toContain('spróbuj aktywować pole głosem: powiedz „kliknij E-mail” i zanotuj, co się stało.');
  expect(steps).not.toContain('skaner');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('Voice Access is marked as English (D-057)', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.locator('main [lang="en"]').filter({ hasText: 'Voice Access' })).toHaveCount(1);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 4, '4b', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
