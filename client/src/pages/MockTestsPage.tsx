import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { INDEPENDENT_RESOURCES } from '../data/resources';

export default function MockTestsPage() {
  const externalMocks = INDEPENDENT_RESOURCES.filter((r) => r.kind === 'mock');
  return (
    <div className="container-site py-12">
      <PageHeader
        title="Mock tests"
        intro="Timed, original mock examinations with section timers and full solutions. We publish only mocks whose question inventory is complete and reviewed."
      />

      <section className="mt-10" aria-labelledby="status">
        <h2 id="status" className="font-heading text-2xl font-bold">Availability right now</h2>
        <div className="mt-4 rounded-panel bg-sky p-5">
          <p className="font-bold">Our full-length mocks are not published yet.</p>
          <p className="mt-2 text-sm leading-relaxed">
            A full Core section is 20 tasks in 25 minutes and the General Academic Module about 60 questions in
            90 minutes. We will not advertise or sell a mock until every question exists, has a verified answer
            key, and has passed expert review. Advertised paper and mock packs therefore remain unpurchasable
            for now.
          </p>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="free-now">
        <h2 id="free-now" className="font-heading text-2xl font-bold">Free practice available today</h2>
        <ul className="mt-4 space-y-3">
          <li className="rounded-panel border border-line p-4">
            <p className="font-bold">Original sample puzzle (home page)</p>
            <p className="mt-1 text-sm text-ink-soft">A free interactive Latin square with instant feedback.</p>
            <a href="/#hero-puzzle" className="btn-primary mt-3 !min-h-10 !px-4 !text-sm">Start the free sample</a>
          </li>
          {externalMocks.map((r) => (
            <li key={r.url} className="rounded-panel border border-line p-4">
              <p className="font-bold">{r.label}</p>
              <p className="mt-1 text-sm text-ink-soft">{r.publisher} · external mock, editor review required</p>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block text-sm">Try the publisher's mock ↗</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="coming">
        <h2 id="coming" className="font-heading text-2xl font-bold">What our mocks will include</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
          <li>Section timers: 25 minutes per Core subtest, 90 minutes for the General Academic Module</li>
          <li>Question navigator with flagged and unanswered states, autosave and resume</li>
          <li>Server-side grading once, with section accuracy and step-by-step solutions</li>
          <li>Clear label that practice scores are not official dMAT scores</li>
        </ul>
        <Link to="/practice" className="btn-secondary mt-6">Browse the practice library</Link>
      </section>
    </div>
  );
}
