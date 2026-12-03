/**
 * Test sets (D-021, D-047). Single source for verdicts, transcripts and cheat sheets.
 * The id "macos" stays when the browser changes, so saved verdicts keep working.
 */

import { en } from './lang';

export type PlatformId = 'windows' | 'macos' | 'android';

export interface Platform {
  system: string;
  /** „na Windowsie”: the system after „na” (locative), for the comparison message. */
  systemLocative: string;
  screenReader: string;
  browser: string;
}

export const platforms: Record<PlatformId, Platform> = {
  windows: { system: 'Windows', systemLocative: 'Windowsie', screenReader: 'NVDA', browser: 'Chrome' },
  macos: { system: 'macOS', systemLocative: 'macOS', screenReader: 'VoiceOver', browser: 'Chrome' },
  android: { system: 'Android', systemLocative: 'Androidzie', screenReader: 'TalkBack', browser: 'Chrome' },
};

export const platformOrder: PlatformId[] = ['windows', 'macos', 'android'];

/** Screen reader name as page text: VoiceOver and TalkBack are English (D-057), NVDA is an acronym. */
const readerText = (p: Platform): string => (p.screenReader === 'NVDA' ? p.screenReader : en(p.screenReader));

/** "Windows (NVDA + Chrome)", as in per-platform verdicts. Page text: render with InlineText or announce. */
export const formatPlatform = (id: PlatformId): string => {
  const p = platforms[id];
  return `${p.system} (${readerText(p)} + ${p.browser})`;
};

/** "NVDA + Chrome (Windows)", as in the cheat sheet's list of test sets. Page text: render with InlineText. */
export const formatTestSet = (id: PlatformId): string => {
  const p = platforms[id];
  return `${readerText(p)} + ${p.browser} (${p.system})`;
};

/** A verdict may name one platform or several (6A: macOS and Android, D-064). */
export const platformList = <T extends string>(platform: T | T[] | undefined): T[] =>
  platform === undefined ? [] : Array.isArray(platform) ? platform : [platform];

/**
 * Per-platform verdict labels (PO, 2026-12-03): "VoiceOver + Chrome (macOS) i TalkBack + Chrome (Android)";
 * three: "a, b i c". Page text: render with InlineText.
 */
export const formatPlatforms = (ids: PlatformId[]): string => {
  const names = ids.map(formatTestSet);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} i ${names.at(-1)}` : (names[0] ?? '');
};

/** "Na Windowsie z NVDA", "Na macOS z VoiceOver i na Androidzie z TalkBack" (comparison message). Page text. */
export const formatPlatformsWhere = (ids: PlatformId[]): string => {
  const parts = ids.map((id) => `na ${platforms[id].systemLocative} z ${readerText(platforms[id])}`);
  const text = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} i ${parts.at(-1)}` : (parts[0] ?? '');
  return text.charAt(0).toUpperCase() + text.slice(1);
};
