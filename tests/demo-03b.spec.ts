/**
 * Test 3B „Imię i… imię” (docs/scenarios/date-03.md, section 5).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes } from './helpers/demo';

const TEST = '/demo/03/3b';
const FIXED = '/demo/03/3b-fixed';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, two text fields, „Ankieta wysłana…” and the empty-form message`, async ({ page }) => {
    await expectFrame(page, path, `Test 3B: Imię i… imię · ${version} · Randka w ciemno z formularzem`, 'Kto był na randce?', 'Randka 3');
    await expect(page.getByText('Pan Ankieta chce wiedzieć, kto był na randce i kto Was umówił.', { exact: true })).toBeVisible();
    await expect(page.locator('main form').getByRole('textbox')).toHaveCount(2);
    await expect(page.locator('#imie')).toHaveAttribute('autocomplete', 'given-name');
    const button = page.getByRole('button', { name: 'Wyślij ankietę' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Pusto? Napisz choć kilka słów.');
    await page.locator('#imie-swatki').fill('Ally');
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Ankieta wysłana. Pan Ankieta dziękuje i już szykuje kolejną.');
    await expect(button).toBeFocused();
  });
}

test('test version: the bug (5.2): both fields are called „Imię”', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.locator('#imie')).toHaveAccessibleName('Imię');
  await expect(page.locator('#imie-swatki')).toHaveAccessibleName('Imię');
});

test('corrected version (5.3): „Twoje imię” and „Imię osoby, która Was umówiła”', async ({ page }) => {
  await page.goto(FIXED);
  await expect(page.locator('#imie')).toHaveAccessibleName('Twoje imię');
  await expect(page.locator('#imie-swatki')).toHaveAccessibleName('Imię osoby, która Was umówiła');
});

test('only one bug: with the test labels, the corrected page is the test page („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) => main.querySelectorAll('form label span').forEach((s) => (s.textContent = 'Imię')));
  expect(fixed).toBe(test_);
});

test('axe: no rule catches two identical labels; the corrected version passes', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings (D-068): one box, NVDA and VoiceOver together on the list of form fields, then TalkBack', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Pola formularza',
      readers: [
        ['NVDA i VoiceOver, na liście pól formularza', '„Imię, pole edycji”, „Imię, pole edycji”'],
        ['TalkBack', '„Imię, pole edycji” dwa razy'],
      ],
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Pola formularza',
      readers: [
        ['NVDA i VoiceOver, na liście pól formularza', '„Twoje imię, pole edycji”, „Imię osoby, która Was umówiła, pole edycji”'],
        ['TalkBack', '„Twoje imię, pole edycji”, potem „Imię osoby, która Was umówiła, pole edycji”'],
      ],
    },
  ]);
});

test('„Co sprawdzić”: mouse, keyboard, screen reader (no tools); the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  expect(steps).not.toContain('Narzędzia:');
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:', 'NVDA + F7', 'VO + U']) expect(steps).toContain(text);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link only on the test page', async ({ page }) => {
  await expectDemoLinks(page, 3, '3b', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
