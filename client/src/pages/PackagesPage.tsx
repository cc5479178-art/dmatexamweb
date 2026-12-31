import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { PACKAGES, formatPrice } from '../data/packages';

export function PackageActionLink({ slug, action }: { slug: string; action: 'waitlist' | 'buy' | 'free' }) {
  if (action === 'free') {
    return <Link to="/mock-tests" className="btn-primary !min-h-10 !px-4 !text-sm">Start free</Link>;
  }
  if (action === 'waitlist') {
    return <Link to={`/packages/${slug}`} className="btn-secondary !min-h-10 !px-4 !text-sm">Join the waitlist</Link>;
  }
  return <Link to={`/packages/${slug}`} className="btn-primary !min-h-10 !px-4 !text-sm">View package</Link>;
}

export default function PackagesPage() {
  return (
    <div className="container-site py-12">
      <PageHeader
        title="2027 preparation packages"
        intro="Clear inclusions and honest availability. Packages that need recordings or scheduled sessions are waitlist-only until they exist."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {PACKAGES.map((p) => (
          <article key={p.slug} className="flex flex-col rounded-panel border border-line bg-paper p-6 transition-shadow hover:shadow-menu">
            <h2 className="font-heading text-xl font-bold">{p.name}</h2>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy">{formatPrice(p.priceInr)}</p>
            <p className="mt-2 text-sm text-ink-soft">{p.tagline}</p>
            <ul className="mt-4 flex-1 space-y-1.5 text-sm">
              {p.includes.map((item) => (
                <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-coral">✓</span>{item}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <PackageActionLink slug={p.slug} action={p.action} />
              <Link to={`/packages/${p.slug}`} className="link self-center text-sm">Details →</Link>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 max-w-3xl text-sm text-ink-soft">
        Prices are current catalog proposals pending owner confirmation. Online payment is not active yet;
        until it is, enquiries are welcome and no charge is made. Free features are available to everyone.
      </p>
    </div>
  );
}
