/**
 * Date page /dates/08 (docs/scenarios/date-08.md, section 2; D-065: variant B, P-11 and P-12).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';

test('h1, candidate card with 3.3.1 and „Powiązane: 1.4.1” as a second bullet (D-067)', async ({ page }) => {
  await page.goto('/dates/08');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Randka 8: „Ma focha i nie mówi o co”');
  const card = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kandydat w skrócie' }) });
  await expect(card).toContainText('Kandydat: Pan Rejestracja');
  await expect(card).toContainText('Kryterium sukcesu WCAG:');
  await expect(card.locator('li')).toHaveText(['3.3.1 Identyfikacja błędu (A)', 'Powiązane: 1.4.1 Użycie koloru (A)']);
});

test('other dates have no „Powiązane” yet (D-067)', async ({ page }) => {
  for (const slug of ['01', '02', '06']) {
    await page.goto(`/dates/${slug}`);
    const card = page.locator('section').filter({ has: page.getByRole('heading', { name: /^Kandydat(ka)? w skrócie$/ }) });
    await expect(card).toContainText('Kryteri');
    await expect(card).not.toContainText('Powiązane');
  }
});

test('„Jak ocenić?” (D-065): the yellow flag covers P-12 and P-11, no „do weryfikacji”', async ({ page }) => {
  await page.goto('/dates/08');
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak ocenić?', level: 2 }) });
  const items = section.locator('li');
  await expect(items).toHaveCount(3);
  await expect(items.nth(0)).toContainText('Czerwona flaga (Krytyczny): nie pojawia się żaden komunikat, a pole jest tylko wyróżnione kolorem.');
  await expect(items.nth(1)).toContainText(
    'Żółta flaga (Znaczący): komunikat nie jest powiązany z polem (aria-describedby), jest zbyt ogólny, znika, zanim dane zostaną poprawione, albo pozostaje widoczny po ich poprawieniu. Pole jest oznaczone jako nieprawidłowe (aria-invalid), zanim zaczęliśmy je wypełniać. Nietknięte pole nie może przecież zawierać błędu.',
  );
  await expect(items.nth(2)).toContainText('Do przegadania (Marginalny): komunikaty są dostępne, ale można je ulepszyć.');
  await expect(section).not.toContainText('do weryfikacji');
});

test('four test cards; 8A has two stage links, each with its own verdict group, and one corrected link', async ({ page }) => {
  await page.goto('/dates/08');
  const a = page.locator('#test-8a');
  await expect(a.getByRole('heading', { level: 3 })).toHaveText('Test 8A: Foch i „Nieprawidłowe dane”');
  await expect(a.getByRole('link', { name: 'Wersja do testu: Etap 1, Foch, test 8A' })).toHaveAttribute('href', '/demo/08/8a-1');
  await expect(a.getByRole('link', { name: 'Wersja do testu: Etap 2, Po prośbie, test 8A' })).toHaveAttribute('href', '/demo/08/8a-2');
  await expect(a.getByRole('group', { name: 'Twój werdykt: test 8A, Etap 1, Foch' })).toBeVisible();
  await expect(a.getByRole('group', { name: 'Twój werdykt: test 8A, Etap 2, Po prośbie' })).toBeVisible();
  await expect(a.getByRole('link', { name: 'Wersja poprawiona, test 8A' })).toHaveAttribute('href', '/demo/08/8a-fixed');
  for (const [id, title] of [['8B', 'Zapominalski'], ['8C', 'Pamiętliwy'], ['8D', 'Obrażony z góry']] as const) {
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await expect(card.getByRole('heading', { level: 3 })).toHaveText(`Test ${id}: ${title}`);
    await expect(card.getByRole('link', { name: `Wersja do testu ${id}` })).toHaveAttribute('href', `/demo/08/${id.toLowerCase()}`);
    await expect(card.getByRole('link', { name: `Wersja poprawiona, test ${id}` })).toHaveAttribute('href', `/demo/08/${id.toLowerCase()}-fixed`);
  }
});

test('8A „Werdykt swatki Ally”: each stage with its own comment, the auditor box after stage 2 (D-065)', async ({ page }) => {
  await page.goto('/dates/08');
  const details = page.locator('#ally-8a');
  await details.locator('summary').click();
  const text = await details.innerText();
  const order = [
    'Wersja do testu: Etap 1, Foch',
    'nie pojawia się żaden komunikat, a pole jest tylko wyróżnione kolorem. Narusza też KS 1.4.1 Użycie koloru: błąd jest sygnalizowany wyłącznie kolorem ramki.',
    'Czerwienienie się ze złości to jeszcze nie komunikacja.',
    'Wersja do testu: Etap 2, Po prośbie',
    'komunikat się pojawia, ale nie mówi, które pole jest nieprawidłowe ani co jest nie tak.',
    '„»Coś jest nie tak« bez szczegółów to zaproszenie do zgadywania.',
    'Z życia audytora',
    'więc przy reteście 3.3.1 wciąż nie jest spełnione.',
  ];
  let at = -1;
  for (const part of order) {
    const next = text.indexOf(part);
    expect(next, part).toBeGreaterThan(at);
    at = next;
  }
  // Ally's line appears once per stage, never once more for the whole test.
  await expect(details.getByText('Ally:', { exact: true })).toHaveCount(2);
});

const LATER = ' Werdykt swatki Ally z uzasadnieniem jest niżej, pod oceną ostatniego etapu tego testu.';
/** Stages before the last one say where the verdict section is (PO, 2026-12-09). */
const NOT_LAST = new Set(['8a-1']);

