import { pageLocale } from '../lib/i18n';
import { t } from '../lib/ui';

const KEY = 'rh:theme';

function effectiveTheme(): 'light' | 'dark' {
  const set = document.documentElement.dataset['theme'];
  if (set === 'light' || set === 'dark') return set;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function label(button: HTMLElement): void {
  const locale = pageLocale();
  button.textContent =
    effectiveTheme() === 'dark' ? t(locale, 'theme.light') : t(locale, 'theme.dark');
}

const button = document.querySelector<HTMLElement>('[data-theme-toggle]');
if (button) {
  label(button);
  button.addEventListener('click', () => {
    const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset['theme'] = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Theme just won't persist.
    }
    label(button);
  });
}
