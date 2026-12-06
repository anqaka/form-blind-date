/**
 * The error summary of a form with more than one checked field (D-085, PO 2026-12-07).
 * Field labels as on screen, without „*”. Up to 3 fields with errors: named; more: only counted.
 *   1 → „Popraw pole: E-mail.”
 *   2–3 → „Popraw pola: E-mail, Hasło.”
 *   more → „Popraw 4 pola w formularzu.” / „Popraw 5 pól w formularzu.”
 */
export const errorSummaryText = (labels: string[]): string => {
  const n = labels.length;
  if (n === 1) return `Popraw pole: ${labels[0]}.`;
  if (n <= 3) return `Popraw pola: ${labels.join(', ')}.`;
  const few = n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14);
  return `Popraw ${n} ${few ? 'pola' : 'pól'} w formularzu.`;
};
