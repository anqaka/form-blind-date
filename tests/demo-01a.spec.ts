/**
 * Test 1A „Jak masz na imię?” (docs/scenarios/date-01.md, section 4).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingsText, expectNarrowOk, expectDemoLinks } from './helpers/demo';

const TEST = '/demo/01/1a';
const FIXED = '/demo/01/1a-fixed';
const FIELDS = ['Twoje imię', 'Twój e-mail', 'Wiadomość'];

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, button, empty status region`, async ({ page }) => {
    await expectFrame(page, path, `Test 1A: Jak masz na imię? · ${version} · Randka w ciemno z formularzem`, 'Napisz do Pana Kontakta', 'Randka 1');
    await expect(page.getByText('Pan Kontakt prosi o wiadomość.', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Wyślij wiadomość' })).toBeVisible();
    await expect(page.getByRole('status')).toBeEmpty();
  });

  test(`${path}: sending with something typed says „Wiadomość wysłana…”, focus stays on the button`, async ({ page }) => {
    await page.goto(path);
    const button = page.getByRole('button', { name: 'Wyślij wiadomość' });
    await page.locator('#wiadomosc').fill('Cześć!');
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Wiadomość wysłana. Pan Kontakt odpisze… kiedyś.');
    await expect(button).toBeFocused();
    expect(page.url()).not.toContain('?');
  });

  test(`${path}: an empty form (4.1) says „Pusto? Napisz choć kilka słów.” (spaces count as empty), focus stays on the button`, async ({ page }) => {
    await page.goto(path);
    await page.locator('#imie').fill('   ');
    const button = page.getByRole('button', { name: 'Wyślij wiadomość' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Pusto? Napisz choć kilka słów.');
    await expect(button).toBeFocused();
    await expect(page.locator('[required]')).toHaveCount(0);
  });
}

test('test version: the bug (4.2): three fields without any name', async ({ page }) => {
  await page.goto(TEST);
  const controls = page.locator('[data-demo-01-contact] input, [data-demo-01-contact] textarea');
  await expect(controls).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    const control = controls.nth(i);
    await expect(control).toHaveAccessibleName('');
    for (const attr of ['aria-label', 'aria-labelledby', 'title', 'placeholder']) await expect(control).not.toHaveAttribute(attr);
  }
  await expect(page.locator('[data-demo-01-contact] label')).toHaveCount(0);
});

test('corrected version (4.3): visible labels above the fields, linked with for', async ({ page }) => {
  await page.goto(FIXED);
  for (const name of FIELDS) {
    const field = page.getByRole('textbox', { name, exact: true });
    await expect(field).toBeVisible();
    await expect(page.locator('label', { hasText: name })).toBeVisible();
  }
});

test('only one bug: without the labels, the corrected page is the test page („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) => main.querySelectorAll('[data-demo-01-contact] label').forEach((l) => l.remove()));
  expect(fixed).toBe(test_);
});

test('axe: the test version fails only on labels, the corrected version passes', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual(['label']);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings: only this version, only what the screen reader says (no tool results, D-055)', async ({ page }) => {
  const testReadings = await readingsText(page, TEST);
  // D-063: one row per screen reader, the PO's readings word for word.
  expect(testReadings).toContain('NVDA (Windows)');
  expect(testReadings).toContain('„Pole edycji, pusta” dwa razy, potem „Pole edycji wielowierszowe, pusta”');
  expect(testReadings).toContain('VoiceOver (macOS)');
  expect(testReadings).toContain('„Edycja tekstu, puste”, „email, puste”, „Obszar wprowadzania tekstu, puste”');
  expect(testReadings).toContain('TalkBack (Android)');
  expect(testReadings).toContain('„Pole edycji” trzy razy');
  expect(testReadings).not.toContain('Przejście przez pola');
  expect(testReadings).not.toContain('≈');
  expect(testReadings).not.toContain('Narzędzia');
  expect(testReadings).not.toContain('Skaner');
  expect(testReadings).toContain('Przybliżony odczyt. Służy jako informacja dla osób, które nie korzystają z czytnika ekranu na co dzień, a nie jako dokumentacja poszczególnych czytników. Może się różnić w zależności od czytnika, przeglądarki i systemu.');
  expect(testReadings).not.toContain('„Twoje imię, pole edycji”');
  const fixedReadings = await readingsText(page, FIXED);
  expect(fixedReadings).toContain('„Twoje imię, pole edycji”, „Twój e-mail, pole edycji”, „Wiadomość, pole edycji, wielowierszowe”');
  expect(fixedReadings).not.toContain('≈');
  expect(fixedReadings).not.toContain('Skaner');
  expect(fixedReadings).not.toContain('NVDA (Windows)');
});

test('„Co sprawdzić”: tools first (D-055), then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:', 'NVDA:', 'VoiceOver:', 'TalkBack:', 'Narzędzia:', 'panel Accessibility']) {
    expect(steps).toContain(text);
  }
  // The „?” button of the tooltip (D-055) sits right after „skaner dostępności”.
  expect(steps).toMatch(/Uruchom skaner dostępności\s*\?\s*i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet\./);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link only on the test page', async ({ page }) => {
  await expectDemoLinks(page, 1, '1a', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
