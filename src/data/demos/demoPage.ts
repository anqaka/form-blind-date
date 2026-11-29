/**
 * What every demo page of a date needs from the date's content (src/content/dates/NN.md):
 * the test's name (for the page title), its links and this version's readings.
 */
import { getEntry } from 'astro:content';
import { readingsForVersion } from '../readings';
import { verdictAnchorId, type DemoKind } from '../scenes';
import { dates } from '../dates';

export const demoPageData = async (dateSlug: string, sceneId: string, kind: DemoKind) => {
  const entry = await getEntry('dates', dateSlug);
  if (!entry) throw new Error(`No content for date ${dateSlug}`);
  const scene = entry.data.scenes.find((s) => s.id === sceneId);
  if (!scene) throw new Error(`Date ${dateSlug} has no test ${sceneId}`);
  const testLink = scene.links.find((l) => l.kind === 'test' && l.stage === undefined);
  const fixedLinks = scene.links.filter((l) => l.kind === 'fixed');
  const rows = entry.data.transcripts.scenes.find((t) => t.scene === sceneId)?.rows ?? [];
  const date = dates.find((d) => d.number === entry.data.number)!;
  return {
    date: entry.data.number,
    candidateLabel: date.candidateLabel,
    /** Test pages: „Wróć do randki i oceń kandydata” → this test's „Twój werdykt” group (D-042). */
    rateHref: testLink ? `/dates/${dateSlug}#${verdictAnchorId(testLink.id)}` : undefined,
    testTitle: scene.title,
    testHref: testLink?.href,
    /** The one corrected version, if there is exactly one (several variants are linked from the card). */
    fixedHref: fixedLinks.length === 1 ? fixedLinks[0].href : undefined,
    readings: readingsForVersion(rows, kind),
    readingsVerified: entry.data.transcripts.verified,
  };
};
