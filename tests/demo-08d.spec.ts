/**
 * Test 8D „Obrażony z góry” (docs/scenarios/date-08.md, section 7).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes } from './helpers/demo';
import { field, submit, invalidFields, redFields, expectBaseErrors, expectSent, button } from './helpers/dance';

const TEST = '/demo/08/8d';
const FIXED = '/demo/08/8d-fixed';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context; errors in words after „Zapisz nas”; a correct form is „Zapisani!”`, async ({ page }) => {
    await expectFrame(page, path, `Test 8D: Obrażony z góry · ${version} · Randka w ciemno z formularzem`, 'Zapisz nas na kurs tańca', 'Randka 8');
    await expect(page.getByText('Pan Rejestracja obraża się, zanim w ogóle cokolwiek powiesz.', { exact: true })).toBeVisible();
    await expectBaseErrors(page);
    await expectSent(page);
  });
}

test('test version, the bug (7): every field is aria-invalid from page load; nothing shows it on screen', async ({ page }) => {
  await page.goto(TEST);
  expect(await invalidFields(page)).toEqual(['imie', 'email', 'telefon']);
  expect(await redFields(page)).toEqual([]);
  await expect(page.locator('[id$="-error"]:not(#form-error)')).toHaveCount(0);
  // „Reszta jak w bazie”: after the first „Zapisz nas” only the wrong fields stay invalid.
  await submit(page, { imie: 'Ola', email: 'ola@example.com', telefon: '' });
  expect(await invalidFields(page)).toEqual(['telefon']);
  await expect(button(page)).toBeFocused();
});

test('corrected version (3.5, point 4): no field is aria-invalid on page load', async ({ page }) => {
  await page.goto(FIXED);
  expect(await invalidFields(page)).toEqual([]);
});

test('only one bug: aria-invalid on load is the only difference („Zasady dem” 1 and 2)', async ({ page }) => {
  const normalize = (main: HTMLElement) => {
    main.querySelector('[data-mode]')?.removeAttribute('data-mode');
    main.querySelectorAll('input').forEach((input) => input.removeAttribute('aria-invalid'));
  };
  const normalizeMode = (main: HTMLElement) => main.querySelector('[data-mode]')?.removeAttribute('data-mode');
  expect(await mainHtml(page, FIXED, normalizeMode)).toBe(await mainHtml(page, TEST, normalize));
});

test('readings (D-068): one box per situation, screen readers that differ as lines with names only, NVDA, VoiceOver, TalkBack', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      "situation": "Pierwsze pole przed wpisaniem",
      "readers": [
        [
          "NVDA",
          "Twoje imię gwiazdka, pole edycji, wymagane, nieprawidłowy wpis"
        ],
        [
          "VoiceOver",
          "Twoje imię gwiazdka, wymagane, nieprawidłowe dane, edycja tekstu."
        ],
        [
          "TalkBack",
          "Błąd, nieprawidłowy wpis. Wymagany. Twoje imię gwiazdka, pole edycji."
        ]
      ],
      "after": "Jeszcze przed wpisaniem czegokolwiek."
    }
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      "situation": "Pierwsze pole przed wpisaniem",
      "readers": [
        [
          "NVDA",
          "Twoje imię gwiazdka, pole edycji, wymagane"
        ],
        [
          "VoiceOver",
          "Twoje imię gwiazdka, wymagane, edycja tekstu."
        ],
        [
          "TalkBack",
          "Wymagany. Twoje imię gwiazdka, pole edycji."
        ]
      ]
    }
  ]);
  // Reader names in English are marked lang="en" (D-057).
  await page.goto(FIXED);
  await expect(page.locator('[data-reader-name] [lang="en"]').first()).toHaveText('VoiceOver');
});

test('„Co sprawdzić”: tools first, then three groups, the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const groups = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((g) => steps.indexOf(g));
  expect(groups.every((at, i) => at >= 0 && (i === 0 || at > groups[i - 1]))).toBe(true);
  expect(steps).toContain('W DevTools sprawdź atrybut aria-invalid przed jakąkolwiek interakcją.');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 8, '8d', 'kandydata');
});

test('axe: no violations on either page (the bug is not machine-detectable)', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
