/**
 * Dates summary /summary (D-107, D-108, D-109; texts: docs/pages/summary.md).
 * - „Co na to swatka Ally?”: every state (general, none, few, high, medium, low), every direction,
 *   the 6A rule, plural forms, after clearing, without storage, without JavaScript, hidden in print.
 * - „Twoje werdykty”: tables, Ally's verdict only after a rating, counter, clearing with a dialog.
 * - „Checklista do audytu”: labels, descriptions, stable ids, saving, other tabs, clearing.
 * - Ways in: home page, header, „Twoja kolej”, date 9 navigation.
 */
import { test, expect, type Page } from '@playwright/test';
import { allySaysTexts, ALLY_SAYS_THRESHOLDS, checklistPoint } from '../src/data/summaryTexts';

const VERDICTS_KEY = 'form-blind-date:v2:verdicts';
const CHECKLIST_KEY = 'form-blind-date:v2:checklist';
const SEVERITY = ['red', 'yellow', 'talk', 'green'] as const;
type Flag = (typeof SEVERITY)[number];

interface Slot {
  date: string;
  link: string;
  /** Ally's flags per platform */
  flags: Flag[];
}

const allySaysBox = (page: Page) => page.locator('[data-ally-says]');
const allySaysLines = (page: Page) => allySaysBox(page).locator('p');

/** All rows of the tables, with Ally's flags (read from the page). */
const slots = async (page: Page): Promise<Slot[]> => {
  await page.goto('/summary');
  return page.$$eval('[data-slot]', (rows) =>
    rows.map((row) => {
      const r = row as HTMLElement;
      const answers = JSON.parse(r.dataset.answers!) as Record<string, { flag: string }>;
      return { date: r.dataset.date!, link: r.dataset.link!, flags: Object.values(answers).map((a) => a.flag) } as Slot;
    }),
  );
};

const single = (s: Slot) => new Set(s.flags).size === 1;
const agreeing = (s: Slot): Flag => s.flags[0];
/** More serious than Ally's most serious flag, if there is one. */
const stricter = (s: Slot): Flag | undefined => {
  const most = Math.min(...s.flags.map((f) => SEVERITY.indexOf(f)));
  return most > 0 ? SEVERITY[0] : undefined;
};
/** Lighter than every Ally flag, if there is one. */
const lenient = (s: Slot): Flag | undefined => {
  const least = Math.max(...s.flags.map((f) => SEVERITY.indexOf(f)));
  return least < 3 ? SEVERITY[3] : undefined;
};

/** Saves verdicts and reloads /summary. */
const seed = async (page: Page, verdicts: { slot: Slot; flag: Flag }[]) => {
  const records = verdicts.map(({ slot, flag }) => ({
    date: slot.date,
    scene: slot.link.slice(0, 2).toUpperCase(),
    link: slot.link,
    flag,
    savedAt: new Date().toISOString(),
  }));
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [VERDICTS_KEY, JSON.stringify(records)] as const);
  await page.reload();
};

/** Picks `count` slots (single Ally flag, not 6A) that can take `pick`, and returns the verdicts. */
const take = (pool: Slot[], count: number, pick: (s: Slot) => Flag | undefined) => {
  const chosen: { slot: Slot; flag: Flag }[] = [];
  for (const slot of [...pool]) {
    if (chosen.length === count) break;
    const flag = pick(slot);
    if (!flag || !single(slot) || slot.link === '6a') continue;
    chosen.push({ slot, flag });
    pool.splice(pool.indexOf(slot), 1);
  }
  expect(chosen).toHaveLength(count);
  return chosen;
};

