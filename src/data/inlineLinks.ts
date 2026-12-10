/**
 * Links inside scenario text (InlineText): [visible text](address).
 * - an address starting with http:// or https:// leaves the site → ExternalLink (D-049),
 * - an address starting with / or # stays on the site → a normal link (e.g. [Narzędzia](/tools),
 *   [Drzewo dostępności](#drzewo-dostepnosci) on the same page).
 * The visible text may contain {en:…} markers. The build fails if a marker reaches a page
 * unrendered (scripts/check-dist.mjs).
 */

/** Matches one marker; with split() the markers land on odd indexes. [[term]] markers never match. */
export const LINK_MARKER = /(\[[^[\]]+\]\((?:https?:\/\/|\/|#)[^()\s]*\))/u;

export interface InlineLink {
  text: string;
  href: string;
  external: boolean;
}

export const parseLinkMarker = (marker: string): InlineLink => {
  const match = marker.match(/^\[([^[\]]+)\]\(([^()\s]+)\)$/u);
  if (!match) throw new Error(`Not a link marker: ${marker}`);
  const [, text, href] = match;
  return { text, href, external: /^https?:\/\//.test(href) };
};
