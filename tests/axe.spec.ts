/**
 * Automated accessibility check with axe (product.md 8, criterion 6; D-043).
 * Every page except the test versions with a deliberate error (6A–6C): those must fail on purpose.
 * 6D is a test page without an error (a green flag), so it is checked too.
 * Light and dark mode, all collapsible sections open; the date page also with a platform chosen
 * and a „Porównaj z Ally” message shown.
 */
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/', '/dates', '/dates/01', '/dates/02', '/dates/03', '/dates/04', '/dates/06', '/dates/07', '/dates/08', '/dates/09', '/about', '/test-setups', '/tools', '/summary', '/nie-ma-takiej-strony', '/demo/01/1a-fixed', '/demo/01/1b-fixed', '/demo/01/1c-fixed', '/demo/01/1d-fixed', '/demo/01/1e-fixed', '/demo/02/2a-fixed', '/demo/02/2b-fixed', '/demo/02/2c-fixed', '/dates/05', '/demo/03/3a-fixed', '/demo/03/3b-fixed', '/demo/03/3c-fixed', '/demo/03/3d-fixed', '/demo/03/3e-fixed', '/demo/03/3f-fixed', '/demo/04/4a-fixed', '/demo/04/4b-fixed', '/demo/04/4c-fixed', '/demo/04/4d-fixed', '/demo/04/4e-fixed', '/demo/04/4f-fixed', '/demo/04/4g-fixed', '/demo/05/5a-fixed', '/demo/05/5b-fixed', '/demo/05/5c-fixed', '/demo/05/5d-fixed', '/demo/05/5e-fixed', '/demo/05/5f', '/demo/06/6a-fixed', '/demo/06/6b-fixed', '/demo/06/6c-fixed', '/demo/06/6d', '/demo/07/7a-1', '/demo/07/7a-2', '/demo/07/7a-3', '/demo/07/7a-fixed', '/demo/07/7b', '/demo/07/7b-fixed', '/demo/07/7c-1', '/demo/07/7c-2', '/demo/07/7c-fixed', '/demo/07/7d', '/demo/07/7d-fixed', '/demo/07/7e', '/demo/07/7e-fixed-focus', '/demo/07/7e-fixed-status', '/demo/08/8a-fixed', '/demo/08/8b-fixed', '/demo/08/8c-fixed', '/demo/08/8d-fixed', '/demo/09/9a-fixed', '/demo/09/9b-fixed', '/demo/09/9c-fixed', '/demo/09/9d-fixed', '/demo/09/9e-fixed', '/demo/09/9f'];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

const openAll = (page: Page) => page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));

const violations = async (page: Page) => {
  const result = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  // Sanity check: axe really ran its rules on this page.
  expect(result.passes.length).toBeGreaterThan(20);
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`);
};

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`${colorScheme} mode`, () => {
    test.use({ colorScheme });

    for (const path of PAGES) {
      test(`${path}: no axe violations`, async ({ page }) => {
        await page.goto(path);
        await openAll(page);
        expect(await violations(page)).toEqual([]);
      });
    }

    test('/dates/06 with a platform and a comparison message: no axe violations', async ({ page }) => {
      await page.goto('/dates/06');
      await page.evaluate(() => localStorage.setItem('form-blind-date:v1:platform', 'windows'));
      await page.reload();
      await page.locator('#test-6a input[value="yellow"]').check();
      await page.locator('#test-6a [data-compare]').click();
      await expect(page.locator('#test-6a [data-compare-status]')).not.toBeEmpty();
      await openAll(page);
      expect(await violations(page)).toEqual([]);
    });
  });
}
