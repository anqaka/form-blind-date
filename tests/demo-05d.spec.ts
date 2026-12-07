/**
 * Test 5D „Telefon na pokrętło” (docs/scenarios/date-05.md, section 7).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import { readingBoxes } from './helpers/demo';
import { pairTests, fieldAttrs, baseAttrs, formHtml, status, button } from './helpers/delivery';

const { TEST, FIXED } = pairTests('5D', 'Telefon na pokrętło', 'Pani Dostawa potrzebuje numeru dla kuriera.');

const phone = (page: Page) => page.locator('#pole7');

test('test version, the bug (7.2): the phone field is type="number", autocomplete as in 3.3 in both versions (7.1)', async ({ page }) => {
  await page.goto(TEST);
  const expected = baseAttrs();
  expected[6] = ['pole7', 'Telefon do kuriera', 'number', 'tel-national'];
  expect((await fieldAttrs(page)).fields).toEqual(expected);
  await expect(phone(page)).toHaveRole('spinbutton');
});

test('only one bug: the type is the only difference (7.7)', async ({ page }) => {
  expect(await formHtml(page, FIXED, ['type'])).toBe(await formHtml(page, TEST, ['type']));
});

test('test version (7.2): typed spaces do not stay, the arrow up adds 1, the message shows what was sent', async ({ page }) => {
  await page.goto(TEST);
  await phone(page).pressSequentially('600 100 200');
  expect(await phone(page).inputValue()).not.toBe('600 100 200');
  await phone(page).fill('600100200');
  await phone(page).press('ArrowUp');
  await expect(phone(page)).toHaveValue('600100201');
  await button(page).click();
  await expect(status(page)).toHaveText('Kwiaty w drodze. Pani Dostawa trochę zgaduje adres. Kurier zadzwoni pod: 600100201.');
});

test('corrected version (7.3): the number stays as typed, the arrow up changes nothing', async ({ page }) => {
  await page.goto(FIXED);
  await expect(phone(page)).toHaveRole('textbox');
  await phone(page).pressSequentially('600 100 200');
  await phone(page).press('ArrowUp');
  await expect(phone(page)).toHaveValue('600 100 200');
  await button(page).click();
  await expect(status(page)).toHaveText('Kwiaty w drodze. Pani Dostawa trochę zgaduje adres. Kurier zadzwoni pod: 600 100 200.');
});

test('both versions (7 note): an empty number says „brak numeru”', async ({ page }) => {
  for (const path of [TEST, FIXED]) {
    await page.goto(path);
    await button(page).click();
    await expect(status(page)).toHaveText('Kwiaty w drodze. Pani Dostawa trochę zgaduje adres. Kurier zadzwoni pod: brak numeru.');
  }
});

test('readings (D-063, D-078, D-092): per version, browser behaviour included', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Wejście w pole',
      text: 'czytnik przedstawia pole jako liczbowe',
      readers: [
        ['NVDA', '„pokrętło edytowalne”'],
        ['VoiceOver', '„element kroczący”'],
        ['TalkBack', '„przycisk przewijany”'],
      ],
    },
    { situation: 'Strzałka w górę po wpisaniu numeru', text: 'numer zwiększa się o 1, np. z 600100200 na 600100201' },
    { situation: 'Numer ze spacjami', text: 'odrzucony albo okrojony, bez żadnego komunikatu' },
    { situation: 'Klawiatura ekranowa (TalkBack)', text: 'klawiatura liczbowa' },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Wejście w pole',
      readers: [
        ['NVDA i TalkBack', '„Telefon do kuriera, pole edycji”'],
        ['VoiceOver', '„Telefon do kuriera, telefon”'],
      ],
    },
    { situation: 'Strzałka w górę po wpisaniu numeru', text: 'nic się nie zmienia, kursor zostaje w tekście' },
    { situation: 'Numer ze spacjami', text: 'zapisany tak, jak go wpisano' },
    { situation: 'Klawiatura ekranowa (TalkBack)', text: 'klawiatura telefoniczna' },
  ]);
});
