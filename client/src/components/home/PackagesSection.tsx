import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PACKAGES, PACKAGE_FEATURE_ROWS, formatPrice } from '../../data/packages';

function PackageAction({ slug, action, full = false }: { slug: string; action: 'waitlist' | 'buy' | 'free'; full?: boolean }) {
  const cls = `btn-primary ${full ? 'w-full' : ''} !min-h-10 !px-4 !text-sm`;
  if (action === 'free') {
    return <Link to="/mock-tests" className={cls}>Start free</Link>;
  }
  if (action === 'waitlist') {
    return <Link to={`/packages/${slug}`} className={cls}>Join the waitlist</Link>;
  }
  return <Link to={`/packages/${slug}`} className={cls}>View package</Link>;
}

const NEEDS = [
  { value: 'unsure', label: 'Not sure yet' },
  { value: 'papers', label: 'Core practice papers' },
  { value: 'mocks', label: 'Full-length mocks' },
  { value: 'videos', label: 'Video lessons' },
  { value: 'everything', label: 'Everything' },
  { value: 'live', label: 'Live guidance' },
];
const WEEK_OPTIONS = ['2 weeks or less', '3 to 4 weeks', '5 to 8 weeks', 'More than 8 weeks'];

export function PackagesSection() {
  const [need, setNeed] = useState('unsure');
  const [weeks, setWeeks] = useState(WEEK_OPTIONS[1]);
  const [suggestion, setSuggestion] = useState<{ slug: string; reason: string } | null>(null);

  function suggest() {
    const map: Record<string, { slug: string; reason: string }> = {
      live: { slug: 'live', reason: 'You want live classes and a weekly doubt session.' },
      everything: { slug: 'complete', reason: 'You want papers, mocks, videos and a study planner together.' },
      videos: { slug: 'videos', reason: 'You want structured recorded lessons for all four task types.' },
      mocks: { slug: 'mocks', reason: 'You want full-length timed mocks with score analysis.' },
      papers: { slug: 'papers', reason: 'You want original Core papers with worked solutions.' },
      unsure: { slug: 'free', reason: 'Start free, then upgrade when you know what you need. You have ' + weeks.toLowerCase() + '.' },
    };
    setSuggestion(map[need]);
  }

  const suggested = suggestion ? PACKAGES.find((p) => p.slug === suggestion.slug)! : null;

  return (
    <div>
      {/* Desktop comparison table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">Package comparison</caption>
          <thead>
            <tr>
              <th scope="col" className="p-3 text-left font-bold">Feature</th>
              {PACKAGES.map((p) => (
                <th key={p.slug} scope="col" className={`p-3 text-center ${p.slug === 'complete' ? 'bg-sky' : ''}`}>
                  <span className="block font-heading text-base font-bold">{p.name}</span>
                  <span className="mt-1 block font-mono font-bold tabular-nums">{formatPrice(p.priceInr)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PACKAGE_FEATURE_ROWS.map((feature) => (
              <tr key={feature} className="border-t border-line">
                <th scope="row" className="p-3 text-left font-medium">{feature}</th>
                {PACKAGES.map((p) => (
                  <td key={p.slug} className={`p-3 text-center ${p.slug === 'complete' ? 'bg-sky' : ''}`}>
                    {p.features[feature] === '-' ? (
                      <span className="text-ink-soft" aria-label="Not included">–</span>
                    ) : (
                      p.features[feature]
                    )}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-line">
              <th scope="row" className="p-3 text-left font-bold">Access</th>
              {PACKAGES.map((p) => (
                <td key={p.slug} className={`p-3 text-center ${p.slug === 'complete' ? 'bg-sky' : ''}`}>
                  <PackageAction slug={p.slug} action={p.action} />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile accordion */}
      <div className="space-y-3 md:hidden">
        {PACKAGES.map((p) => (
          <details key={p.slug} className="group rounded-panel border border-line bg-paper" open={p.slug === 'complete'}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4">
              <span className="font-heading text-lg font-bold">{p.name}</span>
              <span className="font-mono font-bold tabular-nums">{formatPrice(p.priceInr)}</span>
            </summary>
            <div className="border-t border-line p-4">
              <ul className="space-y-1.5 text-sm">
                {p.includes.map((item) => (
                  <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-spruce">✓</span>{item}</li>
                ))}
              </ul>
              <div className="mt-4"><PackageAction slug={p.slug} action={p.action} full /></div>
            </div>
          </details>
        ))}
      </div>

      {/* Two question helper */}
      <div className="mt-10 rounded-panel bg-mist p-6">
        <h3 className="font-heading text-xl font-bold">Not sure where to start?</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="need" className="label">What do you need most?</label>
            <select id="need" value={need} onChange={(e) => setNeed(e.target.value)} className="input">
              {NEEDS.map((n) => <option key={n.value} value={n.value}>{n.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="weeks" className="label">How many weeks do you have?</label>
            <select id="weeks" value={weeks} onChange={(e) => setWeeks(e.target.value)} className="input">
              {WEEK_OPTIONS.map((w) => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
        </div>
        <button onClick={suggest} className="btn-primary mt-4">Suggest a package</button>
        {suggestion && suggested && (
          <div className="mt-4 rounded-control bg-paper p-4" aria-live="polite">
            <p className="font-bold">Suggested: {suggested.name} ({formatPrice(suggested.priceInr)})</p>
            <p className="mt-1 text-sm text-ink-soft">{suggestion.reason}</p>
            <Link to={`/packages/${suggested.slug}`} className="link mt-2 inline-block text-sm">See what is included →</Link>
          </div>
        )}
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        Packages that include the Video Course are on the waitlist until the recorded lessons exist.
        Online payment activates before launch; until then, enquiries are welcome.
      </p>
    </div>
  );
}
