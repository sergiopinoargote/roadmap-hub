const KEY = 'rh:theme';

function effectiveTheme(): 'light' | 'dark' {
  const set = document.documentElement.dataset['theme'];
  if (set === 'light' || set === 'dark') return set;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function label(button: HTMLElement): void {
  button.textContent =
    effectiveTheme() === 'dark' ? 'Light theme' : 'Dark theme';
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
