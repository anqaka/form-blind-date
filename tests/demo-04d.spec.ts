/**
 * Test 4D „Każdy sobie” (docs/scenarios/date-04.md, section 7).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes, expectSameLook } from './helpers/demo';

const TEST = '/demo/04/4d';
const FIXED = '/demo/04/4d-fixed';
const QUESTION = 'Kiedy najchętniej się umawiasz?';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, question, three labelled options`, async ({ page }) => {
    await expectFrame(page, path, `Test 4D: Każdy sobie · ${version} · Randka w ciemno z formularzem`, 'Ulubiona pora randki', 'Randka 4');
    await expect(page.getByText('Pan Profil zaznacza, kiedy najchętniej się umawia.', { exact: true })).toBeVisible();
    await expect(page.getByText(QUESTION, { exact: true })).toBeVisible();
    for (const name of ['Rano', 'Po południu', 'Wieczorem']) await expect(page.getByRole('radio', { name })).toBeVisible();
  });

  test(`${path}: arrows move between the options; saving says „Zapisano: …” or „Najpierw wybierz opcję.”`, async ({ page }) => {
    await page.goto(path);
    const button = page.getByRole('button', { name: 'Zapisz profil' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Najpierw wybierz opcję.');
    await page.getByRole('radio', { name: 'Rano' }).check();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('radio', { name: 'Wieczorem' })).toBeChecked();
    await expect(page.getByRole('radio', { name: 'Wieczorem' })).toBeFocused();
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Zapisano: Wieczorem');
    await expect(button).toBeFocused();
  });
}

test('test version: the bug (7.2): the question is a paragraph, no group in the code', async ({ page }) => {
  await page.goto(TEST);
  const demo = page.locator('[data-demo-04]');
  await expect(demo.getByRole('group')).toHaveCount(0);
  await expect(demo.getByRole('radiogroup')).toHaveCount(0);
  await expect(demo.locator('fieldset, legend')).toHaveCount(0);
  await expect(demo.locator('p', { hasText: QUESTION })).toHaveCount(1);
});

test('corrected version (7.3): fieldset with the legend as the group name', async ({ page }) => {
  await page.goto(FIXED);
  const group = page.locator('[data-demo-04]').getByRole('group', { name: QUESTION });
  await expect(group).toBeVisible();
  await expect(group.getByRole('radio')).toHaveCount(3);
});

test('only one bug: with a div and a paragraph instead of fieldset and legend, the corrected page is the test page', async ({ page }) => {
  const fixed = await mainHtml(page, FIXED, (main) => {
    for (const [from, to] of [['fieldset', 'div'], ['legend', 'p']]) {
      main.querySelectorAll(from).forEach((el) => {
        const next = document.createElement(to);
        for (const a of el.attributes) next.setAttribute(a.name, a.value);
        next.append(...el.childNodes);
        el.replaceWith(next);
      });
    }
  });
  expect(fixed).toBe(await mainHtml(page, TEST));
});

test('both versions look the same on screen (3.2), the legend styled like the paragraph', async ({ page }) => {
  await expectSameLook(page, TEST, FIXED);
});

test('axe: nothing in the corrected version', async ({ page }) => {
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings (PO tests, 2026-12-03, D-068): one text on the test version, reader lines on the corrected one', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      "situation": "Przejście do pierwszej opcji",
      "text": "„Rano, przycisk opcji, niezaznaczony, 1 z 3”. Bez pytania."
    }
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      "situation": "Przejście do pierwszej opcji",
      "readers": [
        [
          "NVDA",
          "„Kiedy najchętniej się umawiasz?, grupa. Rano, przycisk opcji, niezaznaczony, 1 z 3”"
        ],
        [
          "VoiceOver i TalkBack",
          "„Rano, przycisk opcji, niezaznaczony, 1 z 3, Kiedy najchętniej się umawiasz?, grupa”"
        ]
      ]
    }
  ]);
});

test('„Co sprawdzić”: tools first, then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  expect(steps).toContain('sprawdź, czy opcje są w elemencie z rolą „group” albo „radiogroup” i jaką ma nazwę.');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 4, '4d', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
