/**
 * Date page /dates/07 (docs/scenarios/date-07.md, section 2; D-095).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';

test('h1, candidate card with 4.1.3 and 4.1.2, „Powiązane: 1.3.2, 2.4.3, 3.3.1” (D-067)', async ({ page }) => {
  await page.goto('/dates/07');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Randka 7: „Nie mówi, co się zmieniło”');
  const card = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kandydatka w skrócie' }) });
  await expect(card).toContainText('Kandydatka: Pani Wyszukiwarka');
  await expect(card).toContainText('Kryteria sukcesu WCAG:');
  await expect(card.locator('li').last()).toHaveText('Powiązane: 1.3.2 Zrozumiała kolejność (A), 2.4.3 Kolejność fokusu (A), 3.3.1 Identyfikacja błędu (A)');
  await expect(card).toContainText('4.1.3 Komunikaty o stanie (AA)');
  await expect(card).toContainText('4.1.2 Nazwa, rola, wartość (A)');
});

test('„Jak sprawdzić?” (D-091): seven steps, the auditor box with two paragraphs, the rule box', async ({ page }) => {
  await page.goto('/dates/07');
  const section = page.locator('section', { has: page.getByRole('heading', { name: 'Jak sprawdzić?', level: 2 }) }).first();
  await expect(section).toContainText('Wybierz opcję, która pokazuje dodatkowe pola. Pojawienie się nowych pól musi zostać ogłoszone.');
  await expect(section).toContainText('fokus trafia na podsumowanie, a każdy błąd jest powiązany z polem (aria-describedby).');
  await expect(section).toContainText('Region musi istnieć na stronie, zanim pojawi się w nim treść (najlepiej kiedy jest od momentu załadowania strony).');
  const box = section.locator('div').filter({ has: page.getByRole('heading', { name: 'Z życia audytora', level: 3 }) }).last();
  await expect(box.locator('p')).toHaveCount(2);
  await expect(box.locator('p').first()).toContainText('Zamiast ogłaszać nowe pole, formularz może też przenieść na nie fokus.');
  await expect(box.locator('p').last()).toContainText('W praktyce nie wszystkie przeglądarki i czytniki tak je traktują, dlatego warto dopisać aria-atomic="true" w kodzie przy obu zapisach');
  await expect(box.getByRole('link', { name: /^technika ARIA22/ })).toHaveAttribute('href', 'https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22');
  await expect(box.getByRole('link', { name: /^technika ARIA22/ })).toHaveAttribute('target', '_blank');
  const rule = section.locator('div').filter({ has: page.getByRole('heading', { name: 'Reguła do zapamiętania', level: 3 }) }).last();
  await expect(rule).toContainText('Fokus zostaje → 4.1.3. Zmienia się stan kontrolki → 4.1.2. Fokus się przenosi → zarządzanie fokusem.');
  await expect(section).toContainText('Narzędzia: DevTools (panele Elements i Accessibility), czytnik ekranu na komputerze i na telefonie (zalecane oba, minimum jeden). Jak obsługiwać czytnik ekranu');
  await expect(section.getByRole('link', { name: 'Na czym testować?' })).toHaveAttribute('href', '/test-setups');
});

test('„Jak ocenić?”: three flags, the red one with the sentence from the PO; no report rule (PO, 2026-12-09)', async ({ page }) => {
  await page.goto('/dates/07');
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak ocenić?', level: 2 }) });
  await expect(section.locator('li')).toHaveCount(3);
  await expect(section.locator('li').first()).toContainText('albo fokus jest przenoszony nieprawidłowo, użytkownik nie wie, co się dzieje i jak poprawnie przejść przez cały proces.');
  await expect(section).not.toContainText('Reguła raportu');
});

test('„A w formularzu to znaczy…” and the regions step (PO, 2026-12-09); the 7A card summary (PO, 2026-12-09)', async ({ page }) => {
  await page.goto('/dates/07');
  await expect(page.locator('main')).toContainText('użytkownik musi się o tym dowiedzieć, także jeśli korzysta z czytnika ekranu.');
  await expect(page.locator('main')).toContainText('Region musi istnieć na stronie, zanim pojawi się w nim treść (najlepiej kiedy jest od momentu załadowania strony).');
  await expect(page.locator('#test-7a')).toContainText('Wyszukiwanie przepisu w czterech etapach przemiany Pani Wyszukiwarki (ostatni, udany w wersji poprawionej).');
});

test('five test cards: stage links with their own verdict groups (7A, 7C), pairs (7B, 7D), two corrected versions (7E)', async ({ page }) => {
  await page.goto('/dates/07');
  const a = page.locator('#test-7a');
  await expect(a.getByRole('heading', { level: 3 })).toHaveText('Test 7A: Co ugotujemy?');
  for (const [n, name] of [[1, 'Milczy'], [2, 'Megafon'], [3, 'Roztargniona']] as const) {
    await expect(a.locator(`a[href="/demo/07/7a-${n}"]`)).toContainText(`Wersja do testu: Etap ${n}, ${name}`);
    await expect(a.getByRole('group', { name: `Twój werdykt: test 7A, Etap ${n}, ${name}` })).toBeVisible();
  }
  await expect(a.locator('a[href="/demo/07/7a-fixed"]')).toContainText('Wersja poprawiona');
  const c = page.locator('#test-7c');
  for (const [n, name] of [[1, 'Milczy'], [2, 'Megafon']] as const) {
    await expect(c.locator(`a[href="/demo/07/7c-${n}"]`)).toContainText(`Wersja do testu: Etap ${n}, ${name}`);
    await expect(c.getByRole('group', { name: `Twój werdykt: test 7C, Etap ${n}, ${name}` })).toBeVisible();
  }
  await expect(c.getByRole('group', { name: /Etap 3/ })).toHaveCount(0);
  for (const [id, title] of [['7B', 'Masz jakieś alergie?'], ['7D', 'Umówmy się']] as const) {
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await expect(card.getByRole('heading', { level: 3 })).toHaveText(`Test ${id}: ${title}`);
    await expect(card.locator(`a[href="/demo/07/${id.toLowerCase()}"]`)).toContainText('Wersja do testu');
    await expect(card.locator(`a[href="/demo/07/${id.toLowerCase()}-fixed"]`)).toContainText('Wersja poprawiona');
  }
  const e = page.locator('#test-7e');
  await expect(e.getByRole('heading', { level: 3 })).toHaveText('Test 7E: Umówione!');
  await expect(e.locator('a[href="/demo/07/7e-fixed-focus"]')).toContainText('Wersja poprawiona: fokus');
  await expect(e.locator('a[href="/demo/07/7e-fixed-status"]')).toContainText('Wersja poprawiona: komunikat');
  // Both corrected links come after Ally's verdict and the box about the rule.
  const text = await e.innerText();
  expect(text.indexOf('Obie wersje poprawione działają dobrze')).toBeLessThan(text.indexOf('Wersja poprawiona: fokus'));
});

test('7A „Werdykt swatki Ally”: each stage with its flag and comment, the auditor box after stage 2', async ({ page }) => {
  await page.goto('/dates/07');
  const details = page.locator('#ally-7a');
  await details.locator('summary').click();
  const text = await details.innerText();
  const order = [
    'Wersja do testu: Etap 1, Milczy',
    'lista wyników zmienia się w ciszy.',
    'Szukała w milczeniu',
    'Wersja do testu: Etap 2, Megafon',
    'pada przy każdej literze i przerywa echo wpisywanych znaków',
    'Prośba była o informację',
    'Z życia audytora',
    'Przy reteście sprawdzaj nie tylko, czy komunikat jest, ale też czy nie przeszkadza.',
    'Wersja do testu: Etap 3, Roztargniona',
    'region komunikatów pojawia się na stronie dopiero przy pierwszej zmianie',
    'Czasem powie, czasem nie.',
  ];
  let at = -1;
  for (const part of order) {
    const next = text.indexOf(part);
    expect(next, part).toBeGreaterThan(at);
    at = next;
  }
  await expect(details.getByText('Ally:', { exact: true })).toHaveCount(3);
});

const LATER = ' Werdykt swatki Ally z uzasadnieniem jest niżej, pod oceną ostatniego etapu tego testu.';
/** Stages before the last one say where the verdict section is (PO, 2026-12-09). */
const NOT_LAST = new Set(['7a-1', '7a-2', '7c-1']);

