/**
 * Shared checks for demo pages (date 1 onwards). Not a test file itself (no .spec).
 */
import { expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

/** Parts of the frame that differ between the versions by design (D-037, D-040, D-042, D-036, D-050). */
const FRAME = '[data-demo-banner], [data-demo-stage], [data-demo-readings], [data-demo-other-link], [data-demo-rate-link], [data-demo-next-link]';

/**
 * HTML of <main> without the frame differences, whitespace collapsed. `normalize` runs in the page
 * on the copy of <main> and removes the one expected difference of a test („Zasady dem” 1 and 2).
 * It must not use variables from outside (it is sent to the browser as text).
 */
export const mainHtml = (page: Page, path: string, normalize?: (main: HTMLElement) => void) =>
  page.goto(path).then(() =>
    page.evaluate(
      ([frame, source]) => {
        const main = document.querySelector('main')!.cloneNode(true) as HTMLElement;
        main.querySelectorAll(frame).forEach((el) => el.remove());
        main.querySelectorAll('[data-version]').forEach((el) => el.removeAttribute('data-version'));
        if (source) (0, eval)(`(${source})`)(main);
        // Tooltip ids are a running number across the whole build (glossary.ts), not part of the demo.
        return main.innerHTML.replace(/term-tip-\d+/g, 'term-tip-N').replace(/\s+/g, ' ').replace(/> </g, '><');
      },
      [FRAME, normalize?.toString()] as const,
    ),
  );

/** Title, h1, breadcrumbs, banner and the information line of a demo page. */
export const expectFrame = async (page: Page, path: string, title: string, h1: string, breadcrumb: string) => {
  await page.goto(path);
  await expect(page).toHaveTitle(title);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1);
  await expect(page.getByRole('navigation', { name: 'Ścieżka nawigacyjna' })).toContainText(breadcrumb);
  await expect(page.locator('[data-demo-banner]')).toContainText(/-fixed(-[a-z]+)?$/.test(path) ? 'Wersja poprawiona.' : 'Wersja do testu.');
  await expect(page.getByText('Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.')).toBeVisible();
};

/** Ids of the axe rules that fail on the page (all collapsible sections open). */
export const axeRuleIds = async (page: Page, path: string): Promise<string[]> => {
  await page.goto(path);
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
  const result = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  expect(result.passes.length).toBeGreaterThan(20);
  return [...new Set(result.violations.map((v) => v.id))].sort();
};

/** Text of the opened „Co sprawdzić” section. */
export const stepsText = async (page: Page, path: string) => {
  await page.goto(path);
  const details = page.locator('details').filter({ has: page.locator('summary', { hasText: 'Co sprawdzić' }) });
  // D-104: the state is shared by all pages of a test, so the section may already be open.
  if (!(await details.evaluate((d) => (d as HTMLDetailsElement).open))) await details.locator('summary').click();
  return details.innerText();
};

/** Text of the opened „Co mówi czytnik ekranu” section. */
export const readingsText = async (page: Page, path: string) => {
  await page.goto(path);
  const readings = page.locator('[data-demo-readings]');
  await readings.locator('summary').click();
  return readings.innerText();
};

/** One „Co mówi czytnik ekranu” box (D-068): situation, text for every reader, reader lines, closing comment. */
export interface ReadingBox {
  situation?: string;
  text?: string;
  readers?: [string, string][];
  after?: string;
}

/** The boxes of „Co mówi czytnik ekranu” on a demo page, in page order; empty parts are left out. */
export const readingBoxes = async (page: Page, path: string): Promise<ReadingBox[]> => {
  await page.goto(path);
  return page.locator('[data-demo-readings] [data-reading-box]').evaluateAll((boxes) =>
    boxes.map((box) => {
      const text = (selector: string) => box.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim();
      const readers = [...box.querySelectorAll('[data-reader]')].map((r) => [
        r.querySelector('[data-reader-name]')!.textContent!.replace(/\s+/g, ' ').trim(),
        r.querySelector('[data-reader-text]')!.textContent!.replace(/\s+/g, ' ').trim(),
      ]);
      const result: Record<string, unknown> = {};
      const situation = text(':scope > [data-reading-situation]');
      const own = text(':scope > [data-reading-text]');
      // Closing comments (D-094): one or more paragraphs, joined with a space.
      const after = [...box.querySelectorAll(':scope > [data-reading-after]')]
        .map((p) => p.textContent!.replace(/\s+/g, ' ').trim())
        .join(' ');
      if (situation) result.situation = situation;
      if (own) result.text = own;
      if (readers.length) result.readers = readers;
      if (after) result.after = after;
      return result;
    }),
  ) as Promise<ReadingBox[]>;
};

