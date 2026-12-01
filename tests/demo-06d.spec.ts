/**
 * Test 6D „Co zjemy po drodze?” (docs/scenarios/date-06.md, sections 3.4 and 7): a single test page.
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';

const PAGE = '/demo/06/6d';

test('frame: title, breadcrumbs, h1, test banner, links (no corrected version)', async ({ page }) => {
  await page.goto(PAGE);
  await expect(page).toHaveTitle('Test 6D: Co zjemy po drodze? · Wersja do testu · Randka w ciemno z formularzem');
  await expect(page.getByRole('navigation', { name: 'Ścieżka nawigacyjna' }).locator('[aria-current="page"]')).toHaveText('Test 6D');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Co zjemy po drodze?');
  await expect(page.locator('[data-demo-banner]')).toHaveText('Wersja do testu. Ta strona jest częścią ćwiczenia i może zawierać celowe błędy.');
  await expect(page.getByRole('link', { name: 'Wróć do randki 6', exact: true })).toHaveAttribute('href', '/dates/06#test-6d');
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydata' })).toHaveAttribute('href', '/dates/06#werdykt-6d');
  await expect(page.getByRole('link', { name: /Zobacz wersję/ })).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});

test('the warning is above the list and is its description; „Pierogi” and its 3 places at the start', async ({ page }) => {
  await page.goto(PAGE);
  const select = page.getByRole('combobox', { name: 'Co zjemy po drodze?' });
  await expect(select).toHaveAccessibleDescription('Zmiana wyboru odświeży listę miejsc poniżej.');
  const above = await page.evaluate(() => {
    const warning = document.getElementById('jedzenie-uprzedzenie')!.getBoundingClientRect();
    const list = document.getElementById('jedzenie')!.getBoundingClientRect();
    return warning.bottom <= list.top;
  });
  expect(above).toBe(true);
  await expect(select).toHaveValue('pierogi');
  await expect(select.locator('option')).toHaveText(['Pierogi', 'Pizza', 'Sushi', 'Coś wege']);
  await expect(page.locator('[data-places] li')).toHaveText(['Pierogarnia „U Halinki”', 'Bar „Ruskie i Spółka”', 'Gospoda „Pod Lepionym”']);
  await expect(page.getByRole('status')).toBeEmpty();
});

test('changing the list updates the places and announces; no reload; focus stays; repeated changes announced', async ({ page }) => {
  await page.goto(PAGE);
  const select = page.getByRole('combobox', { name: 'Co zjemy po drodze?' });
  await select.focus();
  await select.selectOption('pizza');
  await expect(page.getByRole('status')).toHaveText('Lista miejsc zaktualizowana: 3 miejsca po drodze z kategorii Pizza');
  await expect(page.locator('[data-places] li')).toHaveText(['Pizzeria „Na Grubym”', '„Piec i Basta”', '„Margherita przy Drodze”']);
  await expect(select).toBeFocused();
  expect(new URL(page.url()).search).toBe('');

  await select.selectOption('wege');
  await expect(page.getByRole('status')).toHaveText('Lista miejsc zaktualizowana: 3 miejsca po drodze z kategorii Coś wege');
  await select.selectOption('pizza');
  await expect(page.getByRole('status')).toHaveText('Lista miejsc zaktualizowana: 3 miejsca po drodze z kategorii Pizza');
  await expect(select).toBeFocused();
});

test('Windows: one down arrow already updates the list (the 💬 remark)', async ({ page }) => {
  test.skip(process.platform === 'darwin', 'macOS: the arrow opens the native list; checked by hand');
  await page.goto(PAGE);
  const select = page.getByRole('combobox', { name: 'Co zjemy po drodze?' });
  await select.focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('status')).toHaveText('Lista miejsc zaktualizowana: 3 miejsca po drodze z kategorii Pizza');
  await expect(select).toBeFocused();
});

test('readings (D-064): one row per screen reader, then one row for all, the PO\'s words', async ({ page }) => {
  await page.goto(PAGE);
  const readings = page.locator('[data-demo-readings]');
  await readings.locator('summary').click();
  const rows = readings.locator('li');
  await expect(rows).toHaveCount(4);
  await expect(rows.nth(0)).toHaveText('NVDA (Windows)Co zjemy po drodze?, lista rozwijana, Pierogi. Zmiana wyboru odświeży listę miejsc poniżej.');
  await expect(rows.nth(1)).toHaveText('VoiceOver (macOS)Pierogi, Co zjemy po drodze? Zmiana wyboru odświeży listę miejsc poniżej, menu wyskakujące zwinięte, przycisk');
  await expect(rows.nth(2)).toHaveText('TalkBack (Android)Widok zwinięty. Pierogi, Co zjemy po drodze?, wyskakujący przycisk otwierający menu');
  await expect(rows.nth(3)).toHaveText('Po zmianie opcji fokus się nie przesuwa, a czytnik ogłasza „Lista miejsc zaktualizowana: 3 miejsca po drodze z kategorii Pizza”.');
  await expect(readings).not.toContainText('Dobra wersja');
  await expect(readings).not.toContainText('≈');
});

test('„Co sprawdzić”: three groups, no button named', async ({ page }) => {
  await page.goto(PAGE);
  const details = page.locator('details').filter({ has: page.locator('summary', { hasText: 'Co sprawdzić' }) });
  await details.locator('summary').click();
  const text = await details.innerText();
  for (const part of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:', 'NVDA:', 'VoiceOver:', 'TalkBack:', 'czy ta zmiana była zapowiedziana']) {
    expect(text).toContain(part);
  }
});

test('date page: the 6D card links here', async ({ page }) => {
  await page.goto('/dates/06');
  await page.getByRole('link', { name: 'Wersja do testu 6D' }).click();
  await expect(page).toHaveURL(PAGE);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(PAGE);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const small = await page.evaluate(() =>
    [...document.querySelectorAll('main a, main select, main summary')]
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.width > 0 && (r.width < 24 || r.height < 24)).length,
  );
  expect(small).toBe(0);
});
