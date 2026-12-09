/**
 * Test 5F „Liścik do bukietu” (docs/scenarios/date-05.md, section 9): one version only, a green flag.
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { expectFrame, axeRuleIds, stepsText, readingBoxes, expectNarrowOk } from './helpers/demo';

const PAGE = '/demo/05/5f';

test('frame, context, „Twoja notatka”; no corrected version; rating link', async ({ page }) => {
  await expectFrame(page, PAGE, 'Test 5F: Liścik do bukietu · Wersja do testu · Randka w ciemno z formularzem', 'Liścik do bukietu', 'Randka 5');
  await expect(page.getByText('Pani Dostawa pyta jeszcze, co napisać na liściku i jaką wstążkę wybrać.', { exact: true })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Twoja notatka' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Zobacz wersję/ })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydatkę' })).toHaveAttribute('href', '/dates/05#werdykt-5f');
  await expect(page.getByRole('link', { name: 'Wróć do randki 5', exact: true })).toHaveAttribute('href', '/dates/05#test-5f');
});

test('fields (9.1): a 3-row text area and a list, both without autocomplete', async ({ page }) => {
  await page.goto(PAGE);
  const text = page.getByRole('textbox', { name: 'Treść liściku' });
  await expect(text).toHaveAttribute('rows', '3');
  await expect(text).not.toHaveAttribute('autocomplete');
  const ribbon = page.getByRole('combobox', { name: 'Kolor wstążki' });
  await expect(ribbon.locator('option')).toHaveText(['Czerwona', 'Różowa', 'Złota', 'Bez wstążki']);
  await expect(ribbon).not.toHaveAttribute('autocomplete');
  await expect(page.locator('[data-demo-05-card] form')).not.toHaveAttribute('autocomplete');
});

test('sending (9.1): „Liścik dodany. Wstążka: …”, focus stays on the button', async ({ page }) => {
  await page.goto(PAGE);
  await page.getByRole('combobox', { name: 'Kolor wstążki' }).selectOption('Złota');
  const button = page.getByRole('button', { name: 'Dodaj liścik' });
  await button.click();
  await expect(page.locator('[data-demo-05-card] [data-status]')).toHaveText('Liścik dodany. Wstążka: Złota.');
  await expect(button).toBeFocused();
});

test('readings (D-063): derived from other dates, not verified, one version', async ({ page }) => {
  expect(await readingBoxes(page, PAGE)).toEqual([
    {
      situation: 'Przejście przez pola',
      readers: [
        ['NVDA', '„Treść liściku, pole edycji, wielowierszowe”, „Czerwona, Kolor wstążki, lista rozwijana”'],
        ['VoiceOver', '„Treść liściku, obszar wprowadzania tekstu”, „Czerwona, Kolor wstążki, menu wyskakujące zwinięte, przycisk”'],
        ['TalkBack', '„Treść liściku, pole edycji”, „Widok zwinięty. Czerwona, Kolor wstążki, wyskakujący przycisk otwierający menu.”'],
      ],
    },
    { situation: 'Autouzupełnianie', text: 'Przeglądarka nie proponuje danych osobowych.' },
  ]);
});

test('„Co sprawdzić”: tools first', async ({ page }) => {
  const steps = await stepsText(page, PAGE);
  for (const text of ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:']) expect(steps).toContain(text);
  expect(steps).toContain('Zastanów się: czy te pola pytają o dane o Tobie?');
});

test('axe: no violations (a green flag)', async ({ page }) => {
  expect(await axeRuleIds(page, PAGE)).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [PAGE]);
});
