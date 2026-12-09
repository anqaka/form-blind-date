/**
 * Test 7A „Co ugotujemy?”, four stages (docs/scenarios/date-07.md, 3.2 and section 5; D-050, D-060, D-087).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';
import { mainHtml, expectFrame, expectNarrowOk, readingBoxes, stepsText } from './helpers/demo';
import { recipeCount, recipes, resultsMessage, megaphoneMessage } from '../src/data/demos/07-recipes';

const S1 = '/demo/07/7a-1';
const S2 = '/demo/07/7a-2';
const S3 = '/demo/07/7a-3';
const FIXED = '/demo/07/7a-fixed';
const TITLE = 'Test 7A: Co ugotujemy?';
const SITE = 'Randka w ciemno z formularzem';

const PAGES = [
  [S1, `${TITLE} · Wersja do testu: Etap 1, Milczy · ${SITE}`, 'Test 7A, Etap 1', 'Etap 1 z 4: Milczy', 'Pani Wyszukiwarka szuka w milczeniu.'],
  [S2, `${TITLE} · Wersja do testu: Etap 2, Megafon · ${SITE}`, 'Test 7A, Etap 2', 'Etap 2 z 4: Megafon', 'Po prośbie, żeby mówiła, co się dzieje.'],
  [S3, `${TITLE} · Wersja do testu: Etap 3, Roztargniona · ${SITE}`, 'Test 7A, Etap 3', 'Etap 3 z 4: Roztargniona', 'Po prośbie, żeby się uspokoiła.'],
  [FIXED, `${TITLE} · Wersja poprawiona · ${SITE}`, 'Test 7A, Etap 4', 'Etap 4 z 4: Idealnie', 'Za czwartym razem: czeka, aż skończysz.'],
] as const;

const field = (page: Page) => page.getByRole('searchbox', { name: 'Szukaj przepisu' });
const visibleRecipes = (page: Page) => page.locator('[data-recipes] li:visible');
/** Every live region inside the demo. */
const liveRegions = (page: Page) => page.locator('[data-demo-07-recipes] :is([role="status"], [role="alert"], [aria-live])');

test('4.1, 4.2: 30 recipes, 4 with „pomidor”, 11 with „p”; Polish plural forms', () => {
  expect(recipes).toHaveLength(30);
  expect(megaphoneMessage('p')).toBe('11 przepisów');
  expect(megaphoneMessage('pomidor')).toBe('4 przepisy');
  expect(megaphoneMessage('xyz')).toBe('0 przepisów');
  expect([1, 2, 4, 5, 12, 14, 21, 22, 24, 25, 112, 122].map(recipeCount)).toEqual([
    '1 przepis', '2 przepisy', '4 przepisy', '5 przepisów', '12 przepisów', '14 przepisów', '21 przepisów',
    '22 przepisy', '24 przepisy', '25 przepisów', '112 przepisów', '122 przepisy',
  ]);
  expect(resultsMessage('Pomidor')).toBe('Znaleźliśmy 4 przepisy');
  expect(resultsMessage('xyz')).toBe('Nie mamy przepisu na: xyz');
  expect(resultsMessage('  ')).toBe('Pokazujemy wszystkie przepisy (30)');
  expect(resultsMessage('szakszuka')).toBe('Znaleźliśmy 1 przepis');
});

for (const [path, title, breadcrumb, stageLine, context] of PAGES) {
  test(`${path}: frame, stage line, context, the list filters at once in every stage`, async ({ page }) => {
    await expectFrame(page, path, title, 'Co ugotujemy?', 'Randka 7');
    await expect(page.locator('nav [aria-current="page"]')).toHaveText(breadcrumb);
    await expect(page.locator('[data-demo-stage]')).toHaveText(stageLine);
    await expect(page.getByText(context, { exact: true })).toBeVisible();
    await expect(visibleRecipes(page)).toHaveCount(30);
    await expect(field(page)).toHaveAccessibleDescription('Lista dostępnych przepisów wyświetla się poniżej pola.');
    await field(page).pressSequentially('pomidor');
    await expect(visibleRecipes(page)).toHaveText(['Zupa pomidorowa', 'Makaron z pomidorami i bazylią', 'Sałatka z pomidorów i mozzarelli', 'Pomidory faszerowane kaszą']);
    await field(page).fill('XYZ');
    await expect(visibleRecipes(page)).toHaveCount(0);
    await field(page).fill('');
    await expect(visibleRecipes(page)).toHaveCount(30);
    await expect(field(page)).toBeFocused();
  });
}

test('stage 1 „Milczy”: no live region at all, nothing shown or said', async ({ page }) => {
  await page.goto(S1);
  await expect(liveRegions(page)).toHaveCount(0);
  await field(page).pressSequentially('pomidor');
  await page.waitForTimeout(1500);
  await expect(liveRegions(page)).toHaveCount(0);
  await expect(page.locator('[data-results-message]')).toHaveCount(0);
});

