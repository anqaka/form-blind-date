/**
 * Test 7C „Gdzie wysłać listę zakupów?”, three stages (docs/scenarios/date-07.md, 3.2 and section 7;
 * D-050, D-066, D-082, D-087, D-095).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import { mainHtml, expectFrame, expectNarrowOk, readingBoxes, stepsText } from './helpers/demo';

const S1 = '/demo/07/7c-1';
const S2 = '/demo/07/7c-2';
const FIXED = '/demo/07/7c-fixed';
const TITLE = 'Test 7C: Gdzie wysłać listę zakupów?';
const SITE = 'Randka w ciemno z formularzem';
const NO_AT = 'Błąd: Adres e-mail musi zawierać znak @, np. ola@example.com';

const PAGES = [
  [S1, `${TITLE} · Wersja do testu: Etap 1, Milczy · ${SITE}`, 'Test 7C, Etap 1', 'Etap 1 z 3: Milczy'],
  [S2, `${TITLE} · Wersja do testu: Etap 2, Megafon · ${SITE}`, 'Test 7C, Etap 2', 'Etap 2 z 3: Megafon'],
  [FIXED, `${TITLE} · Wersja poprawiona · ${SITE}`, 'Test 7C, Etap 3', 'Etap 3 z 3: Idealnie'],
] as const;

const email = (page: Page) => page.getByRole('textbox', { name: 'Twój e-mail (wyślę listę zakupów)' });
const phone = (page: Page) => page.getByRole('textbox', { name: 'Twój telefon (gdybym się spóźniła)' });
const button = (page: Page) => page.getByRole('button', { name: 'Wyślij mi listę' });
const error = (page: Page) => page.locator('#email-error');
const status = (page: Page) => page.locator('[data-demo-07-shopping] [data-status]');

for (const [path, title, breadcrumb, stageLine] of PAGES) {
  test(`${path}: frame, stage line, the same fields, the visible error after leaving the field and after the button`, async ({ page }) => {
    await expectFrame(page, path, title, 'Gdzie wysłać listę zakupów?', 'Randka 7');
    await expect(page.locator('nav [aria-current="page"]')).toHaveText(breadcrumb);
    await expect(page.locator('[data-demo-stage]')).toHaveText(stageLine);
    await expect(page.getByText('Pani Wyszukiwarka chce wysłać Ci listę zakupów przed gotowaniem.', { exact: true })).toBeVisible();
    await expect(page.getByText('E-mail jest obowiązkowy, telefon nie.', { exact: true })).toBeVisible();
    await expect(email(page)).toHaveAttribute('aria-required', 'true');
    await expect(email(page)).toHaveAttribute('type', 'email');
    await expect(email(page)).toHaveAttribute('autocomplete', 'email');
    await expect(phone(page)).toHaveAttribute('autocomplete', 'tel');
    await expect(phone(page)).not.toHaveAttribute('aria-required');
    await expect(page.locator('form')).toHaveAttribute('novalidate', '');
    // An empty field gets nothing on leaving it (D-066).
    await email(page).focus();
    await phone(page).focus();
    await expect(error(page)).toBeEmpty();
    await button(page).click();
    await expect(error(page)).toHaveText('Błąd: Podaj adres e-mail.');
    await expect(error(page).locator('svg')).toHaveAttribute('aria-hidden', 'true');
    await expect(button(page)).toBeFocused();
    await email(page).fill('ola@example.com');
    await expect(error(page)).toBeEmpty();
    await button(page).click();
    await expect(status(page)).toHaveText('Lista zakupów poleci na: ola@example.com');
    await expect(button(page)).toBeFocused();
    // Leaving the field with a typed, wrong value shows the error; focus goes where it was sent.
    await email(page).fill('ola');
    await phone(page).click();
    await expect(error(page)).toHaveText(NO_AT, { timeout: 3000 });
    await expect(phone(page)).toBeFocused();
    await expect(email(page)).toHaveClass(/border-error/);
  });
}

test('stage 1 „Milczy”: the error is plain text, not linked, no aria-invalid, not live', async ({ page }) => {
  await page.goto(S1);
  await email(page).fill('ola');
  await phone(page).focus();
  await expect(error(page)).toHaveText(NO_AT);
  await expect(error(page)).not.toHaveAttribute('role');
  await expect(error(page)).not.toHaveAttribute('aria-live');
  await expect(email(page)).not.toHaveAttribute('aria-invalid');
  await expect(email(page)).not.toHaveAttribute('aria-describedby');
  await expect(email(page)).toHaveAccessibleDescription('');
  await expect(page.locator('[data-demo-07-shopping] [role="alert"]')).toHaveCount(0);
});

test('stage 2 „Megafon”: role="alert" under the field, from the first character, at every letter, without a pause', async ({ page }) => {
  await page.goto(S2);
  await expect(error(page)).toHaveAttribute('role', 'alert');
  await expect(error(page)).toHaveAttribute('aria-atomic', 'true');
  await expect(error(page)).not.toHaveAttribute('aria-relevant');
  await expect(error(page)).toBeEmpty();
  await email(page).press('o');
  await expect(error(page)).toHaveText(NO_AT, { timeout: 300 });
  await expect(email(page)).toHaveAttribute('aria-invalid', 'true');
  await expect(email(page)).toHaveAccessibleDescription(NO_AT);
  await page.evaluate(() => {
    let count = 0;
    new MutationObserver(() => count++).observe(document.querySelector('#email-error')!, { childList: true, subtree: true });
    (window as unknown as { writes: () => number }).writes = () => count;
  });
  await email(page).press('l');
  await expect.poll(() => page.evaluate(() => (window as unknown as { writes: () => number }).writes()), { timeout: 300 }).toBeGreaterThan(0);
  await email(page).pressSequentially('a@x');
  await expect(error(page)).toBeEmpty();
  await expect(email(page)).not.toHaveAttribute('aria-invalid');
});

test('stage 3 „Idealnie” (D-066, D-082, D-087): a status region under the field from page load; nothing while typing; announced on leaving and after the button', async ({ page }) => {
  await page.goto(FIXED);
  await expect(error(page)).toHaveAttribute('role', 'status');
  await expect(error(page)).toHaveAttribute('aria-atomic', 'true');
  await expect(error(page)).not.toHaveAttribute('aria-relevant');
  await expect(email(page)).toHaveAttribute('aria-describedby', 'email-error');
  await email(page).pressSequentially('ola', { delay: 50 });
  await page.waitForTimeout(1300);
  await expect(error(page)).toBeEmpty();
  await expect(email(page)).not.toHaveAttribute('aria-invalid');
  await page.keyboard.press('Tab');
  await expect(phone(page)).toBeFocused();
  await expect(error(page)).toHaveText(NO_AT);
  await expect(email(page)).toHaveAttribute('aria-invalid', 'true');
  await expect(email(page)).toHaveAccessibleDescription(NO_AT);
  // Leaving the field again with the same error does not put it in again.
  await page.evaluate(() => {
    (window as unknown as { emptied: boolean }).emptied = false;
    new MutationObserver(() => {
      if (document.querySelector('#email-error')!.textContent === '') (window as unknown as { emptied: boolean }).emptied = true;
    }).observe(document.querySelector('#email-error')!, { childList: true, subtree: true });
  });
  await email(page).focus();
  await phone(page).focus();
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => (window as unknown as { emptied: boolean }).emptied)).toBe(false);
  // After the button, the same message is put in again (announced again); focus stays on the button.
  await button(page).click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { emptied: boolean }).emptied)).toBe(true);
  await expect(error(page)).toHaveText(NO_AT);
  await expect(button(page)).toBeFocused();
  // A changed message while typing waits for the pause; a correct value removes the error at once.
  await email(page).fill('');
  await expect(error(page)).toHaveText(NO_AT);
  await expect(error(page)).toHaveText('Błąd: Podaj adres e-mail.', { timeout: 3000 });
  await email(page).fill('ola@example.com');
  await expect(error(page)).toBeEmpty({ timeout: 300 });
  await expect(email(page)).not.toHaveAttribute('aria-invalid');
});

test('only one difference: every stage has the same form („Zasady dem” 1 and 2)', async ({ page }) => {
  const normalize = (main: HTMLElement) => {
    main.querySelector('[data-mode]')?.removeAttribute('data-mode');
    const error = main.querySelector('#email-error')!;
    error.removeAttribute('role');
    error.removeAttribute('aria-atomic');
    main.querySelector('#email')!.removeAttribute('aria-describedby');
    main.querySelector('nav [aria-current="page"]')?.remove();
  };
  const fixed = await mainHtml(page, FIXED, normalize);
  expect(await mainHtml(page, S1, normalize)).toBe(fixed);
  expect(await mainHtml(page, S2, normalize)).toBe(fixed);
});

test('the same „Co sprawdzić” on every stage', async ({ page }) => {
  const fixed = await stepsText(page, FIXED);
  for (const path of [S1, S2]) expect(await stepsText(page, path)).toBe(fixed);
});

test('bottom links in the D-060 order', async ({ page }) => {
  const lastLinks = (n: number) => page.evaluate((n) => [...document.querySelectorAll('main a')].slice(-n).map((a) => a.textContent?.trim()), n);
  await page.goto(S1);
  expect(await lastLinks(3)).toEqual(['Wróć do randki i oceń kandydatkę', 'Poproś, żeby mówiła, co się dzieje', 'Zobacz wersję poprawioną']);
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydatkę' })).toHaveAttribute('href', '/dates/07#werdykt-7c-1');
  await expect(page.getByRole('link', { name: 'Poproś, żeby mówiła, co się dzieje' })).toHaveAttribute('href', S2);
  await page.goto(S2);
  expect(await lastLinks(2)).toEqual(['Wróć do randki i oceń kandydatkę', 'Poproś, żeby się uspokoiła']);
  await expect(page.getByRole('link', { name: 'Poproś, żeby się uspokoiła' })).toHaveAttribute('href', FIXED);
  await expect(page.getByRole('link', { name: 'Zobacz wersję poprawioną' })).toHaveCount(0);
  await page.goto(FIXED);
  await expect(page.getByRole('link', { name: 'Zobacz wersję do testu' })).toHaveAttribute('href', S1);
  for (const path of [S1, S2, FIXED]) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Wróć do randki 7', exact: true })).toHaveAttribute('href', '/dates/07#test-7c');
  }
});

test('readings (D-068): each stage only its own boxes', async ({ page }) => {
  expect(await readingBoxes(page, S1)).toEqual([
    { situation: 'Wpisywanie „ola” i wyjście z pola', text: 'Echo liter, potem odczyt pola telefonu. O błędzie nic nie słychać.' },
    {
      situation: 'Po powrocie do pola e-mail',
      readers: [
        ['NVDA', '„Twój e-mail (wyślę listę zakupów), pole edycji, wymagane, ola”'],
        ['VoiceOver', '„ola, Twój e-mail (wyślę listę zakupów), wymagane, e-mail”'],
        ['TalkBack', '„Wymagany, Twój e-mail (wyślę listę zakupów), pole edycji, ola”'],
      ],
      after: 'Nic nie wskazuje na błąd, choć widać go na ekranie.',
    },
  ]);
  expect(await readingBoxes(page, S2)).toEqual([
    {
      situation: 'Wpisywanie „ola”',
      text: 'Już po „o”: „Błąd: Adres e-mail musi zawierać znak @, na przykład ola@example.com” i tak przy każdej literze. Komunikat przerywa echo liter.',
    },
  ]);
  const fixed = await readingBoxes(page, FIXED);
  expect(fixed.map((b) => b.situation)).toEqual(['Wpisywanie „ola”', 'Wyjście z pola', 'Po powrocie do pola e-mail']);
  expect(fixed[2].readers!.map((r) => r[0])).toEqual(['NVDA', 'VoiceOver', 'TalkBack']);
});

test('320 px and 400 %: no sideways scrolling, targets at least 24 px', async ({ page }) => {
  await expectNarrowOk(page, [S1, S2, FIXED]);
});
