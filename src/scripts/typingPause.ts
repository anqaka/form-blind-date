/**
 * D-087 (PO, 2026-12-07): while typing, an error message changes only after a pause in typing, so the
 * screen reader does not cut the announcement off with the echo of the next character. Every key
 * starts the pause again. Not used after a button (announced at once) nor when an error goes away
 * (removed at once; the removal is not announced, D-086).
 */
export const TYPING_PAUSE_MS = 1000;

export const createTypingPause = () => {
  let timer: number | undefined;
  return {
    schedule(fn: () => void) {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = undefined;
        fn();
      }, TYPING_PAUSE_MS);
    },
    cancel() {
      window.clearTimeout(timer);
      timer = undefined;
    },
  };
};
