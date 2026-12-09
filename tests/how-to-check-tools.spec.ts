/**
 * D-100 (6), D-101, D-102:
 * - date pages, „Jak sprawdzić?”: „Narzędzia: […], czytnik ekranu na komputerze i na telefonie (zalecane oba,
 *   minimum jeden). Jak obsługiwać czytnik ekranu” and „Ally sprawdziła te testy na: [sets from platforms.ts].
 *   Na innym zestawie wynik może być inny. Na czym testować?”; no screen readers in the date's own tools,
 * - demo pages: „Kroki mówią, co sprawdzić, a nie którymi klawiszami. Jak obsługiwać czytnik ekranu” at the top
 *   of „Co sprawdzić” when the steps have a screen reader group (`group` in the data); no test sets there,
 * - /tools: the section „Czytniki ekranu” (#czytniki-ekranu) word for word from docs/pages/tools.md,
 *   h2 with h3 subsections, external links with the hidden „(otwiera się w nowej karcie)”.
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { platformOrder, formatTestSet } from '../src/data/platforms';

const plain = (t: string) => t.replace(/\{en:([^}]+)\}/g, '$1');
const READERS = 'czytnik ekranu na komputerze i na telefonie (zalecane oba, minimum jeden). Jak obsługiwać czytnik ekranu';
const SETS = `Ally sprawdziła te testy na: ${platformOrder.map((id) => plain(formatTestSet(id))).join(', ')}. Na innym zestawie wynik może być inny. Na czym testować?`;
const DATES = readdirSync('src/content/dates').map((f) => f.replace(/\.md$/, ''));

test('the sets line is built from platforms.ts: NVDA, VoiceOver, TalkBack with Chrome', () => {
  expect(SETS).toBe(
    'Ally sprawdziła te testy na: NVDA + Chrome (Windows), VoiceOver + Chrome (macOS), TalkBack + Chrome (Android). Na innym zestawie wynik może być inny. Na czym testować?',
  );
});

for (const slug of DATES) {
  test(`/dates/${slug}: two lines in „Jak sprawdzić?” (D-102)`, async ({ page }) => {
    await page.goto(`/dates/${slug}`);
    const tools = page.locator('[data-steps-tools]');
    const sets = page.locator('[data-steps-sets]');
    await expect(tools).toHaveCount(1);
    // The term tip („?”) of „skanery dostępności” is not part of the line's text.
    const toolsText = (await tools.evaluate((p) => {
      const clone = p.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('[data-term-tip-bubble], [data-term-tip-button], script').forEach((n) => n.remove());
      return clone.textContent!;
    })).replace(/\s+/g, ' ').trim();
    expect(toolsText).toMatch(/^Narzędzia: /);
    expect(toolsText.endsWith(READERS)).toBe(true);
    expect(toolsText).not.toContain('NVDA');
    await expect(tools.getByRole('link', { name: 'Jak obsługiwać czytnik ekranu' })).toHaveAttribute('href', '/tools#czytniki-ekranu');
    await expect(sets).toHaveText(SETS);
    await expect(sets.getByRole('link', { name: 'Na czym testować?' })).toHaveAttribute('href', '/test-setups');
    // English names marked (D-057).
    await expect(sets.locator('[lang="en"]')).toHaveText(['VoiceOver', 'TalkBack']);
    // The readers line above the steps belongs to demo pages only.
    await expect(page.locator('[data-steps-readers-line]')).toHaveCount(0);
  });
}

test('the date files have no screen readers in „tools” (D-102)', () => {
  for (const slug of DATES) {
    const front = readFileSync(`src/content/dates/${slug}.md`, 'utf8').split(/^---$/m)[1];
    expect(front, slug).not.toMatch(/^tools:.*czytnik/m);
  }
});

test('demo pages: the readers line at the top of „Co sprawdzić”, no test sets (D-100, D-102)', async ({ page }) => {
  for (const path of ['/demo/06/6a', '/demo/06/6a-fixed', '/demo/07/7a-2', '/demo/01/1b', '/demo/09/9f']) {
    await page.goto(path);
    const details = page.locator('details[data-test-steps]');
    await details.evaluate((d) => ((d as HTMLDetailsElement).open = true));
    const line = details.locator('[data-steps-readers-line]');
    await expect(line, path).toHaveText('Kroki mówią, co sprawdzić, a nie którymi klawiszami. Jak obsługiwać czytnik ekranu');
    await expect(line.getByRole('link', { name: 'Jak obsługiwać czytnik ekranu' })).toHaveAttribute('href', '/tools#czytniki-ekranu');
    // First thing in the opened section.
    expect(await details.evaluate((d) => d.querySelector('summary + div')!.firstElementChild!.hasAttribute('data-steps-readers-line')), path).toBe(true);
    await expect(page.locator('main'), path).not.toContainText('Ally sprawdziła te testy na');
    await expect(page.getByRole('link', { name: 'Dlaczego te zestawy?' })).toHaveCount(0);
  }
});

/** Words that name a reader, its keys or gestures: none of them in the device groups (D-100 (2)). */
const READER_SPECIFIC = /słychać|posłuchaj|spójrz na ekran|co czytnik ogłasza|zamknij klawiaturę|NVDA|VoiceOver|TalkBack|JAWS|Narrator|VO \+|Insert|CapsLock|stuknij|stuknięci|przesuń palcem|przesuwaj palcem|palcem w|pokrętł|kursor|F7|VO\+U/;

