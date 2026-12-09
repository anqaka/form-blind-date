/**
 * Test 6A „Dokąd jedziemy?” (docs/scenarios/date-06.md, sections 3 and 4; product.md 6).
 * Run: pnpm test
 */
import { test, expect, type Page } from '@playwright/test';

const TEST = '/demo/06/6a';
const FIXED = '/demo/06/6a-fixed';

const activeElementTag = (page: Page) => page.evaluate(() => document.activeElement?.tagName);

/**
 * Keyboard on a closed list differs per system (the difference behind the 6A verdicts, 4.6–4.7):
 * on Windows the down arrow changes the value at once; on macOS it opens the native list, which
 * headless Chrome cannot draw, so arrow tests run only on Windows and Linux. On a Mac this part is
 * checked by hand (manual checklist, VoiceOver + Chrome).
 */
const arrowChangesValue = process.platform !== 'darwin';

test.describe('frame of both pages', () => {
  for (const [path, version, banner, title] of [
    [TEST, 'test', 'Wersja do testu. Ta strona jest częścią ćwiczenia i może zawierać celowe błędy.', 'Test 6A: Dokąd jedziemy? · Wersja do testu · Randka w ciemno z formularzem'],
    [FIXED, 'fixed', 'Wersja poprawiona. Tak powinno to działać.', 'Test 6A: Dokąd jedziemy? · Wersja poprawiona · Randka w ciemno z formularzem'],
  ] as const) {
    test(`${version}: title, breadcrumbs, h1, back link, banner, information, context`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(title);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');

      const crumbs = page.getByRole('navigation', { name: 'Ścieżka nawigacyjna' });
      await expect(crumbs.getByRole('link', { name: 'Randka 6' })).toHaveAttribute('href', '/dates/06');
      await expect(crumbs.locator('[aria-current="page"]')).toHaveText('Test 6A');

      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Dokąd jedziemy?');
      const back = page.getByRole('link', { name: 'Wróć do randki 6', exact: true });
      await expect(back).toHaveAttribute('href', '/dates/06#test-6a');
      await expect(page.locator('[data-demo-banner]')).toHaveText(banner);
      await expect(page.getByText('Ten formularz niczego nie wysyła. Nie wpisuj prawdziwych danych.')).toBeVisible();
      await expect(page.getByText('Pan Filtr pyta, gdzie chcesz jechać na weekend. Przejrzyj spokojnie wszystkie opcje.')).toBeVisible();

      // Fixed order: breadcrumbs → h1 → back link → banner → information → context → form.
      const order = await page.evaluate(() => {
        const main = document.querySelector('main')!;
        const pick = (el: Element | null) => (el ? [...main.querySelectorAll('*')].indexOf(el) : -1);
        return [
          pick(main.querySelector('nav')),
          pick(main.querySelector('h1')),
          pick(main.querySelector('a[href="/dates/06#test-6a"]')),
          pick(main.querySelector('[data-demo-banner]')),
          pick(main.querySelector('form')),
        ];
      });
      expect(order.every((n, i) => n >= 0 && (i === 0 || n > order[i - 1]))).toBe(true);
    });
  }

  test('bottom link to the other version, after the readings (D-040)', async ({ page }) => {
    await page.goto(TEST);
    const toFixed = page.getByRole('link', { name: 'Zobacz wersję poprawioną' });
    await expect(toFixed).toHaveAttribute('href', FIXED);
    await expect(toFixed.locator('svg path').first()).toHaveAttribute('d', 'm9 12 2 2 4-4');
    // The only link to the corrected version is the last element of the page content.
    await expect(page.locator(`main a[href="${FIXED}"]`)).toHaveCount(1);
    expect(await page.evaluate(() => document.querySelector('[data-demo-readings]')!.compareDocumentPosition(document.querySelector('[data-demo-other-link]')!) & Node.DOCUMENT_POSITION_FOLLOWING)).toBeTruthy();

    await page.goto(FIXED);
    const toTest = page.getByRole('link', { name: 'Zobacz wersję do testu' });
    await expect(toTest).toHaveAttribute('href', TEST);
    await expect(toTest.locator('svg path').first()).toHaveAttribute('d', 'm21 21-4.3-4.3');
  });

  test('the list starts on „Nad morze”, „Nasz plan” shows its 4 suggestions, the status region exists and is empty', async ({ page }) => {
    for (const path of [TEST, FIXED]) {
      await page.goto(path);
      const select = page.getByLabel('Dokąd jedziemy?');
      await expect(select).toHaveValue('morze');
      await expect(select.locator('option')).toHaveText(['Nad morze', 'W góry', 'Na Mazury', 'Do Krakowa', 'Do Pragi']);
      await expect(page.locator('[data-plan] li')).toHaveText(['Spacer po molo', 'Gofry o zachodzie słońca', 'Wejście na latarnię morską', 'Rejs statkiem po zatoce']);
      await expect(page.getByRole('status')).toHaveCount(1);
      await expect(page.getByRole('status')).toBeEmpty();
    }
  });
});

