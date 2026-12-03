/**
 * Date page /dates/03 (docs/scenarios/date-03.md, section 2; D-067, D-069).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';

const TESTS = [
  ['3A', 'Pole 1, Pole 2'],
  ['3B', 'Imię i… imię'],
  ['3C', 'Wybierz…'],
  ['3D', 'Tak, chętnie spotkam się…'],
  ['3E', 'Wyślij czy wyślij?'],
  ['3F', 'Koperta zamiast słów'],
] as const;

test('h1, candidate card with two criteria and „Powiązane: 2.5.3, 1.1.1” as an extra bullet (D-067)', async ({ page }) => {
  await page.goto('/dates/03');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Randka 3: „Mówi ogólnikami”');
  const card = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kandydat w skrócie' }) });
  await expect(card).toContainText('Kandydat: Pan Ankieta');
  await expect(card).toContainText('Kontekst: ankieta po randce');
  await expect(card.locator('li')).toHaveText([
    '3.3.2 Etykiety lub instrukcje (A)',
    '2.4.6 Nagłówki i etykiety (AA)',
    'Powiązane: 2.5.3 Etykieta w nazwie (A), 1.1.1 Treść nietekstowa (A)',
  ]);
});

test('„Narzędzia” starts with „skanery dostępności” and its „?” button (D-055)', async ({ page }) => {
  await page.goto('/dates/03');
  await expect(page.getByRole('button', { name: 'Co to jest skaner dostępności?' }).first()).toBeVisible();
  await expect(page.locator('main')).toContainText(/Narzędzia:\s*skanery dostępności/);
});

test('„Jak ocenić?”: the PO scale (D-070, P-15), „Do przegadania” in the original wording', async ({ page }) => {
  await page.goto('/dates/03');
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak ocenić?', level: 2 }) });
  const items = section.locator('li');
  await expect(items).toHaveCount(3);
  await expect(items.nth(0)).toContainText('Czerwona flaga (Krytyczny): etykiety lub instrukcje są błędne, bardzo trudne do zrozumienia, nie informują, czego dotyczy pole, albo zawierają informacje wprowadzające w błąd.');
  await expect(items.nth(1)).toContainText('Żółta flaga (Znaczący): etykiety lub instrukcje są częściowo niezrozumiałe albo zbyt ogólne i nie dają wystarczających informacji.');
  await expect(items.nth(2)).toContainText('Do przegadania (Marginalny): etykiety lub instrukcje są, ale można je ulepszyć');
});

test('six test cards, each with its test link, verdict group and corrected link', async ({ page }) => {
  await page.goto('/dates/03');
  for (const [id, title] of TESTS) {
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await expect(card.getByRole('heading', { level: 3 })).toHaveText(`Test ${id}: ${title}`);
    await expect(card.getByRole('link', { name: `Wersja do testu ${id}` })).toHaveAttribute('href', `/demo/03/${id.toLowerCase()}`);
    await expect(card.getByRole('group', { name: `Twój werdykt: test ${id}` })).toBeVisible();
    await expect(card.getByRole('link', { name: `Wersja poprawiona, test ${id}` })).toHaveAttribute('href', `/demo/03/${id.toLowerCase()}-fixed`);
  }
});

for (const [id, flag] of [['3A', 'Czerwona flaga'], ['3B', 'Czerwona flaga'], ['3C', 'Żółta flaga'], ['3D', 'Czerwona flaga'], ['3E', 'Żółta flaga'], ['3F', 'Żółta flaga']] as const) {
  test(`${id}: Ally’s answer is „${flag}”`, async ({ page }) => {
    await page.goto('/dates/03');
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await card.getByRole('group', { name: `Twój werdykt: test ${id}` }).getByRole('radio', { name: flag }).check();
    await card.locator('[data-compare]').click();
    await expect(card.locator('[data-compare-status]')).toHaveText('Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.');
  });
}

test('3A and 3D: „Z życia audytora” boxes; 3A has the scanner „?” button', async ({ page }) => {
  await page.goto('/dates/03');
  const a = page.locator('#ally-3a');
  await a.locator('summary').click();
  await expect(a.getByRole('heading', { name: 'Z życia audytora' })).toBeVisible();
  await expect(a).toContainText('nie zgłosi tu błędu, bo etykiety istnieją i są powiązane z polami.');
  await expect(a.getByRole('button', { name: 'Co to jest skaner dostępności?' })).toBeVisible();
  const d = page.locator('#ally-3d');
  await d.locator('summary').click();
  await expect(d.getByRole('heading', { name: 'Z życia audytora' })).toBeVisible();
  await expect(d).toContainText('Błąd widać dopiero na ekranie. Patrz też na ekran.');
});

test('navigation: previous date 2, next date 4 „Wkrótce”; date 3 card has „Przejdź do randki 3” on / and /dates (D-056)', async ({ page }) => {
  await page.goto('/dates/03');
  const nav = page.getByRole('navigation', { name: 'Poprzednia i następna randka' });
  await expect(nav.getByRole('link', { name: /Poprzednia randka/ })).toHaveAttribute('href', '/dates/02');
  await expect(nav).toContainText('Wkrótce');
  await expect(nav.locator('a[href="/dates/04"]')).toHaveCount(0);
  for (const path of ['/', '/dates']) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Przejdź do randki 3', exact: true })).toHaveAttribute('href', '/dates/03');
  }
});
