/**
 * Date page /dates/09 (docs/scenarios/date-09.md, section 2; D-067, D-075).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';

const TESTS = [
  ['9A', 'Za słabe', 'Czerwona flaga', true],
  ['9B', 'Nie ten format', 'Czerwona flaga', true],
  ['9C', 'Szept w dymku', 'Żółta flaga', true],
  ['9D', 'Na serwetce', 'Żółta flaga', true],
  ['9E', 'Żargon', 'Do przegadania', true],
  ['9F', 'Nie zdradza sekretów', 'Zielona flaga', false],
] as const;

test('h1, candidate card with the new context and „Powiązane: 3.3.1, 1.4.13” (D-067, D-075)', async ({ page }) => {
  await page.goto('/dates/09');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Randka 9: „Mówi, co możesz poprawić”');
  const card = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kandydatka w skrócie' }) });
  await expect(card).toContainText('Kandydatka: Pani Hasło');
  await expect(card).toContainText('Kontekst: wspólne konto w aplikacji „Kalendarz randek”');
  await expect(card.locator('li')).toHaveText([
    '3.3.3 Sugestie korekty błędów (AA)',
    'Powiązane: 3.3.1 Identyfikacja błędu (A), 1.4.13 Treść spod kursora lub fokusu (AA)',
  ]);
});

test('„Narzędzia” names the accessibility tree in DevTools (in English) and the three test sets', async ({ page }) => {
  await page.goto('/dates/09');
  await expect(page.locator('main')).toContainText('Narzędzia: drzewo dostępności w DevTools, czytnik ekranu na komputerze i na telefonie (zalecane oba, minimum jeden). Jak obsługiwać czytnik ekranu');
  await expect(page.locator('main [lang="en"]', { hasText: 'DevTools' }).first()).toBeVisible();
});

test('„Jak ocenić?”: P-03 (D-075, D-081)', async ({ page }) => {
  await page.goto('/dates/09');
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak ocenić?', level: 2 }) });
  const items = section.locator('li');
  await expect(items).toHaveCount(3);
  await expect(items.nth(0)).toContainText('Czerwona flaga (Krytyczny): sugestia jest błędna, wprowadza w błąd. Jeśli jej brak może zablokować użytkownika przed podaniem poprawnych danych i przejściem dalej, to również jest czerwona flaga (zależnie od kontekstu).');
  await expect(items.nth(1)).toContainText('Żółta flaga (Znaczący): brakuje informacji, jak poprawić dane, pojawia się tylko ogólny komunikat, ale da się przejść dalej. Sugestia nie jest powiązana z polem.');
  await expect(items.nth(2)).toContainText('Do przegadania (Marginalny): sugestie są, ale można je ulepszyć.');
});

test('six test cards: test link and verdict group; 9F has no corrected version', async ({ page }) => {
  await page.goto('/dates/09');
  for (const [id, title, , hasFixed] of TESTS) {
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await expect(card.getByRole('heading', { level: 3 })).toHaveText(`Test ${id}: ${title}`);
    await expect(card.getByRole('link', { name: `Wersja do testu ${id}` })).toHaveAttribute('href', `/demo/09/${id.toLowerCase()}`);
    await expect(card.getByRole('group', { name: `Twój werdykt: test ${id}` })).toBeVisible();
    const fixed = card.getByRole('link', { name: `Wersja poprawiona, test ${id}` });
    if (hasFixed) await expect(fixed).toHaveAttribute('href', `/demo/09/${id.toLowerCase()}-fixed`);
    else await expect(fixed).toHaveCount(0);
  }
});

for (const [id, , flag] of TESTS) {
  test(`${id}: Ally’s answer is „${flag}”`, async ({ page }) => {
    await page.goto('/dates/09');
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await card.getByRole('group', { name: `Twój werdykt: test ${id}` }).getByRole('radio', { name: flag }).check();
    await card.locator('[data-compare]').click();
    await expect(card.locator('[data-compare-status]')).toHaveText('Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.');
  });
}

test('9F: green flag, the box without a title, then Ally’s comment', async ({ page }) => {
  await page.goto('/dates/09');
  const ally = page.locator('#ally-9f');
  await ally.locator('summary').click();
  await expect(ally.locator('li')).toContainText('Zielona flaga: to wyjątek przewidziany w 3.3.3.');
  await expect(ally).toContainText('Nie każdy brak podpowiedzi to błąd. Przy logowaniu ogólny komunikat chroni konto.');
  await expect(ally).toContainText('„Są sekrety, których nie zdradza się nawet na trzeciej randce. Hasło do wspólnego kalendarza jest jednym z nich.”');
});

test('9A: red flag, the box without a title about giving the requirements up front, Ally’s comment (D-079, D-081)', async ({ page }) => {
  await page.goto('/dates/09');
  const ally = page.locator('#ally-9a');
  await ally.locator('summary').click();
  await expect(ally.locator('li')).toContainText('Czerwona flaga (Krytyczny): ani instrukcja, ani komunikat nie mówią, jakie wymagania musi spełnić hasło.');
  await expect(ally).toContainText(
    'Wersja poprawiona mówi w komunikacie, jakie wymagania musi spełnić hasło, i to wystarcza dla kryterium 3.3.3. Jeszcze lepiej byłoby podać je od razu, pod etykietą pola, zanim zaczniesz pisać.',
  );
  await expect(ally).toContainText('Wystarczyło od razu powiedzieć: co najmniej 8 znaków, cyfra i wielka litera.”');
});

test('demo pages: every status region has aria-atomic="true" and no aria-relevant (D-080, D-086)', async ({ page }) => {
  for (const path of ['9a', '9a-fixed', '9b', '9b-fixed', '9c', '9c-fixed', '9d', '9d-fixed', '9e', '9e-fixed', '9f']) {
    await page.goto(`/demo/09/${path}`);
    // The success region and (D-082) the error containers; 9D keeps only the success region for now.
    const regions = page.locator('main [role="status"], main [aria-live]');
    expect(await regions.count(), path).toBeGreaterThanOrEqual(1);
    for (const region of await regions.all()) {
      await expect(region, path).toHaveAttribute('aria-atomic', 'true');
      await expect(region, path).not.toHaveAttribute('aria-relevant');
    }
  }
});

test('9D „Na serwetce”: Ally’s comment (D-083)', async ({ page }) => {
  await page.goto('/dates/09');
  const ally = page.locator('#ally-9d');
  await ally.locator('summary').click();
  await expect(ally).toContainText('„Zapisała podpowiedź na serwetce i położyła obok. Kto patrzy, ten przeczyta. Kto słucha, przy polu usłyszy tylko, że coś jest nie tak.”');
});

test('cheat sheet: 3.3.3, techniques, related 3.3.1 and 1.4.13 (test 9C)', async ({ page }) => {
  await page.goto('/dates/09');
  const sheet = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Ściąga', level: 2 }) });
  await expect(sheet).toContainText('3.3.3 Sugestie korekty błędów (AA)');
  for (const code of ['G85', 'G177', 'G84', 'ARIA18', 'ARIA21', 'G139', 'G199']) {
    await expect(sheet.getByRole('link', { name: new RegExp(`^${code} `) })).toHaveCount(1);
  }
  await expect(sheet.getByRole('link', { name: /^3\.3\.1 Identyfikacja błędu \(A\)/ })).toHaveAttribute('href', 'https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html');
  await expect(sheet.getByRole('link', { name: /^1\.4\.13 Treść spod kursora lub fokusu \(AA\)/ })).toHaveAttribute(
    'href',
    'https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html',
  );
  await expect(sheet).toContainText('(test 9C)');
});

const allyNote = 'Ally ustala termin, prawdopodobnie dopiero po Nowym Roku.';

test('navigation: previous date 8, „Na koniec: Bilans randek” instead of date 10, „Bilans randek” below (D-107 (6), PO 2026-12-10); date 9 card has „Przejdź do randki 9” on / and /dates (D-056)', async ({ page }) => {
  await page.goto('/dates/09');
  const nav = page.getByRole('navigation', { name: 'Poprzednia i następna randka' });
  await expect(nav.getByRole('link', { name: /Poprzednia randka/ })).toHaveAttribute('href', '/dates/08');
  await expect(nav.getByRole('link', { name: 'Na koniec Bilans randek' })).toHaveAttribute('href', '/summary');
  await expect(nav.getByRole('link', { name: 'Bilans randek', exact: true })).toHaveAttribute('href', '/summary');
  await expect(nav).not.toContainText('W przygotowaniu');
  await expect(nav).not.toContainText('Wkrótce');
  await expect(nav.locator('a[href="/dates/10"]')).toHaveCount(0);
  for (const path of ['/', '/dates']) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Przejdź do randki 9', exact: true })).toHaveAttribute('href', '/dates/09');
  }
});

test('„Jak sprawdzić?” (D-091): the screen reader step describes what the tests do', async ({ page }) => {
  await page.goto('/dates/09');
  const section = page.locator('section', { has: page.getByRole('heading', { name: 'Jak sprawdzić?', level: 2 }) }).first();
  await expect(section).toContainText('Czytnik ekranu: sprawdź, czy sugestia jest ogłaszana po wysłaniu formularza i odczytywana po powrocie do pola z błędem.');
  await expect(section).not.toContainText('podsumowanie błędów');
});

test('date cards: date 7 built (D-095), dates 10–12 „W przygotowaniu” with Ally\'s note, no links (D-093); nothing „Wkrótce”', async ({ page }) => {
  for (const path of ['/', '/dates']) {
    await page.goto(path);
    const card = (n: number) => page.locator('main li').filter({ has: page.getByRole('heading', { name: new RegExp(`^Randka ${n}:`) }) });
    await expect(card(7).getByRole('link', { name: 'Przejdź do randki 7', exact: true })).toHaveAttribute('href', '/dates/07');
    await expect(card(7)).not.toContainText('W przygotowaniu');
    await expect(page.locator('main')).not.toContainText('Wkrótce');
    for (const n of [10, 11, 12]) {
      await expect(card(n)).toContainText('W przygotowaniu');
      await expect(card(n)).toContainText(allyNote);
      await expect(card(n)).not.toContainText('Wkrótce');
      await expect(card(n).getByRole('link')).toHaveCount(0);
    }
  }
});
