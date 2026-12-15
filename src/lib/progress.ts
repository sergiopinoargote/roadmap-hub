type ReadStorage = Pick<Storage, 'getItem'>;
type WriteStorage = Pick<Storage, 'getItem' | 'setItem'>;

const key = (slug: string): string => `rh:progress:${slug}`;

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
  } catch {
    // Storage is unavailable (private mode or quota): progress just won't persist.
  }
  return nowDone;
}

export function percentDone(done: number, total: number): number {
  return total === 0 ? 0 : Math.floor((done / total) * 100);
}
