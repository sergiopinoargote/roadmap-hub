import type { Roadmap } from './schemas';

export type Category = Roadmap['category'];

export const categoryLabels: Record<Category, string> = {
  web: 'Web',
  infrastructure: 'Infrastructure',
  'data-ai': 'Data and AI',
  mobile: 'Mobile',
  security: 'Security',
  foundations: 'Foundations',
};

export function topicCount(roadmap: Roadmap): number {
  return roadmap.sections.reduce(
    (sum, section) => sum + section.topics.length,
    0,
  );
}
