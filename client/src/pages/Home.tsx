import { Link } from 'react-router-dom';
import {
  BookOpen,
  CalendarCheck,
  Compass,
  FileText,
  GraduationCap,
  PenLine,
  Play,
  Timer,
} from 'lucide-react';
import { CampaignCarousel } from '../components/home/CampaignCarousel';
import { HeroPuzzle } from '../components/home/HeroPuzzle';
import { ExamTimeline } from '../components/home/ExamTimeline';
import { QuestionTypes } from '../components/home/QuestionTypes';
import { VideosSection } from '../components/home/VideosSection';
import { EligibilityChecker } from '../components/home/EligibilityChecker';
import { ConsultancyForm } from '../components/home/ConsultancyForm';
import { FaqSection, Testimonials } from '../components/home/FaqSection';
import { SmartImage } from '../components/SmartImage';
import { LearningPathSelector } from '../components/home/LearningPathSelector';
import { QuestionOfTheDay } from '../components/home/QuestionOfTheDay';
import { ResourceDiscovery } from '../components/home/ResourceDiscovery';
import { Reveal } from '../components/motion/Reveal';
import { RoadToGermany } from '../components/home/RoadToGermany';
import { formatPrice } from '../data/packages';
import { getPackages } from '../lib/catalog';
import { OFFICIAL_LINKS, nextTestDate, formatDate } from '../data/exam';
import { site } from '../config/site';

