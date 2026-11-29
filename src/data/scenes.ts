/**
 * Micro-scenes and their demo links (D-028).
 * A link says in visible text whether the demo is the bad or the good version.
 * The flag level is never shown on a link (it may depend on the platform), only in the verdict.
 */

export type DemoKind = 'bad' | 'good';

export interface DemoLink {
  /** Unique id, e.g. "6a-bad"; verdicts and callouts can point to it. */
  id: string;
  kind: DemoKind;
  /** Stage number in staged scenes (7A, 7C): 1, 2, 3… */
  stage?: number;
  /** Visible text: "Zła wersja", "Dobra wersja", "Etap 2: Megafon (zła wersja)". */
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

const VERSION_TEXT: Record<DemoKind, string> = {
  bad: 'zła wersja',
  good: 'dobra wersja',
};

/**
 * Throws (and so stops the build) when the links of a scene break D-028:
 * - at least one link, unique ids,
 * - the label names the right version ("zła wersja" for bad, "dobra wersja" for good),
 * - stages: all links or none, numbered 1, 2, 3… in order, label "Etap N: Nazwa (… wersja)".
 */
export const validateSceneLinks = (scene: DemoScene): void => {
  const fail = (message: string): never => {
    throw new Error(`Scene ${scene.id}: ${message}`);
  };
  const { links } = scene;

  if (links.length === 0) fail('needs at least one demo link.');

  const ids = new Set<string>();
  for (const link of links) {
    if (ids.has(link.id)) fail(`duplicate link id "${link.id}".`);
    ids.add(link.id);

    const label = link.label.toLowerCase();
    const other: DemoKind = link.kind === 'bad' ? 'good' : 'bad';
    if (!label.includes(VERSION_TEXT[link.kind]) || label.includes(VERSION_TEXT[other])) {
      fail(`link "${link.label}" is ${link.kind}, so its label must say "${VERSION_TEXT[link.kind]}".`);
    }
  }

  const staged = links.filter((link) => link.stage !== undefined);
  if (staged.length > 0) {
    if (staged.length !== links.length) fail('either every link has a stage or none does.');
    links.forEach((link, index) => {
      const expected = index + 1;
      if (link.stage !== expected) fail(`stages must be 1, 2, 3… in order; got ${link.stage} at position ${expected}.`);
      const pattern = new RegExp(`^Etap ${expected}: .+ \\(${VERSION_TEXT[link.kind]}\\)$`, 'u');
      if (!pattern.test(link.label)) {
        fail(`stage label must look like "Etap ${expected}: Nazwa (${VERSION_TEXT[link.kind]})", got "${link.label}".`);
      }
    });
  }
};
