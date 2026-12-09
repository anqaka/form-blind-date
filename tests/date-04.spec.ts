/**
 * Date page /dates/04 (docs/scenarios/date-04.md, section 2; D-067, D-073).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';

const TESTS = [
  ['4A', 'Podpis tylko na zdjęciu', 'Czerwona flaga'],
  ['4B', 'Przedstawia się jako input_23', 'Czerwona flaga'],
  ['4C', 'Podpowiedź z widzenia', 'Żółta flaga'],
  ['4D', 'Każdy sobie', 'Żółta flaga'],
  ['4E', 'Gwiazdki dla ozdoby', 'Żółta flaga'],
  ['4F', 'Grafik bez podpisów', 'Czerwona flaga'],
  ['4G', 'Echo', null],
] as const;

test('h1 with „Catfishing” in English, candidate card with three criteria and „Powiązane: 2.5.3” (D-067)', async ({ page }) => {
  await page.goto('/dates/04');
  const h1 = page.getByRole('heading', { level: 1 });
  await expect(h1).toHaveText('Randka 4: „Catfishing”');
  await expect(h1.locator('[lang="en"]')).toHaveText('Catfishing');
  const card = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kandydat w skrócie' }) });
  await expect(card).toContainText('Kandydat: Pan Profil');
  await expect(card).toContainText('Kontekst: profil w aplikacji randkowej');
  await expect(card.locator('li')).toHaveText([
    '1.3.1 Informacje i relacje (A)',
    '3.3.2 Etykiety lub instrukcje (A)',
    '4.1.2 Nazwa, rola, wartość (A)',
    'Powiązane: 2.5.3 Etykieta w nazwie (A)',
  ]);
});

test('a sentence under the h1 explains „catfishing”, before „Kandydat w skrócie”', async ({ page }) => {
  await page.goto('/dates/04');
  const lead = page.locator('h1 + p');
  await expect(lead).toHaveText('Catfishing to udawanie w sieci kogoś innego, np. profil randkowy ze zdjęciami, które nie pasują do osoby po drugiej stronie.');
  await expect(lead.locator('[lang="en"]')).toHaveText('Catfishing');
});

test('„Narzędzia” starts with „skanery dostępności” and its „?” button (D-055); point 1 has one too', async ({ page }) => {
  await page.goto('/dates/04');
  await expect(page.locator('main')).toContainText(/Narzędzia:\s*skanery dostępności/);
  const howTo = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak sprawdzić?', level: 2 }) });
  await expect(howTo.getByRole('button', { name: 'Co to jest skaner dostępności?' })).toHaveCount(2);
  await expect(howTo).toContainText('sprawdź, czy nie zgłasza błędów dotyczących pól formularzy.');
});

test('„Jak sprawdzić?” (D-091): the required step names aria-required only; required is in „Z życia audytora”', async ({ page }) => {
  await page.goto('/dates/04');
  const howTo = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak sprawdzić?', level: 2 }) });
  await expect(howTo.locator('li', { hasText: 'Pola obowiązkowe:' })).toHaveText('Pola obowiązkowe: są oznaczone wizualnie (z wyjaśnieniem oznaczenia) i w kodzie (aria-required).');
  const box = howTo.locator('aside, section, div').filter({ has: page.getByRole('heading', { name: 'Z życia audytora', level: 3 }) }).last();
  await expect(box).toContainText('Pola obowiązkowe w kodzie oznacza też atrybut required. Działa prawie tak samo jak aria-required, ale dodatkowo włącza walidację przeglądarki');
  await expect(box).toContainText('To też może działać dobrze, ale trzeba je sprawdzić z czytnikiem ekranu i klawiaturą.');
});

test('„Jak ocenić?”: P-16 (D-073), non-unique labels as in date 3', async ({ page }) => {
  await page.goto('/dates/04');
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak ocenić?', level: 2 }) });
  const items = section.locator('li');
  await expect(items).toHaveCount(3);
  await expect(items.nth(0)).toContainText('Czerwona flaga (Krytyczny): brak etykiety, etykieta podana wyłącznie wizualnie, etykieta w kodzie różni się od widocznej albo etykieta nie jest unikalna i nie jest możliwa do zrozumienia nawet z kontekstu.');
  await expect(items.nth(1)).toContainText('etykieta nie jest unikalna, ale pola da się odróżnić z kontekstu, albo etykieta (nie placeholder) przestaje być widoczna przy interakcji.');
  await expect(items.nth(2)).toContainText('Do przegadania (Marginalny): etykieta jest odczytywana dwa razy');
});

test('seven test cards, each with its test link, verdict group and corrected link', async ({ page }) => {
  await page.goto('/dates/04');
  for (const [id, title] of TESTS) {
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await expect(card.getByRole('heading', { level: 3 })).toHaveText(`Test ${id}: ${title}`);
    await expect(card.getByRole('link', { name: `Wersja do testu ${id}` })).toHaveAttribute('href', `/demo/04/${id.toLowerCase()}`);
    await expect(card.getByRole('group', { name: `Twój werdykt: test ${id}` })).toBeVisible();
    await expect(card.getByRole('link', { name: `Wersja poprawiona, test ${id}` })).toHaveAttribute('href', `/demo/04/${id.toLowerCase()}-fixed`);
  }
});

for (const [id, , flag] of TESTS) {
  if (!flag) continue;
  test(`${id}: Ally’s answer is „${flag}”`, async ({ page }) => {
    await page.goto('/dates/04');
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await card.getByRole('group', { name: `Twój werdykt: test ${id}` }).getByRole('radio', { name: flag }).check();
    await card.locator('[data-compare]').click();
    await expect(card.locator('[data-compare-status]')).toHaveText('Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.');
  });
}

test('4B verdict names KS 2.5.3 (PO, after the tests)', async ({ page }) => {
  await page.goto('/dates/04');
  await page.locator('#ally-4b summary').click();
  await expect(page.locator('#ally-4b li')).toContainText(
    'osoba sterująca głosem nie może wywołać pola po nazwie. Narusza też KS 2.5.3 Etykieta w nazwie: nazwa w kodzie nie zawiera widocznej etykiety „E-mail”.',
  );
});

test('4D verdict: the question is not linked to the group (PO, after the tests)', async ({ page }) => {
  await page.goto('/dates/04');
  await page.locator('#ally-4d summary').click();
  await expect(page.locator('#ally-4d li')).toHaveText(
    /Żółta flaga \(Znaczący\):\s*przyciski opcji nie są poprawnie zgrupowane, bo pytanie nie jest powiązane z grupą w kodzie\. Opcje działają, ale użytkownik czytnika nie słyszy pytania, na które odpowiada\. Może je znaleźć, czytając tekst nad opcjami i zgadywać, że chodzi właśnie o to pytanie\./,
  );
});

test('4G verdicts per platform: Windows green, one „Do przegadania” for macOS and Android, a box on why', async ({ page }) => {
  await page.goto('/dates/04');
  await page.locator('#ally-4g summary').click();
  const items = page.locator('#ally-4g li');
  await expect(items).toHaveCount(2);
  await expect(items.nth(0)).toContainText('Zielona flaga: NVDA + Chrome (Windows)NVDA nie powtarza opisu, który brzmi tak samo jak nazwa pola, więc etykieta jest odczytywana tylko raz.');
  await expect(items.nth(1)).toContainText(
    'Do przegadania (Marginalny): VoiceOver + Chrome (macOS) i TalkBack + Chrome (Android)Etykieta jest odczytywana kilka razy: VoiceOver mówi „e-mail” trzy razy, TalkBack dwa.',
  );
  await expect(page.locator('#ally-4g')).toContainText(
    'Zielona flaga dla NVDA nie znaczy, że kod jest w porządku. Pole nadal ma zbędne powiązanie opisu z etykietą, tylko NVDA je pomija. Dlatego nie oceniamy kodu po jednym czytniku.',
  );
});

for (const [flag, message] of [
  ['Zielona flaga', 'Zgadza się z werdyktem Ally dla: Windows (NVDA + Chrome). Na macOS z VoiceOver i na Androidzie z TalkBack Ally widzi to inaczej. Zobacz dlaczego poniżej.'],
  ['Do przegadania', 'Zgadza się z werdyktem Ally dla: macOS (VoiceOver + Chrome), Android (TalkBack + Chrome). Na Windowsie z NVDA Ally widzi to inaczej. Zobacz dlaczego poniżej.'],
  ['Czerwona flaga', 'Ally widzi to inaczej. Zobacz werdykty dla poszczególnych platform poniżej.'],
] as const) {
  test(`4G: ${flag} compared with Ally's per-platform verdicts (D-058)`, async ({ page }) => {
    await page.goto('/dates/04');
    await page.getByRole('group', { name: 'Twój werdykt: test 4G' }).getByRole('radio', { name: flag }).check();
    await page.locator('#test-4g [data-compare]').click();
    await expect(page.locator('#test-4g [data-compare-status]')).toHaveText(message);
  });
}

test('cheat sheet: WebAIM link in English, related 2.5.3', async ({ page }) => {
  await page.goto('/dates/04');
  const link = page.getByRole('link', { name: /WebAIM, „Accessible Form Controls”/ });
  await expect(link).toHaveAttribute('href', 'https://webaim.org/techniques/forms/controls');
  await expect(link.locator('[lang="en"]')).toHaveText('Accessible Form Controls');
  await expect(page.locator('main')).toContainText('2.5.3 Etykieta w nazwie');
});

test('navigation: previous date 3, next date 5 (a link since date 5 is built); date 4 card has „Przejdź do randki 4” on / and /dates (D-056)', async ({ page }) => {
  await page.goto('/dates/04');
  const nav = page.getByRole('navigation', { name: 'Poprzednia i następna randka' });
  await expect(nav.getByRole('link', { name: /Poprzednia randka/ })).toHaveAttribute('href', '/dates/03');
  await expect(nav.getByRole('link', { name: /Następna randka/ })).toHaveAttribute('href', '/dates/05');
  for (const path of ['/', '/dates']) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Przejdź do randki 4', exact: true })).toHaveAttribute('href', '/dates/04');
  }
});