test.describe('Co na to swatka Ally? (D-109)', () => {
  test('no verdicts: the „none” line and „Zacznij od pierwszej randki”', async ({ page }) => {
    await page.goto('/summary');
    await expect(allySaysBox(page)).toHaveAttribute('data-state', 'none');
    await expect(allySaysLines(page)).toHaveText([`Ally: ${allySaysTexts.none}`]);
    await expect(allySaysLines(page).first().locator('strong')).toHaveText('Ally:');
    const start = page.getByRole('link', { name: 'Zacznij od pierwszej randki' });
    await expect(start).toBeVisible();
    await expect(start).toHaveAttribute('href', '/dates/01');
    await expect(page.getByRole('link', { name: 'Zobacz różnice w werdyktach' })).toBeHidden();
  });

  test('fewer than 5 ratings: „Po 1 ocenie”, „Po 4 ocenach”', async ({ page }) => {
    const pool = await slots(page);
    await seed(page, take(pool, 1, agreeing));
    await expect(allySaysBox(page)).toHaveAttribute('data-state', 'few');
    await expect(allySaysLines(page)).toHaveText([`Ally: ${allySaysTexts.few(1)}`]);
    expect(allySaysTexts.few(1)).toMatch(/^Po 1 ocenie nawet/);
    await seed(page, take(pool, ALLY_SAYS_THRESHOLDS.minRated - 1, lenient));
    await expect(allySaysLines(page)).toHaveText([`Ally: ${allySaysTexts.few(4)}`]);
    expect(allySaysTexts.few(4)).toMatch(/^Po 4 ocenach nawet/);
    await expect(page.getByRole('link', { name: 'Zacznij od pierwszej randki' })).toBeHidden();
  });

  test('high agreement: no direction line, remaining tests, closing line, no differences link', async ({ page }) => {
    const pool = await slots(page);
    const total = pool.length;
    await seed(page, take(pool, 10, agreeing));
    await expect(allySaysBox(page)).toHaveAttribute('data-state', 'high');
    await expect(allySaysLines(page)).toHaveText([
      `Ally: ${allySaysTexts.high(10, 10)}`,
      `Ally: ${allySaysTexts.remaining(total - 10)}`,
      `Ally: ${allySaysTexts.closing}`,
    ]);
    await expect(page.getByRole('link', { name: 'Zobacz różnice w werdyktach' })).toBeHidden();
  });

  test('high agreement with a difference: still no direction line, but the differences link', async ({ page }) => {
    const pool = await slots(page);
    await seed(page, [...take(pool, 8, agreeing), ...take(pool, 1, stricter)]);
    await expect(allySaysBox(page)).toHaveAttribute('data-state', 'high');
    await expect(allySaysLines(page)).toHaveCount(3);
    const link = page.getByRole('link', { name: 'Zobacz różnice w werdyktach' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '#twoje-werdykty');
  });

  test('medium agreement, stricter', async ({ page }) => {
    const pool = await slots(page);
    await seed(page, [...take(pool, 6, agreeing), ...take(pool, 4, stricter)]);
    await expect(allySaysBox(page)).toHaveAttribute('data-state', 'medium');
    await expect(allySaysBox(page)).toHaveAttribute('data-direction', 'stricter');
    await expect(allySaysLines(page).nth(0)).toHaveText(`Ally: ${allySaysTexts.medium(6, 10)}`);
    await expect(allySaysLines(page).nth(1)).toHaveText(`Ally: ${allySaysTexts.stricter}`);
    await expect(page.getByRole('link', { name: 'Zobacz różnice w werdyktach' })).toBeVisible();
  });

  test('low agreement, lenient', async ({ page }) => {
    const pool = await slots(page);
    await seed(page, [...take(pool, 2, agreeing), ...take(pool, 4, lenient)]);
    await expect(allySaysBox(page)).toHaveAttribute('data-state', 'low');
    await expect(allySaysBox(page)).toHaveAttribute('data-direction', 'lenient');
    await expect(allySaysLines(page).nth(0)).toHaveText(`Ally: ${allySaysTexts.low(2, 6)}`);
    await expect(allySaysLines(page).nth(1)).toHaveText(`Ally: ${allySaysTexts.lenient}`);
  });

  test('both directions: „raz tak, raz tak” below the 65% threshold', async ({ page }) => {
    const pool = await slots(page);
    // 3 stricter, 2 lenient: 60% < 65%.
    await seed(page, [...take(pool, 5, agreeing), ...take(pool, 3, stricter), ...take(pool, 2, lenient)]);
    await expect(allySaysBox(page)).toHaveAttribute('data-state', 'medium');
    await expect(allySaysBox(page)).toHaveAttribute('data-direction', 'mixed');
    await expect(allySaysLines(page).nth(1)).toHaveText(`Ally: ${allySaysTexts.mixed}`);
  });

  test('direction from 65%: 1 stricter of 2 differences is not enough, 2 of 3 (67%) is', async ({ page }) => {
    expect(ALLY_SAYS_THRESHOLDS.direction).toBe(0.65);
    const pool = await slots(page);
    const base = take(pool, 5, agreeing);
    const s = take(pool, 2, stricter);
    const l = take(pool, 1, lenient);
    await seed(page, [...base, ...s.slice(0, 1), ...l]);
    await expect(allySaysBox(page)).toHaveAttribute('data-direction', 'mixed');
    await seed(page, [...base, ...s, ...l]);
    await expect(allySaysBox(page)).toHaveAttribute('data-direction', 'stricter');
  });

  test('6A: agrees with at least one platform; direction against Ally’s most serious flag', async ({ page }) => {
    const pool = await slots(page);
    const slot6a = pool.find((s) => s.link === '6a')!;
    expect(new Set(slot6a.flags)).toEqual(new Set(['red', 'yellow']));
    const others = take(pool, 4, agreeing);

    await seed(page, [...others, { slot: slot6a, flag: 'yellow' }]);
    const row = page.locator('[data-slot][data-link="6a"]');
    await expect(row.locator('[data-match]')).toHaveText('Zgadza się dla: macOS i Android');
    await expect(row.locator('[data-ally] .block')).toHaveText(['Windows: 🚩 Czerwona flaga', 'macOS i Android: 🟡 Żółta flaga']);
    await expect(allySaysBox(page)).toHaveAttribute('data-state', 'high');
    await expect(allySaysLines(page).first()).toHaveText(`Ally: ${allySaysTexts.high(5, 5)}`);

    await seed(page, [...others, { slot: slot6a, flag: 'red' }]);
    await expect(row.locator('[data-match]')).toHaveText('Zgadza się dla: Windows');

    // Lighter than both of Ally's flags = lenient. Against the most serious one (red).
    const more = take(pool, 4, stricter);
    await seed(page, [...others.slice(0, 3), ...more.slice(0, 1), { slot: slot6a, flag: 'talk' }]);
    await expect(row.locator('[data-match]')).toHaveText('Różni się');
    await expect(allySaysBox(page)).toHaveAttribute('data-direction', 'mixed');
  });

  test('plural forms of the remaining tests', () => {
    expect(allySaysTexts.remaining(1)).toMatch(/^Został Ci jeszcze 1 test\. /);
    for (const n of [2, 3, 4, 22, 24, 32, 44]) expect(allySaysTexts.remaining(n)).toMatch(new RegExp(`^Zostały Ci jeszcze ${n} testy\\. `));
    for (const n of [5, 11, 12, 13, 14, 21, 25, 31, 45]) expect(allySaysTexts.remaining(n)).toMatch(new RegExp(`^Zostało Ci jeszcze ${n} testów\\. `));
  });

  test('all tests rated: no remaining line', async ({ page }) => {
    const pool = await slots(page);
    await seed(page, pool.map((slot) => ({ slot, flag: agreeing(slot) })));
    await expect(allySaysLines(page)).toHaveText([`Ally: ${allySaysTexts.high(pool.length, pool.length)}`, `Ally: ${allySaysTexts.closing}`]);
    await expect(page.locator('[data-counter]')).toHaveText(`Oceniono ${pool.length} z ${pool.length} testów.`);
  });

  test('after clearing: back to „none” quietly; only the clear message is announced', async ({ page }) => {
    const pool = await slots(page);
    await seed(page, take(pool, 6, agreeing));
    await page.getByRole('button', { name: 'Wyczyść wszystkie moje werdykty' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Wyczyść wszystko' }).click();
    await expect(allySaysBox(page)).toHaveAttribute('data-state', 'none');
    await expect(allySaysLines(page)).toHaveText([`Ally: ${allySaysTexts.none}`]);
    // Ally's lines are not a live region.
    await expect(allySaysBox(page)).not.toHaveAttribute('role', /.*/);
    await expect(allySaysBox(page)).not.toHaveAttribute('aria-live', /.*/);
    expect(await allySaysBox(page).evaluate((el) => Boolean(el.closest('[role="status"], [aria-live], [role="log"]')))).toBe(false);
    await expect(page.locator('[data-clear-verdicts-status]')).toHaveText('Wyczyszczono wszystkie Twoje werdykty.');
  });

  test('without JavaScript: the general line', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/summary');
    await expect(allySaysLines(page)).toHaveText([`Ally: ${allySaysTexts.general}`]);
    await context.close();
  });

  test('hidden in print, with the verdict tables; the checklist prints', async ({ page }) => {
    await page.goto('/summary');
    await page.emulateMedia({ media: 'print' });
    await expect(page.getByRole('heading', { name: 'Co na to swatka Ally?' })).toBeHidden();
    await expect(page.getByRole('heading', { name: 'Twoje werdykty' })).toBeHidden();
    await expect(page.getByRole('heading', { name: 'Checklista do audytu' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: 'Bilans randek' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Wyczyść checklistę' })).toBeHidden();
  });
});

test.describe('blocked storage', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      const blocked = () => {
        throw new DOMException('blocked', 'SecurityError');
      };
      Storage.prototype.getItem = blocked;
      Storage.prototype.setItem = blocked;
    });
  });

  test('one common message, the general line, ticks still work, no errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/summary');
    await expect(page.locator('[data-storage-notice]')).toHaveText(
      'Ta przeglądarka nie pozwala zapisywać danych, więc bilans nie widzi Twoich werdyktów z innych stron. Checklistę możesz odhaczać dalej, ale po zamknięciu strony zaznaczenia znikną.',
    );
    await expect(allySaysLines(page)).toHaveText([`Ally: ${allySaysTexts.general}`]);
    const box = page.locator('#check-06-mouse');
    await box.check();
    await expect(box).toBeChecked();
    await page.getByRole('button', { name: 'Wyczyść checklistę' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Wyczyść wszystko' }).click();
    await expect(box).not.toBeChecked();
    expect(errors).toEqual([]);
  });
});

