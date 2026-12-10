/**
 * End of MVP (PO 2026-12-10): homepage text and meta description without „12”, the footer navigation
 * „Pomoc i informacje”, and more space between links in „Ściąga” (lists with links only).
 */
import { test, expect } from '@playwright/test';

test('homepage: 9 dates, mouse in the kit, meta description without a number', async ({ page }) => {
  await page.goto('/');
  const main = page.locator('main');
  await expect(main).toContainText('Ally, Twoja swatka, umówiła Cię na 9 randek. Twoje zadanie: sprawdzić, czy kandydat naprawdę jest taki, za jakiego się podaje.');
  await expect(main).toContainText('Weź ze sobą klawiaturę, czytnik ekranu, mysz i DevTools. Zdrowy sceptycyzm też się przyda.');
  await expect(main.locator('span[lang="en"]', { hasText: /^DevTools$/ })).toHaveCount(1);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', 'Ucz się ręcznego testowania dostępności formularzy na randkach z formularzami.');
});

test('footer navigation is named „Pomoc i informacje”', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Pomoc i informacje' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Informacje o stronie' })).toHaveCount(0);
});

for (const width of [1280, 320]) {
  test(`„Ściąga” at ${width} px: links in lists are at least 8 px apart vertically`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/dates/07');
    const sheet = page.locator('section', { has: page.getByRole('heading', { name: 'Ściąga', exact: true }) }).last();
    const boxes = [];
    for (const link of await sheet.locator('ul a').all()) {
      for (const r of await link.evaluate((el) => [...el.getClientRects()].map((c) => ({ top: c.top, bottom: c.bottom, left: c.left, right: c.right })))) boxes.push(r);
    }
    expect(boxes.length).toBeGreaterThan(5);
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i], b = boxes[j];
        const overlapX = a.left < b.right && b.left < a.right;
        if (!overlapX || Math.abs(a.top - b.top) < 1) continue;
        const gap = a.top < b.top ? b.top - a.bottom : a.top - b.bottom;
        if (gap > -1 && gap < 0.5) continue; // two lines of the same link
        expect(gap, `links ${i} and ${j}`).toBeGreaterThanOrEqual(8);
      }
    }
  });
}
