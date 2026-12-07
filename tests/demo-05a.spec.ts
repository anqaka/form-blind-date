/**
 * Test 5A „Nic nie pamięta” (docs/scenarios/date-05.md, section 4).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { readingBoxes } from './helpers/demo';
import { pairTests, fieldAttrs, baseAttrs, formHtml } from './helpers/delivery';

const { TEST, FIXED } = pairTests('5A', 'Nic nie pamięta', 'Pani Dostawa prosi o adres do wysyłki kwiatów.');

test('test version, the bug (4.2): no field has autocomplete; types, labels and neutral names as in the corrected version', async ({ page }) => {
  await page.goto(TEST);
  const attrs = await fieldAttrs(page);
  expect(attrs.form).toBeNull();
  expect(attrs.fields).toEqual(baseAttrs().map(([id, label, type]) => [id, label, type, null]));
});

test('only one bug: without autocomplete, the corrected page is the test page (4.7)', async ({ page }) => {
  expect(await formHtml(page, FIXED, ['autocomplete'])).toBe(await formHtml(page, TEST, ['autocomplete']));
});

test('readings (D-063, D-078): predicted, per version, browser behaviour included', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Pole »Imię« z zapisanym adresem',
      text: 'brak propozycji, wszystko trzeba wpisać ręcznie',
    },
    {
      situation: 'Odczyt pola',
      readers: [['NVDA i TalkBack', '„Imię, pole edycji”'], ['VoiceOver', '„Imię, edycja tekstu”']],
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Pole »Imię« z zapisanym adresem',
      text: 'przeglądarka proponuje zapisany adres. Po wyborze wypełniają się wszystkie pola',
    },
    {
      situation: 'Odczyt pola',
      readers: [
        ['NVDA i TalkBack', '„Imię, pole edycji”, czasem z informacją o propozycjach'],
        ['VoiceOver', '„Imię, edycja tekstu”, czasem z informacją o propozycjach'],
      ],
    },
  ]);
});
