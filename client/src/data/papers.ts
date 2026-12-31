export type PaperLevel = 'Easy' | 'Medium' | 'Hard' | 'Mixed';
export type PaperType = 'Core paper' | 'Mini mock' | 'Practice set';

export interface Paper {
  id: string;
  name: string;
  type: PaperType;
  module: string;
  questions: string;
  minutes: number | null;
  level: PaperLevel;
  price: 'Free' | 'Paid';
}

const LEVELS: PaperLevel[] = ['Easy', 'Easy', 'Medium', 'Medium', 'Medium', 'Hard', 'Hard', 'Medium', 'Hard', 'Hard'];

/**
 * Paper catalogue metadata. Question content is generated on the server in
 * the practice-engine step; this list drives the library UI.
 */
export const PAPERS: Paper[] = [
  {
    id: 'mini-mock',
    name: 'Free mini mock',
    type: 'Mini mock',
    module: 'Core + one academic passage',
    questions: '15 Core + 1 passage',
    minutes: 25,
    level: 'Mixed',
    price: 'Free',
  },
  {
    id: 'practice-15',
    name: 'Free practice set',
    type: 'Practice set',
    module: 'All four task types',
    questions: '15',
    minutes: null,
    level: 'Easy',
    price: 'Free',
  },
  ...LEVELS.map((level, i): Paper => ({
    id: `core-paper-${i + 1}`,
    name: `Core Paper ${i + 1}`,
    type: 'Core paper',
    module: 'Core Module',
    questions: '60',
    minutes: 75,
    level,
    price: 'Paid',
  })),
];
