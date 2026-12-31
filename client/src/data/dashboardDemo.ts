/** Sample data for the demo dashboard. Replace with real user data in production. */

export const TOPIC_PROGRESS_SEED = [
  { topic: 'Figure Sequences', percent: 75, correct: 9, attempted: 12 },
  { topic: 'Mathematical Equations', percent: 60, correct: 6, attempted: 10 },
  { topic: 'Latin Squares', percent: 60, correct: 6, attempted: 10 },
  { topic: 'General Academic Module', percent: 50, correct: 5, attempted: 10 },
];

export const ATTEMPTS_SEED = [
  { id: 'a1', name: 'Free mini mock', score: 11, total: 15, date: '28 Dec 2026' },
  { id: 'a2', name: 'Core skills drill', score: 8, total: 12, date: '30 Dec 2026' },
];

export const CHECKLIST_SEED = [
  { id: 'w1', week: 'Week 1', text: 'Learn the exam formats, untimed' },
  { id: 'w2', week: 'Week 2', text: 'One question type per day at 75 seconds' },
  { id: 'w3', week: 'Week 3', text: 'Academic passages and mixed sets' },
  { id: 'w4', week: 'Week 4', text: 'Two full mocks, error review, rest the day before' },
];
