/**
 * Shared checks for the date 5 address form „Gdzie wysłać kwiaty?” (docs/scenarios/date-05.md, 3.2–3.3).
 * Not a test file itself (no .spec).
 */
import { test, expect, type Page } from '@playwright/test';
import { mainHtml, expectFrame, axeRuleIds, stepsText, expectNarrowOk, expectDemoLinks } from './demo';

export const BASE = {
  pole1: ['Imię', 'text', 'given-name'],
  pole2: ['Nazwisko', 'text', 'family-name'],
  pole3: ['Ulica i numer', 'text', 'address-line1'],
  pole4: ['Numer mieszkania', 'text', 'address-line2'],
  pole5: ['Kod pocztowy', 'text', 'postal-code'],
  pole6: ['Miasto', 'text', 'address-level2'],
  pole7: ['Telefon do kuriera', 'tel', 'tel-national'],
  pole8: ['E-mail do potwierdzenia', 'email', 'email'],
} as const;

/** Every field's label, type and autocomplete (null = no attribute), plus the form's autocomplete. */
export const fieldAttrs = (page: Page) =>
  page.evaluate(() => ({
    form: document.querySelector('[data-demo-05-address] form')!.getAttribute('autocomplete'),
    fields: [...document.querySelectorAll<HTMLInputElement>('[data-demo-05-address] input')].map((i) => [
      i.id,
      document.querySelector(`label[for="${i.id}"]`)!.textContent!.trim(),
      i.type,
      i.getAttribute('autocomplete'),
    ]),
  }));

export const baseAttrs = () => Object.entries(BASE).map(([id, [label, type, ac]]) => [id, label, type, ac]);

/** D-092: the PO's readings of the field „Imię” with autocomplete, and the closing note on autofilled data. */
export const AUTOFILL_READERS: [string, string][] = [
  ['NVDA', '„Imię, pole edycji, z autouzupełnieniem”'],
  ['VoiceOver', '„Imię, pole edycji, menu wyskakujące, edycja tekstu z menu formularzy”'],
  ['TalkBack', '„Imię, pole edycji”, nad klawiaturą pokazują się alternatywne opcje wypełnienia.'],
];
export const AUTOFILL_NOTE = 'Gdy pola zostaną wypełnione automatycznie, niektóre czytniki informują, że dane trzeba sprawdzić: „do potwierdzenia”.';
/** Test versions without autocomplete (5A, 5C): the readings from other dates. */
export const PLAIN_READERS: [string, string][] = [
  ['NVDA i TalkBack', '„Imię, pole edycji”'],
  ['VoiceOver', '„Imię, edycja tekstu”'],
];

export const status = (page: Page) => page.locator('[data-demo-05-address] [data-status]');
export const button = (page: Page) => page.getByRole('button', { name: 'Wyślij kwiaty' });

/** The tests every pair 5A–5E shares: frame, „Twoja notatka”, base attributes in the corrected version, links, steps, axe, 320 px. */
export const pairTests = (id: string, title: string, context: string) => {
  const slug = id.toLowerCase();
  const TEST = `/demo/05/${slug}`;
  const FIXED = `${TEST}-fixed`;
  for (const [path, version] of [[TEST, 'Wersja do testu'], [FIXED, 'Wersja poprawiona']] as const) {
    test(`${path}: frame, context, „Twoja notatka” with the saved-address help`, async ({ page }) => {
      await expectFrame(page, path, `Test ${id}: ${title} · ${version} · Randka w ciemno z formularzem`, 'Gdzie wysłać kwiaty?', 'Randka 5');
      await expect(page.getByText(context, { exact: true })).toBeVisible();
      const note = page.getByRole('region', { name: 'Twoja notatka' });
      await expect(note).toContainText('Dane do demo, fikcyjne. Zapisz je w przeglądarce jako adres, żeby sprawdzić autouzupełnianie.');
      await expect(note.locator('dd')).toHaveText(['Ola', 'Testowa', 'ul. Kwiatowa 12', '3', '00-001', 'Warszawa', '600 100 200', 'ola.test@example.com']);
      const how = note.locator('details');
      await expect(how.locator('summary')).toHaveText('Jak zapisać adres w przeglądarce?');
      await how.locator('summary').click();
      await expect(how).toContainText('Ustawienia → Autouzupełnianie i hasła → Dane kontaktowe, Adresy → Dodaj. W polu adresu wpisz „ul. Kwiatowa 12”, a numer mieszkania „3” w drugiej linii wewnątrz pola adresu.');
      // The section „Autouzupełnianie w przeglądarce” on „Narzędzia” (D-078).
      await expect(how.getByRole('link', { name: '„Narzędzia”' })).toHaveAttribute('href', '/tools#autouzupelnianie');
    });

    test(`${path}: sending says where the flowers go, focus stays on the button`, async ({ page }) => {
      await page.goto(path);
      await button(page).click();
      await expect(status(page)).toHaveText(/^Kwiaty w drodze\. Pani Dostawa trochę zgaduje adres\./);
      await page.locator('#pole1').fill('Ola');
      await page.locator('#pole6').fill('Warszawa');
      await button(page).click();
      await expect(status(page)).toHaveText(/^Kwiaty w drodze do: Ola, Warszawa\./);
      await expect(button(page)).toBeFocused();
      await expect(status(page)).toHaveAttribute('aria-atomic', 'true');
    });
  }

  test(`${id}, corrected version: every field has its base type and autocomplete (3.3)`, async ({ page }) => {
    await page.goto(FIXED);
    const attrs = await fieldAttrs(page);
    expect(attrs.form).toBeNull();
    expect(attrs.fields).toEqual(baseAttrs());
  });

  test(`${id}: links (D-040, D-042, D-060)`, async ({ page }) => {
    await expectDemoLinks(page, 5, slug, 'kandydatkę');
  });

  test(`${id}: „Co sprawdzić”, tools first, the same on both pages`, async ({ page }) => {
    const steps = await stepsText(page, TEST);
    const groups = ['Narzędzia:', 'Mysz:', 'Klawiatura (bez czytnika ekranu):', 'Czytnik ekranu:'].map((g) => steps.indexOf(g));
    expect(groups.every((g) => g >= 0)).toBe(true);
    expect([...groups].sort((a, b) => a - b)).toEqual(groups);
    expect(await stepsText(page, FIXED)).toBe(steps);
  });

  test(`${id}: axe finds nothing in either version`, async ({ page }) => {
    expect(await axeRuleIds(page, TEST)).toEqual([]);
    expect(await axeRuleIds(page, FIXED)).toEqual([]);
  });

  test(`${id}: 320 px and 400%: no sideways scrolling, controls at least 24 × 24 px`, async ({ page }) => {
    await expectNarrowOk(page, [TEST, FIXED]);
  });

  return { TEST, FIXED };
};

/** The two versions' <main> with the given attributes removed from the form and its fields. */
export const formHtml = (page: Page, path: string, strip: string[]) =>
  mainHtml(
    page,
    path,
    new Function(
      'main',
      `main.querySelectorAll('[data-demo-05-address] form, [data-demo-05-address] input').forEach((el) => { for (const a of ${JSON.stringify(strip)}) el.removeAttribute(a); });`,
    ) as (main: HTMLElement) => void,
  );
