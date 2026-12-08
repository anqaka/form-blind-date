/**
 * Screen reader readings for one demo page (D-036, D-063, D-068; scenario date-06.md 3.1):
 * - the test version shows only the „Zła wersja” readings, the corrected version only the
 *   „Dobra wersja” readings, without those labels,
 * - a row with a single reading (a single test such as 6D) is shown as it is,
 * - readings that say „nie dotyczy” are skipped, and so is a row left with nothing to show,
 * - a row with `link` belongs to one stage page only (8A): other pages skip it.
 *
 * One row = one box for one situation (D-068). Inside, in this order:
 * `readings` (text for every screen reader, first), `readers` (what differs, one line per screen
 * reader or group, headed with names only: „NVDA”, „VoiceOver i TalkBack”, always in the order
 * NVDA, VoiceOver, TalkBack), `after` (a closing comment for every screen reader).
 */
import type { DemoKind } from './scenes';

export interface SourceReading {
  label?: string;
  text: string;
}

/** One screen reader or a group of them under a situation, e.g. „NVDA” or „NVDA i TalkBack”. */
export interface SourceReader {
  situation: string;
  readings: SourceReading[];
}

export interface SourceRow {
  situation?: string;
  link?: string;
  readings?: SourceReading[];
  readers?: SourceReader[];
  after?: SourceReading[];
}

export interface DemoReader {
  situation: string;
  text: string;
}

export interface DemoReadingRow {
  situation?: string;
  /** Text for every screen reader, before the readers. */
  text?: string;
  readers?: DemoReader[];
  /** Closing comments for every screen reader, after the readers, one paragraph each (D-094). */
  after?: string[];
}

const COLUMN: Record<DemoKind, string> = { test: 'Zła wersja', fixed: 'Dobra wersja' };
const NOT_APPLICABLE = /^nie dotyczy\.?$/iu;
/** Site order of screen readers (D-068). */
export const READER_ORDER = ['NVDA', 'VoiceOver', 'TalkBack'] as const;

/** This version's text, or undefined for „nie dotyczy” (or an empty list). */
const pick = (readings: SourceReading[] | undefined, kind: DemoKind, where: string): string | undefined => {
  if (!readings?.length) return undefined;
  const reading = readings.length === 1 ? readings[0] : readings.find((r) => r.label === COLUMN[kind]);
  if (!reading) throw new Error(`Reading "${where}" has no „${COLUMN[kind]}” column.`);
  return NOT_APPLICABLE.test(reading.text.trim()) ? undefined : reading.text;
};

/**
 * This version's closing comments (D-094: several paragraphs, e.g. the browser's behaviour, then a note).
 * One reading applies to every version; otherwise the readings with this version's label, in order.
 */
const pickAll = (readings: SourceReading[] | undefined, kind: DemoKind): string[] => {
  if (!readings?.length) return [];
  const own = readings.length === 1 ? readings : readings.filter((r) => !r.label || r.label === COLUMN[kind]);
  return own.map((r) => r.text).filter((t) => !NOT_APPLICABLE.test(t.trim()));
};

/** Position of the first screen reader named in a reader heading (unknown names go last). */
export const readerRank = (situation: string): number => {
  const plain = situation.replace(/\{en:([^}]*)\}/g, '$1');
  const found = READER_ORDER.map((name) => plain.indexOf(name)).map((at, i) => [at, i] as const).filter(([at]) => at >= 0);
  if (found.length === 0) return READER_ORDER.length;
  return found.sort((a, b) => a[0] - b[0])[0][1];
};

export const readingsForVersion = (rows: SourceRow[], kind: DemoKind, linkId?: string): DemoReadingRow[] =>
  rows.flatMap((row) => {
    if (row.link && row.link !== linkId) return [];
    const where = row.situation ?? '(no situation)';
    const text = pick(row.readings, kind, where);
    const readers = (row.readers ?? [])
      .flatMap((r) => {
        const readerText = pick(r.readings, kind, `${where} › ${r.situation}`);
        return readerText ? [{ situation: r.situation, text: readerText }] : [];
      })
      .sort((a, b) => readerRank(a.situation) - readerRank(b.situation));
    const after = pickAll(row.after, kind);
    if (!text && readers.length === 0 && after.length === 0) return [];
    return [{ situation: row.situation, text, readers: readers.length ? readers : undefined, after: after.length ? after : undefined }];
  });
