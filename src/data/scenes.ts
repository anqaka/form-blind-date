/**
 * Tests (micro-scenes) and their demo links (D-028, D-037, D-038).
 * - kind "test": the version to test. Label „Wersja do testu”, in staged scenes
 *   „Wersja do testu: Etap N, Nazwa”. Shown in the test card, each one with its own verdict question.
 * - kind "fixed": the corrected version. Label „Wersja poprawiona” (several variants:
 *   „Wersja poprawiona: …”). Shown at the end of the card, below „Werdykt swatki Ally”, never next to the test link.
 * The flag level is never shown on a link (it may depend on the platform), only in the verdict.
 */

export type DemoKind = 'test' | 'fixed';

export interface DemoLink {
  /** Unique id, the last part of the address: "6a", "6a-fixed", "7a-2", "7e-fixed-focus". */
  id: string;
  kind: DemoKind;
  /** Stage number of a test link in staged scenes (7A, 7C, 8A): 1, 2, 3… */
  stage?: number;
  /** Visible text: „Wersja do testu”, „Wersja do testu: Etap 2, Megafon”, „Wersja poprawiona”. */
  label: string;
  href: string;
}

export interface DemoScene {
  /** e.g. "6A" */
  id: string;
  title: string;
  /** One sentence from the scenario. */
  summary: string;
  links: DemoLink[];
}

/** Anchor of a test card on the date page, e.g. "test-6a" (the demo pages link back to it). */
export const testCardId = (sceneId: string): string => `test-${sceneId.toLowerCase()}`;

/**
 * Anchor of the „Twój werdykt” group of one test link on the date page, e.g. "werdykt-6b",
 * "werdykt-7a-2". The test page's „Wróć do randki i oceń kandydata” leads there (D-042).
 */
export const verdictAnchorId = (linkId: string): string => `werdykt-${linkId}`;

export const TEST_LABEL = 'Wersja do testu';
export const FIXED_LABEL = 'Wersja poprawiona';

const STAGE_LABEL = /^Wersja do testu: Etap (\d+), (.+)$/u;

/** „Etap 2”, „Megafon” from „Wersja do testu: Etap 2, Megafon”, or undefined. */
export const parseStageLabel = (label: string): { stage: number; name: string } | undefined => {
  const match = label.match(STAGE_LABEL);
  return match ? { stage: Number(match[1]), name: match[2] } : undefined;
};

/**
 * Accessible name of a demo link, so a screen reader's list of links tells the tests apart.
 * It starts with the visible label (KS 2.5.3):
 * „Wersja do testu 6A”, „Wersja do testu: Etap 2, Megafon, test 7A”, „Wersja poprawiona, test 6A”.
 */
export const accessibleLinkName = (sceneId: string, link: DemoLink): string =>
  link.label + (link.kind === 'test' && link.stage === undefined ? ` ${sceneId}` : `, test ${sceneId}`);

/**
 * Throws (and so stops the build) when the links of a scene break D-037:
 * - at least one test link, unique ids,
 * - test labels: „Wersja do testu”, or with stages „Wersja do testu: Etap N, Nazwa”,
 *   numbered 1, 2, 3… in order; either every test link has a stage or none does,
 * - fixed labels: „Wersja poprawiona” or „Wersja poprawiona: …”, never with a stage, all different.
 */
export const validateSceneLinks = (scene: DemoScene): void => {
  const fail = (message: string): never => {
    throw new Error(`Scene ${scene.id}: ${message}`);
  };
  const { links } = scene;
  const tests = links.filter((link) => link.kind === 'test');
  const fixed = links.filter((link) => link.kind === 'fixed');

  if (tests.length === 0) fail('needs at least one „Wersja do testu” link.');

  const ids = new Set<string>();
  for (const link of links) {
    if (ids.has(link.id)) fail(`duplicate link id "${link.id}".`);
    ids.add(link.id);
  }

  const staged = tests.filter((link) => link.stage !== undefined);
  if (staged.length === 0) {
    if (tests.length > 1) fail('several test links need stages.');
    if (tests[0].label !== TEST_LABEL) fail(`test link label must be "${TEST_LABEL}", got "${tests[0].label}".`);
  } else {
    if (staged.length !== tests.length) fail('either every test link has a stage or none does.');
    tests.forEach((link, index) => {
      const expected = index + 1;
      const parsed = parseStageLabel(link.label);
      if (link.stage !== expected) fail(`stages must be 1, 2, 3… in order; got ${link.stage} at position ${expected}.`);
      if (!parsed || parsed.stage !== expected) {
        fail(`stage label must look like "${TEST_LABEL}: Etap ${expected}, Nazwa", got "${link.label}".`);
      }
    });
  }

  const fixedLabels = new Set<string>();
  for (const link of fixed) {
    if (link.stage !== undefined) fail(`"${link.label}" is a corrected version and has no stage.`);
    if (link.label !== FIXED_LABEL && !link.label.startsWith(`${FIXED_LABEL}: `)) {
      fail(`corrected link label must be "${FIXED_LABEL}" or "${FIXED_LABEL}: …", got "${link.label}".`);
    }
    if (fixedLabels.has(link.label)) fail(`two corrected links are both called "${link.label}".`);
    fixedLabels.add(link.label);
  }
};

/**
 * Addresses that don't give the answer away (D-038), for a scene of date `dateNumber`:
 * test `/demo/06/6a`, stages `/demo/07/7a-1`…, one corrected version `/demo/06/6a-fixed`,
 * several corrected versions `/demo/07/7e-fixed-focus`, `/demo/07/7e-fixed-status`.
 * The link id is the last part of the address. Returns the problems found.
 */
export const demoAddressProblems = (dateNumber: number, scene: DemoScene): string[] => {
  const base = `/demo/${String(dateNumber).padStart(2, '0')}/${scene.id.toLowerCase()}`;
  const several = scene.links.filter((link) => link.kind === 'fixed').length > 1;
  const problems: string[] = [];
  for (const link of scene.links) {
    let expected: string;
    let ok: boolean;
    if (link.kind === 'test') {
      expected = link.stage === undefined ? base : `${base}-${link.stage}`;
      ok = link.href === expected;
    } else if (several) {
      expected = `${base}-fixed-…`;
      ok = new RegExp(`^${base}-fixed-[a-z0-9]+(-[a-z0-9]+)*$`).test(link.href);
    } else {
      expected = `${base}-fixed`;
      ok = link.href === expected;
    }
    if (!ok) problems.push(`${scene.id}: link "${link.label}" has address "${link.href}", expected ${expected} (D-038).`);
    if (link.href.split('/').pop() !== link.id) {
      problems.push(`${scene.id}: link id "${link.id}" must be the last part of its address "${link.href}".`);
    }
  }
  return problems;
};
