/**
 * Original question bank for the free mini mock.
 * Every question is original to this platform. Verification metadata
 * (math systems, Latin square grids) is used by automated tests and is
 * stripped from all client payloads.
 */

export type TopicId = 'figure-sequences' | 'mathematical-equations' | 'latin-squares';

export interface MathTerm {
  coeff: number;
  variable: string;
}
export interface MathEquation {
  terms: MathTerm[];
  constant: number;
  rhs: number;
}

export interface BankQuestion {
  id: string;
  topic: TopicId;
  difficulty: 'easy' | 'medium';
  prompt: string;
  visual?: { kind: 'sequence' | 'matrix'; cells: string[] | string[][]; caption?: string };
  choices: string[];
  choiceVisuals?: string[];
  correctAnswer: number;
  explanation: string;
  /** Structured equation system for automated unique-solution verification. */
  math?: { equations: MathEquation[]; solution: Record<string, number>; ask: string };
  /** Latin square grid; '' marks a blank, target is [row, col]. */
  latin?: { cells: string[][]; symbols: string[]; target: [number, number] };
}

export const MINI_MOCK = {
  id: 'mini-mock',
  title: 'Free mini mock',
  description: '15 original Core questions: 5 Figure Sequences, 5 Mathematical Equations, 5 Latin Squares. 25 minutes.',
  durationMinutes: 25,
} as const;

