/**
 * Test 8B „Zapominalski” (docs/scenarios/date-08.md, section 5).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingsText, expectNarrowOk, expectDemoLinks } from './helpers/demo';
import { field, submit, invalidFields, errorTexts, redFields, expectBaseErrors, expectSent, summaryText } from './helpers/dance';

const TEST = '/demo/08/8b';
const FIXED = '/demo/08/8b-fixed';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context; errors in words after „Zapisz nas”; a correct form is „Zapisani!”`, async ({ page }) => {
    await expectFrame(page, path, `Test 8B: Zapominalski · ${version} · Randka w ciemno z formularzem`, 'Zapisz nas na kurs tańca', 'Randka 8');
    await expect(page.getByText('Pan Rejestracja zapomina o problemie, gdy tylko odwrócisz wzrok.', { exact: true })).toBeVisible();
    await expectBaseErrors(page);
    await expectSent(page);
  });
}

test('test version, the bug (5): leaving a wrong field removes its error, although the value is still wrong', async ({ page }) => {
  await page.goto(TEST);
  await submit(page);
  await expect.poll(() => summaryText(page)).toBe('Popraw pola: Twoje imię, E-mail, Telefon.');
  // Focus stays on the button (D-082): the tester goes to the field first.
  await field(page, 'Twoje imię *').focus();
  await page.keyboard.press('Tab');
  expect(await invalidFields(page)).toEqual(['email', 'telefon']);
  expect(await redFields(page)).toEqual(['email', 'telefon']);
  expect(await errorTexts(page)).toEqual(['Wpisz adres e-mail.', 'Wpisz numer telefonu.']);
  // The summary lists the fields that show an error, so it forgets „Twoje imię” too.
  await expect.poll(() => summaryText(page)).toBe('Popraw pola: E-mail, Telefon.');
  await page.keyboard.press('Shift+Tab');
  await expect(field(page, 'Twoje imię *')).toHaveAccessibleDescription('');
  await expect(field(page, 'Twoje imię *')).not.toHaveAttribute('aria-invalid');
});

test('corrected version (3.5, point 3): leaving a wrong field keeps its error', async ({ page }) => {
  await page.goto(FIXED);
  await submit(page);
  await field(page, 'Twoje imię *').focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  expect(await invalidFields(page)).toEqual(['imie', 'email', 'telefon']);
  await expect(field(page, 'Twoje imię *')).toHaveAccessibleDescription('Błąd: Wpisz swoje imię.');
});

test('only one bug: the pages are the same until you leave a field („Zasady dem” 1 and 2)', async ({ page }) => {
  const normalize = (main: HTMLElement) => main.querySelector('[data-mode]')?.removeAttribute('data-mode');
  expect(await mainHtml(page, FIXED, normalize)).toBe(await mainHtml(page, TEST, normalize));
});

test('readings: only this version (PO tests, D-063)', async ({ page }) => {
  const t = await readingsText(page, TEST);
  expect(t).toContain('Po wyjściu z pola i powrocie');
  expect(t).toContain('Błąd przy polu znika. Po powrocie: „Twoje imię gwiazdka, pole edycji, wymagane”. Brak informacji o błędzie, mimo że wartość nie została poprawiona.');
  expect(t).not.toContain('Błąd zostaje');
  const f = await readingsText(page, FIXED);
  expect(f).toContain('Błąd zostaje. Po powrocie do pola: „…nieprawidłowy wpis. Błąd: Wpisz swoje imię.” Komunikat znika dopiero wtedy, gdy w polu jest poprawna wartość.');
  expect(f).not.toContain('Błąd przy polu znika');
});

test('„Co sprawdzić”: three groups, the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:']) expect(steps).toContain(text);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 8, '8b', 'kandydata');
});

test('axe: no violations on either page (the bug is not machine-detectable)', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
