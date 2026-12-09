/**
 * Test 1E „Tajemnicze gwiazdki” (docs/scenarios/date-01.md, section 8).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingsText, expectNarrowOk, expectDemoLinks } from './helpers/demo';

const TEST = '/demo/01/1e';
const FIXED = '/demo/01/1e-fixed';
const NOTE = '* oznacza pole obowiązkowe';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame; „Twoje imię *” and „Twój e-mail *” required, „Wiadomość” optional`, async ({ page }) => {
    await expectFrame(page, path, `Test 1E: Tajemnicze gwiazdki · ${version} · Randka w ciemno z formularzem`, 'Napisz do Pana Kontakta', 'Randka 1');
    await expect(page.getByText('Pan Kontakt wszędzie stawia gwiazdki. Ciekawe, co znaczą.')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Twoje imię *', exact: true })).toHaveAttribute('required', '');
    await expect(page.getByRole('textbox', { name: 'Twój e-mail *', exact: true })).toHaveAttribute('required', '');
    await expect(page.getByRole('textbox', { name: 'Wiadomość', exact: true })).not.toHaveAttribute('required');
  });

  test(`${path}: native validation stops an empty form; a filled one is „wysłana”`, async ({ page }) => {
    await page.goto(path);
    const button = page.getByRole('button', { name: 'Wyślij wiadomość' });
    await button.click();
    await expect(page.getByRole('status')).toBeEmpty();
    await expect(page.getByRole('textbox', { name: 'Twoje imię *' })).toBeFocused();
    await page.getByRole('textbox', { name: 'Twoje imię *' }).fill('Ola');
    await page.getByRole('textbox', { name: 'Twój e-mail *' }).fill('ola@example.com');
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Wiadomość wysłana. Pan Kontakt odpisze… kiedyś.');
    await expect(button).toBeFocused();
  });
}

test('test version: the bug (8.2): no explanation of the asterisk', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.locator('main')).not.toContainText(NOTE);
  await expect(page.locator('main')).not.toContainText('obowiązkowe');
});

test('corrected version (8.3): the explanation comes before the first field, in reading order', async ({ page }) => {
  await page.goto(FIXED);
  const note = page.getByText(NOTE, { exact: true });
  await expect(note).toBeVisible();
  const before = await page.evaluate(() => {
    const note = document.querySelector('[data-obligatory-note]')!;
    return Boolean(note.compareDocumentPosition(document.querySelector('#imie')!) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(before).toBe(true);
});

test('only one bug: the explanation is the only difference („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) => main.querySelector('[data-obligatory-note]')?.remove());
  expect(fixed).toBe(test_);
});

test('axe: the scanner does not catch a missing explanation; the corrected version passes', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings: only this version', async ({ page }) => {
  const testReadings = await readingsText(page, TEST);
  expect(testReadings).toContain('osoba patrząca nie dostaje wyjaśnienia gwiazdki');
  expect(testReadings).not.toContain('oznacza pole obowiązkowe');
  expect(testReadings).not.toContain('≈');
  // D-061: the corrected version's reading from the PO's tests.
  expect(await readingsText(page, FIXED)).toContain('„gwiazdka oznacza pole obowiązkowe”, potem „Twoje imię, gwiazdka, pole edycji, wymagane”');
});

test('„Co sprawdzić”: three groups, the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:']) expect(steps).toContain(text);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 1, '1e', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
