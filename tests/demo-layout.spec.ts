/**
 * Demo page frame after D-104 and D-105:
 * - order: breadcrumbs → h1 → „Wróć do randki N” → banner → (stage line) → „Ten formularz niczego nie
 *   wysyła…” → „Co sprawdzić” → context → form (the slot) → „Co mówi czytnik ekranu” → h2 „Co dalej z …?” → rating link,
 * - „Co sprawdzić” remembers its state in sessionStorage for the test (all its pages), collapsed by default,
 *   and works as before without sessionStorage,
 * - the rating link (filled button with the flag icon) on every page, corrected versions included,
 *   landing on a „Twój werdykt” group with focus; the heading in the candidate's form,
 * - print: the filled button has no fill.
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import { readdirSync } from 'node:fs';

const FEMALE_DATES = ['02', '05', '07', '09'];
const ALL_DEMO_PAGES = readdirSync('src/pages/demo', { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) => readdirSync(`src/pages/demo/${d.name}`).filter((f) => f.endsWith('.astro')).map((f) => `/demo/${d.name}/${f.replace(/\.astro$/, '')}`));

const steps = (page: Page) => page.locator('details[data-test-steps]');

/** Document order of the frame's parts (each must exist once, in this order). */
const frameOrder = (page: Page) =>
  page.evaluate(() => {
    const main = document.querySelector('main')!;
    const parts: [string, Element | null][] = [
      ['h1', main.querySelector('h1')],
      ['back', [...main.querySelectorAll('a')].find((a) => /^Wróć do randki \d$/.test(a.textContent!.trim())) ?? null],
      ['banner', main.querySelector('[data-demo-banner]')],
      ['stage', main.querySelector('[data-demo-stage]')],
      ['notice', [...main.querySelectorAll('p')].find((p) => p.textContent!.startsWith('Ten formularz niczego nie wysyła')) ?? null],
      ['steps', main.querySelector('details[data-test-steps]')],
      ['context', main.querySelector('details[data-test-steps] ~ p.text-lg')],
      ['readings', main.querySelector('[data-demo-readings]')],
      ['heading', main.querySelector('[data-demo-next-heading]')],
      ['rate', main.querySelector('[data-demo-rate-link]')],
    ];
    const present = parts.filter(([, el]) => el) as [string, Element][];
    const sorted = [...present].sort(([, a], [, b]) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    return { present: present.map(([n]) => n), sorted: sorted.map(([n]) => n) };
  });

for (const path of ['/demo/06/6a', '/demo/06/6a-fixed', '/demo/07/7a-2', '/demo/06/6d']) {
  test(`${path}: frame order (D-104)`, async ({ page }) => {
    await page.goto(path);
    const { present, sorted } = await frameOrder(page);
    expect(sorted).toEqual(present);
    for (const part of ['h1', 'back', 'banner', 'notice', 'steps', 'context', 'readings', 'heading', 'rate']) expect(present, path).toContain(part);
    if (path.includes('7a-2')) expect(present).toContain('stage');
    // The context sentence follows „Co sprawdzić” and comes before the form.
    const contextAfterSteps = await page.evaluate(() => {
      const details = document.querySelector('details[data-test-steps]')!;
      const next = details.nextElementSibling?.tagName === 'SCRIPT' ? details.nextElementSibling.nextElementSibling : details.nextElementSibling;
      return next?.classList.contains('text-lg') ?? false;
    });
    expect(contextAfterSteps).toBe(true);
  });
}

test('every demo page: „Co dalej z …?” in the candidate’s form, then the rating link to a verdict group of its date (D-105)', async ({ page }) => {
  expect(ALL_DEMO_PAGES.length).toBeGreaterThan(90);
  const anchors = new Map<string, string>();
  for (const path of ALL_DEMO_PAGES) {
    const slug = path.split('/')[2];
    const female = FEMALE_DATES.includes(slug);
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 2, name: female ? 'Co dalej z kandydatką?' : 'Co dalej z kandydatem?' }), path).toBeVisible();
    const rate = page.locator('[data-demo-rate-link] a');
    await expect(rate, path).toHaveAccessibleName(female ? 'Wróć do randki i oceń kandydatkę' : 'Wróć do randki i oceń kandydata');
    const href = (await rate.getAttribute('href'))!;
    expect(href, path).toMatch(new RegExp(`^/dates/${slug}#werdykt-[0-9a-z-]+$`));
    anchors.set(path, href);
    // Flag icon before the text, hidden from screen readers.
    await expect(rate.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  }
  // Every target exists on its date page.
  const datePages = new Map<string, string>();
  for (const [path, href] of anchors) {
    const [url, id] = href.split('#');
    if (!datePages.has(url)) datePages.set(url, await (await page.request.get(url)).text());
    expect(datePages.get(url), path).toContain(`id="${id}"`);
  }
});

test('corrected pages rate to the test version’s group; staged tests and 7E to the card’s first group (D-105)', async ({ page }) => {
  for (const [path, href] of [
    ['/demo/06/6a-fixed', '/dates/06#werdykt-6a'],
    ['/demo/01/1c-fixed', '/dates/01#werdykt-1c'],
    ['/demo/07/7a-fixed', '/dates/07#werdykt-7a-1'],
    ['/demo/07/7c-fixed', '/dates/07#werdykt-7c-1'],
    ['/demo/08/8a-fixed', '/dates/08#werdykt-8a-1'],
    ['/demo/07/7e-fixed-focus', '/dates/07#werdykt-7e'],
    ['/demo/07/7e-fixed-status', '/dates/07#werdykt-7e'],
  ]) {
    await page.goto(path);
    await expect(page.locator('[data-demo-rate-link] a'), path).toHaveAttribute('href', href);
  }
});

