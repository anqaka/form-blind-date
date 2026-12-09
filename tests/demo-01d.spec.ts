/**
 * Test 1D „To kiedy?” (docs/scenarios/date-01.md, section 7).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingsText, expectNarrowOk, expectDemoLinks } from './helpers/demo';

const TEST = '/demo/01/1d';
const FIXED = '/demo/01/1d-fixed';
const OPTIONS = ['Rano', 'Po południu', 'Wieczorem'];

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, three labelled options, „Zapisano: Po południu”`, async ({ page }) => {
    await expectFrame(page, path, `Test 1D: „To kiedy?” · ${version} · Randka w ciemno z formularzem`, 'Umówmy się', 'Randka 1');
    await expect(page.getByText('Pan Kontakt rzuca: „To kiedy?”.', { exact: true })).toBeVisible();
    for (const name of OPTIONS) await expect(page.getByRole('radio', { name, exact: true })).toBeVisible();
    await expect(page.getByRole('status')).toBeEmpty();
    const button = page.getByRole('button', { name: 'Zapisz' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Najpierw wybierz opcję.');
    await page.getByRole('radio', { name: 'Po południu' }).check();
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Zapisano: Po południu');
    await expect(button).toBeFocused();
  });
}

test('test version: the bug (7.2): no question, no fieldset, no group name', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.locator('[data-demo-01-choice] fieldset, [data-demo-01-choice] legend, [data-demo-01-choice] [role="group"], [data-demo-01-choice] [role="radiogroup"]')).toHaveCount(0);
  await expect(page.locator('[data-demo-01-choice]').getByRole('group')).toHaveCount(0);
  await expect(page.locator('[data-demo-01-choice]')).not.toContainText('Kiedy możemy się spotkać?');
});

test('corrected version (7.3): fieldset with the visible legend „Kiedy możemy się spotkać?”', async ({ page }) => {
  await page.goto(FIXED);
  const group = page.getByRole('group', { name: 'Kiedy możemy się spotkać?' });
  await expect(group.getByRole('radio')).toHaveCount(3);
  await expect(page.locator('legend')).toBeVisible();
});

test('only one bug: the group with its question is the only difference („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) =>
    main.querySelectorAll('[data-demo-01-choice] fieldset').forEach((fieldset) => {
      fieldset.querySelector('legend')?.remove();
      const div = document.createElement('div');
      for (const attr of fieldset.attributes) div.setAttribute(attr.name, attr.value);
      div.append(...fieldset.childNodes);
      fieldset.replaceWith(div);
    }),
  );
  expect(fixed).toBe(test_);
});

test('axe: the scanner does not catch a group without a name; the corrected version passes', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings: only this version', async ({ page }) => {
  const testReadings = await readingsText(page, TEST);
  expect(testReadings).toContain('Bez nazwy grupy');
  expect(testReadings).not.toContain('≈');
  expect(testReadings).not.toContain('Kiedy możemy się spotkać?, grupa');
  expect(await readingsText(page, FIXED)).toContain('Kiedy możemy się spotkać?, grupa. Rano');
});

test('„Co sprawdzić”: tools first (D-059), then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  for (const text of ['W DevTools (panel Accessibility) sprawdź nazwę grupy opcji.']) expect(steps).toContain(text);
  expect(steps).toMatch(/Uruchom skaner dostępności\s*\?\s*i sprawdź, czy zgłasza błędy dotyczące grupy opcji\./);
  expect(steps).not.toContain('Kiedy możemy się spotkać?');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 1, '1d', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
