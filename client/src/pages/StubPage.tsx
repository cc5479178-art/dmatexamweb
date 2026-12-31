import { Link, useLocation } from 'react-router-dom';

const TITLES: Record<string, { title: string; text: string; link?: { to: string; label: string } }> = {
  '/about': {
    title: 'About dMAT Prep by Abroad Aspirants',
    text: 'An independent preparation platform by Abroad Aspirants Consultancy, helping Indian graduates prepare for Germany\'s Digital Master Test. Full page coming in a later phase.',
  },
  '/syllabus': {
    title: 'Syllabus & modules',
    text: 'Detailed breakdown of the Core Module (Figure Sequences, Mathematical Equations, Latin Squares) and the General Academic Module. Coming in a later phase.',
  },
  '/eligibility': {
    title: 'Eligibility',
    text: 'Who needs the dMAT, qualifying degree categories from the Summer 2027 intake, and transitional arrangements. Always confirm exact eligibility with APS. Coming in a later phase.',
  },
  '/courses': {
    title: 'Courses & packages',
    text: 'Study kits, mock test series and complete preparation packages. Demo prices shown are proposals pending client approval. Catalog with filters coming in a later phase.',
  },
  '/papers': {
    title: 'Study papers',
    text: 'Original practice papers with solutions. Verified released previous papers will be listed only with redistribution authorization. Coming in a later phase.',
  },
  '/mock-tests': {
    title: 'Mock tests',
    text: 'Timed mock examinations with section timers, question navigation and server-side grading. Full mock engine coming in a later phase.',
  },
  '/practice': {
    title: 'Free practice',
    text: 'Take the free 12-question diagnostic now — no sign-up required.',
    link: { to: '/practice', label: 'Start the diagnostic' },
  },
  '/resources': {
    title: 'Free resources',
    text: 'Official preparation PDFs, explainer videos and study guides. Coming in a later phase.',
  },
  '/videos': {
    title: 'Video library',
    text: 'Official dMAT explainer videos and reviewed third-party channels, linked to their publishers. Coming in a later phase.',
  },
  '/study-plan': {
    title: 'Study plan',
    text: 'A customizable four-week preparation plan. Interactive planner coming in a later phase.',
  },
  '/blog': {
    title: 'Blog',
    text: 'Exam updates, study strategies and Germany application guidance. Coming in a later phase.',
  },
  '/faq': {
    title: 'FAQs',
    text: 'See the exam guide for the full FAQ list.',
    link: { to: '/exam', label: 'Open exam guide' },
  },
  '/contact': {
    title: 'Contact us',
    text: 'Phone: +91 9494998269 • Email: admissions@abroadaspirants.in • Mon–Sat, 9:30 AM–7:00 PM IST. Offices in Guntur and Hyderabad. Enquiry form coming in a later phase.',
  },
  '/login': {
    title: 'Sign in',
    text: 'Student accounts (Google sign-in and email/password) arrive with the authentication phase. No account is needed for the free diagnostic.',
  },
  '/register': {
    title: 'Create account',
    text: 'Student registration arrives with the authentication phase.',
  },
  '/privacy': {
    title: 'Privacy policy',
    text: 'Draft for client and legal review. Minimum data collection, opt-in marketing and retention settings will be documented here. Not yet legally reviewed.',
  },
  '/terms': {
    title: 'Terms of use',
    text: 'Draft for client and legal review. Not yet legally reviewed.',
  },
  '/refund-policy': {
    title: 'Refund policy',
    text: 'Draft for client review. Refunds will follow client-approved terms; no instant-refund promise is made. Not yet legally reviewed.',
  },
  '/image-credits': {
    title: 'Image credits',
    text: 'Credits and rights status for brand assets and photography will be listed here. Client must confirm reuse rights before publication.',
  },
  '/cart': { title: 'Your cart', text: 'Your cart is empty. Purchases are disabled in demo mode.' },
  '/checkout': { title: 'Checkout', text: 'Checkout is disabled in demo mode. Sandbox payment (Razorpay test mode) arrives with the commerce phase.' },
};

export default function StubPage() {
  const { pathname } = useLocation();
  const page = TITLES[pathname] ?? { title: 'Coming soon', text: 'This page is part of a later build phase.' };
  return (
    <div className="container-site max-w-3xl py-24">
      <p className="text-xs font-semibold uppercase tracking-widest text-coral">Phase 1 placeholder</p>
      <h1 className="mt-2 font-heading text-4xl font-extrabold">{page.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">{page.text}</p>
      {page.link && (
        <Link to={page.link.to} className="btn-primary mt-8">
          {page.link.label}
        </Link>
      )}
      <div className="mt-8">
        <Link to="/" className="text-sm font-semibold text-coral hover:underline">
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
