/**
 * Screen reader readings for one demo page (D-036, scenario date-06.md 3.1):
 * - the test version shows only the „Zła wersja” readings, the corrected version only the
 *   „Dobra wersja” readings, without those labels,
 * - a row with a single reading (a single test such as 6D) is shown as it is,
 * - rows whose reading says „nie dotyczy” are skipped,
 * - `platform` is kept, so the page can mark the tester's platform,
 * - a row with `link` belongs to one stage page only (8A): other pages skip it.
 */
import type { DemoKind } from './scenes';
import type { PlatformId } from './platforms';

export interface SourceReading {
  label?: string;
  text: string;
}

export interface SourceRow {
  situation?: string;
  platform?: string;
  link?: string;
  readings: SourceReading[];
}

export interface DemoReadingRow {
  situation?: string;
  platform?: PlatformId;
  text: string;
}

const COLUMN: Record<DemoKind, string> = { test: 'Zła wersja', fixed: 'Dobra wersja' };
const NOT_APPLICABLE = /^nie dotyczy\.?$/iu;

export const readingsForVersion = (rows: SourceRow[], kind: DemoKind, linkId?: string): DemoReadingRow[] =>
  rows.flatMap((row) => {
    if (row.link && row.link !== linkId) return [];
    const reading =
      row.readings.length === 1 ? row.readings[0] : row.readings.find((r) => r.label === COLUMN[kind]);
    if (!reading) throw new Error(`Reading row "${row.situation ?? '(no situation)'}" has no „${COLUMN[kind]}” column.`);
    if (NOT_APPLICABLE.test(reading.text.trim())) return [];
    return [{ situation: row.situation, platform: row.platform as PlatformId | undefined, text: reading.text }];
  });
