import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { validateContent } from './validate-content';

type Fixture = {
  topics?: string[];
  listed?: string[];
  questionTopicId?: string;
};

function makeRoot({
  topics = ['html'],
  listed = ['html'],
  questionTopicId = 'html',
}: Fixture = {}): string {
  const root = mkdtempSync(join(tmpdir(), 'rh-'));
  const content = join(root, 'src', 'content');
  for (const dir of ['roadmaps', 'topics/web', 'questions', 'practices']) {
    mkdirSync(join(content, dir), { recursive: true });
  }
  writeFileSync(
    join(content, 'roadmaps', 'web.json'),
    JSON.stringify({
      title: 'Web',
      description: 'Web basics',
      category: 'web',
      order: 1,
      sections: [
        {
          title: 'Basics',
          topics: listed.map((id) => ({ id, title: id.toUpperCase() })),
        },
      ],
    }),
  );
  for (const id of topics) {
    writeFileSync(
      join(content, 'topics', 'web', `${id}.md`),
      `---\ntitle: ${id}\nresources:\n  - type: docs\n    title: Docs\n    url: https://example.com\n---\nText.\n`,
    );
  }
  writeFileSync(
    join(content, 'questions', 'web.json'),
    JSON.stringify({
      questions: [
        {
          id: 'q1',
          prompt: 'What?',
          options: ['a', 'b'],
          answer: 0,
          explanation: 'Because.',
          topicId: questionTopicId,
        },
      ],
    }),
  );
  return root;
}

describe('validateContent', () => {
  it('reports a topic id missing its markdown file', () => {
    const errors = validateContent(makeRoot({ topics: [], listed: ['html'] }));
    expect(
      errors.some((e) => e.includes('html') && e.includes('missing')),
    ).toBe(true);
  });

  it('reports an orphan topic file not listed in the roadmap', () => {
    const errors = validateContent(
      makeRoot({ topics: ['html', 'css'], listed: ['html'] }),
    );
    expect(errors.some((e) => e.includes('css') && e.includes('orphan'))).toBe(
      true,
    );
  });

  it('reports duplicate topic ids in one roadmap', () => {
    const errors = validateContent(makeRoot({ listed: ['html', 'html'] }));
    expect(errors.some((e) => e.includes('duplicate'))).toBe(true);
  });

  it('reports a question whose topicId is not in its roadmap', () => {
    const errors = validateContent(makeRoot({ questionTopicId: 'nope' }));
    expect(errors.some((e) => e.includes('nope'))).toBe(true);
  });

  it('returns [] for a valid fixture', () => {
    expect(validateContent(makeRoot())).toEqual([]);
  });

  it('rejects raw script tags in a topic body', () => {
    const root = makeRoot();
    writeFileSync(
      join(root, 'src', 'content', 'topics', 'web', 'html.md'),
      '---\ntitle: html\nresources:\n  - type: docs\n    title: Docs\n    url: https://example.com\n---\nHello <script>alert(1)</script>\n',
    );
    const errors = validateContent(root);
    expect(
      errors.some((e) => e.includes('html') && e.includes('raw HTML')),
    ).toBe(true);
  });

  it('rejects angle brackets that could close a script block in question text', () => {
    const root = makeRoot();
    writeFileSync(
      join(root, 'src', 'content', 'questions', 'web.json'),
      JSON.stringify({
        questions: [
          {
            id: 'q1',
            prompt: 'x </script> y',
            options: ['a', 'b'],
            answer: 0,
            explanation: 'ok',
            topicId: 'html',
          },
        ],
      }),
    );
    expect(validateContent(root).some((e) => e.includes('</script'))).toBe(
      true,
    );
  });
});
