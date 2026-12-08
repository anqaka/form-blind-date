/**
 * Test 5B „Pamięta, ale nie to” (docs/scenarios/date-05.md, section 5).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { readingBoxes } from './helpers/demo';
import { pairTests, fieldAttrs, baseAttrs, formHtml, AUTOFILL_READERS, AUTOFILL_NOTE } from './helpers/delivery';

const { TEST, FIXED } = pairTests('5B', 'Pamięta, ale nie to', 'Pani Dostawa tym razem coś pamięta.');

test('test version, the bug (5.2): „Imię” has family-name, „Nazwisko” has given-name; the rest as in 3.3', async ({ page }) => {
  await page.goto(TEST);
  const expected = baseAttrs();
  expected[0] = ['pole1', 'Imię', 'text', 'family-name'];
  expected[1] = ['pole2', 'Nazwisko', 'text', 'given-name'];
  expect((await fieldAttrs(page)).fields).toEqual(expected);
});

test('only one bug: the swapped values are the only difference (5.7)', async ({ page }) => {
  expect(await formHtml(page, FIXED, ['autocomplete'])).toBe(await formHtml(page, TEST, ['autocomplete']));
});

test('readings (D-063, D-078, D-092, D-094): per version, readers first, then the browser behaviour and the note', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Pole „Imię” z zapisanym adresem',
      readers: AUTOFILL_READERS,
      after: `Przeglądarka proponuje zapisany adres i wypełnia pola według autocomplete, więc przy pomylonych wartościach wpisuje dane w złe pola. ${AUTOFILL_NOTE}`,
    },
    {
      situation: 'Po autouzupełnieniu',
      readers: [
        ['NVDA i TalkBack', '„Imię, pole edycji, Testowa”, „Nazwisko, pole edycji, Ola”'],
        ['VoiceOver', '„Testowa, Imię, edycja tekstu”, „Ola, Nazwisko, edycja tekstu”'],
      ],
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Pole „Imię” z zapisanym adresem',
      readers: AUTOFILL_READERS,
      after: `Przeglądarka proponuje zapisany adres. Po wyborze wypełniają się wszystkie pola. ${AUTOFILL_NOTE}`,
    },
    {
      situation: 'Po autouzupełnieniu',
      readers: [
        ['NVDA i TalkBack', '„Imię, pole edycji, Ola”, „Nazwisko, pole edycji, Testowa”'],
        ['VoiceOver', '„Ola, Imię, edycja tekstu”, „Testowa, Nazwisko, edycja tekstu”'],
      ],
    },
  ]);
});
