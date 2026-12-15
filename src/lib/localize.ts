import { localizeFigure } from './figure';
import type {
  PracticeTranslation,
  Practice,
  QuestionSet,
  QuestionTranslation,
  Roadmap,
  RoadmapTranslation,
  Topic,
  TopicTranslation,
} from './schemas';

/** Overlay translated words on the English data. Anything missing falls back to English. */
export function localizeRoadmap(
  base: Roadmap,
  tr?: RoadmapTranslation,
): Roadmap {
  if (!tr) return base;
  return {
    ...base,
    title: tr.title,
    description: tr.description,
    sections: base.sections.map((section, i) => {
      const trSection = tr.sections[i];
      const titles = new Map(trSection?.topics.map((t) => [t.id, t.title]));
      return {
        title: trSection?.title ?? section.title,
        topics: section.topics.map((t) => ({
          id: t.id,
          title: titles.get(t.id) ?? t.title,
        })),
      };
    }),
  };
}

export function localizeTopic(base: Topic, tr?: TopicTranslation): Topic {
  if (!tr) return base;
  return {
    ...base,
    title: tr.title,
    summary: tr.summary ?? base.summary,
    figure: localizeFigure(base.figure, tr.figure),
  };
}

export function localizePractice(
  base: Practice,
  tr?: PracticeTranslation,
): Practice {
  return tr ? { ...base, title: tr.title, summary: tr.summary } : base;
}

export function localizeQuestions(
  base: QuestionSet,
  tr?: QuestionTranslation,
): QuestionSet {
  if (!tr) return base;
  const byId = new Map(tr.questions.map((q) => [q.id, q]));
  return {
    questions: base.questions.map((q) => {
      const t = byId.get(q.id);
      // Option order carries the answer, so a translation with a different count is ignored.
      if (!t || t.options.length !== q.options.length) return q;
      return {
        ...q,
        prompt: t.prompt,
        options: t.options,
        explanation: t.explanation,
      };
    }),
  };
}
