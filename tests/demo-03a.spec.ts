/**
 * Test 3A „Pole 1, Pole 2” (docs/scenarios/date-03.md, section 4).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes } from './helpers/demo';

const TEST = '/demo/03/3a';
const FIXED = '/demo/03/3a-fixed';
const SENT = 'Ankieta wysłana. Pan Ankieta dziękuje i już szykuje kolejną.';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, button, empty status region`, async ({ page }) => {
    await expectFrame(page, path, `Test 3A: Pole 1, Pole 2 · ${version} · Randka w ciemno z formularzem`, 'Jak było?', 'Randka 3');
    await expect(page.getByText('Pan Ankieta prosi o kilka słów po randce.', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Wyślij ankietę' })).toBeVisible();
    await expect(page.getByRole('status')).toBeEmpty();
  });

  test(`${path}: sending with something typed says „Ankieta wysłana…”, focus stays on the button`, async ({ page }) => {
    await page.goto(path);
    await page.locator('#brakowalo').fill('Do zobaczenia!');
    const button = page.getByRole('button', { name: 'Wyślij ankietę' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText(SENT);
    await expect(button).toBeFocused();
    expect(page.url()).not.toContain('?');
  });

  test(`${path}: an empty form says „Pusto? Napisz choć kilka słów.” (spaces count as empty), no validation`, async ({ page }) => {
    await page.goto(path);
    await page.locator('#podobalo').fill('   ');
    const button = page.getByRole('button', { name: 'Wyślij ankietę' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Pusto? Napisz choć kilka słów.');
    await expect(button).toBeFocused();
    await expect(page.locator('main [required], main [aria-invalid]')).toHaveCount(0);
  });
}

test('test version: the bug (4.2): labels „Pole 1”, „Pole 2”, „Wpisz tutaj”, linked with for', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.locator('#podobalo')).toHaveAccessibleName('Pole 1');
  await expect(page.locator('#poprawic')).toHaveAccessibleName('Pole 2');
  await expect(page.locator('#brakowalo')).toHaveAccessibleName('Wpisz tutaj');
  for (const id of ['podobalo', 'poprawic', 'brakowalo']) await expect(page.locator(`label[for="${id}"]`)).toBeVisible();
});

test('corrected version (4.3): descriptive labels', async ({ page }) => {
  await page.goto(FIXED);
  await expect(page.locator('#podobalo')).toHaveAccessibleName('Co najbardziej Ci się podobało?');
  await expect(page.locator('#poprawic')).toHaveAccessibleName('Co mogę poprawić następnym razem?');
  await expect(page.locator('#brakowalo')).toHaveAccessibleName('Czego Ci brakowało?');
});

test('only one bug: with the test labels, the corrected page is the test page („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) => {
    const labels: Record<string, string> = { podobalo: 'Pole 1', poprawic: 'Pole 2', brakowalo: 'Wpisz tutaj' };
    for (const [id, text] of Object.entries(labels)) main.querySelector(`label[for="${id}"] span`)!.textContent = text;
  });
  expect(fixed).toBe(test_);
});

test('axe: the scanner finds nothing in either version (the lesson of 3A)', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings from the PO tests (2026-12-03): one box, a line per screen reader', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Przejście przez pola',
      readers: [
        ['NVDA', '„Pole 1, pole edycji, wielowierszowe”, „Pole 2, pole edycji, wielowierszowe”, „Wpisz tutaj, pole edycji”'],
        ['VoiceOver', '„Pole 1, obszar wprowadzania tekstu”, „Pole 2, obszar wprowadzania tekstu”, „Wpisz tutaj, edycja tekstu”'],
        ['TalkBack', '„Pole 1, pole edycji”, „Pole 2, pole edycji”, „Wpisz tutaj, pole edycji”'],
      ],
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Przejście przez pola',
      readers: [
        ['NVDA', '„Co najbardziej Ci się podobało?, pole edycji, wielowierszowe”, „Co mogę poprawić następnym razem?, pole edycji, wielowierszowe”, „Czego Ci brakowało?, pole edycji”'],
        ['VoiceOver', '„Co najbardziej Ci się podobało?, obszar wprowadzania tekstu”, „Co mogę poprawić następnym razem?, obszar wprowadzania tekstu”, „Czego Ci brakowało?, edycja tekstu”'],
        ['TalkBack', '„Co najbardziej Ci się podobało?, pole edycji”, „Co mogę poprawić następnym razem?, pole edycji”, „Czego Ci brakowało?, pole edycji”'],
      ],
    },
  ]);
});

test('„Co sprawdzić”: tools first with the scanner (PO, 2026-12-03), then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  for (const text of ['Zanotuj, czy z samego odczytu wiadomo, co wpisać.']) expect(steps).toContain(text);
  expect(steps).toMatch(/Uruchom skaner dostępności\s*\?\s*i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet\./);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 3, '3a', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
