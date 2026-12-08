/**
 * „Twoja kolej” on /dates/06: Ally's answers per platform for test 6A (scenario 4.6).
 * No tester platform (D-058): the comparison says which platforms match.
 * VoiceOver and TalkBack behave the same (PO tests, 2026-12-02): one 🟡 verdict for macOS and Android (D-064).
 */
import { test, expect } from '@playwright/test';

for (const [flag, message] of [
  ['Czerwona flaga', 'Zgadza się z werdyktem Ally dla: Windows (NVDA + Chrome). Na macOS z VoiceOver i na Androidzie z TalkBack Ally widzi to inaczej. Zobacz dlaczego poniżej.'],
  ['Żółta flaga', 'Zgadza się z werdyktem Ally dla: macOS (VoiceOver + Chrome), Android (TalkBack + Chrome). Na Windowsie z NVDA Ally widzi to inaczej. Zobacz dlaczego poniżej.'],
  ['Zielona flaga', 'Ally widzi to inaczej. Zobacz werdykty dla poszczególnych platform poniżej.'],
] as const) {
  test(`6A: ${flag} compared with Ally's per-platform verdicts (D-058)`, async ({ page }) => {
    await page.goto('/dates/06');
    const group = page.getByRole('group', { name: 'Twój werdykt: test 6A' });
    await group.getByRole('radio', { name: flag }).check();
    await page.locator('#test-6a [data-compare]').click();
    await expect(page.locator('#test-6a [data-compare-status]')).toHaveText(message);
  });
}

test('6A message: VoiceOver and TalkBack marked as English (D-057)', async ({ page }) => {
  await page.goto('/dates/06');
  await page.getByRole('group', { name: 'Twój werdykt: test 6A' }).getByRole('radio', { name: 'Żółta flaga' }).check();
  await page.locator('#test-6a [data-compare]').click();
  await expect(page.locator('#test-6a [data-compare-status] [lang="en"]')).toHaveText(['VoiceOver', 'TalkBack']);
});

test('6B: one Ally verdict for all platforms, the usual messages', async ({ page }) => {
  await page.goto('/dates/06');
  const group = page.getByRole('group', { name: 'Twój werdykt: test 6B' });
  await group.getByRole('radio', { name: 'Zielona flaga' }).check();
  await page.locator('#test-6b [data-compare]').click();
  await expect(page.locator('#test-6b [data-compare-status]')).toHaveText(/^Ally widzi to inaczej: .+\. Zobacz dlaczego poniżej\.$/);
});

test('6A verdicts (D-064): Windows red, one yellow for macOS and Android, nothing predicted', async ({ page }) => {
  await page.goto('/dates/06');
  await page.locator('#ally-6a summary').click();
  const items = page.locator('#ally-6a li');
  await expect(items).toHaveCount(2);
  await expect(items.nth(0)).toContainText('Czerwona flaga (Krytyczny): NVDA + Chrome (Windows)');
  await expect(items.nth(1)).toContainText(
    'Żółta flaga (Znaczący): VoiceOver + Chrome (macOS) i TalkBack + Chrome (Android)Wybór jest możliwy, ale po zatwierdzeniu strona niespodziewanie się przeładowuje, a fokus czytnika wraca na początek strony.',
  );
  await expect(page.locator('#ally-6a')).not.toContainText('przewidywana');
});

test('no tester platform anywhere (D-058): verdict groups visible at once, clear button text', async ({ page }) => {
  for (const path of ['/', '/dates/06', '/demo/06/6a']) {
    await page.goto(path);
    await expect(page.getByRole('group', { name: 'Na czym testujesz?' })).toHaveCount(0);
    await expect(page.getByText('Testujesz na:')).toHaveCount(0);
    await expect(page.getByText('(Twoja platforma)')).toHaveCount(0);
    await expect(page.getByText('VoiceOver + Brave')).toHaveCount(0);
  }
  await page.goto('/dates/06');
  await expect(page.getByRole('group', { name: 'Twój werdykt: test 6A' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Wyczyść moje werdykty z tej randki', exact: true })).toBeVisible();
});

test('verdicts are saved per date and test, without a platform (D-058)', async ({ page }) => {
  await page.goto('/dates/06');
  await page.getByRole('group', { name: 'Twój werdykt: test 6B' }).getByRole('radio', { name: 'Żółta flaga' }).check();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('form-blind-date:v2:verdicts') ?? '[]'));
  expect(saved).toHaveLength(1);
  expect(saved[0]).toMatchObject({ date: '06', scene: '6B', link: '6b', flag: 'yellow' });
  expect(saved[0]).not.toHaveProperty('platform');
  await page.reload();
  await expect(page.getByRole('group', { name: 'Twój werdykt: test 6B' }).getByRole('radio', { name: 'Żółta flaga' })).toBeChecked();
});

test('6D (D-064): green flag is Ally\'s answer, new „Do przegadania” text', async ({ page }) => {
  await page.goto('/dates/06');
  await page.getByRole('group', { name: 'Twój werdykt: test 6D' }).getByRole('radio', { name: 'Zielona flaga' }).check();
  await page.locator('#test-6d [data-compare]').click();
  await expect(page.locator('#test-6d [data-compare-status]')).toHaveText('Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.');
  await expect(page.locator('#ally-6d')).toContainText(
    'tylko na Windows strzałki odświeżają listę przy każdej opcji. Przycisk „Pokaż miejsca” byłby wygodniejszy. Na VoiceOver i TalkBack problem nie występuje, bo wybór odbywa się w oknie wyboru.',
  );
});

test('„Jak sprawdzić?” (D-091): no radio buttons, custom components or focus return in the steps; they are in „Z życia audytora”', async ({ page }) => {
  await page.goto('/dates/06');
  const section = page.locator('section', { has: page.getByRole('heading', { name: 'Jak sprawdzić?', level: 2 }) }).first();
  await expect(section).toContainText('Mysz: kliknij w pole i pisz, zaznacz pole wyboru, zmień wartość listy.');
  await expect(section).toContainText('Dopuszczalne zmiany: jeśli zmiana kontekstu jest konieczna, sprawdź, czy użytkownik jest o niej uprzedzony');
  await expect(section.locator('li', { hasText: 'przycisków opcji' })).toHaveCount(0);
  await expect(section.locator('li', { hasText: 'Komponenty niestandardowe' })).toHaveCount(0);
  await expect(section.locator('li', { hasText: 'fokus wraca do pola' })).toHaveCount(0);
  const box = section.locator('aside, section, div').filter({ has: page.getByRole('heading', { name: 'Z życia audytora', level: 3 }) }).last();
  await expect(box).toContainText('W formularzach spotkasz też przyciski opcji i komponenty niestandardowe');
  await expect(box).toContainText('To też może działać dobrze, ale trzeba je sprawdzić z czytnikiem ekranu i klawiaturą.');
  await expect(box).toContainText('fokus wraca do pola, które wypełniasz, a czytnik ekranu ogłasza zmianę');
});
