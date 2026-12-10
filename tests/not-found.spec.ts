/**
 * Page 404 „Nie ma takiej strony” (docs/pages/404.md): an address that does not exist shows it with
 * status 404 in the preview of the built site (Netlify does the same with dist/404.html).
 * One h1, the tab title, noindex, no breadcrumbs, links to existing pages, 320 px. Axe: tests/axe.spec.ts.
 */
import { test, expect } from '@playwright/test';

const MISSING = '/nie-ma-takiej-strony';

test('a missing address answers 404 with the page „Nie ma takiej strony”', async ({ page }) => {
  const response = await page.goto(MISSING);
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle('Nie ma takiej strony · Randka w ciemno z formularzem');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Nie ma takiej strony');
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('Gdzie dalej?');
  await expect(page.locator('main')).toContainText('Ally: „Czekam i czekam, a pod tym adresem nikt się nie pojawił. Wygląda na to, że ta randka się nie odbędzie”.');
  await expect(page.locator('main')).toContainText('Strona mogła zmienić adres albo nigdy nie istniała. Sprawdź, czy adres jest wpisany poprawnie.');
  await expect(page.locator('main')).not.toContainText('404');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.getByRole('navigation', { name: 'Ścieżka nawigacyjna' })).toHaveCount(0);
});

test('404: the links lead to pages that exist', async ({ page }) => {
  await page.goto(MISSING);
  const expected = [
    ['Strona startowa', '/'],
    ['Wszystkie randki', '/dates'],
    ['Bilans randek', '/summary'],
    ['Narzędzia', '/tools'],
    ['daj znać', '/about#kontakt'],
  ] as const;
  const main = page.locator('main');
  for (const [name, href] of expected) {
    const link = main.getByRole('link', { name, exact: true });
    await expect(link).toHaveAttribute('href', href);
    await expect(link).not.toHaveAttribute('target', /.*/);
    const response = await page.request.get(href.split('#')[0]);
    expect(response.status(), href).toBe(200);
  }
  for (const name of ['Strona startowa', 'Wszystkie randki', 'Bilans randek', 'Narzędzia']) {
    expect((await main.getByRole('link', { name, exact: true }).boundingBox())!.height).toBeGreaterThanOrEqual(24);
  }
  await main.getByRole('link', { name: 'daj znać', exact: true }).click();
  await expect(page).toHaveURL(/\/about#kontakt$/);
});

test('404 at 320 px: no sideways scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(MISSING);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
