import { describe, expect, it } from 'vitest';
import { localizeQuestions, localizeRoadmap, localizeTopic } from './localize';
import type { QuestionSet, Roadmap, Topic } from './schemas';

const roadmap: Roadmap = {
  title: 'Frontend',
  description: 'Build the web',
  category: 'web',
  order: 1,
  sections: [
    { title: 'Basics', topics: [{ id: 'html', title: 'HTML' }, { id: 'css', title: 'CSS' }] },
  ],
};

const set: QuestionSet = {
  questions: [
    { id: 'q1', prompt: 'P1', options: ['a', 'b'], answer: 1, explanation: 'E1', topicId: 'html' },
    { id: 'q2', prompt: 'P2', options: ['c', 'd'], answer: 0, explanation: 'E2' },
  ],
};

describe('localizeRoadmap', () => {
  it('returns the original when there is no translation', () => {
    expect(localizeRoadmap(roadmap, undefined)).toEqual(roadmap);
  });

  it('overlays text but keeps ids, category and order', () => {
    const out = localizeRoadmap(roadmap, {
      title: 'Frontend (es)',
      description: 'Construye la web',
      sections: [{ title: 'Básicos', topics: [{ id: 'html', title: 'HTML es' }] }],
    });
    expect(out.title).toBe('Frontend (es)');
    expect(out.category).toBe('web');
    expect(out.order).toBe(1);
    expect(out.sections[0]?.title).toBe('Básicos');
    expect(out.sections[0]?.topics).toEqual([
      { id: 'html', title: 'HTML es' },
      { id: 'css', title: 'CSS' },
    ]);
  });
});

describe('localizeTopic', () => {
  const topic: Topic = {
    title: 'HTML',
    resources: [{ type: 'docs', title: 'MDN', url: 'https://developer.mozilla.org/' }],
  };
  it('translates the title and keeps the resources', () => {
    const out = localizeTopic(topic, { title: 'HTML es' });
    expect(out.title).toBe('HTML es');
    expect(out.resources).toEqual(topic.resources);
  });
});

describe('localizeQuestions', () => {
  it('keeps answers and topic ids from the original', () => {
    const out = localizeQuestions(set, {
      questions: [{ id: 'q1', prompt: 'P1 es', options: ['a es', 'b es'], explanation: 'E1 es' }],
    });
    expect(out.questions[0]).toEqual({
      id: 'q1', prompt: 'P1 es', options: ['a es', 'b es'], answer: 1, explanation: 'E1 es', topicId: 'html',
    });
    expect(out.questions[1]).toEqual(set.questions[1]);
  });

  it('ignores a translation whose option count differs', () => {
    const out = localizeQuestions(set, {
      questions: [{ id: 'q1', prompt: 'P1 es', options: ['only one'], explanation: 'E1 es' }],
    });
    expect(out.questions[0]).toEqual(set.questions[0]);
  });
});
