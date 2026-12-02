/**
 * English words in Polish text (D-057): written as {en:ghosting} in any text that goes through
 * InlineText (or announce), rendered as <span lang="en">ghosting</span>, so screen readers
 * pronounce them in English. Where only plain text is allowed (<title>, meta description,
 * attributes), use plainText(), which drops the marker and keeps the word.
 * The build fails if a marker reaches a page unrendered (scripts/check-dist.mjs).
 */

/** Matches one marker; with split() the markers land on odd indexes. */
export const EN_MARKER = /(\{en:[^{}]+\})/u;

/** Marks a word or phrase as English: en('VoiceOver') → "{en:VoiceOver}". */
export const en = (text: string): string => `{en:${text}}`;

export interface LangPiece {
  text: string;
  lang?: 'en';
}

/** "Placeholder {en:ghosting}" → [{ text: "Placeholder " }, { text: "ghosting", lang: "en" }] */
export const langPieces = (text: string): LangPiece[] =>
  text
    .split(EN_MARKER)
    .map((piece, i): LangPiece => (i % 2 === 1 ? { text: piece.slice(4, -1), lang: 'en' } : { text: piece }))
    .filter((piece) => piece.text !== '');

/** The text without markers, for <title>, meta description and attributes. */
export const plainText = (text: string): string => langPieces(text).map((piece) => piece.text).join('');
