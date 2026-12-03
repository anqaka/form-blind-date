/**
 * Test 3E „Wyślij czy wyślij?” (docs/scenarios/date-03.md, section 8).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks, readingBoxes } from './helpers/demo';

const TEST = '/demo/03/3e';
const FIXED = '/demo/03/3e-fixed';

for (const [path, version, surveyButton, newsletterButton] of [
  [TEST, 'Wersja do testu', 'Wyślij', 'Wyślij'],
  [FIXED, 'Wersja poprawiona', 'Wyślij ankietę', 'Zapisz się do newslettera'],
] as const) {
  test(`${path}: frame, two forms with h2, each with its own status region`, async ({ page }) => {
    await expectFrame(page, path, `Test 3E: Wyślij czy wyślij? · ${version} · Randka w ciemno z formularzem`, 'Jak było?', 'Randka 3');
    await expect(page.getByText('Pan Ankieta dorzucił pod ankietą zapis do swojego newslettera.', { exact: true })).toBeVisible();
    const forms = page.locator('[data-demo-03-survey]');
    await expect(forms).toHaveCount(2);
    await expect(forms.nth(0).getByRole('heading', { level: 2 })).toHaveText('Ankieta');
    await expect(forms.nth(1).getByRole('heading', { level: 2 })).toHaveText('Newsletter Pana Ankiety');
    await expect(page.locator('#podobalo')).toHaveAccessibleName('Co najbardziej Ci się podobało?');
    await expect(page.locator('#email')).toHaveAccessibleName('Twój e-mail');
    await expect(page.locator('#email')).toHaveAttribute('autocomplete', 'email');

    const survey = forms.nth(0).getByRole('button', { name: surveyButton, exact: true });
    const newsletter = forms.nth(1).getByRole('button', { name: newsletterButton, exact: true });
    await newsletter.click();
    await expect(forms.nth(1).getByRole('status')).toHaveText('Pusto? Napisz choć kilka słów.');
    await page.locator('#email').fill('to nie jest e-mail');
    await newsletter.click();
    await expect(forms.nth(1).getByRole('status')).toHaveText('Zapisano do newslettera. Pierwsza ankieta już w drodze.');
    await expect(newsletter).toBeFocused();
    await expect(forms.nth(0).getByRole('status')).toBeEmpty();
    await page.locator('#podobalo').fill('Wszystko!');
    await survey.click();
    await expect(forms.nth(0).getByRole('status')).toHaveText('Ankieta wysłana. Pan Ankieta dziękuje i już szykuje kolejną.');
    await expect(survey).toBeFocused();
  });
}

test('test version: the bug (8.2): two buttons called „Wyślij”', async ({ page }) => {
  await page.goto(TEST);
  await expect(page.locator('main form').getByRole('button', { name: 'Wyślij', exact: true })).toHaveCount(2);
});

test('corrected version (8.3): „Wyślij ankietę” and „Zapisz się do newslettera”', async ({ page }) => {
  await page.goto(FIXED);
  await expect(page.locator('main form').getByRole('button')).toHaveText(['Wyślij ankietę', 'Zapisz się do newslettera']);
});

test('only one bug: with the test button texts, the corrected page is the test page („Zasady dem” 1 and 2)', async ({ page }) => {
  const test_ = await mainHtml(page, TEST);
  const fixed = await mainHtml(page, FIXED, (main) => main.querySelectorAll('form button').forEach((b) => (b.textContent = 'Wyślij')));
  expect(fixed).toBe(test_);
});

test('axe: no rule catches two buttons with the same name; both versions pass', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('readings (D-068): one box, NVDA and VoiceOver together on the list of buttons, then TalkBack', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Przyciski',
      readers: [
        ['NVDA i VoiceOver, na liście przycisków', '„Wyślij, przycisk”, „Wyślij, przycisk”'],
        ['TalkBack', '„Wyślij, przycisk” dwa razy'],
      ],
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Przyciski',
      readers: [
        ['NVDA i VoiceOver, na liście przycisków', '„Wyślij ankietę, przycisk”, „Zapisz się do newslettera, przycisk”'],
        ['TalkBack', '„Wyślij ankietę, przycisk”, potem „Zapisz się do newslettera, przycisk”'],
      ],
    },
  ]);
});

test('„Co sprawdzić”: mouse, keyboard, screen reader; the same on both pages', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:', 'NVDA + F7, „Przyciski”', 'VO + U']) expect(steps).toContain(text);
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link only on the test page', async ({ page }) => {
  await expectDemoLinks(page, 3, '3e', 'kandydata');
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
