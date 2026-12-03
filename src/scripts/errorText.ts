/**
 * Error texts in the date 9 demos (docs/scenarios/date-09.md, 3.2; D-065): a warning icon
 * (aria-hidden, cloned from a <template> drawn by Icon.astro) and the text, which starts with a
 * visually hidden „Błąd:”. Created in the DOM when needed (SCR32).
 */
import { errorPrefix } from '../data/demos/09-account';

/** A new, empty error element: <p id> with the icon and a [data-error-text] span. */
export const createErrorElement = (id: string, iconTemplate: HTMLTemplateElement): HTMLElement => {
  const error = document.createElement('p');
  error.id = id;
  error.className = 'flex items-start gap-2 font-semibold text-error';
  const icon = iconTemplate.content.firstElementChild!.cloneNode(true) as SVGElement;
  icon.classList.add('size-5', 'mt-0.5', 'shrink-0');
  const text = document.createElement('span');
  text.dataset.errorText = '';
  error.append(icon, text);
  return error;
};

/** Puts „Błąd:” (visually hidden) and the message into an error element. */
export const setErrorText = (error: HTMLElement, message: string): void => {
  const prefix = document.createElement('span');
  prefix.className = 'sr-only';
  prefix.textContent = errorPrefix;
  error.querySelector('[data-error-text]')!.replaceChildren(prefix, ` ${message}`);
};

/** aria-describedby from a list of ids (empty ones skipped); removed when nothing is left. */
export const setDescribedBy = (input: HTMLElement, ids: (string | undefined)[]): void => {
  const value = ids.filter(Boolean).join(' ');
  if (value) input.setAttribute('aria-describedby', value);
  else input.removeAttribute('aria-describedby');
};
