/**
 * Runs after `astro build` (package.json "build"), locally and on Netlify.
 * Fails the build if anything from the dev-only preview (src/dev/) reaches production:
 * - a page or file under dist/dev/,
 * - the dev-only marker or a link to /dev/ in any built file,
 * - an import from src/dev/ in any source file outside src/dev/.
 * Also fails on a demo address ending in -bad or -good (D-038: addresses never give the answer away)
 * and on a link to another site that is not an ExternalLink (D-049), on an unrendered {en:…}
 * marker (D-057), and on an internal number (D-…, P-…, O-…) anywhere in the build (D-027), for
 * example in an HTML comment of a template (use an Astro comment in braces there).
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DEV_ONLY_MARKER = 'dev-only-preview';
const root = process.cwd();
const problems = [];

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const textFile = /\.(html|js|mjs|css|json|xml|txt|svg)$/;

for (const file of walk(join(root, 'dist'))) {
  const path = relative(join(root, 'dist'), file);
  if (path === 'dev' || path.startsWith(`dev${sep}`)) problems.push(`dist/${path}: dev page in production`);
  if (!textFile.test(file)) continue;
  const content = readFileSync(file, 'utf8');
  if (content.includes(DEV_ONLY_MARKER)) problems.push(`dist/${path}: contains the dev-only marker`);
  if (/(href|src|action)=["']?\/dev(\/|["'\s>])/.test(content)) problems.push(`dist/${path}: links to /dev/`);
  // D-049: every link to another site goes through ExternalLink (new tab, icon, hidden text).
  if (path.endsWith('.html')) {
    for (const tag of content.match(/<a\b[^>]*>/g) ?? []) {
      if (/href=["']?https?:\/\//.test(tag) && !tag.includes('data-external-link')) {
        problems.push(`dist/${path}: external link without ExternalLink (D-049): ${tag.slice(0, 120)}`);
      }
    }
  }
  // D-057: an English-word marker that was not rendered (text shown without InlineText).
  if (path.endsWith('.html') && content.includes('{en:')) problems.push(`dist/${path}: unrendered {en:…} marker (D-057)`);
  // A link marker [text](address) that was not rendered (text shown without InlineText).
  if (path.endsWith('.html') && /\]\((https?:\/\/|\/)/.test(content)) problems.push(`dist/${path}: unrendered [text](address) link marker`);
  // D-027: internal numbers never reach the site (pages, scripts, styles).
  for (const id of new Set(content.match(/\b[DPO]-\d{2,3}\b/g) ?? [])) problems.push(`dist/${path}: internal number ${id} (D-027)`);
  // D-038: demo addresses never say "bad" or "good" (they would give the answer away).
  if (/\/demo\/[^"'\s>]*-(bad|good)\b/.test(content)) problems.push(`dist/${path}: demo address with -bad or -good (D-038)`);
}

for (const file of walk(join(root, 'src'))) {
  const path = relative(root, file);
  if (path.startsWith(`src${sep}dev${sep}`) || !/\.(astro|ts|mjs|js|md)$/.test(file)) continue;
  if (/from\s+['"][^'"]*\/dev\//.test(readFileSync(file, 'utf8'))) {
    problems.push(`${path}: imports from src/dev/ (dev-only)`);
  }
}

if (problems.length > 0) {
  console.error('\ncheck-dist: dev-only content found in the production build:');
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log('check-dist: no dev-only content in dist/.');