for (const [from, id] of [
  ['/demo/06/6a-fixed', 'werdykt-6a'],
  ['/demo/07/7a-fixed', 'werdykt-7a-1'],
  ['/demo/07/7e-fixed-status', 'werdykt-7e'],
]) {
  test(`${from}: the rating link lands on the verdict group with focus, as from the test version (D-042, D-058)`, async ({ page }) => {
    await page.goto(from);
    await page.locator('[data-demo-rate-link] a').click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    const group = page.locator(`#${id}`);
    await expect(group).toBeFocused();
    await expect(group).toBeInViewport();
    await expect(group).toHaveAccessibleName(/^Twój werdykt: test /);
  });
}

test('„Co sprawdzić”: collapsed by default, remembered after reload and on the other version, per test (D-104)', async ({ page }) => {
  await page.goto('/demo/06/6a');
  await expect(steps(page)).not.toHaveAttribute('open');
  await steps(page).locator('summary').click();
  await expect(steps(page)).toHaveAttribute('open', '');
  await page.reload();
  await expect(steps(page)).toHaveAttribute('open', '');
  await page.goto('/demo/06/6a-fixed');
  await expect(steps(page)).toHaveAttribute('open', '');
  // Another test keeps its own state.
  await page.goto('/demo/06/6b');
  await expect(steps(page)).not.toHaveAttribute('open');
  // Closing on the corrected version closes it for the test version too.
  await page.goto('/demo/06/6a-fixed');
  await steps(page).locator('summary').click();
  await expect(steps(page)).not.toHaveAttribute('open');
  await page.goto('/demo/06/6a');
  await expect(steps(page)).not.toHaveAttribute('open');
});

test('„Co sprawdzić”: shared by all stages of a staged test (D-104)', async ({ page }) => {
  await page.goto('/demo/07/7a-1');
  await steps(page).locator('summary').click();
  for (const path of ['/demo/07/7a-2', '/demo/07/7a-3', '/demo/07/7a-fixed']) {
    await page.goto(path);
    await expect(steps(page), path).toHaveAttribute('open', '');
  }
});

test('„Co sprawdzić”: open before the first paint, not opened by a later script (no flicker)', async ({ page }) => {
  await page.goto('/demo/06/6a');
  await steps(page).locator('summary').click();
  // State right when the element is parsed: a MutationObserver installed before any page script.
  await page.addInitScript(() => {
    (window as unknown as { firstSeen: boolean | null }).firstSeen = null;
    new MutationObserver((_, observer) => {
      const details = document.querySelector('details[data-test-steps]') as HTMLDetailsElement | null;
      const script = details?.nextElementSibling;
      if (details && script && script.tagName === 'SCRIPT' && document.querySelector('main form')) {
        (window as unknown as { firstSeen: boolean }).firstSeen = details.open;
        observer.disconnect();
      }
    }).observe(document, { childList: true, subtree: true });
  });
  await page.reload();
  expect(await page.evaluate(() => (window as unknown as { firstSeen: boolean | null }).firstSeen)).toBe(true);
});

test('„Co sprawdzić”: without sessionStorage it works as before (collapsed, opens, no errors)', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', {
      get() {
        throw new DOMException('blocked', 'SecurityError');
      },
    });
  });
  await page.goto('/demo/06/6a');
  await expect(steps(page)).not.toHaveAttribute('open');
  await steps(page).locator('summary').click();
  await expect(steps(page)).toHaveAttribute('open', '');
  await expect(steps(page)).toContainText('Mysz');
  await page.reload();
  await expect(steps(page)).not.toHaveAttribute('open');
  expect(errors).toEqual([]);
});

test('rating link: a filled button, at least 44 px high, focus visible; print: no fill (D-105)', async ({ page }) => {
  await page.goto('/demo/06/6a');
  const rate = page.locator('[data-demo-rate-link] a');
  const box = (await rate.boundingBox())!;
  expect(box.height).toBeGreaterThanOrEqual(44);
  expect(await rate.evaluate((a) => getComputedStyle(a).backgroundColor)).toBe('rgb(143, 29, 79)');
  expect(await rate.evaluate((a) => getComputedStyle(a).color)).toBe('rgb(255, 255, 255)');
  await rate.focus();
  expect(await rate.evaluate((a) => getComputedStyle(a).outlineStyle)).toBe('solid');
  await page.emulateMedia({ media: 'print' });
  expect(await rate.evaluate((a) => getComputedStyle(a).backgroundColor)).toBe('rgb(255, 255, 255)');
  expect(await rate.evaluate((a) => getComputedStyle(a).color)).toBe('rgb(0, 0, 0)');
  expect(await page.getByRole('heading', { name: 'Co dalej z kandydatem?' }).evaluate((h) => getComputedStyle(h).color)).toBe('rgb(0, 0, 0)');
});

test('rating link in dark mode: dark text on a light pink fill (D-105)', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/demo/07/7b-fixed');
  const rate = page.locator('[data-demo-rate-link] a');
  expect(await rate.evaluate((a) => getComputedStyle(a).backgroundColor)).toBe('rgb(255, 156, 198)');
  expect(await rate.evaluate((a) => getComputedStyle(a).color)).toBe('rgb(22, 18, 26)');
});
