import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import {
  practiceSchema,
  questionSetSchema,
  roadmapSchema,
  topicSchema,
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

export const collections = { roadmaps, topics, questions, practices };
