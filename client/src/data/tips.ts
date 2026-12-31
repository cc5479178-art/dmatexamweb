export interface Tip {
  id: string;
  title: string;
  body: string;
}

export const TIPS: Tip[] = [
  {
    id: 'no-paper',
    title: 'Practise without paper from day one',
    body: 'The real dMAT does not allow written notes, so every practice session should train the same habit. Solve each question in your head, say your steps aloud if that helps, and keep paper aside. Building this habit early makes test day feel familiar instead of restrictive.',
  },
  {
    id: '75-seconds',
    title: 'Leave a hard question at 75 seconds',
    body: 'In the Core Module, each question gives you about 75 seconds on average (20 tasks in 25 minutes). If a question is not moving after that, flag it and move on. You can return if time remains at the end. Spending too long on one question costs you every question after it, and wrong answers cost nothing.',
  },
  {
    id: 'answer-all',
    title: 'Answer everything',
    body: 'There is no negative marking in the dMAT, so a blank answer helps no one. Even when you are guessing, pick an option. A guessed answer has a chance of being right, while a blank answer is always wrong. Use every question on the screen.',
  },
  {
    id: 'figure-sequences',
    title: 'Follow one shape at a time',
    body: 'In Figure Sequences, do not try to track every shape at once. Pick one shape and follow only it across the frames: first its position, then its colour, then its rotation. Once you know that shape\'s rule, check whether the others follow the same rule.',
  },
  {
    id: 'equations',
    title: 'Start with the fewest unknowns',
    body: 'When several equations share unknowns, begin with the one that has the fewest unknowns. Solve it, substitute the value into the others, and work step by step. Always substitute back to check, because a small arithmetic slip can waste precious seconds.',
  },
  {
    id: 'latin-squares',
    title: 'Use the fullest row or column',
    body: 'In Latin squares, start with the fullest row or column that crosses the question mark. Every row and column contains each letter exactly once, so the most filled line gives you the most clues. Eliminate letters step by step until only one remains.',
  },
];
