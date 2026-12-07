/**
 * Shared checks for the date 9 demos (docs/scenarios/date-09.md, 3.2). Not a test file itself (no .spec).
 */
import { expect, type Locator, type Page } from '@playwright/test';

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

/**
 * 3.2, point 2 (D-082): the error in the live container under the field (role="status",
 * aria-atomic, no aria-relevant (D-086), linked with aria-describedby), red border, aria-invalid, focus stays
 * where it was (on the button). 9D (D-083, D-084): the message is not live; a visible live region
 * under the button says only that there is an error.
 */
export const expectError = async (page: Page, message: string) => {
  const field = theField(page);
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(field).toHaveClass(/border-error/);
  await expect.poll(() => errorTexts(page)).toEqual(
    (await page.locator('[data-demo-09-form] [data-error-announce]').count()) ? [message, 'Błąd w polu Telefon do przypomnień.'] : [message],
  );
  await expect(page.locator('[data-demo-09-form] [data-status]')).toHaveText('');
  const live = page.locator('[data-demo-09-form] [data-error]');
  await expect(field).not.toBeFocused();
  if ((await live.count()) === 0) {
    const general = page.locator('[data-demo-09-form] [data-error-announce]');
    await expectLiveRegion(general);
    await expect(general).toHaveText('Błąd w polu Telefon do przypomnień.');
    await expect(general).toBeVisible();
    await expect(general.locator('svg[aria-hidden="true"]')).toHaveCount(1);
    // Under the button.
    const below = await general.evaluate((el) => {
      const button = el.closest('[data-demo-09-form]')!.querySelector('button[type="submit"]')!;
      return Boolean(button.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    expect(below).toBe(true);
    return;
  }
  await expectLiveRegion(live);
  const id = await live.getAttribute('id');
  await expect(field).toHaveAttribute('aria-describedby', new RegExp(`(^| )${id}$`));
};

/** D-082, D-086: a live region for error texts: aria-atomic, without aria-relevant (emptying is not announced). */
export const expectLiveRegion = async (region: Locator) => {
  await expect(region).toHaveAttribute('role', 'status');
  await expect(region).toHaveAttribute('aria-atomic', 'true');
  await expect(region).not.toHaveAttribute('aria-relevant');
};

/** 3.2, point 4: the success message in the status region, no error, focus on the button. */
export const expectSuccess = async (page: Page, button: string, message: string) => {
  await expect(page.locator('[data-demo-09-form] [data-status]')).toHaveText(message);
  await expect(theField(page)).not.toHaveAttribute('aria-invalid');
  await expect.poll(() => errorTexts(page)).toEqual([]);
  await expect(page.getByRole('button', { name: button })).toBeFocused();
};
