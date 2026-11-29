/**
 * „Twoja kolej” on /dates/06: Ally's answers per platform for test 6A (scenario 4.6).
 * macOS was confirmed in the pilot (VoiceOver + Brave, 2026-11-29): a normal 🟡 verdict.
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
  const macos = page.locator('#test-6a details li').filter({ hasText: 'macOS (VoiceOver + Brave)' });
  await expect(macos).toContainText('Strzałki otwierają listę, więc wybór jest możliwy');
  await expect(macos).not.toContainText('przewidywana');
});
