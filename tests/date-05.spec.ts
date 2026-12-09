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
  await expect(page.locator('main')).toContainText('Narzędzia: DevTools (panel Elements), autouzupełnianie w przeglądarce, czytnik ekranu na komputerze i na telefonie (zalecane oba, minimum jeden) · Jak obsługiwać czytnik ekranu');
  await expect(page.locator('main [lang="en"]', { hasText: 'Elements' }).first()).toBeVisible();
});

test('„Jak ocenić?”: red flag hardly ever given, a misleading field type in the yellow flag, P-02 in „Do przegadania” (D-078, D-090, D-092, D-094)', async ({ page }) => {
  await page.goto('/dates/05');
  const items = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak ocenić?', level: 2 }) }).locator('li');
  await expect(items).toHaveCount(3);
  await expect(items.nth(0)).toContainText('Czerwona flaga (Krytyczny): raczej nie przyznawany, nawet zły atrybut autocomplete nie blokuje użytkownika, a jedynie może znacznie utrudnić wprowadzanie danych.');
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

test('5D: „Z życia audytora” at the verdict (D-094); 5F: the box without a title, Ally: „od serca”', async ({ page }) => {
  await page.goto('/dates/05');
  const d = page.locator('#ally-5d');
  await d.locator('summary').click();
  await expect(d).toContainText('Z życia audytora');
  await expect(d).toContainText('Kryterium 1.3.5 dotyczy atrybutu autocomplete, a ten jest tu poprawny, jednak jest zastosowany na złym typie pola (type="number") i dlatego dajemy żółtą flagę. Argument o klawiaturze numerycznej na telefonie nas nie przekonuje: wersja poprawiona używa type="tel" i na telefonie nadal pokazuje klawiaturę numeryczną.');
  await expect(d).toContainText('„Numer telefonu to nie liczba do podkręcania.');
  const f = page.locator('#ally-5f');
  await f.locator('summary').click();
  await expect(f).toContainText('Treść liściku czy kolor wstążki to nie dane osobowe');
  await expect(f).toContainText('Treść liściku zawsze warto napisać od serca.');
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
  await expect(d).toContainText('dlatego dajemy żółtą flagę');
});

test('D-094: „Jak sprawdzić?” points 3 and 4, the 5A verdict', async ({ page }) => {
  await page.goto('/dates/05');
  const main = page.locator('main');
  await expect(main).toContainText('Sprawdź autouzupełnianie w przeglądarce. Zapisz w przeglądarce adres, może być fikcyjny, z ramki „Twoja notatka” na widoku testu, kliknij pole');
  await expect(main).toContainText('Zły typ utrudnia obsługę pola i może przekazać złą rolę do technologii wspomagającej, więc dotyczy kryterium 4.1.2 (Nazwa, rola, wartość).');
  const a = page.locator('#ally-5a');
  await a.locator('summary').click();
  await expect(a.locator('li')).toContainText('Żółta flaga (Znaczący): pola z danymi osobowymi nie mają atrybutu autocomplete, więc przeglądarka nie wie, jakie dane podpowiedzieć, może zgadywać po etykietach i podpowiedzieć źle.');
});
