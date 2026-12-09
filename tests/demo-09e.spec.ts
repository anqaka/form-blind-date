/**
 * Test 9E „Żargon” (docs/scenarios/date-09.md, sections 3 and 8).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingBoxes, expectNarrowOk, expectDemoLinks } from './helpers/demo';
import { theField, send, expectError, expectSuccess } from './helpers/account';

const TEST = '/demo/09/9e';
const FIXED = '/demo/09/9e-fixed';
const BUTTON = 'Zarezerwuj salę';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, number field with inputmode="numeric"`, async ({ page }) => {
    await expectFrame(page, path, `Test 9E: Żargon · ${version} · Randka w ciemno z formularzem`, 'Przyjęcie rocznicowe', 'Randka 9');
    await expect(page.getByText('Pani Hasło rezerwuje salę na przyjęcie z okazji rocznicy.', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Liczba gości')).toHaveAttribute('inputmode', 'numeric');
  });

  test(`${path}: an empty field gets „Podaj liczbę gości.” (3.4)`, async ({ page }) => {
    await page.goto(path);
    await page.getByRole('button', { name: BUTTON }).click();
    await expectError(page, 'Podaj liczbę gości.');
  });

  test(`${path}: 1 to 12 is saved, „1 gościa”, „2–12 gości” (D-075)`, async ({ page }) => {
    await page.goto(path);
    await send(page, BUTTON, '1');
    await expectSuccess(page, BUTTON, 'Sala zarezerwowana dla 1 gościa.');
    await send(page, BUTTON, '2');
    await expectSuccess(page, BUTTON, 'Sala zarezerwowana dla 2 gości.');
    await send(page, BUTTON, '12');
    await expectSuccess(page, BUTTON, 'Sala zarezerwowana dla 12 gości.');
  });
}

test('test version, the bug (8.2): the message is in developer jargon', async ({ page }) => {
  await page.goto(TEST);
  for (const value of ['20', '0', '2,5', 'abc']) {
    await send(page, BUTTON, value);
    await expectError(page, 'Błąd walidacji: wartość spoza zakresu [1;12].');
  }
  await expect(theField(page)).toHaveAccessibleDescription('Błąd: Błąd walidacji: wartość spoza zakresu [1;12].');
});

test('corrected version (8.3): plain words', async ({ page }) => {
  await page.goto(FIXED);
  const plain = 'Wpisz liczbę od 1 do 12. Na większe przyjęcie sala jest za mała.';
  for (const value of ['20', '0', '2,5', 'abc']) {
    await send(page, BUTTON, value);
    await expectError(page, plain);
  }
  await expect(theField(page)).toHaveAccessibleDescription(`Błąd: ${plain}`);
});

test('only one bug: the pages are the same until the first error („Zasady dem” 1 and 2)', async ({ page }) => {
  expect(await mainHtml(page, FIXED)).toBe(await mainHtml(page, TEST));
});

test('readings (D-068, D-079): one box per situation, NVDA, VoiceOver and TalkBack in separate lines', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Po wpisaniu wartości „20” i wysłaniu formularza',
      text: '„Błąd: Błąd walidacji: wartość spoza zakresu, lewy nawias kwadratowy, 1, średnik, 12, prawy nawias kwadratowy.” Fokus zostaje na przycisku.',
    },
    {
      situation: 'Po powrocie do pola',
      readers: [
        ['NVDA i TalkBack', '„Błąd, nieprawidłowy wpis. Liczba gości, pole edycji. Błąd: błąd walidacji: wartość spoza zakresu, lewy nawias kwadratowy, 1, średnik, 12, prawy nawias kwadratowy.”'],
        ['VoiceOver', '„20, Liczba gości Błąd: Błąd walidacji: wartość spoza zakresu, lewy nawias kwadratowy, 1, średnik, 12, prawy nawias kwadratowy. nieprawidłowe dane, edycja tekstu.”'],
      ],
      after: 'Nawiasy i średnik czytnik czyta zależnie od ustawień interpunkcji.',
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Po wpisaniu wartości „20” i wysłaniu formularza',
      text: '„Błąd: Wpisz liczbę od 1 do 12. Na większe przyjęcie sala jest za mała.” Fokus zostaje na przycisku.',
    },
    {
      situation: 'Po powrocie do pola',
      readers: [
        ['NVDA i TalkBack', '„Błąd, nieprawidłowy wpis. Liczba gości, pole edycji. Błąd: wpisz liczbę od 1 do 12. Na większe przyjęcie sala jest za mała.”'],
        ['VoiceOver', '„20, Liczba gości Błąd: Wpisz liczbę od 1 do 12. Na większe przyjęcie sala jest za mała. nieprawidłowe dane, edycja tekstu.”'],
      ],
    },
  ]);
});

test('„Co sprawdzić”: three groups, the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:']) expect(steps).toContain(text);
  expect(steps).toContain('Zanotuj, jak czytnik odczytuje „[1;12]” i czy od razu wiesz, co wpisać.');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 9, '9e', 'kandydatkę');
});

test('axe: no violations on either page', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
