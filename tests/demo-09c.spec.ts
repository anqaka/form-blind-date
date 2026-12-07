/**
 * Test 9C „Szept w dymku” (docs/scenarios/date-09.md, sections 3 and 6).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, readingBoxes, expectNarrowOk, expectDemoLinks } from './helpers/demo';
import { theField, send, expectError, expectSuccess } from './helpers/account';

const TEST = '/demo/09/9c';
const FIXED = '/demo/09/9c-fixed';
const BUTTON = 'Dołącz';
const HINT = 'Kod ma 6 znaków: litery i cyfry, np. AB12CD.';

for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
  test(`${path}: frame, context, code field`, async ({ page }) => {
    await expectFrame(page, path, `Test 9C: Szept w dymku · ${version} · Randka w ciemno z formularzem`, 'Dołącz do kalendarza', 'Randka 9');
    await expect(page.getByText('Pani Hasło wysłała Ci kod zaproszenia do wspólnego kalendarza.', { exact: true })).toBeVisible();
    const field = page.getByLabel('Kod zaproszenia');
    await expect(field).toHaveAttribute('autocomplete', 'off');
    await expect(field).toHaveAttribute('autocapitalize', 'characters');
    await expect(field).toHaveAccessibleDescription('');
  });

  test(`${path}: an empty field gets „Podaj kod zaproszenia.” without the „i” icon (3.4)`, async ({ page }) => {
    await page.goto(path);
    await page.getByRole('button', { name: BUTTON }).click();
    await expectError(page, 'Podaj kod zaproszenia.');
    await expect(page.getByRole('img', { name: 'Więcej informacji' })).toHaveCount(0);
  });

  test(`${path}: 6 letters or digits in any case are accepted (6.1)`, async ({ page }) => {
    await page.goto(path);
    await send(page, BUTTON, 'ab12cd');
    await expectSuccess(page, BUTTON, 'Dołączono do kalendarza. Pierwsza randka już w planach.');
  });
}

test('test version, the bug (6.2, D-088): „Nieprawidłowy kod.” and the hint only in a tooltip on mouse hover over an „i” image that cannot be focused', async ({ page }) => {
  await page.goto(TEST);
  await send(page, BUTTON, '123');
  await expectError(page, 'Nieprawidłowy kod.');
  const icon = page.getByRole('img', { name: 'Więcej informacji' });
  const tooltip = page.locator('[data-hint-tooltip]');
  await expect(icon).not.toHaveAttribute('title');
  await expect(icon).not.toHaveAttribute('tabindex');
  await expect(icon).toHaveAccessibleDescription('');
  // Hidden until the mouse is over the icon; hidden from screen readers; never in the live error text.
  await expect(tooltip).toBeHidden();
  await expect(tooltip).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('[data-error]')).not.toContainText('Kod ma 6', { useInnerText: true });
  await icon.hover();
  await expect(tooltip).toBeVisible();
  await expect(tooltip).toHaveText(HINT);
  // It does not cover the field: it starts below it and fits in the page.
  const field = await theField(page).boundingBox();
  const box = await tooltip.boundingBox();
  expect(box!.y).toBeGreaterThanOrEqual(field!.y + field!.height);
  await page.mouse.move(0, 0);
  await expect(tooltip).toBeHidden();
  // Tab from the field goes to the button: the icon is not on the way.
  await theField(page).focus();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: BUTTON })).toBeFocused();
  await send(page, BUTTON, 'AB12C!');
  await expectError(page, 'Nieprawidłowy kod.');
});

test('corrected version (6.3): the hint is in the message, linked with the field, without an icon', async ({ page }) => {
  await page.goto(FIXED);
  await send(page, BUTTON, '123');
  await expectError(page, `Nieprawidłowy kod. ${HINT}`);
  await expect(theField(page)).toHaveAccessibleDescription(`Błąd: Nieprawidłowy kod. ${HINT}`);
  await expect(page.getByRole('img', { name: 'Więcej informacji' })).toHaveCount(0);
});

test('only one bug: the pages are the same until the first error, apart from the icon template („Zasady dem” 1 and 2)', async ({ page }) => {
  const normalize = (main: HTMLElement) => main.querySelector('[data-hint-icon]')?.remove();
  expect(await mainHtml(page, FIXED, normalize)).toBe(await mainHtml(page, TEST, normalize));
});

test('readings (D-068, D-079): one box per situation, NVDA, VoiceOver and TalkBack in separate lines', async ({ page }) => {
  expect(await readingBoxes(page, TEST)).toEqual([
    {
      situation: 'Po wpisaniu wartości »123« i wysłaniu formularza',
      text: '„Błąd: Nieprawidłowy kod. Więcej informacji.” Fokus zostaje na przycisku.',
    },
    {
      situation: 'Po powrocie do pola',
      readers: [
        ['NVDA i TalkBack', '„Błąd, nieprawidłowy wpis. Kod zaproszenia, pole edycji. Błąd: nieprawidłowy kod. Więcej informacji.”'],
        ['VoiceOver', '„123, Kod zaproszenia Błąd: Nieprawidłowy kod. Więcej informacji. nieprawidłowe dane, edycja tekstu.”'],
      ],
      after: 'Wskazówka pojawia się tylko po najechaniu myszą na ikonę. Czytniki anonsują wskazówkę, jeśli nawigują element po elemencie i sprawdzą obrazek.',
    },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    {
      situation: 'Po wpisaniu wartości »123« i wysłaniu formularza',
      text: '„Błąd: Nieprawidłowy kod. Kod ma 6 znaków: litery i cyfry, na przykład AB12CD.” Fokus zostaje na przycisku.',
    },
    {
      situation: 'Po powrocie do pola',
      readers: [
        ['NVDA i TalkBack', '„Kod zaproszenia, pole edycji, nieprawidłowe. Błąd: Nieprawidłowy kod. Kod ma 6 znaków: litery i cyfry, na przykład AB12CD.”'],
        ['VoiceOver', '„123, Kod zaproszenia Błąd: Nieprawidłowy kod. Kod ma 6 znaków: litery i cyfry, na przykład AB12CD. nieprawidłowe dane, edycja tekstu.”'],
      ],
    },
  ]);
});

test('„Co sprawdzić”: three groups, the same on both pages; TalkBack does not name the icon (D-075)', async ({ page }) => {
  const steps = await stepsText(page, TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:', 'NVDA:', 'VoiceOver:', 'TalkBack:']) expect(steps).toContain(text);
  expect(steps).toContain('TalkBack: to samo. Jeśli przy komunikacie jest coś jeszcze, spróbuj tego dotknąć i zanotuj, co się stało.');
  expect(steps).not.toContain('ikony');
  expect(await stepsText(page, FIXED)).toBe(steps);
});

test('links: back to the date, other version, rating link only on the test page', async ({ page }) => {
  await expectDemoLinks(page, 9, '9c', 'kandydatkę');
});

test('axe: no violations on either page', async ({ page }) => {
  expect(await axeRuleIds(page, TEST)).toEqual([]);
  expect(await axeRuleIds(page, FIXED)).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [TEST, FIXED]);
});
