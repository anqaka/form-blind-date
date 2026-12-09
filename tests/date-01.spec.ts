/**
 * Date page /dates/01 (docs/scenarios/date-01.md, section 2; D-053).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';

const TESTS = [
  ['1A', 'Jak masz na imię?'],
  ['1B', 'Placeholder znika'],
  ['1C', 'Trzy kółka'],
  ['1D', '„To kiedy?”'],
  ['1E', 'Tajemnicze gwiazdki'],
] as const;

test('h1, candidate card with three criteria', async ({ page }) => {
  await page.goto('/dates/01');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Randka 1: „Nie przedstawił się”');
  const card = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kandydat w skrócie' }) });
  await expect(card).toContainText('Kandydat: Pan Kontakt');
  await expect(card.locator('li')).toHaveText([
    /1\.3\.1 Informacje i relacje/,
    /3\.3\.2 Etykiety lub instrukcje/,
    /4\.1\.2 Nazwa, rola, wartość/,
  ]);
});

test('„Jak ocenić?” (D-062): red, yellow (group name and asterisks, no „do weryfikacji”), talk-about, no sentence under the flags', async ({ page }) => {
  await page.goto('/dates/01');
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak ocenić?', level: 2 }) });
  const items = section.locator('li');
  await expect(items).toHaveCount(3);
  await expect(items.nth(0)).toContainText('Czerwona flaga (Krytyczny): pole nie ma etykiety');
  await expect(items.nth(1)).toContainText(
    'Żółta flaga (Znaczący): brak nazwy grupy odpowiednio do niej przypiętej przy przyciskach opcji i polach wyboru, brak wytłumaczenia oznaczenia pól obowiązkowych.',
  );
  await expect(items.nth(2)).toContainText(
    'Do przegadania (Marginalny): nie ma tu co przegadywać, albo istnieje etykieta, albo nie. Błędy marginalne raczej nie występują w przypadku obszaru „Etykieta obecna”.',
  );
  await expect(section).not.toContainText('do weryfikacji');
  await expect(section).not.toContainText('Według wytycznych');
});

test('1D: Ally’s answer is the yellow flag (D-062)', async ({ page }) => {
  await page.goto('/dates/01');
  const group = page.getByRole('group', { name: 'Twój werdykt: test 1D' });
  await group.getByRole('radio', { name: 'Żółta flaga' }).check();
  await page.locator('#test-1d [data-compare]').click();
  await expect(page.locator('#test-1d [data-compare-status]')).toHaveText('Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.');
  await page.locator('#ally-1d summary').click();
  await expect(page.locator('#ally-1d')).toContainText(
    'Żółta flaga (Znaczący): grupa opcji nie ma nazwy w kodzie, a jedyną wskazówką na ekranie jest ogólnikowe „To kiedy?” nad opcjami. Opcje mają podpisy i działają, ale pytanie trzeba zgadywać z kontekstu.',
  );
});

test('five test cards, each with its test link, verdict group and corrected link', async ({ page }) => {
  await page.goto('/dates/01');
  for (const [id, title] of TESTS) {
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await expect(card.getByRole('heading', { level: 3 })).toHaveText(`Test ${id}: ${title}`);
    await expect(card.getByRole('link', { name: `Wersja do testu ${id}` })).toHaveAttribute('href', `/demo/01/${id.toLowerCase()}`);
    await expect(card.getByRole('link', { name: `Wersja poprawiona, test ${id}` })).toHaveAttribute('href', `/demo/01/${id.toLowerCase()}-fixed`);
  }
});

test('1B: „Z życia audytora” box inside „Werdykt swatki Ally”, after Ally’s comment', async ({ page }) => {
  await page.goto('/dates/01');
  const details = page.locator('#ally-1b');
  await details.locator('summary').click();
  await expect(details.getByRole('heading', { name: 'Z życia audytora' })).toBeVisible();
  await expect(details).toContainText('bo przeglądarka użyje placeholdera jako nazwy.');
  await expect(details).toContainText('Patrz też na ekran.');
  await expect(details.locator('[lang="en"]', { hasText: 'Ghosting' })).toHaveCount(1);
  await expect(details).toContainText('Ghosting w formularzach boli tak samo jak na randkach.');
});

test('1E: Ally’s answer is the yellow flag', async ({ page }) => {
  await page.goto('/dates/01');
  const group = page.getByRole('group', { name: 'Twój werdykt: test 1E' });
  await group.getByRole('radio', { name: 'Żółta flaga' }).check();
  await page.locator('#test-1e [data-compare]').click();
  await expect(page.locator('#test-1e [data-compare-status]')).toHaveText('Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.');
});

test('navigation: no previous date, date 2 is a link; date 1 card has „Przejdź do randki 1” on / and /dates (D-056)', async ({ page }) => {
  await page.goto('/dates/01');
  const nav = page.getByRole('navigation', { name: 'Poprzednia i następna randka' });
  await expect(nav).not.toContainText('Poprzednia randka');
  await expect(nav).not.toContainText('Wkrótce');
  await expect(nav.getByRole('link', { name: /Następna randka/ })).toHaveAttribute('href', '/dates/02');
  for (const path of ['/', '/dates']) {
    await page.goto(path);
    // The card heading is plain text; the only link in the card is „Przejdź do randki 1”.
    const heading = page.getByRole('heading', { name: 'Randka 1: „Nie przedstawił się”' });
    await expect(heading).toBeVisible();
    await expect(heading.locator('a')).toHaveCount(0);
    const card = page.locator('main li').filter({ has: heading });
    await expect(card.getByRole('link')).toHaveCount(1);
    await expect(card.getByRole('link', { name: 'Przejdź do randki 1', exact: true })).toHaveAttribute('href', '/dates/01');
    // Cards of dates without a page („W przygotowaniu”, D-093) have no link.
    const soon = page.locator('main li').filter({ has: page.getByRole('heading', { name: /^Randka 10:/ }) });
    await expect(soon.getByRole('link')).toHaveCount(0);
  }
});
