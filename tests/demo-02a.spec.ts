/**
 * Test 2A „Podaj mi datę” (docs/scenarios/date-02.md, section 4).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes } from './helpers/demo';
import { expectReservationMessages } from './helpers/reservation';

const TEST = '/demo/02/2a';
const FIXED = '/demo/02/2a-fixed';
const HINT = 'Wpisz dzień, miesiąc i rok, oddzielone kropkami (DD.MM.RRRR), np. 12.12.2026.';
const ERROR = HINT;

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, the field`, async ({ page }) => {
    await expectFrame(page, path, `Test 2A: Podaj mi datę · ${version} · Randka w ciemno z formularzem`, 'Zarezerwuj nam stolik', 'Randka 2');
    await expect(page.getByText('Pani Rezerwacja pyta o datę randki.')).toBeVisible();
    const field = page.getByRole('textbox', { name: 'Data rezerwacji', exact: true });
    await expect(field).toHaveAttribute('type', 'text');
    await expect(field).toHaveAttribute('inputmode', 'text');
  });

  test(`${path}: messages identical in both versions (3.2, D-066): error under the field, success under the button`, async ({ page }) => {
    await expectReservationMessages(page, path, {
      label: 'Data rezerwacji',
      id: 'data-rezerwacji',
      wrong: ['27 listopada', '12.12.26', '12/12/2026'],
      valid: '12.12.2026',
      error: ERROR,
      hint: path === FIXED ? HINT : undefined,
    });
  });
}

test('test version: the bug (4.1): no instruction, example or placeholder', async ({ page }) => {
  await page.goto(TEST);
  const field = page.getByRole('textbox', { name: 'Data rezerwacji', exact: true });
  // Only the (empty) error region (D-066).
  await expect(field).toHaveAttribute('aria-describedby', 'data-rezerwacji-blad');
  for (const attr of ['placeholder', 'title']) await expect(field).not.toHaveAttribute(attr);
  await expect(page.locator('main')).not.toContainText('DD.MM.RRRR');
});

test('corrected version (4.2): the instruction is visible before typing, between label and field, and linked', async ({ page }) => {
  await page.goto(FIXED);
  const field = page.getByRole('textbox', { name: 'Data rezerwacji', exact: true });
  const hint = page.getByText(HINT, { exact: true });
  await expect(hint).toBeVisible();
  await expect(field).toHaveAccessibleDescription(HINT);
  const [label, hintBox, fieldBox] = await Promise.all([page.locator('label[for="data-rezerwacji"]').boundingBox(), hint.boundingBox(), field.boundingBox()]);
  expect(label!.y).toBeLessThan(hintBox!.y);
  expect(hintBox!.y).toBeLessThan(fieldBox!.y);
  await field.fill('1');
  await expect(hint).toBeVisible();
});

test('only one bug: the instruction is the only difference („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) => {
    main.querySelectorAll('[data-hint]').forEach((el) => el.remove());
    // Both versions point to the error region (D-066); the corrected one has the instruction first.
    main.querySelectorAll('[aria-describedby]').forEach((el) => el.setAttribute('aria-describedby', el.getAttribute('aria-describedby')!.replace(/^\S+-instrukcja /, '')));
  });
  expect(fixed).toBe(test_);
});

test('axe: the scanner does not catch the test version; the corrected version passes', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings (D-068): one box per situation, screen readers that differ as lines with names only, NVDA, VoiceOver, TalkBack', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      "situation": "Wejście w pole",
      "readers": [
        [
          "NVDA i TalkBack",
          "Data rezerwacji, pole edycji"
        ],
        [
          "VoiceOver",
          "Data rezerwacji, edycja tekstu."
        ]
      ],
      "after": "Format poznajesz dopiero z komunikatu błędu."
    }
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      "situation": "Wejście w pole",
      "readers": [
        [
          "NVDA",
          "Data rezerwacji, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DD kropka MM kropka RRRR, na przykład 12 grudnia 2026 roku"
        ],
        [
          "VoiceOver",
          "Data rezerwacji, edycja tekstu. Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 12 grudnia 2026 roku"
        ],
        [
          "TalkBack",
          "Data rezerwacji, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 12 grudnia 2026 roku"
        ]
      ]
    }
  ]);
});

test('„Co sprawdzić”: mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  for (const text of ['Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:']) expect(steps).toContain(text);
  expect(steps).not.toContain('Narzędzia:');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 2, '2a', 'kandydatkę');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
