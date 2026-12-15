import { getCollection, getEntry, render } from 'astro:content';
import { defaultLocale, type Locale } from './i18n';
import {
  localizePractice,
  localizeQuestions,
  localizeRoadmap,
} from './localize';
import { localizeTopic } from './localize';
import type { Figure, Practice, QuestionSet, Roadmap, Topic } from './schemas';

export type RoadmapItem = { id: string; data: Roadmap };

export async function getRoadmaps(locale: Locale): Promise<RoadmapItem[]> {
  const base = await getCollection('roadmaps');
  const items = await Promise.all(
    base.map(async (r) => ({
      id: r.id,
      data: localizeRoadmap(
        r.data,
        locale === defaultLocale
          ? undefined
          : (await getEntry('roadmapTr', `${locale}/roadmaps/${r.id}`))?.data,
      ),
    })),
  );
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getRoadmap(
  locale: Locale,
  slug: string,
): Promise<RoadmapItem | undefined> {
  return (await getRoadmaps(locale)).find((r) => r.id === slug);
}

export type TopicItem = {
  id: string;
  title: string;
  summary?: string | undefined;
  figure?: Figure | undefined;
  resources: Topic['resources'];
  Content: Awaited<ReturnType<typeof render>>['Content'];
};

export async function getTopics(
  locale: Locale,
  slug: string,
): Promise<TopicItem[]> {
  const base = await getCollection('topics', (t) =>
    t.id.startsWith(`${slug}/`),
  );
  return Promise.all(
    base.map(async (entry) => {
      const tr =
        locale === defaultLocale
          ? undefined
          : await getEntry('topicTr', `${locale}/topics/${entry.id}`);
      const { Content } = await render(tr ?? entry);
      const data = localizeTopic(entry.data, tr?.data);
      return {
        id: entry.id.split('/').pop() ?? entry.id,
        title: data.title,
        summary: data.summary,
        figure: data.figure,
        resources: data.resources,
        Content,
      };
    }),
  );
}

export async function getQuestionSets(
  locale: Locale,
): Promise<{ id: string; data: QuestionSet }[]> {
  const base = await getCollection('questions');
  return Promise.all(
    base.map(async (s) => ({
      id: s.id,
      data: localizeQuestions(
        s.data,
        locale === defaultLocale
          ? undefined
          : (await getEntry('questionTr', `${locale}/questions/${s.id}`))?.data,
      ),
    })),
  );
}

export type PracticeItem = {
  id: string;
  data: Practice;
  render: () => ReturnType<typeof render>;
};

export async function getPractices(locale: Locale): Promise<PracticeItem[]> {
  const base = await getCollection('practices');
  const items = await Promise.all(
    base.map(async (entry) => {
      const tr =
        locale === defaultLocale
          ? undefined
          : await getEntry('practiceTr', `${locale}/practices/${entry.id}`);
      return {
        id: entry.id,
        data: localizePractice(entry.data, tr?.data),
        render: () => render(tr ?? entry),
      };
    }),
  );
  return items.sort((a, b) => a.data.order - b.data.order);
}