test.describe('test version: the bug (4.2)', () => {
  test('changing the value reloads the page with ?dokad=gory; message before the form; focus not moved', async ({ page }) => {
    await page.goto(TEST);
    const select = page.getByLabel('Dokąd jedziemy?');
    await select.focus();
    await Promise.all([page.waitForURL(/\?dokad=gory$/), select.selectOption('gory')]);

    const booked = page.locator('[data-reload-notice]');
    await expect(booked.getByRole('heading', { level: 2 })).toHaveText('Jedziemy: W góry!');
    // Plain content, not a live region (4.2): nothing may be announced after the reload.
    await expect(booked).not.toHaveAttribute('role');
    await expect(booked).not.toHaveAttribute('aria-live');
    await expect(booked).toContainText('Pan Filtr już zarezerwował pensjonat w Zakopanem.');
    await expect(page.getByLabel('Dokąd jedziemy?')).toHaveValue('gory');
    await expect(page.locator('[data-plan] li')).toHaveText(['Schronisko z widokiem', 'Szlak na Gęsią Szyję', 'Kolacja w karczmie', 'Sauna z widokiem na Tatry']);
    // Right before the form, after the context sentence.
    expect(await page.evaluate(() => document.querySelector('[data-reload-notice]')!.nextElementSibling?.tagName)).toBe('FORM');
    // Focus lands where a normal page load puts it: nothing moved it (the scenario wants exactly that).
    expect(await activeElementTag(page)).toBe('BODY');
  });

  test('Windows: one down arrow on the closed list already reloads the page', async ({ page }) => {
    test.skip(!arrowChangesValue, 'macOS: the arrow opens the native list; checked by hand');
    await page.goto(TEST);
    await page.getByLabel('Dokąd jedziemy?').focus();
    await Promise.all([page.waitForURL(/\?dokad=gory$/), page.keyboard.press('ArrowDown')]);
    expect(await activeElementTag(page)).toBe('BODY');
  });

  test('choosing „Do Pragi” reloads too', async ({ page }) => {
    await page.goto(TEST);
    await Promise.all([page.waitForURL(/\?dokad=praga$/), page.getByLabel('Dokąd jedziemy?').selectOption('praga')]);
    await expect(page.locator('[data-reload-notice] h2')).toHaveText('Jedziemy: Do Pragi!');
    await expect(page.locator('[data-reload-notice]')).toContainText('Pan Filtr już kupił bilety na pociąg do Pragi.');
  });

  test('no message without ?dokad, and an unknown value is ignored', async ({ page }) => {
    await page.goto(TEST);
    await expect(page.locator('[data-reload-notice]')).toBeHidden();
    await page.goto(`${TEST}?dokad=ksiezyc`);
    await expect(page.locator('[data-reload-notice]')).toBeHidden();
    await expect(page.getByLabel('Dokąd jedziemy?')).toHaveValue('morze');
  });
});