test('step data: the device groups are general, without reader names, keys or gestures (D-100)', () => {
  let groups = 0;
  for (const f of readdirSync('src/data/demos').filter((n) => n.endsWith('.ts'))) {
    const lines = readFileSync(`src/data/demos/${f}`, 'utf8').split('\n');
    lines.forEach((line, i) => {
      if (!/group: 'screen-reader-(desktop|phone)'/.test(line)) return;
      groups++;
      for (let j = i + 2; !/^\s*\],/.test(lines[j]); j++) expect(lines[j], `${f}:${j + 1}`).not.toMatch(READER_SPECIFIC);
    });
  }
  expect(groups).toBeGreaterThan(0);
});

test('step data: every „Czytnik ekranu” group has its `group` field (D-100)', () => {
  const files = readdirSync('src/data/demos').filter((f) => f.endsWith('.ts'));
  let groups = 0;
  for (const f of files) {
    const lines = readFileSync(`src/data/demos/${f}`, 'utf8').split('\n');
    lines.forEach((line, i) => {
      if (/text: '\*\*Czytnik ekranu/.test(line)) {
        groups++;
        expect(lines[i + 1], `${f}:${i + 1}`).toMatch(/group: 'screen-reader-(desktop|phone)'/);
      }
    });
  }
  expect(groups).toBeGreaterThan(40);
});

for (const [from, open] of [
  ['/dates/06', false],
  ['/demo/06/6a', true],
] as const) {
  test(`${from}: „Jak obsługiwać czytnik ekranu” lands on the section „Czytniki ekranu”`, async ({ page }) => {
    await page.goto(from);
    if (open) await page.locator('details[data-test-steps] summary').click();
    await page.getByRole('link', { name: 'Jak obsługiwać czytnik ekranu' }).first().click();
    await expect(page).toHaveURL(/\/tools#czytniki-ekranu$/);
    const heading = page.getByRole('heading', { name: 'Czytniki ekranu', level: 2 });
    await expect(heading).toBeInViewport();
    expect(await page.evaluate(() => document.querySelector(':target')?.id)).toBe('czytniki-ekranu');
    // Tab from the target goes into the section (the next link is in it).
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement?.closest('#czytniki-ekranu') !== null)).toBe(true);
  });
}

/** Texts of the section „Czytniki ekranu” in docs/pages/tools.md: from its heading to the first reader („### NVDA”). */
const toolsSectionTexts = (): string[] => {
  const md = readFileSync('docs/pages/tools.md', 'utf8');
  const part = md.slice(md.indexOf('## Czytniki ekranu'), md.indexOf('### NVDA'));
  return part
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('🔧'))
    .map((l) =>
      plain(
        l
          .replace(/^#+\s*/, '')
          .replace(/\s*\{#[\w-]+\}$/, '')
          .replace(/^(\d+\.|-)\s+/, '')
          .replace(/\*\*/g, '')
          .replace(/`/g, '')
          .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1'),
      ),
    );
};

test('/tools: the section „Czytniki ekranu” word for word from docs/pages/tools.md, no team notes (D-101)', async ({ page }) => {
  await page.goto('/tools');
  const section = page.locator('#czytniki-ekranu');
  const text = await section.evaluate((el) => {
    const clone = el.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.sr-only-inline, .external-tooltip, script').forEach((n) => n.remove());
    return (clone.textContent ?? '').replace(/\s+/g, ' ');
  });
  const texts = toolsSectionTexts();
  expect(texts.length).toBeGreaterThan(15);
  expect(texts.filter((t) => !text.includes(t.replace(/\s+/g, ' ')))).toEqual([]);
  expect(text).not.toContain('🔧');
  expect(text).not.toContain('Notatka dla zespołu');
  // The rest of the page is still in preparation; the reader descriptions are not published yet.
  await expect(page.locator('main')).toContainText('Treść w przygotowaniu.');
  await expect(page.locator('main')).not.toContainText('Klawisz NVDA');
});

test('/tools: headings h1 → h2 „Czytniki ekranu” → h3 subsections, with their anchors', async ({ page }) => {
  await page.goto('/tools');
  const headings = await page.locator('main :is(h1, h2, h3)').evaluateAll((hs) => hs.map((h) => `${h.tagName} ${h.textContent!.trim()}`));
  expect(headings).toEqual(['H1 Narzędzia', 'H2 Czytniki ekranu', 'H3 Kroki w „Co sprawdzić”', 'H3 Jak dojść do pola formularza', 'H3 Dokumentacja czytników ekranu']);
  for (const id of ['czytniki-ekranu', 'kroki', 'jak-dojsc-do-pola', 'dokumentacja-czytnikow']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test('/tools: every external link opens in a new tab, says so in its name, has the icon (D-049)', async ({ page }) => {
  await page.goto('/tools');
  const links = page.locator('#czytniki-ekranu a[href^="http"]');
  await expect(links).toHaveCount(8);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    await expect(link.locator('.sr-only-inline')).toHaveText(' (otwiera się w nowej karcie)');
    await expect(link).toHaveAccessibleName(/^\S.* \(otwiera się w nowej karcie\)$/);
    await expect(link.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  }
  const docs = page.locator('[data-reader-docs] a');
  await expect(docs).toHaveText(['NVDA: podręcznik użytkownika', 'JAWS: dokumentacja', 'Narrator: pełny przewodnik', 'VoiceOver na Macu: podręcznik użytkownika', 'VoiceOver na iPhonie: włączanie i ćwiczenie gestów', 'TalkBack: pierwsze kroki na Androidzie'].map((t) => new RegExp(`^${t}`)));
});

test('/tools: English names marked with lang="en" (D-057)', async ({ page }) => {
  await page.goto('/tools');
  const en = await page.locator('#czytniki-ekranu [lang="en"]').allTextContents();
  expect(en.sort()).toEqual(['TalkBack', 'TalkBack', 'TalkBack', 'VoiceOver', 'VoiceOver', 'VoiceOver', 'VoiceOver']);
});
