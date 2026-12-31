export type TopicId =
  | 'figure-sequences'
  | 'mathematical-equations'
  | 'latin-squares'
  | 'general-academic';

export interface VisualSequence {
  kind: 'sequence' | 'matrix';
  /** Shape identifiers; "?" marks the unknown cell. */
  cells: string[] | string[][];
  caption?: string;
}

export interface DiagnosticQuestion {
  id: string;
  topic: TopicId;
  difficulty: 'easy' | 'medium';
  prompt: string;
  visual?: VisualSequence;
  passage?: string;
  choices: string[];
  /** Optional visual rendering for each choice (shape identifiers). */
  choiceVisuals?: string[];
  correctAnswer: number;
  explanation: string;
}

export const TOPICS: { id: TopicId; label: string; description: string }[] = [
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

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  // ---------- Figure Sequences ----------
  {
    id: 'fs-1',
    topic: 'figure-sequences',
    difficulty: 'easy',
    prompt: 'In the matrix, the figure on the right of each pair is formed from the figure on the left by a single rule. What replaces the question mark?',
    visual: {
      kind: 'matrix',
      cells: [
        ['circle', 'circle-dot'],
        ['square', '?'],
      ],
      caption: 'Top row: circle → circle with a centre dot. Bottom row: square → ?',
    },
    choices: ['A plain square', 'A square with a centre dot', 'A circle with a centre dot', 'A triangle with a centre dot'],
    choiceVisuals: ['square', 'square-dot', 'circle-dot', 'triangle-up-dot'],
    correctAnswer: 1,
    explanation:
      'The rule in the top row is "add a dot at the centre of the shape". Applying the same rule to the square gives a square with a centre dot.',
  },
  {
    id: 'fs-2',
    topic: 'figure-sequences',
    difficulty: 'easy',
    prompt: 'Each figure in the sequence is obtained from the previous one by a fixed rotation. Which figure comes next?',
    visual: {
      kind: 'sequence',
      cells: ['triangle-up', 'triangle-right', 'triangle-down', '?'],
      caption: 'A triangle rotating 90° clockwise at each step.',
    },
    choices: ['Triangle pointing up', 'Triangle pointing left', 'Triangle pointing right', 'A square'],
    choiceVisuals: ['triangle-up', 'triangle-left', 'triangle-right', 'square'],
    correctAnswer: 1,
    explanation:
      'The triangle rotates 90° clockwise each step: up → right → down → left. The next figure is a triangle pointing left.',
  },
  {
    id: 'fs-3',
    topic: 'figure-sequences',
    difficulty: 'medium',
    prompt: 'Each row contains the same three shapes in a cyclic order. What replaces the question mark?',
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
    explanation:
      'Row 1 cycles circle → square → triangle. Row 2 continues the cycle: square → triangle → circle. The missing figure is a filled circle.',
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
  },
  {
    id: 'me-2',
    topic: 'mathematical-equations',
    difficulty: 'medium',
    prompt: 'If 2a + 3b = 12 and a = 3, what is the value of b?',
    choices: ['b = 1', 'b = 2', 'b = 3', 'b = 4'],
    correctAnswer: 1,
    explanation: 'Substitute a = 3: 2(3) + 3b = 12 → 6 + 3b = 12 → 3b = 6 → b = 2.',
  },
  {
    id: 'me-3',
    topic: 'mathematical-equations',
    difficulty: 'medium',
    prompt: 'What is the next number in the sequence?  3, 8, 15, 24, 35, ?',
    choices: ['42', '45', '48', '49'],
    correctAnswer: 2,
    explanation:
      'The differences are 5, 7, 9, 11 — increasing by 2 each time. The next difference is 13, so the next term is 35 + 13 = 48. (Equivalently, the nth term is n² − 1 for n = 2, 3, 4, …)',
  },

  // ---------- Latin Squares ----------
  {
    id: 'ls-1',
    topic: 'latin-squares',
    difficulty: 'easy',
    prompt: 'In a Latin square, every row and every column contains each symbol exactly once. Which symbol replaces the question mark?',
    visual: {
      kind: 'matrix',
      cells: [
        ['triangle', 'circle', 'square'],
        ['circle', 'square', 'triangle'],
        ['square', 'triangle', '?'],
      ],
      caption: 'Symbols: △ triangle, ○ circle, □ square.',
    },
    choices: ['Triangle (△)', 'Circle (○)', 'Square (□)', 'Diamond (◇)'],
    choiceVisuals: ['triangle', 'circle', 'square', 'diamond'],
    correctAnswer: 1,
    explanation:
      'Row 3 already has square and triangle, so it needs a circle. Column 3 has square and triangle, so it also needs a circle. The missing symbol is ○.',
  },
  {
    id: 'ls-2',
    topic: 'latin-squares',
    difficulty: 'medium',
    prompt: 'This is a 4×4 Latin square using four symbols. Which symbol replaces the question mark?',
    visual: {
      kind: 'matrix',
      cells: [
        ['triangle-up', 'circle-filled', 'square-filled', 'diamond'],
        ['circle-filled', 'square-filled', 'diamond', '?'],
        ['square-filled', 'diamond', 'triangle-up', 'circle-filled'],
        ['diamond', 'triangle-up', 'circle-filled', 'square-filled'],
      ],
      caption: 'Symbols: △ triangle, ● filled circle, ■ filled square, ◆ diamond.',
    },
    choices: ['Triangle (△)', 'Filled circle (●)', 'Filled square (■)', 'Diamond (◆)'],
    choiceVisuals: ['triangle-up', 'circle-filled', 'square-filled', 'diamond'],
    correctAnswer: 0,
    explanation:
      'Row 2 contains ●, ■, ◆ and needs △. Column 4 contains ◆, ●, ■ and also needs △. The missing symbol is the triangle.',
  },
  {
    id: 'ls-3',
    topic: 'latin-squares',
    difficulty: 'medium',
    prompt: 'In this 3×3 Latin square, which symbol belongs in the centre cell (row 2, column 2)?',
    visual: {
      kind: 'matrix',
      cells: [
        ['star', 'star-outline', 'cross'],
        ['star-outline', '?', 'star'],
        ['cross', 'star', 'star-outline'],
      ],
      caption: 'Symbols: ★ filled star, ☆ outline star, ✚ cross.',
    },
    choices: ['Filled star (★)', 'Outline star (☆)', 'Cross (✚)', 'None — the grid is invalid'],
    choiceVisuals: ['star', 'star-outline', 'cross', 'circle'],
    correctAnswer: 2,
    explanation:
      'Row 2 has ☆ and ★, so it needs ✚. Column 2 has ☆ and ★, so it also needs ✚. The centre cell is the cross.',
  },

  // ---------- General Academic Module ----------
  {
    id: 'gam-1',
    topic: 'general-academic',
    difficulty: 'easy',
    prompt: 'Read the passage and answer the question that follows.',
    passage:
      'The Digital Master Test (dMAT) is a computer-based academic aptitude assessment introduced as part of the APS procedure for certain Indian applicants seeking Master\'s programs in German universities. Unlike memorization-based examinations, dMAT evaluates the application of knowledge and reasoning across academic disciplines. The test comprises a Core Module and, for relevant candidates, a General Academic Module.',
    choices: [
      'To test memorization of academic content',
      'To assess academic aptitude through application and reasoning',
      'To evaluate language proficiency in German',
      'To select students for medical programs',
    ],
    correctAnswer: 1,
    explanation:
      'The passage states that dMAT "evaluates the application of knowledge and reasoning across academic disciplines" and explicitly contrasts this with memorization-based examinations.',
  },
  {
    id: 'gam-2',
    topic: 'general-academic',
    difficulty: 'medium',
    prompt: 'Study the data and answer the question that follows.',
    passage:
      'A coaching centre tracked the weekly study hours of 40 students preparing for an examination: 10 students studied 1–5 hours per week, 15 students studied 6–10 hours per week, 12 students studied 11–15 hours per week, and 3 students studied 16 or more hours per week.',
    choices: ['50%', '55%', '62.5%', '70%'],
    correctAnswer: 2,
    explanation:
      'Students studying 10 hours or fewer: 10 + 15 = 25. Percentage: 25 / 40 × 100 = 62.5%.',
  },
  {
    id: 'gam-3',
    topic: 'general-academic',
    difficulty: 'medium',
    prompt: 'Read the statements and determine which conclusion logically follows.',
    passage:
      'Statement 1: All dMAT preparation courses at Academy X include practice tests.\nStatement 2: Some courses at Academy X include video lessons.',
    choices: [
      'All courses with video lessons include practice tests',
      'Some courses with video lessons include practice tests',
      'No courses with video lessons include practice tests',
      'All courses at Academy X include video lessons',
    ],
    correctAnswer: 1,
    explanation:
      'The courses that include video lessons are a subset of Academy X courses, and every Academy X course includes practice tests. Therefore those video-lesson courses also include practice tests — so at least some do. This does not prove ALL video-lesson courses include them (maybe Academy Y courses have videos without tests), ruling out option A.',
  },
];

/** Questions only — strips answer keys before sending to clients. */
export function publicQuestions(): Omit<DiagnosticQuestion, 'correctAnswer' | 'explanation'>[] {
  return DIAGNOSTIC_QUESTIONS.map(({ correctAnswer: _ca, explanation: _ex, ...rest }) => rest);
}
