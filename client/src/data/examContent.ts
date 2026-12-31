export interface ExamFact {
  id: string;
  label: string;
  value: string;
  sourceUrl: string;
  lastReviewed: string;
}

export const DISCLAIMER =
  'Independent dMAT preparation resource. Exam administration and APS verification are handled by the relevant official organisations. Requirements can change; always consult official sources.';

export const OFFICIAL_LINKS = [
  { label: 'APS India — dMAT', url: 'https://aps-india.de/dmat/' },
  { label: 'dMAT official site', url: 'https://www.d-mat.de/en/' },
  { label: 'dMAT in India (official guidance)', url: 'https://www.d-mat.de/en/dmat-in-india/' },
  { label: 'Exam structure (official)', url: 'https://www.d-mat.de/en/this-is-how-the-dmat-is-structured/' },
  { label: 'FAQs for graduate students in India', url: 'https://www.d-mat.de/en/faq-graduate-students-india/' },
  {
    label: 'Official free preparation PDF (external, free)',
    url: 'https://www.d-mat.de/wp-content/uploads/2026/09/260902_dMAT_General-Academic-Module_Preparatoy-Materials_EN.pdf',
  },
];

export const EXAM_FACTS: ExamFact[] = [
  {
    id: 'name',
    label: 'What is dMAT?',
    value:
      'The Digital Master Test — a computer-delivered academic aptitude assessment incorporated into APS procedures for certain Indian applicants pursuing Master\'s studies in Germany. It is not a medical entrance examination.',
    sourceUrl: 'https://www.d-mat.de/en/dmat-in-india/',
    lastReviewed: '2026-12-27',
  },
  {
    id: 'core-module',
    label: 'Core Module',
    value: 'Figure Sequences, Mathematical Equations and Latin Squares.',
    sourceUrl: 'https://www.d-mat.de/en/this-is-how-the-dmat-is-structured/',
    lastReviewed: '2026-12-27',
  },
  {
    id: 'core-timing',
    label: 'Core Module timing',
    value:
      'Official preparation materials allocate 25 minutes to each core subtest (20 tasks per subtest).',
    sourceUrl: 'https://www.d-mat.de/wp-content/uploads/2026/09/260902_dMAT_General-Academic-Module_Preparatoy-Materials_EN.pdf',
    lastReviewed: '2026-12-27',
  },
  {
    id: 'gam',
    label: 'General Academic Module',
    value:
      'For relevant Indian candidates. Official materials allocate 90 minutes; FAQ indicates about 60 subject questions (counts can vary). Passage-, figure-, table- and formula-based tasks.',
    sourceUrl: 'https://www.d-mat.de/en/faq-graduate-students-india/',
    lastReviewed: '2026-12-27',
  },
  {
    id: 'duration',
    label: 'Overall appointment',
    value: 'Approximately 3.5 hours, including a break.',
    sourceUrl: 'https://www.d-mat.de/en/this-is-how-the-dmat-is-structured/',
    lastReviewed: '2026-12-27',
  },
  {
    id: 'eligibility',
    label: 'Eligibility (from Summer 2027 intake)',
    value:
      'APS guidance identifies qualifying undergraduate degrees in Engineering/Technology, Commerce/Economics, Business/Management and Tourism/Travel/Hospitality. Exceptions and transitional arrangements apply — including a 29 June 2026 cutoff and completed APS certificates. Consult APS for exact eligibility.',
    sourceUrl: 'https://aps-india.de/dmat/',
    lastReviewed: '2026-12-27',
  },
  {
    id: 'scoring',
    label: 'Marking',
    value:
      'Published guidance says wrong answers do not incur a penalty. No written notes or calculator during the actual assessment; mental calculation and time management are taught.',
    sourceUrl: 'https://www.d-mat.de/en/faq-graduate-students-india/',
    lastReviewed: '2026-12-27',
  },
];

export interface ExamDate {
  examDate: string;
  registrationDeadline: string;
}

