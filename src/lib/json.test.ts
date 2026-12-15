import { describe, expect, it } from 'vitest';
import { safeJson } from './json';

describe('safeJson', () => {
  it('escapes < so a closing script tag cannot end an inline JSON block', () => {
    const out = safeJson({ text: '</script><script>alert(1)</script>' });
    expect(out).not.toContain('<');
    expect(JSON.parse(out)).toEqual({
      text: '</script><script>alert(1)</script>',
    });
  });
});
