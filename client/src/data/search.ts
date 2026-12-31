export interface SearchEntry {
  title: string;
  path: string;
  keywords: string;
}

/** Local search index of site destinations. Extended as pages are added. */
export const SEARCH_INDEX: SearchEntry[] = [
  { title: 'Practice library', path: '/practice', keywords: 'practice papers questions free resources booklet' },
  { title: 'Mock tests', path: '/mock-tests', keywords: 'mock test timed exam free mini mock diagnostic' },
  { title: 'Video library', path: '/videos', keywords: 'video lessons watch learn official youtube' },
  { title: 'Packages and plans', path: '/packages', keywords: 'packages plans price buy courses free starter' },
  { title: 'Complete A to Z', path: '/packages/complete', keywords: 'complete course bundle everything' },
  { title: 'Video Course', path: '/packages/videos', keywords: 'video course recorded lessons waitlist' },
  { title: 'Exam guide', path: '/dmat-exam', keywords: 'exam pattern syllabus eligibility faq facts' },
  { title: '2027 dates and centres', path: '/dates', keywords: 'dates centres registration calendar ics' },
  { title: 'Do I need the dMAT?', path: '/do-i-need-dmat', keywords: 'eligibility aps degree intake' },
  { title: 'Tips and study plan', path: '/tips', keywords: 'tips study plan roadmap weeks habits' },
  { title: 'Four-week study plan', path: '/study-plan', keywords: 'study plan weeks roadmap' },
  { title: 'Previous year papers', path: '/previous-year-papers', keywords: 'previous year papers old leaked' },
  { title: 'Contact and counselling', path: '/contact', keywords: 'contact expert call counselling support phone email' },
  { title: 'Student dashboard', path: '/dashboard', keywords: 'dashboard progress results library planner' },
];
