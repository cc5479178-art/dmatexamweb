import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PAPERS, type PaperLevel, type PaperType } from '../../data/papers';

export function PapersList() {
  const [type, setType] = useState<'All' | PaperType>('All');
  const [level, setLevel] = useState<'All' | PaperLevel>('All');

  const filtered = PAPERS.filter(
    (p) => (type === 'All' || p.type === type) && (level === 'All' || p.level === level),
  );

  return (
    <div>
      <div className="flex flex-wrap gap-4">
        <div>
          <label htmlFor="filter-type" className="label">Type</label>
          <select id="filter-type" value={type} onChange={(e) => setType(e.target.value as 'All' | PaperType)} className="input w-auto">
            <option value="All">All types</option>
            <option value="Core paper">Core papers</option>
            <option value="Mini mock">Mini mock</option>
            <option value="Practice set">Practice sets</option>
          </select>
        </div>
        <div>
          <label htmlFor="filter-level" className="label">Level</label>
          <select id="filter-level" value={level} onChange={(e) => setLevel(e.target.value as 'All' | PaperLevel)} className="input w-auto">
            <option value="All">All levels</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
            <option value="Mixed">Mixed</option>
          </select>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink-soft" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'paper' : 'papers'} shown
      </p>
      {filtered.length === 0 ? (
        <div className="mt-4 rounded-panel bg-mist p-6">
          <p>No papers match these filters.</p>
          <button onClick={() => { setType('All'); setLevel('All'); }} className="btn-secondary mt-3 !min-h-10 !px-4 !text-sm">
            Reset filters
          </button>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-line rounded-panel border border-line">
          {filtered.map((p) => (
            <li key={p.id} className="grid gap-2 p-4 md:grid-cols-12 md:items-center md:gap-4">
              <div className="md:col-span-4">
                <p className="font-heading text-lg font-bold">{p.name}</p>
                <p className="text-sm text-ink-soft">{p.module}</p>
              </div>
              <p className="text-sm md:col-span-2">{p.questions} questions</p>
              <p className="font-mono text-sm tabular-nums md:col-span-1">{p.minutes ? `${p.minutes} min` : 'Untimed'}</p>
              <p className="text-sm md:col-span-1">{p.level}</p>
              <p className={`text-sm font-bold md:col-span-1 ${p.price === 'Free' ? 'text-spruce' : 'text-ink'}`}>{p.price}</p>
              <div className="md:col-span-3 md:text-right">
                {p.price === 'Free' ? (
                  <Link to="/mock-tests" className="btn-primary !min-h-10 !px-4 !text-sm">Start free</Link>
                ) : (
                  <Link to="/packages/papers" className="btn-secondary !min-h-10 !px-4 !text-sm">Get the pack</Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
