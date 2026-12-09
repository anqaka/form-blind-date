/**
 * Test 3F „Koperta zamiast słów” (docs/scenarios/date-03.md, section 9).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes } from './helpers/demo';

const TEST = '/demo/03/3f';
const FIXED = '/demo/03/3f-fixed';

/** The field's name as Chrome itself computes it (what DevTools and screen readers get). */
const chromeName = async (page: Page, selector: string) => {
  const cdp = await page.context().newCDPSession(page);
  const { root } = await cdp.send('DOM.getDocument');
  const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector });
  const { nodes } = await cdp.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false });
  return nodes[0].name?.value;
};

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, e-mail field, the empty-form message, then „Ankieta wysłana…”`, async ({ page }) => {
    await expectFrame(page, path, `Test 3F: Koperta zamiast słów · ${version} · Randka w ciemno z formularzem`, 'Zaproszenie na kolejną randkę', 'Randka 3');
    await expect(page.getByText('Pan Ankieta chce wysłać zaproszenie na kolejną randkę.', { exact: true })).toBeVisible();
    const field = page.locator('#email');
    await expect(field).toHaveAttribute('type', 'email');
    await expect(field).toHaveAttribute('autocomplete', 'email');
    const button = page.getByRole('button', { name: 'Wyślij ankietę' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Pusto? Napisz choć kilka słów.');
    await field.fill('ja@example.com');
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Ankieta wysłana. Pan Ankieta dziękuje i już szykuje kolejną.');
    await expect(button).toBeFocused();
    // The envelope is at least 3:1 (text colour) and the label at least 24 × 24 px (expectNarrowOk).
    await expect(page.locator('label[for="email"] svg')).toBeVisible();
  });
}

test('test version: the bug (9.2): the only label is the envelope, an image named „ikona”; the field is called „ikona”', async ({ page }) => {
  await page.goto(TEST);
  const icon = page.locator('label[for="email"] svg');
  await expect(icon).toHaveAttribute('role', 'img');
  await expect(icon).toHaveAttribute('aria-label', 'ikona');
  await expect(icon).not.toHaveAttribute('aria-hidden');
  await expect(page.locator('label[for="email"]')).toHaveText('');
  await expect(page.locator('#email')).toHaveAccessibleName('ikona');
  expect(await chromeName(page, '#email')).toBe('ikona');
});

test('corrected version (9.3): visible text label, the envelope hidden as decoration', async ({ page }) => {
  await page.goto(FIXED);
  await expect(page.locator('label[for="email"]')).toHaveText('E-mail na kolejne zaproszenie');
  const icon = page.locator('label[for="email"] svg');
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  await expect(icon).not.toHaveAttribute('role');
  await expect(page.locator('#email')).toHaveAccessibleName('E-mail na kolejne zaproszenie');
  expect(await chromeName(page, '#email')).toBe('E-mail na kolejne zaproszenie');
});

test('only one bug: with the test label, the corrected page is the test page („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) => {
    const label = main.querySelector('label[for="email"]')!;
    label.querySelector(':scope > span:last-child')!.remove();
    label.innerHTML = label.innerHTML.replace('aria-hidden="true"', 'role="img" aria-label="ikona"');
  });
  expect(fixed).toBe(test_);
});

test('axe: the field has a name („ikona”), so the scanner finds nothing; the corrected version passes', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings from the PO tests (2026-12-03): NVDA and TalkBack together, then VoiceOver (the DevTools result stays in the scenario, D-055)', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    { situation: 'Wejście w pole', readers: [['NVDA i TalkBack', '„Ikona, pole edycji”'], ['VoiceOver', '„ikona, e-mail”']] },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Wejście w pole',
      readers: [
        ['NVDA i TalkBack', '„E-mail na kolejne zaproszenie, pole edycji”'],
        ['VoiceOver', '„E-mail na kolejne zaproszenie, e-mail”'],
      ],
    },
  ]);
});

test('„Co sprawdzić”: tools first (D-055), then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  expect(steps).toContain('W DevTools (panel Accessibility) sprawdź „Nazwę” pola i tekst alternatywny ikony.');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 3, '3f', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
