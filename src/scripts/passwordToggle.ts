/**
 * „Pokaż hasło” (date 9: 9A and 9F, D-075): a plain button next to a password field. Pressing it
 * shows the password (type="text") and changes its text to „Ukryj hasło”, and back. No aria-pressed:
 * the changing text says what the button does now. Focus stays on the button.
 * Markup: <button type="button" data-password-toggle="FIELD_ID">Pokaż hasło</button>
 */
import { passwordToggle } from '../data/demos/09-account';

export const initPasswordToggles = (root: ParentNode): void => {
  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-password-toggle]')) {
    const input = document.getElementById(button.dataset.passwordToggle!) as HTMLInputElement | null;
    if (!input) continue;
    button.addEventListener('click', () => {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.textContent = show ? passwordToggle.hide : passwordToggle.show;
    });
  }
};
