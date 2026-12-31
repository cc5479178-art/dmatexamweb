/**
 * Question metadata for result review (prompts + choices only — no answer keys
 * in the initial questions payload; keys arrive only with the graded result).
 */
export const DIAGNOSTIC_QUESTIONS_META: { id: string; prompt: string; choices: string[] }[] = [
  {
    id: 'fs-1',
    prompt: 'Matrix: circle → circle with centre dot; square → ? (add-a-dot rule)',
    choices: ['A plain square', 'A square with a centre dot', 'A circle with a centre dot', 'A triangle with a centre dot'],
  },
  {
    id: 'fs-2',
    prompt: 'Sequence: triangle up → right → down → ? (90° clockwise rotation)',
    choices: ['Triangle pointing up', 'Triangle pointing left', 'Triangle pointing right', 'A square'],
  },
  {
    id: 'fs-3',
    prompt: 'Matrix rows cycling circle, square, triangle — what replaces ?',
    choices: ['A filled circle', 'A filled square', 'A filled triangle', 'A filled diamond'],
  },
  {
    id: 'me-1',
    prompt: 'Solve for x: 3x + 7 = 22',
    choices: ['x = 3', 'x = 4', 'x = 5', 'x = 6'],
  },
  {
    id: 'me-2',
    prompt: 'If 2a + 3b = 12 and a = 3, what is b?',
    choices: ['b = 1', 'b = 2', 'b = 3', 'b = 4'],
  },
  {
    id: 'me-3',
    prompt: 'Next number in the sequence: 3, 8, 15, 24, 35, ?',
    choices: ['42', '45', '48', '49'],
  },
  {
    id: 'ls-1',
    prompt: '3×3 Latin square with triangle, circle, square — what replaces ?',
    choices: ['Triangle (△)', 'Circle (○)', 'Square (□)', 'Diamond (◇)'],
  },
  {
    id: 'ls-2',
    prompt: '4×4 Latin square — which symbol replaces ? in row 2',
    choices: ['Triangle (△)', 'Filled circle (●)', 'Filled square (■)', 'Diamond (◆)'],
  },
  {
    id: 'ls-3',
    prompt: '3×3 Latin square with stars and cross — centre cell symbol?',
    choices: ['Filled star (★)', 'Outline star (☆)', 'Cross (✚)', 'None — the grid is invalid'],
  },
  {
    id: 'gam-1',
    prompt: 'Passage on dMAT purpose — primary purpose according to the passage?',
    choices: [
      'To test memorization of academic content',
      'To assess academic aptitude through application and reasoning',
      'To evaluate language proficiency in German',
      'To select students for medical programs',
    ],
  },
  {
    id: 'gam-2',
    prompt: 'Study-hours data of 40 students — percentage studying 10 hours or fewer?',
    choices: ['50%', '55%', '62.5%', '70%'],
  },
  {
    id: 'gam-3',
    prompt: 'Two statements about Academy X courses — which conclusion follows?',
    choices: [
      'All courses with video lessons include practice tests',
      'Some courses with video lessons include practice tests',
      'No courses with video lessons include practice tests',
      'All courses at Academy X include video lessons',
    ],
  },
];
