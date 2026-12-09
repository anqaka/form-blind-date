/**
 * What every demo page of a date needs from the date's content (src/content/dates/NN.md):
 * the test's name (for the page title), its links and this version's readings.
 * Staged tests (8A, later 7A and 7C, D-050) pass the page's link id ("8a-2", "8a-fixed"),
 * so the page knows its stage, its „Twój werdykt” group and the next stage. Tests with several
 * corrected versions (7E) pass it too, so each page shows only its own readings.
 */
import { getEntry } from 'astro:content';
import { readingsForVersion } from '../readings';
import { verdictAnchorId, parseStageLabel, type DemoKind } from '../scenes';
import { dates } from '../dates';

export interface StageInfo {
  /** 2 */
  number: number;
  /** 3 (bad stages + the final, good stage) */
  total: number;
  /** „Po prośbie” (from the link label); the final stage gets its name from the page. */
  name?: string;
}

export const demoPageData = async (dateSlug: string, sceneId: string, kind: DemoKind, linkId?: string) => {
  const entry = await getEntry('dates', dateSlug);
  if (!entry) throw new Error(`No content for date ${dateSlug}`);
  const scene = entry.data.scenes.find((s) => s.id === sceneId);
  if (!scene) throw new Error(`Date ${dateSlug} has no test ${sceneId}`);
  const testLinks = scene.links.filter((l) => l.kind === 'test');
  const fixedLinks = scene.links.filter((l) => l.kind === 'fixed');
  const staged = testLinks.some((l) => l.stage !== undefined);
  if (staged && !linkId) throw new Error(`${sceneId} is a staged test: give the page's link id`);
  const thisLink = linkId ? scene.links.find((l) => l.id === linkId) : undefined;
  if (linkId && !thisLink) throw new Error(`${sceneId} has no link "${linkId}"`);
  const testLink = staged ? thisLink?.kind === 'test' ? thisLink : undefined : testLinks[0];
  const rows = entry.data.transcripts.scenes.find((t) => t.scene === sceneId)?.rows ?? [];
  const date = dates.find((d) => d.number === entry.data.number)!;

  let stage: StageInfo | undefined;
  let next: { href: string; kind: DemoKind } | undefined;
  if (staged && thisLink) {
    const total = testLinks.length + 1;
    if (thisLink.kind === 'test') {
      stage = { number: thisLink.stage!, total, name: parseStageLabel(thisLink.label)?.name };
      const following = testLinks.find((l) => l.stage === thisLink.stage! + 1);
      next = following ? { href: following.href, kind: 'test' } : { href: fixedLinks[0].href, kind: 'fixed' };
    } else {
      stage = { number: total, total };
    }
  }

  return {
    date: entry.data.number,
    candidateLabel: date.candidateLabel,
    /**
     * „Wróć do randki i oceń kandydata” → a „Twój werdykt” group (D-042, D-105), on every page: a test page
     * goes to its test's (or stage's) group; a corrected page to the same group as the test version, and in
     * staged tests (7A, 7C, 8A) and with several corrected versions (7E) to the card's first group (stage 1).
     */
    rateHref: `/dates/${dateSlug}#${verdictAnchorId((testLink ?? testLinks[0]).id)}`,
    testTitle: scene.title,
    /** The test version; in staged tests stage 1 („Zobacz wersję do testu” on the final stage, D-050). */
    testHref: testLinks[0]?.href,
    /** The one corrected version, if there is exactly one. */
    fixedHref: fixedLinks.length === 1 ? fixedLinks[0].href : undefined,
    /**
     * Several corrected versions (7E): every one, for the bottom links of the test page
     * („Zobacz wersję poprawioną: fokus”), in the order of the card.
     */
    fixedVariants:
      fixedLinks.length > 1
        ? fixedLinks.map((l) => ({ href: l.href, name: l.label.replace(/^Wersja poprawiona: /, '') }))
        : undefined,
    /** A corrected variant page (7E): its name after „Wersja poprawiona: ” („fokus”). */
    variantName: fixedLinks.length > 1 && thisLink?.kind === 'fixed' ? thisLink.label.replace(/^Wersja poprawiona: /, '') : undefined,
    /** Staged tests only. */
    stage,
    /** Staged tests, bad stages only: the next stage (a bad one, or the final, good one). */
    next,
    readings: readingsForVersion(rows, kind, linkId),
  };
};
