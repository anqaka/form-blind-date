/**
 * Test 5E „Prawie wszystko” (docs/scenarios/date-05.md, section 8).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { readingBoxes } from './helpers/demo';
import { pairTests, fieldAttrs, baseAttrs, formHtml } from './helpers/delivery';

const { TEST, FIXED } = pairTests('5E', 'Prawie wszystko', 'Pani Dostawa pamięta prawie wszystko.');

test('test version, the bug (8.2): only „Numer mieszkania” has no autocomplete', async ({ page }) => {
  await page.goto(TEST);
  const expected = baseAttrs();
  expected[3] = ['pole4', 'Numer mieszkania', 'text', null];
  expect((await fieldAttrs(page)).fields).toEqual(expected);
});

test('only one bug: the missing attribute is the only difference (8.7)', async ({ page }) => {
  expect(await formHtml(page, FIXED, ['autocomplete'])).toBe(await formHtml(page, TEST, ['autocomplete']));
});

test('readings (D-063, D-078): predicted, per version, browser behaviour included', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Po autouzupełnieniu',
      readers: [
        ['NVDA i TalkBack', 'wszystkie pola wypełnione poza „Numer mieszkania, pole edycji” (puste)'],
        ['VoiceOver', 'wszystkie pola wypełnione poza „Numer mieszkania, edycja tekstu” (puste)'],
      ],
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Po autouzupełnieniu',
      readers: [
        ['NVDA i TalkBack', 'wszystkie pola wypełnione, także „Numer mieszkania, pole edycji, 3”'],
        ['VoiceOver', 'wszystkie pola wypełnione, także „3, Numer mieszkania, edycja tekstu”'],
      ],
    },
  ]);
});
