/**
 * Light / dark mode (D-106).
 * - Without a choice: no data-theme on <html>, colours follow the system (prefers-color-scheme).
 * - The „Tryb ciemny” button sets data-theme="dark" or "light" and saves it in
 *   localStorage[THEME_KEY], so it holds on every page (also demos) and after reloading.
 * - The inline script in BaseLayout's <head> applies the saved choice before the first paint.
 * - aria-pressed always says the real mode, also the system one, and follows a system change while
 *   there is no choice. No live region: aria-pressed announces the change.
 * - Blocked localStorage: the choice works until the page is reloaded; nothing breaks.
 */
import { THEME_KEY } from './themeKey';

export type Theme = 'light' | 'dark';

const root = document.documentElement;
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

const chosen = (): Theme | null => {
  const value = root.dataset.theme;
  return value === 'light' || value === 'dark' ? value : null;
};

const isDark = (): boolean => (chosen() ?? (systemDark.matches ? 'dark' : 'light')) === 'dark';

const setMeta = (scheme: string) => {
  document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.setAttribute('content', scheme);
};

const sync = () => {
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(isDark()));
  });
};

document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const theme: Theme = isDark() ? 'light' : 'dark';
    root.dataset.theme = theme;
    setMeta(theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Blocked storage: the mode holds until the page is reloaded.
    }
    sync();
  });
});

systemDark.addEventListener('change', sync);

// Another tab changed the mode (or cleared the site's data).
window.addEventListener('storage', (event) => {
  if (event.key !== THEME_KEY && event.key !== null) return;
  const value = event.newValue;
  if (value === 'light' || value === 'dark') {
    root.dataset.theme = value;
    setMeta(value);
  } else {
    delete root.dataset.theme;
    setMeta('light dark');
  }
  sync();
});

sync();
