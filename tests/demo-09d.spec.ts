/**
 * Test 9D „Na serwetce” (docs/scenarios/date-09.md, sections 3 and 7).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingBoxes, expectNarrowOk, expectDemoLinks } from './helpers/demo';
import { theField, send, expectError, expectSuccess } from './helpers/account';

const TEST = '/demo/09/9d';
const FIXED = '/demo/09/9d-fixed';
const BUTTON = 'Zapisz numer';
const MESSAGE = 'Numer musi mieć 9 cyfr, np. 600100200.';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, phone field`, async ({ page }) => {
    await expectFrame(page, path, `Test 9D: Na serwetce · ${version} · Randka w ciemno z formularzem`, 'Numer do przypomnień', 'Randka 9');
    await expect(page.getByText('Pani Hasło będzie przypominać SMS-em o randkach.', { exact: true })).toBeVisible();
    const field = page.getByLabel('Telefon do przypomnień');
    await expect(field).toHaveAttribute('type', 'tel');
    await expect(field).toHaveAttribute('autocomplete', 'tel-national');
  });

  test(`${path}: the same visible message in both versions; an empty field gets „Podaj numer telefonu.”`, async ({ page }) => {
    await page.goto(path);
    await send(page, BUTTON, '600 100');
    await expectError(page, MESSAGE);
    await send(page, BUTTON, '');
    await expectError(page, 'Podaj numer telefonu.');
  });

  test(`${path}: 9 digits with spaces are saved (7.1)`, async ({ page }) => {
    await page.goto(path);
    await send(page, BUTTON, '600 100 200');
    await expectSuccess(page, BUTTON, 'Zapisano numer. Przypomnienia już się szykują.');
  });
}

test('test version, the bug (7.2): the message is not linked with the field', async ({ page }) => {
  await page.goto(TEST);
  await send(page, BUTTON, '600 100');
  await expect(theField(page)).toHaveAttribute('aria-invalid', 'true');
  await expect(theField(page)).not.toHaveAttribute('aria-describedby');
  await expect(theField(page)).toHaveAccessibleDescription('');
  await send(page, BUTTON, '');
  await expect(theField(page)).toHaveAccessibleDescription('');
});

test('corrected version (7.3): the message is the field’s description', async ({ page }) => {
  await page.goto(FIXED);
  await send(page, BUTTON, '600 100');
  await expect(theField(page)).toHaveAccessibleDescription(`Błąd: ${MESSAGE}`);
});

test('only one bug: the pages are the same until the first error („Zasady dem” 1 and 2)', async ({ page }) => {
  expect(await mainHtml(page, FIXED)).toBe(await mainHtml(page, TEST));
});

test('readings (D-068, D-079): one box per situation, NVDA, VoiceOver and TalkBack in separate lines', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Po wpisaniu wartości „600 100” i wysłaniu formularza',
      text: '„Błąd w polu Telefon do przypomnień.” Fokus zostaje na przycisku.',
    },
    {
      situation: 'Po powrocie do pola',
      readers: [
        ['NVDA i TalkBack', '„Błąd, nieprawidłowy wpis. Telefon do przypomnień, pole edycji.”'],
        ['VoiceOver', '„600 100, Telefon do przypomnień nieprawidłowe dane, telefon.”'],
      ],
      after: 'Bez sugestii. Komunikat widać pod polem, ale czytnik nie odczytuje go razem z polem.',
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Po wpisaniu wartości „600 100” i wysłaniu formularza',
      text: '„Błąd w polu Telefon do przypomnień.” Fokus zostaje na przycisku.',
    },
    {
      situation: 'Po powrocie do pola',
      readers: [
        ['NVDA i TalkBack', '„Błąd, nieprawidłowy wpis. Telefon do przypomnień, pole edycji. Błąd: numer musi mieć 9 cyfr, na przykład 600100200.”'],
        ['VoiceOver', '„600 100, Telefon do przypomnień Błąd: Numer musi mieć 9 cyfr, na przykład 600100200. nieprawidłowe dane, telefon.”'],
      ],
    },
  ]);
});

test('„Co sprawdzić”: „Narzędzia” first (D-055), the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  const order = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:'].map((t) => steps.indexOf(t));
  expect(order.every((at) => at >= 0)).toBe(true);
  expect([...order].sort((a, b) => a - b)).toEqual(order);
  expect(steps).toContain('Wpisz „600 100” i kliknij „Zapisz numer”. W DevTools (panel Accessibility) sprawdź „Opis” pola z błędem.');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 9, '9d', 'kandydatkę');
});

test('axe: no violations on either page', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
