import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, type DiagnosticResult, type PublicQuestion } from '../lib/api';
import { Shape, ShapeMatrix, ShapeSequence } from '../components/Shape';
import { TOPICS } from '../data/topics';

type Stage = 'loading' | 'error' | 'intro' | 'quiz' | 'submitting' | 'result';

export default function Diagnostic() {
  const [stage, setStage] = useState<Stage>('loading');
  const [questions, setQuestions] = useState<PublicQuestion[]>([]);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getQuestions()
      .then((d) => {
        setQuestions(d.questions);
        setStage('intro');
      })
      .catch((e) => {
        setError(e.message);
        setStage('error');
      });
  }, []);

  async function start() {
    setStage('loading');
    try {
      const { attemptId } = await api.startAttempt();
      setAttemptId(attemptId);
      setAnswers({});
      setCurrent(0);
      setStage('quiz');
    } catch (e) {
      setError((e as Error).message);
      setStage('error');
    }
  }

  async function submit() {
    if (!attemptId) return;
    setStage('submitting');
    try {
      const { result } = await api.submitAttempt(attemptId, answers);
      setResult(result);
      setStage('result');
    } catch (e) {
      setError((e as Error).message);
      setStage('error');
    }
  }

  if (stage === 'loading') {
    return (
      <div className="container-site py-24 text-center text-muted" role="status">
        Loading the diagnostic…
      </div>
    );
  }

  if (stage === 'error') {
    return (
      <div className="container-site py-24 text-center">
        <h1 className="font-heading text-2xl font-bold text-error">Something went wrong</h1>
        <p className="mt-2 text-muted">{error}</p>
        <button onClick={() => window.location.reload()} className="btn-primary mt-6">
          Retry
        </button>
      </div>
    );
  }

  if (stage === 'intro') {
    return (
      <div className="container-site max-w-3xl py-16">
        <h1 className="font-heading text-4xl font-extrabold">Free dMAT diagnostic</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {questions.length} original practice questions — three from each dMAT component. Answer at your
          own pace; explanations appear after submission.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {TOPICS.map((t) => (
            <div key={t.id} className="card p-5">
              <h2 className="font-heading font-bold">{t.label}</h2>
              <p className="mt-1 text-sm text-muted">{t.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-lg bg-warning-bg p-4 text-sm text-warning">
          Original demo practice — not official exam questions. Raw practice scores are not official scaled
          dMAT scores.
        </div>
        <button onClick={start} className="btn-primary mt-8">
          Start the diagnostic
        </button>
      </div>
    );
  }

  if (stage === 'result' && result) {
    return <ResultView result={result} onRetry={() => setStage('intro')} />;
  }

  const q = questions[current];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="container-site max-w-3xl py-12">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>
          Question {current + 1} of {questions.length}
        </span>
        <span>{answeredCount} answered</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-border" role="progressbar" aria-valuenow={answeredCount} aria-valuemax={questions.length}>
        <div className="h-full bg-coral transition-all" style={{ width: `${(answeredCount / questions.length) * 100}%` }} />
      </div>

      <article className="card mt-8 p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-coral">
          {TOPICS.find((t) => t.id === q.topic)?.label} • {q.difficulty}
        </p>
        <h1 className="mt-2 font-heading text-xl font-bold leading-snug">{q.prompt}</h1>

        {q.passage && (
          <div className="mt-4 whitespace-pre-line rounded-lg bg-paper p-4 text-sm leading-relaxed text-body">
            {q.passage}
          </div>
        )}
        {q.visual?.kind === 'sequence' && Array.isArray(q.visual.cells) && (
          <div className="mt-6">
            <ShapeSequence cells={q.visual.cells as string[]} />
            {q.visual.caption && <p className="mt-3 text-center text-xs text-muted">{q.visual.caption}</p>}
          </div>
        )}
        {q.visual?.kind === 'matrix' && Array.isArray(q.visual.cells?.[0]) && (
          <div className="mt-6 overflow-x-auto">
            <ShapeMatrix cells={q.visual.cells as string[][]} />
            {q.visual.caption && <p className="mt-3 text-center text-xs text-muted">{q.visual.caption}</p>}
          </div>
        )}

        <fieldset className="mt-6">
          <legend className="sr-only">Choose one answer</legend>
          <div className="grid gap-3">
            {q.choices.map((choice, i) => {
              const selected = answers[q.id] === i;
              return (
                <label
                  key={i}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors ${
                    selected ? 'border-coral bg-coral/5' : 'border-border hover:border-muted'
                  }`}
                >
                  <input
                    type="radio"
                    name={q.id}
                    checked={selected}
                    onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                    className="h-4 w-4 accent-coral"
                  />
                  {q.choiceVisuals && (
                    <span className="text-ink">
                      <Shape name={q.choiceVisuals[i]} size={40} />
                    </span>
                  )}
                  <span className="text-sm">{choice}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </article>

      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="btn-secondary"
        >
          Previous
        </button>
        {current < questions.length - 1 ? (
          <button onClick={() => setCurrent((c) => c + 1)} className="btn-secondary">
            Next
          </button>
        ) : (
          <button onClick={submit} disabled={stage === 'submitting'} className="btn-primary">
            {stage === 'submitting' ? 'Submitting…' : `Submit (${answeredCount}/${questions.length} answered)`}
          </button>
        )}
      </div>
      {answeredCount < questions.length && current === questions.length - 1 && (
        <p className="mt-3 text-right text-xs text-warning">
          {questions.length - answeredCount} question(s) unanswered — they will be marked incorrect.
        </p>
      )}
    </div>
  );
}

function ResultView({ result, onRetry }: { result: DiagnosticResult; onRetry: () => void }) {
  return (
    <div className="container-site max-w-3xl py-12">
      <h1 className="font-heading text-3xl font-extrabold">Your diagnostic result</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="card p-6 text-center">
          <p className="font-heading text-4xl font-extrabold tabular-nums text-ink">
            {result.score}/{result.total}
          </p>
          <p className="mt-1 text-sm text-muted">Raw practice score</p>
        </div>
        <div className="card p-6 text-center">
          <p className="font-heading text-4xl font-extrabold tabular-nums text-ink">{result.percentage}%</p>
          <p className="mt-1 text-sm text-muted">Accuracy</p>
        </div>
        <div className="card p-6 text-center">
          <p className="font-heading text-4xl font-extrabold tabular-nums text-ink">
            {result.perQuestion.filter((p) => !p.isCorrect && p.givenAnswer !== null).length}
          </p>
          <p className="mt-1 text-sm text-muted">Incorrect answers</p>
        </div>
      </div>

      <h2 className="mt-10 font-heading text-xl font-bold">Topic breakdown</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {TOPICS.map((t) => {
          const b = result.topicBreakdown[t.id];
          if (!b) return null;
          return (
            <div key={t.id} className="card flex items-center justify-between p-4">
              <span className="text-sm font-medium">{t.label}</span>
              <span className="font-heading font-bold tabular-nums">
                {b.correct}/{b.total}
              </span>
            </div>
          );
        })}
      </div>

      <h2 className="mt-10 font-heading text-xl font-bold">Question review</h2>
      <ol className="mt-4 space-y-4">
        {result.perQuestion.map((p, i) => {
          const q = questionsFind(p.id);
          return (
            <li key={p.id} className={`card p-5 ${p.isCorrect ? 'border-success' : 'border-error'}`}>
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm font-medium">
                  {i + 1}. {q?.prompt}
                </p>
                <span className={`shrink-0 text-sm font-semibold ${p.isCorrect ? 'text-success' : 'text-error'}`}>
                  {p.isCorrect ? 'Correct' : p.givenAnswer === null ? 'Unanswered' : 'Incorrect'}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">
                Correct answer: {q?.choices[p.correctAnswer]}
                {p.givenAnswer !== null && !p.isCorrect && ` — you chose: ${q?.choices[p.givenAnswer]}`}
              </p>
              <p className="mt-2 rounded-lg bg-paper p-3 text-sm leading-relaxed text-body">{p.explanation}</p>
            </li>
          );
        })}
      </ol>

      <p className="mt-6 rounded-lg bg-warning-bg p-4 text-sm text-warning">{result.disclaimer}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <button onClick={onRetry} className="btn-secondary">
          Retake diagnostic
        </button>
        <Link to="/courses" className="btn-primary">
          Explore preparation plans
        </Link>
      </div>
    </div>
  );
}

// Lazy import to avoid circular dependency at module load
import { DIAGNOSTIC_QUESTIONS_META } from '../data/questionsMeta';
function questionsFind(id: string) {
  return DIAGNOSTIC_QUESTIONS_META.find((q) => q.id === id);
}