test('stage 2 „Megafon”: an assertive region from page load around the count and the whole list; the count at every character, without a pause', async ({ page }) => {
  await page.goto(S2);
  const live = page.locator('[data-results-region]');
  await expect(live).toHaveAttribute('aria-live', 'assertive');
  await expect(live).toHaveAttribute('aria-atomic', 'true');
  await expect(live.locator('[data-recipes]')).toHaveCount(1);
  await expect(live.locator('[data-results-message]')).toHaveCount(1);
  const region = live;
  const count = page.locator('[data-results-message]');
  await expect(region).toHaveAttribute('aria-live', 'assertive');
  await expect(region).toHaveAttribute('aria-atomic', 'true');
  await expect(region).not.toHaveAttribute('aria-relevant');
  await expect(count).toBeEmpty();
  await expect(liveRegions(page)).toHaveCount(1);
  // Each character changes the text at once (well under the 1 s pause).
  await field(page).press('p');
  await expect(count).toHaveText('11 przepisów', { timeout: 300 });
  await expect(visibleRecipes(page)).toHaveCount(11);
  await field(page).press('o');
  await expect(count).toHaveText('4 przepisy', { timeout: 300 });
  // The same count is written again at the next character.
  const writes = await page.evaluate(() => {
    const el = document.querySelector('[data-results-message]')!;
    let count = 0;
    new MutationObserver(() => count++).observe(el, { childList: true, characterData: true, subtree: true });
    (window as unknown as { writes: () => number }).writes = () => count;
    return count;
  });
  expect(writes).toBe(0);
  await field(page).press('m');
  await expect.poll(() => page.evaluate(() => (window as unknown as { writes: () => number }).writes())).toBeGreaterThan(0);
  await expect(count).toHaveText('4 przepisy');
});

test('stage 3 „Roztargniona”: no region on page load; after the pause a new status element, replaced at every message', async ({ page }) => {
  await page.goto(S3);
  await expect(liveRegions(page)).toHaveCount(0);
  await field(page).pressSequentially('pomidor');
  await expect(liveRegions(page)).toHaveCount(0);
  const message = page.locator('[data-results-message]');
  await expect(message).toHaveText('Znaleźliśmy 4 przepisy', { timeout: 3000 });
  await expect(message).toHaveAttribute('role', 'status');
  await expect(message).toHaveAttribute('aria-atomic', 'true');
  await message.evaluate((el) => (el.dataset.first = 'yes'));
  await field(page).fill('xyz');
  await expect(message).toHaveText('Nie mamy przepisu na: xyz', { timeout: 3000 });
  // A new element took the old one's place.
  await expect(page.locator('[data-first]')).toHaveCount(0);
  await expect(liveRegions(page)).toHaveCount(1);
});

test('stage 4 „Idealnie” (D-087): a status region from page load; the message after a pause in typing, put in again for the same result', async ({ page }) => {
  await page.goto(FIXED);
  const region = page.locator('[data-results-message]');
  await expect(region).toHaveAttribute('role', 'status');
  await expect(region).toHaveAttribute('aria-atomic', 'true');
  await expect(region).not.toHaveAttribute('aria-relevant');
  await expect(region).toBeEmpty();
  await expect(liveRegions(page)).toHaveCount(1);
  await field(page).pressSequentially('pomidor', { delay: 100 });
  // Still typing a moment ago: nothing yet.
  await expect(region).toBeEmpty();
  await expect(region).toHaveText('Znaleźliśmy 4 przepisy', { timeout: 3000 });
  // The same result again: the region is emptied first, so it is announced again.
  await page.evaluate(() => {
    const el = document.querySelector('[data-results-message]')!;
    (window as unknown as { emptied: boolean }).emptied = false;
    new MutationObserver(() => {
      if (el.textContent === '') (window as unknown as { emptied: boolean }).emptied = true;
    }).observe(el, { childList: true, subtree: true });
  });
  await field(page).press('Backspace');
  await field(page).press('r');
  await expect.poll(() => page.evaluate(() => (window as unknown as { emptied: boolean }).emptied), { timeout: 3000 }).toBe(true);
  await expect(region).toHaveText('Znaleźliśmy 4 przepisy');
  await field(page).fill('xyz');
  await expect(region).toHaveText('Nie mamy przepisu na: xyz', { timeout: 3000 });
  await field(page).fill('');
  await expect(region).toHaveText('Pokazujemy wszystkie przepisy (30)', { timeout: 3000 });
  await expect(field(page)).toBeFocused();
});

test('only one difference: every stage has the same field and list („Zasady dem” 1 and 2)', async ({ page }) => {
  const normalize = (main: HTMLElement) => {
    main.querySelector('[data-mode]')?.removeAttribute('data-mode');
    // Stage 2: the live region around the count and the list goes; its content stays in place.
    const live = main.querySelector('[data-results-region]');
    if (live) live.replaceWith(...live.childNodes);
    main.querySelector('[data-results-message]')?.remove();
    main.querySelector('p.text-lg')?.remove();
    main.querySelector('nav [aria-current="page"]')?.remove();
  };
  const fixed = await mainHtml(page, FIXED, normalize);
  for (const path of [S1, S2, S3]) expect(await mainHtml(page, path, normalize), path).toBe(fixed);
});

