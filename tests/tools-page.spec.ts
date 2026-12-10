/**
 * „Narzędzia” (/tools), the whole page (D-055, D-101; docs/pages/tools.md accepted by the PO 2026-12-10):
 * - every line of docs/pages/tools.md is on the page word for word, no team notes,
 * - every anchor from the curly brackets exists, h2 sections and h3 only in „Czytniki ekranu”,
 * - date 5 („Twoja notatka”) and test 8A link to their sections,
 * - external links open in a new tab and say so (D-049), English names in lang="en" (D-057),
 * - tables: column and row headers, a named focusable scroll box; 320 px without sideways scrolling,
 * - keys in <kbd>, attribute names in <code>.
 */
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { toolsPage } from '../src/data/toolsPage';

const MD = readFileSync('docs/pages/tools.md', 'utf8');
const PAGE_MD = MD.slice(MD.indexOf('\n# Narzędzia\n') + 1);

const plain = (t: string) =>
  t
    .replace(/\{en:([^}]+)\}/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/** Every text line of the page part of the Markdown, without team notes, list marks and anchors. */
const mdTexts = (): string[] =>
  PAGE_MD.split('\n')
    .map((l) => l.trim())
    .filter((l) => l && l !== '---' && !l.startsWith('🔧') && !/^\|[-| ]+\|$/.test(l))
    .flatMap((l) => (l.startsWith('|') ? l.slice(1, -1).split(' | ') : [l]))
    .map((l) => plain(l.replace(/^#+\s*/, '').replace(/\s*\{#[\w-]+\}$/, '').replace(/^(\d+\.|-)\s+/, '')));

const ANCHORS = [...PAGE_MD.matchAll(/\{#([\w-]+)\}/g)].map((m) => m[1]);

test('/tools: the whole text word for word from docs/pages/tools.md, no team notes, no „Treść w przygotowaniu”', async ({ page }) => {
  await page.goto('/tools');
  const text = await page.locator('main').evaluate((el) => {
    const clone = el.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.sr-only-inline, .external-tooltip, script, nav').forEach((n) => n.remove());
    return (clone.textContent ?? '').replace(/\s+/g, ' ');
  });
  const texts = mdTexts();
  expect(texts.length).toBeGreaterThan(100);
  expect(texts.filter((t) => !text.includes(t))).toEqual([]);
  expect(text).not.toContain('🔧');
  expect(text).not.toContain('Notatka dla zespołu');
  expect(text).not.toContain('Treść w przygotowaniu');
  expect(text).not.toContain('[IMIĘ');
});

test('/tools: the data file matches the Markdown (no section missing)', () => {
  const headings = toolsPage.filter((b) => b.type === 'h2' || b.type === 'h3').map((b) => ('id' in b ? b.id : ''));
  expect(headings).toEqual(ANCHORS);
});

test('/tools: every anchor exists; h2 sections, h3 only inside „Czytniki ekranu”', async ({ page }) => {
  await page.goto('/tools');
  expect(ANCHORS).toEqual([
    'zanim-zaczniesz', 'klawiatura', 'skanery', 'wtyczka-audytowa', 'drzewo-dostepnosci', 'kontrast', 'czytniki-ekranu',
    'kroki', 'jak-dojsc-do-pola', 'dokumentacja-czytnikow', 'nvda', 'voiceover-macos', 'voiceover-ios', 'talkback',
    'powiekszenie', 'filtry-kolorow', 'autouzupelnianie', 'sterowanie-glosem', 'wiecej',
  ]);
  for (const id of ANCHORS) await expect(page.locator(`#${id}`)).toHaveCount(1);
  await expect(page.locator('main h1')).toHaveText('Narzędzia');
  await expect(page.locator('main h2')).toHaveCount(12);
  const h3 = page.locator('main h3');
  await expect(h3).toHaveCount(7);
  for (const h of await h3.all()) expect(await h.evaluate((el) => el.closest('section[id]')?.parentElement?.closest('#czytniki-ekranu') !== null)).toBe(true);
  await expect(page.getByRole('heading', { level: 2, name: 'Drzewo dostępności w DevTools' }).locator('[lang="en"]')).toHaveText('DevTools');
});

test('date 5 „Twoja notatka” → #autouzupelnianie; test 8A → #filtry-kolorow; the section is in view', async ({ page }) => {
  await page.goto('/demo/05/5a');
  const note = page.locator('a[href="/tools#autouzupelnianie"]');
  await expect(note).toHaveCount(1);
  await page.goto('/demo/08/8a-1');
  await expect(page.locator('a[href="/tools#filtry-kolorow"]')).toHaveCount(1);
  await page.goto('/tools#autouzupelnianie');
  await expect(page.getByRole('heading', { level: 2, name: 'Autouzupełnianie w przeglądarce' })).toBeInViewport();
  await page.goto('/tools#filtry-kolorow');
  await expect(page.getByRole('heading', { level: 2, name: 'Filtry kolorów i skala szarości' })).toBeInViewport();
});

test('/tools: external links open in a new tab and say so; internal links are plain', async ({ page }) => {
  await page.goto('/tools');
  const external = page.locator('main a[href^="http"]');
  await expect(external).toHaveCount(19);
  for (const link of await external.all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    await expect(link.locator('.sr-only-inline')).toHaveText(' (otwiera się w nowej karcie)');
    await expect(link).toHaveAccessibleName(/^\S.* \(otwiera się w nowej karcie\)$/);
    await expect(link.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  }
  for (const href of ['/test-setups', '#drzewo-dostepnosci']) {
    const link = page.locator(`main a[href="${href}"]`).first();
    await expect(link).not.toHaveAttribute('target', /.*/);
  }
  await expect(page.locator('[data-reader-docs] a')).toHaveCount(6);
});

test('/tools: Colour Contrast Analyser and the DevTools overview link out (PO 2026-12-10)', async ({ page }) => {
  await page.goto('/tools');
  await expect(page.locator('#kontrast').getByRole('link', { name: 'Colour Contrast Analyser (otwiera się w nowej karcie)' })).toHaveAttribute('href', 'https://vispero.com/colour-contrast-analyser/');
  await expect(page.locator('#wiecej').getByRole('link', { name: 'Chrome DevTools: przegląd (otwiera się w nowej karcie)' })).toHaveAttribute('href', 'https://developer.chrome.com/docs/devtools/overview?hl=pl');
});

for (const path of ['/demo/01/1b', '/demo/01/1b-fixed', '/demo/02/2b', '/demo/02/2b-fixed']) {
  test(`${path}: „narzędziem do kontrastu” in „Co sprawdzić” links to /tools#kontrast`, async ({ page }) => {
    await page.goto(path);
    await page.locator('details[data-test-steps] summary').click();
    const link = page.locator('details[data-test-steps]').getByRole('link', { name: 'narzędziem do kontrastu', exact: true });
    await expect(link).toHaveAttribute('href', '/tools#kontrast');
    await expect(link).not.toHaveAttribute('target', /.*/);
  });
}

test('/tools: English names in lang="en"; keys in <kbd>, attributes in <code>', async ({ page }) => {
  await page.goto('/tools');
  const en = new Set(await page.locator('main [lang="en"]').allTextContents());
  for (const word of ['DevTools', 'axe DevTools', 'WAVE', 'ARC Toolkit', 'Lighthouse', 'Accessibility Audit Helper', 'Colour Contrast Analyser', 'VoiceOver', 'TalkBack', 'Voice Access', 'Touch ID', 'NV Access', 'Elements', 'Achromatopsia', 'Vispero']) {
    expect(en, word).toContain(word);
  }
  const kbd = await page.locator('main kbd').allTextContents();
  for (const key of ['Tab', 'Shift', 'Ctrl', 'NVDA', 'VO', 'Esc', 'Insert']) expect(kbd).toContain(key);
  const code = await page.locator('main code').allTextContents();
  expect(code).toEqual(expect.arrayContaining(['autocomplete', 'aria-describedby', 'chrome://settings/addresses']));
  expect(code).not.toContain('Tab');
});

test('/tools: tables have column and row headers inside a named, focusable scroll box', async ({ page }) => {
  await page.goto('/tools');
  const tables = page.locator('main table');
  await expect(tables).toHaveCount(8);
  for (const table of await tables.all()) {
    expect(await table.locator('thead th[scope="col"]').count()).toBeGreaterThan(1);
    expect(await table.locator('tbody tr').count()).toBe(await table.locator('tbody th[scope="row"]').count());
    const box = table.locator('xpath=..');
    await expect(box).toHaveAttribute('role', 'region');
    await expect(box).toHaveAttribute('tabindex', '0');
    await expect(box).toHaveAccessibleName(/, tabela$/);
  }
  await expect(page.getByRole('region', { name: 'Skanery dostępności, tabela' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'NVDA (Windows), tabela' })).toBeVisible();
});

test('/tools at 320 px: no sideways scrolling of the page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/tools');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
