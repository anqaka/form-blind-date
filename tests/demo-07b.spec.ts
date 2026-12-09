/**
 * Test 7B „Masz jakieś alergie?” (docs/scenarios/date-07.md, section 6; D-095).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import { mainHtml, expectFrame, expectNarrowOk, readingBoxes, stepsText, expectDemoLinks } from './helpers/demo';

const TEST = '/demo/07/7b';
const FIXED = '/demo/07/7b-fixed';
const TITLE = 'Test 7B: Masz jakieś alergie?';
const SITE = 'Randka w ciemno z formularzem';

const yes = (page: Page) => page.getByRole('radio', { name: 'Tak' });
const no = (page: Page) => page.getByRole('radio', { name: 'Nie' });
const field = (page: Page) => page.getByRole('textbox', { name: 'Na co masz alergię?' });
const button = (page: Page) => page.getByRole('button', { name: 'Gotujemy!' });
const status = (page: Page) => page.locator('[data-demo-07-allergy] [data-status]');
const error = (page: Page) => page.locator('#na-co-blad');

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, group, „Zapytam: na co?”, the field only after „Tak”`, async ({ page }) => {
    await expectFrame(page, path, `${TITLE} · ${version} · ${SITE}`, 'Masz jakieś alergie?', 'Randka 7');
    await expect(page.getByText('Zanim ugotujecie coś razem, Pani Wyszukiwarka pyta o alergie.', { exact: true })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Masz jakieś alergie pokarmowe?' })).toBeVisible();
    await expect(no(page)).toBeChecked();
    await expect(yes(page)).toHaveAccessibleDescription('Zapytam: na co?');
    await expect(page.locator('form')).toHaveAttribute('novalidate', '');
    await expect(field(page)).toBeHidden();
    await yes(page).check();
    await expect(field(page)).toBeVisible();
    await expect(field(page)).toHaveAttribute('aria-required', 'true');
    await expect(yes(page)).toBeFocused();
    // On screen the field is under the question, above the button, in both versions.
    const fieldBox = (await field(page).boundingBox())!;
    const buttonBox = (await button(page).boundingBox())!;
    const yesBox = (await yes(page).boundingBox())!;
    expect(fieldBox.y).toBeGreaterThan(yesBox.y);
    expect(fieldBox.y).toBeLessThan(buttonBox.y);
    await no(page).check();
    await expect(field(page)).toBeHidden();
  });

  test(`${path}: „Tak” and an empty field → „Napisz, na co masz alergię.” under the field; focus stays on the button`, async ({ page }) => {
    await page.goto(path);
    await expect(error(page)).toHaveAttribute('role', 'status');
    await expect(error(page)).toHaveAttribute('aria-atomic', 'true');
    await expect(error(page)).toBeEmpty();
    // The region is in the accessibility tree from page load, also while the field is hidden.
    await expect(error(page)).toBeAttached();
    expect(await error(page).evaluate((el) => el.closest('[hidden]'))).toBeNull();
    await yes(page).check();
    await button(page).focus();
    await page.keyboard.press('Enter');
    await expect(error(page)).toHaveText('Błąd: Napisz, na co masz alergię.');
    await expect(field(page)).toHaveAttribute('aria-invalid', 'true');
    await expect(field(page)).toHaveAccessibleDescription('Błąd: Napisz, na co masz alergię.');
    await expect(button(page)).toBeFocused();
    await expect(status(page)).toBeEmpty();
    await field(page).fill('orzechy');
    await expect(error(page)).toBeEmpty();
    await expect(field(page)).not.toHaveAttribute('aria-invalid');
    await button(page).click();
    await expect(status(page)).toHaveText('Zapisane. Gotujemy bez: orzechy');
    await expect(button(page)).toBeFocused();
    await no(page).check();
    await button(page).click();
    await expect(status(page)).toHaveText('Zapisane. Gotujemy bez ograniczeń.');
  });
}

test('test version (6.2): the field is after the button in the DOM, so Tab from „Tak” goes to the button; nothing is said', async ({ page }) => {
  await page.goto(TEST);
  await yes(page).check();
  await page.keyboard.press('Tab');
  await expect(button(page)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(field(page)).toBeFocused();
  await page.waitForTimeout(300);
  await expect(status(page)).toBeEmpty();
});

test('corrected version (6.3): the field follows the group; „Dodano pole” / „Usunięto pole” in the status region, focus stays on the option', async ({ page }) => {
  await page.goto(FIXED);
  await yes(page).check();
  await expect(status(page)).toHaveText('Dodano pole: Na co masz alergię?');
  await expect(yes(page)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(field(page)).toBeFocused();
  await no(page).check();
  await expect(status(page)).toHaveText('Usunięto pole: Na co masz alergię?');
  await expect(no(page)).toBeFocused();
  await expect(status(page)).toHaveAttribute('aria-atomic', 'true');
});

test('only one difference: the place of the field in the DOM („Zasady dem” 1 and 2)', async ({ page }) => {
  // The field goes back to its place right after the group; then both versions are the same.
  const normalize = (main: HTMLElement) => {
    const box = main.querySelector('[data-allergy-field]')!.parentElement!;
    main.querySelector('fieldset')!.after(box);
  };
  expect(await mainHtml(page, TEST, normalize)).toBe(await mainHtml(page, FIXED, normalize));
});

test('the same „Co sprawdzić” on both versions, with the DevTools step first', async ({ page }) => {
  const fixed = await stepsText(page, FIXED);
  expect(fixed.indexOf('Narzędzia')).toBeLessThan(fixed.indexOf('Mysz'));
  expect(await stepsText(page, TEST)).toBe(fixed);
});

test('links: back, rating, the other version (D-040, D-042, D-060)', async ({ page }) => {
  await expectDemoLinks(page, 7, '7b', 'kandydatkę');
});

test('readings (D-068)', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    { situation: 'Wybór „Tak”', text: '„Tak, przycisk opcji, zaznaczony, 2 z 2. Zapytam: na co?” Nic więcej nie jest ogłaszane. Nie wiadomo, że pojawiło się nowe pole.' },
    { situation: 'Następny element po „Tak” (Tab albo przesunięcie palcem w prawo)', text: '„Gotujemy!, przycisk”. Pole o alergii jest dopiero za przyciskiem.' },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    { situation: 'Wybór „Tak”', text: '„Tak, przycisk opcji, zaznaczony, 2 z 2. Zapytam: na co?”, potem komunikat: „Dodano pole: Na co masz alergię?”' },
    {
      situation: 'Następny element po „Tak” (Tab albo przesunięcie palcem w prawo)',
      readers: [
        ['NVDA', '„Na co masz alergię?, pole edycji, wymagane”'],
        ['VoiceOver', '„Na co masz alergię?, wymagane, edycja tekstu”'],
        ['TalkBack', '„Wymagany, Na co masz alergię?, pole edycji”'],
      ],
    },
  ]);
});

test('320 px and 400 %: no sideways scrolling, targets at least 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
