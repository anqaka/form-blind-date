/**
 * Tester verdicts, kept only in this browser (D-029, D-033, product.md 5.3).
 * Plain TypeScript with no page code, so the dates summary can reuse it later (D-030).
 *
 * - Verdicts: localStorage["form-blind-date:v2:verdicts"] = VerdictRecord[], one record per
 *   (date, link); a new choice overwrites the old one. No platform (D-058): the v1 data, saved per
 *   platform, is not read.
 * - If the browser blocks localStorage (private mode, settings), everything works in memory
 *   and isPersistent() is false.
 * - Changes from this tab and from other tabs (the "storage" event) reach subscribers.
 */
import { flags, type FlagType } from '../data/flags';

export const VERDICTS_KEY = 'form-blind-date:v2:verdicts';

export interface VerdictRecord {
  /** "06" */
  date: string;
  /** "6A" */
  scene: string;
  /** Demo link id of the test version or stage, e.g. "6a", "7a-2" */
  link: string;
  stage?: number;
  flag: FlagType;
  /** ISO date and time of the choice */
  savedAt: string;
}

export type StoreChange = 'verdicts' | 'persistence';

const isFlag = (value: unknown): value is FlagType =>
  typeof value === 'string' && Object.hasOwn(flags, value);

const isRecord = (value: unknown): value is VerdictRecord => {
  if (typeof value !== 'object' || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.date === 'string' &&
    typeof r.scene === 'string' &&
    typeof r.link === 'string' &&
    (r.stage === undefined || typeof r.stage === 'number') &&
    isFlag(r.flag) &&
    typeof r.savedAt === 'string'
  );
};

let loaded = false;
let persistent = true;
let verdicts: VerdictRecord[] = [];
const events = new EventTarget();

const emit = (change: StoreChange) => events.dispatchEvent(new CustomEvent(change));

const read = (key: string): string | null => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    persistent = false;
    return null;
  }
};

const write = (key: string, value: string | null): void => {
  if (!persistent) return;
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    persistent = false;
    emit('persistence');
  }
};

/** Unknown or damaged records are skipped, never thrown. */
const readVerdicts = (): VerdictRecord[] => {
  const raw = read(VERDICTS_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isRecord) : [];
  } catch {
    return [];
  }
};

const ensureLoaded = (): void => {
  if (loaded) return;
  loaded = true;
  // Probe: some browsers allow reading but throw on writing.
  try {
    const probe = `${VERDICTS_KEY}:probe`;
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
  } catch {
    persistent = false;
  }
  verdicts = readVerdicts();

  // Another tab changed something: reload and tell subscribers.
  window.addEventListener('storage', (event) => {
    // Without storage, the in-memory state is the only truth.
    if (!persistent) return;
    if (event.key === VERDICTS_KEY || event.key === null) {
      verdicts = readVerdicts();
      emit('verdicts');
    }
  });
};

/**
 * Read-modify-write: take the latest saved list before changing it, so a write from another
 * tab that has not reached us yet is not overwritten. In memory-only mode there is nothing to read.
 */
const refreshBeforeWrite = (): void => {
  if (persistent) verdicts = readVerdicts();
};

const sameSlot = (a: VerdictRecord, date: string, link: string) => a.date === date && a.link === link;

export const testerStore = {
  /** false when the browser blocks saving: verdicts last until the page is closed. */
  isPersistent(): boolean {
    ensureLoaded();
    return persistent;
  },

  getVerdict(date: string, link: string): VerdictRecord | undefined {
    ensureLoaded();
    return verdicts.find((r) => sameSlot(r, date, link));
  },

  /** All verdicts (dates summary, D-107). */
  getAllVerdicts(): readonly VerdictRecord[] {
    ensureLoaded();
    return verdicts;
  },

  /** Saves immediately; overwrites the previous choice for the same date and link. */
  setVerdict(record: Omit<VerdictRecord, 'savedAt'>): void {
    ensureLoaded();
    refreshBeforeWrite();
    verdicts = [
      ...verdicts.filter((r) => !sameSlot(r, record.date, record.link)),
      { ...record, savedAt: new Date().toISOString() },
    ];
    write(VERDICTS_KEY, JSON.stringify(verdicts));
    emit('verdicts');
  },

  /** Removes this date's verdicts. */
  clearDate(date: string): void {
    ensureLoaded();
    refreshBeforeWrite();
    verdicts = verdicts.filter((r) => r.date !== date);
    write(VERDICTS_KEY, verdicts.length > 0 ? JSON.stringify(verdicts) : null);
    emit('verdicts');
  },

  /** Removes every verdict from every date (dates summary, D-107; after a confirmation). */
  clearAll(): void {
    ensureLoaded();
    verdicts = [];
    write(VERDICTS_KEY, null);
    emit('verdicts');
  },

  /** Calls `listener` after every change; returns a function that stops listening. */
  subscribe(listener: (change: StoreChange) => void): () => void {
    ensureLoaded();
    const handlers = (['verdicts', 'persistence'] as StoreChange[]).map((change) => {
      const handler = () => listener(change);
      events.addEventListener(change, handler);
      return [change, handler] as const;
    });
    return () => handlers.forEach(([change, handler]) => events.removeEventListener(change, handler));
  },
};
