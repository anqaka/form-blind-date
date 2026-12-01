/**
 * Ally's answer for "Porównaj z Ally" (product.md 5.1, 5.2): for every test version or test stage,
 * exactly one flag per platform.
 *
 * Rule, per test link:
 * 1. candidates = scene verdict items for this link (`link`); if the scene has only one test link,
 *    items without `link` count too. Items with `subject` (a variant without a demo) never count.
 * 2. if any candidate has `answer: true`, only those count (for tests with several flags, e.g. 6D).
 * 3. per platform: the candidate naming that platform (one id or a list), otherwise the one without a platform.
 * Anything else (none or several) is an error, so the build stops.
 */
import { platformOrder, platformList, type PlatformId } from './platforms';
import type { FlagType } from './flags';

export interface AnswerSourceItem {
  flag: FlagType;
  platform?: string | string[];
  link?: string;
  subject?: string;
  predicted?: boolean;
  answer?: boolean;
}

export interface AllyAnswer {
  flag: FlagType;
  predicted: boolean;
}

export type AllyAnswers = Record<PlatformId, AllyAnswer>;

/** Returns Ally's answers per platform for one test link, or an error message. */
export const resolveAllyAnswers = (
  linkId: string,
  testLinkCount: number,
  items: AnswerSourceItem[],
): AllyAnswers | string => {
  let candidates = items.filter(
    (item) => !item.subject && (item.link === linkId || (!item.link && testLinkCount === 1)),
  );
  if (candidates.some((item) => item.answer)) candidates = candidates.filter((item) => item.answer);

  const answers = {} as AllyAnswers;
  for (const platform of platformOrder) {
    const exact = candidates.filter((item) => platformList(item.platform).includes(platform));
    const general = candidates.filter((item) => !item.platform);
    const pick = exact.length > 0 ? exact : general;
    if (pick.length !== 1) {
      return `link "${linkId}", platform ${platform}: expected exactly one Ally verdict to compare with, found ${pick.length} (use "link" or "answer: true")`;
    }
    answers[platform] = { flag: pick[0].flag, predicted: pick[0].predicted ?? false };
  }
  return answers;
};