test.describe('Twoje werdykty (D-107 (2))', () => {
  test('a table per date: caption, named scroll region, row headers linking to the test card', async ({ page }) => {
    const pool = await slots(page);
    expect(pool).toHaveLength(50);
    await expect(page.locator('[data-counter]')).toHaveText('Oceniono 0 z 50 testów.');
    await expect(page.locator('table caption')).toHaveText(Array.from({ length: 9 }, (_, i) => `Werdykty z randki ${i + 1}`));
    const region = page.getByRole('region', { name: 'Werdykty z randki 6' });
    await expect(region).toHaveAttribute('tabindex', '0');
    await expect(page.getByRole('heading', { level: 3, name: 'Randka 6: Wychodzi z restauracji w połowie zdania' })).toBeVisible();
    const header = region.getByRole('rowheader').first();
    await expect(header.getByRole('link')).toHaveText('Test 6A: Dokąd jedziemy?');
    await expect(header.getByRole('link')).toHaveAttribute('href', '/dates/06#test-6a');
    await expect(page.getByRole('rowheader', { name: 'Test 7A, etap 2: Megafon' })).toBeVisible();
  });

  test('Ally’s verdict only after a rating; flag emoji hidden, flag name as text', async ({ page }) => {
    const pool = await slots(page);
    const row = page.locator('[data-slot][data-link="6b"]');
    await expect(row.locator('[data-yours]')).toHaveText('Brak werdyktu');
    await expect(row.locator('[data-ally]')).toHaveText('Pokaże się po Twojej ocenie');
    await expect(row.locator('[data-match]')).toHaveText('Brak werdyktu');
    const slot = pool.find((s) => s.link === '6b')!;
    await seed(page, [{ slot, flag: 'red' }]);
    await expect(row.locator('[data-yours]')).toHaveText('🚩 Czerwona flaga');
    await expect(row.locator('[data-yours] [aria-hidden="true"]')).toHaveText('🚩');
    await expect(row.locator('[data-ally]')).toHaveText('🟡 Żółta flaga');
    await expect(row.locator('[data-match]')).toHaveText('Różni się');
    await expect(page.locator('[data-counter]')).toHaveText('Oceniono 1 z 50 testów.');
  });

  test('a verdict from a date page shows up; another tab updates it', async ({ page, context }) => {
    await page.goto('/dates/06');
    await page.locator('#test-6b input[value="yellow"]').check();
    const summary = await context.newPage();
    await summary.goto('/summary');
    const row = summary.locator('[data-slot][data-link="6b"]');
    await expect(row.locator('[data-match]')).toHaveText('Zgadza się');
    await page.locator('#test-6b input[value="green"]').check();
    await expect(row.locator('[data-match]')).toHaveText('Różni się');
  });

  test('clear: dialog with focus on „Anuluj”; cancel keeps; confirm clears; focus back on the button', async ({ page }) => {
    const pool = await slots(page);
    await seed(page, take(pool, 2, agreeing));
    const button = page.getByRole('button', { name: 'Wyczyść wszystkie moje werdykty' });
    await button.click();
    const dialog = page.getByRole('dialog', { name: 'Usunąć werdykty ze wszystkich randek? Tego nie da się cofnąć.' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Anuluj' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
    await expect(page.locator('[data-counter]')).toHaveText('Oceniono 2 z 50 testów.');

    await button.click();
    await dialog.getByRole('button', { name: 'Anuluj' }).click();
    await expect(button).toBeFocused();
    await expect(page.locator('[data-counter]')).toHaveText('Oceniono 2 z 50 testów.');

    await button.click();
    await dialog.getByRole('button', { name: 'Wyczyść wszystko' }).click();
    await expect(button).toBeFocused();
    await expect(page.locator('[data-counter]')).toHaveText('Oceniono 0 z 50 testów.');
    const status = page.locator('[data-clear-verdicts-status]');
    await expect(status).toHaveAttribute('role', 'status');
    await expect(status).toHaveAttribute('aria-atomic', 'true');
    await expect(status).toHaveText('Wyczyszczono wszystkie Twoje werdykty.');
    expect(await page.evaluate((k) => localStorage.getItem(k), VERDICTS_KEY)).toBeNull();
  });

  test('320 px: the page does not scroll sideways', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/summary');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});

test.describe('Checklista do audytu (D-107 (3))', () => {
  test('label = bold start, rest = description, substeps as a list, term tips as plain text', async ({ page }) => {
    await page.goto('/summary');
    await expect(page.getByRole('heading', { level: 3, name: 'Podczas wprowadzania danych (randka 6)' })).toBeVisible();
    const keyboard = page.getByRole('checkbox', { name: 'Klawiatura: każdy element formularza', exact: true });
    await expect(keyboard).toHaveAttribute('value', '06-keyboard');
    await expect(keyboard).not.toHaveAttribute('aria-describedby', /.*/);
    await expect(page.locator('#check-06-keyboard').locator('xpath=ancestor::li[1]').locator('ul li')).toHaveCount(4);

    const mouse = page.getByRole('checkbox', { name: 'Mysz', exact: true });
    await expect(mouse).toHaveAccessibleDescription(
      'kliknij w pole i pisz, zaznacz pole wyboru, zmień wartość listy. Nic poza samą kontrolką nie może się zmienić.',
    );
    const scanner = page.locator('#check-04-scanner');
    await expect(scanner).toHaveAccessibleName('Skaner dostępności');
    await expect(page.locator('label:has(#check-04-scanner) button')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 4, name: 'Z życia audytora' })).toHaveCount(4);
    expect(checklistPoint('**Sprawdź, czy komunikat mówi, JAK poprawić błąd,** a nie').label).toBe('Sprawdź, czy komunikat mówi, JAK poprawić błąd');
  });

  test('ticks are saved by id, survive a reload and reach another tab', async ({ page, context }) => {
    await page.goto('/summary');
    await page.locator('#check-06-mouse').check();
    await page.locator('#check-09-exception').check();
    expect(JSON.parse((await page.evaluate((k) => localStorage.getItem(k), CHECKLIST_KEY))!)).toEqual(['06-mouse', '09-exception']);
    const other = await context.newPage();
    await other.goto('/summary');
    await expect(other.locator('#check-06-mouse')).toBeChecked();
    await page.locator('#check-06-mouse').uncheck();
    await expect(other.locator('#check-06-mouse')).not.toBeChecked();
    await page.reload();
    await expect(page.locator('#check-09-exception')).toBeChecked();
  });

  test('clear: dialog, focus back, message, nothing ticked; print shows ticked boxes', async ({ page }) => {
    await page.goto('/summary');
    const box = page.locator('#check-01-groups');
    await box.check();
    await page.emulateMedia({ media: 'print' });
    await expect(box).toBeVisible();
    await expect(box).toBeChecked();
    await page.emulateMedia({ media: 'screen' });
    const button = page.getByRole('button', { name: 'Wyczyść checklistę' });
    await button.click();
    const dialog = page.getByRole('dialog', { name: 'Usunąć wszystkie zaznaczenia z checklisty? Tego nie da się cofnąć.' });
    await dialog.getByRole('button', { name: 'Wyczyść wszystko' }).click();
    await expect(button).toBeFocused();
    await expect(box).not.toBeChecked();
    await expect(page.locator('[data-clear-checklist-status]')).toHaveText('Wyczyszczono checklistę.');
  });
});

test.describe('ways in (D-107 (6))', () => {
  test('home page buttons and header link', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Zacznij od pierwszej randki' })).toHaveAttribute('href', '/dates/01');
    await expect(page.getByRole('link', { name: 'Przejdź do bilansu randek' })).toHaveAttribute('href', '/summary');
    await expect(page.getByRole('navigation', { name: 'Główna' }).getByRole('link', { name: 'Bilans randek' })).toHaveAttribute('href', '/summary');
    await page.goto('/summary');
    await expect(page.getByRole('navigation', { name: 'Główna' }).getByRole('link', { name: 'Bilans randek' })).toHaveAttribute('aria-current', 'page');
  });

  test('„Bilans randek” in the navigation between dates on every date, not in „Twoja kolej” (PO 2026-12-10)', async ({ page }) => {
    for (let n = 1; n <= 9; n++) {
      await page.goto(`/dates/0${n}`);
      const nav = page.getByRole('navigation', { name: 'Poprzednia i następna randka' });
      const link = nav.getByRole('link', { name: 'Bilans randek', exact: true });
      await expect(link).toHaveAttribute('href', '/summary');
      expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await expect(page.locator('[data-your-turn] a[href="/summary"]')).toHaveCount(0);
      await expect(page.locator('[data-your-turn]').getByRole('button', { name: 'Wyczyść moje werdykty z tej randki' })).toBeVisible();
    }
  });

  test('date 9: card „Na koniec: Bilans randek” instead of the next date, plus the bottom link: two summary links on purpose', async ({ page }) => {
    await page.goto('/dates/09');
    const nav = page.getByRole('navigation', { name: 'Poprzednia i następna randka' });
    const links = nav.locator('a[href="/summary"]');
    await expect(links).toHaveCount(2);
    for (const link of await links.all()) await expect(link).toHaveAccessibleName(/Bilans randek/);
    await expect(nav.getByRole('link', { name: 'Na koniec Bilans randek' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Bilans randek', exact: true })).toBeVisible();
    await expect(nav).not.toContainText('Następna randka');
    await expect(nav).not.toContainText('W przygotowaniu');
  });

  test('dates 1–8: only the bottom link to the summary, no „Na koniec” card', async ({ page }) => {
    for (let n = 1; n <= 8; n++) {
      await page.goto(`/dates/0${n}`);
      const nav = page.getByRole('navigation', { name: 'Poprzednia i następna randka' });
      await expect(nav.locator('a[href="/summary"]')).toHaveCount(1);
      await expect(nav).not.toContainText('Na koniec');
    }
  });

  test('320 px: the navigation links fit, no sideways scrolling; hidden in print', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/dates/09');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.emulateMedia({ media: 'print' });
    await expect(page.getByRole('navigation', { name: 'Poprzednia i następna randka' })).toBeHidden();
  });
});
