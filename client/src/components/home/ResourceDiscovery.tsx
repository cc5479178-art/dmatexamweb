import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { OFFICIAL_LINKS } from '../../data/exam';
import { INDEPENDENT_RESOURCES } from '../../data/resources';
import { OFFICIAL_VIDEOS, VIDEOS } from '../../data/videos';

interface ResourceItem {
  title: string;
  type: 'PDF' | 'Video' | 'Practice' | 'Model test';
  topic: string;
  level: string;
  language: string;
  price: 'Free' | 'Paid';
  url: string;
  publisher: string;
  external: boolean;
}

const ITEMS: ResourceItem[] = [
  {
    title: 'Official preparatory booklet',
    type: 'PDF',
    topic: 'General Academic',
    level: 'All',
    language: 'English',
    price: 'Free',
    url: OFFICIAL_LINKS.booklet,
    publisher: 'g.a.s.t.',
    external: true,
  },
  ...OFFICIAL_VIDEOS.map((v): ResourceItem => ({
    title: v.label,
    type: 'Video',
    topic: 'Official explainer',
    level: 'All',
    language: 'English',
    price: 'Free',
    url: v.url,
    publisher: 'd-mat.de',
    external: true,
  })),
  ...INDEPENDENT_RESOURCES.map((r): ResourceItem => ({
    title: r.label,
    type: r.kind === 'pdf' ? 'PDF' : r.kind === 'mock' ? 'Model test' : 'Practice',
    topic: 'Independent',
    level: 'Mixed',
    language: 'English',
    price: 'Free',
    url: r.url,
    publisher: r.publisher,
    external: true,
  })),
  ...VIDEOS.map((v): ResourceItem => ({
    title: v.title,
    type: 'Video',
    topic: v.topic,
    level: 'Mixed',
    language: v.language ?? 'English',
    price: 'Free',
    url: `https://www.youtube.com/watch?v=${v.id}`,
    publisher: v.channel,
    external: true,
  })),
  {
    title: 'Free mini mock (15 Core questions)',
    type: 'Model test',
    topic: 'Core Module',
    level: 'Mixed',
    language: 'English',
    price: 'Free',
    url: '/mock-tests',
    publisher: 'Abroad Aspirants',
    external: false,
  },
];

const TYPES = ['All', 'PDF', 'Video', 'Practice', 'Model test'] as const;

export function ResourceDiscovery() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<(typeof TYPES)[number]>('All');
  const [topic, setTopic] = useState('All');
  const [language, setLanguage] = useState('All');
  const [availability, setAvailability] = useState<'All' | 'Free' | 'Paid'>('All');

  const topics = useMemo(() => ['All', ...Array.from(new Set(ITEMS.map((i) => i.topic)))], []);

  const filtered = useMemo(
    () =>
      ITEMS.filter((item) => {
        if (query.trim() && !`${item.title} ${item.publisher} ${item.topic}`.toLowerCase().includes(query.trim().toLowerCase())) return false;
        if (type !== 'All' && item.type !== type) return false;
        if (topic !== 'All' && item.topic !== topic) return false;
        if (language !== 'All' && item.language !== language) return false;
        if (availability !== 'All' && item.price !== availability) return false;
        return true;
      }),
    [query, type, topic, language, availability],
  );

  const filterKey = JSON.stringify({ query, type, topic, language, availability });

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <label htmlFor="rd-search" className="label">Search resources</label>
          <input id="rd-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Title, publisher or topic" className="input" />
        </div>
        <div>
          <label htmlFor="rd-type" className="label">Type</label>
          <select id="rd-type" value={type} onChange={(e) => setType(e.target.value as (typeof TYPES)[number])} className="input">
            {TYPES.map((t) => <option key={t} value={t}>{t === 'All' ? 'All types' : t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="rd-topic" className="label">Topic</label>
          <select id="rd-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="input">
            {topics.map((t) => <option key={t} value={t}>{t === 'All' ? 'All topics' : t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="rd-language" className="label">Language</label>
          <select id="rd-language" value={language} onChange={(e) => setLanguage(e.target.value)} className="input">
            <option value="All">All languages</option>
            <option value="English">English</option>
            <option value="Telugu">Telugu</option>
          </select>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <label htmlFor="rd-availability" className="label !mb-0">Availability</label>
        <select id="rd-availability" value={availability} onChange={(e) => setAvailability(e.target.value as 'All' | 'Free' | 'Paid')} className="input !min-h-10 w-auto !py-0 !text-sm">
          <option value="All">All</option>
          <option value="Free">Free</option>
          <option value="Paid">Paid</option>
        </select>
        <p className="text-sm text-ink-soft" aria-live="polite">{filtered.length} resources shown</p>
      </div>

      {filtered.length === 0 ? (
        <div className="enter-soft mt-4 rounded-panel bg-mist p-6">
          <p className="font-bold">No resources match these filters.</p>
          <p className="mt-1 text-sm text-ink-soft">
            {availability === 'Paid'
              ? 'No paid resources are published yet. Free official and original materials are available now.'
              : 'Try clearing the search or choosing different filters.'}
          </p>
          <button onClick={() => { setQuery(''); setType('All'); setTopic('All'); setLanguage('All'); setAvailability('All'); }} className="btn-secondary mt-3 !min-h-10 !px-4 !text-sm">
            Reset filters
          </button>
        </div>
      ) : (
        <ul key={filterKey} className="mt-4 divide-y divide-line rounded-panel border border-line">
          {filtered.map((item, i) => (
            <li key={`${item.type}-${item.title}`} className="enter-soft flex flex-wrap items-center gap-3 p-4" style={{ animationDelay: `${Math.min(i * 40, 300)}ms` }}>
              <span className="rounded-control bg-sky px-2 py-1 text-xs font-bold text-navy">{item.type}</span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold">{item.title}</p>
                <p className="text-xs text-ink-soft">{item.publisher} · {item.topic} · {item.language} · {item.price}</p>
              </div>
              {item.external ? (
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="link text-sm">Open ↗</a>
              ) : (
                <Link to={item.url} className="link text-sm">Open →</Link>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-xs text-ink-soft">
        Official materials are free at their source and are never sold here. Independent resources are labelled by publisher and await editor review.
      </p>
    </div>
  );
}
