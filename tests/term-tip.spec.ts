/**
 * „?” button with a tooltip at „skaner dostępności” (D-055, Deque tooltip pattern, KS 1.4.13).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { AXE_TAGS } from './helpers/demo';

const NAME = 'Co to jest skaner dostępności?';
const TEXT =
  'Narzędzia automatyczne sprawdzające dostępność. Nie podajemy tutaj konkretnego narzędzia, ponieważ wszystkie działają podobnie. Użyj tego, które lubisz najbardziej, może być w formie wtyczki do przeglądarki, np. axe DevTools, ARC Toolkit, WAVE itd. Jeśli nie wiesz, czego użyć, sprawdź link „Narzędzia” w stopce.';

const button = (page: Page) => page.getByRole('button', { name: NAME });
const tooltip = (page: Page) => page.getByRole('tooltip');

test('date page: after „skanery dostępności” in the „Narzędzia” line; name and description', async ({ page }) => {
  await page.goto('/dates/01');
  const line = page.locator('p').filter({ hasText: 'Narzędzia:' });
  await expect(line).toContainText('skanery dostępności');
  await expect(line.getByRole('button', { name: NAME })).toHaveAccessibleDescription(TEXT);
  await expect(tooltip(page)).toBeHidden();
  await expect(page.locator('[role="tooltip"]')).toHaveText(TEXT);
});

test('keyboard: shows on focus, Esc hides it, focus stays on the button; back on the next focus', async ({ page }) => {
  await page.goto('/dates/01');
  await button(page).focus();
  await expect(tooltip(page)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(tooltip(page)).toBeHidden();
  await expect(button(page)).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(tooltip(page)).toBeHidden();
  await page.keyboard.press('Tab');
  await expect(button(page)).toBeFocused();
  await expect(tooltip(page)).toBeVisible();
});

test('keyboard: Enter toggles it', async ({ page }) => {
  await page.goto('/dates/01');
  await button(page).focus();
  await page.keyboard.press('Enter');
  await expect(tooltip(page)).toBeHidden();
  await page.keyboard.press('Enter');
  await expect(tooltip(page)).toBeVisible();
});

test('mouse: shows on hover, stays while the pointer is over the tooltip, hides after leaving', async ({ page }) => {
  await page.goto('/dates/01');
  await button(page).hover();
  await expect(tooltip(page)).toBeVisible();
  const box = (await tooltip(page).boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 5 });
  await expect(tooltip(page)).toBeVisible();
  await page.mouse.move(5, 5);
  await expect(tooltip(page)).toBeHidden();
});

test.describe('touch screen', () => {
  test.use({ hasTouch: true, viewport: { width: 360, height: 740 } });

  test('a tap shows it, a second tap hides it, a tap elsewhere hides it', async ({ page }) => {
    await page.goto('/dates/01');
    await button(page).tap();
    await expect(tooltip(page)).toBeVisible();
    await button(page).tap();
    await expect(tooltip(page)).toBeHidden();
    await button(page).tap();
    await expect(tooltip(page)).toBeVisible();
    await page.getByRole('heading', { level: 1 }).tap();
    await expect(tooltip(page)).toBeHidden();
  });
});

test('320 px: the open tooltip stays inside the window; the button is at least 24 × 24 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/dates/01');
  const b = (await button(page).boundingBox())!;
  expect(b.width).toBeGreaterThanOrEqual(24);
  expect(b.height).toBeGreaterThanOrEqual(24);
  await button(page).focus();
  const t = (await tooltip(page).boundingBox())!;
  expect(t.x).toBeGreaterThanOrEqual(0);
  expect(t.x + t.width).toBeLessThanOrEqual(320);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('1A „Co sprawdzić”: the same button in the „Narzędzia” step on both pages', async ({ page }) => {
  for (const path of ['/demo/01/1a', '/demo/01/1a-fixed']) {
    await page.goto(path);
    const details = page.locator('details').filter({ has: page.locator('summary', { hasText: 'Co sprawdzić' }) });
    if (!(await details.evaluate((d) => (d as HTMLDetailsElement).open))) await details.locator('summary').click(); // D-104: may already be open
    await expect(details.getByRole('button', { name: NAME })).toHaveAccessibleDescription(TEXT);
  }
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`axe with the tooltip open (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/dates/01');
    await button(page).focus();
    await expect(tooltip(page)).toBeVisible();
    const result = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });
}
