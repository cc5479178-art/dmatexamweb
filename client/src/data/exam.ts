/**
 * Exam facts, used exactly as published. Every value links back to an
 * official source. "Checked against d-mat.de on 31 December 2026" is
 * editable in admin.
 */

export const LAST_CHECKED = '31 December 2026';

export const OFFICIAL_LINKS = {
  india: 'https://www.d-mat.de/en/dmat-in-india/',
  faq: 'https://www.d-mat.de/en/faq-graduate-students-india/',
  registration:
    'https://www.gast.de/portal/center-search/center-search/dmat/exams/worldwide?lang=en',
  booklet:
    'https://www.d-mat.de/wp-content/uploads/2026/09/260902_dMAT_General-Academic-Module_Preparatoy-Materials_EN.pdf',
  aps: 'https://aps-india.de/dmat/',
} as const;

export interface ExamFact {
  id: string;
  label: string;
  value: string;
  sourceUrl: string;
}

export const EXAM_FACTS: ExamFact[] = [
  {
    id: 'what',
    label: 'What is the dMAT?',
    value:
      'The digital Master Test, run by g.a.s.t. (Germany). Taken on a computer at a test centre, in English. Single-choice for the academic module.',
    sourceUrl: OFFICIAL_LINKS.india,
  },
  {
    id: 'core',
    label: 'Core Module, 75 minutes',
    value:
      'Figure Sequences: 20 tasks in 25 minutes. Mathematical Equations: 20 tasks in 25 minutes. Latin Squares: 20 tasks in 25 minutes.',
    sourceUrl: OFFICIAL_LINKS.india,
  },
  {
    id: 'break',
    label: 'Break',
    value: '30 minutes between the Core Module and the General Academic Module.',
    sourceUrl: OFFICIAL_LINKS.india,
  },
  {
    id: 'academic',
    label: 'General Academic Module, 90 minutes',
    value:
      'About 60 questions on short academic texts, tables, figures or formulas. Four options, one correct. Topics span mathematics, computing, natural sciences, engineering, business, economics, social sciences and humanities.',
    sourceUrl: OFFICIAL_LINKS.faq,
  },
  {
    id: 'duration',
    label: 'Time at the centre',
    value: 'Plan for about 3.5 hours at the test centre.',
    sourceUrl: OFFICIAL_LINKS.india,
  },
  {
    id: 'scoring',
    label: 'Scoring',
    value:
      'Each module is scored from 0 to 200 with a mean of 100. The total is the sum of both modules. The certificate also shows a percentile rank.',
    sourceUrl: OFFICIAL_LINKS.faq,
  },
  {
    id: 'wrong-answers',
    label: 'Wrong answers and notes',
    value: 'No marks are deducted for wrong answers. Written notes are not allowed.',
    sourceUrl: OFFICIAL_LINKS.faq,
  },
  {
    id: 'eligibility',
    label: 'Who needs it for APS India',
    value:
      "Applicants for a German Master's starting summer semester 2027 or later whose bachelor's degree is in Engineering/Technology; Commerce, Accounting, Finance, Economics; Business/Management; or Tourism/Travel/Hospitality, including applicable integrated degrees. Exceptions and transitional arrangements apply, so always check the official APS guidance for your exact case.",
    sourceUrl: OFFICIAL_LINKS.aps,
  },
  {
    id: 'visa',
    label: 'Visa and universities',
    value:
      'No minimum score is needed for the visa step. Each university decides how it uses the score.',
    sourceUrl: OFFICIAL_LINKS.faq,
  },
  {
    id: 'retakes',
    label: 'Retakes and validity',
    value: 'Unlimited retakes. The certificate is generally valid indefinitely.',
    sourceUrl: OFFICIAL_LINKS.faq,
  },
  {
    id: 'fee',
    label: 'Fee and payment',
    value:
      'EUR 150, paid to g.a.s.t., separate from the APS fee. PayPal or Mastercard/Visa credit card with 3D Secure. Debit cards are not accepted. A valid passport is the only accepted ID.',
    sourceUrl: OFFICIAL_LINKS.faq,
  },
];

export interface TestDate {
  testDate: string;
  registerBy: string;
  results: string;
}

/** 2027 sittings in India. Editable in admin; expired sittings drop off the strip. */
export const TEST_DATES: TestDate[] = [
  { testDate: '2027-01-16', registerBy: '2027-01-04', results: '2027-02-08' },
  { testDate: '2027-03-13', registerBy: '2027-03-01', results: '2027-04-12' },
];

export const CENTRES = [
  'Ahmedabad',
  'Bengaluru',
  'Bhopal',
  'Chandigarh',
  'Chennai',
  'Kolkata',
  'Mananthavady',
  'Mumbai',
  'New Delhi',
  'Pune',
];

export const DISCLAIMER =
  'Independent preparation service. Not affiliated with or endorsed by g.a.s.t., TestDaF-Institut, DAAD or APS India.';

/** Current date in Asia/Kolkata as YYYY-MM-DD, for deadline computations. */
export function kolkataToday(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** Next sitting whose test date has not passed in Asia/Kolkata, if any. */
export function nextTestDate(now = kolkataToday()): TestDate | null {
  const upcoming = TEST_DATES.filter((d) => d.testDate >= now).sort((a, b) =>
    a.testDate.localeCompare(b.testDate),
  );
  return upcoming[0] ?? null;
}
