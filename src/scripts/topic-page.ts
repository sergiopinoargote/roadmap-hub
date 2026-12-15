import { pageLocale } from '../lib/i18n';
import { readProgress, toggleTopic } from '../lib/progress';
import { t } from '../lib/ui';

const root = document.querySelector<HTMLElement>('.lesson');
const button = document.querySelector<HTMLButtonElement>('#tp-done');

if (root && button) {
  const locale = pageLocale();
  const slug = root.dataset['slug'] ?? '';
  const id = root.dataset['topic'] ?? '';

  const paint = (): void => {
    const isDone = readProgress(slug).has(id);
    button.setAttribute('aria-pressed', String(isDone));
    button.textContent = isDone
      ? t(locale, 'roadmap.undo')
      : t(locale, 'roadmap.markDone');
  };

  button.addEventListener('click', () => {
    toggleTopic(slug, id);
    paint();
  });
  paint();
}
