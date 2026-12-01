/**
 * Puts a message into a status region (role="status") that exists from page load.
 * The region is emptied first and filled a moment later, so pressing the same button twice
 * is announced twice (VoiceOver ignores the same text inserted again).
 * A flag part renders as the emoji in aria-hidden="true", followed by the flag name.
 * {en:…} markers in text parts become <span lang="en"> (D-057).
 */
import { flags } from '../data/flags';
import type { MessagePart } from '../data/yourTurnTexts';
import { langPieces } from '../data/lang';

const timers = new WeakMap<HTMLElement, number>();

const render = (parts: MessagePart[]): Node[] =>
  parts.flatMap((part) => {
    if (typeof part === 'string') {
      return langPieces(part).map((piece) => {
        if (!piece.lang) return document.createTextNode(piece.text);
        const span = document.createElement('span');
        span.lang = piece.lang;
        span.textContent = piece.text;
        return span;
      });
    }
    const emoji = document.createElement('span');
    emoji.setAttribute('aria-hidden', 'true');
    emoji.textContent = flags[part.flag].emoji;
    return [emoji, document.createTextNode(` ${flags[part.flag].label}`)];
  });

/** Empties a status region and cancels a message that is about to appear. */
export const clearRegion = (region: HTMLElement): void => {
  window.clearTimeout(timers.get(region));
  region.replaceChildren();
};

export const announce = (region: HTMLElement, parts: MessagePart[]): void => {
  window.clearTimeout(timers.get(region));
  region.replaceChildren();
  timers.set(
    region,
    window.setTimeout(() => region.replaceChildren(...render(parts)), 100),
  );
};
