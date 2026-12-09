/**
 * Test 2C „Na samym dole strony” (docs/scenarios/date-02.md, section 6).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes } from './helpers/demo';
import { expectReservationMessages } from './helpers/reservation';

const TEST = '/demo/02/2c';
const FIXED = '/demo/02/2c-fixed';
const HINT = 'Od 1 do 6 osób. Większą grupę zarezerwuj telefonicznie.';
const ERROR = 'Online rezerwujemy stoliki dla 1–6 osób. Większą grupę zarezerwuj telefonicznie.';
const RULE = 'Rezerwacje online przyjmujemy dla 1–6 osób. Większe grupy prosimy o kontakt telefoniczny.';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, the field`, async ({ page }) => {
    await expectFrame(page, path, `Test 2C: Na samym dole strony · ${version} · Randka w ciemno z formularzem`, 'Zarezerwuj nam stolik', 'Randka 2');
    await expect(page.getByText('Pani Rezerwacja pyta, dla ilu osób rezerwować.')).toBeVisible();
    const field = page.getByRole('textbox', { name: 'Liczba osób', exact: true });
    await expect(field).toHaveAttribute('type', 'text');
    await expect(field).toHaveAttribute('inputmode', 'numeric');
  });

  test(`${path}: „Regulamin rezerwacji” after the form, before „Co mówi czytnik ekranu” (D-104: „Co sprawdzić” is now above the context), the rule after three other paragraphs (6.1)`, async ({ page }) => {
    await page.goto(path);
    const rules = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Regulamin rezerwacji', level: 2 }) });
    const paragraphs = rules.locator('p');
    await expect(paragraphs).toHaveCount(4);
    await expect(paragraphs.nth(3)).toHaveText(RULE);
    const order = await page.evaluate(() => {
      const form = document.querySelector('[data-demo-02-reservation]')!;
      const rulesEl = document.querySelector('[data-demo-02-rules]')!;
      const steps = document.querySelector('[data-demo-readings]')!;
      return [
        form.compareDocumentPosition(rulesEl) & Node.DOCUMENT_POSITION_FOLLOWING,
        rulesEl.compareDocumentPosition(steps) & Node.DOCUMENT_POSITION_FOLLOWING,
      ];
    });
    expect(order.every(Boolean)).toBe(true);
  });

  test(`${path}: messages identical in both versions (3.2, D-066): error under the field, success under the button`, async ({ page }) => {
    await expectReservationMessages(page, path, {
      label: 'Liczba osób',
      id: 'liczba-osob',
      wrong: ['8', '0', '7', 'dwie'],
      valid: '6',
      error: ERROR,
      hint: path === FIXED ? HINT : undefined,
    });
  });
}

test('test version: the bug (6.1): no instruction at the field', async ({ page }) => {
  await page.goto(TEST);
  const field = page.getByRole('textbox', { name: 'Liczba osób', exact: true });
  // Only the (empty) error region (D-066).
  await expect(field).toHaveAttribute('aria-describedby', 'liczba-osob-blad');
  for (const attr of ['placeholder', 'title']) await expect(field).not.toHaveAttribute(attr);
  await expect(page.locator('[data-demo-02-reservation]')).not.toContainText('6 osób');
});

test('corrected version (6.2): the instruction at the field, linked', async ({ page }) => {
  await page.goto(FIXED);
  const field = page.getByRole('textbox', { name: 'Liczba osób', exact: true });
  const hint = page.getByText(HINT, { exact: true });
  await expect(hint).toBeVisible();
  await expect(field).toHaveAccessibleDescription(HINT);
  const [label, hintBox, fieldBox] = await Promise.all([page.locator('label[for="liczba-osob"]').boundingBox(), hint.boundingBox(), field.boundingBox()]);
  expect(label!.y).toBeLessThan(hintBox!.y);
  expect(hintBox!.y).toBeLessThan(fieldBox!.y);
});

test('only one bug: the instruction at the field is the only difference; the rules are identical (6.6)', async ({ page }) => {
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
          "Liczba osób, pole edycji"
        ],
        [
          "VoiceOver",
          "Liczba osób, edycja tekstu"
        ]
      ],
      "after": "Zasadę zna tylko ktoś, kto przeczytał regulamin na dole strony. Informacja przy polu jest ogłaszana dopiero po wpisaniu błędnej wartości."
    }
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      "situation": "Wejście w pole",
      "readers": [
        [
          "NVDA i TalkBack",
          "Liczba osób, pole edycji. Od 1 do 6 osób. Większą grupę zarezerwuj telefonicznie."
        ],
        [
          "VoiceOver",
          "Liczba osób. Od 1 do 6 osób. Większą grupę zarezerwuj telefonicznie. Edycja tekstu"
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
  await expectDemoLinks(page, 2, '2c', 'kandydatkę');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
