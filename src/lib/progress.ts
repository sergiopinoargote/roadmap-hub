type ReadStorage = Pick<Storage, 'getItem'>;
type WriteStorage = Pick<Storage, 'getItem' | 'setItem'>;

const key = (slug: string): string => `rh:progress:${slug}`;

// Used only when a storage write fails (private mode, quota), so the button still works for this visit.
const unsaved = new Map<string, Set<string>>();

function defaultStorage(): WriteStorage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

export function readProgress(
  slug: string,
  storage: ReadStorage | undefined = defaultStorage(),
): Set<string> {
  const fallback = unsaved.get(slug);
  if (fallback) return new Set(fallback);
  try {
    const raw = storage?.getItem(key(slug));
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return new Set(
      Array.isArray(parsed)
        ? parsed.filter((v): v is string => typeof v === 'string')
        : [],
    );
  } catch {
    return new Set();
  }
}

export function toggleTopic(
  slug: string,
  id: string,
  storage: WriteStorage | undefined = defaultStorage(),
): boolean {
  const done = readProgress(slug, storage);
  const nowDone = !done.has(id);
  if (nowDone) done.add(id);
  else done.delete(id);
  try {
    storage?.setItem(key(slug), JSON.stringify([...done]));
    unsaved.delete(slug);
  } catch {
    unsaved.set(slug, done);
  }
  return nowDone;
}

export function percentDone(done: number, total: number): number {
  return total === 0 ? 0 : Math.floor((done / total) * 100);
}