/** Date-stamped, editable. Expired events are hidden automatically. */
export const UPCOMING_TEST_DATES: ExamDate[] = [
  { examDate: '2027-01-16', registrationDeadline: '2027-01-04' },
  { examDate: '2027-03-13', registrationDeadline: '2027-03-01' },
];

export function upcomingDates(now = new Date()): ExamDate[] {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return UPCOMING_TEST_DATES.filter((d) => new Date(d.examDate) >= today).sort(
    (a, b) => a.examDate.localeCompare(b.examDate),
  );
}

export const FAQS = [
  {
    q: 'What exactly is the dMAT?',
    a: 'The Digital Master Test is a computer-based academic aptitude assessment that forms part of the APS verification procedure for certain Indian graduates applying for Master\'s programs in Germany. It is not a medical entrance exam.',
  },
  {
    q: 'Who needs to take the dMAT?',
    a: 'Relevant Indian applicants in specified degree categories (from the Summer 2027 intake: Engineering/Technology, Commerce/Economics, Business/Management, Tourism/Travel/Hospitality) as identified by APS guidance. Exceptions and transitions apply — always confirm with APS.',
  },
  {
    q: 'What are the modules of the dMAT?',
    a: 'The Core Module covers Figure Sequences, Mathematical Equations and Latin Squares. Relevant candidates also take the General Academic Module with passage-, figure-, table- and formula-based tasks.',
  },
  {
    q: 'How do I register for the official dMAT?',
    a: 'Registration happens exclusively through the official APS/dMAT portals. This website never processes official exam registration payments — we link out to the official registration page.',
  },
  {
    q: 'Is this website an official dMAT provider?',
    a: 'No. dMAT Prep by Abroad Aspirants is an independent preparation resource. We are not the testing authority, an APS partner, or an official exam provider.',
  },
  {
    q: 'Are your practice questions official or previous exam papers?',
    a: 'Our practice questions are original dMAT-style questions written for this platform. We do not fabricate, scrape or sell official previous papers without verified redistribution rights. The official free preparation PDF remains a free external resource.',
  },
  {
    q: 'How long is the official dMAT appointment?',
    a: 'Approximately 3.5 hours including a break. Each Core subtest is allocated 25 minutes (20 tasks each) and the General Academic Module 90 minutes in the official preparation materials.',
  },
  {
    q: 'Does the dMAT have negative marking?',
    a: 'Published guidance indicates that wrong answers do not incur a penalty. Always confirm current rules on the official dMAT website.',
  },
  {
    q: 'Can I use notes or a calculator during the test?',
    a: 'No. The actual assessment is completed without written notes or a calculator. We teach mental calculation and time-management strategies in our preparation materials.',
  },
  {
    q: 'Are the videos on this site official dMAT content?',
    a: 'We link to official explainer videos published on d-mat.de and to independent third-party channels. Third-party videos are external resources — we do not own or endorse their content, and some may contain outdated information.',
  },
];

export const CONTACT = {
  phone: '+91 9494998269',
  phoneHref: 'tel:+919494998269',
  email: 'admissions@abroadaspirants.in',
  emailHref: 'mailto:admissions@abroadaspirants.in',
  hours: 'Monday–Saturday, 9:30 AM–7:00 PM (IST)',
  offices: [
    {
      city: 'Guntur (Head Office)',
      address:
        '2nd Floor, Hitesh Arcade, Beside Karnataka Bank, Amaravathi Road, Guntur, Andhra Pradesh 522002',
      mapUrl: 'https://maps.app.goo.gl/AYe8ss84zTxdjaJr8',
    },
    {
      city: 'Hyderabad',
      address:
        'Flat 304, Kadamanchi Complex, Beside Neerus, Opp. HP Petrol Pump, Chaitanyapuri, Dilsukhnagar, Hyderabad, Telangana 500060',
      mapUrl: 'https://maps.app.goo.gl/xua3XPvAtRQApfx17',
    },
  ],
};
