/**
 * „Tryb ciemny” button (D-106): a real button with aria-pressed that always says the real mode,
 * the choice saved in localStorage and applied on every page before the first paint, the system
 * mode without a choice, blocked storage, print black on white, narrow screens, axe in the chosen modes.
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { THEME_KEY } from '../src/scripts/themeKey';

const DARK_BG = 'rgb(22, 18, 26)';
const LIGHT_BG = 'rgb(255, 255, 255)';

const toggle = (page: Page) => page.getByRole('button', { name: 'Tryb ciemny' });
const bodyBg = (page: Page) => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
const theme = (page: Page) => page.evaluate(() => document.documentElement.dataset.theme ?? null);

for (const colorScheme of ['light', 'dark'] as const) {
  test(`without a choice the page follows the system (${colorScheme}), aria-pressed says it`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    await expect(toggle(page)).toHaveAttribute('aria-pressed', String(colorScheme === 'dark'));
    expect(await theme(page)).toBeNull();
    expect(await bodyBg(page)).toBe(colorScheme === 'dark' ? DARK_BG : LIGHT_BG);
  });
}

test('the button: real <button type="button"> in the header, visible text, moon icon hidden, 44 px high', async ({ page }) => {
  await page.goto('/');
  const button = page.locator('header').getByRole('button', { name: 'Tryb ciemny', exact: true });
  await expect(button).toHaveCount(1);
  await expect(button).toHaveAttribute('type', 'button');
  await expect(button).toHaveText('Tryb ciemny');
  const icon = button.locator('svg').first();
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  await expect(icon).toHaveAttribute('focusable', 'false');
  expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  // No live region: aria-pressed announces the change.
  await expect(page.locator('header [role="status"], header [aria-live]')).toHaveCount(0);
  // Reachable with Tab after the main navigation.
  await page.getByRole('link', { name: 'Bilans randek', exact: true }).focus();
  await page.keyboard.press('Tab');
  await expect(button).toBeFocused();
  const outline = await button.evaluate((b) => getComputedStyle(b).outlineStyle);
  expect(outline).toBe('solid');
});

test('the state is visible: switch off (empty, knob left) / on (filled, knob right), larger than an icon, hidden from readers', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const off = toggle(page).locator('[data-toggle-off] svg');
  const on = toggle(page).locator('[data-toggle-on] svg');
  await expect(off).toBeVisible();
  await expect(on).toBeHidden();
  await expect(off.locator('circle')).toHaveAttribute('cx', '11');
  await expect(off.locator('rect')).toHaveAttribute('fill', 'none');
  // About twice the size of a 1.25em icon: 2.5em wide.
  const fontSize = await toggle(page).evaluate((b) => parseFloat(getComputedStyle(b).fontSize));
  expect((await off.boundingBox())!.width).toBeCloseTo(fontSize * 2.5, 0);
  await toggle(page).click();
  await expect(on).toBeVisible();
  await expect(off).toBeHidden();
  await expect(on.locator('circle')).toHaveAttribute('cx', '29');
  await expect(on.locator('rect')).toHaveAttribute('fill', 'currentColor');
  for (const icon of await toggle(page).locator('svg').all()) await expect(icon).toHaveAttribute('aria-hidden', 'true');
  // The name stays the same: the drawing adds no text.
  await expect(toggle(page)).toHaveAccessibleName('Tryb ciemny');
});

test('click: dark mode, saved, kept after reload and on other pages including demos; click again: light', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await toggle(page).click();
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  expect(await theme(page)).toBe('dark');
  expect(await bodyBg(page)).toBe(DARK_BG);
  expect(await page.evaluate((k) => localStorage.getItem(k), THEME_KEY)).toBe('dark');

  await page.reload();
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  expect(await bodyBg(page)).toBe(DARK_BG);

  for (const path of ['/dates/06', '/demo/06/6a', '/about']) {
    await page.goto(path);
    await expect(toggle(page), path).toHaveAttribute('aria-pressed', 'true');
    expect(await bodyBg(page), path).toBe(DARK_BG);
    // Native form controls follow the chosen mode too.
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), path).toBe('dark');
  }

  await toggle(page).click();
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
  expect(await bodyBg(page)).toBe(LIGHT_BG);
  await page.goto('/demo/06/6a');
  expect(await bodyBg(page)).toBe(LIGHT_BG);
  expect(await theme(page)).toBe('light');
});

test('the chosen light mode wins over a dark system', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/dates');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  await toggle(page).click();
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
  await page.reload();
  expect(await bodyBg(page)).toBe(LIGHT_BG);
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
  // The meta tag follows the choice, so the browser's canvas does too.
  await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'light');
});

test('a system change while the page is open: aria-pressed follows when nothing is chosen', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  expect(await bodyBg(page)).toBe(DARK_BG);
});

test('no flash: the saved mode is set by an inline script before the stylesheets', async ({ page }) => {
  await page.addInitScript((k) => localStorage.setItem(k, 'dark'), THEME_KEY);
  // Read data-theme as soon as <body> starts, before anything is painted.
  await page.addInitScript(() => {
    new MutationObserver((_, observer) => {
      if (document.body) {
        (window as unknown as { themeAtBody: string | undefined }).themeAtBody = document.documentElement.dataset.theme;
        observer.disconnect();
      }
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto('/dates/01');
  expect(await page.evaluate(() => (window as unknown as { themeAtBody: string | undefined }).themeAtBody)).toBe('dark');
  const order = await page.evaluate(() =>
    [...document.head.querySelectorAll('script, link[rel="stylesheet"]')].map((n) => n.tagName),
  );
  expect(order[0]).toBe('SCRIPT');
});

test('blocked localStorage: the system mode, the button still works until reload, no errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    const blocked = () => {
      throw new DOMException('blocked', 'SecurityError');
    };
    Storage.prototype.getItem = blocked;
    Storage.prototype.setItem = blocked;
  });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  await toggle(page).click();
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
  expect(await bodyBg(page)).toBe(LIGHT_BG);
  await page.reload();
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});

test('print: black on white with the dark mode chosen, the button hidden', async ({ page }) => {
  await page.addInitScript((k) => localStorage.setItem(k, 'dark'), THEME_KEY);
  await page.goto('/demo/06/6a-fixed');
  await page.emulateMedia({ media: 'print' });
  expect(await bodyBg(page)).toBe(LIGHT_BG);
  expect(await page.evaluate(() => getComputedStyle(document.body).color)).toBe('rgb(0, 0, 0)');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe('light');
  await expect(toggle(page)).toBeHidden();
});

test('320 px: the header wraps, no horizontal scrolling, the button fits', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of ['/', '/dates/06', '/demo/06/6a']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(320);
    const box = (await toggle(page).boundingBox())!;
    expect(box.x + box.width, path).toBeLessThanOrEqual(320);
  }
});

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

// The chosen mode against the opposite system mode: the tokens must follow the choice.
for (const [system, chosen] of [
  ['light', 'dark'],
  ['dark', 'light'],
] as const) {
  for (const path of ['/', '/dates/06', '/demo/06/6a-fixed', '/demo/06/6d']) {
    test(`${path}: no axe violations with ${chosen} mode chosen (system ${system})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: system });
      await page.addInitScript(([k, v]) => localStorage.setItem(k, v), [THEME_KEY, chosen] as const);
      await page.goto(path);
      await expect(toggle(page)).toHaveAttribute('aria-pressed', String(chosen === 'dark'));
      await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
      const result = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      expect(result.passes.length).toBeGreaterThan(20);
      expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([]);
    });
  }
}
