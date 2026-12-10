/**
 * Date page /dates/02 (docs/scenarios/date-02.md, section 2).
 * Run: pnpm test
 */
import { test, expect } from '@playwright/test';

const TESTS = [
  ['2A', 'Podaj mi datę', 'red', 'Czerwona flaga'],
  ['2B', 'Mignęło i zniknęło', 'yellow', 'Żółta flaga'],
  ['2C', 'Na samym dole strony', 'talk', 'Do przegadania'],
] as const;

test('h1, candidate card with one criterion', async ({ page }) => {
  await page.goto('/dates/02');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Randka 2: „Nie wiem, czego ode mnie oczekujesz”');
  const card = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Kandydatka w skrócie' }) });
  await expect(card).toContainText('Kandydatka: Pani Rezerwacja');
  await expect(card.locator('li')).toHaveText([/3\.3\.2 Etykiety lub instrukcje/]);
});

test('„Jak sprawdzić?”: only the screen reader part as tools, the test sets line with „Na czym testować?” (D-102); no „Pola obowiązkowe” step (D-091)', async ({ page }) => {
  await page.goto('/dates/02');
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak sprawdzić?', level: 2 }) });
  await expect(section.locator('[data-steps-tools]')).toHaveText('Narzędzia: narzędzie do kontrastu, czytnik ekranu na komputerze i na telefonie (zalecane oba, minimum jeden). Jak obsługiwać czytnik ekranu');
  await expect(section.getByRole('link', { name: 'Na czym testować?' })).toHaveAttribute('href', '/test-setups');
  await expect(section).not.toContainText('Pola obowiązkowe:');
});

test('„Jak ocenić?”: red flag, yellow flag, „Do przegadania”', async ({ page }) => {
  await page.goto('/dates/02');
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Jak ocenić?', level: 2 }) });
  const items = section.locator('li');
  await expect(items).toHaveCount(3);
  await expect(items.nth(0)).toContainText('Czerwona flaga (Krytyczny): brakuje informacji o wymaganym formacie');
  await expect(items.nth(1)).toContainText('Żółta flaga (Znaczący): brakuje części informacji');
  await expect(items.nth(2)).toContainText('Do przegadania (Marginalny): informacje są podane, ale trudno je znaleźć');
});

test('three test cards, each with its test link and corrected link', async ({ page }) => {
  await page.goto('/dates/02');
  for (const [id, title] of TESTS) {
    const card = page.locator(`#test-${id.toLowerCase()}`);
    await expect(card.getByRole('heading', { level: 3 })).toHaveText(`Test ${id}: ${title}`);
    await expect(card.getByRole('link', { name: `Wersja do testu ${id}` })).toHaveAttribute('href', `/demo/02/${id.toLowerCase()}`);
    await expect(card.getByRole('link', { name: `Wersja poprawiona, test ${id}` })).toHaveAttribute('href', `/demo/02/${id.toLowerCase()}-fixed`);
  }
});

test('Ally’s answers: 2A red, 2B yellow, 2C „Do przegadania”', async ({ page }) => {
  await page.goto('/dates/02');
  for (const [id, , , label] of TESTS) {
    const group = page.getByRole('group', { name: `Twój werdykt: test ${id}` });
    await group.getByRole('radio', { name: label }).check();
    await page.locator(`#test-${id.toLowerCase()} [data-compare]`).click();
    await expect(page.locator(`#test-${id.toLowerCase()} [data-compare-status]`)).toHaveText('Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.');
  }
});

test('2A: „Z życia audytora” box inside „Werdykt swatki Ally”, after Ally’s comment', async ({ page }) => {
  await page.goto('/dates/02');
  const details = page.locator('#ally-2a');
  await details.locator('summary').click();
  const box = details.getByRole('heading', { name: 'Z życia audytora' });
  await expect(box).toBeVisible();
  await expect(details).toContainText('VoiceOver i TalkBack pomijają kropki i czytają „DDMMRRRR”');
  await expect(details).toContainText('Dlatego format najlepiej opisać słowami, a zapis symbolami dodać jako uzupełnienie.');
  for (const word of ['VoiceOver', 'TalkBack']) await expect(details.locator('[lang="en"]', { hasText: word })).toHaveCount(1);
  const text = await details.innerText();
  expect(text.indexOf('Format, który zna tylko jedna strona')).toBeLessThan(text.indexOf('Z życia audytora'));
});

test('cheat sheet: 3.3.2, four techniques, the W3C tutorial as an external link', async ({ page }) => {
  await page.goto('/dates/02');
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Ściąga', level: 2 }) });
  for (const code of ['G89', 'G184', 'G131', 'ARIA1']) await expect(section).toContainText(code);
  const link = section.getByRole('link', { name: /Form Instructions/ });
  await expect(link).toHaveAttribute('href', 'https://www.w3.org/WAI/tutorials/forms/instructions/');
  await expect(link).toHaveAttribute('target', '_blank');
});

test('navigation: previous date 1 and next date 3 (built in package B, D-069); date 2 is a link on / and /dates', async ({ page }) => {
  await page.goto('/dates/02');
  const nav = page.getByRole('navigation', { name: 'Poprzednia i następna randka' });
  await expect(nav.getByRole('link', { name: /Poprzednia randka/ })).toHaveAttribute('href', '/dates/01');
  await expect(nav.getByRole('link', { name: /Następna randka/ })).toHaveAttribute('href', '/dates/03');
  for (const path of ['/', '/dates']) {
    await page.goto(path);
    await expect(page.locator('main a[href="/dates/02"]').first()).toBeVisible();
  }
});
