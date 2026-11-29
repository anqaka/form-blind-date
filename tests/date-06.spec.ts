/**
 * „Twoja kolej” on /dates/06: Ally's answers per platform for test 6A (scenario 4.6).
 * macOS was confirmed in the pilot (on VoiceOver + Brave, 2026-11-29; the setup is now VoiceOver + Chrome, D-047): a normal 🟡 verdict.
 * Android is still a prediction.
 */
import { test, expect } from '@playwright/test';

const PLATFORM_KEY = 'form-blind-date:v1:platform';

for (const [platform, message] of [
  ['macos', 'Zgadza się z werdyktem Ally. Zobacz uzasadnienie poniżej.'],
  ['android', 'Przewidywany werdykt Ally dla tej platformy: 🟡 Żółta flaga (do potwierdzenia). Zgadza się z Twoim.'],
] as const) {
  test(`6A on ${platform}: yellow flag compared with Ally`, async ({ page }) => {
    await page.goto('/dates/06');
    await page.evaluate(([key, value]) => localStorage.setItem(key, value), [PLATFORM_KEY, platform]);
    await page.reload();
    const group = page.getByRole('group', { name: 'Twój werdykt: test 6A' });
    await group.getByRole('radio', { name: 'Żółta flaga' }).check();
    await page.locator('#test-6a [data-compare]').click();
    await expect(page.locator('#test-6a [data-compare-status]')).toHaveText(message);
  });
}

test('6A macOS verdict is confirmed: no „przewidywana” note', async ({ page }) => {
  await page.goto('/dates/06');
  const macos = page.locator('#test-6a details li').filter({ hasText: 'macOS (VoiceOver + Chrome)' });
  await expect(macos).toContainText('Strzałki otwierają listę, więc wybór jest możliwy');
  await expect(macos).not.toContainText('przewidywana');
});

test('platform labels (D-047): VoiceOver + Chrome for macOS, the saved id „macos” still works', async ({ page }) => {
  await page.goto('/dates/06');
  await page.evaluate((key) => localStorage.setItem(key, 'macos'), PLATFORM_KEY);
  await page.reload();
  await expect(page.locator('[data-platform-name]')).toHaveText('VoiceOver + Chrome');
  const inline = page.locator('[data-your-turn]');
  await inline.getByRole('button', { name: 'Zmień' }).click();
  await expect(inline.getByRole('radio', { name: 'VoiceOver + Chrome' })).toBeChecked();
  await expect(page.getByText('VoiceOver + Brave')).toHaveCount(0);
});
