/**
 * Date 2, form „Zarezerwuj nam stolik”: error and success messages, identical in both versions
 * of 2A, 2B and 2C (docs/scenarios/date-02.md, 3.2; D-066).
 */
import { expect, type Page } from '@playwright/test';

interface Options {
  /** The field's label. */
  label: string;
  /** The field's id (the error region is `${id}-blad`). */
  id: string;
  /** Wrong, non-empty values. */
  wrong: string[];
  valid: string;
  error: string;
  /** The instruction, on corrected versions. */
  hint?: string;
}

export const expectReservationMessages = async (page: Page, path: string, o: Options) => {
  await page.goto(path);
  const field = page.getByRole('textbox', { name: o.label, exact: true });
  const button = page.getByRole('button', { name: 'Zarezerwuj' });
  const error = page.locator(`#${o.id}-blad`);
  const success = page.locator('[data-status]');
  const description = (withError: boolean) => [o.hint, withError ? o.error : ''].filter(Boolean).join(' ');

  // From page load: two empty status regions, the field points to the error region.
  await expect(error).toHaveAttribute('role', 'status');
  await expect(success).toHaveAttribute('role', 'status');
  await expect(error).toBeEmpty();
  await expect(success).toBeEmpty();
  await expect(field).toHaveAttribute('aria-describedby', o.hint ? `${o.id}-instrukcja ${o.id}-blad` : `${o.id}-blad`);
  await expect(field).not.toHaveAttribute('aria-invalid');

  // Leaving an empty field: no error.
  await field.focus();
  await field.blur();
  await expect(field).not.toHaveAttribute('aria-invalid');
  await expect(error).toBeEmpty();

  // „Zarezerwuj” with an empty field: the error under the field only, focus stays on the button.
  await button.click();
  await expect(error).toHaveText(o.error);
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(success).toBeEmpty();
  await expect(button).toBeFocused();
  await expect(field).toHaveAccessibleDescription(description(true));

  // A valid value clears the error while typing.
  await field.fill(o.valid);
  await expect(field).not.toHaveAttribute('aria-invalid');
  await expect(error).toBeEmpty();
  await expect(field).toHaveAccessibleDescription(description(false));

  // „Zarezerwuj” with a valid value: success under the button only.
  await button.click();
  await expect(success).toHaveText(`Zarezerwowane: ${o.valid}`);
  await expect(error).toBeEmpty();
  await expect(button).toBeFocused();

  for (const wrong of o.wrong) {
    // Leaving the field with a wrong value: the error, aria-invalid; the old success goes.
    await field.fill(wrong);
    await field.blur();
    await expect(error).toHaveText(o.error);
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(success).toBeEmpty();

    // „Zarezerwuj”: the same error, still only under the field.
    await button.click();
    await expect(error).toHaveText(o.error);
    await expect(success).toBeEmpty();
    await expect(button).toBeFocused();

    await field.fill(o.valid);
    await expect(error).toBeEmpty();
    await expect(field).not.toHaveAttribute('aria-invalid');
  }

  // Emptying the field does not remove an error already shown.
  await field.fill(o.wrong[0]);
  await field.blur();
  await expect(error).toHaveText(o.error);
  await field.fill('');
  await field.blur();
  await expect(error).toHaveText(o.error);
  await expect(field).toHaveAttribute('aria-invalid', 'true');
};
