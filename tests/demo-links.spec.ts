/**
 * Links from demo pages back to the date page (D-042):
 * - top, all demo pages: „Wróć do randki 6” → the test's card,
 * - bottom, test pages only: „Wróć do randki i oceń kandydata” → the test's „Twój werdykt” group,
 *   focus on that group (without a platform: on „Na czym testujesz?”).
 */
import { test, expect } from '@playwright/test';

const PLATFORM_KEY = 'form-blind-date:v1:platform';

for (const id of ['6a', '6b']) {
  test(`${id}: top link on both versions, rating link only on the test version and last`, async ({ page }) => {
    for (const path of [`/demo/06/${id}`, `/demo/06/${id}-fixed`]) {
      await page.goto(path);
      await expect(page.getByRole('link', { name: 'Wróć do randki 6', exact: true })).toHaveAttribute('href', `/dates/06#test-${id}`);
    }
    await page.goto(`/demo/06/${id}`);
    const rate = page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' });
    await expect(rate).toHaveAttribute('href', `/dates/06#werdykt-${id}`);
    await expect(rate.locator('svg')).toHaveCount(0);
    expect(await page.evaluate(() => [...document.querySelectorAll('main a')].pop()?.textContent?.trim())).toBe('Wróć do randki i oceń kandydata');

    await page.goto(`/demo/06/${id}-fixed`);
    await expect(page.getByRole('link', { name: /oceń/ })).toHaveCount(0);
  });
}

test('rating link lands on the test’s „Twój werdykt” group with focus', async ({ page }) => {
  await page.goto('/dates/06');
  await page.evaluate((key) => localStorage.setItem(key, 'windows'), PLATFORM_KEY);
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

test('without a platform the rating link lands on „Na czym testujesz?”', async ({ page }) => {
  await page.goto('/demo/06/6a');
  await page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' }).click();
  await expect(page).toHaveURL(/#werdykt-6a$/);
  const choice = page.locator('[data-your-turn]').getByRole('group', { name: 'Na czym testujesz?' });
  await expect(choice).toBeFocused();
  await expect(choice).toBeInViewport();
});
