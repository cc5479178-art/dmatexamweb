import { Link, useParams } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { PACKAGE_FEATURE_ROWS, formatPrice } from '../data/packages';
import { getPackages } from '../lib/catalog';
import { PackageActionLink } from './PackagesPage';
import NotFound from './NotFound';

export default function PackageDetail() {
  const { slug } = useParams();
  const pkg = getPackages().find((p) => p.slug === slug);
  if (!pkg) return <NotFound />;

  return (
    <div className="container-site max-w-4xl py-12">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link to="/packages" className="link">Packages</Link>
        <span className="mx-2 text-ink-soft">/</span>
        <span>{pkg.name}</span>
      </nav>
      <div className="mt-4">
        <PageHeader title={pkg.name} intro={pkg.tagline} />
      </div>
      <p className="mt-4 font-mono text-3xl font-bold tabular-nums text-navy">{formatPrice(pkg.priceInr)}</p>

      <section className="mt-8" aria-labelledby="includes">
        <h2 id="includes" className="font-heading text-xl font-bold">What is included</h2>
        <ul className="mt-3 space-y-2">
          {pkg.includes.map((item) => (
            <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-coral">✓</span>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8" aria-labelledby="availability">
        <h2 id="availability" className="font-heading text-xl font-bold">Availability and access</h2>
        <div className="mt-3 rounded-panel bg-mist p-4 text-sm leading-relaxed">
          {pkg.action === 'waitlist' && (
            <p>This package includes recorded lessons or live sessions that do not exist yet. Join the waitlist;
            you will not be charged until the content is approved and available.</p>
          )}
          {pkg.action === 'buy' && (
            <p>This package's original content is being prepared. Online payment is not active yet, so send an
            enquiry and the consultancy will contact you when it is available. No charge is made now.</p>
          )}
          {pkg.action === 'free' && (
            <p>Free for everyone: mini practice, free videos and the study plan. No account or payment needed to explore.</p>
          )}
          <p className="mt-2">Access duration and refund terms are shown before any future checkout. No fake discounts or countdowns.</p>
        </div>
      </section>

      <section className="mt-8" aria-labelledby="features">
        <h2 id="features" className="font-heading text-xl font-bold">Feature comparison</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-sm">
            <caption className="sr-only">Features included in {pkg.name}</caption>
            <tbody>
              {PACKAGE_FEATURE_ROWS.map((feature) => (
                <tr key={feature} className="border-b border-line">
                  <th scope="row" className="p-3 text-left font-medium">{feature}</th>
                  <td className="p-3 text-right font-bold">{pkg.features[feature] === '-' ? 'Not included' : pkg.features[feature]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-8 flex flex-wrap gap-4">
        <PackageActionLink pkg={pkg} />
        <Link to="/packages" className="btn-secondary">All packages</Link>
      </div>
    </div>
  );
}