test('the same „Co sprawdzić” on every stage', async ({ page }) => {
  const fixed = await stepsText(page, FIXED);
  expect(fixed).toContain('Kontrola komunikatu powtórzonego: wpisz „pomidor”, wymaż ostatnią literę i wpisz ją ponownie.');
  expect(fixed).toContain('Sprawdź, czy jest na stronie od załadowania, czy pojawia się dopiero po wpisaniu tekstu');
  expect(fixed.indexOf('Narzędzia')).toBeLessThan(fixed.indexOf('Mysz'));
  for (const path of [S1, S2, S3]) expect(await stepsText(page, path)).toBe(fixed);
});

test('bottom links in the D-060 order: rating, the next stage, „Zobacz wersję poprawioną” only before stage 3', async ({ page }) => {
  const lastLinks = (n: number) => page.evaluate((n) => [...document.querySelectorAll('main a')].slice(-n).map((a) => a.textContent?.trim()), n);
  await page.goto(S1);
  expect(await lastLinks(3)).toEqual(['Wróć do randki i oceń kandydatkę', 'Poproś, żeby mówiła, co się dzieje', 'Zobacz wersję poprawioną']);
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydatkę' })).toHaveAttribute('href', '/dates/07#werdykt-7a-1');
  await expect(page.getByRole('link', { name: 'Poproś, żeby mówiła, co się dzieje' })).toHaveAttribute('href', S2);
  await page.goto(S2);
  expect(await lastLinks(3)).toEqual(['Wróć do randki i oceń kandydatkę', 'Poproś, żeby się uspokoiła', 'Zobacz wersję poprawioną']);
  await expect(page.getByRole('link', { name: 'Poproś, żeby się uspokoiła' })).toHaveAttribute('href', S3);
  await page.goto(S3);
  expect(await lastLinks(2)).toEqual(['Wróć do randki i oceń kandydatkę', 'Daj jej jeszcze jedną szansę']);
  await expect(page.getByRole('link', { name: 'Daj jej jeszcze jedną szansę' })).toHaveAttribute('href', FIXED);
  await expect(page.locator('[data-demo-next-link] svg path')).toHaveAttribute('d', 'm9 12 2 2 4-4');
  await expect(page.getByRole('link', { name: 'Zobacz wersję poprawioną' })).toHaveCount(0);
  await page.goto(FIXED);
  await expect(page.getByRole('link', { name: 'Zobacz wersję do testu' })).toHaveAttribute('href', S1);
  // D-105: the corrected version rates too, to the card's first group (stage 1).
  expect(await lastLinks(2)).toEqual(['Wróć do randki i oceń kandydatkę', 'Zobacz wersję do testu']);
  await expect(page.getByRole('link', { name: 'Wróć do randki i oceń kandydatkę' })).toHaveAttribute('href', '/dates/07#werdykt-7a-1');
  for (const path of [S1, S2, S3, FIXED]) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Wróć do randki 7', exact: true })).toHaveAttribute('href', '/dates/07#test-7a');
  }
});

test('readings (D-068): each stage only its own boxes, without screen reader names', async ({ page }) => {
  expect(await readingBoxes(page, S1)).toEqual([
    { situation: 'Wpisywanie „pomidor”', text: 'Tylko echo wpisywanych liter. Lista się zmienia, ale nic nie jest ogłaszane.' },
  ]);
  expect(await readingBoxes(page, S2)).toEqual([
    { situation: 'Wpisywanie „pomidor”', text: '„p… 11 przepisów, Zupa pomidorowa… (i dalej wszystkie dostępne przepisy z listy). o… 4 przepisy, Zupa pomidorowa… (i dalej wszystkie dostępne przepisy z listy). m… 4 przepisy, Zupa pomidorowa… (i dalej wszystkie dostępne przepisy z listy).” i tak przy każdej literze. Komunikaty przerywają echo liter.' },
    { situation: 'Wpisanie „xyz”', text: '„x… 0 przepisów… y… 0 przepisów… z… 0 przepisów”' },
  ]);
  expect(await readingBoxes(page, S3)).toEqual([
    { situation: 'Wpisywanie „pomidor”', text: 'Niestabilnie: część czytników odczyta pierwszy komunikat, część nie. Kolejne komunikaty też mogą przepaść.' },
  ]);
  expect(await readingBoxes(page, FIXED)).toEqual([
    { situation: 'Wpisywanie „pomidor”', text: 'Echo liter, a po przerwie w pisaniu: „Znaleźliśmy 4 przepisy”.' },
    { situation: 'Wpisanie „xyz”', text: 'Po przerwie w pisaniu: „Nie mamy przepisu na: xyz”.' },
    { situation: 'Wymazanie wpisu', text: 'Po przerwie w pisaniu: „Pokazujemy wszystkie przepisy (30)”.' },
  ]);
});

test('320 px and 400 %: no sideways scrolling, targets at least 24 px', async ({ page }) => {
  await expectNarrowOk(page, [S1, S2, S3, FIXED]);
});
