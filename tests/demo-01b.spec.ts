/**
 * Test 1B „Placeholder znika” (docs/scenarios/date-01.md, section 5).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingsText, expectNarrowOk, expectDemoLinks } from './helpers/demo';

const TEST = '/demo/01/1b';
const FIXED = '/demo/01/1b-fixed';
const FIELDS = ['Twoje imię', 'Twój e-mail', 'Wiadomość'];

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, sending`, async ({ page }) => {
    await expectFrame(page, path, `Test 1B: Placeholder znika · ${version} · Randka w ciemno z formularzem`, 'Napisz do Pana Kontakta', 'Randka 1');
    await expect(page.getByText('Pan Kontakt przysłał kolegę, Placeholdera, żeby się za niego przedstawił.')).toBeVisible();
    // „placeholder” is a Polish word here, like e-mail (D-057): no lang="en".
    await expect(page.locator('main [lang="en"]', { hasText: /placeholder/i })).toHaveCount(0);
    const button = page.getByRole('button', { name: 'Wyślij wiadomość' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Wiadomość wysłana. Pan Kontakt odpisze… kiedyś.');
    await expect(button).toBeFocused();
  });
}

test('test version: the bug (5.2): only a placeholder with the label text, no label', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.locator('[data-demo-01-contact] label')).toHaveCount(0);
  for (const name of FIELDS) {
    // The browser uses the placeholder as the name, so a screen reader can "sound right" (5.5 note).
    const field = page.getByRole('textbox', { name, exact: true });
    await expect(field).toHaveAttribute('placeholder', name);
    for (const attr of ['aria-label', 'aria-labelledby', 'title']) await expect(field).not.toHaveAttribute(attr);
  }
  // Once filled in, nothing on screen says what the field is for.
  const first = page.getByRole('textbox', { name: 'Twoje imię', exact: true });
  await first.fill('Ola');
  await expect(page.locator('[data-demo-01-contact]')).not.toContainText('Twoje imię');
});

test('test version: the placeholder keeps the default colour (no extra styling)', async ({ page }) => {
  await page.goto(TEST);
  const colours = await page.evaluate(() => {
    const field = document.querySelector('#imie')!;
    return { placeholder: getComputedStyle(field, '::placeholder').color, text: getComputedStyle(field).color };
  });
  expect(colours.placeholder).not.toBe(colours.text);
});

test('corrected version (5.3): visible labels, no placeholders', async ({ page }) => {
  await page.goto(FIXED);
  for (const name of FIELDS) {
    const field = page.getByRole('textbox', { name, exact: true });
    await expect(field).not.toHaveAttribute('placeholder');
    await field.fill('x');
    await expect(page.locator('label', { hasText: name })).toBeVisible();
  }
});

test('only one bug: placeholders instead of labels is the only difference („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST, (main) => main.querySelectorAll('[placeholder]').forEach((f) => f.removeAttribute('placeholder')));
  const fixed = await mainHtml(page, FIXED, (main) => main.querySelectorAll('[data-demo-01-contact] label').forEach((l) => l.remove()));
  expect(fixed).toBe(test_);
});

test('axe: the scanner does not catch the test version (the lesson of 1B); the corrected version passes', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('date page: „Z życia audytora” box in „Werdykt swatki Ally” of 1B', async ({ page }) => {
  await page.goto('/dates/01');
  const details = page.locator('#ally-1b');
  await details.locator('summary').click();
  await expect(details.getByRole('heading', { name: 'Z życia audytora' })).toBeVisible();
});

test('readings: only this version', async ({ page }) => {
  const testReadings = await readingsText(page, TEST);
  // D-061: readings from the PO's tests; the „Wypełnione pole” row is gone (it described the screen).
  expect(testReadings).toContain('NVDA (Windows) i VoiceOver (macOS)');
  expect(testReadings).toContain('TalkBack (Android)');
  expect(testReadings).toContain('„Twoje imię, pole edycji, puste”');
  expect(testReadings).toContain('TalkBack');
  expect(testReadings).toContain('„Twoje imię, pole edycji, wykryto tekst Twoje imię”');
  expect(testReadings).not.toContain('Wypełnione pole');
  expect(testReadings).not.toContain('Puste pole');
  expect(testReadings).not.toContain('≈');
  const fixedReadings = await readingsText(page, FIXED);
  expect(fixedReadings).toContain('Puste pole');
  expect(fixedReadings).toContain('„Twoje imię, pole edycji”');
  expect(fixedReadings).not.toContain('TalkBack');
  expect(fixedReadings).not.toContain('Wypełnione pole');
});

test('„Co sprawdzić”: tools first (D-055), then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:', 'NVDA:', 'VoiceOver:', 'TalkBack:', 'Narzędzia:', 'kontrast', 'panel Accessibility']) {
    expect(steps).toContain(text);
  }
  // D-059: the scanner step as in 1A (the „?” button sits right after „skaner dostępności”).
  expect(steps).toMatch(/Uruchom skaner dostępności\s*\?\s*i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet\./);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link only on the test page', async ({ page }) => {
  await expectDemoLinks(page, 1, '1b', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
