/**
 * Date page /dates/05 (docs/scenarios/date-05.md, section 2; D-078, D-090).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';

const TESTS = [
  ['5A', 'Nic nie pamięta', 'Żółta flaga', true],
  ['5B', 'Pamięta, ale nie to', 'Żółta flaga', true],
  ['5C', 'Udaje, że nie pamięta', 'Żółta flaga', true],
  ['5D', 'Telefon na pokrętło', 'Żółta flaga', true],
  ['5E', 'Prawie wszystko', 'Do przegadania', true],
  ['5F', 'Liścik do bukietu', 'Zielona flaga', false],
] as const;

test('h1 and the candidate card: „kwiaty po randce”, only 1.3.5 (no „Powiązane”, D-078)', async ({ page }) => {
  await page.goto('/dates/05');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Randka 5: „Pamięta, co lubisz”');
  const card = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kandydatka w skrócie' }) });
  await expect(card).toContainText('Kandydatka: Pani Dostawa');
  await expect(card).toContainText('Kontekst: kwiaty po randce');
  await expect(card.locator('li')).toHaveText(['1.3.5 Określenie pożądanej wartości (AA)']);
});

test('„Narzędzia”: DevTools and the Elements panel in English, autofill, the three test sets', async ({ page }) => {
  await page.goto('/dates/05');
  await expect(page.locator('main')).toContainText('Narzędzia: DevTools (panel Elements), autouzupełnianie w przeglądarce, czytniki ekranu: NVDA + Chrome, VoiceOver + Chrome, TalkBack + Chrome');
  await expect(page.locator('main [lang="en"]', { hasText: 'Elements' }).first()).toBeVisible();
});

test('„Jak ocenić?”: no red flag in this area, a misleading field type in the yellow flag, P-02 in „Do przegadania” (D-078, D-090, D-092)', async ({ page }) => {
  await page.goto('/dates/05');
  const items = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak ocenić?', level: 2 }) }).locator('li');
  await expect(items).toHaveCount(3);
  await expect(items.nth(0)).toContainText('Czerwona flaga (Krytyczny): w tym obszarze wytyczne jej nie przewidują.');
  await expect(items.nth(1)).toContainText('Żółta flaga (Znaczący): brak atrybutu autocomplete albo nieprawidłowa wartość. Albo typ pola nie pasuje do danych i wprowadza w błąd (np. numer telefonu w polu liczbowym).');
  await expect(items.nth(2)).toHaveText(/Do przegadania \(Marginalny\): wartości autocomplete są poprawne, ale niekompletne, np\. brakuje ich w polu mniej ważnym dla użytkownika\.$/);
});

test('six test cards: test link and verdict group; 5F has no corrected version', async ({ page }) => {
  await page.goto('/dates/05');
  for (const [id, title, , hasFixed] of TESTS) {
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await expect(card.getByRole('heading', { level: 3 })).toHaveText(`Test ${id}: ${title}`);
    await expect(card.getByRole('link', { name: `Wersja do testu ${id}` })).toHaveAttribute('href', `/demo/05/${id.toLowerCase()}`);
    await expect(card.getByRole('group', { name: `Twój werdykt: test ${id}` })).toBeVisible();
    const fixed = card.getByRole('link', { name: `Wersja poprawiona, test ${id}` });
    if (hasFixed) await expect(fixed).toHaveAttribute('href', `/demo/05/${id.toLowerCase()}-fixed`);
    else await expect(fixed).toHaveCount(0);
  }
});

for (const [id, , flag] of TESTS) {
  test(`${id}: Ally’s answer is „${flag}”`, async ({ page }) => {
    await page.goto('/dates/05');
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await card.getByRole('group', { name: `Twój werdykt: test ${id}` }).getByRole('radio', { name: flag }).check();
    await card.locator('[data-compare]').click();
    await expect(card.locator('[data-compare-status]')).toHaveText('Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.');
  });
}

test('5D and 5F: the boxes without a title at the verdict', async ({ page }) => {
  await page.goto('/dates/05');
  const d = page.locator('#ally-5d');
  await d.locator('summary').click();
  await expect(d).toContainText('Kryterium 1.3.5 dotyczy atrybutu autocomplete, a ten jest tu poprawny.');
  await expect(d).toContainText('„Numer telefonu to nie liczba do podkręcania.');
  const f = page.locator('#ally-5f');
  await f.locator('summary').click();
  await expect(f).toContainText('Treść liściku czy kolor wstążki to nie dane osobowe');
});

test('cheat sheet: 1.3.5, H98, F107 and the links (external, D-049)', async ({ page }) => {
  await page.goto('/dates/05');
  const sheet = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Ściąga', level: 2 }) });
  await expect(sheet).toContainText('H98');
  await expect(sheet).toContainText('F107');
  for (const name of ['Lista wartości autocomplete w WCAG', 'MDN, <input type="tel">', 'GOV.UK Design System, numery telefonów', 'GOV.UK, dlaczego zrezygnowano z type="number"']) {
    await expect(sheet.getByRole('link', { name: new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`) })).toHaveAttribute('target', '_blank');
  }
});

test('the date list: date 5 has its link, no longer „wkrótce”', async ({ page }) => {
  await page.goto('/dates');
  await expect(page.locator('main').getByRole('link', { name: 'Przejdź do randki 5' })).toHaveAttribute('href', '/dates/05');
});

test('navigation: previous date 4, next date 6', async ({ page }) => {
  await page.goto('/dates/05');
  const nav = page.getByRole('navigation', { name: 'Poprzednia i następna randka' });
  await expect(nav.getByRole('link', { name: /Poprzednia randka/ })).toHaveAttribute('href', '/dates/04');
  await expect(nav.getByRole('link', { name: /Następna randka/ })).toHaveAttribute('href', '/dates/06');
});

test('D-092: the description says the field type alone is not enough; „Jak sprawdzić?” warns that browsers guess by labels', async ({ page }) => {
  await page.goto('/dates/05');
  await expect(page.locator('main')).toContainText('Sam właściwy typ pola (type="email", type="tel") nie wystarczy, żeby spełnić to kryterium, ponieważ szczegółowe przeznaczenie pola określa atrybut autocomplete.');
  await expect(page.locator('main')).toContainText('Przeglądarka może proponować dane także w polach bez autocomplete, zgadując po etykietach, dlatego zawsze sprawdź atrybut w DevTools.');
  const d = page.locator('#ally-5d');
  await d.locator('summary').click();
  await expect(d.locator('li')).toContainText('Żółta flaga (Znaczący): autocomplete jest poprawny, ale typ pola wprowadza w błąd');
  await expect(d).toContainText('Mimo to dajemy żółtą flagę');
});
