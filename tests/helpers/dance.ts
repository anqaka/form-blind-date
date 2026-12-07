/**
 * Shared steps for the date 8 form „Zapisz nas na kurs tańca” (docs/scenarios/date-08.md, 3.3–3.5).
 * Not a test file itself (no .spec).
 */
import { expect, type Page } from '@playwright/test';

export const field = (page: Page, name: 'Twoje imię *' | 'E-mail *' | 'Telefon *') =>
  page.getByRole('textbox', { name, exact: true });

export const button = (page: Page) => page.getByRole('button', { name: 'Zapisz nas', exact: true });

/** Fills the three fields (an omitted value stays as it is) and presses „Zapisz nas”. */
export const submit = async (page: Page, values: { imie?: string; email?: string; telefon?: string } = {}) => {
  if (values.imie !== undefined) await field(page, 'Twoje imię *').fill(values.imie);
  if (values.email !== undefined) await field(page, 'E-mail *').fill(values.email);
  if (values.telefon !== undefined) await field(page, 'Telefon *').fill(values.telefon);
  await button(page).click();
};

/** Which fields have the red border (by id). */
export const redFields = (page: Page) =>
  page.evaluate(() => [...document.querySelectorAll('input.border-error')].map((el) => el.id));

/** Which fields have aria-invalid="true" (by id). */
export const invalidFields = (page: Page) =>
  page.evaluate(() => [...document.querySelectorAll('input[aria-invalid="true"]')].map((el) => el.id));

/** The error texts shown at the fields (visible text, without the hidden „Błąd:”); not the summary. */
export const errorTexts = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('[id$="-error"]:not(#form-error) [data-error-text]')].map((el) => el.lastChild?.textContent?.trim()),
  );

/** D-085: the summary region under the button. */
export const summary = (page: Page) => page.locator('#form-error');

/** The summary text without the hidden „Błąd:” ('' when empty). */
export const summaryText = (page: Page) =>
  page.evaluate(() => document.querySelector('#form-error [data-error-text]')?.lastChild?.textContent?.trim() ?? '');

/** D-085, D-086: under the button, inside the form, live, aria-atomic, no aria-relevant; field errors not live. */
export const expectSummaryRegion = async (page: Page) => {
  const region = summary(page);
  await expect(region).toHaveAttribute('role', 'status');
  await expect(region).toHaveAttribute('aria-atomic', 'true');
  await expect(region).not.toHaveAttribute('aria-relevant');
  const below = await region.evaluate((el) => {
    const submit = el.closest('form')!.querySelector('button[type="submit"]')!;
    return Boolean(submit.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(below).toBe(true);
  await expect(page.locator('[id$="-error"]:not(#form-error)[role]')).toHaveCount(0);
};

/** Contrast ratio between the red border of a field and the page background (KS 1.4.11: at least 3:1). */
export const borderContrast = (page: Page, id: string) =>
  page.evaluate((id) => {
    const rgb = (css: string) => css.match(/\d+(\.\d+)?/g)!.slice(0, 3).map(Number);
    const lum = ([r, g, b]: number[]) => {
      const c = [r, g, b].map((v) => {
        const s = v / 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    const border = lum(rgb(getComputedStyle(document.getElementById(id)!).borderTopColor));
    const bg = lum(rgb(getComputedStyle(document.body).backgroundColor));
    const [hi, lo] = border > bg ? [border, bg] : [bg, border];
    return (hi + 0.05) / (lo + 0.05);
  }, id);

/** The base behaviour (3.5, points 1 and 5; D-085): errors in words, the summary under the button, focus stays on the button; a correct form is „Zapisani!”. */
export const expectBaseErrors = async (page: Page) => {
  await submit(page, { imie: '', email: 'ola', telefon: '' });
  expect(await redFields(page)).toEqual(['imie', 'email', 'telefon']);
  expect(await invalidFields(page)).toEqual(['imie', 'email', 'telefon']);
  expect(await errorTexts(page)).toEqual(['Wpisz swoje imię.', 'Adres e-mail musi zawierać znak @, np. ola@example.com.', 'Wpisz numer telefonu.']);
  await expect(button(page)).toBeFocused();
  await expect.poll(() => summaryText(page)).toBe('Popraw pola: Twoje imię, E-mail, Telefon.');
  await expectSummaryRegion(page);
  await expect(field(page, 'Twoje imię *')).toHaveAccessibleDescription('Błąd: Wpisz swoje imię.');
  await expect(field(page, 'Telefon *')).toHaveAttribute('aria-describedby', 'telefon-hint telefon-error');
  await expect(field(page, 'Telefon *')).toHaveAccessibleDescription('9 cyfr, np. 600100200 Błąd: Wpisz numer telefonu.');
  // The icon is next to the text and hidden from screen readers.
  await expect(page.locator('#imie-error svg')).toHaveAttribute('aria-hidden', 'true');
};

export const expectSent = async (page: Page) => {
  await submit(page, { imie: 'Ola', email: 'ola@example.com', telefon: '600 100 200' });
  await expect(page.getByRole('status').filter({ hasText: /\S/ })).toHaveText('Zapisani! Pierwsza lekcja w czwartek o 19:00.');
  await expect(button(page)).toBeFocused();
  expect(await redFields(page)).toEqual([]);
  expect(await invalidFields(page)).toEqual([]);
  expect(await summaryText(page)).toBe('');
};
