import { describe, expect, it } from 'vitest';
import { topicSchema } from './schemas';

describe('topicSchema', () => {
  it('accepts book resources', () => {
    const result = topicSchema.safeParse({
      title: 'Replication',
      resources: [
        { type: 'book', title: 'A book', url: 'https://example.com/book' },
      ],
    });
    expect(result.success).toBe(true);
  });

  it('rejects non-https resource links', () => {
    const result = topicSchema.safeParse({
      title: 'x',
      resources: [{ type: 'docs', title: 'Docs', url: 'http://example.com' }],
    });
    expect(result.success).toBe(false);
  });
});
