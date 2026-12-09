/**
 * Test 4C „Podpowiedź z widzenia” (docs/scenarios/date-04.md, section 6).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes, expectSameLook } from './helpers/demo';

const TEST = '/demo/04/4c';
const FIXED = '/demo/04/4c-fixed';
const HINT = 'Napisz co najmniej 50 znaków. Nie podawaj numeru telefonu ani adresu.';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, field „O mnie” with 5 rows and the instruction under it`, async ({ page }) => {
    await expectFrame(page, path, `Test 4C: Podpowiedź z widzenia · ${version} · Randka w ciemno z formularzem`, 'O mnie', 'Randka 4');
    await expect(page.getByText('Pan Profil pisze kilka zdań o sobie.', { exact: true })).toBeVisible();
    const field = page.getByRole('textbox', { name: 'O mnie' });
    await expect(field).toHaveAttribute('rows', '5');
    await expect(page.getByText(HINT, { exact: true })).toBeVisible();
  });

  test(`${path}: no length check (PO): a short text saves, an empty field says „Pusto?…”`, async ({ page }) => {
    await page.goto(path);
    const button = page.getByRole('button', { name: 'Zapisz profil' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Pusto? Napisz choć kilka słów.');
    await page.getByRole('textbox', { name: 'O mnie' }).fill('Lubię góry.');
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Profil zapisany. Wygląda świetnie, przynajmniej na zdjęciu.');
    await expect(button).toBeFocused();
    await expect(page.locator('main [aria-invalid], main [required]')).toHaveCount(0);
  });
}

test('test version: the bug (6.2): the instruction is not linked (no description)', async ({ page }) => {
  await page.goto(TEST);
  const field = page.getByRole('textbox', { name: 'O mnie' });
  await expect(field).not.toHaveAttribute('aria-describedby');
  await expect(field).toHaveAccessibleDescription('');
});

test('corrected version (6.3): aria-describedby points to the instruction', async ({ page }) => {
  await page.goto(FIXED);
  await expect(page.getByRole('textbox', { name: 'O mnie' })).toHaveAccessibleDescription(HINT);
});

test('only one bug: without the aria-describedby, the corrected page is the test page', async ({ page }) => {
  const fixed = await mainHtml(page, FIXED, (main) => main.querySelector('#o-mnie')!.removeAttribute('aria-describedby'));
  expect(fixed).toBe(await mainHtml(page, TEST));
});

test('both versions look the same on screen (3.2)', async ({ page }) => {
  await expectSameLook(page, TEST, FIXED);
});

test('axe: nothing in either version', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings (PO tests, 2026-12-03, D-068): one line per screen reader', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      "situation": "Wejście w pole",
      "readers": [
        [
          "NVDA",
          "„O mnie, pole edycji, wielowierszowe”"
        ],
        [
          "VoiceOver",
          "„O mnie, obszar wprowadzania tekstu”"
        ],
        [
          "TalkBack",
          "„O mnie, pole edycji”"
        ]
      ]
    }
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      "situation": "Wejście w pole",
      "readers": [
        [
          "NVDA",
          "„O mnie, pole edycji, wielowierszowe. Napisz co najmniej 50 znaków. Nie podawaj numeru telefonu ani adresu.”"
        ],
        [
          "VoiceOver",
          "„O mnie, Napisz co najmniej 50 znaków. Nie podawaj numeru telefonu ani adresu. Obszar wprowadzania tekstu”"
        ],
        [
          "TalkBack",
          "„O mnie, pole edycji. Napisz co najmniej 50 znaków. Nie podawaj numeru telefonu ani adresu.”"
        ]
      ]
    }
  ]);
});

test('„Co sprawdzić”: tools first, then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  expect(steps).toContain('W DevTools sprawdź „Opis” pola (Description).');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 4, '4c', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