test.describe('corrected version (4.3)', () => {
  test('changing the value does nothing else: no reload, no message, focus stays', async ({ page }) => {
    await page.goto(FIXED);
    const select = page.getByLabel('Dokąd jedziemy?');
    await select.focus();
    await select.selectOption('gory');
    await page.waitForTimeout(500);
    expect(new URL(page.url()).search).toBe('');
    await expect(select).toHaveValue('gory');
    await expect(select).toBeFocused();
    await expect(page.locator('[data-plan] li').first()).toHaveText('Spacer po molo');
    await expect(page.getByRole('status')).toBeEmpty();
  });

  test('Windows: the down arrow only changes the value', async ({ page }) => {
    test.skip(!arrowChangesValue, 'macOS: the arrow opens the native list; checked by hand');
    await page.goto(FIXED);
    const select = page.getByLabel('Dokąd jedziemy?');
    await select.focus();
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(500);
    expect(new URL(page.url()).search).toBe('');
    await expect(select).toHaveValue('gory');
    await expect(select).toBeFocused();
  });

  test('„Wybieram, gdzie chcę jechać” updates „Nasz plan” without a reload, announces the choice and the updated plan, keeps focus on the button', async ({ page }) => {
    await page.goto(FIXED);
    await page.getByLabel('Dokąd jedziemy?').selectOption('gory');
    const button = page.getByRole('button', { name: 'Wybieram, gdzie chcę jechać' });
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toHaveText('Jedźmy W góry! Plan zaktualizowany: 4 propozycje poniżej.');
    await expect(page.locator('[data-plan] li')).toHaveText(['Schronisko z widokiem', 'Szlak na Gęsią Szyję', 'Kolacja w karczmie', 'Sauna z widokiem na Tatry']);
    await expect(button).toBeFocused();
    expect(new URL(page.url()).search).toBe('');
  });
});

test('only one difference between the two versions („Zasady dem” 1 and 2)', async ({ page }) => {
  const mainHtml = async (path: string) => {
    await page.goto(path);
    return page.evaluate(() => {
      const main = document.querySelector('main')!.cloneNode(true) as HTMLElement;
      // Allowed differences, every one of them part of the frame or of the bug itself:
      // - the banner, the readings of this version, the link to the other version (frame, product.md 6),
      main.querySelectorAll('[data-demo-banner], [data-demo-readings], [data-demo-other-link], [data-demo-rate-link]').forEach((el) => el.remove());
      // - the message after the reload exists only in the test version (it is what the bug does),
      main.querySelectorAll('[data-reload-notice]').forEach((el) => el.remove());
      // - the „Wybieram, gdzie chcę jechać” button exists only in the corrected version. This is NOT a second
      //   difference: it is the same bug. The test version submits the form on change, the corrected
      //   one submits it with a button (scenario 4.1–4.3). Remove the button's paragraph.
      main.querySelectorAll('form button').forEach((el) => el.closest('p')?.remove());
      // - which version the shared component is (data-version) drives the script, not the markup.
      main.querySelectorAll('[data-version]').forEach((el) => el.removeAttribute('data-version'));
      return main.innerHTML.replace(/\s+/g, ' ');
    });
  };
  expect(await mainHtml(TEST)).toBe(await mainHtml(FIXED));
});

