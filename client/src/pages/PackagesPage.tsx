import { Link, useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { formatPrice, type Package } from '../data/packages';
import { getPackages } from '../lib/catalog';
import { EnquiryButton } from '../components/EnquiryDialog';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'recorded', label: 'Recorded' },
  { value: 'testseries', label: 'Test Series' },
  { value: 'papers', label: 'Papers' },
  { value: 'live', label: 'Upcoming Live' },
] as const;

const CATEGORY: Record<string, string> = {
  videos: 'recorded',
  mocks: 'testseries',
  papers: 'papers',
  live: 'live',
};

export function PackageActionLink({ pkg }: { pkg: Package }) {
  if (pkg.action === 'free') {
    return <Link to="/mock-tests" className="btn-primary !min-h-10 !px-4 !text-sm">Start free</Link>;
  }
  return (
    <EnquiryButton
      target={{ itemKey: `package:${pkg.slug}`, itemTitle: pkg.name, priceInr: pkg.priceInr }}
      label={pkg.action === 'waitlist' ? 'Join the waitlist' : 'Enquire to buy'}
      className="btn-primary !min-h-10 !px-4 !text-sm"
    />
  );
}

export default function PackagesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const type = FILTERS.some((f) => f.value === searchParams.get('type')) ? searchParams.get('type')! : 'all';
  const packages = getPackages();
  const filtered = type === 'all' ? packages : packages.filter((p) => CATEGORY[p.slug] === type);

  return (
    <div className="container-site py-12">
      <PageHeader
        title="2027 preparation packages"
        intro="Clear inclusions and honest availability. Packages that need recordings or scheduled sessions are waitlist-only until they exist."
      />
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter packages">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setSearchParams(f.value === 'all' ? {} : { type: f.value })}
            aria-pressed={type === f.value}
            className={`min-h-10 rounded-control px-4 text-sm font-bold ${type === f.value ? 'chip-active bg-navy text-white' : 'border border-control bg-paper hover:bg-mist'}`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-ink-soft" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'package' : 'packages'} shown</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((p) => (
          <article key={p.slug} className="card-hover flex flex-col rounded-panel border border-line bg-paper p-6">
            <h2 className="font-heading text-xl font-bold">{p.name}</h2>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy">{formatPrice(p.priceInr)}</p>
            <p className="mt-2 text-sm text-ink-soft">{p.tagline}</p>
            <ul className="mt-4 flex-1 space-y-1.5 text-sm">
              {p.includes.map((item) => (
                <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-coral">✓</span>{item}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <PackageActionLink pkg={p} />
              <Link to={`/packages/${p.slug}`} className="link self-center text-sm">Details →</Link>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 max-w-3xl text-sm text-ink-soft">
        Prices are current catalog proposals pending owner confirmation and can be edited by the academy admin.
        Online payment is not active yet: use the enquiry button and we will contact you. No charge is made.
        Free features are available to everyone.
      </p>
    </div>
  );
}
