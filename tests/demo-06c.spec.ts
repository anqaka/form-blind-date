/**
 * Test 6C „Kiedy jedziemy?” (docs/scenarios/date-06.md, section 6; product.md 6).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';

const TEST = '/demo/06/6c';
const FIXED = '/demo/06/6c-fixed';

const field = (page: Page, name: string) => page.getByRole('textbox', { name, exact: true });

test.describe('frame and shared form', () => {
  for (const [path, title] of [
    [TEST, 'Test 6C: Kiedy jedziemy? · Wersja do testu · Randka w ciemno z formularzem'],
    [FIXED, 'Test 6C: Kiedy jedziemy? · Wersja poprawiona · Randka w ciemno z formularzem'],
  ] as const) {
    test(`${path}: title, h1, group with hint, three fields, no maxlength or type=number`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(title);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kiedy jedziemy?');
      const group = page.getByRole('group', { name: 'Kiedy jedziemy?' });
      await expect(group).toHaveAccessibleDescription('Na przykład 13 01 2027');
      for (const name of ['Dzień', 'Miesiąc', 'Rok']) {
        const input = field(page, name);
        await expect(input).toHaveAttribute('inputmode', 'numeric');
        await expect(input).toHaveAttribute('type', 'text');
        await expect(input).not.toHaveAttribute('maxlength');
      }
      await expect(page.getByRole('button', { name: 'Zapisz termin' })).toBeVisible();
      await expect(page.getByRole('status')).toBeEmpty();
    });
  }
});

test.describe('test version: the bug (6.2)', () => {
  test('„13” in „Dzień” moves focus to „Miesiąc”; 2 characters there move it to „Rok”', async ({ page }) => {
    await page.goto(TEST);
    await field(page, 'Dzień').focus();
    await page.keyboard.type('13');
    await expect(field(page, 'Miesiąc')).toBeFocused();
    await expect(field(page, 'Dzień')).toHaveValue('13');
    await page.keyboard.type('06');
    await expect(field(page, 'Rok')).toBeFocused();
  });

  test('typing one character does not jump; pasting two does', async ({ page }) => {
    await page.goto(TEST);
    await field(page, 'Dzień').focus();
    await page.keyboard.type('1');
    await expect(field(page, 'Dzień')).toBeFocused();
    await page.keyboard.press('Backspace');
    await page.keyboard.insertText('12');
    await expect(field(page, 'Miesiąc')).toBeFocused();
  });

  test('Backspace in the empty „Miesiąc” does not go back (nothing added)', async ({ page }) => {
    await page.goto(TEST);
    await field(page, 'Dzień').focus();
    await page.keyboard.type('13');
    await page.keyboard.press('Backspace');
    await expect(field(page, 'Miesiąc')).toBeFocused();
    await expect(field(page, 'Dzień')).toHaveValue('13');
  });
});

test.describe('corrected version (6.3)', () => {
  test('„13” stays in „Dzień”, Backspace corrects, Tab moves on', async ({ page }) => {
    await page.goto(FIXED);
    await field(page, 'Dzień').focus();
    await page.keyboard.type('13');
    await expect(field(page, 'Dzień')).toBeFocused();
    await page.keyboard.press('Backspace');
    await page.keyboard.type('2');
    await expect(field(page, 'Dzień')).toHaveValue('12');
    await page.keyboard.press('Tab');
    await expect(field(page, 'Miesiąc')).toBeFocused();
  });
});

test.describe('„Zapisz termin” (both versions)', () => {
  for (const path of [TEST, FIXED]) {
    test(`${path}: values as typed and trimmed; missing field message; focus stays`, async ({ page }) => {
      await page.goto(path);
      const button = page.getByRole('button', { name: 'Zapisz termin' });
      await button.click();
      await expect(page.getByRole('status')).toHaveText('Uzupełnij dzień, miesiąc i rok.');
      await field(page, 'Dzień').fill(' 13');
      await field(page, 'Miesiąc').fill('01 ');
      await field(page, 'Rok').fill('2027');
      await button.focus();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('status')).toHaveText('Zapisano termin: 13.01.2027');
      await expect(button).toBeFocused();
      await field(page, 'Rok').fill('');
      await button.click();
      await expect(page.getByRole('status')).toHaveText('Uzupełnij dzień, miesiąc i rok.');
    });
  }
});

test('identical HTML in both versions; only the script differs („Zasady dem” 1 and 2)', async ({ page }) => {
  const mainHtml = async (path: string) => {
    await page.goto(path);
    return page.evaluate(() => {
      const main = document.querySelector('main')!.cloneNode(true) as HTMLElement;
      // Allowed differences: the frame only (banner, this version's readings, bottom links).
      main.querySelectorAll('[data-demo-banner], [data-demo-readings], [data-demo-other-link], [data-demo-rate-link]').forEach((el) => el.remove());
      main.querySelectorAll('[data-version]').forEach((el) => el.removeAttribute('data-version'));
      return main.innerHTML.replace(/\s+/g, ' ');
    });
  };
  expect(await mainHtml(TEST)).toBe(await mainHtml(FIXED));
});

test('readings (D-064): one row for all screen readers on each version, new hint, no „≈”', async ({ page }) => {
  await page.goto(TEST);
  const testReadings = page.locator('[data-demo-readings]');
  await testReadings.locator('summary').click();
  await expect(testReadings.locator('li')).toHaveCount(1);
  await expect(testReadings).toContainText(
    'Po wpisaniu np. „13” od razu „Miesiąc, pole edycji” (NVDA), „Miesiąc, edycja tekstu” (VoiceOver) albo „Edytowanie. Miesiąc. Pole edycji” (TalkBack).',
  );
  await expect(testReadings).not.toContainText('≈');

  await page.goto(FIXED);
  const readings = page.locator('[data-demo-readings]');
  await readings.locator('summary').click();
  await expect(readings.locator('li')).toHaveCount(1);
  await expect(readings).toContainText('„Kiedy jedziemy?, grupa. Na przykład 13 01 2027. Dzień, pole edycji”');
  await expect(readings).not.toContainText('od razu „Miesiąc');
  await expect(readings).not.toContainText('≈');
  await expect(readings).not.toContainText('klawiaturze ekranowej');
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.getByRole('link', { name: 'Wróć do randki 6', exact: true })).toHaveAttribute('href', '/dates/06#test-6c');
  await expect(page.getByRole('link', { name: 'Zobacz wersję poprawioną' })).toHaveAttribute('href', FIXED);
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' })).toHaveAttribute('href', '/dates/06#werdykt-6c');
  await page.goto(FIXED);
  await expect(page.getByRole('link', { name: 'Zobacz wersję do testu' })).toHaveAttribute('href', TEST);
  // D-105: the corrected version rates too, to the same group.
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' })).toHaveAttribute('href', '/dates/06#werdykt-6c');
});

test('„Co sprawdzić”: three groups, the new hint (D-064), the same on both pages', async ({ page }) => {
  const steps = async (path: string) => {
    await page.goto(path);
    const details = page.locator('details').filter({ has: page.locator('summary', { hasText: 'Co sprawdzić' }) });
    if (!(await details.evaluate((d) => (d as HTMLDetailsElement).open))) await details.locator('summary').click(); // D-104: may already be open
    return details.innerText();
  };
  const testSteps = await steps(TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:', '„Na przykład 13 01 2027”', 'Zapisz termin']) {
    expect(testSteps).toContain(text);
  }
  expect(await steps(FIXED)).toBe(testSteps);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  for (const width of [320, 1280 / 4]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of [TEST, FIXED]) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const small = await page.evaluate(() =>
        [...document.querySelectorAll('main a, main button, main summary, main input')]
          .map((el) => el.getBoundingClientRect())
          .filter((r) => r.width > 0 && (r.width < 24 || r.height < 24)).length,
      );
      expect(small).toBe(0);
    }
  }
});
