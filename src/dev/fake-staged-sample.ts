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
    { id: 'x1-1', kind: 'test', stage: 1, label: 'Wersja do testu: Etap 1, Zmyślony A', href: '/dev/fake/x1-1' },
    { id: 'x1-2', kind: 'test', stage: 2, label: 'Wersja do testu: Etap 2, Zmyślony B', href: '/dev/fake/x1-2' },
    { id: 'x1-3', kind: 'test', stage: 3, label: 'Wersja do testu: Etap 3, Zmyślony C', href: '/dev/fake/x1-3' },
    { id: 'x1-fixed', kind: 'fixed', label: 'Wersja poprawiona', href: '/dev/fake/x1-fixed' },
  ],
};
