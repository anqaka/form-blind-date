/**
 * Test 7E „Umówione!”: the test version and two corrected versions (docs/scenarios/date-07.md, 3.1 and
 * section 9; D-013, D-095).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import { mainHtml, expectFrame, expectNarrowOk, readingBoxes, stepsText } from './helpers/demo';

const TEST = '/demo/07/7e';
const FOCUS = '/demo/07/7e-fixed-focus';
const STATUS = '/demo/07/7e-fixed-status';
const TITLE = 'Test 7E: Umówione!';
const SITE = 'Randka w ciemno z formularzem';
const SUCCESS = 'Umówione! Sobota, 18:00. Listę zakupów wyślę na ola.test@example.com';

const button = (page: Page) => page.getByRole('button', { name: 'Umówmy się' });

for (const [path, version] of [
  [TEST, 'Wersja do testu'],
  [FOCUS, 'Wersja poprawiona: fokus'],
  [STATUS, 'Wersja poprawiona: komunikat'],
] as const) {
  test(`${path}: frame; the 7D form filled in with the data of 4.3, fields required in the code`, async ({ page }) => {
    await expectFrame(page, path, `${TITLE} · ${version} · ${SITE}`, 'Umówione?', 'Randka 7');
    await expect(page.locator('nav [aria-current="page"]')).toHaveText('Test 7E');
    await expect(page.getByText('Wszystko wypełnione. Zostało tylko kliknąć.', { exact: true })).toBeVisible();
    await expect(page.getByText('Wszystkie pola są obowiązkowe.', { exact: true })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Twoje imię' })).toHaveValue('Ola');
    await expect(page.getByRole('textbox', { name: 'Twoje imię' })).toHaveAttribute('aria-required', 'true');
    await expect(page.getByRole('radio', { name: 'Sobota, 18:00' })).toBeChecked();
    for (const radio of await page.getByRole('radio').all()) await expect(radio).toHaveAttribute('required', '');
    await expect(page.getByRole('textbox', { name: 'Twój e-mail' })).toHaveValue('ola.test@example.com');
    await expect(page.getByRole('textbox', { name: 'Twój e-mail' })).toHaveAttribute('aria-required', 'true');
  });

  test(`${path}: a cleared field gives the 7D summary with focus on it, in every version`, async ({ page }) => {
    await page.goto(path);
    await page.getByRole('textbox', { name: 'Twoje imię' }).fill('');
    await button(page).click();
    await expect(page.locator('[data-summary]')).toBeFocused();
    await expect(page.locator('[data-summary] h2')).toHaveText('Brakuje jeszcze jednej rzeczy, uzupełnij pole');
  });
}

test('test version (9.2): the form is removed, a plain paragraph takes its place, focus is lost, nothing is said', async ({ page }) => {
  await page.goto(TEST);
  await button(page).focus();
  await page.keyboard.press('Enter');
  const message = page.locator('[data-success-message]');
  await expect(message).toHaveText(SUCCESS);
  await expect(message).toHaveJSProperty('tagName', 'P');
  await expect(page.locator('form')).toHaveCount(0);
  await expect(page.locator('[data-demo-07-meeting] :is([role="status"], [role="alert"], [aria-live])')).toHaveCount(0);
  expect(await page.evaluate(() => document.activeElement === document.body || document.activeElement === null)).toBe(true);
});

test('corrected version „fokus” (9.2): the form is removed, an h2 with the success text takes its place and gets focus', async ({ page }) => {
  await page.goto(FOCUS);
  await button(page).click();
  const heading = page.getByRole('heading', { level: 2, name: SUCCESS });
  await expect(heading).toBeFocused();
  await expect(heading).toHaveAttribute('tabindex', '-1');
  await expect(page.locator('form')).toHaveCount(0);
});

test('corrected version „komunikat” (9.2): the form stays, the status region from page load says the success text, focus stays on the button', async ({ page }) => {
  await page.goto(STATUS);
  const status = page.locator('[data-demo-07-meeting] [data-status]');
  await expect(status).toHaveAttribute('role', 'status');
  await expect(status).toHaveAttribute('aria-atomic', 'true');
  await expect(status).toBeEmpty();
  await button(page).focus();
  await page.keyboard.press('Enter');
  await expect(status).toHaveText(SUCCESS);
  await expect(button(page)).toBeFocused();
  await expect(page.locator('form')).toHaveCount(1);
});

test('only one difference: what happens after a correct „Umówmy się” („Zasady dem” 1 and 2)', async ({ page }) => {
  const normalize = (main: HTMLElement) => main.querySelector('[data-success]')!.removeAttribute('data-success');
  const test = await mainHtml(page, TEST, normalize);
  expect(await mainHtml(page, FOCUS, normalize)).toBe(test);
  expect(await mainHtml(page, STATUS, normalize)).toBe(test);
});

test('the same „Co sprawdzić” on all three pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  expect(await stepsText(page, FOCUS)).toBe(steps);
  expect(await stepsText(page, STATUS)).toBe(steps);
});

test('bottom links: the test version links both corrected versions; each corrected version links the test version', async ({ page }) => {
  await page.goto(TEST);
  const last = await page.evaluate(() => [...document.querySelectorAll('main a')].slice(-3).map((a) => a.textContent?.replace(/\s+/g, ' ').trim()));
  expect(last).toEqual(['Wróć do randki i oceń kandydatkę', 'Zobacz wersję poprawioną: fokus', 'Zobacz wersję poprawioną: komunikat']);
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydatkę' })).toHaveAttribute('href', '/dates/07#werdykt-7e');
  await expect(page.getByRole('link', { name: 'Zobacz wersję poprawioną: fokus' })).toHaveAttribute('href', FOCUS);
  await expect(page.getByRole('link', { name: 'Zobacz wersję poprawioną: komunikat' })).toHaveAttribute('href', STATUS);
  await expect(page.locator('[data-demo-other-link] svg path').first()).toHaveAttribute('d', 'm9 12 2 2 4-4');
  // Each corrected version: the rating link (D-105, to the 7E group), „Zobacz wersję do testu”, then the other corrected version (PO, 2026-12-09).
  for (const [path, other, otherName] of [[FOCUS, STATUS, 'komunikat'], [STATUS, FOCUS, 'fokus']] as const) {
    await page.goto(path);
    const lastThree = await page.evaluate(() => [...document.querySelectorAll('main a')].slice(-3).map((a) => a.textContent?.replace(/\s+/g, ' ').trim()));
    expect(lastThree).toEqual(['Wróć do randki i oceń kandydatkę', 'Zobacz wersję do testu', `Zobacz wersję poprawioną: ${otherName}`]);
    await expect(page.getByRole('link', { name: 'Zobacz wersję do testu' })).toHaveAttribute('href', TEST);
    await expect(page.getByRole('link', { name: `Zobacz wersję poprawioną: ${otherName}` })).toHaveAttribute('href', other);
    await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydatkę' })).toHaveAttribute('href', '/dates/07#werdykt-7e');
    await expect(page.getByRole('link', { name: /Zobacz wersję poprawioną/ })).toHaveCount(1);
  }
  for (const path of [TEST, FOCUS, STATUS]) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Wróć do randki 7', exact: true })).toHaveAttribute('href', '/dates/07#test-7e');
  }
});

test('readings (D-068): each page only its own box', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    { situation: 'Po „Umówmy się”', text: 'Cisza albo odczyt od początku strony. Kolejny Tab prowadzi w nieprzewidywalne miejsce, zależnie od zestawu.' },
  ]);
  expect(await readingBoxes(page, FOCUS)).toEqual([
    { situation: 'Po „Umówmy się”', text: '„Umówione! Sobota, 18:00. Listę zakupów wyślę na ola.test@example.com, nagłówek poziom 2”' },
  ]);
  expect(await readingBoxes(page, STATUS)).toEqual([
    { situation: 'Po „Umówmy się”', text: '„Umówione! Sobota, 18:00. Listę zakupów wyślę na ola.test@example.com”. Fokus zostaje na „Umówmy się, przycisk”.' },
  ]);
});

test('320 px and 400 %: no sideways scrolling, targets at least 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FOCUS, STATUS]);
});
