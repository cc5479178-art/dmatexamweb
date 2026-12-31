import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { getActiveCampaigns } from '../../lib/campaigns';
import { nextTestDate, formatDate, OFFICIAL_LINKS } from '../../data/exam';
import { usePrefersReducedMotion } from '../motion/Reveal';

interface TickerItem {
  text: string;
  to: string;
  external?: boolean;
}

/**
 * Top announcement strip. Slides advance every 5s with an eased transform
 * transition (never linear). Pauses on hover, focus, manual pause and when
 * the tab is hidden. Reduced motion disables auto-advance entirely.
 */
export function OfferTicker() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const reduced = usePrefersReducedMotion();
  const next = nextTestDate();
  const items: TickerItem[] = [
    ...getActiveCampaigns().map((c) => ({ text: `${c.offerText} · ${c.headline}`, to: c.link })),
    { text: 'Free mini mock: 15 original questions in 25 minutes', to: '/mock-tests' },
    ...(next
      ? [{ text: `APS India dMAT: ${formatDate(next.testDate)} · Register by ${formatDate(next.registerBy)}`, to: '/dates' }]
      : []),
    { text: '2027 preparation packages · enquiries open, no online payment yet', to: '/packages' },
    { text: 'Free official dMAT sample booklet (PDF)', to: OFFICIAL_LINKS.booklet, external: true },
  ];
  const count = items.length;
  const safeIndex = count === 0 ? 0 : index % count;

  useEffect(() => {
    if (paused || engaged || reduced || document.hidden || count < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), 5000);
    return () => window.clearInterval(id);
  }, [paused, engaged, reduced, count]);

  function step(dir: number) {
    setIndex((safeIndex + dir + count) % count);
  }

  return (
    <div
      className="ticker flex items-stretch bg-navy-deep"
      role="region"
      aria-label="Offers and announcements"
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
    >
      <div className="ticker-view min-w-0 flex-1 overflow-hidden">
        <div className="ticker-track flex" style={{ transform: `translateX(-${(safeIndex * 100) / count}%)` }}>
          {items.map((item, i) => {
            const active = i === safeIndex;
            return (
              <div key={i} className="w-full shrink-0 px-4 py-2 text-center" aria-hidden={!active}>
                {item.external ? (
                  <a
                    href={item.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={active ? undefined : -1}
                    className="text-sm font-medium text-white underline-offset-4 hover:text-gold hover:underline"
                  >
                    {item.text} ↗
                  </a>
                ) : (
                  <Link
                    to={item.to}
                    tabIndex={active ? undefined : -1}
                    className="text-sm font-medium text-white underline-offset-4 hover:text-gold hover:underline"
                  >
                    {item.text}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex shrink-0">
        <button onClick={() => step(-1)} aria-label="Previous announcement" className="flex w-9 items-center justify-center text-white hover:bg-navy">
          <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
        <button
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'Play announcements' : 'Pause announcements'}
          className="flex w-9 items-center justify-center border-x border-white/20 text-white hover:bg-navy"
        >
          {paused ? <Play size={14} strokeWidth={1.75} aria-hidden="true" /> : <Pause size={14} strokeWidth={1.75} aria-hidden="true" />}
        </button>
        <button onClick={() => step(1)} aria-label="Next announcement" className="flex w-9 items-center justify-center text-white hover:bg-navy">
          <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
