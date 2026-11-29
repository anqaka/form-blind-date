/**
 * DEV PREVIEW ONLY. Made-up staged scene, used to check that 4-stage scenes (like 7A) fit
 * DemoLinks. Not part of any date. Its links lead nowhere on purpose.
 *
 * Kept out of production in three ways (see scripts/check-dist.mjs):
 * 1. it lives in src/dev/, which Astro never turns into pages,
 * 2. the /dev/* preview routes are added only in `pnpm dev` (astro.config.mjs),
 * 3. after `pnpm build`, check-dist fails the build if dist/ contains DEV_ONLY_MARKER,
 *    a /dev/ page or a link to /dev/, or if any file outside src/dev/ imports from it.
 */
import type { DemoScene } from '../data/scenes';

/** Rendered as data-dev-only on the preview section; must never appear in dist/. */
export const DEV_ONLY_MARKER = 'dev-only-preview';

export const fakeStagedScene: DemoScene = {
  id: 'X1',
  title: 'Zmyślona scena etapowa (tylko podgląd)',
  summary:
    'Zmyślony przykład z czterema etapami, żeby sprawdzić wygląd linków. Nie należy do żadnej randki.',
  links: [
    { id: 'x1-stage-1', kind: 'bad', stage: 1, label: 'Etap 1: Zmyślony A (zła wersja)', href: '/dev/fake/x1-stage-1' },
    { id: 'x1-stage-2', kind: 'bad', stage: 2, label: 'Etap 2: Zmyślony B (zła wersja)', href: '/dev/fake/x1-stage-2' },
    { id: 'x1-stage-3', kind: 'bad', stage: 3, label: 'Etap 3: Zmyślony C (zła wersja)', href: '/dev/fake/x1-stage-3' },
    { id: 'x1-stage-4', kind: 'good', stage: 4, label: 'Etap 4: Zmyślony D (dobra wersja)', href: '/dev/fake/x1-stage-4' },
  ],
};
