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

  describe('translations', () => {
    function withTranslations(files: Record<string, string | object>): string {
      const root = makeRoot();
      for (const [rel, data] of Object.entries(files)) {
        const file = join(root, 'src', 'content', 'i18n', rel);
        mkdirSync(join(file, '..'), { recursive: true });
        writeFileSync(
          file,
          typeof data === 'string' ? data : JSON.stringify(data),
        );
      }
      return root;
    }
    const roadmapEs = {
      title: 'Web',
      description: 'Bases de la web',
      sections: [{ title: 'Básicos', topics: [{ id: 'html', title: 'HTML' }] }],
    };
    const topicEs = '---\ntitle: HTML\n---\nTexto.\n';
    const questionsEs = {
      questions: [
        {
          id: 'q1',
          prompt: '¿Qué?',
          options: ['a', 'b'],
          explanation: 'Porque.',
        },
      ],
    };

    it('accepts a complete, matching translation', () => {
      const root = withTranslations({
        'es/roadmaps/web.json': roadmapEs,
        'es/topics/web/html.md': topicEs,
        'es/questions/web.json': questionsEs,
      });
      expect(validateContent(root)).toEqual([]);
    });

    describe('figures', () => {
      const block = (items: number, caption: string): string =>
        '```figure\ntype: flow\ncaption: ' +
        caption +
        '\nitems:\n' +
        Array.from({ length: items }, (_, i) => `  - label: S${i}\n`).join('') +
        '```\n';
      const englishTopic = (blocks: string): string =>
        `---\ntitle: html\nresources:\n  - type: docs\n    title: Docs\n    url: https://example.com\n---\nText.\n\n${blocks}`;
      const trTopic = (blocks: string): string =>
        `---\ntitle: HTML\n---\nTexto.\n\n${blocks}`;

      function setup(english: string, translated: string): string {
        const root = withTranslations({
          'es/topics/web/html.md': trTopic(translated),
        });
        writeFileSync(
          join(root, 'src', 'content', 'topics', 'web', 'html.md'),
          englishTopic(english),
        );
        return root;
      }

      it('accepts translated figures with the same shapes', () => {
        expect(
          validateContent(setup(block(3, 'Steps'), block(3, 'Pasos'))),
        ).toEqual([]);
      });

      it('reports a translated figure with a different shape', () => {
        const errors = validateContent(
          setup(block(3, 'Steps'), block(2, 'Pasos')),
        );
        expect(errors.join('\n')).toMatch(/figures must have the same shapes/);
      });

      it('reports a lesson that lost or gained a figure', () => {
        const errors = validateContent(setup(block(3, 'Steps'), ''));
        expect(errors.join('\n')).toMatch(/figures must have the same shapes/);
      });

      it('reports an invalid figure in an English lesson', () => {
        const root = makeRoot();
        writeFileSync(
          join(root, 'src', 'content', 'topics', 'web', 'html.md'),
          englishTopic('```figure\ntype: flow\ncaption: x\n```\n'),
        );
        expect(validateContent(root).join('\n')).toMatch(/figure 1 is invalid/);
      });
    });

    it('reports a translated topic that does not exist in English', () => {
      const root = withTranslations({ 'es/topics/web/nope.md': topicEs });
      expect(
        validateContent(root).some(
          (e) =>
            e.includes('es') &&
            e.includes('nope') &&
            e.includes('unknown topic'),
        ),
      ).toBe(true);
    });

    it('reports a translated roadmap whose topics differ from English', () => {
      const root = withTranslations({
        'es/roadmaps/web.json': {
          ...roadmapEs,
          sections: [
            { title: 'Básicos', topics: [{ id: 'css', title: 'CSS' }] },
          ],
        },
      });
      expect(
        validateContent(root).some(
          (e) => e.includes('es/roadmaps/web.json') && e.includes('topics'),
        ),
      ).toBe(true);
    });

    it('reports a translated question with a different number of options', () => {
      const root = withTranslations({
        'it/questions/web.json': {
          questions: [
            {
              id: 'q1',
              prompt: 'Cosa?',
              options: ['a', 'b', 'c'],
              explanation: 'Perché.',
            },
          ],
        },
      });
      expect(
        validateContent(root).some(
          (e) => e.includes('it') && e.includes('q1') && e.includes('options'),
        ),
      ).toBe(true);
    });

    it('reports a translation for a roadmap that does not exist', () => {
      const root = withTranslations({ 'es/roadmaps/ghost.json': roadmapEs });
      expect(
        validateContent(root).some(
          (e) => e.includes('ghost') && e.includes('unknown roadmap'),
        ),
      ).toBe(true);
    });

    it('reports an unsupported language folder', () => {
      const root = withTranslations({ 'fr/roadmaps/web.json': roadmapEs });
      expect(
        validateContent(root).some(
          (e) => e.includes('fr') && e.includes('unsupported language'),
        ),
      ).toBe(true);
    });

    it('rejects raw script tags in a translated topic body', () => {
      const root = withTranslations({
        'es/topics/web/html.md': '---\ntitle: HTML\n---\n<script>x</script>\n',
      });
      expect(validateContent(root).some((e) => e.includes('raw HTML'))).toBe(
        true,
      );
    });
  });
});
