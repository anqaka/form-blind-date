/**
 * Links from demo pages back to the date page (D-042, D-105):
 * - top, all demo pages: „Wróć do randki 6” → the test's card,
 * - bottom, all demo pages, first (D-060) under „Co dalej z kandydatem?”: „Wróć do randki i oceń kandydata”
 *   → the test's „Twój werdykt” group, focus on that group (no tester platform, D-058). A filled button
 *   look with the flag icon (D-105).
 */
import { test, expect } from '@playwright/test';

for (const id of ['6a', '6b']) {
  test(`${id}: top link and rating link on both versions, rating first, then the other version (D-060, D-105)`, async ({ page }) => {
    for (const [path, other] of [
      [`/demo/06/${id}`, 'Zobacz wersję poprawioną'],
      [`/demo/06/${id}-fixed`, 'Zobacz wersję do testu'],
    ]) {
      await page.goto(path);
      await expect(page.getByRole('link', { name: 'Wróć do randki 6', exact: true })).toHaveAttribute('href', `/dates/06#test-${id}`);
      const rate = page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' });
      await expect(rate, path).toHaveAttribute('href', `/dates/06#werdykt-${id}`);
      // The flag icon, hidden from screen readers (D-039, D-105).
      await expect(rate.locator('svg')).toHaveAttribute('aria-hidden', 'true');
      expect(await page.evaluate(() => [...document.querySelectorAll('main a')].slice(-2).map((a) => a.textContent?.trim())), path).toEqual([
        'Wróć do randki i oceń kandydata',
        other,
      ]);
    }
  });
}

test('rating link lands on the test’s „Twój werdykt” group with focus', async ({ page }) => {
  await page.goto('/demo/06/6b');
  await page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' }).click();
  await expect(page).toHaveURL(/\/dates\/06#werdykt-6b$/);
  const group = page.getByRole('group', { name: 'Twój werdykt: test 6B' });
  await expect(group).toBeFocused();
  await expect(group).toBeInViewport();
  // Tab goes on to the first flag.
  await page.keyboard.press('Tab');
  await expect(group.getByRole('radio', { name: 'Czerwona flaga' })).toBeFocused();
});

test('on a first visit (nothing saved) the rating link lands on the verdict group too (D-058)', async ({ page }) => {
  await page.goto('/demo/06/6a');
  await page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' }).click();
  await expect(page).toHaveURL(/#werdykt-6a$/);
  const group = page.getByRole('group', { name: 'Twój werdykt: test 6A' });
  await expect(group).toBeFocused();
  await expect(group).toBeInViewport();
});

test('„Co mówi czytnik ekranu” on every demo page: the line about approximate readings right under the heading, no „do weryfikacji” (D-061, D-063)', async ({ page }) => {
  const pages = ['1a', '1a-fixed', '1b', '1b-fixed', '1c', '1c-fixed', '1d', '1d-fixed', '1e', '1e-fixed'].map((id) => `/demo/01/${id}`);
  pages.push(...['6a', '6a-fixed', '6b', '6b-fixed', '6c', '6c-fixed', '6d'].map((id) => `/demo/06/${id}`));
  pages.push(...['2a', '2a-fixed', '2b', '2b-fixed', '2c', '2c-fixed'].map((id) => `/demo/02/${id}`));
  pages.push(...['7a-1', '7a-2', '7a-3', '7a-fixed', '7b', '7b-fixed', '7c-1', '7c-2', '7c-fixed', '7d', '7d-fixed', '7e', '7e-fixed-focus', '7e-fixed-status'].map((id) => `/demo/07/${id}`));
  pages.push(...['8a-1', '8a-2', '8a-fixed', '8b', '8b-fixed', '8c', '8c-fixed', '8d', '8d-fixed'].map((id) => `/demo/08/${id}`));
  pages.push(...['3a', '3a-fixed', '3b', '3b-fixed', '3c', '3c-fixed', '3d', '3d-fixed', '3e', '3e-fixed', '3f', '3f-fixed'].map((id) => `/demo/03/${id}`));
  pages.push(...['4a', '4b', '4c', '4d', '4e', '4f', '4g'].flatMap((id) => [id, `${id}-fixed`]).map((id) => `/demo/04/${id}`));
  pages.push(...['9a', '9b', '9c', '9d', '9e'].flatMap((id) => [id, `${id}-fixed`]).concat('9f').map((id) => `/demo/09/${id}`));
  for (const path of pages) {
    await page.goto(path);
    const readings = page.locator('[data-demo-readings]');
    await readings.locator('summary').click();
    await expect(readings.locator('summary + * > p').first(), path).toHaveText('Przybliżony odczyt. Służy jako informacja dla osób, które nie korzystają z czytnika ekranu na co dzień, a nie jako dokumentacja poszczególnych czytników. Może się różnić w zależności od czytnika, przeglądarki i systemu.');
    await expect(readings, path).not.toContainText('do weryfikacji');
  }
});
