/**
 * Test 8C „Pamiętliwy” (docs/scenarios/date-08.md, section 6).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingsText, expectNarrowOk, expectDemoLinks } from './helpers/demo';
import { field, submit, invalidFields, errorTexts, redFields, expectBaseErrors, expectSent, summaryText } from './helpers/dance';

const TEST = '/demo/08/8c';
const FIXED = '/demo/08/8c-fixed';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context; errors in words after „Zapisz nas”; a correct form is „Zapisani!”`, async ({ page }) => {
    await expectFrame(page, path, `Test 8C: Pamiętliwy · ${version} · Randka w ciemno z formularzem`, 'Zapisz nas na kurs tańca', 'Randka 8');
    await expect(page.getByText('Pan Rejestracja długo pamięta Ci błąd, nawet gdy już wszystko naprawisz.', { exact: true })).toBeVisible();
    await expectBaseErrors(page);
    await expectSent(page);
  });
}

test('test version, the bug (6): a corrected e-mail keeps its error until the next „Zapisz nas”', async ({ page }) => {
  await page.goto(TEST);
  await submit(page, { imie: 'Ola', email: 'ola', telefon: '600100200' });
  await field(page, 'E-mail *').fill('ola@example.com');
  expect(await invalidFields(page)).toEqual(['email']);
  expect(await redFields(page)).toEqual(['email']);
  expect(await errorTexts(page)).toEqual(['Adres e-mail musi zawierać znak @, np. ola@example.com.']);
  await expect(field(page, 'E-mail *')).toHaveAccessibleDescription('Błąd: Adres e-mail musi zawierać znak @, np. ola@example.com.');
  // The summary keeps it too.
  await page.waitForTimeout(1300);
  expect(await summaryText(page)).toBe('Popraw pole: E-mail.');
  await submit(page);
  expect(await invalidFields(page)).toEqual([]);
});

test('corrected version (3.5, point 2): a corrected e-mail loses its error at once', async ({ page }) => {
  await page.goto(FIXED);
  await submit(page, { imie: 'Ola', email: 'ola', telefon: '600100200' });
  await field(page, 'E-mail *').fill('ola@example.com');
  expect(await invalidFields(page)).toEqual([]);
  expect(await errorTexts(page)).toEqual([]);
  expect(await summaryText(page)).toBe('');
  await expect(field(page, 'E-mail *')).toHaveAccessibleDescription('');
});

test('only one bug: the pages are the same until you correct a value („Zasady dem” 1 and 2)', async ({ page }) => {
  const normalize = (main: HTMLElement) => main.querySelector('[data-mode]')?.removeAttribute('data-mode');
  expect(await mainHtml(page, FIXED, normalize)).toBe(await mainHtml(page, TEST, normalize));
});

test('readings: only this version (PO tests, D-063); the address is plain text, not a link', async ({ page }) => {
  const t = await readingsText(page, TEST);
  expect(t).toContain('Błąd: Adres e-mail musi zawierać znak @…”, mimo że adres jest już poprawny.');
  expect(t).not.toContain('błąd się nie wyświetla');
  const f = await readingsText(page, FIXED);
  expect(f).toContain('„E-mail gwiazdka, pole edycji, wymagane, ola@example.com”. Gdy wartość jest poprawna, błąd się nie wyświetla.');
  expect(f).not.toContain('mimo że');
  await expect(page.locator('[data-demo-readings] a')).toHaveCount(0);
});

test('„Co sprawdzić”: three groups, the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:']) expect(steps).toContain(text);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 8, '8c', 'kandydata');
});

test('axe: no violations on either page (the bug is not machine-detectable)', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
