export type WizardAnswers = {
  goal: 'web' | 'data-ai' | 'infra' | 'mobile' | 'security';
  level: 'new' | 'some' | 'experienced';
  interest: 'ui' | 'apis' | 'automation' | 'data';
};

const base: Record<WizardAnswers['goal'], string[]> = {
  web: ['frontend', 'javascript', 'react', 'backend'],
  'data-ai': ['python', 'ai', 'databases', 'cloud'],
  infra: ['devops', 'cloud', 'system-design', 'security'],
  mobile: ['mobile', 'javascript', 'react', 'backend'],
  security: ['security', 'backend', 'devops', 'cloud'],
};

const boost: Record<WizardAnswers['interest'], string> = {
  ui: 'frontend',
  apis: 'backend',
  automation: 'devops',
  data: 'databases',
};

export function recommendPaths({
  goal,
  level,
  interest,
}: WizardAnswers): string[] {
  let list = [...base[goal]];
  const favourite = boost[interest];
  if (list.includes(favourite))
    list = [favourite, ...list.filter((s) => s !== favourite)];
  if (level === 'new') list = list.filter((s) => s !== 'system-design');
  if (level === 'experienced') list.splice(2, 0, 'system-design');
  return [...new Set(list)].slice(0, 4);
}