export const BANK_QUESTIONS: BankQuestion[] = [
  // ---------- Figure Sequences ----------
  {
    id: 'fs-1',
    topic: 'figure-sequences',
    difficulty: 'easy',
    prompt: 'Each frame rotates the triangle 90° clockwise. Which frame comes next?',
    visual: { kind: 'sequence', cells: ['triangle-up', 'triangle-right', 'triangle-down', '?'] },
    choices: ['Triangle pointing up', 'Triangle pointing left', 'Triangle pointing right', 'A square'],
    choiceVisuals: ['triangle-up', 'triangle-left', 'triangle-right', 'square'],
    correctAnswer: 1,
    explanation: 'The triangle rotates 90° clockwise each step: up → right → down → left. The next frame points left.',
  },
  {
    id: 'fs-2',
    topic: 'figure-sequences',
    difficulty: 'easy',
    prompt: 'The right figure in each pair follows one rule from the left. What replaces the question mark?',
    visual: {
      kind: 'matrix',
      cells: [
        ['circle', 'circle-dot'],
        ['square', '?'],
      ],
      caption: 'Top row: circle → circle with a centre dot.',
    },
    choices: ['A plain square', 'A square with a centre dot', 'A circle with a centre dot', 'A triangle with a centre dot'],
    choiceVisuals: ['square', 'square-dot', 'circle-dot', 'triangle-up-dot'],
    correctAnswer: 1,
    explanation: 'The rule is “add a dot at the centre of the shape”. Applying it to the square gives a square with a centre dot.',
  },
  {
    id: 'fs-3',
    topic: 'figure-sequences',
    difficulty: 'medium',
    prompt: 'Each row cycles the same three shapes in order. What replaces the question mark?',
    visual: {
      kind: 'matrix',
      cells: [
        ['circle-filled', 'square-filled', 'triangle-up-filled'],
        ['square-filled', 'triangle-up-filled', '?'],
      ],
      caption: 'Row 1: circle, square, triangle. Row 2 starts with square, triangle, …',
    },
    choices: ['A filled circle', 'A filled square', 'A filled triangle', 'A filled diamond'],
    choiceVisuals: ['circle-filled', 'square-filled', 'triangle-up-filled', 'diamond-filled'],
    correctAnswer: 0,
    explanation: 'Row 1 cycles circle → square → triangle. Row 2 continues the cycle: square → triangle → circle.',
  },
  {
    id: 'fs-4',
    topic: 'figure-sequences',
    difficulty: 'easy',
    prompt: 'The square alternates its horizontal position. Which frame comes next?',
    visual: { kind: 'sequence', cells: ['square-left', 'square-right', 'square-left', '?'] },
    choices: ['Square on the left', 'Square on the right', 'A circle', 'A triangle'],
    choiceVisuals: ['square-left', 'square-right', 'circle', 'triangle-up'],
    correctAnswer: 1,
    explanation: 'The square moves left → right → left, so the next frame has the square on the right.',
  },
  {
    id: 'fs-5',
    topic: 'figure-sequences',
    difficulty: 'medium',
    prompt: 'The right figure in each pair follows one rule from the left. What replaces the question mark?',
    visual: {
      kind: 'matrix',
      cells: [
        ['circle', 'circles-x2'],
        ['square', '?'],
      ],
      caption: 'Top row: one circle → two circles.',
    },
    choices: ['One square', 'Two squares', 'Two circles', 'One diamond'],
    choiceVisuals: ['square', 'squares-x2', 'circles-x2', 'diamond'],
    correctAnswer: 1,
    explanation: 'The rule is “duplicate the shape”. One square becomes two squares.',
  },

  // ---------- Mathematical Equations ----------
  {
    id: 'me-1',
    topic: 'mathematical-equations',
    difficulty: 'easy',
    prompt: 'Solve for x:  3x + 7 = 22',
    choices: ['x = 3', 'x = 4', 'x = 5', 'x = 6'],
    correctAnswer: 2,
    explanation: '3x + 7 = 22 → 3x = 15 → x = 5.',
    math: {
      equations: [{ terms: [{ coeff: 3, variable: 'x' }], constant: 7, rhs: 22 }],
      solution: { x: 5 },
      ask: 'x',
    },
  },
  {
    id: 'me-2',
    topic: 'mathematical-equations',
    difficulty: 'medium',
    prompt: 'If 2a + 3b = 12 and a = 3, what is b?',
    choices: ['b = 1', 'b = 2', 'b = 3', 'b = 4'],
    correctAnswer: 1,
    explanation: 'Substitute a = 3: 6 + 3b = 12 → 3b = 6 → b = 2.',
    math: {
      equations: [
        { terms: [{ coeff: 2, variable: 'a' }, { coeff: 3, variable: 'b' }], constant: 0, rhs: 12 },
        { terms: [{ coeff: 1, variable: 'a' }], constant: 0, rhs: 3 },
      ],
      solution: { a: 3, b: 2 },
      ask: 'b',
    },
  },
  {
    id: 'me-3',
    topic: 'mathematical-equations',
    difficulty: 'medium',
    prompt: 'Whole numbers 1 to 20. If A + B = C + 9, 2A = B + 4 and C − B = 1, what is A?',
    choices: ['A = 8', 'A = 10', 'A = 12', 'A = 16'],
    correctAnswer: 1,
    explanation: 'C = B + 1 and B = 2A − 4. Substituting gives A = 10, B = 16, C = 17, and all three equations check out.',
    math: {
      equations: [
        { terms: [{ coeff: 1, variable: 'A' }, { coeff: 1, variable: 'B' }, { coeff: -1, variable: 'C' }], constant: 0, rhs: 9 },
        { terms: [{ coeff: 2, variable: 'A' }, { coeff: -1, variable: 'B' }], constant: 0, rhs: 4 },
        { terms: [{ coeff: 1, variable: 'C' }, { coeff: -1, variable: 'B' }], constant: 0, rhs: 1 },
      ],
      solution: { A: 10, B: 16, C: 17 },
      ask: 'A',
    },
  },
  {
    id: 'me-4',
    topic: 'mathematical-equations',
    difficulty: 'easy',
    prompt: 'If x + y = 18 and x − y = 2, what is y?',
    choices: ['y = 6', 'y = 8', 'y = 10', 'y = 12'],
    correctAnswer: 1,
    explanation: 'Adding the equations gives 2x = 20, so x = 10. Then y = 18 − 10 = 8.',
    math: {
      equations: [
        { terms: [{ coeff: 1, variable: 'x' }, { coeff: 1, variable: 'y' }], constant: 0, rhs: 18 },
        { terms: [{ coeff: 1, variable: 'x' }, { coeff: -1, variable: 'y' }], constant: 0, rhs: 2 },
      ],
      solution: { x: 10, y: 8 },
      ask: 'y',
    },
  },
  {
    id: 'me-5',
    topic: 'mathematical-equations',
    difficulty: 'medium',
    prompt: 'What is the next number in the sequence?  3, 8, 15, 24, 35, ?',
    choices: ['42', '45', '48', '49'],
    correctAnswer: 2,
    explanation: 'Differences are 5, 7, 9, 11, increasing by 2. The next difference is 13, so the next term is 35 + 13 = 48.',
  },

  // ---------- Latin Squares ----------
  {
    id: 'ls-1',
    topic: 'latin-squares',
    difficulty: 'easy',
    prompt: 'Each row and column contains A, B and C exactly once. Which letter replaces the question mark?',
    visual: {
      kind: 'matrix',
      cells: [
        ['A', 'B', '?'],
        ['B', 'C', 'A'],
        ['C', 'A', 'B'],
      ],
    },
    choices: ['A', 'B', 'C'],
    correctAnswer: 2,
    explanation: 'Row 1 already has A and B, so it needs C. Column 3 has A and B, confirming C.',
    latin: {
      cells: [
        ['A', 'B', ''],
        ['B', 'C', 'A'],
        ['C', 'A', 'B'],
      ],
      symbols: ['A', 'B', 'C'],
      target: [0, 2],
    },
  },
  {
    id: 'ls-2',
    topic: 'latin-squares',
    difficulty: 'easy',
    prompt: 'Each row and column contains A, B, C and D exactly once. Which letter replaces the question mark?',
    visual: {
      kind: 'matrix',
      cells: [
        ['A', 'B', 'C', '?'],
        ['B', 'C', 'D', 'A'],
        ['C', 'D', 'A', 'B'],
        ['D', 'A', 'B', 'C'],
      ],
    },
    choices: ['A', 'B', 'C', 'D'],
    correctAnswer: 3,
    explanation: 'Row 1 has A, B and C, so it needs D. Column 4 has A, B and C, confirming D.',
    latin: {
      cells: [
        ['A', 'B', 'C', ''],
        ['B', 'C', 'D', 'A'],
        ['C', 'D', 'A', 'B'],
        ['D', 'A', 'B', 'C'],
      ],
      symbols: ['A', 'B', 'C', 'D'],
      target: [0, 3],
    },
  },
  {
    id: 'ls-3',
    topic: 'latin-squares',
    difficulty: 'medium',
    prompt: 'Each row and column contains A, B and C exactly once. Which letter belongs in the bottom-right cell?',
    visual: {
      kind: 'matrix',
      cells: [
        ['A', 'C', 'B'],
        ['B', 'A', 'C'],
        ['C', 'B', '?'],
      ],
    },
    choices: ['A', 'B', 'C'],
    correctAnswer: 0,
    explanation: 'The bottom row has C and B, so it needs A. The last column has B and C, confirming A.',
    latin: {
      cells: [
        ['A', 'C', 'B'],
        ['B', 'A', 'C'],
        ['C', 'B', ''],
      ],
      symbols: ['A', 'B', 'C'],
      target: [2, 2],
    },
  },
  {
    id: 'ls-4',
    topic: 'latin-squares',
    difficulty: 'medium',
    prompt: 'Each row and column contains A, B, C and D exactly once. Which letter replaces the question mark in row 2?',
    visual: {
      kind: 'matrix',
      cells: [
        ['A', 'B', 'C', '?'],
        ['?', 'A', '?', 'C'],
        ['C', 'D', 'A', 'B'],
        ['D', 'C', 'B', 'A'],
      ],
      caption: 'Two question marks appear; answer for the one in row 2, column 3.',
    },
    choices: ['A', 'B', 'C', 'D'],
    correctAnswer: 3,
    explanation: 'In row 2, column 3: the column already has C, A and B, so it needs D. Row 2 then also works with B in column 1.',
    latin: {
      cells: [
        ['A', 'B', 'C', ''],
        ['', 'A', '', 'C'],
        ['C', 'D', 'A', 'B'],
        ['D', 'C', 'B', 'A'],
      ],
      symbols: ['A', 'B', 'C', 'D'],
      target: [1, 2],
    },
  },
  {
    id: 'ls-5',
    topic: 'latin-squares',
    difficulty: 'medium',
    prompt: 'Each row and column contains A, B, C, D and E exactly once. Which letter replaces the question mark in the top-right cell?',
    visual: {
      kind: 'matrix',
      cells: [
        ['A', 'B', 'C', 'D', '?'],
        ['B', 'C', 'D', 'E', 'A'],
        ['C', 'D', 'E', 'A', 'B'],
        ['D', 'E', 'A', 'B', 'C'],
        ['?', 'A', 'B', 'C', 'D'],
      ],
      caption: 'Two question marks appear; answer for the top-right cell.',
    },
    choices: ['A', 'B', 'C', 'D', 'E'],
    correctAnswer: 4,
    explanation: 'The top row has A, B, C and D, so it needs E. The last column has A, B, C and D, confirming E.',
    latin: {
      cells: [
        ['A', 'B', 'C', 'D', ''],
        ['B', 'C', 'D', 'E', 'A'],
        ['C', 'D', 'E', 'A', 'B'],
        ['D', 'E', 'A', 'B', 'C'],
        ['', 'A', 'B', 'C', 'D'],
      ],
      symbols: ['A', 'B', 'C', 'D', 'E'],
      target: [0, 4],
    },
  },
];

export const MINI_MOCK_QUESTION_IDS = BANK_QUESTIONS.map((q) => q.id);

/** Client-safe payload for one question: no answer keys or solutions. */
export function publicQuestion(q: BankQuestion): Omit<BankQuestion, 'correctAnswer' | 'explanation' | 'math' | 'latin'> {
  const { correctAnswer: _ca, explanation: _ex, math: _m, latin: _l, ...rest } = q;
  return rest;
}

/** Client-safe payloads: no answer keys, explanations or verification metadata. */
export function publicQuestions(): Omit<BankQuestion, 'correctAnswer' | 'explanation' | 'math' | 'latin'>[] {
  return BANK_QUESTIONS.map(publicQuestion);
}

export function getQuestion(id: string): BankQuestion | undefined {
  return BANK_QUESTIONS.find((q) => q.id === id);
}
