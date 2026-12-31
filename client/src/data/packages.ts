export interface Package {
  slug: string;
  name: string;
  priceInr: number;
  tagline: string;
  includes: string[];
  /** Feature matrix keys, see PACKAGE_FEATURES below. */
  features: Record<string, string>;
  /**
   * 'waitlist' because the package includes the Video Course, whose lessons
   * do not exist yet. 'buy' when checkout is active. 'free' for the free tier.
   */
  action: 'waitlist' | 'buy' | 'free';
}

export const PACKAGES: Package[] = [
  {
    slug: 'free',
    name: 'Free Starter',
    priceInr: 0,
    tagline: 'Start with a taste of the exam.',
    includes: ['1 mini mock', '15 practice questions', 'All free videos', '4-week plan'],
    features: {
      'Mini mock': '1',
      'Practice questions': '15',
      'Free video library': 'All',
      'Study planner': '4-week plan',
      'Core practice papers': '-',
      'Full-length mock series': '-',
      'Video course': '-',
      'Doubt support': '-',
      'Live classes': '-',
    },
    action: 'free',
  },
  {
    slug: 'papers',
    name: 'Practice Paper Pack',
    priceInr: 499,
    tagline: 'Ten original Core papers with full solutions.',
    includes: ['10 original Core papers', 'Worked solutions', 'Printable PDFs'],
    features: {
      'Mini mock': '-',
      'Practice questions': '-',
      'Free video library': '-',
      'Study planner': '-',
      'Core practice papers': '10',
      'Full-length mock series': '-',
      'Video course': '-',
      'Doubt support': '-',
      'Live classes': '-',
    },
    action: 'buy',
  },
  {
    slug: 'mocks',
    name: 'Mock Test Series',
    priceInr: 999,
    tagline: 'Five full-length timed mocks.',
    includes: ['5 full-length timed mocks', 'Score analysis', 'Solution review'],
    features: {
      'Mini mock': '-',
      'Practice questions': '-',
      'Free video library': '-',
      'Study planner': '-',
      'Core practice papers': '-',
      'Full-length mock series': '5',
      'Video course': '-',
      'Doubt support': '-',
      'Live classes': '-',
    },
    action: 'buy',
  },
  {
    slug: 'videos',
    name: 'Video Course',
    priceInr: 3999,
    tagline: 'Recorded lessons for all four task types.',
    includes: ['Recorded lessons for all four task types', "12 months' access"],
    features: {
      'Mini mock': '-',
      'Practice questions': '-',
      'Free video library': '-',
      'Study planner': '-',
      'Core practice papers': '-',
      'Full-length mock series': '-',
      'Video course': "12 months",
      'Doubt support': '-',
      'Live classes': '-',
    },
    action: 'waitlist',
  },
  {
    slug: 'complete',
    name: 'Complete A to Z',
    priceInr: 5999,
    tagline: 'Everything you need, in one package.',
    includes: [
      'Practice papers + mock series',
      'Video course',
      'Study planner',
      'Doubt support',
    ],
    features: {
      'Mini mock': '-',
      'Practice questions': '-',
      'Free video library': '-',
      'Study planner': 'Yes',
      'Core practice papers': 'Yes',
      'Full-length mock series': 'Yes',
      'Video course': 'Yes',
      'Doubt support': 'Yes',
      'Live classes': '-',
    },
    action: 'waitlist',
  },
  {
    slug: 'live',
    name: 'Live Batch',
    priceInr: 9999,
    tagline: 'Complete A to Z plus live guidance.',
    includes: [
      'Everything in Complete A to Z',
      'Live classes',
      'Weekly doubt session',
    ],
    features: {
      'Mini mock': '-',
      'Practice questions': '-',
      'Free video library': '-',
      'Study planner': 'Yes',
      'Core practice papers': 'Yes',
      'Full-length mock series': 'Yes',
      'Video course': 'Yes',
      'Doubt support': 'Yes',
      'Live classes': 'Weekly session',
    },
    action: 'waitlist',
  },
];

export const PACKAGE_FEATURE_ROWS = [
  'Core practice papers',
  'Full-length mock series',
  'Video course',
  'Study planner',
  'Doubt support',
  'Live classes',
  'Mini mock',
  'Practice questions',
  'Free video library',
] as const;

export function formatPrice(inr: number): string {
  return inr === 0 ? 'Free' : `₹${inr.toLocaleString('en-IN')}`;
}
