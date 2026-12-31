export interface TopicMeta {
  id: string;
  label: string;
  description: string;
}

export const TOPICS: TopicMeta[] = [
  {
    id: 'figure-sequences',
    label: 'Figure Sequences',
    description: 'Pattern recognition with shapes, rotations and transformations.',
  },
  {
    id: 'mathematical-equations',
    label: 'Mathematical Equations',
    description: 'Equation solving and number pattern reasoning.',
  },
  {
    id: 'latin-squares',
    label: 'Latin Squares',
    description: 'Grid logic — each row and column holds every symbol once.',
  },
  {
    id: 'general-academic',
    label: 'General Academic Module',
    description: 'Passage comprehension, data interpretation and logical reasoning.',
  },
];
