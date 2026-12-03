/**
 * Shared checks for the date 9 demos (docs/scenarios/date-09.md, 3.2). Not a test file itself (no .spec).
 */
import { expect, type Page } from '@playwright/test';

/** The one field of tests 9A–9E (the input, not the „Pokaż hasło” button). */
export const theField = (page: Page) => page.locator('[data-demo-09-form] input');

/** Visible error texts in the demo, without the hidden „Błąd:”. */
export const errorTexts = (page: Page) =>
  page.locator('[data-error-text]').evaluateAll((els) =>
    els.map((el) => {
      const copy = el.cloneNode(true) as HTMLElement;
      copy.querySelector('.sr-only')?.remove();
      return copy.textContent!.trim();
    }),
  );

/** Fill the field, press the button, and wait for the script to answer. */
export const send = async (page: Page, button: string, value: string) => {
  await theField(page).fill(value);
  await page.getByRole('button', { name: button }).click();
};

/** 3.2, point 2: error under the field, red border, aria-invalid, focus on the field. */
export const expectError = async (page: Page, message: string) => {
  const field = theField(page);
  await expect(field).toBeFocused();
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(field).toHaveClass(/border-error/);
  expect(await errorTexts(page)).toEqual([message]);
  await expect(page.locator('[data-demo-09-form] [data-status]')).toHaveText('');
};

/** 3.2, point 4: the success message in the status region, no error, focus on the button. */
export const expectSuccess = async (page: Page, button: string, message: string) => {
  await expect(page.locator('[data-demo-09-form] [data-status]')).toHaveText(message);
  await expect(theField(page)).not.toHaveAttribute('aria-invalid');
  expect(await errorTexts(page)).toEqual([]);
  await expect(page.getByRole('button', { name: button })).toBeFocused();
};