function Section({ title, intro, children, className = '' }: { title: string; intro?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`section-pad ${className}`}>
      <div className="container-site">
        <h2 className="font-heading font-bold">{title}</h2>
        {intro && <p className="mt-2 max-w-2xl text-ink-soft">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

const DISCOVERY = [
  {
    title: 'Core Module Preparation',
    icon: BookOpen,
    color: 'bg-sky',
    benefits: ['Figure Sequences, Equations and Latin Squares', 'Original topic drills with solutions'],
    to: '/packages?type=papers',
    cta: 'Explore Core preparation',
  },
  {
    title: 'General Academic Preparation',
    icon: FileText,
    color: 'bg-lavender',
    benefits: ['Passage, table and formula practice', 'Official sample booklet included free'],
    to: '/practice',
    cta: 'Explore academic practice',
  },
  {
    title: 'Complete dMAT Course',
    icon: GraduationCap,
    color: 'bg-mist',
    benefits: ['Papers, mocks, lessons and planner together', 'Doubt support included'],
    to: '/packages/complete',
    cta: 'See the complete course',
  },
  {
    title: 'Mock Tests & Study Materials',
    icon: Timer,
    color: 'bg-sky',
    benefits: ['Free 25-minute mini mock available now', 'Full-length mocks publish after review'],
    to: '/mock-tests',
    cta: 'Explore mock tests',
  },
];

const FREE_TILES = [
  { title: 'Official Sample Booklet', note: 'Free PDF from g.a.s.t.', href: OFFICIAL_LINKS.booklet, external: true, icon: FileText },
  { title: 'Free Mock Test', note: '15 questions · 25 minutes', href: '/mock-tests', icon: Timer },
  { title: 'Video Lessons', note: 'Official and independent', href: '/videos', icon: Play },
  { title: 'Topic-wise Practice', note: 'Original exam-style questions', href: '/practice', icon: PenLine },
  { title: 'Exam Guide', note: 'Pattern, dates and FAQs', href: '/dmat-exam', icon: Compass },
  { title: 'Four-week Study Plan', note: 'A simple way to begin', href: '/study-plan', icon: CalendarCheck },
];

const ROADMAP = [
  { week: 'Week 1', title: 'Fundamentals', text: 'Learn the exam formats and take the free diagnostic, untimed.', learn: '/dmat-exam', practice: '/mock-tests', test: '/mock-tests' },
  { week: 'Week 2', title: 'Core Skills', text: 'One question type per day at Core pacing.', learn: '/practice', practice: '/practice', test: '/mock-tests' },
  { week: 'Week 3', title: 'General Academic', text: 'Passages, data interpretation and reasoning.', learn: '/practice', practice: '/practice', test: '/mock-tests' },
  { week: 'Week 4', title: 'Mocks and Revision', text: 'Timed practice, error review and rest before the exam.', learn: '/tips', practice: '/mock-tests', test: '/mock-tests' },
];

export default function Home() {
  const next = nextTestDate();
  const featured = getPackages().filter((p) => ['free', 'mocks', 'complete'].includes(p.slug));

  return (
    <>
      <CampaignCarousel />

      {/* B. Campaign hero */}
      <section className="border-b border-line bg-mist">
        <div className="container-site grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="enter-soft mb-4 inline-block border-l-4 border-gold pl-3 text-sm font-bold tracking-wide text-navy">dMAT PREPARATION 2027</p>
            <h1 aria-label="Your Germany Dream Starts Here.">
              {'Your Germany Dream Starts Here.'.split(' ').map((word, i, words) => (
                <span key={word} aria-hidden="true" className="hero-word" style={{ animationDelay: `${120 + i * 70}ms` }}>
                  {word}
                  {i < words.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h1>
            <p className="enter-soft mt-4 max-w-[60ch] text-lg leading-relaxed text-ink-soft" style={{ animationDelay: '480ms' }}>
              Learn the concepts. Practise smarter. Walk into your dMAT with confidence.
            </p>
            <div className="enter-soft mt-6 flex flex-wrap gap-4" style={{ animationDelay: '560ms' }}>
              <Link to="/mock-tests" className="btn-primary">Start Learning for Free</Link>
              <Link to="/packages" className="btn-secondary">Explore dMAT Courses</Link>
            </div>
            <p className="enter-soft mt-4 text-sm text-ink-soft" style={{ animationDelay: '640ms' }}>Independent preparation · Learn at your own pace</p>
          </div>
          <div className="enter-soft relative" style={{ animationDelay: '200ms' }}>
            <div className="ambient-drift">
              <SmartImage
                src="https://images.unsplash.com/photo-1741699428220-65f37f3fbbcb?auto=format&fit=crop&w=1200&q=75"
                alt="Student preparing with headphones in a library"
                credit="Photo: Zoshua Colah, Unsplash (licensed stock, not a client student)"
                className="overflow-hidden rounded-panel"
              />
            </div>
            <div className="absolute -left-3 top-4 rounded-panel bg-gold px-4 py-2 font-heading font-extrabold text-ink shadow-menu">
              2027 · dMAT Prep
            </div>
            <div className="absolute -bottom-4 right-4 rounded-panel border border-line bg-paper p-4 shadow-menu">
              <p className="text-sm font-bold">Free mini mock</p>
              <p className="text-xs text-ink-soft">15 questions · 25 min</p>
              <Link to="/mock-tests" className="link mt-1 inline-block text-sm">Start now →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* C. Course discovery */}
      <Section title="Find the right preparation for you" intro="Four clear paths. Pick the one that matches where you are today.">
        <div className="flex gap-4 overflow-x-auto pb-2 snap-x sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4">
          {DISCOVERY.map((c, i) => (
            <Reveal key={c.title} variant="scale" delay={i * 60} className="min-w-[260px] snap-start sm:min-w-0">
              <article className="card-hover flex h-full flex-col rounded-panel border border-line bg-paper p-5">
              <span className={`flex h-12 w-12 items-center justify-center rounded-panel ${c.color} text-navy`}>
                <c.icon size={24} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold">{c.title}</h3>
              <ul className="mt-2 flex-1 space-y-1.5 text-sm text-ink-soft">
                {c.benefits.map((b) => <li key={b} className="flex gap-2"><span aria-hidden="true" className="text-coral">✓</span>{b}</li>)}
              </ul>
              <Link to={c.to} className="link mt-4 text-sm">{c.cta} →</Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* D. Free resource library */}
      <section className="bg-sky">
        <Section title="Start preparing for free" intro="No login or payment needed for any of these.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FREE_TILES.map((t) => (
              <div key={t.title} className="card-hover flex items-center gap-4 rounded-panel border border-line bg-paper p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-sky text-navy">
                  <t.icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-bold">{t.title}</p>
                  <p className="text-xs text-ink-soft">{t.note}</p>
                  {t.external ? (
                    <a href={t.href} target="_blank" rel="noopener noreferrer" className="link mt-1 inline-block text-sm">Open PDF ↗</a>
                  ) : (
                    <Link to={t.href} className="link mt-1 inline-block text-sm">Open →</Link>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Official samples stay free at their source. Independent resources are labelled by publisher on the{' '}
            <Link to="/practice" className="link">practice library</Link>.
          </p>
        </Section>
      </section>

      <Section title="Discover your resources" intro="Search official and independent materials by type, topic and language.">
        <ResourceDiscovery />
      </Section>

      {/* E. Featured packages */}
      <Section title="Explore dMAT 2027 preparation plans" intro="Clear inclusions and honest availability. Waitlist-only when content is not recorded yet.">
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <article key={p.slug} className="card-hover flex flex-col rounded-panel border border-line bg-paper p-6">
              <h3 className="font-heading text-xl font-bold">{p.name}</h3>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy">{formatPrice(p.priceInr)}</p>
              <ul className="mt-4 flex-1 space-y-1.5 text-sm">
                {p.includes.slice(0, 4).map((item) => (
                  <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-coral">✓</span>{item}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to={`/packages/${p.slug}`} className="btn-secondary !min-h-10 !px-4 !text-sm">View Details</Link>
                {p.action === 'waitlist' && <span className="self-center text-xs font-bold text-ink-soft">Waitlist only</span>}
              </div>
            </article>
          ))}
        </div>
        <Link to="/packages" className="link mt-6 inline-block">Compare all plans →</Link>
      </Section>

      <Section title="Choose your learning path" intro="Three quick questions and we will suggest a realistic next step. No sign-in needed.">
        <LearningPathSelector />
      </Section>

      {/* F. Interactive learning */}
      <section className="bg-lavender">
        <Section title="Discover how you will learn" intro="Learn a concept, try an original question, then review the solution.">
          <ol className="grid gap-4 sm:grid-cols-3">
            {['Learn a concept', 'Try an original question', 'Review the solution'].map((step, i) => (
              <li key={step} className="rounded-panel border border-line bg-paper p-5">
                <p className="font-mono text-2xl font-bold text-coral">{i + 1}</p>
                <p className="mt-1 font-bold">{step}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <QuestionTypes />
          </div>
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
            <div className="mx-auto w-full max-w-md">
              <HeroPuzzle />
            </div>
            <div className="rounded-panel border border-line bg-paper p-6">
              <h3 className="font-heading text-xl font-bold">Ready for a timed attempt?</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                The free mini mock has 15 original Core questions in 25 minutes, with autosave, resume and full
                solutions afterwards.
              </p>
              <Link to="/mock-tests" className="btn-primary mt-4">Continue the free mock</Link>
            </div>
          </div>
        </Section>
      </section>

      <Section title="Practice every day" intro="One reviewed question daily, plus a free way to discover your strengths.">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <QuestionOfTheDay />
          <div className="rounded-panel border border-line bg-paper p-6">
            <h3 className="font-heading text-xl font-bold">Discover your strengths</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Take the free mini mock and get topic-wise accuracy for Figure Sequences, Mathematical Equations and
              Latin Squares, with targeted practice suggestions.
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              <li>Figure Sequences</li>
              <li>Mathematical Equations</li>
              <li>Latin Squares</li>
            </ul>
            <Link to="/mock-tests" className="btn-primary mt-4">Take the free mini mock</Link>
            <p className="mt-3 text-xs text-ink-soft">Practice accuracy only; never an official score or admission prediction.</p>
          </div>
        </div>
      </Section>

      {/* G. Videos */}
      <Section title="Learn at your own pace" intro="Free lessons from official and independent publishers. Click to play; nothing auto-plays.">
        <VideosSection />
      </Section>

      {/* H. Study plan and exam timeline */}
      <section className="bg-mist">
        <Section title="Your path from day one to exam day">
          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {ROADMAP.map((w) => (
              <li key={w.week} className="rounded-panel border border-line bg-paper p-5">
                <p className="text-sm font-bold text-coral">{w.week}</p>
                <h3 className="mt-1 font-heading text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{w.text}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  <Link to={w.learn} className="link">Learn</Link>
                  <Link to={w.practice} className="link">Practise</Link>
                  <Link to={w.test} className="link">Test</Link>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <h3 className="font-heading text-xl font-bold">What happens on test day</h3>
            <div className="mt-4">
              <ExamTimeline />
            </div>
          </div>
          {next && (
            <p className="mt-4 text-sm">
              Next official sitting: <strong>{formatDate(next.testDate)}</strong> · register by {formatDate(next.registerBy)} on the{' '}
              <a href={OFFICIAL_LINKS.registration} target="_blank" rel="noopener noreferrer" className="link">g.a.s.t. portal ↗</a>
            </p>
          )}
        </Section>
      </section>

      <Section title="The road to Germany">
        <RoadToGermany />
      </Section>

      {/* I. Demo and guidance */}
      <Section title="Not sure where to begin?">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-panel border border-line bg-paper p-6">
            <h3 className="font-heading text-xl font-bold">Take the free diagnostic</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Start with the free mini mock to see your strong and weak topics. No sign-up needed to try it.
            </p>
            <Link to="/mock-tests" className="btn-primary mt-4">Start the free mock</Link>
            <h3 className="mt-8 font-heading text-xl font-bold">Prefer personal guidance?</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Our consultancy team can help with university shortlisting, APS guidance and your study abroad plan.
            </p>
            <Link to="/contact" className="link mt-3 inline-block">Talk to an expert →</Link>
          </div>
          <div className="rounded-panel border border-line bg-mist p-6">
            <h3 className="font-heading text-xl font-bold">Request a counselling session</h3>
            <p className="mt-1 text-sm text-ink-soft">Leave your details and we will call you back during working hours.</p>
            <div className="mt-4">
              <ConsultancyForm />
            </div>
          </div>
        </div>
      </Section>

      <Testimonials />

      {/* J. Trust and support */}
      <section className="border-t border-line">
        <Section title="About Abroad Aspirants">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <div>
              <p className="max-w-[60ch] leading-relaxed text-ink-soft">
                {site.brandName} helps Indian graduates with Germany application guidance, profile evaluation and
                university shortlisting. dMAT Prep is our independent preparation platform for the Digital Master Test.
              </p>
              <ul className="mt-4 list-disc space-y-1 pl-5">
                {site.services.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <a href={site.phoneHref} className="link">{site.phone}</a>
                <a href={site.emailHref} className="link">{site.email}</a>
              </div>
              <Link to="/contact" className="btn-secondary mt-4">Contact and support</Link>
            </div>
            <SmartImage
              src="https://images.unsplash.com/photo-1600071915831-ab725ff03c52?auto=format&fit=crop&w=1200&q=75"
              alt="Heidelberg old town"
              credit="Photo: Joshua Rondeau, Unsplash"
              className="overflow-hidden rounded-panel"
            />
          </div>
        </Section>
      </section>

      <section className="bg-sky">
        <Section title="Do I need the dMAT?">
          <EligibilityChecker />
        </Section>
      </section>

      <Section title="Questions before you start?">
        <FaqSection />
      </Section>
    </>
  );
}
