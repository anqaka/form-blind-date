/**
 * Ticks of the dates summary checklist, kept only in this browser (D-107).
 * - localStorage["form-blind-date:v2:checklist"] = string[]: ids of ticked „Jak sprawdzić?” steps
 *   ("06-keyboard"). Ids are fixed in the date files, so a changed text or order ticks nothing else.
 * - Reading and writing in try/catch: if the browser blocks localStorage, ticks work in memory
 *   and isPersistent() is false.
 * - Changes from other tabs (the "storage" event) reach subscribers.
 * Same shape as testerStore.
 */
export const CHECKLIST_KEY = 'form-blind-date:v2:checklist';

export type ChecklistChange = 'ticks' | 'persistence';

let loaded = false;
let persistent = true;
let ticks = new Set<string>();
const events = new EventTarget();

const emit = (change: ChecklistChange) => events.dispatchEvent(new CustomEvent(change));

const readTicks = (): Set<string> => {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(CHECKLIST_KEY);
  } catch {
    persistent = false;
  }
  if (!raw) return new Set();
  try {
    const value: unknown = JSON.parse(raw);
    return new Set(Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
};

const write = (): void => {
  if (!persistent) return;
  try {
    if (ticks.size === 0) window.localStorage.removeItem(CHECKLIST_KEY);
    else window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify([...ticks]));
  } catch {
    persistent = false;
    emit('persistence');
  }
};

const ensureLoaded = (): void => {
  if (loaded) return;
  loaded = true;
  // Probe: some browsers allow reading but throw on writing.
  try {
    const probe = `${CHECKLIST_KEY}:probe`;
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
  } catch {
    persistent = false;
  }
  if (persistent) ticks = readTicks();
  window.addEventListener('storage', (event) => {
    if (!persistent) return;
    if (event.key === CHECKLIST_KEY || event.key === null) {
      ticks = readTicks();
      emit('ticks');
    }
  });
};

export const checklistStore = {
  /** false when the browser blocks saving: ticks last until the page is closed. */
  isPersistent(): boolean {
    ensureLoaded();
    return persistent;
  },

  isTicked(id: string): boolean {
    ensureLoaded();
    return ticks.has(id);
  },

  setTicked(id: string, ticked: boolean): void {
    ensureLoaded();
    // Another tab may have ticked something meanwhile: start from what is saved.
    if (persistent) ticks = readTicks();
    if (ticked) ticks.add(id);
    else ticks.delete(id);
    write();
    emit('ticks');
  },

  /** Removes every tick (after a confirmation). */
  clear(): void {
    ensureLoaded();
    ticks = new Set();
    write();
    emit('ticks');
  },

  /** Calls `listener` after every change; returns a function that stops listening. */
  subscribe(listener: (change: ChecklistChange) => void): () => void {
    ensureLoaded();
    const handlers = (['ticks', 'persistence'] as ChecklistChange[]).map((change) => {
      const handler = () => listener(change);
      events.addEventListener(change, handler);
      return [change, handler] as const;
    });
    return () => handlers.forEach(([change, handler]) => events.removeEventListener(change, handler));
  },
};
