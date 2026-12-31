import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

interface TypeTab {
  id: string;
  label: string;
  method: string[];
  mistake: string;
}

const TABS: TypeTab[] = [
  {
    id: 'fs',
    label: 'Figure Sequences',
    method: [
      'Pick one shape and follow only that shape across the frames.',
      'Note its position change first, then colour, then rotation.',
      'Check that the other shapes follow the same rule.',
    ],
    mistake: 'Tracking every shape at once, which makes the pattern impossible to see.',
  },
  {
    id: 'me',
    label: 'Mathematical Equations',
    method: [
      'Start with the equation that has the fewest unknowns.',
      'Solve it and substitute the value into the other equations.',
      'Substitute back into the original equations to check.',
    ],
    mistake: 'Arithmetic slips under time pressure. Check each step before moving on.',
  },
  {
    id: 'ls',
    label: 'Latin Squares',
    method: [
      'Find the fullest row or column that crosses the question mark.',
      'Eliminate every letter already present in that line.',
      'Use the crossing column to confirm the only remaining letter.',
    ],
    mistake: 'Guessing before checking the crossing row and column.',
  },
  {
    id: 'gam',
    label: 'General Academic Module',
    method: [
      'Read the passage once for the main idea.',
      'Answer using only what the passage, table or figure states.',
      'Eliminate options that go beyond the text.',
    ],
    mistake: 'Choosing an answer from outside knowledge instead of the passage.',
  },
];

export function QuestionTypes() {
  const [active, setActive] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = e.key === 'ArrowRight' ? (active + 1) % TABS.length : (active - 1 + TABS.length) % TABS.length;
    setActive(next);
    setShowAnswer(false);
    tabRefs.current[next]?.focus();
  }

  const tab = TABS[active];

  return (
    <div>
      <div role="tablist" aria-label="Core question types" onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => {
              setActive(i);
              setShowAnswer(false);
            }}
            className={`min-h-12 rounded-control px-4 font-bold transition-colors ${
              active === i ? 'chip-active bg-navy text-white' : 'border border-control bg-paper text-ink hover:bg-mist'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`panel-${tab.id}`}
        aria-labelledby={`tab-${tab.id}`}
        className="mt-6 grid gap-8 lg:grid-cols-2"
      >
        <div className="rounded-panel border border-line bg-mist p-6">
          <p className="text-sm font-bold text-ink-soft">Example</p>
          <div className="mt-4">{active === 0 ? <FigureExample showAnswer={showAnswer} /> : active === 1 ? <EquationExample showAnswer={showAnswer} /> : active === 2 ? <LatinExample showAnswer={showAnswer} /> : <AcademicExample showAnswer={showAnswer} />}</div>
          <button onClick={() => setShowAnswer((v) => !v)} className="btn-secondary mt-5 !min-h-10 !px-4 !text-sm">
            {showAnswer ? 'Hide answer' : 'Show answer'}
          </button>
        </div>
        <div>
          <p className="text-sm font-bold text-ink-soft">A three step method</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {tab.method.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className="mt-5 flex gap-3 rounded-panel bg-mist p-4">
            <AlertTriangle size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" />
            <p className="text-sm">
              <span className="font-bold">Common mistake: </span>
              {tab.mistake}
            </p>
          </div>
          <Link to="/practice" className="btn-primary mt-6">
            Practise this type
          </Link>
        </div>
      </div>
    </div>
  );
}

function Triangle({ rotation }: { rotation: number }) {
  return (
    <svg width="44" height="44" viewBox="0 0 30 30" role="img" aria-label={`Triangle rotated ${rotation} degrees`}>
      <path d="M15 4 L26 25 L4 25 Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" transform={`rotate(${rotation} 15 15)`} />
    </svg>
  );
}

function FigureExample({ showAnswer }: { showAnswer: boolean }) {
  const frames = [0, 90, 180];
  return (
    <div>
      <div className="flex items-center gap-3 text-navy" aria-label="Sequence of a rotating triangle">
        {frames.map((r) => (
          <span key={r} className="rounded-control border border-line bg-paper p-2">
            <Triangle rotation={r} />
          </span>
        ))}
        <span aria-hidden="true">→</span>
        <span className="rounded-control border-2 border-dashed border-gold bg-paper p-2">
          {showAnswer ? <Triangle rotation={270} /> : <span className="flex h-11 w-11 items-center justify-center font-mono text-xl font-bold">?</span>}
        </span>
      </div>
      {showAnswer && <p className="mt-3 text-sm">The triangle rotates 90° clockwise each step, so the next frame points left.</p>}
    </div>
  );
}

function EquationExample({ showAnswer }: { showAnswer: boolean }) {
  return (
    <div>
      <p className="font-mono text-lg">2A + B = 14, and A = 5. What is B?</p>
      {showAnswer && (
        <p className="mt-3 text-sm">
          Substitute A = 5: 2 × 5 + B = 14, so 10 + B = 14 and <strong>B = 4</strong>.
        </p>
      )}
    </div>
  );
}

function AcademicExample({ showAnswer }: { showAnswer: boolean }) {
  return (
    <div>
      <p className="rounded-control bg-paper p-4 text-sm leading-relaxed">
        A study of 40 students found that those who practised without written notes completed sectional tests
        about 20% faster than those who used scratch paper.
      </p>
      <p className="mt-3 font-mono text-base">Question: What did the study find about practising without notes?</p>
      {showAnswer && <p className="mt-3 text-sm">Students who practised without notes finished sectional tests about 20% faster.</p>}
    </div>
  );
}

function LatinExample({ showAnswer }: { showAnswer: boolean }) {
  const grid = [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', showAnswer ? 'B' : '?'],
  ];
  return (
    <div>
      <div className="inline-grid grid-cols-3 gap-px overflow-hidden rounded-control border border-control bg-control" aria-label="Latin square example">
        {grid.flatMap((row, r) =>
          row.map((cell, c) => (
            <span key={`${r}-${c}`} className="flex h-11 w-11 items-center justify-center bg-paper font-mono text-lg font-bold">
              {cell}
            </span>
          )),
        )}
      </div>
      {showAnswer && <p className="mt-3 text-sm">Row 3 already has C and A, so the missing letter is B. Column 3 confirms it.</p>}
    </div>
  );
}
