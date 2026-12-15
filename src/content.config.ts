import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import {
  practiceSchema,
  practiceTranslationSchema,
  questionSetSchema,
  questionTranslationSchema,
  roadmapSchema,
  roadmapTranslationSchema,
  topicSchema,
  topicTranslationSchema,
} from './lib/schemas';

const roadmaps = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/roadmaps' }),
  schema: roadmapSchema,
});

const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: topicSchema,
});

const questions = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/questions' }),
  schema: questionSetSchema,
});

const practices = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/practices' }),
  schema: practiceSchema,
});

// Translations live in src/content/i18n/<lang>/... and overlay the English files.
const i18n = './src/content/i18n';

const roadmapTr = defineCollection({
  loader: glob({ pattern: '*/roadmaps/*.json', base: i18n }),
  schema: roadmapTranslationSchema,
});

const topicTr = defineCollection({
  loader: glob({ pattern: '*/topics/**/*.md', base: i18n }),
  schema: topicTranslationSchema,
});

const questionTr = defineCollection({
  loader: glob({ pattern: '*/questions/*.json', base: i18n }),
  schema: questionTranslationSchema,
});

const practiceTr = defineCollection({
  loader: glob({ pattern: '*/practices/*.md', base: i18n }),
  schema: practiceTranslationSchema,
});

export const collections = {
  roadmaps,
  topics,
  questions,
  practices,
  roadmapTr,
  topicTr,
  questionTr,
  practiceTr,
};
