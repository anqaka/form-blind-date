/**
 * Test sets (D-021, D-047). Single source for verdicts, transcripts and cheat sheets.
 * The id "macos" stays when the browser changes, so saved verdicts keep working.
 */

export type PlatformId = 'windows' | 'macos' | 'android';

export interface Platform {
  system: string;
  screenReader: string;
  browser: string;
}

export const platforms: Record<PlatformId, Platform> = {
  windows: { system: 'Windows', screenReader: 'NVDA', browser: 'Chrome' },
  macos: { system: 'macOS', screenReader: 'VoiceOver', browser: 'Chrome' },
  android: { system: 'Android', screenReader: 'TalkBack', browser: 'Chrome' },
};

export const platformOrder: PlatformId[] = ['windows', 'macos', 'android'];

/** "Windows (NVDA + Chrome)", as in per-platform verdicts. */
export const formatPlatform = (id: PlatformId): string => {
  const p = platforms[id];
  return `${p.system} (${p.screenReader} + ${p.browser})`;
};

/** "NVDA + Chrome", as in „Na czym testujesz?” and „Testujesz na: …” (product.md 5.2). */
export const formatSetShort = (id: PlatformId): string => {
  const p = platforms[id];
  return `${p.screenReader} + ${p.browser}`;
};

/** "NVDA + Chrome (Windows)", as in the cheat sheet's list of test sets. */
export const formatTestSet = (id: PlatformId): string => {
  const p = platforms[id];
  return `${p.screenReader} + ${p.browser} (${p.system})`;
};
