import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import type { ZodType } from 'astro/zod';
import {
  extractFigureBlocks,
  figureShape,
  parseFigure,
} from '../src/lib/figure';
import { isLocale, defaultLocale } from '../src/lib/i18n';
import {
  practiceSchema,
  practiceTranslationSchema,
  questionSetSchema,
  questionTranslationSchema,
  roadmapSchema,
  roadmapTranslationSchema,
  topicSchema,
  topicTranslationSchema,
} from '../src/lib/schemas';

function list(dir: string, ext: string): string[] {
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(ext)) : [];
}

function parseWith<T>(
  schema: ZodType<T>,
  data: unknown,
  label: string,
  errors: string[],
): T | null {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  for (const issue of result.error.issues) {
    errors.push(
      `${label}: ${issue.path.join('.') || '(root)'} ${issue.message}`,
    );
  }
  return null;
}

const rawHtml = /<\s*\/?\s*(script|iframe|object|embed|style)\b/i;

function body(file: string): string {
  return readFileSync(file, 'utf8').replace(/^---\n[\s\S]*?\n---/, '');
}

function frontMatter(file: string): unknown {
  const match = /^---\n([\s\S]*?)\n---/.exec(readFileSync(file, 'utf8'));
  return match ? parseYaml(match[1] ?? '') : null;
}

function shapesOf(blocks: string[]): string[] {
  return blocks.map((b) => {
    try {
      return figureShape(parseFigure(b));
    } catch {
      return 'invalid';
    }
  });
}

function readJson(file: string): unknown {
  return JSON.parse(readFileSync(file, 'utf8'));
}

/** Translations are overlays: they may be partial, but whatever exists must line up with English. */
function validateTranslations(content: string, errors: string[]): void {
  const base = join(content, 'i18n');
  if (!existsSync(base)) return;

  const english = new Map<
    string,
    { topics: string[]; questions: Map<string, number> }
  >();
  for (const file of list(join(content, 'roadmaps'), '.json')) {
    const slug = file.replace(/\.json$/, '');
    const roadmap = roadmapSchema.safeParse(
      readJson(join(content, 'roadmaps', file)),
    );
    if (!roadmap.success) continue;
    const questions = new Map<string, number>();
    const qFile = join(content, 'questions', file);
    if (existsSync(qFile)) {
      const set = questionSetSchema.safeParse(readJson(qFile));
      if (set.success)
        for (const q of set.data.questions)
          questions.set(q.id, q.options.length);
    }
    english.set(slug, {
      topics: roadmap.data.sections.flatMap((s) => s.topics.map((t) => t.id)),
      questions,
    });
  }
  const practices = new Set(
    list(join(content, 'practices'), '.md').map((f) => f.replace(/\.md$/, '')),
  );

  for (const lang of readdirSync(base)) {
    if (!isLocale(lang) || lang === defaultLocale) {
      errors.push(`i18n/${lang}: unsupported language folder`);
      continue;
    }
    const dir = join(base, lang);

    for (const file of list(join(dir, 'roadmaps'), '.json')) {
      const slug = file.replace(/\.json$/, '');
      const label = `i18n/${lang}/roadmaps/${file}`;
      const en = english.get(slug);
      if (!en) {
        errors.push(`${label}: unknown roadmap "${slug}"`);
        continue;
      }
      const tr = parseWith(
        roadmapTranslationSchema,
        readJson(join(dir, 'roadmaps', file)),
        label,
        errors,
      );
      const ids = tr?.sections.flatMap((s) => s.topics.map((t) => t.id)) ?? [];
      if (tr && ids.join() !== en.topics.join()) {
        errors.push(
          `${label}: topics must match the English roadmap (same ids, same order)`,
        );
      }
    }

    const topicsDir = join(dir, 'topics');
    if (existsSync(topicsDir)) {
      for (const slug of readdirSync(topicsDir)) {
        const en = english.get(slug);
        for (const file of list(join(topicsDir, slug), '.md')) {
          const id = file.replace(/\.md$/, '');
          const label = `i18n/${lang}/topics/${slug}/${file}`;
          const path = join(topicsDir, slug, file);
          if (!en?.topics.includes(id)) {
            errors.push(`${label}: unknown topic "${id}" in roadmap "${slug}"`);
            continue;
          }
          const tr = parseWith(
            topicTranslationSchema,
            frontMatter(path),
            label,
            errors,
          );
          if (tr) {
            const enFigures = extractFigureBlocks(
              body(join(content, 'topics', slug, file)),
            );
            const trFigures = extractFigureBlocks(body(path));
            const enShapes = shapesOf(enFigures);
            const trShapes = shapesOf(trFigures);
            if (trShapes.join('|') !== enShapes.join('|')) {
              errors.push(
                `${label}: figures must have the same shapes as the English lesson, in the same order (English: ${enShapes.join(' ') || 'none'})`,
              );
            }
          }
          if (rawHtml.test(body(path))) {
            errors.push(
              `${label}: raw HTML (script, iframe, object, embed or style) is not allowed`,
            );
          }
        }
      }
    }

    for (const file of list(join(dir, 'questions'), '.json')) {
      const slug = file.replace(/\.json$/, '');
      const label = `i18n/${lang}/questions/${file}`;
      const en = english.get(slug);
      if (!en) {
        errors.push(`${label}: unknown roadmap "${slug}"`);
        continue;
      }
      const tr = parseWith(
        questionTranslationSchema,
        readJson(join(dir, 'questions', file)),
        label,
        errors,
      );
      for (const q of tr?.questions ?? []) {
        const count = en.questions.get(q.id);
        if (count === undefined)
          errors.push(`${label}: unknown question "${q.id}"`);
        else if (count !== q.options.length) {
          errors.push(
            `${label}: question "${q.id}" must have ${count} options like the English one`,
          );
        }
        if (
          /<\/script/i.test([q.prompt, q.explanation, ...q.options].join(' '))
        ) {
          errors.push(
            `${label}: question "${q.id}" contains "</script", which is not allowed`,
          );
        }
      }
    }

    for (const file of list(join(dir, 'practices'), '.md')) {
      const slug = file.replace(/\.md$/, '');
      const label = `i18n/${lang}/practices/${file}`;
      const path = join(dir, 'practices', file);
      if (!practices.has(slug)) {
        errors.push(`${label}: unknown practice "${slug}"`);
        continue;
      }
      parseWith(practiceTranslationSchema, frontMatter(path), label, errors);
      if (rawHtml.test(body(path))) {
        errors.push(
          `${label}: raw HTML (script, iframe, object, embed or style) is not allowed`,
        );
      }
    }
  }
}

