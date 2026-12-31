import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';

const GRID: string[][] = [
  ['C', '', 'E', 'D', '?'],
  ['', '', 'A', '', ''],
  ['A', '', '', 'E', ''],
  ['', '', '', 'A', ''],
  ['', '', '', 'B', 'E'],
];
const ANSWER_ROW = 0;
const ANSWER_COL = 4;
const ANSWER = 'A';
const EXPLANATION =
  'Column 5 already has E, and row 1 has C, E and D, so the answer is A or B. Rows 2, 3 and 4 already have A in columns 3, 1 and 4. Row 5 cannot have A in column 5 because E is there, so its A goes in column 2. The last A must be in column 5 of row 1.';
const TOTAL_SECONDS = 75;
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

type Stage = 'idle' | 'answering' | 'correct' | 'timeout' | 'equation' | 'equation-done';

const RING_R = 30;
const RING_C = 2 * Math.PI * RING_R;

export function HeroPuzzle() {
  const [stage, setStage] = useState<Stage>('idle');
  const [remainingMs, setRemainingMs] = useState(TOTAL_SECONDS * 1000);
  const [timeTaken, setTimeTaken] = useState<number | null>(null);
  const [wrongLetter, setWrongLetter] = useState<string | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (stage !== 'answering') return;
    intervalRef.current = window.setInterval(() => {
      setRemainingMs((ms) => {
        const next = ms - 100;
        if (next <= 0) {
          setStage('timeout');
          return 0;
        }
        return next;
      });
    }, 100);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [stage]);

  function pickLetter(letter: string) {
    if (stage === 'correct' || stage === 'timeout') return;
    if (stage === 'idle') setStage('answering');
    if (letter === ANSWER) {
      setTimeTaken(Math.round(TOTAL_SECONDS - remainingMs / 1000));
      setStage('correct');
    } else {
      setWrongLetter(letter);
      window.setTimeout(() => setWrongLetter(null), 1200);
    }
  }

  function reset() {
    setStage('idle');
    setRemainingMs(TOTAL_SECONDS * 1000);
    setTimeTaken(null);
    setWrongLetter(null);
  }

  const secondsLeft = Math.ceil(remainingMs / 1000);
  const lowTime = stage === 'answering' && secondsLeft <= 10;
  const ringProgress = remainingMs / (TOTAL_SECONDS * 1000);

  return (
    <div className="texture-grid rounded-panel border border-line bg-paper p-5 shadow-menu md:p-6">
      <p className="mb-3 text-xs font-bold text-ink-soft">Original sample · Core practice</p>
      {stage !== 'equation' && stage !== 'equation-done' ? (
        <>
          <div className="flex items-start justify-between gap-4">
            <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
              Each letter A to E appears once in every row and column. Which letter replaces the
              question mark?
            </p>
            <div
              className="relative shrink-0"
              role="timer"
              aria-label={`${secondsLeft} seconds remaining`}
            >
              <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true">
                <circle cx="38" cy="38" r={RING_R} fill="none" stroke="var(--line)" strokeWidth="5" />
                <circle
                  cx="38"
                  cy="38"
                  r={RING_R}
                  fill="none"
                  stroke={lowTime ? 'var(--signal)' : 'var(--navy)'}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={RING_C}
                  strokeDashoffset={RING_C * (1 - ringProgress)}
                  transform="rotate(-90 38 38)"
                  style={{ transition: 'stroke-dashoffset 100ms linear, stroke 200ms' }}
                />
              </svg>
              <span
                className={`absolute inset-0 flex items-center justify-center font-mono text-lg font-bold tabular-nums ${lowTime ? 'text-signal' : 'text-ink'}`}
              >
                {secondsLeft}
              </span>
            </div>
          </div>

          <div
            className="mx-auto mt-5 grid w-max grid-cols-5 gap-px overflow-hidden rounded-control border border-control bg-control"
            role="group"
            aria-label="Latin square puzzle"
          >
            {GRID.map((row, r) =>
              row.map((cell, c) => {
                const isQuestion = cell === '?';
                const solvedCell = stage === 'correct' && (r === ANSWER_ROW || c === ANSWER_COL);
                const settleDelay = r * 100 + c * 20;
                return (
                  <div
                    key={`${r}-${c}`}
                    className={`flex h-11 w-11 items-center justify-center font-mono text-lg font-bold md:h-12 md:w-12 ${
                      isQuestion ? 'bg-gold text-ink' : 'bg-paper text-ink'
                    } ${solvedCell ? 'bg-sky' : ''}`}
                    style={{
                      animation: `settle 200ms ease both`,
                      animationDelay: `${settleDelay}ms`,
                      transition: 'background-color 200ms',
                      transitionDelay: solvedCell ? `${(r + c) * 40}ms` : '0ms',
                    }}
                  >
                    {isQuestion && stage === 'correct' ? ANSWER : cell || '\u00a0'}
                  </div>
                );
              }),
            )}
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2" role="group" aria-label="Answer choices">
            {LETTERS.map((letter) => (
              <button
                key={letter}
                onClick={() => pickLetter(letter)}
                disabled={stage === 'correct' || stage === 'timeout'}
                className={`min-h-12 min-w-12 rounded-control border font-mono text-lg font-bold transition-colors ${
                  wrongLetter === letter
                    ? 'border-signal bg-signal text-white'
                    : stage === 'correct' && letter === ANSWER
                      ? 'border-navy bg-navy text-white'
                      : 'border-control bg-paper text-ink hover:border-navy hover:bg-mist'
                }`}
                aria-label={`Choose letter ${letter}`}
              >
                {letter}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="mt-4 min-h-6 text-sm">
            {stage === 'answering' && wrongLetter && (
              <p className="font-bold text-signal">Not quite. Check the row and the column again.</p>
            )}
            {stage === 'timeout' && (
              <div>
                <p className="font-bold text-signal">Time is up. Reset and try again.</p>
                <button onClick={reset} className="btn-secondary mt-3 !min-h-10 !px-4 !text-sm">
                  <RotateCcw size={16} strokeWidth={1.75} /> Reset puzzle
                </button>
              </div>
            )}
            {stage === 'correct' && (
              <div className="rounded-control bg-mist p-4">
                <p className="flex items-center gap-2 font-bold text-navy">
                  <Check size={18} strokeWidth={2.25} /> Correct. You solved it in {timeTaken}s.
                </p>
                <p className="mt-2 leading-relaxed text-ink-soft">{EXPLANATION}</p>
                <button onClick={() => setStage('equation')} className="link mt-3 inline-block">
                  Try an equation next →
                </button>
              </div>
            )}
            {stage === 'idle' && (
              <p className="text-ink-soft">Tap a letter to start the practice timer. The 75 second count is the Core Module average pacing (20 tasks in 25 minutes), not an official exam clock.</p>
            )}
          </div>
        </>
      ) : (
        <EquationPuzzle onBack={reset} onDone={() => setStage('equation-done')} />
      )}
      {stage === 'equation-done' && (
        <div className="mt-4">
          <button onClick={reset} className="btn-secondary w-full">
            Back to the Latin square
          </button>
        </div>
      )}
    </div>
  );
}

function EquationPuzzle({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [feedback, setFeedback] = useState<'wrong' | 'right' | null>(null);

  function check() {
    const ok = Number(a) === 10 && Number(b) === 16 && Number(c) === 17;
    setFeedback(ok ? 'right' : 'wrong');
    if (ok) onDone();
  }

  return (
    <div>
      <h3 className="font-heading text-xl font-bold">Three equations, whole numbers 1 to 20</h3>
      <div className="mt-4 space-y-2 font-mono text-lg">
        <p>A + B = C + 9</p>
        <p>2A = B + 4</p>
        <p>C − B = 1</p>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {([
          ['A', a, setA],
          ['B', b, setB],
          ['C', c, setC],
        ] as const).map(([label, value, setter]) => (
          <div key={label}>
            <label htmlFor={`eq-${label}`} className="label font-mono">
              {label}
            </label>
            <input
              id={`eq-${label}`}
              type="number"
              min={1}
              max={20}
              inputMode="numeric"
              value={value}
              onChange={(e) => setter(e.target.value)}
              className="input text-center font-mono"
            />
          </div>
        ))}
      </div>
      <div aria-live="polite">
        {feedback === 'wrong' && (
          <p className="mt-3 text-sm font-bold text-signal">
            Not yet. Substitute your values into all three equations and check again.
          </p>
        )}
        {feedback === 'right' && (
          <div className="mt-3 rounded-control bg-mist p-4 text-sm">
            <p className="font-bold text-navy">Correct: A = 10, B = 16, C = 17.</p>
            <p className="mt-1 leading-relaxed text-ink-soft">
              C − B = 1 gives C = B + 1. Substituting into the other two equations gives A = 10,
              B = 16, C = 17, and all three check out.
            </p>
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button onClick={check} className="btn-primary">
          Check answers
        </button>
        <button onClick={onBack} className="btn-secondary">
          Back to the grid
        </button>
      </div>
    </div>
  );
}
