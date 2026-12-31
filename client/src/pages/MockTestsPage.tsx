import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { mockApi } from '../lib/mockApi';
import { useAuth } from '../lib/auth';
import { setLastAttempt } from '../lib/studentData';
import { INDEPENDENT_RESOURCES } from '../data/resources';
import { PaidItemsSection } from '../components/PaidItemsSection';

export default function MockTestsPage() {
  const navigate = useNavigate();
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const externalMocks = INDEPENDENT_RESOURCES.filter((r) => r.kind === 'mock');

  async function startMiniMock() {
    setStarting(true);
    setError(null);
    try {
      const { attempt } = await mockApi.startAttempt();
      setLastAttempt(user?.email ?? 'guest', attempt.attemptId);
      navigate(`/exam/${attempt.attemptId}`);
    } catch (e) {
      setError((e as Error).message);
      setStarting(false);
    }
  }

  return (
    <div className="container-site py-12">
      <PageHeader
        title="Mock tests"
        intro="Timed, original mock examinations with autosave, resume and full solutions. Practice scores are never official dMAT scores."
      />

      <section className="mt-10" aria-labelledby="mini-mock">
        <h2 id="mini-mock" className="font-heading text-2xl font-bold">Free mini mock · available now</h2>
        <div className="mt-4 rounded-panel border border-line bg-paper p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-xl">
              <h3 className="font-heading text-xl font-bold">Free mini mock</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                15 original Core questions: 5 Figure Sequences, 5 Mathematical Equations and 5 Latin Squares.
                25 minutes on the server clock. Answers autosave, and you can resume after a refresh.
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                <li>No notes or calculator in this simulation</li>
                <li>Flag questions and review them before submitting</li>
                <li>Full solutions and topic breakdown after submission</li>
              </ul>
            </div>
            <div className="text-left lg:text-right">
              <p className="font-mono text-2xl font-bold text-navy">Free</p>
              <p className="text-sm text-ink-soft">15 questions · 25 min</p>
              <button onClick={startMiniMock} disabled={starting} className="btn-primary mt-4">
                {starting ? 'Starting…' : 'Start the mini mock'}
              </button>
              {error && <p className="mt-2 text-sm font-bold text-signal" role="alert">{error}</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="status">
        <h2 id="status" className="font-heading text-2xl font-bold">Full-length mocks</h2>
        <div className="mt-4 rounded-panel bg-sky p-5">
          <p className="font-bold">Full-length mocks are not published yet.</p>
          <p className="mt-2 text-sm leading-relaxed">
            A full Core section is 20 tasks in 25 minutes per subtest and the General Academic Module about 60
            questions in 90 minutes. We will not advertise or sell a full mock until every question exists, has a
            verified answer key, and has passed expert review. Advertised paper and mock packs therefore remain
            unpurchasable for now.
          </p>
        </div>
      </section>

      <div className="mt-10">
        <PaidItemsSection
          kind="mock"
          title="Abroad Aspirants paid mock series"
          intro="Full-length timed mocks created by our faculty, with score analysis and solution review."
          emptyText="No paid mock series is published yet. Full-length mocks appear here only when every question has a verified answer key and passed review."
        />
      </div>

      <section className="mt-10" aria-labelledby="external">
        <h2 id="external" className="font-heading text-2xl font-bold">Independent external mocks</h2>
        <ul className="mt-4 space-y-3">
          {externalMocks.map((r) => (
            <li key={r.url} className="rounded-panel border border-line p-4">
              <p className="font-bold">{r.label}</p>
              <p className="mt-1 text-sm text-ink-soft">{r.publisher} · external mock, editor review required</p>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block text-sm">Try the publisher&apos;s mock ↗</a>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-8 text-sm">
        Looking for practice instead? <Link to="/practice" className="link">Browse the practice library →</Link>
      </p>
    </div>
  );
}