export function validateContent(root: string): string[] {
  const errors: string[] = [];
  const content = join(root, 'src', 'content');

  for (const file of list(join(content, 'roadmaps'), '.json')) {
    const slug = file.replace(/\.json$/, '');
    const roadmap = parseWith(
      roadmapSchema,
      JSON.parse(readFileSync(join(content, 'roadmaps', file), 'utf8')),
      `roadmaps/${file}`,
      errors,
    );
    if (!roadmap) continue;

    const ids = roadmap.sections.flatMap((s) => s.topics.map((t) => t.id));
    const seen = new Set<string>();
    for (const id of ids) {
      if (seen.has(id)) errors.push(`${slug}: duplicate topic id "${id}"`);
      seen.add(id);
    }

    const topicDir = join(content, 'topics', slug);
    const files = new Set(
      list(topicDir, '.md').map((f) => f.replace(/\.md$/, '')),
    );
    for (const id of seen) {
      if (!files.has(id))
        errors.push(`${slug}: topic "${id}" is listed but its file is missing`);
    }
    for (const id of files) {
      if (!seen.has(id))
        errors.push(
          `${slug}: orphan topic file "${id}.md" is not listed in the roadmap`,
        );
      else {
        const file = join(topicDir, `${id}.md`);
        parseWith(
          topicSchema,
          frontMatter(file),
          `topics/${slug}/${id}.md`,
          errors,
        );
        extractFigureBlocks(body(file)).forEach((block, n) => {
          try {
            parseFigure(block);
          } catch (error) {
            const first =
              error instanceof Error ? error.message.split('\n')[0] : 'invalid';
            errors.push(
              `topics/${slug}/${id}.md: figure ${n + 1} is invalid (${first})`,
            );
          }
        });
        if (rawHtml.test(body(file))) {
          errors.push(
            `topics/${slug}/${id}.md: raw HTML (script, iframe, object, embed or style) is not allowed`,
          );
        }
      }
    }

    const qFile = join(content, 'questions', `${slug}.json`);
    if (existsSync(qFile)) {
      const set = parseWith(
        questionSetSchema,
        JSON.parse(readFileSync(qFile, 'utf8')),
        `questions/${slug}.json`,
        errors,
      );
      for (const q of set?.questions ?? []) {
        if (
          /<\/script/i.test([q.prompt, q.explanation, ...q.options].join(' '))
        ) {
          errors.push(
            `${slug}: question "${q.id}" contains "</script", which is not allowed`,
          );
        }
        if (q.topicId && !seen.has(q.topicId)) {
          errors.push(
            `${slug}: question "${q.id}" points to unknown topic "${q.topicId}"`,
          );
        }
      }
    }
  }

  for (const file of list(join(content, 'practices'), '.md')) {
    parseWith(
      practiceSchema,
      frontMatter(join(content, 'practices', file)),
      `practices/${file}`,
      errors,
    );
  }
  validateTranslations(content, errors);
  return errors;
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const errors = validateContent(process.cwd());
  if (errors.length > 0) {
    console.error(errors.map((e) => `✗ ${e}`).join('\n'));
    process.exit(1);
  }
  console.log('✓ content is valid');
}
