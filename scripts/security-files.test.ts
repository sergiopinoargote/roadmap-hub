import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) =>
  readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

describe('security files', () => {
  const headers = read('public/_headers');

  it.each([
    'Strict-Transport-Security',
    'X-Content-Type-Options: nosniff',
    'Referrer-Policy',
    'Permissions-Policy',
    "frame-ancestors 'none'",
  ])('sends %s', (h) => {
    expect(headers).toContain(h);
  });

  it('security.txt has a contact and an expiry between now and one year ahead', () => {
    const txt = read('public/.well-known/security.txt');
    expect(txt).toMatch(/^Contact: https:\/\//m);
    const expires = txt.match(/^Expires: (.+)$/m)?.[1];
    expect(expires).toBeDefined();
    const when = Date.parse(expires ?? '');
    expect(when).toBeGreaterThan(Date.now());
    expect(when).toBeLessThanOrEqual(Date.now() + 366 * 24 * 3600 * 1000);
  });

  it('the page boot script is a file, so the policy needs no inline script', () => {
    expect(read('src/layouts/BaseLayout.astro')).toContain('src="/boot.js"');
  });
});
