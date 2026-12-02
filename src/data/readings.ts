/**
 * Screen reader readings for one demo page (D-036, scenario date-06.md 3.1):
 * - the test version shows only the „Zła wersja” readings, the corrected version only the
 *   „Dobra wersja” readings, without those labels,
 * - a row with a single reading (a single test such as 6D) is shown as it is,
 * - rows whose reading says „nie dotyczy” are skipped,
 * - `platform` is kept, so the page can mark the tester's platform,
 * - a row with `link` belongs to one stage page only (8A): other pages skip it,
 * - `readers`: screen readers under the row's situation, each headed with its name only (D-067);
 *   a reader with „nie dotyczy” is skipped, and so is a row left with nothing to show.
 */
import type { DemoKind } from './scenes';
import type { PlatformId } from './platforms';

export interface SourceReading {
  label?: string;
  text: string;
}

/** One screen reader under a situation (D-067): its name only, e.g. „NVDA”. */
export interface SourceReader {
  situation: string;
  readings: SourceReading[];
}

export interface SourceRow {
  situation?: string;
  platform?: string;
  link?: string;
  readings?: SourceReading[];
  readers?: SourceReader[];
}

export interface DemoReader {
  situation: string;
  text: string;
}

export interface DemoReadingRow {
  situation?: string;
  platform?: PlatformId;
  /** The row's own reading; a row may have only readers under its situation (8D). */
  text?: string;
  readers?: DemoReader[];
}

const COLUMN: Record<DemoKind, string> = { test: 'Zła wersja', fixed: 'Dobra wersja' };
const NOT_APPLICABLE = /^nie dotyczy\.?$/iu;

/** This version's text, or undefined for „nie dotyczy”. */
const pick = (readings: SourceReading[], kind: DemoKind, where: string): string | undefined => {
  const reading = readings.length === 1 ? readings[0] : readings.find((r) => r.label === COLUMN[kind]);
  if (!reading) throw new Error(`Reading row "${where}" has no „${COLUMN[kind]}” column.`);
  return NOT_APPLICABLE.test(reading.text.trim()) ? undefined : reading.text;
};

export const readingsForVersion = (rows: SourceRow[], kind: DemoKind, linkId?: string): DemoReadingRow[] =>
  rows.flatMap((row) => {
    if (row.link && row.link !== linkId) return [];
    const where = row.situation ?? '(no situation)';
    const text = row.readings?.length ? pick(row.readings, kind, where) : undefined;
    const readers = (row.readers ?? []).flatMap((r) => {
      const readerText = pick(r.readings, kind, `${where} › ${r.situation}`);
      return readerText ? [{ situation: r.situation, text: readerText }] : [];
    });
    if (!text && readers.length === 0) return [];
    return [{ situation: row.situation, platform: row.platform as PlatformId | undefined, text, readers: readers.length ? readers : undefined }];
  });
