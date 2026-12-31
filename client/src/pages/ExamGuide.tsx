import { PageHeader } from '../components/PageHeader';
import { FaqSection } from '../components/home/FaqSection';
import {
  CENTRES,
  DISCLAIMER,
  EXAM_FACTS,
  LAST_CHECKED,
  OFFICIAL_LINKS,
  TEST_DATES,
  formatDate,
} from '../data/exam';

export default function ExamGuide() {
  return (
    <div className="container-site py-12">
      <PageHeader
        title="The dMAT exam guide"
        intro="Source-driven information about Germany's Digital Master Test. Every fact links to its official source."
      />
      <p className="mt-4 max-w-3xl rounded-control bg-sky p-4 text-sm">{DISCLAIMER}</p>
      <p className="mt-2 text-sm text-ink-soft">Checked against d-mat.de on {LAST_CHECKED}. Always recheck before relying on these details.</p>

      <section className="mt-10" aria-labelledby="facts">
        <h2 id="facts" className="font-heading text-2xl font-bold">Key facts</h2>
        <dl className="mt-4 grid gap-4 md:grid-cols-2">
          {EXAM_FACTS.map((f) => (
            <div key={f.id} className="rounded-panel border border-line bg-paper p-5">
              <dt className="font-heading font-bold">{f.label}</dt>
              <dd className="mt-2 text-sm leading-relaxed">{f.value}</dd>
              <dd className="mt-3 text-xs">
                <a href={f.sourceUrl} target="_blank" rel="noopener noreferrer" className="link">Official source ↗</a>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10" aria-labelledby="dates">
        <h2 id="dates" className="font-heading text-2xl font-bold">2027 test dates in India</h2>
        <ul className="mt-4 space-y-3">
          {TEST_DATES.map((d) => (
            <li key={d.testDate} className="rounded-panel border border-line p-4 text-sm">
              <p className="font-mono font-bold tabular-nums">Test: {formatDate(d.testDate)}</p>
              <p className="mt-1">Register by {formatDate(d.registerBy)} · Results {formatDate(d.results)}</p>
              <a href={OFFICIAL_LINKS.registration} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block">
                Register on the official g.a.s.t. portal ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink-soft">
          Centres: {CENTRES.join(', ')}. Registration slots are never guaranteed; confirm on the official portal.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="links">
        <h2 id="links" className="font-heading text-2xl font-bold">Official sources</h2>
        <ul className="mt-4 space-y-2">
          {Object.entries(OFFICIAL_LINKS).map(([key, url]) => (
            <li key={key}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="link">
                {key === 'india' ? 'dMAT in India' : key === 'faq' ? 'Official FAQ' : key === 'registration' ? 'Official registration' : key === 'booklet' ? 'Free official preparation booklet (PDF)' : 'APS India'} ↗
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="faq">
        <h2 id="faq" className="mb-4 font-heading text-2xl font-bold">FAQs</h2>
        <FaqSection />
      </section>
    </div>
  );
}
