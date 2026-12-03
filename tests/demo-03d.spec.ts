/**
 * Test 3D „Tak, chętnie spotkam się…” (docs/scenarios/date-03.md, section 7).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes } from './helpers/demo';

const TEST = '/demo/03/3d';
const FIXED = '/demo/03/3d-fixed';
const OPTIONS = ['Tak, chętnie spotkam się ponownie', 'Tak, chętnie spotkam się ponownie, ale jako znajomi', 'Nie, dziękuję'];

/** For each option text: is it cut (wider than its box), and how many lines high is it. */
const optionBoxes = (page: Page) =>
  page.locator('[data-option-text]').evaluateAll((spans) =>
    spans.map((s) => ({
      cut: s.scrollWidth > s.clientWidth,
      lines: Math.round(s.getBoundingClientRect().height / parseFloat(getComputedStyle(s).lineHeight)),
    })),
  );

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, group with its legend, full option texts in the code, „Zapisano: …”`, async ({ page }) => {
    await expectFrame(page, path, `Test 3D: Tak, chętnie spotkam się… · ${version} · Randka w ciemno z formularzem`, 'Czy spotkamy się znowu?', 'Randka 3');
    await expect(page.getByText('Pan Ankieta zadaje najważniejsze pytanie.', { exact: true })).toBeVisible();
    const group = page.getByRole('group', { name: 'Czy spotkamy się znowu?' });
    for (const name of OPTIONS) await expect(group.getByRole('radio', { name, exact: true })).toHaveCount(1);
    const button = page.getByRole('button', { name: 'Wyślij ankietę' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Najpierw wybierz opcję.');
    await group.getByRole('radio', { name: OPTIONS[1], exact: true }).check();
    await button.click();
    await expect(page.getByRole('status')).toHaveText(`Zapisano: ${OPTIONS[1]}`);
    await expect(button).toBeFocused();
  });
}

for (const width of [320, 1280]) {
  test(`${width} px: test version cuts the first two options (7.7), the corrected version shows them in full`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(TEST);
    const cut = await optionBoxes(page);
    expect(cut.map((o) => o.cut)).toEqual([true, true, false]);
    expect(cut.every((o) => o.lines === 1)).toBe(true);
    // Both cut options show the same width of text, so they look the same.
    const widths = await page.locator('[data-option-text]').evaluateAll((s) => s.slice(0, 2).map((x) => x.clientWidth));
    expect(widths[0]).toBe(widths[1]);
    await page.goto(FIXED);
    const full = await optionBoxes(page);
    expect(full.every((o) => !o.cut)).toBe(true);
    expect(full[0].lines).toBeGreaterThan(1);
    expect(full[1].lines).toBeGreaterThan(1);
  });
}

test('only one bug: with the cut, the corrected page is the test page („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) => main.querySelectorAll('[data-option-text]').forEach((s) => s.setAttribute('class', 'truncate')));
  expect(fixed).toBe(test_);
});

test('axe: no rule catches cut option texts; both versions pass', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings from the PO tests (2026-12-03): one box, a line per screen reader, the closing comment; the same on both pages', async ({ page }) => {
  const box = {
    situation: 'Odczyt opcji',
    readers: [
      ['NVDA', '„Czy spotkamy się znowu?, grupa, Tak, chętnie spotkam się ponownie, przycisk opcji, niezaznaczony, 1 z 3”, „Tak, chętnie spotkam się ponownie, ale jako znajomi, przycisk opcji, zaznaczony, 2 z 3”'],
      ['VoiceOver', '„Tak, chętnie spotkam się ponownie, przycisk opcji, 1 z 3”, „Czy spotkamy się znowu?, grupa”, „Tak, chętnie spotkam się ponownie, ale jako znajomi, zaznaczone, przycisk opcji, 2 z 3”'],
      ['TalkBack', '„Niezaznaczono. W grupie opcji 1 z 3. Tak, chętnie spotkam się ponownie. Przycisk opcji. Czy spotkamy się znowu?”, „Zaznaczono. W grupie opcji 2 z 3. Tak, chętnie spotkam się ponownie, ale jako znajomi. Przycisk opcji.”'],
    ],
    after: 'Czytnik czyta pełny tekst opcji.',
  };
  expect(await readingBoxes(page, TEST)).toEqual([box]);
  expect(await readingBoxes(page, FIXED)).toEqual([box]);
});

test('„Co sprawdzić”: mouse (with 200% zoom), keyboard, screen reader and a look at the screen; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['powiększ stronę do 200%', 'Klawiatura (bez czytnika ekranu):', 'NVDA:', 'VoiceOver:', 'TalkBack:', 'spójrz na ekran']) expect(steps).toContain(text);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link only on the test page', async ({ page }) => {
  await expectDemoLinks(page, 3, '3d', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
