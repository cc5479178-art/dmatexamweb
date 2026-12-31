import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { SEARCH_INDEX } from '../data/search';

export function SearchBox({ onNavigate }: { onNavigate?: () => void }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);

  const results = query.trim()
    ? SEARCH_INDEX.filter((e) => `${e.title} ${e.keywords}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 6)
    : [];

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  function go(path: string) {
    setOpen(false);
    setQuery('');
    onNavigate?.();
    navigate(path);
  }

  return (
    <div ref={ref} className="relative w-full max-w-[220px]">
      <label htmlFor="site-search" className="sr-only">Search this site</label>
      <div className="relative">
        <Search size={16} strokeWidth={1.75} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
        <input
          id="site-search"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results[0]) {
              e.preventDefault();
              go(results[0].path);
            }
          }}
          placeholder="Search pages and resources"
          className="input !min-h-10 !py-0 !pl-9 !pr-3 !text-sm"
          role="combobox"
          aria-expanded={open && results.length > 0}
          aria-controls="search-results"
          aria-autocomplete="list"
        />
      </div>
      {open && query.trim() && (
        <div id="search-results" role="listbox" className="absolute left-0 right-0 top-full z-50 mt-1 rounded-panel border border-line bg-paper p-2 shadow-menu">
          {results.length === 0 ? (
            <p className="px-3 py-2 text-sm text-ink-soft">No matches. Try “mock”, “packages” or “exam”.</p>
          ) : (
            <ul>
              {results.map((r) => (
                <li key={r.path} role="option" aria-selected={false}>
                  <button onClick={() => go(r.path)} className="block w-full rounded-control px-3 py-2 text-left text-sm font-medium hover:bg-mist">
                    {r.title}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
