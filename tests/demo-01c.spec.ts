/**
 * Test 1C „Trzy kółka” (docs/scenarios/date-01.md, section 6).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingsText, expectNarrowOk, expectDemoLinks } from './helpers/demo';

const TEST = '/demo/01/1c';
const FIXED = '/demo/01/1c-fixed';
const OPTIONS = ['Telefon', 'E-mail', 'SMS'];

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, group „Jak wolisz się kontaktować?” with three options, decorative icons`, async ({ page }) => {
    await expectFrame(page, path, `Test 1C: Trzy kółka · ${version} · Randka w ciemno z formularzem`, 'Jak wolisz się kontaktować?', 'Randka 1');
    const group = page.getByRole('group', { name: 'Jak wolisz się kontaktować?' });
    await expect(group.getByRole('radio')).toHaveCount(3);
    await expect(group.locator('svg')).toHaveCount(3);
    for (const svg of await group.locator('svg').all()) await expect(svg).toHaveAttribute('aria-hidden', 'true');
    await expect(page.getByRole('status')).toBeEmpty();
  });

  test(`${path}: „Zapisz” without a choice says „Najpierw wybierz opcję.”, focus stays`, async ({ page }) => {
    await page.goto(path);
    const button = page.getByRole('button', { name: 'Zapisz' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Najpierw wybierz opcję.');
    await expect(button).toBeFocused();
  });
}

test('test version: the bug (6.2): options without any name; „Zapisano: opcja 2”', async ({ page }) => {
  await page.goto(TEST);
  const radios = page.getByRole('radio');
  for (let i = 0; i < 3; i++) await expect(radios.nth(i)).toHaveAccessibleName('');
  await expect(page.locator('[data-demo-01-choice] label')).toHaveCount(0);
  for (const text of OPTIONS) await expect(page.locator('[data-demo-01-choice]')).not.toContainText(text);
  await radios.nth(1).check();
  await page.getByRole('button', { name: 'Zapisz' }).click();
  await expect(page.getByRole('status')).toHaveText('Zapisano: opcja 2');
});

test('corrected version (6.3): each option has a label with its text; „Zapisano: E-mail”', async ({ page }) => {
  await page.goto(FIXED);
  for (const name of OPTIONS) await expect(page.getByRole('radio', { name, exact: true })).toBeVisible();
  await page.getByText('E-mail', { exact: true }).click();
  await expect(page.getByRole('radio', { name: 'E-mail' })).toBeChecked();
  await page.getByRole('button', { name: 'Zapisz' }).click();
  await expect(page.getByRole('status')).toHaveText('Zapisano: E-mail');
});

test('radio buttons are 24 × 24 px themselves (the bare button is the only target in the test version)', async ({ page }) => {
  for (const path of [TEST, FIXED]) {
    await page.goto(path);
    for (const radio of await page.getByRole('radio').all()) {
      const box = (await radio.boundingBox())!;
      expect(box.width).toBeGreaterThanOrEqual(24);
      expect(box.height).toBeGreaterThanOrEqual(24);
    }
  }
});

test('only one bug: option labels are the only difference („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) =>
    main.querySelectorAll('[data-demo-01-choice] label').forEach((label) => {
      label.querySelector('[data-option-text]')?.remove();
      const span = document.createElement('span');
      for (const attr of label.attributes) span.setAttribute(attr.name, attr.value);
      span.append(...label.childNodes);
      label.replaceWith(span);
    }),
  );
  expect(fixed).toBe(test_);
});

test('axe: the test version fails only on labels, the corrected version passes', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual(['label']);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings: only this version', async ({ page }) => {
  const testReadings = await readingsText(page, TEST);
  expect(testReadings).toContain('Przycisk opcji, niezaznaczony, 1 z 3.” Bez nazwy opcji');
  expect(testReadings).not.toContain('Telefon, przycisk opcji');
  expect(await readingsText(page, FIXED)).toContain('Telefon, przycisk opcji, niezaznaczony, 1 z 3.');
});

test('„Co sprawdzić”: three groups, the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:', 'NVDA:', 'VoiceOver:', 'TalkBack:']) expect(steps).toContain(text);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link only on the test page', async ({ page }) => {
  await expectDemoLinks(page, 1, '1c', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
