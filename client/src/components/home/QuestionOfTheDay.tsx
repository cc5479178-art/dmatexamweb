import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Lightbulb } from 'lucide-react';
import { mockApi, type MockQuestion } from '../../lib/mockApi';
import { useAuth } from '../../lib/auth';
import { isBookmarked, recordDailyAnswer, toggleBookmark } from '../../lib/studentData';
import { ShapeMatrix, ShapeSequence, Shape } from '../Shape';

const TOPIC_LABELS: Record<string, string> = {
  'figure-sequences': 'Figure Sequences',
  'mathematical-equations': 'Mathematical Equations',
  'latin-squares': 'Latin Squares',
};
const HINTS: Record<string, string> = {
  'figure-sequences': 'Follow one shape at a time: position first, then rotation or colour.',
  'mathematical-equations': 'Start with the equation that has the fewest unknowns, then substitute back.',
  'latin-squares': 'Check the fullest row and column that crosses the question mark.',
};

interface DailyResult {
  correct: boolean;
  correctChoice: string;
  explanation: string;
}

export function QuestionOfTheDay() {
  const [question, setQuestion] = useState<MockQuestion | null>(null);
  const [date, setDate] = useState('');
  const [selected, setSelected] = useState<number | null>(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [result, setResult] = useState<DailyResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const { user } = useAuth();
  const email = user?.email ?? 'guest';
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (question) setSaved(isBookmarked(email, question.id));
  }, [question, email]);

  useEffect(() => {
    mockApi
      .getDailyQuestion()
      .then((d) => {
        setQuestion(d.question);
        setDate(d.date);
      })
      .catch((e) => setError(e.message));
  }, []);

  async function check() {
    if (!question || selected === null) return;
    setChecking(true);
    try {
      const r = await mockApi.answerDailyQuestion(question.id, selected);
      setResult(r);
      recordDailyAnswer(email, r.correct);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setChecking(false);
    }
  }

  if (error && !question) {
    return <p className="rounded-panel bg-mist p-4 text-sm text-signal" role="alert">Could not load today&apos;s question. {error}</p>;
  }
  if (!question) {
    return <p className="text-ink-soft" role="status">Loading today&apos;s question…</p>;
  }

  return (
    <div className="rounded-panel border border-line bg-paper p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold text-coral">{TOPIC_LABELS[question.topic] ?? question.topic}</p>
        <p className="font-mono text-xs text-ink-soft">{date}</p>
      </div>
      <h3 className="mt-2 font-heading text-lg font-bold leading-snug">{question.prompt}</h3>
      {question.visual?.kind === 'sequence' && Array.isArray(question.visual.cells) && (
        <div className="mt-4 overflow-x-auto">
          <ShapeSequence cells={question.visual.cells as string[]} />
        </div>
      )}
      {question.visual?.kind === 'matrix' && Array.isArray(question.visual.cells?.[0]) && (
        <div className="mt-4 overflow-x-auto">
          <ShapeMatrix cells={question.visual.cells as string[][]} />
        </div>
      )}
      <div className="mt-4 grid gap-2">
        {question.choices.map((choice, i) => {
          const isSelected = selected === i;
          const isCorrect = result && i === question.choices.indexOf(result.correctChoice);
          const isWrongPick = result && isSelected && !result.correct;
          return (
            <button
              key={i}
              onClick={() => !result && setSelected(i)}
              disabled={Boolean(result)}
              aria-pressed={isSelected}
              className={`flex min-h-11 items-center gap-3 rounded-control border p-3 text-left text-sm font-medium ${
                isCorrect ? 'border-navy bg-sky' : isWrongPick ? 'border-signal bg-mist' : isSelected ? 'border-coral bg-mist' : 'border-line hover:border-control'
              }`}
            >
              {question.choiceVisuals && <Shape name={question.choiceVisuals[i]} size={32} className="shrink-0 text-ink" />}
              {choice}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          onClick={() => {
            const nowSaved = toggleBookmark(email, { id: question.id, topic: question.topic, prompt: question.prompt, savedAt: Date.now() });
            setSaved(nowSaved);
          }}
          aria-pressed={saved}
          className={`btn-secondary !min-h-10 !px-4 !text-sm ${saved ? '!border-gold !bg-gold/20' : ''}`}
        >
          <Bookmark size={16} strokeWidth={1.75} className={saved ? 'fill-gold text-gold' : ''} /> {saved ? 'Saved' : 'Save'}
        </button>
        <button onClick={() => setHintOpen((v) => !v)} aria-expanded={hintOpen} className="btn-secondary !min-h-10 !px-4 !text-sm">
          <Lightbulb size={16} strokeWidth={1.75} /> {hintOpen ? 'Hide hint' : 'Hint'}
        </button>
        {!result && (
          <button onClick={check} disabled={selected === null || checking} className="btn-primary !min-h-10 !px-4 !text-sm">
            {checking ? 'Checking…' : 'Check answer'}
          </button>
        )}
      </div>
      {hintOpen && <p className="mt-3 rounded-control bg-sky p-3 text-sm">{HINTS[question.topic]}</p>}
      {result && (
        <div className="mt-4 rounded-control bg-mist p-4" aria-live="polite">
          <p className={`text-sm font-bold ${result.correct ? 'text-navy' : 'text-signal'}`}>
            {result.correct ? 'Correct.' : `Not quite. The correct answer is ${result.correctChoice}.`}
          </p>
          <p className="mt-2 text-sm leading-relaxed">{result.explanation}</p>
          <Link to="/practice" className="link mt-2 inline-block text-sm">Related practice →</Link>
        </div>
      )}
    </div>
  );
}
