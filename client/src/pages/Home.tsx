import { Link } from 'react-router-dom';
import { EXAM_FACTS, FAQS, DISCLAIMER, upcomingDates } from '../data/examContent';
import { ShapeMatrix } from '../components/Shape';

const TOPIC_CARDS = [
  {
    title: 'Figure Sequences',
    text: 'Recognise patterns, rotations and transformations in visual matrices.',
    to: '/practice#figure-sequences',
  },
  {
    title: 'Mathematical Equations',
    text: 'Solve equations and reason about number patterns under time pressure.',
    to: '/practice#mathematical-equations',
  },
  {
    title: 'Latin Squares',
    text: 'Grid logic puzzles where every row and column holds each symbol once.',
    to: '/practice#latin-squares',
  },
  {
    title: 'General Academic Module',
    text: 'Passage comprehension, data interpretation and logical reasoning.',
    to: '/practice#general-academic',
  },
];

const PACKAGES = [
  {
    name: 'Free Starter',
    price: 'Free',
    tag: 'Demo / proposed package',
    contents: ['Original short diagnostic', 'Preparation guide', 'External video resources'],
  },
  {
    name: 'Study Materials Kit',
    price: '₹499',
    tag: 'Demo price — proposed',
    contents: ['Original concept notes', 'Original practice pack', 'Detailed solutions'],
  },
  {
    name: 'Mock Test Series',
    price: '₹999',
    tag: 'Demo price — proposed',
    contents: ['Practice timer', 'Results & explanations', 'Section-wise analysis'],
  },
  {
    name: 'Complete Prep',
    price: '₹2,999',
    tag: 'Demo price — proposed',
    contents: ['Authorized lessons', 'Study kit', 'Mock test series', 'Progress plan'],
  },
];

const WEEK_PLAN = [
  { week: 'Week 1', title: 'Diagnostic & foundations', text: 'Take the free diagnostic, identify weak topics, revisit fundamentals.' },
  { week: 'Week 2', title: 'Core skills', text: 'Drill Figure Sequences, Mathematical Equations and Latin Squares.' },
  { week: 'Week 3', title: 'General Academic Module', text: 'Passage practice, data interpretation and logical reasoning.' },
  { week: 'Week 4', title: 'Timed simulation & revision', text: 'Full-section timed practice and targeted revision of weak areas.' },
];

export default function Home() {
  const dates = upcomingDates();
  return (
    <>
      {/* Hero */}
      <section className="bg-ink text-white">
        <div className="container-site grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-4 inline-block border-l-4 border-gold pl-3 text-sm font-semibold uppercase tracking-widest text-gold">
              Independent dMAT preparation
            </p>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-white md:text-6xl">
              Your Germany journey starts with better dMAT preparation.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Lessons, original practice, mock exams and clear feedback — built for Indian graduates
              preparing for Germany&apos;s Digital Master Test.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/practice" className="btn-primary">
                Take a free diagnostic
              </Link>
              <Link to="/courses" className="btn border border-white/30 text-white hover:bg-white/10">
                Explore preparation plans
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/60">Independent preparation • Learn at your pace</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-deepnavy p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/50">
              Sample interaction — illustration
            </p>
            <ShapeMatrix
              cells={[
                ['circle', 'square', '?'],
                ['square', '?', 'circle'],
                ['?', 'circle', 'square'],
              ]}
            />
            <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs text-white/70">
              {['Learn', 'Practise', 'Review'].map((s, i) => (
                <div key={s} className="rounded-lg border border-white/10 py-2">
                  <span className="mr-1 text-gold">{i + 1}.</span>
                  {s}
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-white/40">Any score shown in this demo is demo data only.</p>
          </div>
        </div>
      </section>

      {/* Exam at a glance */}
      <section className="border-b border-border bg-white">
        <div className="container-site py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-heading text-3xl font-bold">The dMAT at a glance</h2>
            <Link to="/exam" className="text-sm font-semibold text-coral hover:underline">
              Official guidance & sources →
            </Link>
          </div>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXAM_FACTS.slice(0, 4).map((f) => (
              <div key={f.id} className="border-l-2 border-gold pl-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{f.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-body">{f.value}</dd>
              </div>
            ))}
          </dl>
          {dates.length > 0 && (
            <p className="mt-8 rounded-lg bg-warning-bg px-4 py-3 text-sm text-warning">
              Next published test date: <strong>{dates[0].examDate}</strong> (registration deadline{' '}
              {dates[0].registrationDeadline}). Register only via the official APS/dMAT portals — we never
              process official exam payments. Dates must be rechecked before launch.
            </p>
          )}
        </div>
      </section>

      {/* Practice topics */}
      <section className="container-site py-16">
        <h2 className="font-heading text-3xl font-bold">What you will practise</h2>
        <p className="mt-2 max-w-2xl text-muted">
          Four components of the dMAT, each with original practice material written for this platform.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TOPIC_CARDS.map((t) => (
            <Link key={t.title} to={t.to} className="card group p-6 transition-colors hover:border-coral">
              <h3 className="font-heading text-lg font-bold group-hover:text-coral">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-coral">Practise →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section className="bg-white py-16">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-3xl font-bold">Preparation plans</h2>
              <p className="mt-2 text-muted">
                Proposed packages for review. Prices shown are illustrative demo prices, not verified offerings.
              </p>
            </div>
            <Link to="/courses" className="text-sm font-semibold text-coral hover:underline">
              Compare packages →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {PACKAGES.map((p) => (
              <div key={p.name} className="card flex flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-wide text-warning">{p.tag}</span>
                <h3 className="mt-2 font-heading text-xl font-bold">{p.name}</h3>
                <p className="mt-2 font-heading text-3xl font-extrabold tabular-nums text-ink">{p.price}</p>
                <ul className="mt-4 flex-1 space-y-2 text-sm text-body">
                  {p.contents.map((c) => (
                    <li key={c} className="flex gap-2">
                      <span aria-hidden="true" className="text-success">✓</span>
                      {c}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 rounded-lg bg-paper px-4 py-2 text-center text-sm font-medium text-muted">
                  Purchase disabled in demo
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four-week plan */}
      <section className="container-site py-16">
        <h2 className="font-heading text-3xl font-bold">A four-week starting plan</h2>
        <p className="mt-2 max-w-2xl text-muted">Customize the pace to suit your schedule.</p>
        <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {WEEK_PLAN.map((w) => (
            <li key={w.week} className="card p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-coral">{w.week}</p>
              <h3 className="mt-2 font-heading text-lg font-bold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="container-site max-w-3xl">
          <h2 className="font-heading text-3xl font-bold">Frequently asked questions</h2>
          <div className="mt-8 divide-y divide-border rounded-xl border border-border">
            {FAQS.slice(0, 6).map((f) => (
              <details key={f.q} className="group px-6 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink">
                  {f.q}
                  <span aria-hidden="true" className="text-coral transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <Link to="/faq" className="mt-6 inline-block text-sm font-semibold text-coral hover:underline">
            Read all FAQs →
          </Link>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-ink py-16 text-center text-white">
        <div className="container-site">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            Start with one free practice session.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Twelve original diagnostic questions across all four dMAT components — free, no sign-up required.
          </p>
          <Link to="/practice" className="btn-primary mt-8">
            Take the free diagnostic
          </Link>
        </div>
      </section>

      <div className="border-t border-border bg-paper">
        <div className="container-site py-6">
          <p className="text-xs leading-relaxed text-muted">{DISCLAIMER}</p>
        </div>
      </div>
    </>
  );
}
