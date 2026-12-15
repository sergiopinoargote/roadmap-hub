import { describe, expect, it } from 'vitest';
import { scoreQuiz } from './quiz';

const questions = [
  {
    id: 'a',
    prompt: 'A?',
    options: ['x', 'y'],
    answer: 0,
    explanation: 'e',
    topicId: 'html',
  },
  {
    id: 'b',
    prompt: 'B?',
    options: ['x', 'y'],
    answer: 1,
    explanation: 'e',
    topicId: 'html',
  },
  { id: 'c', prompt: 'C?', options: ['x', 'y'], answer: 1, explanation: 'e' },
];

describe('scoreQuiz', () => {
  it('counts correct answers', () => {
    expect(scoreQuiz(questions, [0, 1, 1])).toEqual({
      correct: 3,
      total: 3,
      missedTopicIds: [],
    });
  });

  it('null answers count as wrong', () => {
    expect(scoreQuiz(questions, [null, 1, 1]).correct).toBe(2);
  });

  it('missedTopicIds is deduped and skips questions without topicId', () => {
    const result = scoreQuiz(questions, [1, 0, 0]);
    expect(result.missedTopicIds).toEqual(['html']);
  });
});
