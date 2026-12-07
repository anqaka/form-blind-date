/**
 * Error texts in the date 9 demos (docs/scenarios/date-09.md, 3.2; D-065): a warning icon
 * (aria-hidden, cloned from a <template> drawn by Icon.astro) and the text, which starts with a
 * visually hidden „Błąd:”.
 *
 * D-082 (after the PO's TalkBack tests): the message lives in a container under the field that is a
 * live region (`role="status"`, `aria-atomic="true"`; D-086: without `aria-relevant="all"`), present from page
 * load and empty, and linked with the field through aria-describedby. Focus stays on the button.
 * 9D keeps the elements created when needed (createErrorElement) until the PO decides on it.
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

const timers = new WeakMap<HTMLElement, number>();

/**
 * Shows a message in a live error container (D-082). The container is emptied first and filled a
 * moment later, so the same message after the next button press is announced again (as announce.ts).
 * `extra`: nodes added after the text, e.g. the 9C „i” icon. `withPrefix: false` leaves out the hidden
 * „Błąd:” when the message itself starts with „Błąd” (9D, D-084).
 */
export const showLiveError = (
  container: HTMLElement,
  message: string,
  iconTemplate: HTMLTemplateElement,
  extra: Node[] = [],
  withPrefix = true,
): void => {
  window.clearTimeout(timers.get(container));
  container.replaceChildren();
  container.dataset.message = message;
  timers.set(
    container,
    window.setTimeout(() => {
      const icon = iconTemplate.content.firstElementChild!.cloneNode(true) as SVGElement;
      icon.classList.add('size-5', 'mt-0.5', 'shrink-0');
      const text = document.createElement('span');
      text.dataset.errorText = '';
      container.replaceChildren(icon, text, ...extra);
      if (withPrefix) setErrorText(container, message);
      else text.textContent = message;
    }, 100),
  );
};

/** The message shown (or about to be shown) in a live error container, without „Błąd:”; undefined when empty. */
export const liveErrorMessage = (container: HTMLElement): string | undefined => container.dataset.message;

/** Empties a live error container and cancels a message that is about to appear. */
export const clearLiveError = (container: HTMLElement): void => {
  window.clearTimeout(timers.get(container));
  timers.delete(container);
  delete container.dataset.message;
  container.replaceChildren();
};

/**
 * D-085 (trial in 9F): changes the text of a live error container in place, without emptying it
 * first, so the change is one announcement. Falls back to showLiveError when nothing is shown yet.
 */
export const updateLiveError = (container: HTMLElement, message: string, iconTemplate: HTMLTemplateElement): void => {
  if (container.dataset.message === message) return;
  if (!container.querySelector('[data-error-text]')) return showLiveError(container, message, iconTemplate);
  container.dataset.message = message;
  setErrorText(container, message);
};

/**
 * D-085: an error under a field of a form with more than one checked field: not a live region (the
 * summary under the button is), linked with the field through aria-describedby. Shown at once.
 */
export const showFieldError = (container: HTMLElement, message: string, iconTemplate: HTMLTemplateElement): void => {
  const icon = iconTemplate.content.firstElementChild!.cloneNode(true) as SVGElement;
  icon.classList.add('size-5', 'mt-0.5', 'shrink-0');
  const text = document.createElement('span');
  text.dataset.errorText = '';
  container.replaceChildren(icon, text);
  setErrorText(container, message);
};
