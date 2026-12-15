import { describe, expect, it } from 'vitest';
import { percentDone, readProgress, toggleTopic } from './progress';

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    getItem: (k: string) => data[k] ?? null,
    setItem: (k: string, v: string) => {
      data[k] = v;
    },
  };
}

describe('progress', () => {
  it('returns empty set when storage throws', () => {
    const storage = {
      getItem: () => {
        throw new Error('blocked');
      },
    };
    expect(readProgress('web', storage).size).toBe(0);
  });

  it('returns empty set on corrupt JSON', () => {
    const storage = memoryStorage({ 'rh:progress:web': '{not json' });
    expect(readProgress('web', storage).size).toBe(0);
  });

  it('toggleTopic adds then removes', () => {
    const storage = memoryStorage();
    expect(toggleTopic('web', 'html', storage)).toBe(true);
    expect(readProgress('web', storage).has('html')).toBe(true);
    expect(toggleTopic('web', 'html', storage)).toBe(false);
    expect(readProgress('web', storage).has('html')).toBe(false);
  });

  it('percentDone rounds down and handles zero total', () => {
    expect(percentDone(1, 3)).toBe(33);
    expect(percentDone(0, 0)).toBe(0);
    expect(percentDone(3, 3)).toBe(100);
  });

  it('keeps progress in memory when the storage write fails', () => {
    const storage = {
      getItem: () => null,
      setItem: () => {
        throw new Error('quota exceeded');
      },
    };
    expect(toggleTopic('private-mode', 'html', storage)).toBe(true);
    expect(readProgress('private-mode', storage).has('html')).toBe(true);
    expect(toggleTopic('private-mode', 'html', storage)).toBe(false);
    expect(readProgress('private-mode', storage).has('html')).toBe(false);
  });
});
