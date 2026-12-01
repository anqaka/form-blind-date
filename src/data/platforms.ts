/**
 * Test sets (D-021, D-047). Single source for verdicts, transcripts and cheat sheets.
 * The id "macos" stays when the browser changes, so saved verdicts keep working.
 */

import { en } from './lang';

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

/** Screen reader name as page text: VoiceOver and TalkBack are English (D-057), NVDA is an acronym. */
const readerText = (p: Platform): string => (p.screenReader === 'NVDA' ? p.screenReader : en(p.screenReader));

/** "Windows (NVDA + Chrome)", as in per-platform verdicts. Page text: render with InlineText or announce. */
export const formatPlatform = (id: PlatformId): string => {
  const p = platforms[id];
  return `${p.system} (${readerText(p)} + ${p.browser})`;
};

/** "NVDA + Chrome", as in „Na czym testujesz?” and „Testujesz na: …” (product.md 5.2). */
export const formatSetShort = (id: PlatformId): string => {
  const p = platforms[id];
  return `${p.screenReader} + ${p.browser}`;
};

/** "NVDA + Chrome (Windows)", as in the cheat sheet's list of test sets. Page text: render with InlineText. */
export const formatTestSet = (id: PlatformId): string => {
  const p = platforms[id];
  return `${readerText(p)} + ${p.browser} (${p.system})`;
};