for (const [link, group, flag] of [
  ['7a-1', 'Twój werdykt: test 7A, Etap 1, Milczy', 'Czerwona flaga'],
  ['7a-2', 'Twój werdykt: test 7A, Etap 2, Megafon', 'Żółta flaga'],
  ['7a-3', 'Twój werdykt: test 7A, Etap 3, Roztargniona', 'Żółta flaga'],
  ['7b', 'Twój werdykt: test 7B', 'Czerwona flaga'],
  ['7c-1', 'Twój werdykt: test 7C, Etap 1, Milczy', 'Czerwona flaga'],
  ['7c-2', 'Twój werdykt: test 7C, Etap 2, Megafon', 'Żółta flaga'],
  ['7d', 'Twój werdykt: test 7D', 'Czerwona flaga'],
  ['7e', 'Twój werdykt: test 7E', 'Żółta flaga'],
] as const) {
  test(`${group}: Ally’s answer is ${flag}`, async ({ page }) => {
    await page.goto('/dates/07');
    const verdict = page.locator(`[data-link="${link}"]`);
    await verdict.getByRole('group', { name: group }).getByRole('radio', { name: flag }).check();
    await verdict.locator('[data-compare]').click();
    await expect(verdict.locator('[data-compare-status]')).toHaveText(`Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.${NOT_LAST.has(link) ? LATER : ''}`);
  });
}

test('„Ściąga”: 4.1.3 and 4.1.2, techniques ARIA22 and ARIA19, the guidelines line', async ({ page }) => {
  await page.goto('/dates/07');
  const sheet = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Ściąga', level: 2 }) });
  await expect(sheet).toContainText('4.1.3 Komunikaty o stanie (AA)');
  await expect(sheet).toContainText('4.1.2 Nazwa, rola, wartość (A)');
  for (const code of ['ARIA22', 'ARIA19']) await expect(sheet.getByRole('link', { name: new RegExp(`^${code} `) })).toHaveCount(1);
  await expect(sheet).toContainText('z wytycznych: wykorzystanie API dostępności technologii');
});

test('navigation: previous date 6, next date 8; date 6 now leads to date 7; the card has „Przejdź do randki 7”', async ({ page }) => {
  await page.goto('/dates/07');
  const nav = page.getByRole('navigation', { name: 'Poprzednia i następna randka' });
  await expect(nav.getByRole('link', { name: /Poprzednia randka/ })).toHaveAttribute('href', '/dates/06');
  await expect(nav.getByRole('link', { name: /Następna randka/ })).toHaveAttribute('href', '/dates/08');
  await page.goto('/dates/06');
  await expect(page.getByRole('navigation', { name: 'Poprzednia i następna randka' }).getByRole('link', { name: /Następna randka/ })).toHaveAttribute('href', '/dates/07');
  for (const path of ['/', '/dates']) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Przejdź do randki 7', exact: true })).toHaveAttribute('href', '/dates/07');
  }
});
