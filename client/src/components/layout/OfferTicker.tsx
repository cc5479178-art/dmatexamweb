import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { getActiveCampaigns } from '../../lib/campaigns';
import { nextTestDate, formatDate, OFFICIAL_LINKS } from '../../data/exam';

interface TickerItem {
  text: string;
  to: string;
  external?: boolean;
}

/** Scrolling strip at the very top: active campaigns plus honest static notices. */
export function OfferTicker() {
  const [paused, setPaused] = useState(false);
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

  function renderGroup(duplicate: boolean) {
    return (
      <div className="flex shrink-0 items-center py-2" aria-hidden={duplicate ? 'true' : undefined}>
        {items.map((item, i) => (
          <span key={i} className="flex items-center">
            {item.external ? (
              <a
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={duplicate ? -1 : undefined}
                className="whitespace-nowrap text-sm font-medium text-white underline-offset-4 hover:text-gold hover:underline"
              >
                {item.text} ↗
              </a>
            ) : (
              <Link
                to={item.to}
                tabIndex={duplicate ? -1 : undefined}
                className="whitespace-nowrap text-sm font-medium text-white underline-offset-4 hover:text-gold hover:underline"
              >
                {item.text}
              </Link>
            )}
            <span aria-hidden="true" className="mx-6 text-gold">•</span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={`ticker flex items-stretch bg-navy-deep ${paused ? 'ticker-paused' : ''}`} role="region" aria-label="Offers and announcements">
      <div className="ticker-view min-w-0 flex-1 overflow-hidden">
        <div className="ticker-track flex w-max">
          {renderGroup(false)}
          {renderGroup(true)}
        </div>
      </div>
      <button
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? 'Play announcements' : 'Pause announcements'}
        className="flex w-10 shrink-0 items-center justify-center border-l border-white/20 text-white hover:bg-navy"
      >
        {paused ? <Play size={14} strokeWidth={1.75} aria-hidden="true" /> : <Pause size={14} strokeWidth={1.75} aria-hidden="true" />}
      </button>
    </div>
  );
}
