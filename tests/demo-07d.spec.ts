/**
 * Test 7D „Umówmy się” (docs/scenarios/date-07.md, section 8; D-091, D-095).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import { mainHtml, expectFrame, expectNarrowOk, readingBoxes, stepsText, expectDemoLinks } from './helpers/demo';

const TEST = '/demo/07/7d';
const FIXED = '/demo/07/7d-fixed';
const TITLE = 'Test 7D: Umówmy się';
const SITE = 'Randka w ciemno z formularzem';
const LINKS = ['Twoje imię: jak się do Ciebie zwracać?', 'Kiedy?: wybierz termin', 'Twój e-mail: gdzie wysłać listę zakupów?'];
/** Errors under the fields, without the label again (PO, 2026-12-09). */
const ERRORS = ['Podaj imię, jak się do Ciebie zwracać?', 'Wybierz termin', 'Podaj adres e-mail, na który wyślę listę zakupów.'];

const name = (page: Page) => page.getByRole('textbox', { name: 'Twoje imię' });
const email = (page: Page) => page.getByRole('textbox', { name: 'Twój e-mail' });
const radios = (page: Page) => page.getByRole('group', { name: 'Kiedy?' }).getByRole('radio');
const button = (page: Page) => page.getByRole('button', { name: 'Umówmy się' });
const summary = (page: Page) => page.locator('[data-summary]');
const status = (page: Page) => page.locator('[data-demo-07-meeting] [data-status]');

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame; every field required visibly and in the code (D-095)`, async ({ page }) => {
    await expectFrame(page, path, `${TITLE} · ${version} · ${SITE}`, 'Umówmy się na gotowanie', 'Randka 7');
    await expect(page.getByText('Pani Wyszukiwarka chce ustalić szczegóły.', { exact: true })).toBeVisible();
    await expect(page.getByText('Wszystkie pola są obowiązkowe.', { exact: true })).toBeVisible();
    await expect(page.locator('form')).toHaveAttribute('novalidate', '');
    await expect(name(page)).toHaveAttribute('aria-required', 'true');
    await expect(name(page)).toHaveAttribute('autocomplete', 'given-name');
    await expect(email(page)).toHaveAttribute('aria-required', 'true');
    await expect(email(page)).toHaveAttribute('type', 'email');
    await expect(radios(page)).toHaveCount(3);
    for (const radio of await radios(page).all()) {
      await expect(radio).toHaveAttribute('required', '');
      await expect(radio).not.toBeChecked();
    }
    await expect(page.getByRole('radio', { name: 'Piątek, 19:00' })).toBeVisible();
    await expect(page.getByRole('radio', { name: 'Sobota, 18:00' })).toBeVisible();
    await expect(page.getByRole('radio', { name: 'Niedziela, 13:00' })).toBeVisible();
    await expect(summary(page)).toBeHidden();
    // Required in the accessibility tree too (what screen readers say as „wymagane”).
    for (const loc of [name(page), email(page), radios(page).first()]) {
      const required = await loc.evaluate((el) => (el as HTMLInputElement).required || el.getAttribute('aria-required') === 'true');
      expect(required).toBe(true);
    }
  });

  test(`${path}: the summary and the field errors after an empty „Umówmy się”; links move focus to the fields`, async ({ page }) => {
    await page.goto(path);
    await button(page).click();
    await expect(summary(page)).toBeVisible();
    await expect(summary(page).getByRole('heading', { level: 2 })).toHaveText('Brakuje jeszcze 3 rzeczy, uzupełnij pola');
    await expect(summary(page).getByRole('link')).toHaveText(LINKS);
    await expect(summary(page)).not.toHaveAttribute('role');
    await expect(summary(page)).not.toHaveAttribute('aria-live');
    await expect(summary(page)).toHaveAttribute('tabindex', '-1');
    for (const [loc, text] of [[name(page), ERRORS[0]], [email(page), ERRORS[2]]] as const) {
      await expect(loc).toHaveAttribute('aria-invalid', 'true');
      await expect(loc).toHaveAccessibleDescription(`Błąd: ${text}`);
    }
    for (const radio of await radios(page).all()) {
      await expect(radio).toHaveAttribute('aria-invalid', 'true');
      await expect(radio).toHaveAccessibleDescription(`Błąd: ${ERRORS[1]}`);
    }
    // Field errors are not live regions (D-085).
    await expect(page.locator('[data-field-error][role], [data-field-error][aria-live]')).toHaveCount(0);
    await summary(page).getByRole('link', { name: LINKS[0] }).click();
    await expect(name(page)).toBeFocused();
    await summary(page).getByRole('link', { name: LINKS[1] }).click();
    await expect(page.getByRole('radio', { name: 'Piątek, 19:00' })).toBeFocused();
    await summary(page).getByRole('link', { name: LINKS[2] }).press('Enter');
    await expect(email(page)).toBeFocused();
    // A filled field loses its error at once; the summary changes only after the next „Umówmy się”.
    await name(page).fill('Ola');
    await expect(name(page)).not.toHaveAttribute('aria-invalid');
    await expect(page.locator('#imie-error')).toBeHidden();
    await expect(summary(page).getByRole('link')).toHaveCount(3);
    await page.getByRole('radio', { name: 'Sobota, 18:00' }).check();
    await expect(radios(page).first()).not.toHaveAttribute('aria-invalid');
    await button(page).click();
    await expect(summary(page).getByRole('heading', { level: 2 })).toHaveText('Brakuje jeszcze jednej rzeczy, uzupełnij pole');
    await expect(summary(page).getByRole('link')).toHaveText([LINKS[2]]);
    await email(page).fill('ola.test@example.com');
    await button(page).click();
    await expect(summary(page)).toBeHidden();
    await expect(status(page)).toHaveText('Umówione!');
    await expect(button(page)).toBeFocused();
  });

  test(`${path}: the plural of the summary heading, 2 things`, async ({ page }) => {
    await page.goto(path);
    await name(page).fill('Ola');
    await button(page).click();
    await expect(summary(page).getByRole('heading', { level: 2 })).toHaveText('Brakuje jeszcze 2 rzeczy, uzupełnij pola');
  });
}

test('test version (8.2): focus stays on the button after „Umówmy się” with errors', async ({ page }) => {
  await page.goto(TEST);
  await button(page).focus();
  await page.keyboard.press('Enter');
  await expect(summary(page)).toBeVisible();
  await expect(button(page)).toBeFocused();
});

test('corrected version (8.3): focus moves to the summary after „Umówmy się” with errors, every time', async ({ page }) => {
  await page.goto(FIXED);
  await button(page).focus();
  await page.keyboard.press('Enter');
  await expect(summary(page)).toBeFocused();
  await button(page).click();
  await expect(summary(page)).toBeFocused();
});

test('only one difference: whether focus moves („Zasady dem” 1 and 2)', async ({ page }) => {
  const normalize = (main: HTMLElement) => main.querySelector('[data-summary-focus]')!.removeAttribute('data-summary-focus');
  expect(await mainHtml(page, TEST, normalize)).toBe(await mainHtml(page, FIXED, normalize));
});

test('the same „Co sprawdzić” on both versions, with the DevTools step first', async ({ page }) => {
  const fixed = await stepsText(page, FIXED);
  expect(fixed.indexOf('Narzędzia')).toBeLessThan(fixed.indexOf('Mysz'));
  expect(await stepsText(page, TEST)).toBe(fixed);
});

test('links: back, rating, the other version (D-040, D-042, D-060)', async ({ page }) => {
  await expectDemoLinks(page, 7, '7d', 'kandydatkę');
});

test('readings (D-068)', async ({ page }) => {
  const readers = [
    ['NVDA', '„Twoje imię, pole edycji, wymagane, nieprawidłowy wpis. Błąd: Podaj imię, jak się do Ciebie zwracać?”'],
    ['VoiceOver', '„Twoje imię. Błąd, Podaj imię, jak się do Ciebie zwracać?, wymagane, nieprawidłowe dane, edycja tekstu”'],
    ['TalkBack', '„Błąd, nieprawidłowy wpis. Wymagany. Twoje imię, pole edycji. Błąd: Podaj imię, jak się do Ciebie zwracać?”'],
  ];
  expect(await readingBoxes(page, TEST)).toEqual([
    { situation: 'Po „Umówmy się” z pustym formularzem', text: 'Nic nie jest ogłaszane. Fokus zostaje na „Umówmy się, przycisk”. Nie wiadomo, że formularz nie został wysłany.' },
    { situation: 'Po pierwszym linku w podsumowaniu', readers },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    { situation: 'Po „Umówmy się” z pustym formularzem', text: '„Brakuje jeszcze 3 rzeczy, uzupełnij pola, nagłówek poziom 2. Lista, 3 elementy. Twoje imię: jak się do Ciebie zwracać?, link…”' },
    { situation: 'Po pierwszym linku w podsumowaniu', readers },
  ]);
});

test('320 px and 400 %: no sideways scrolling, targets at least 24 px (with the summary shown)', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(FIXED);
  await button(page).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
