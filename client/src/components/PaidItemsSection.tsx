import { getPaidItems, PAID_KIND_LABELS, type PaidKind } from '../lib/catalog';
import { formatPrice } from '../data/packages';
import { EnquiryButton } from './EnquiryDialog';
import { Badge } from './ui/Badge';

export function PaidItemsSection({
  kind,
  title,
  intro,
  emptyText,
}: {
  kind: PaidKind;
  title: string;
  intro: string;
  emptyText: string;
}) {
  const items = getPaidItems(kind);

  return (
    <section aria-labelledby={`paid-${kind}`}>
      <h2 id={`paid-${kind}`} className="font-heading text-2xl font-bold">{title}</h2>
      <p className="mt-2 max-w-3xl text-sm text-ink-soft">{intro}</p>
      {items.length === 0 ? (
        <div className="mt-4 rounded-panel border border-dashed border-control p-5 text-sm text-ink-soft">
          {emptyText}
        </div>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} className="card-hover flex flex-col rounded-panel border border-line bg-paper p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Badge variant="info">{PAID_KIND_LABELS[item.kind]}</Badge>
                <Badge variant={item.status === 'waitlist' ? 'warning' : 'success'}>
                  {item.status === 'waitlist' ? 'Waitlist' : 'Enquiries open'}
                </Badge>
              </div>
              <h3 className="mt-3 font-heading text-base font-bold">{item.title}</h3>
              <p className="mt-1 flex-1 text-sm text-ink-soft">{item.description}</p>
              <p className="mt-3 font-mono text-xl font-bold tabular-nums text-navy">{formatPrice(item.priceInr)}</p>
              <div className="mt-3">
                <EnquiryButton
                  target={{ itemKey: item.id, itemTitle: item.title, priceInr: item.priceInr }}
                  label={item.status === 'waitlist' ? 'Join the waitlist' : 'Enquire to buy'}
                  className="btn-primary !min-h-10 !px-4 !text-sm"
                />
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-xs text-ink-soft">
        Online payment is not active yet. Enquiries are free and no charge is made until the consultancy confirms availability.
      </p>
    </section>
  );
}