for (const [link, group, flag] of [
  ['8a-1', 'Twój werdykt: test 8A, Etap 1, Foch', 'Czerwona flaga'],
  ['8a-2', 'Twój werdykt: test 8A, Etap 2, Po prośbie', 'Czerwona flaga'],
  ['8b', 'Twój werdykt: test 8B', 'Żółta flaga'],
  ['8c', 'Twój werdykt: test 8C', 'Żółta flaga'],
  ['8d', 'Twój werdykt: test 8D', 'Żółta flaga'],
] as const) {
  test(`${group}: Ally’s answer is ${flag}`, async ({ page }) => {
    await page.goto('/dates/08');
    const verdict = page.locator(`[data-link="${link}"]`);
    await verdict.getByRole('group', { name: group }).getByRole('radio', { name: flag }).check();
    await verdict.locator('[data-compare]').click();
    await expect(verdict.locator('[data-compare-status]')).toHaveText(`Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.${NOT_LAST.has(link) ? LATER : ''}`);
  });
}

test('„Ściąga”: 3.3.1, related 1.4.1, techniques linked to W3C', async ({ page }) => {
  await page.goto('/dates/08');
  const sheet = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Ściąga', level: 2 }) });
  await expect(sheet).toContainText('3.3.1 Identyfikacja błędu (A)');
  await expect(sheet.getByRole('link', { name: /^1\.4\.1 Użycie koloru \(A\)/ })).toHaveAttribute('href', 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html');
  for (const code of ['G83', 'ARIA21', 'ARIA19', 'SCR32', 'G84', 'G85', 'G139', 'G199']) {
    await expect(sheet.getByRole('link', { name: new RegExp(`^${code} `) })).toHaveCount(1);
  }
});

test('navigation: previous date 7, next date 9; date 8 card has „Przejdź do randki 8”', async ({ page }) => {
  await page.goto('/dates/08');
  const nav = page.getByRole('navigation', { name: 'Poprzednia i następna randka' });
  await expect(nav.getByRole('link', { name: /Poprzednia randka/ })).toHaveAttribute('href', '/dates/07');
  await expect(nav).not.toContainText('Wkrótce');
  await expect(nav.getByRole('link', { name: /Następna randka/ })).toHaveAttribute('href', '/dates/09');
  await page.goto('/dates');
  await expect(page.getByRole('link', { name: 'Przejdź do randki 8', exact: true })).toHaveAttribute('href', '/dates/08');
});

test('„Jak sprawdzić?” (D-091): steps only about what the tests show; other good practice in „Z życia audytora”', async ({ page }) => {
  await page.goto('/dates/08');
  const section = page.locator('section', { has: page.getByRole('heading', { name: 'Jak sprawdzić?', level: 2 }) }).first();
  await expect(section).toContainText('Błędy muszą zostać ogłoszone po wysłaniu albo po próbie wysłania formularza.');
  await expect(section).toContainText('Klawiatura: po wysłaniu da się łatwo dotrzeć do pól z błędami.');
  await expect(section).not.toContainText('Najlepiej, gdy fokus');
  await expect(section).not.toContainText('(zalecane)');
  const box = section.locator('aside, section, div').filter({ has: page.getByRole('heading', { name: 'Z życia audytora', level: 3 }) }).last();
  await expect(box).toContainText('Często spotkasz też przeniesienie fokusu na pierwsze pole z błędem albo na podsumowanie błędów z linkami do tych pól.');
});
