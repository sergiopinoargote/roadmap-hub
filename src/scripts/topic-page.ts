import { pageLocale } from '../lib/i18n';
import { percentDone, readProgress, toggleTopic } from '../lib/progress';
import { t } from '../lib/ui';

const root = document.querySelector<HTMLElement>('.lesson');
const button = document.querySelector<HTMLButtonElement>('#tp-done');

if (root && button) {
  const locale = pageLocale();
  const slug = root.dataset['slug'] ?? '';
  const id = root.dataset['topic'] ?? '';
  const links = [...document.querySelectorAll<HTMLElement>('.ls-link')];
  const bar = document.querySelector<HTMLProgressElement>('#ls-bar');
  const label = document.querySelector<HTMLElement>('#ls-label');

  const paint = (): void => {
    const done = readProgress(slug);
    button.setAttribute('aria-pressed', String(done.has(id)));
    button.textContent = done.has(id)
      ? t(locale, 'roadmap.undo')
      : t(locale, 'roadmap.markDone');
    let count = 0;
    for (const link of links) {
      const isDone = done.has(link.dataset['topic'] ?? '');
      if (isDone) count += 1;
      link.classList.toggle('is-done', isDone);
    }
    if (bar) bar.value = count;
    if (label) {
      label.textContent = t(locale, 'roadmap.progress', {
        done: count,
        total: links.length,
        percent: percentDone(count, links.length),
      });
    }
  };

  button.addEventListener('click', () => {
    toggleTopic(slug, id);
    paint();
  });
  paint();

  // On small screens the lesson list starts folded so the lesson comes first.
  const list = document.querySelector<HTMLDetailsElement>('.ls');
  if (list && matchMedia('(max-width: 59.99rem)').matches) list.open = false;

  // Code blocks get the language name and a copy button.
  for (const pre of document.querySelectorAll<HTMLPreElement>(
    '.lesson-body pre',
  )) {
    const code = pre.querySelector('code');
    if (!code) continue;
    const language =
      [...code.classList].find((c) => c.startsWith('language-'))?.slice(9) ??
      'txt';
    const wrap = document.createElement('div');
    wrap.className = 'code-block';
    const head = document.createElement('div');
    head.className = 'code-head';
    const name = document.createElement('span');
    name.textContent = language;
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'code-copy';
    copy.textContent = t(locale, 'code.copy');
    copy.addEventListener('click', () => {
      const text = code.textContent ?? '';
      navigator.clipboard
        .writeText(text)
        .then(
          () => {
            copy.textContent = t(locale, 'code.copied');
          },
          () => {
            copy.textContent = t(locale, 'code.failed');
          },
        )
        .finally(() => {
          setTimeout(() => {
            copy.textContent = t(locale, 'code.copy');
          }, 1800);
        });
    });
    head.append(name, copy);
    pre.replaceWith(wrap);
    wrap.append(head, pre);
  }
}
