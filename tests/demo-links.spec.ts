/**
 * Links from demo pages back to the date page (D-042):
 * - top, all demo pages: „Wróć do randki 6” → the test's card,
 * - bottom, test pages only, first (D-060): „Wróć do randki i oceń kandydata” → the test's „Twój werdykt” group,
 *   focus on that group (no tester platform, D-058).
 */
import { test, expect } from '@playwright/test';

for (const id of ['6a', '6b']) {
  test(`${id}: top link on both versions, rating link only on the test version, before „Zobacz wersję poprawioną” (D-060)`, async ({ page }) => {
    for (const path of [`/demo/06/${id}`, `/demo/06/${id}-fixed`]) {
      await page.goto(path);
      await expect(page.getByRole('link', { name: 'Wróć do randki 6', exact: true })).toHaveAttribute('href', `/dates/06#test-${id}`);
    }
    await page.goto(`/demo/06/${id}`);
    const rate = page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' });
    await expect(rate).toHaveAttribute('href', `/dates/06#werdykt-${id}`);
    await expect(rate.locator('svg')).toHaveCount(0);
    expect(await page.evaluate(() => [...document.querySelectorAll('main a')].slice(-2).map((a) => a.textContent?.trim()))).toEqual([
      'Wróć do randki i oceń kandydata',
      'Zobacz wersję poprawioną',
    ]);

    await page.goto(`/demo/06/${id}-fixed`);
    await expect(page.getByRole('link', { name: /oceń/ })).toHaveCount(0);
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
