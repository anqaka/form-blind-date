/**
 * Test 3C „Wybierz…” (docs/scenarios/date-03.md, section 6).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes } from './helpers/demo';

const TEST = '/demo/03/3c';
const FIXED = '/demo/03/3c-fixed';
const OPTIONS = ['Wybierz…', 'Pyszna', 'Dobra', 'Taka sobie', 'Lepiej nie wspominać'];

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, the same five options, „Najpierw wybierz opcję.” then „Ankieta wysłana…”`, async ({ page }) => {
    await expectFrame(page, path, `Test 3C: Wybierz… · ${version} · Randka w ciemno z formularzem`, 'Jak smakowała kolacja?', 'Randka 3');
    await expect(page.getByText('Pan Ankieta pyta o kolację.', { exact: true })).toBeVisible();
    const list = page.locator('#kolacja');
    await expect(list.locator('option')).toHaveText(OPTIONS);
    await expect(list).toHaveValue('');
    const button = page.getByRole('button', { name: 'Wyślij ankietę' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Najpierw wybierz opcję.');
    await list.selectOption('pyszna');
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Ankieta wysłana. Pan Ankieta dziękuje i już szykuje kolejną.');
    await expect(button).toBeFocused();
  });
}

test('test version: the bug (6.2): the list is labelled „Wybierz…”', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.locator('#kolacja')).toHaveAccessibleName('Wybierz…');
  await expect(page.locator('label[for="kolacja"]')).toHaveText('Wybierz…');
});

test('corrected version (6.3): the list is labelled „Oceń kolację”', async ({ page }) => {
  await page.goto(FIXED);
  await expect(page.getByRole('combobox', { name: 'Oceń kolację' })).toBeVisible();
});

test('only one bug: with the test label, the corrected page is the test page („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) => (main.querySelector('label[for="kolacja"] span')!.textContent = 'Wybierz…'));
  expect(fixed).toBe(test_);
});

test('axe: the scanner does not judge what a label says; both versions pass', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings from the PO tests (2026-12-03): one box, a line per screen reader', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Wejście na listę',
      readers: [
        ['NVDA', '„Wybierz…, lista rozwijana”'],
        ['VoiceOver', '„Wybierz…, menu wyskakujące zwinięte, przycisk”'],
        ['TalkBack', '„Widok zwinięty. Wybierz…, Wybierz…, wyskakujący przycisk otwierający menu.”'],
      ],
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Wejście na listę',
      readers: [
        ['NVDA', '„Wybierz…, Oceń kolację, lista rozwijana”'],
        ['VoiceOver', '„Wybierz…, Oceń kolację, menu wyskakujące zwinięte, przycisk”'],
        ['TalkBack', '„Widok zwinięty. Wybierz…, Oceń kolację, wyskakujący przycisk otwierający menu.”'],
      ],
    },
  ]);
});

test('„Co sprawdzić”: mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:']) expect(steps).toContain(text);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 3, '3c', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