test.describe('„Co mówi czytnik ekranu” (D-036)', () => {
  test('collapsed; only this version; „nie dotyczy” skipped; no version labels', async ({ page }) => {
    await page.goto(TEST);
    const readings = page.locator('[data-demo-readings]');
    await expect(readings).not.toHaveAttribute('open', '');
    await readings.locator('summary').click();
    await expect(readings).toContainText('Przybliżony odczyt. Służy jako informacja dla osób, które nie korzystają z czytnika ekranu na co dzień, a nie jako dokumentacja poszczególnych czytników. Może się różnić w zależności od czytnika, przeglądarki i systemu.');
    // D-064: the PO's readings, word for word.
    await expect(readings).toContainText('NVDA, po strzałce w dół');
    // The reload belongs to NVDA, so it is part of the NVDA line (PO, 2026-12-02). D-068: one box
    // „Wybór opcji na liście” with two reader lines.
    await expect(readings.locator('[data-reading-box]')).toHaveCount(1);
    await expect(readings.locator('[data-reading-situation]')).toHaveText('Wybór opcji na liście');
    await expect(readings.locator('[data-reader]')).toHaveCount(2);
    await expect(readings.locator('[data-reader]').first()).toHaveText(
      'NVDA, po strzałce w dółZmiana opcji na „W góry” i od razu przeładowanie strony. Fokus czytnika idzie na górę strony. Do opcji „Do Pragi” nie da się dojść strzałkami. Po przeładowaniu: „Dokąd jedziemy?, nagłówek poziom 1” albo odczyt od początku strony. Fokus na początku dokumentu.',
    );
    await expect(readings).toContainText('VoiceOver i TalkBack');
    await expect(readings).toContainText('Po wybraniu opcji strona się przeładowuje, fokus czytnika wraca na początek strony (odczyt tytułu strony albo pierwszego elementu).');
    await expect(readings).not.toContainText('nic więcej się nie dzieje');
    await expect(readings).not.toContainText('nie dotyczy');
    await expect(readings).not.toContainText('Wybieram, gdzie chcę jechać');
    await expect(readings).not.toContainText('Otwarcie listy i Enter');
    await expect(readings).not.toContainText('≈');
    await expect(readings).not.toContainText('Zła wersja');

    await page.goto(FIXED);
    await page.locator('[data-demo-readings] summary').click();
    const fixedReadings = page.locator('[data-demo-readings]');
    await expect(fixedReadings).toContainText('„W góry”, nic więcej się nie dzieje. Można przejść do kolejnych opcji i zatwierdzić wybór w kolejnym kroku. Brak przeładowania.');
    await expect(fixedReadings).toContainText('Po wybraniu opcji nie ma przeładowania. Wybraną opcję można zatwierdzić przyciskiem.');
    await expect(fixedReadings).toContainText('„Jedźmy W góry! Plan zaktualizowany: 4 propozycje poniżej.”, fokus zostaje na przycisku.');
    await expect(fixedReadings).not.toContainText('Po przeładowaniu');
    await expect(fixedReadings).not.toContainText('≈');
    await expect(fixedReadings).not.toContainText('od razu przeładowanie');
    await expect(page.locator('[data-demo-readings]')).not.toContainText('Dobra wersja');
  });

  test('reader lines without systems (D-068) and without „(Twoja platforma)” (D-058), no platform choice', async ({ page }) => {
    await page.goto(TEST);
    const readings = page.locator('[data-demo-readings]');
    await readings.locator('summary').click();
    await expect(readings).toContainText('NVDA, po strzałce w dół');
    await expect(readings).toContainText('VoiceOver i TalkBack');
    await expect(readings).not.toContainText('Twoja platforma');
    await expect(page.getByRole('group', { name: 'Na czym testujesz?' })).toHaveCount(0);
  });
});

test('date page links lead to both pages', async ({ page }) => {
  await page.goto('/dates/06');
  await page.getByRole('link', { name: 'Wersja do testu 6A' }).click();
  await expect(page).toHaveURL(TEST);
  await page.goto('/dates/06');
  await page.getByRole('link', { name: 'Wersja poprawiona, test 6A' }).click();
  await expect(page).toHaveURL(FIXED);
});

test('320 px: no sideways scrolling; controls at least 24 × 24 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of [TEST, FIXED]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const small = await page.evaluate(() =>
      [...document.querySelectorAll('main a, main select, main button, main summary')]
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width > 0 && (r.width < 24 || r.height < 24)).length,
    );
    expect(small).toBe(0);
  }
});

test('„Co sprawdzić”: mouse, keyboard and screen reader steps, the same on both pages, no button name', async ({ page }) => {
  const steps = async (path: string) => {
    await page.goto(path);
    const details = page.locator('details').filter({ has: page.locator('summary', { hasText: 'Co sprawdzić' }) });
    // Collapsed by default and remembered per test (D-104): tests/demo-layout.spec.ts.
    if (!(await details.evaluate((d) => (d as HTMLDetailsElement).open))) await details.locator('summary').click(); // D-104: may already be open
    return details.innerText();
  };
  const test = await steps(TEST);
  for (const text of ['Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu: komputer:', 'Czytnik ekranu: telefon:']) {
    expect(test).toContain(text);
  }
  expect(test).not.toContain('Wybieram, gdzie chcę jechać');
  expect(await steps(FIXED)).toBe(test);
});
