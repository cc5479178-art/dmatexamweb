import { useEffect, useRef, useState } from 'react';

interface Segment {
  id: string;
  label: string;
  minutes: number;
  tasks: string;
  description: string;
  className: string;
}

const SEGMENTS: Segment[] = [
  {
    id: 'fs',
    label: 'Figure Sequences',
    minutes: 25,
    tasks: '20 tasks',
    description: 'Visual patterns: position, rotation and colour changes.',
    className: 'bg-spruce text-white',
  },
  {
    id: 'me',
    label: 'Mathematical Equations',
    minutes: 25,
    tasks: '20 tasks',
    description: 'Solve for unknowns using whole numbers.',
    className: 'bg-spruce-deep text-white',
  },
  {
    id: 'ls',
    label: 'Latin Squares',
    minutes: 25,
    tasks: '20 tasks',
    description: 'Grid logic: each letter appears once per row and column.',
    className: 'bg-spruce text-white',
  },
  {
    id: 'break',
    label: 'Break',
    minutes: 30,
    tasks: 'Break',
    description: 'A break between the Core Module and the General Academic Module.',
    className: 'bg-mist text-ink',
  },
  {
    id: 'gam',
    label: 'General Academic Module',
    minutes: 90,
    tasks: 'About 60 questions',
    description: 'Short academic texts, tables, figures or formulas. Four options, one correct.',
    className: 'bg-sky text-ink',
  },
];

const TOTAL_MINUTES = SEGMENTS.reduce((sum, s) => sum + s.minutes, 0);

export function ExamTimeline() {
  const [selected, setSelected] = useState<Segment>(SEGMENTS[0]);
  const [drawn, setDrawn] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const active = SEGMENTS.find((s) => s.id === selected.id)!;

  return (
    <div ref={ref}>
      <div className="hidden overflow-hidden rounded-control border border-line md:flex" role="group" aria-label="Exam timeline">
        {SEGMENTS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setSelected(s)}
            aria-pressed={selected.id === s.id}
            className={`${s.className} flex min-h-24 flex-col justify-between p-3 text-left transition-transform duration-500 ${
              drawn ? 'scale-x-100' : 'scale-x-0'
            } ${selected.id === s.id ? 'ring-2 ring-inset ring-marigold' : ''}`}
            style={{
              width: `${(s.minutes / TOTAL_MINUTES) * 100}%`,
              transformOrigin: 'left',
              transitionDelay: `${i * 150}ms`,
            }}
          >
            <span className="font-mono text-sm font-bold tabular-nums">{s.minutes} min</span>
            <span className="text-sm font-bold leading-tight">{s.label}</span>
          </button>
        ))}
      </div>
      <ol className="space-y-2 md:hidden">
        {SEGMENTS.map((s) => (
          <li key={s.id}>
            <button
              onClick={() => setSelected(s)}
              aria-pressed={selected.id === s.id}
              className={`${s.className} flex min-h-12 w-full items-center justify-between rounded-control px-4 py-3 text-left ${
                selected.id === s.id ? 'ring-2 ring-inset ring-marigold' : ''
              }`}
            >
              <span className="font-bold">{s.label}</span>
              <span className="font-mono text-sm tabular-nums">{s.minutes} min</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-4 rounded-panel bg-mist p-5" aria-live="polite">
        <p className="font-heading text-lg font-bold">{active.label}</p>
        <p className="mt-1 font-mono text-sm font-bold tabular-nums text-spruce">
          {active.tasks} · {active.minutes} minutes
        </p>
        <p className="mt-2 text-ink-soft">{active.description}</p>
      </div>
      <p className="mt-3 text-sm text-ink-soft">
        Plan for about 3.5 hours at the test centre in total.
      </p>
    </div>
  );
}
