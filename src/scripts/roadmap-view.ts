import { pageLocale } from '../lib/i18n';
import { percentDone, readProgress, toggleTopic } from '../lib/progress';
import { t } from '../lib/ui';

const root = document.querySelector<HTMLElement>('#roadmap');
const panel = document.querySelector<HTMLElement>('#rv-panel');
const backdrop = document.querySelector<HTMLElement>('#rv-backdrop');
const title = document.querySelector<HTMLElement>('#rv-panel-title');
const body = document.querySelector<HTMLElement>('#rv-panel-body');
const doneButton = document.querySelector<HTMLButtonElement>('#rv-done');
const closeButton = document.querySelector<HTMLButtonElement>('#rv-close');
const bar = document.querySelector<HTMLProgressElement>('#rv-bar');
const label = document.querySelector<HTMLElement>('#rv-progress-label');

if (root && panel && backdrop && title && body && doneButton && closeButton) {
  const locale = pageLocale();
  const slug = root.dataset['slug'] ?? '';
  const total = Number(root.dataset['total'] ?? 0);
  const nodes = [...root.querySelectorAll<HTMLButtonElement>('.rv-node')];
  let openId: string | null = null;
  const sheet = matchMedia('(max-width: 899px)');

  const nodeFor = (id: string): HTMLButtonElement | undefined =>
    nodes.find((n) => n.dataset['topic'] === id);

  function paint(): void {
    const done = readProgress(slug);
    let count = 0;
    for (const node of nodes) {
      const isDone = done.has(node.dataset['topic'] ?? '');
      if (isDone) count += 1;
      node.classList.toggle('is-done', isDone);
      const marker = node.querySelector<HTMLElement>('.rv-done-label');
      if (marker) marker.hidden = !isDone;
    }
    for (const link of document.querySelectorAll<SVGElement>('.cm-topic')) {
      link.classList.toggle('is-done', done.has(link.dataset['topic'] ?? ''));
    }
    if (bar) bar.value = count;
    if (label)
      label.textContent = t(locale, 'roadmap.progress', {
        done: count,
        total,
        percent: percentDone(count, total),
      });
    if (openId && doneButton) {
      const isDone = done.has(openId);
      doneButton.setAttribute('aria-pressed', String(isDone));
      doneButton.textContent = isDone
        ? t(locale, 'roadmap.undo')
        : t(locale, 'roadmap.markDone');
    }
  }

  function open(id: string): void {
    const template = document.querySelector<HTMLTemplateElement>(
      `#topic-${CSS.escape(id)}`,
    );
    if (!template || !title || !body || !panel || !backdrop) return;
    openId = id;
    title.textContent = template.dataset['title'] ?? id;
    body.replaceChildren(template.content.cloneNode(true));
    panel.hidden = false;
    backdrop.hidden = false;
    panel.setAttribute('aria-modal', String(sheet.matches));
    history.replaceState(null, '', `#${id}`);
    paint();
    panel.focus();
  }

  function close(): void {
    if (!panel || !backdrop) return;
    const id = openId;
    openId = null;
    panel.hidden = true;
    backdrop.hidden = true;
    history.replaceState(null, '', location.pathname + location.search);
    if (id) nodeFor(id)?.focus();
  }

  for (const node of nodes) {
    node.addEventListener('click', () => open(node.dataset['topic'] ?? ''));
  }
  closeButton.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && openId) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || !openId || !sheet.matches || !panel) return;
    const focusable = [
      ...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
    ];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panel)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  });
  doneButton.addEventListener('click', () => {
    if (openId) {
      toggleTopic(slug, openId);
      paint();
    }
  });

  paint();
  const openFromHash = (): void => {
    let hash = location.hash.slice(1);
    try {
      hash = decodeURIComponent(hash);
    } catch {
      return;
    }
    if (hash && nodeFor(hash)) open(hash);
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
}
