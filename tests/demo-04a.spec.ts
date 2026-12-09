/**
 * Test 4A „Podpis tylko na zdjęciu” (docs/scenarios/date-04.md, section 4).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes, expectSameLook } from './helpers/demo';

const TEST = '/demo/04/4a';
const FIXED = '/demo/04/4a-fixed';
const SAVED = 'Profil zapisany. Wygląda świetnie, przynajmniej na zdjęciu.';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, three fields, button, empty status region`, async ({ page }) => {
    await expectFrame(page, path, `Test 4A: Podpis tylko na zdjęciu · ${version} · Randka w ciemno z formularzem`, 'Twój profil', 'Randka 4');
    await expect(page.getByText('Pan Profil uzupełnia podstawowe dane.', { exact: true })).toBeVisible();
    for (const text of ['Imię wyświetlane w profilu', 'Miasto', 'E-mail']) await expect(page.getByText(text, { exact: true })).toBeVisible();
    await expect(page.locator('#imie')).toHaveAttribute('autocomplete', 'given-name');
    await expect(page.locator('#miasto')).toHaveAttribute('autocomplete', 'address-level2');
    await expect(page.locator('#email')).toHaveAttribute('type', 'email');
    await expect(page.getByRole('button', { name: 'Zapisz profil' })).toBeVisible();
    await expect(page.getByRole('status')).toBeEmpty();
  });

  test(`${path}: saving says „Profil zapisany…”, an empty form says „Pusto?…”, focus stays on the button`, async ({ page }) => {
    await page.goto(path);
    const button = page.getByRole('button', { name: 'Zapisz profil' });
    await page.locator('#miasto').fill('   ');
    await button.click();
    await expect(page.getByRole('status')).toHaveText('Pusto? Napisz choć kilka słów.');
    await expect(button).toBeFocused();
    await page.locator('#miasto').fill('Kraków');
    await button.click();
    await expect(page.getByRole('status')).toHaveText(SAVED);
    await expect(button).toBeFocused();
    expect(page.url()).not.toContain('?');
    await expect(page.locator('main [required], main [aria-invalid], main [aria-required]')).toHaveCount(0);
  });
}

test('test version: the bug (4.2): labels are plain <div> text, fields have no name, clicking a label does nothing', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.locator('[data-demo-04] label')).toHaveCount(0);
  for (const id of ['imie', 'miasto', 'email']) {
    await expect(page.locator(`#${id}`)).toHaveAccessibleName('');
    await expect(page.locator(`#${id}`)).not.toHaveAttribute('aria-labelledby');
    await expect(page.locator(`#${id}`)).not.toHaveAttribute('aria-label');
  }
  await page.getByText('Miasto', { exact: true }).click();
  await expect(page.locator('#miasto')).not.toBeFocused();
});

test('corrected version (4.3): <label for>, clicking „Miasto” focuses the field', async ({ page }) => {
  await page.goto(FIXED);
  await expect(page.locator('#imie')).toHaveAccessibleName('Imię wyświetlane w profilu');
  await expect(page.locator('#miasto')).toHaveAccessibleName('Miasto');
  await expect(page.locator('#email')).toHaveAccessibleName('E-mail');
  await page.getByText('Miasto', { exact: true }).click();
  await expect(page.locator('#miasto')).toBeFocused();
});

test('only one bug: with <div> instead of <label for>, the corrected page is the test page („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) => {
    main.querySelectorAll('label[for]').forEach((label) => {
      const div = document.createElement('div');
      for (const a of label.attributes) if (a.name !== 'for') div.setAttribute(a.name, a.value);
      div.append(...label.childNodes);
      label.replaceWith(div);
    });
  });
  expect(fixed).toBe(test_);
});

test('both versions look the same on screen (3.2)', async ({ page }) => {
  await expectSameLook(page, TEST, FIXED);
});

test('axe: the scanner finds the missing labels only in the test version', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual(['label']);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings (PO tests, 2026-12-03, D-068): reader lines differ per screen reader, a closing comment on the test version only', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      "situation": "Przejście przez pola",
      "readers": [
        [
          "NVDA i TalkBack",
          "„Pole edycji”, trzy razy"
        ],
        [
          "VoiceOver",
          "„Edycja tekstu”, dwa razy, „Edycja tekstu, e-mail”"
        ]
      ],
      "after": "Gdy czytamy stronę element po elemencie, czytnik przeczyta etykietę jako osobny tekst. Nie przeczyta jej jednak, gdy jesteśmy na polu (nawigacja Tabem, po polach formularza, w trybie formularza)."
    }
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      "situation": "Przejście przez pola",
      "readers": [
        [
          "NVDA i TalkBack",
          "„Imię wyświetlane w profilu, pole edycji”, „Miasto, pole edycji”, „E-mail, pole edycji”"
        ],
        [
          "VoiceOver",
          "„Imię wyświetlane w profilu, edycja tekstu”, „Miasto, edycja tekstu”, „E-mail, e-mail”"
        ]
      ]
    }
  ]);
});

test('„Co sprawdzić”: tools first (DevTools, scanner), then mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((i, n) => i >= 0 && (n === 0 || i > order[n - 1]))).toBe(true);
  expect(steps).toContain('W DevTools (panel Accessibility) sprawdź „Nazwę” każdego pola.');
  expect(steps).toMatch(/Uruchom skaner dostępności\s*\?\s*i sprawdź, czy zgłasza błędy dotyczące pól formularza i ich etykiet\./);
  expect(steps).toContain('Kliknij w tekst etykiety „Miasto”. Zanotuj, czy kursor trafił do pola.');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 4, '4a', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
