import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Flag } from 'lucide-react';
import { mockApi, type AttemptPayload } from '../lib/mockApi';
import { useAuth } from '../lib/auth';
import { setLastAttempt } from '../lib/studentData';
import { Shape, ShapeMatrix, ShapeSequence } from '../components/Shape';

const TOPIC_LABELS: Record<string, string> = {
  'figure-sequences': 'Figure Sequences',
  'mathematical-equations': 'Mathematical Equations',
  'latin-squares': 'Latin Squares',
};

function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function ExamPlayer() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState<AttemptPayload | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flags, setFlags] = useState<string[]>([]);
  const [current, setCurrent] = useState(0);
  const [remainingMs, setRemainingMs] = useState<number | null>(null);
  const [saveState, setSaveState] = useState<'saved' | 'saving' | 'error'>('saved');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submittingRef = useRef(false);
  const { user } = useAuth();
  const email = user?.email ?? 'guest';

  useEffect(() => {
    if (!attemptId) return;
    mockApi
      .getAttempt(attemptId)
      .then(({ attempt: a }) => {
        if (a.status === 'submitted') {
          navigate(`/results/${a.attemptId}`, { replace: true });
          return;
        }
        setAttempt(a);
        setAnswers(a.answers);
        setFlags(a.flags);
        setRemainingMs(a.deadline - Date.now());
        setLastAttempt(email, a.attemptId);
      })
      .catch((e) => setError(e.message));
  }, [attemptId, navigate, email]);

  const doSubmit = useCallback(async () => {
    if (!attemptId || submittingRef.current) return;
    submittingRef.current = true;
    try {
      await mockApi.submitAttempt(attemptId);
      navigate(`/results/${attemptId}`);
    } catch (e) {
      setError((e as Error).message);
      submittingRef.current = false;
    }
  }, [attemptId, navigate]);

  useEffect(() => {
    if (!attempt) return;
    const iv = window.setInterval(() => {
      const left = attempt.deadline - Date.now();
      setRemainingMs(left);
      if (left <= 0) void doSubmit();
    }, 500);
    return () => window.clearInterval(iv);
  }, [attempt, doSubmit]);

  async function persist(nextAnswers: Record<string, number>, nextFlags: string[]) {
    if (!attemptId) return;
    setSaveState('saving');
    try {
      await mockApi.saveAttempt(attemptId, nextAnswers, nextFlags);
      setSaveState('saved');
    } catch {
      setSaveState('error');
    }
  }

  function choose(qid: string, choice: number) {
    const next = { ...answers, [qid]: choice };
    setAnswers(next);
    void persist(next, flags);
  }

  function toggleFlag(qid: string) {
    const next = flags.includes(qid) ? flags.filter((f) => f !== qid) : [...flags, qid];
    setFlags(next);
    void persist(answers, next);
  }

  if (error && !attempt) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper p-6">
        <div className="max-w-md text-center">
          <h1 className="font-heading text-2xl font-bold">Could not load this attempt</h1>
          <p className="mt-2 text-ink-soft">{error}</p>
          <button onClick={() => window.location.reload()} className="btn-primary mt-6">Retry</button>
        </div>
      </div>
    );
  }
  if (!attempt) {
    return (
      <div className="min-h-screen bg-paper p-6" role="status" aria-label="Loading your mock">
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="skeleton h-6 w-48 rounded-control" />
          <div className="skeleton h-4 w-72 rounded-control" />
          <div className="skeleton h-40 w-full rounded-panel" />
          <span className="sr-only">Loading your mock…</span>
        </div>
      </div>
    );
  }

  const q = attempt.questions[current];
  const answeredCount = Object.keys(answers).length;
  const unanswered = attempt.questions.filter((item) => answers[item.id] === undefined).map((item) => attempt.questions.indexOf(item) + 1);
  const lowTime = remainingMs !== null && remainingMs <= 10_000;

  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-30 border-b border-line bg-paper">
        <div className="container-site flex h-16 items-center justify-between gap-4">
          <div>
            <p className="font-heading font-bold">{attempt.title}</p>
            <p className="text-xs text-ink-soft">Original practice · not the official exam</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-ink-soft" aria-live="polite">
              {saveState === 'saving' ? 'Saving…' : saveState === 'error' ? 'Save failed, will retry' : 'Saved'}
            </span>
            <span
              className={`rounded-control px-3 py-2 font-mono text-lg font-bold tabular-nums ${lowTime ? 'bg-signal text-white' : 'bg-mist text-ink'}`}
              role="timer"
              aria-label={`${formatClock(remainingMs ?? 0)} remaining`}
            >
              {formatClock(remainingMs ?? 0)}
            </span>
          </div>
        </div>
      </header>

      <div className="container-site grid gap-6 py-6 lg:grid-cols-[1fr_240px]">
        <main>
          <p className="text-sm font-bold text-coral">
            {TOPIC_LABELS[q.topic] ?? q.topic} · Question {current + 1} of {attempt.questions.length}
          </p>
          <h1 className="mt-2 font-heading text-xl font-bold leading-snug">{q.prompt}</h1>
          {q.visual?.kind === 'sequence' && Array.isArray(q.visual.cells) && (
            <div className="mt-6 overflow-x-auto">
              <ShapeSequence cells={q.visual.cells as string[]} />
              {q.visual.caption && <p className="mt-3 text-center text-xs text-ink-soft">{q.visual.caption}</p>}
            </div>
          )}
          {q.visual?.kind === 'matrix' && Array.isArray(q.visual.cells?.[0]) && (
            <div className="mt-6 overflow-x-auto">
              <ShapeMatrix cells={q.visual.cells as string[][]} />
              {q.visual.caption && <p className="mt-3 text-center text-xs text-ink-soft">{q.visual.caption}</p>}
            </div>
          )}

          <fieldset className="mt-6">
            <legend className="sr-only">Choose one answer</legend>
            <div className="grid gap-3">
              {q.choices.map((choice, i) => {
                const selected = answers[q.id] === i;
                return (
                  <button
                    key={i}
                    onClick={() => choose(q.id, i)}
                    aria-pressed={selected}
                    className={`flex min-h-12 items-center gap-3 rounded-control border p-4 text-left transition-colors ${
                      selected ? 'border-coral bg-mist' : 'border-line bg-paper hover:border-control'
                    }`}
                  >
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${selected ? 'border-coral bg-coral' : 'border-control'}`} aria-hidden="true">
                      {selected && <span className="h-2 w-2 rounded-full bg-white" />}
                    </span>
                    {q.choiceVisuals && <Shape name={q.choiceVisuals[i]} size={40} className="shrink-0 text-ink" />}
                    <span className="text-sm font-medium">{choice}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0} className="btn-secondary !min-h-11 !px-4 !text-sm">
              Previous
            </button>
            <button
              onClick={() => toggleFlag(q.id)}
              aria-pressed={flags.includes(q.id)}
              className={`btn-secondary !min-h-11 !px-4 !text-sm ${flags.includes(q.id) ? '!border-gold !bg-gold' : ''}`}
            >
              <Flag size={16} strokeWidth={1.75} /> {flags.includes(q.id) ? 'Flagged' : 'Mark for review'}
            </button>
            {answers[q.id] !== undefined && (
              <button
                onClick={() => {
                  const next = { ...answers };
                  delete next[q.id];
                  setAnswers(next);
                  void persist(next, flags);
                }}
                className="btn-secondary !min-h-11 !px-4 !text-sm"
              >
                Clear answer
              </button>
            )}
            {current < attempt.questions.length - 1 ? (
              <button onClick={() => setCurrent((c) => c + 1)} className="btn-secondary !min-h-11 !px-4 !text-sm">Next</button>
            ) : (
              <button onClick={() => setConfirmOpen(true)} className="btn-primary !min-h-11 !px-4 !text-sm">Review & submit</button>
            )}
          </div>
        </main>

        <aside aria-label="Question navigator">
          <div className="rounded-panel border border-line bg-paper p-4">
            <p className="text-sm font-bold">Questions</p>
            <p className="mt-1 text-xs text-ink-soft">{answeredCount} answered · {attempt.questions.length - answeredCount} unanswered</p>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {attempt.questions.map((item, i) => {
                const isAnswered = answers[item.id] !== undefined;
                const isFlagged = flags.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrent(i)}
                    aria-label={`Question ${i + 1}${isAnswered ? ', answered' : ', unanswered'}${isFlagged ? ', flagged' : ''}`}
                    aria-current={i === current}
                    className={`relative flex h-11 w-11 items-center justify-center rounded-control font-mono text-sm font-bold ${
                      i === current ? 'ring-2 ring-coral' : ''
                    } ${isAnswered ? 'bg-navy text-white' : 'border border-line bg-paper text-ink'}`}
                  >
                    {i + 1}
                    {isFlagged && <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-gold" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
            <button onClick={() => setConfirmOpen(true)} className="btn-primary mt-4 w-full !min-h-11 !text-sm">Submit mock</button>
            <p className="mt-3 text-xs leading-relaxed text-ink-soft">No notes or calculator in this simulation. Answers save automatically.</p>
          </div>
        </aside>
      </div>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgb(21_40_59/0.5)] p-4" role="dialog" aria-modal="true" aria-labelledby="submit-title">
          <div className="w-full max-w-md rounded-panel bg-paper p-6 shadow-menu">
            <h2 id="submit-title" className="font-heading text-xl font-bold">Submit your mock?</h2>
            <div className="mt-3 text-sm leading-relaxed">
              {unanswered.length > 0 && <p className="text-signal">Unanswered: question {unanswered.join(', ')}. Wrong answers cost nothing, so unanswered questions score zero.</p>}
              {flags.length > 0 && <p className="mt-2">Flagged for review: question {flags.map((f) => attempt.questions.findIndex((x) => x.id === f) + 1).join(', ')}.</p>}
              {unanswered.length === 0 && <p>You answered all {attempt.questions.length} questions.</p>}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => setConfirmOpen(false)} className="btn-secondary">Keep working</button>
              <button onClick={() => void doSubmit()} disabled={submittingRef.current} className="btn-primary">
                {submittingRef.current ? 'Submitting…' : 'Submit and see results'}
              </button>
            </div>
          </div>
        </div>
      )}
      {error && attempt && <p className="container-site pb-6 text-sm font-bold text-signal" role="alert">{error}</p>}
    </div>
  );
}
