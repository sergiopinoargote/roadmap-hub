import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import type { ZodType } from 'astro/zod';
import {
  practiceSchema,
  questionSetSchema,
  roadmapSchema,
  topicSchema,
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
