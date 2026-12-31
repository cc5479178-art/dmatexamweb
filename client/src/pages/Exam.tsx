import { EXAM_FACTS, FAQS, OFFICIAL_LINKS, DISCLAIMER, upcomingDates } from '../data/examContent';

export default function Exam() {
  const dates = upcomingDates();
  return (
    <div className="container-site max-w-4xl py-14">
      <h1 className="font-heading text-4xl font-extrabold">The dMAT — exam guide</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        Source-driven information about Germany&apos;s Digital Master Test. Every statement below links to
        its official source and a last-reviewed date.
      </p>

      <div className="mt-6 rounded-lg bg-warning-bg p-4 text-sm text-warning">{DISCLAIMER}</div>

      {dates.length > 0 && (
        <section className="mt-10">
          <h2 className="font-heading text-2xl font-bold">Upcoming published test dates</h2>
          <ul className="mt-4 space-y-3">
            {dates.map((d) => (
              <li key={d.examDate} className="card flex flex-wrap items-center justify-between gap-2 p-4">
                <span className="font-heading font-bold tabular-nums">Exam: {d.examDate}</span>
                <span className="text-sm text-muted">Registration deadline: {d.registrationDeadline}</span>
                <a
                  href="https://www.d-mat.de/en/dmat-in-india/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-coral hover:underline"
                >
                  Register via official portal ↗
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">
            Dates are date-stamped and must be rechecked against official sources before launch. We never
            process official registration payments.
          </p>
        </section>
      )}

      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold">Key facts</h2>
        <dl className="mt-4 space-y-4">
          {EXAM_FACTS.map((f) => (
            <div key={f.id} className="card p-5">
              <dt className="font-heading font-bold">{f.label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-body">{f.value}</dd>
              <dd className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
                <a href={f.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-coral hover:underline">
                  Source ↗
                </a>
                <span>Last reviewed: {f.lastReviewed}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold">Official sources</h2>
        <ul className="mt-4 space-y-2">
          {OFFICIAL_LINKS.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-sm text-coral hover:underline">
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold">FAQs</h2>
        <div className="mt-4 divide-y divide-border rounded-xl border border-border">
          {FAQS.map((f) => (
            <details key={f.q} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink">
                {f.q}
                <span aria-hidden="true" className="text-coral transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
