/**
 * Test 6B „Co musi być na miejscu?” (docs/scenarios/date-06.md, sections 3.3 and 5; product.md 6).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';

const TEST = '/demo/06/6b';
const FIXED = '/demo/06/6b-fixed';

const box = (page: Page, name: string) => page.getByRole('checkbox', { name, exact: true });
const notice = (page: Page) => page.locator('[data-reload-notice]');
const choices = (page: Page) => page.locator('[data-choices]');

test.describe('frame and shared form', () => {
  for (const [path, title] of [
    [TEST, 'Test 6B: Co musi być na miejscu? · Wersja do testu · Randka w ciemno z formularzem'],
    [FIXED, 'Test 6B: Co musi być na miejscu? · Wersja poprawiona · Randka w ciemno z formularzem'],
  ] as const) {
    test(`${path}: title, breadcrumbs, h1, fieldset, hidden field, empty start`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(title);
      await expect(page.getByRole('navigation', { name: 'Ścieżka nawigacyjna' }).locator('[aria-current="page"]')).toHaveText('Test 6B');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Co musi być na miejscu?');
      await expect(page.getByRole('link', { name: 'Wróć do randki 6', exact: true })).toHaveAttribute('href', '/dates/06#test-6b');
      const group = page.getByRole('group', { name: 'Co musi być na miejscu?' });
      await expect(group.getByRole('checkbox')).toHaveCount(4);
      for (const name of ['Sauna', 'Dobre jedzenie', 'Psy mile widziane', 'Rowery']) await expect(box(page, name)).not.toBeChecked();
      await expect(page.locator('form input[type="hidden"][name="zmiana"]')).toHaveValue('1');
      await expect(page.getByRole('button', { name: 'Zapisz wybory' })).toBeVisible();
      await expect(choices(page)).toHaveText('Nic jeszcze nie wybrano.');
      await expect(page.getByRole('status')).toBeEmpty();
      await expect(notice(page)).toBeHidden();
    });
  }

  test('bottom links to the other version (D-040)', async ({ page }) => {
    await page.goto(TEST);
    await expect(page.getByRole('link', { name: 'Zobacz wersję poprawioną' })).toHaveAttribute('href', FIXED);
    await page.goto(FIXED);
    await expect(page.getByRole('link', { name: 'Zobacz wersję do testu' })).toHaveAttribute('href', TEST);
  });
});

test.describe('test version: the bug (5.2)', () => {
  test('Space on „Sauna” reloads the page; message before the form, not a live region; focus not moved', async ({ page }) => {
    await page.goto(TEST);
    await box(page, 'Sauna').focus();
    await Promise.all([page.waitForURL(/\?zmiana=1&udogodnienia=sauna$/), page.keyboard.press('Space')]);
    await expect(notice(page).getByRole('heading', { level: 2 })).toHaveText('Pan Filtr zmienił rezerwację!');
    await expect(notice(page).locator('p')).toHaveText('Teraz: sauna.');
    await expect(notice(page)).not.toHaveAttribute('role');
    await expect(notice(page)).not.toHaveAttribute('aria-live');
    expect(await page.evaluate(() => document.querySelector('[data-reload-notice]')!.nextElementSibling?.tagName)).toBe('FORM');
    await expect(box(page, 'Sauna')).toBeChecked();
    await expect(choices(page)).toHaveText('Wybrano: sauna.');
    expect(await page.evaluate(() => document.activeElement?.tagName)).toBe('BODY');
  });

  test('every change reloads; lists in list order with „i” before the last', async ({ page }) => {
    await page.goto(TEST);
    await Promise.all([page.waitForURL(/udogodnienia=rowery$/), box(page, 'Rowery').check()]);
    await expect(notice(page).locator('p')).toHaveText('Teraz: rowery.');
    await Promise.all([page.waitForURL(/udogodnienia=sauna&udogodnienia=rowery$/), box(page, 'Sauna').check()]);
    await expect(notice(page).locator('p')).toHaveText('Teraz: sauna i rowery.');
    await Promise.all([page.waitForURL(/udogodnienia=jedzenie&udogodnienia=rowery$/), box(page, 'Dobre jedzenie').check()]);
    await expect(notice(page).locator('p')).toHaveText('Teraz: sauna, dobre jedzenie i rowery.');
    await expect(choices(page)).toHaveText('Wybrano: sauna, dobre jedzenie i rowery.');
  });

  test('unchecking the last box: „Teraz: bez udogodnień.”', async ({ page }) => {
    await page.goto(`${TEST}?zmiana=1&udogodnienia=psy`);
    await expect(notice(page).locator('p')).toHaveText('Teraz: psy mile widziane.');
    await Promise.all([page.waitForURL(/\?zmiana=1$/), box(page, 'Psy mile widziane').uncheck()]);
    await expect(notice(page).getByRole('heading')).toHaveText('Pan Filtr zmienił rezerwację!');
    await expect(notice(page).locator('p')).toHaveText('Teraz: bez udogodnień.');
    await expect(choices(page)).toHaveText('Nic jeszcze nie wybrano.');
  });

  test('„Zapisz wybory” works as in the corrected version (no reload)', async ({ page }) => {
    await page.goto(`${TEST}?zmiana=1&udogodnienia=sauna&udogodnienia=jedzenie`);
    const button = page.getByRole('button', { name: 'Zapisz wybory' });
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toHaveText('Zapisano wybory: sauna i dobre jedzenie.');
    await expect(button).toBeFocused();
  });
});

test.describe('corrected version (5.3)', () => {
  test('Space on „Sauna” only checks it: no reload, no message, focus stays', async ({ page }) => {
    await page.goto(FIXED);
    await box(page, 'Sauna').focus();
    await page.keyboard.press('Space');
    await page.waitForTimeout(500);
    expect(new URL(page.url()).search).toBe('');
    await expect(box(page, 'Sauna')).toBeChecked();
    await expect(box(page, 'Sauna')).toBeFocused();
    await expect(page.getByRole('status')).toBeEmpty();
    await expect(choices(page)).toHaveText('Nic jeszcze nie wybrano.');
  });

  test('„Zapisz wybory” updates „Twoje wybory” and announces; focus stays; empty case', async ({ page }) => {
    await page.goto(FIXED);
    await box(page, 'Sauna').check();
    await box(page, 'Dobre jedzenie').check();
    const button = page.getByRole('button', { name: 'Zapisz wybory' });
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toHaveText('Zapisano wybory: sauna i dobre jedzenie.');
    await expect(choices(page)).toHaveText('Wybrano: sauna i dobre jedzenie.');
    await expect(button).toBeFocused();
    expect(new URL(page.url()).search).toBe('');

    await box(page, 'Sauna').uncheck();
    await box(page, 'Dobre jedzenie').uncheck();
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Zapisano wybory: bez udogodnień.');
    await expect(choices(page)).toHaveText('Nic jeszcze nie wybrano.');
  });
});

test('only one difference between the two versions („Zasady dem” 1 and 2)', async ({ page }) => {
  const mainHtml = async (path: string) => {
    await page.goto(path);
    return page.evaluate(() => {
      const main = document.querySelector('main')!.cloneNode(true) as HTMLElement;
      // Allowed differences: the frame (banner, this version's readings, link to the other version)
      // and the message after the reload, which exists only in the test version because it is what
      // the bug does. Both versions have the same button here, so nothing else may differ.
      main.querySelectorAll('[data-demo-banner], [data-demo-readings], [data-demo-other-link], [data-demo-rate-link], [data-reload-notice]').forEach((el) => el.remove());
      main.querySelectorAll('[data-version]').forEach((el) => el.removeAttribute('data-version'));
      return main.innerHTML.replace(/\s+/g, ' ');
    });
  };
  expect(await mainHtml(TEST)).toBe(await mainHtml(FIXED));
});

test('readings (D-064): one row for all screen readers on each version, the PO\'s words', async ({ page }) => {
  await page.goto(TEST);
  const readings = page.locator('[data-demo-readings]');
  await readings.locator('summary').click();
  await expect(readings.locator('li')).toHaveCount(1);
  await expect(readings).toContainText('Po wyborze opcji czytnik zaczyna ogłaszać „Sauna, zaznaczone…”, przerywa i czyta tytuł strony: „Test 6B: Co musi być na miejscu? Wersja do testu…”. Fokus czytnika ustawia się na początku strony. Do opcji „Dobre jedzenie” trzeba wracać kilkoma naciśnięciami Tab.');
  await expect(readings).not.toContainText('Zła wersja');
  await expect(readings).not.toContainText('TalkBack');
  await expect(readings).not.toContainText('≈');

  await page.goto(FIXED);
  const fixed = page.locator('[data-demo-readings]');
  await fixed.locator('summary').click();
  await expect(fixed.locator('li')).toHaveCount(1);
  await expect(fixed).toContainText('„Sauna, pole wyboru, zaznaczone”, potem Tab i „Dobre jedzenie, pole wyboru, niezaznaczone”.');
  await expect(fixed).not.toContainText('≈');
});

test('„Co sprawdzić”: mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = async (path: string) => {
    await page.goto(path);
    const details = page.locator('details').filter({ has: page.locator('summary', { hasText: 'Co sprawdzić' }) });
    if (!(await details.evaluate((d) => (d as HTMLDetailsElement).open))) await details.locator('summary').click(); // D-104: may already be open
    return details.innerText();
  };
  const testSteps = await steps(TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:', 'Zapisz wybory']) {
    expect(testSteps).toContain(text);
  }
  expect(await steps(FIXED)).toBe(testSteps);
});

test('320 px: no sideways scrolling; controls at least 24 × 24 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of [TEST, FIXED]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const small = await page.evaluate(() =>
      [...document.querySelectorAll('main a, main button, main summary, main label')]
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width > 0 && (r.width < 24 || r.height < 24)).length,
    );
    expect(small).toBe(0);
  }
});