/** 320 px and 400 % zoom: no sideways scrolling, controls at least 24 × 24 px (KS 2.5.8). */
export const expectNarrowOk = async (page: Page, paths: string[]) => {
  for (const width of [320, 1280 / 4]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of paths) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
      const small = await page.evaluate(() =>
        [...document.querySelectorAll('main a, main button, main summary, main input:not([type="radio"]):not([type="checkbox"]), main textarea, main label')]
          .map((el) => el.getBoundingClientRect())
          .filter((r) => r.width > 0 && (r.width < 24 || r.height < 24)).length,
      );
      expect(small, path).toBe(0);
    }
  }
};

/** Back link, link to the other version, rating link on both pages, first under „Co dalej z …?” (D-040, D-042, D-060, D-105). */
export const expectDemoLinks = async (page: Page, date: number, id: string, candidate: 'kandydata' | 'kandydatkę') => {
  const slug = String(date).padStart(2, '0');
  const test = `/demo/${slug}/${id}`;
  const fixed = `${test}-fixed`;
  await page.goto(test);
  await expect(page.getByRole('link', { name: `Wróć do randki ${date}`, exact: true })).toHaveAttribute('href', `/dates/${slug}#test-${id}`);
  await expect(page.getByRole('link', { name: 'Zobacz wersję poprawioną' })).toHaveAttribute('href', fixed);
  await expect(page.getByRole('link', { name: `Wróć do randki i oceń ${candidate}` })).toHaveAttribute('href', `/dates/${slug}#werdykt-${id}`);
  // D-060: the rating link first, „Zobacz wersję poprawioną” below it, at the very end.
  const lastTwo = await page.evaluate(() => [...document.querySelectorAll('main a')].slice(-2).map((a) => a.textContent?.trim()));
  expect(lastTwo).toEqual([`Wróć do randki i oceń ${candidate}`, 'Zobacz wersję poprawioną']);
  await page.goto(fixed);
  await expect(page.getByRole('link', { name: `Wróć do randki ${date}`, exact: true })).toHaveAttribute('href', `/dates/${slug}#test-${id}`);
  await expect(page.getByRole('link', { name: 'Zobacz wersję do testu' })).toHaveAttribute('href', test);
  // D-105: the corrected version has the rating link too, to the same group.
  await expect(page.getByRole('link', { name: `Wróć do randki i oceń ${candidate}` })).toHaveAttribute('href', `/dates/${slug}#werdykt-${id}`);
  const lastTwoFixed = await page.evaluate(() => [...document.querySelectorAll('main a')].slice(-2).map((a) => a.textContent?.trim()));
  expect(lastTwoFixed).toEqual([`Wróć do randki i oceń ${candidate}`, 'Zobacz wersję do testu']);
};

/**
 * Pixels that differ between two PNG screenshots, compared in the browser (canvas). A pixel counts
 * when a colour channel differs by more than `tolerance` (0–255): anti-aliasing noise between two
 * renders stays under it, a moved line, another colour or a missing element does not.
 */
const differingPixels = (page: Page, a: Buffer, b: Buffer, tolerance = 48) =>
  page.evaluate(
    async ([a64, b64, tol]) => {
      const load = async (b64: string) => createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
      const [ia, ib] = await Promise.all([load(a64), load(b64)]);
      if (ia.width !== ib.width || ia.height !== ib.height) return Number.POSITIVE_INFINITY;
      const pixels = (img: ImageBitmap) => {
        const canvas = new OffscreenCanvas(img.width, img.height);
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0);
        return ctx.getImageData(0, 0, img.width, img.height).data;
      };
      const [pa, pb] = [pixels(ia), pixels(ib)];
      let count = 0;
      for (let i = 0; i < pa.length; i += 4) {
        if (Math.abs(pa[i] - pb[i]) > tol || Math.abs(pa[i + 1] - pb[i + 1]) > tol || Math.abs(pa[i + 2] - pb[i + 2]) > tol) count++;
      }
      return count;
    },
    [a.toString('base64'), b.toString('base64'), tolerance] as const,
  );

/**
 * Date 4 (scenario 3.2): both versions of a test look the same on screen. Compares screenshots of
 * the demo itself ([data-demo-04]: the form and its status region; the frame around it differs by
 * design), in light and dark mode. `act` runs on both pages before the screenshot (e.g. a failed
 * save in 4E), so messages must look the same too. Focus and the mouse are moved away first.
 */
export const expectSameLook = async (page: Page, test: string, fixed: string, act?: (page: Page) => Promise<void>) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    const shots: Buffer[] = [];
    for (const path of [test, fixed]) {
      await page.goto(path);
      if (act) await act(page);
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
      await page.mouse.move(0, 0);
      shots.push(await page.locator('[data-demo-04]').screenshot({ animations: 'disabled', caret: 'hide' }));
    }
    expect(await differingPixels(page, shots[0], shots[1]), `${test} and ${fixed} look different (${colorScheme})`).toBe(0);
  }
};
