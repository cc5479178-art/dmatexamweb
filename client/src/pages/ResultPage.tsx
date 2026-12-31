import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { mockApi, type MockResult } from '../lib/mockApi';
import { useAuth } from '../lib/auth';
import { recordMockResult } from '../lib/studentData';

const TOPIC_LABELS: Record<string, string> = {
  'figure-sequences': 'Figure Sequences',
  'mathematical-equations': 'Mathematical Equations',
  'latin-squares': 'Latin Squares',
};

export default function ResultPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState<MockResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (result && user) recordMockResult(user.email, result);
  }, [result, user]);

  useEffect(() => {
    if (!attemptId) return;
    mockApi
      .getResult(attemptId)
      .then(({ result: r }) => setResult(r))
      .catch((e) => setError(e.message));
  }, [attemptId]);

  async function retake() {
    setStarting(true);
    try {
      const { attempt } = await mockApi.startAttempt();
      navigate(`/exam/${attempt.attemptId}`);
    } catch (e) {
      setError((e as Error).message);
      setStarting(false);
    }
  }

  if (error && !result) {
    return (
      <div className="container-site py-24 text-center">
        <h1 className="font-heading text-2xl font-bold">Could not load this result</h1>
        <p className="mt-2 text-ink-soft">{error}</p>
        <Link to="/mock-tests" className="btn-primary mt-6">Back to mock tests</Link>
      </div>
    );
  }
  if (!result) {
    return <div className="container-site py-24 text-ink-soft" role="status">Loading your result…</div>;
  }

  return (
    <div className="container-site max-w-4xl py-12">
      <h1 className="font-heading text-3xl font-extrabold">Your mini mock result</h1>
      {result.timedOut && (
        <p className="mt-3 rounded-control bg-mist p-3 text-sm font-bold text-signal">Time expired, so the mock was submitted automatically with the answers saved so far.</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-panel border border-line p-6 text-center">
          <p className="font-mono text-4xl font-extrabold tabular-nums text-navy">{result.score}/{result.total}</p>
          <p className="mt-1 text-sm text-ink-soft">Raw practice score</p>
        </div>
        <div className="rounded-panel border border-line p-6 text-center">
          <p className="font-mono text-4xl font-extrabold tabular-nums text-navy">{result.percentage}%</p>
          <p className="mt-1 text-sm text-ink-soft">Accuracy</p>
        </div>
        <div className="rounded-panel border border-line p-6 text-center">
          <p className="font-mono text-4xl font-extrabold tabular-nums text-navy">{result.unanswered}</p>
          <p className="mt-1 text-sm text-ink-soft">Unanswered</p>
        </div>
      </div>

      <h2 className="mt-10 font-heading text-xl font-bold">Topic breakdown</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {Object.entries(result.topicBreakdown).map(([topic, b]) => (
          <div key={topic} className="rounded-panel border border-line p-4">
            <p className="text-sm font-bold">{TOPIC_LABELS[topic] ?? topic}</p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full bg-coral" style={{ width: `${(b.correct / b.total) * 100}%` }} />
            </div>
            <p className="mt-2 font-mono text-sm tabular-nums text-ink-soft">{b.correct}/{b.total} correct</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-heading text-xl font-bold">Question review</h2>
      <ol className="mt-4 space-y-4">
        {result.perQuestion.map((p, i) => (
          <li key={p.id} className={`rounded-panel border p-5 ${p.isCorrect ? 'border-navy' : 'border-signal'}`}>
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm font-bold">Question {i + 1} · {TOPIC_LABELS[p.topic] ?? p.topic}</p>
              <span className={`shrink-0 text-sm font-bold ${p.isCorrect ? 'text-navy' : 'text-signal'}`}>
                {p.isCorrect ? 'Correct' : p.givenAnswer === null ? 'Unanswered' : 'Incorrect'}
              </span>
            </div>
            <p className="mt-2 text-sm">
              Correct answer: <strong>{p.correctChoice}</strong>
              {p.givenAnswer !== null && !p.isCorrect && <> · You chose: <strong>{p.givenChoice}</strong></>}
            </p>
            <p className="mt-2 rounded-control bg-mist p-3 text-sm leading-relaxed">{p.explanation}</p>
          </li>
        ))}
      </ol>

      <p className="mt-6 rounded-control bg-sky p-4 text-sm leading-relaxed">{result.disclaimer}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <button onClick={retake} disabled={starting} className="btn-primary">{starting ? 'Starting…' : 'Retake mini mock'}</button>
        <Link to="/mock-tests" className="btn-secondary">All mock tests</Link>
        <Link to="/dashboard" className="link self-center">Go to dashboard</Link>
      </div>
    </div>
  );
}
