/**
 * „O stronie” (/about) and „Na czym testować?” (/test-setups), footer links, „Dlaczego te zestawy?”
 * and external links (D-048, D-049).
 */
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

/**
 * Every piece of reader text from docs/pages/*.md (after the first „---”, without team notes),
 * as plain text: headings, paragraphs, list items, table cells. Markdown marks are removed;
 * for „label: https://…” lines only the label is kept (it becomes the link text).
 */
const sourceTexts = (file: string): string[] => {
  const body = readFileSync(file, 'utf8').split(/^---$/m).slice(1).join('\n');
  const texts: string[] = [];
  for (const raw of body.split('\n')) {
    let line = raw.trim();
    if (!line || line.startsWith('🔧') || line.startsWith('>') || /^\|?\s*-{3}/.test(line)) continue;
    if (line.startsWith('|')) {
      texts.push(...line.split('|').map((c) => c.trim()).filter(Boolean));
      continue;
    }
    line = line
      .replace(/^#+\s*/, '')
      .replace(/\s*\{#[\w-]+\}$/, '')
      .replace(/^(\d+\.|-)\s+/, '')
      .replace(/\*\*/g, '')
      .replace(/\[([^\]]+)\]\(\/[^)]*\)/g, '$1')
      .replace(/:\s+https?:\/\/\S+$/, '');
    texts.push(line);
  }
  return texts;
};

const pageText = async (page: import('@playwright/test').Page) =>
  (await page.locator('main').innerText()).replace(/\s+/g, ' ');

for (const [path, file] of [
  ['/about', 'docs/pages/about.md'],
  ['/test-setups', 'docs/pages/test-setups.md'],
] as const) {
  test(`${path}: every text from ${file}, word for word, no team notes`, async ({ page }) => {
    await page.goto(path);
    const text = await pageText(page);
    const missing = sourceTexts(file).filter((t) => !text.includes(t.replace(/\s+/g, ' ')));
    expect(missing).toEqual([]);
    expect(text).not.toContain('Notatka dla zespołu');
    expect(text).not.toContain('🔧');
  });
}

test('/about: h1, „Kontakt” at /about#kontakt, placeholders visible and not links', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('O stronie');
  await expect(page.locator('#kontakt').getByRole('heading', { level: 2 })).toHaveText('Kontakt');
  await expect(page.locator('.placeholder')).toHaveCount(3);
  await expect(page.locator('.placeholder a')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Na czym testować?', exact: true }).first()).toHaveAttribute('href', '/test-setups');
});

test('footer: „O stronie · Na czym testować? · Kontakt” on date, info and demo pages', async ({ page }) => {
  for (const path of ['/', '/dates/06', '/about', '/demo/06/6a']) {
    await page.goto(path);
    const nav = page.getByRole('navigation', { name: 'Informacje o stronie' });
    await expect(nav.getByRole('link')).toHaveText(['O stronie', 'Na czym testować?', 'Kontakt']);
    await expect(nav.getByRole('link', { name: 'Kontakt' })).toHaveAttribute('href', '/about#kontakt');
  }
  await page.goto('/dates/06');
  await page.getByRole('navigation', { name: 'Informacje o stronie' }).getByRole('link', { name: 'Kontakt' }).click();
  await expect(page).toHaveURL(/\/about#kontakt$/);
  await expect(page.locator('#kontakt')).toBeInViewport();
});

test('date page: „Dlaczego te zestawy?” next to „Narzędzia”', async ({ page }) => {
  await page.goto('/dates/06');
  const line = page.locator('p').filter({ hasText: 'Narzędzia:' });
  await expect(line.getByRole('link', { name: 'Dlaczego te zestawy?' })).toHaveAttribute('href', '/test-setups');
});

test('tables: column headers scope="col", row headers scope="row", captions', async ({ page }) => {
  await page.goto('/test-setups');
  const tables = page.locator('main table');
  await expect(tables).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    const t = tables.nth(i);
    expect(await t.locator('thead th').count()).toBe(await t.locator('thead th[scope="col"]').count());
    expect(await t.locator('tbody tr').count()).toBe(await t.locator('tbody th[scope="row"]').count());
    await expect(t.locator('tbody td[scope]')).toHaveCount(0);
  }
  await expect(page.getByRole('table', { name: 'Nasz zakres' })).toBeVisible();
  await expect(page.getByRole('table', { name: 'Komputer' })).toBeVisible();
  await expect(page.getByRole('table', { name: 'Telefon i tablet' })).toBeVisible();
  await expect(page.getByRole('rowheader', { name: 'VoiceOver + Chrome' })).toBeVisible();
});

test('external links: new tab, rel, icon first, hidden text, name starts with the visible text', async ({ page }) => {
  for (const path of ['/test-setups', '/dates/06']) {
    await page.goto(path);
    const links = page.locator('main a[href^="http"]');
    const count = await links.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const link = links.nth(i);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener');
      const first = link.locator('.icon-link-inner > :first-child');
      await expect(first).toHaveAttribute('aria-hidden', 'true');
      await expect(first).toHaveAttribute('focusable', 'false');
      const visible = (await link.locator('.icon-link-text').evaluate((el) => {
        const clone = el.cloneNode(true) as HTMLElement;
        clone.querySelectorAll('.sr-only-inline').forEach((s) => s.remove());
        return clone.textContent ?? '';
      })).trim().replace(/\s+/g, ' ');
      const name = (await link.ariaSnapshot()).match(/link "(.*)"/)?.[1] ?? '';
      expect(name.startsWith(visible)).toBe(true);
      expect(name.endsWith(' (otwiera się w nowej karcie)')).toBe(true);
      expect(name).not.toMatch(/\s[,:.)]/);
    }
  }
  await page.goto('/test-setups');
  await expect(page.getByRole('link', { name: 'WebAIM, Screen Reader User Survey #11 (otwiera się w nowej karcie)' })).toHaveAttribute('hreflang', 'en');
});

test('tooltip: shown on keyboard focus and hover, below the link, Esc hides it, hidden from screen readers', async ({ page }) => {
  await page.goto('/test-setups');
  const link = page.getByRole('link', { name: /^WebAIM/ });
  const tip = link.locator('.external-tooltip');
  await expect(tip).toHaveAttribute('aria-hidden', 'true');
  await expect(tip).toBeHidden();

  await link.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(link).toBeFocused();
  await expect(tip).toBeVisible();
  await expect(tip).toHaveText('Otwiera się w nowej karcie');
  // Below the whole link, also when its text wraps: never over any part of it (1.4.13).
  for (const width of [800, 320]) {
    await page.setViewportSize({ width, height: 800 });
    const [l, t] = [await link.boundingBox(), await tip.boundingBox()];
    const textBottom = await link.locator('.icon-link-text').evaluate((el) => Math.max(...[...el.getClientRects()].map((r) => r.bottom)));
    expect(t!.y).toBeGreaterThanOrEqual(l!.y + l!.height - 1);
    // Both values are measured from the top of the window.
    expect(t!.y).toBeGreaterThanOrEqual(textBottom - 1);
  }
  await page.setViewportSize({ width: 1280, height: 720 });

  await page.keyboard.press('Escape');
  await expect(tip).toBeHidden();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(tip).toBeVisible();

  await page.mouse.move(0, 0);
  await link.blur();
  await link.hover();
  await expect(tip).toBeVisible();
  await tip.hover();
  await expect(tip).toBeVisible();
});

test('320 px: no sideways scrolling on the info pages', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of ['/about', '/test-setups']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
});
