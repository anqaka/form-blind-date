/**
 * Test 4F „Grafik bez podpisów” (docs/scenarios/date-04.md, section 9).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes, expectSameLook } from './helpers/demo';

const TEST = '/demo/04/4f';
const FIXED = '/demo/04/4f-fixed';
const DAYS = ['Piątek', 'Sobota', 'Niedziela'];
const TIMES = ['Rano', 'Wieczorem'];

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, table with caption, 3 rows × 2 columns, 6 checkboxes`, async ({ page }) => {
    await expectFrame(page, path, `Test 4F: Grafik bez podpisów · ${version} · Randka w ciemno z formularzem`, 'Kiedy masz czas?', 'Randka 4');
    await expect(page.getByText('Pan Profil zaznacza w tabeli, kiedy ma czas na randkę.', { exact: true })).toBeVisible();
    const table = page.getByRole('table', { name: 'Kiedy masz czas?' });
    await expect(table).toBeVisible();
    for (const text of [...DAYS, ...TIMES]) await expect(table.getByText(text, { exact: true })).toBeVisible();
    await expect(table.getByRole('checkbox')).toHaveCount(6);
  });

  test(`${path}: saving lists the chosen times, or „brak wolnych terminów”`, async ({ page }) => {
    await page.goto(path);
    const button = page.getByRole('button', { name: 'Zapisz profil' });
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Zapisano: brak wolnych terminów.');
    await page.locator('#piatek-wieczorem').check();
    await page.locator('#sobota-rano').check();
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Zapisano: piątek wieczorem, sobota rano');
    await expect(button).toBeFocused();
  });
}

test('test version: the bug (9.2): bold <td> instead of headers, checkboxes without a name', async ({ page }) => {
  await page.goto(TEST);
  const table = page.getByRole('table');
  await expect(table.locator('th, [scope]')).toHaveCount(0);
  await expect(table.getByRole('columnheader')).toHaveCount(0);
  await expect(table.getByRole('rowheader')).toHaveCount(0);
  for (const box of await table.getByRole('checkbox').all()) await expect(box).toHaveAccessibleName('');
});

test('corrected version (9.3): th with scope, every checkbox named by its row and column', async ({ page }) => {
  await page.goto(FIXED);
  const table = page.getByRole('table');
  await expect(table.getByRole('columnheader')).toHaveText(TIMES);
  await expect(table.getByRole('rowheader')).toHaveText(DAYS);
  for (const day of DAYS) for (const time of TIMES) await expect(table.getByRole('checkbox', { name: `${day} ${time}`, exact: true })).toHaveCount(1);
});

test('only one bug: with bold td and unnamed checkboxes, the corrected page is the test page', async ({ page }) => {
  const fixed = await mainHtml(page, FIXED, (main) => {
    main.querySelectorAll('th').forEach((th) => {
      const td = document.createElement('td');
      for (const a of th.attributes) if (a.name !== 'scope') td.setAttribute(a.name, a.value);
      td.append(...th.childNodes);
      th.replaceWith(td);
    });
    main.querySelectorAll('[aria-labelledby]').forEach((el) => el.removeAttribute('aria-labelledby'));
  });
  expect(fixed).toBe(await mainHtml(page, TEST));
});

test('both versions look the same on screen (3.2)', async ({ page }) => {
  await expectSameLook(page, TEST, FIXED);
  await expectSameLook(page, TEST, FIXED, (p) => p.locator('#piatek-wieczorem').check());
});

test('axe: the scanner finds the unnamed checkboxes only in the test version', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toContain('label');
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings (PO tests, 2026-12-03, D-068): two boxes, one line per screen reader', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      "situation": "Wejście w pierwsze pole",
      "readers": [
        [
          "NVDA",
          "„Sekcja Kiedy masz czas?, tabela z 4 wierszami i 3 kolumnami, linia 2, kolumna 2, pole wyboru, nieoznaczone”"
        ],
        [
          "VoiceOver",
          "„Niezaznaczone, pole wyboru, Kiedy masz czas?, tabela, 3 kolumny, 4 wiersze”"
        ],
        [
          "TalkBack",
          "„Nie zaznaczono, pole wyboru, wiersz 2, kolumna 2. W siatce. 4 wiersze, 3 kolumny”"
        ]
      ]
    },
    {
      "situation": "Kolejne pola (nawigacja po polach formularza)",
      "readers": [
        [
          "NVDA",
          "„Kolumna 3, pole wyboru, nieoznaczone”, „Linia 3, kolumna 2, pole wyboru, nieoznaczone”"
        ],
        [
          "VoiceOver",
          "„Niezaznaczone, pole wyboru”"
        ],
        [
          "TalkBack",
          "„Nie zaznaczono, pole wyboru, kolumna 3”"
        ]
      ]
    }
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      "situation": "Wejście w pierwsze pole",
      "readers": [
        [
          "NVDA",
          "„Sekcja Kiedy masz czas?, tabela z 4 wierszami i 3 kolumnami, Piątek, linia 2, Rano, kolumna 2, pole wyboru, nieoznaczone”"
        ],
        [
          "VoiceOver",
          "„Piątek Rano, niezaznaczone, pole wyboru, Kiedy masz czas?, tabela, 3 kolumny, 4 wiersze”"
        ],
        [
          "TalkBack",
          "„Nie zaznaczono, Piątek Rano, pole wyboru, Piątek, Rano. W siatce. 4 wiersze, 3 kolumny”"
        ]
      ]
    },
    {
      "situation": "Kolejne pola (nawigacja po polach formularza)",
      "readers": [
        [
          "NVDA",
          "„Wieczorem, kolumna 3, Piątek Wieczorem, pole wyboru, nieoznaczone”, „Sobota, linia 3, Rano, kolumna 2, Sobota Rano, pole wyboru, nieoznaczone”"
        ],
        [
          "VoiceOver",
          "„Piątek Wieczorem, niezaznaczone, pole wyboru”"
        ],
        [
          "TalkBack",
          "„Nie zaznaczono, Piątek Wieczorem, pole wyboru, Wieczorem”"
        ]
      ]
    }
  ]);
});

test('„Co sprawdzić”: tools first (DevTools, scanner), then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  expect(steps).toMatch(/Uruchom skaner dostępności\s*\?\s*i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet\./);
  expect(steps).toContain('Poruszaj się po tabeli komórka po komórce. Zanotuj, czy czytnik ogłasza nagłówki wierszy i kolumn.');
  expect(steps).not.toContain('Ctrl + Alt');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 4, '4f', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
