/**
 * Test 9F „Nie zdradza sekretów” (docs/scenarios/date-09.md, sections 3.3 and 9): one version only.
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import { expectFrame, axeRuleIds, stepsText, readingBoxes, expectNarrowOk } from './helpers/demo';
import { errorTexts, expectLiveRegion } from './helpers/account';

const PAGE = '/demo/09/9f';
const EMAIL = 'ola.test@example.com';
const PASSWORD = 'Rower-Plaza-42';
const WRONG = 'Nieprawidłowy e-mail lub hasło.';

const email = (page: Page) => page.getByRole('textbox', { name: 'E-mail' });
const password = (page: Page) => page.getByLabel('Hasło', { exact: true });
const logIn = async (page: Page, e: string, p: string) => {
  await email(page).fill(e);
  await password(page).fill(p);
  await page.getByRole('button', { name: 'Zaloguj się' }).click();
};
const status = (page: Page) => page.locator('[data-demo-09-login] [data-status]');

test('frame, context, „Twoja notatka”, fields with autocomplete; no corrected version', async ({ page }) => {
  await expectFrame(page, PAGE, 'Test 9F: Nie zdradza sekretów · Wersja do testu · Randka w ciemno z formularzem', 'Zaloguj się do kalendarza', 'Randka 9');
  await expect(page.getByText('Pani Hasło pilnuje Waszego kalendarza. Spróbuj się zalogować.', { exact: true })).toBeVisible();
  const note = page.getByRole('region', { name: 'Twoja notatka' });
  await expect(note).toContainText('Dane do demo, fikcyjne. Możesz je zaznaczyć i skopiować.');
  await expect(note.locator('dd')).toHaveText([EMAIL, PASSWORD]);
  await expect(email(page)).toHaveAttribute('type', 'email');
  await expect(email(page)).toHaveAttribute('autocomplete', 'username');
  await expect(password(page)).toHaveAttribute('type', 'password');
  await expect(password(page)).toHaveAttribute('autocomplete', 'current-password');
  await expect(page.getByRole('link', { name: /Zobacz wersję/ })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydatkę' })).toHaveAttribute('href', '/dates/09#werdykt-9f');
  await expect(page.getByRole('link', { name: 'Wróć do randki 9', exact: true })).toHaveAttribute('href', '/dates/09#test-9f');
});

test('„Pokaż hasło” as in 9A: the text changes, no aria-pressed (D-075)', async ({ page }) => {
  await page.goto(PAGE);
  await page.getByRole('button', { name: 'Pokaż hasło' }).click();
  await expect(password(page)).toHaveAttribute('type', 'text');
  await expect(page.getByRole('button', { name: 'Ukryj hasło' })).not.toHaveAttribute('aria-pressed');
});

test('empty fields (D-075, D-082): „Podaj …” in the live region under each empty field, focus stays on the button, no general message', async ({ page }) => {
  await page.goto(PAGE);
  await page.getByRole('button', { name: 'Zaloguj się' }).click();
  await expect.poll(() => errorTexts(page)).toEqual(['Podaj swój adres e-mail.', 'Podaj hasło.']);
  await expect(page.getByRole('button', { name: 'Zaloguj się' })).toBeFocused();
  await expect(email(page)).toHaveAttribute('aria-invalid', 'true');
  await expect(email(page)).toHaveAccessibleDescription('Błąd: Podaj swój adres e-mail.');
  await expect(password(page)).toHaveAccessibleDescription('Błąd: Podaj hasło.');
  // Filling a field removes its „Podaj …”.
  await email(page).fill(EMAIL);
  await expect.poll(() => errorTexts(page)).toEqual(['Podaj hasło.']);
  await expect(email(page)).not.toHaveAttribute('aria-invalid');
  await page.getByRole('button', { name: 'Zaloguj się' }).click();
  await expect(page.getByRole('button', { name: 'Zaloguj się' })).toBeFocused();
  await expect.poll(() => errorTexts(page)).toEqual(['Podaj hasło.']);
});

test('wrong data (D-082): one general message in the live region above the form, linked with both fields, focus stays on the button (9.1)', async ({ page }) => {
  await page.goto(PAGE);
  await logIn(page, EMAIL, 'Rower-Plaza-41');
  await expect.poll(() => errorTexts(page)).toEqual([WRONG]);
  await expect(page.getByRole('button', { name: 'Zaloguj się' })).toBeFocused();
  for (const field of [email(page), password(page)]) {
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(`Błąd: ${WRONG}`);
  }
  // Above the form.
  const above = await page.evaluate(() => {
    const error = document.getElementById('login-error')!;
    const form = document.querySelector('[data-demo-09-login] form')!;
    return Boolean(error.compareDocumentPosition(form) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(above).toBe(true);
  await expect(status(page)).toHaveText('');
  for (const id of ['login-error', 'email-error', 'haslo-error']) await expectLiveRegion(page.locator(`#${id}`));
});

test('the same message for a wrong e-mail and a wrong password (9.5)', async ({ page }) => {
  await page.goto(PAGE);
  await logIn(page, 'ala.test@example.com', PASSWORD);
  await expect.poll(() => errorTexts(page)).toEqual([WRONG]);
  await logIn(page, EMAIL, 'rower-plaza-42');
  await expect.poll(() => errorTexts(page)).toEqual([WRONG]);
});

test('correct data from the note: „Zalogowano…”, focus stays on the button', async ({ page }) => {
  await page.goto(PAGE);
  await logIn(page, EMAIL, 'wrong-one');
  await logIn(page, ` ${EMAIL.toUpperCase()} `, PASSWORD);
  await expect(status(page)).toHaveText('Zalogowano. Witaj w Waszym kalendarzu!');
  await expect.poll(() => errorTexts(page)).toEqual([]);
  await expect(email(page)).not.toHaveAttribute('aria-invalid');
  await expect(page.getByRole('button', { name: 'Zaloguj się' })).toBeFocused();
});

test('„Nie pamiętasz hasła?” shows the sentence in place, focus stays on it (9.5)', async ({ page }) => {
  await page.goto(PAGE);
  const forgot = page.getByRole('button', { name: 'Nie pamiętasz hasła?' });
  const text = page.getByText('W prawdziwym serwisie na Twój e-mail przyszedłby teraz link do ustawienia nowego hasła.');
  await expect(forgot).toHaveAttribute('aria-expanded', 'false');
  await expect(text).toBeHidden();
  await forgot.click();
  await expect(forgot).toHaveAttribute('aria-expanded', 'true');
  await expect(text).toBeVisible();
  await expect(forgot).toBeFocused();
  await forgot.click();
  await expect(text).toBeHidden();
});

test('readings (D-068, D-079): one box per situation, NVDA, VoiceOver and TalkBack in separate lines', async ({ page }) => {
  expect(await readingBoxes(page, PAGE)).toEqual([
    {
      situation: 'Po wysłaniu z błędnym hasłem',
      text: '„Błąd: Nieprawidłowy e-mail lub hasło.” Fokus zostaje na przycisku.',
    },
    {
      situation: 'Po powrocie do pola »E-mail«',
      readers: [
        ['NVDA i TalkBack', '„Błąd, nieprawidłowy wpis. E-mail, pole edycji. Błąd: nieprawidłowy e-mail lub hasło.”'],
        ['VoiceOver', '„ola.test@example.com, E-mail Błąd: Nieprawidłowy e-mail lub hasło. nieprawidłowe dane, e-mail.”'],
      ],
      after: 'Komunikat nie mówi, czy błąd jest w e-mailu, czy w haśle, ani jakie jest hasło.',
    },
  ]);
});

test('„Co sprawdzić”: three groups', async ({ page }) => {
  const steps = await stepsText(page, PAGE);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:', 'NVDA:', 'VoiceOver:', 'TalkBack:']) expect(steps).toContain(text);
  expect(steps).toContain('Wpisz e-mail z notatki i błędne hasło „Rower-Plaza-41” (inne niż w notatce).');
});

test('axe: no violations (a green flag)', async ({ page }) => {
  expect(await axeRuleIds(page, PAGE)).toEqual([]);
});

test('320 px and 400%: no sideways scrolling, controls at least 24 × 24 px', async ({ page }) => {
  await expectNarrowOk(page, [PAGE]);
});
