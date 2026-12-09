/**
 * The site's button look (at least 44 px high), shared by Button (a real <button>) and
 * ButtonLink (a link that looks like a button, D-056), so the two never drift apart.
 * Variants:
 * - outline (default): border in the link colour on the page background,
 * - filled (D-105): the main action, one per page, e.g. „Wróć do randki i oceń…” on demo pages.
 *   Colours: the button-filled tokens in global.css (contrast checked there); in print no fill.
 */
const base = 'inline-flex min-h-11 cursor-pointer items-center rounded-lg border-2 px-4 font-semibold no-underline';

export type ButtonVariant = 'outline' | 'filled';

export const buttonClasses: Record<ButtonVariant, string> = {
  outline: `${base} border-link bg-bg text-link hover:bg-surface`,
  filled: `${base} gap-2 border-button-filled bg-button-filled text-button-filled-text hover:border-button-filled-hover hover:bg-button-filled-hover hover:text-button-filled-text`,
};

/** The default (outline) look. */
export const buttonClass = buttonClasses.outline;
