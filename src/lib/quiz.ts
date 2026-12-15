import type { Question } from './schemas';

export type QuizResult = {
  correct: number;
  total: number;
  missedTopicIds: string[];
};

export function scoreQuiz(
  questions: Question[],
  answers: (number | null)[],
): QuizResult {
  let correct = 0;
  const missed = new Set<string>();
  questions.forEach((q, i) => {
    if (answers[i] === q.answer) correct += 1;
    else if (q.topicId) missed.add(q.topicId);
  });
  return { correct, total: questions.length, missedTopicIds: [...missed] };
}
