import { Link } from 'react-router-dom';

const MINI_GRID = [
  ['A', 'B', '?'],
  ['B', 'C', 'A'],
  ['C', 'A', 'B'],
];

export default function NotFound() {
  return (
    <div className="texture-grid">
      <div className="container-site flex flex-col items-center py-24 text-center">
        <div className="inline-grid grid-cols-3 gap-px overflow-hidden rounded-control border border-control bg-control" aria-label="A Latin square with one missing letter">
          {MINI_GRID.flatMap((row, r) =>
            row.map((cell, c) => (
              <span
                key={`${r}-${c}`}
                className={`flex h-14 w-14 items-center justify-center font-mono text-2xl font-bold ${cell === '?' ? 'bg-marigold text-ink' : 'bg-paper text-ink'}`}
              >
                {cell}
              </span>
            )),
          )}
        </div>
        <h1 className="mt-8 font-heading text-4xl font-bold">This page is missing a letter</h1>
        <p className="mt-3 max-w-md text-ink-soft">
          The page you asked for does not exist, or it has moved. Let&apos;s get you back to solid ground.
        </p>
        <Link to="/" className="btn-primary mt-8">Back to home</Link>
      </div>
    </div>
  );
}
