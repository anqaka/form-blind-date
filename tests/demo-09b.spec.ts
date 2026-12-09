/**
 * Test 9B „Nie ten format” (docs/scenarios/date-09.md, sections 3 and 5).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingBoxes, expectNarrowOk, expectDemoLinks } from './helpers/demo';
import { theField, send, expectError, expectSuccess } from './helpers/account';

const TEST = '/demo/09/9b';
const FIXED = '/demo/09/9b-fixed';
const BUTTON = 'Zapisz datę';
// D-079: the format in words, as in test 2A; the corrected version's error has the same text.
const HINT = 'Wpisz dzień, miesiąc i rok, oddzielone kropkami (DD.MM.RRRR), np. 14.02.2027.';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, text field with its instruction and without inputmode (D-075)`, async ({ page }) => {
    await expectFrame(page, path, `Test 9B: Nie ten format · ${version} · Randka w ciemno z formularzem`, 'Wasza rocznica', 'Randka 9');
    await expect(page.getByText('Pani Hasło zapisuje datę Waszej rocznicy.', { exact: true })).toBeVisible();
    const field = page.getByLabel('Data rocznicy');
    await expect(field).toHaveAttribute('type', 'text');
    await expect(field).not.toHaveAttribute('inputmode');
    await expect(field).toHaveAccessibleDescription(HINT);
  });

  test(`${path}: an empty field gets „Podaj datę rocznicy.” (3.4)`, async ({ page }) => {
    await page.goto(path);
    await page.getByRole('button', { name: BUTTON }).click();
    await expectError(page, 'Podaj datę rocznicy.');
  });

  test(`${path}: DD.MM.RRRR is saved, without checking that the date exists (5.1)`, async ({ page }) => {
    await page.goto(path);
    await send(page, BUTTON, '14.02.2027');
    await expectSuccess(page, BUTTON, 'Zapisano: 14.02.2027. Pani Hasło już kupuje kwiaty.');
    await send(page, BUTTON, '31.02.2027');
    await expectSuccess(page, BUTTON, 'Zapisano: 31.02.2027. Pani Hasło już kupuje kwiaty.');
  });
}

test('test version, the bug (5.2): the message suggests MM/DD/RRRR, and following it fails again', async ({ page }) => {
  await page.goto(TEST);
  const wrong = 'Wpisz miesiąc, dzień i rok, oddzielone ukośnikami (MM/DD/RRRR), np. 02/14/2027.';
  await send(page, BUTTON, '14 lutego');
  await expectError(page, wrong);
  await expect(theField(page)).toHaveAccessibleDescription(`${HINT} Błąd: ${wrong}`);
  await send(page, BUTTON, '02/14/2027');
  await expectError(page, wrong);
});

test('corrected version (5.3): the message gives the expected format, and following it works', async ({ page }) => {
  await page.goto(FIXED);
  const right = HINT;
  await send(page, BUTTON, '14 lutego');
  await expectError(page, right);
  await expect(theField(page)).toHaveAccessibleDescription(`${HINT} Błąd: ${right}`);
  await send(page, BUTTON, '02/14/2027');
  await expectError(page, right);
  await send(page, BUTTON, '14.02.2027');
  await expectSuccess(page, BUTTON, 'Zapisano: 14.02.2027. Pani Hasło już kupuje kwiaty.');
});

test('only one bug: the pages are the same until the first error („Zasady dem” 1 and 2)', async ({ page }) => {
  expect(await mainHtml(page, FIXED)).toBe(await mainHtml(page, TEST));
});

test('readings (D-068, D-079): one box per situation, NVDA, VoiceOver and TalkBack in separate lines', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Po wpisaniu wartości „14 lutego” i wysłaniu formularza',
      readers: [
        ['NVDA', '„Błąd: Wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM slash DD slash RRRR, na przykład 02 slash 14 slash 2027.”'],
        ['VoiceOver', '„Błąd: Wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM ukośnik DD ukośnik RRRR, na przykład 02 ukośnik 14 ukośnik 2027.”'],
        ['TalkBack', '„Błąd: wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM DD RRRR, na przykład 02 14 2027.”'],
      ],
      after: 'Fokus zostaje na przycisku.',
    },
    {
      situation: 'Po powrocie do pola',
      readers: [
        ['NVDA', '„Błąd, nieprawidłowy wpis. Data rocznicy, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DD kropka MM kropka RRRR, na przykład 14 lutego 2027 roku. Błąd: wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM slash DD slash RRRR, na przykład 02 slash 14 slash 2027.”'],
        ['VoiceOver', '„14 lutego, Data rocznicy Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku. Błąd: Wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM ukośnik DD ukośnik RRRR, na przykład 02 ukośnik 14 ukośnik 2027. nieprawidłowe dane, edycja tekstu.”'],
        ['TalkBack', '„Błąd, nieprawidłowy wpis. Data rocznicy, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku. Błąd: wpisz miesiąc, dzień i rok, oddzielone ukośnikami MM DD RRRR, na przykład 02 14 2027.”'],
      ],
      after: 'Instrukcja i komunikat podają różną kolejność i różne znaki.',
    },
    {
      situation: 'Po wpisaniu daty według komunikatu',
      text: 'ten sam błąd jeszcze raz',
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Po wpisaniu wartości „14 lutego” i wysłaniu formularza',
      readers: [
        ['NVDA', '„Błąd: Wpisz dzień, miesiąc i rok, oddzielone kropkami DD kropka MM kropka RRRR, na przykład 14 lutego 2027 roku.”'],
        ['VoiceOver', '„Błąd: Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku.”'],
        ['TalkBack', '„Błąd: wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku.”'],
      ],
      after: 'Fokus zostaje na przycisku.',
    },
    {
      situation: 'Po powrocie do pola',
      readers: [
        ['NVDA', '„Błąd, nieprawidłowy wpis. Data rocznicy, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DD kropka MM kropka RRRR, na przykład 14 lutego 2027 roku. Błąd: wpisz dzień, miesiąc i rok, oddzielone kropkami DD kropka MM kropka RRRR, na przykład 14 lutego 2027 roku.”'],
        ['VoiceOver', '„14 lutego, Data rocznicy Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku. Błąd: Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku. nieprawidłowe dane, edycja tekstu.”'],
        ['TalkBack', '„Błąd, nieprawidłowy wpis. Data rocznicy, pole edycji. Wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku. Błąd: wpisz dzień, miesiąc i rok, oddzielone kropkami DDMMRRRR, na przykład 14 lutego 2027 roku.”'],
      ],
      after: 'Instrukcja i komunikat mówią to samo.',
    },
    {
      situation: 'Po wpisaniu daty według komunikatu',
      text: '„Zapisano: 14 lutego 2027 roku. Pani Hasło już kupuje kwiaty.”',
    },
  ]);
});

test('„Co sprawdzić”: three groups, the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:']) expect(steps).toContain(text);
  expect(steps).toContain('Popraw datę dokładnie według komunikatu i zapisz ponownie. Zanotuj, co się stało.');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link on both pages (D-105)', async ({ page }) => {
  await expectDemoLinks(page, 9, '9b', 'kandydatkę');
});

test('axe: no violations on either page', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
