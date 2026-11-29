/**
 * Checks for any text that is shown on the site (D-027, flag rule in docs/product.md).
 * Used by the content schema (frontmatter) and by the date page (Markdown body).
 */
import { findStandaloneFlagEmoji } from './flags';

/** D-016, P-08, O-001… */
const INTERNAL_ID = /\b[DPO]-\d{2,3}\b/u;
const TEAM_NOTE = /🔧|Notatka dla zespołu/u;

/** Returns a description of the problem, or null when the text may go on the page. */
export const publicTextProblem = (text: string): string | null => {
  const id = text.match(INTERNAL_ID);
  if (id) return `internal number "${id[0]}" must not appear on the site (D-027)`;
  if (TEAM_NOTE.test(text)) return 'team notes ("🔧 Notatka dla zespołu") must not appear on the site (D-027)';
  const emoji = findStandaloneFlagEmoji(text);
  if (emoji) return `flag emoji "${emoji}" needs the flag name right after it`;
  return null;
};

/** Throws with the field name, for places outside the schema. */
export const assertPublicText = (text: string, where: string): void => {
  const problem = publicTextProblem(text);
  if (problem) throw new Error(`${where}: ${problem}`);
};
