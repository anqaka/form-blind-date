/**
 * Test 2B „Mignęło i zniknęło” (docs/scenarios/date-02.md, section 5).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes } from './helpers/demo';
import { expectReservationMessages } from './helpers/reservation';

const TEST = '/demo/02/2b';
const FIXED = '/demo/02/2b-fixed';
const PLACEHOLDER = '9 cyfr, bez spacji, bez +48';
const HINT = '9 cyfr, bez spacji i bez +48, np. 600100200';
const ERROR = 'Numer musi mieć 9 cyfr, bez spacji i bez +48.';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, the field`, async ({ page }) => {
    await expectFrame(page, path, `Test 2B: Mignęło i zniknęło · ${version} · Randka w ciemno z formularzem`, 'Zarezerwuj nam stolik', 'Randka 2');
    await expect(page.getByText('Pani Rezerwacja potrzebuje numeru, żeby potwierdzić rezerwację SMS-em.')).toBeVisible();
    // The label is there in both versions (5.1: this is not date 1).
    const field = page.getByRole('textbox', { name: 'Telefon do potwierdzenia', exact: true });
    await expect(page.locator('label[for="telefon"]')).toBeVisible();
    await expect(field).toHaveAttribute('type', 'tel');
    await expect(field).toHaveAttribute('autocomplete', 'tel-national');
  });

  test(`${path}: messages identical in both versions (3.2, D-066): error under the field, success under the button`, async ({ page }) => {
    await expectReservationMessages(page, path, {
      label: 'Telefon do potwierdzenia',
      id: 'telefon',
      wrong: ['600 100 200', '+48600100200', '60010020'],
      valid: '600100200',
      error: ERROR,
      hint: path === FIXED ? HINT : undefined,
    });
  });
}

test('test version: the bug (5.1): the requirement only in the placeholder, which disappears on typing', async ({ page }) => {
  await page.goto(TEST);
  const field = page.getByRole('textbox', { name: 'Telefon do potwierdzenia', exact: true });
  await expect(field).toHaveAttribute('placeholder', PLACEHOLDER);
  // Only the (empty) error region (D-066).
  await expect(field).toHaveAttribute('aria-describedby', 'telefon-blad');
  for (const attr of ['title']) await expect(field).not.toHaveAttribute(attr);
  await expect(page.locator('[data-hint]')).toHaveCount(0);
  await expect(page.locator('[data-demo-02-reservation]')).not.toContainText('9 cyfr');
  expect(await field.evaluate((el) => el.matches(':placeholder-shown'))).toBe(true);
  await field.fill('6');
  expect(await field.evaluate((el) => el.matches(':placeholder-shown'))).toBe(false);
});

test('test version: the placeholder keeps the default colour (no extra styling)', async ({ page }) => {
  await page.goto(TEST);
  const colours = await page.evaluate(() => {
    const field = document.querySelector('#telefon')!;
    return { placeholder: getComputedStyle(field, '::placeholder').color, text: getComputedStyle(field).color };
  });
  expect(colours.placeholder).not.toBe(colours.text);
});

test('corrected version (5.2): the instruction under the label, linked, no placeholder; it stays after typing', async ({ page }) => {
  await page.goto(FIXED);
  const field = page.getByRole('textbox', { name: 'Telefon do potwierdzenia', exact: true });
  await expect(field).not.toHaveAttribute('placeholder');
  const hint = page.getByText(HINT, { exact: true });
  await expect(hint).toBeVisible();
  await expect(field).toHaveAccessibleDescription(HINT);
  const [label, hintBox, fieldBox] = await Promise.all([page.locator('label[for="telefon"]').boundingBox(), hint.boundingBox(), field.boundingBox()]);
  expect(label!.y).toBeLessThan(hintBox!.y);
  expect(hintBox!.y).toBeLessThan(fieldBox!.y);
  await field.fill('6');
  await expect(hint).toBeVisible();
  await expect(field).toHaveAccessibleDescription(HINT);
});

test('only one bug: placeholder instead of the instruction is the only difference („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST, (main) => main.querySelectorAll('[placeholder]').forEach((el) => el.removeAttribute('placeholder')));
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
      "situation": "Puste pole",
      "readers": [
        [
          "NVDA i TalkBack",
          "Telefon do potwierdzenia, pole edycji, 9 cyfr, bez spacji, bez +48"
        ],
        [
          "VoiceOver",
          "Telefon do potwierdzenia, 9 cyfr, bez spacji, bez +48, telefon"
        ]
      ]
    },
    {
      "situation": "Po wpisaniu pierwszej cyfry",
      "text": "Wymaganie znika z ekranu i z odczytu części czytników. Tylko TalkBack czyta podpowiedź z placeholdera także przy wpisanej wartości."
    }
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      "situation": "Puste pole",
      "readers": [
        [
          "NVDA i TalkBack",
          "Telefon do potwierdzenia, pole edycji. 9 cyfr, bez spacji i bez +48, np. 600100200"
        ],
        [
          "VoiceOver",
          "Telefon do potwierdzenia, 9 cyfr, bez spacji i bez +48, np. 600100200, telefon"
        ]
      ]
    },
    {
      "situation": "Po wpisaniu pierwszej cyfry",
      "text": "Instrukcja zostaje na ekranie i w odczycie."
    }
  ]);
});

test('„Co sprawdzić”: tools first (D-055), then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  for (const text of ['kontrast']) expect(steps).toContain(text);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 2, '2b', 'kandydatkę');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
