/**
 * Test 5C „Udaje, że nie pamięta” (docs/scenarios/date-05.md, section 6).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { readingBoxes } from './helpers/demo';
import { pairTests, fieldAttrs, baseAttrs, formHtml } from './helpers/delivery';

const { TEST, FIXED } = pairTests('5C', 'Udaje, że nie pamięta', 'Pani Dostawa twierdzi, że to dla Twojego bezpieczeństwa.');

test('test version, the bug (6.2): the form and every field have autocomplete="off"', async ({ page }) => {
  await page.goto(TEST);
  const attrs = await fieldAttrs(page);
  expect(attrs.form).toBe('off');
  expect(attrs.fields).toEqual(baseAttrs().map(([id, label, type]) => [id, label, type, 'off']));
});

test('only one bug: autocomplete="off" is the only difference (6.7)', async ({ page }) => {
  expect(await formHtml(page, FIXED, ['autocomplete'])).toBe(await formHtml(page, TEST, ['autocomplete']));
});

test('readings (D-063, D-078): predicted, per version, browser behaviour included', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Pole »Imię« z zapisanym adresem',
      text: 'propozycji nie ma albo Chrome je pokazuje, mimo wyłączenia (zależnie od przeglądarki)',
    },
    {
      situation: 'Odczyt pola',
      readers: [['NVDA i TalkBack', '„Imię, pole edycji”'], ['VoiceOver', '„Imię, edycja tekstu”']],
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Pole »Imię« z zapisanym adresem',
      text: 'przeglądarka proponuje zapisany adres',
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
