import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ShieldX } from 'lucide-react';
import { useAuth } from '../lib/auth';
import {
  addPaidItem,
  getEnquiries,
  getPaidItems,
  getPackages,
  PAID_KIND_LABELS,
  removePaidItem,
  setEnquiryStatus,
  setPackagePricing,
  updatePaidItem,
  type PaidKind,
  type PaidItem,
  type PaidStatus,
} from '../lib/catalog';
import { formatPrice } from '../data/packages';
import { getActiveCampaigns } from '../lib/campaigns';
import { CampaignManager } from '../components/admin/CampaignManager';

export function Forbidden() {
  return (
    <div className="container-site flex flex-col items-center py-24 text-center">
      <ShieldX size={40} strokeWidth={1.5} className="text-signal" aria-hidden="true" />
      <h1 className="mt-4 font-heading text-3xl font-bold">Permission denied</h1>
      <p className="mt-2 max-w-md text-ink-soft">
        This area is restricted to academy administrators. Your demo account does not have admin access.
      </p>
      <Link to="/dashboard" className="btn-primary mt-6">Go to my dashboard</Link>
    </div>
  );
}

function PackageRow({ slug, onSaved }: { slug: string; onSaved: () => void }) {
  const pkg = getPackages().find((p) => p.slug === slug)!;
  const [price, setPrice] = useState(String(pkg.priceInr));
  const [action, setAction] = useState(pkg.action);
  const [saved, setSaved] = useState(false);
  const locked = pkg.action === 'free';

  return (
    <tr className="border-b border-line">
      <th scope="row" className="p-3 text-left font-medium">{pkg.name}</th>
      <td className="p-3">
        <label className="sr-only" htmlFor={`price-${slug}`}>Price in INR for {pkg.name}</label>
        <input
          id={`price-${slug}`}
          type="number"
          min={0}
          disabled={locked}
          value={locked ? '0' : price}
          onChange={(e) => {
            setPrice(e.target.value);
            setSaved(false);
          }}
          className="input !min-h-10 !w-28"
        />
      </td>
      <td className="p-3">
        <label className="sr-only" htmlFor={`status-${slug}`}>Availability for {pkg.name}</label>
        <select
          id={`status-${slug}`}
          disabled={locked}
          value={action}
          onChange={(e) => {
            setAction(e.target.value as typeof action);
            setSaved(false);
          }}
          className="input !min-h-10 !w-48"
        >
          <option value="free" disabled>Free</option>
          <option value="waitlist">Waitlist (content not ready)</option>
          <option value="buy">Available (enquiries open)</option>
        </select>
      </td>
      <td className="p-3">
        {!locked && (
          <button
            onClick={() => {
              setPackagePricing(slug, Number(price) || 0, action);
              setSaved(true);
              onSaved();
            }}
            className="btn-secondary !min-h-10 !px-4 !text-sm"
          >
            Save
          </button>
        )}
        {saved && <span className="ml-2 text-sm font-bold text-navy" role="status">Saved</span>}
      </td>
    </tr>
  );
}

const EMPTY_FORM = { kind: 'video' as PaidKind, title: '', description: '', price: '0', status: 'waitlist' as PaidStatus };

export default function Admin() {
  const { user } = useAuth();
  const [, setTick] = useState(0);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSaved, setFormSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'admin') return <Forbidden />;

  const refresh = () => setTick((t) => t + 1);
  const packages = getPackages();
  const paidItems = getPaidItems();
  const enquiries = getEnquiries();
  const newEnquiries = enquiries.filter((e) => e.status === 'new').length;

  function submitItem(e: FormEvent) {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      setFormError('Please enter a title of at least 3 characters.');
      return;
    }
    const price = Number(form.price);
    if (!Number.isFinite(price) || price < 0) {
      setFormError('Please enter a valid price (0 or more).');
      return;
    }
    const input = { kind: form.kind, title: form.title.trim(), description: form.description.trim(), priceInr: Math.round(price), status: form.status };
    if (editingId) updatePaidItem(editingId, input);
    else addPaidItem(input);
    setForm(EMPTY_FORM);
    setEditingId(null);
    setFormError(null);
    setFormSaved(true);
    refresh();
  }

  function editItem(item: PaidItem) {
    setEditingId(item.id);
    setForm({ kind: item.kind, title: item.title, description: item.description, price: String(item.priceInr), status: item.status });
    setFormSaved(false);
    setFormError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="p-6 lg:p-8">
      <h1 className="font-heading text-3xl font-bold">Academy Administration</h1>
      <p className="mt-2 max-w-2xl text-sm text-ink-soft">
        Signed in as {user.email} (demo admin). Catalog, pricing and enquiries below are saved in this browser
        (localStorage demo) so you can try the full flow. Production needs a real database and payment provider.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {[
          { label: 'Packages in catalog', value: String(packages.length) },
          { label: 'Paid content items', value: String(paidItems.length) },
          { label: 'New enquiries', value: String(newEnquiries) },
          { label: 'Active campaigns', value: String(getActiveCampaigns().length) },
          { label: 'Verified paid orders', value: 'Not connected' },
        ].map((k) => (
          <div key={k.label} className="rounded-panel border border-line bg-paper p-5">
            <p className="font-mono text-2xl font-bold tabular-nums text-navy">{k.value}</p>
            <p className="mt-1 text-sm text-ink-soft">{k.label}</p>
          </div>
        ))}
      </div>

      <section aria-labelledby="admin-packages" className="mt-10">
        <h2 id="admin-packages" className="font-heading text-2xl font-bold">Packages and pricing</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Changes appear on the packages pages after refresh. "Waitlist" hides purchasing; "Available" opens enquiries.
        </p>
        <div className="mt-4 overflow-x-auto rounded-panel border border-line bg-paper">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line text-left text-ink-soft">
                <th scope="col" className="p-3 font-bold">Package</th>
                <th scope="col" className="p-3 font-bold">Price (INR)</th>
                <th scope="col" className="p-3 font-bold">Availability</th>
                <th scope="col" className="p-3 font-bold">Action</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((p) => <PackageRow key={p.slug} slug={p.slug} onSaved={refresh} />)}
            </tbody>
          </table>
        </div>
      </section>

      <CampaignManager onChanged={refresh} />

      <section aria-labelledby="admin-content" className="mt-10">
        <h2 id="admin-content" className="font-heading text-2xl font-bold">Paid content: videos, papers, mocks, study materials</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Add items your faculty creates. Students see them on the videos, practice and mock tests pages with a price
          and an enquiry button. Only list content that really exists or is honestly marked as waitlist.
        </p>

        <form onSubmit={submitItem} className="mt-4 rounded-panel border border-line bg-paper p-5" noValidate>
          <h3 className="font-heading text-lg font-bold">{editingId ? 'Edit item' : 'Add a new item'}</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="item-kind" className="label">Type</label>
              <select id="item-kind" className="input" value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value as PaidKind })}>
                {(Object.keys(PAID_KIND_LABELS) as PaidKind[]).map((k) => (
                  <option key={k} value={k}>{PAID_KIND_LABELS[k]}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="item-title" className="label">Title</label>
              <input id="item-title" className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div>
              <label htmlFor="item-price" className="label">Price (INR)</label>
              <input id="item-price" type="number" min={0} className="input" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </div>
            <div className="sm:col-span-2 lg:col-span-4">
              <label htmlFor="item-description" className="label">Description</label>
              <textarea id="item-description" className="input min-h-20 py-2" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div>
              <label htmlFor="item-status" className="label">Availability</label>
              <select id="item-status" className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as PaidStatus })}>
                <option value="waitlist">Waitlist (not ready yet)</option>
                <option value="available">Available (enquiries open)</option>
              </select>
            </div>
          </div>
          {formError && <p className="mt-3 text-sm font-bold text-signal" role="alert">{formError}</p>}
          {formSaved && <p className="mt-3 text-sm font-bold text-navy" role="status">Item saved. It is now visible on the public pages.</p>}
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="submit" className="btn-primary !min-h-10 !px-4 !text-sm">{editingId ? 'Save changes' : 'Add item'}</button>
            {editingId && (
              <button type="button" className="btn-secondary !min-h-10 !px-4 !text-sm" onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }}>
                Cancel edit
              </button>
            )}
          </div>
        </form>

        {paidItems.length === 0 ? (
          <p className="mt-4 rounded-panel border border-dashed border-control p-5 text-sm text-ink-soft">
            No paid content items yet. Add your first video, paper, mock or study material above.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {paidItems.map((item) => (
              <li key={item.id} className="rounded-panel border border-line bg-paper p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-bold">{item.title}</p>
                    <p className="mt-1 text-xs text-ink-soft">
                      {PAID_KIND_LABELS[item.kind]} · {formatPrice(item.priceInr)} · {item.status === 'waitlist' ? 'Waitlist' : 'Enquiries open'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => editItem(item)} className="btn-secondary !min-h-9 !px-3 !text-xs">Edit</button>
                    {confirmDelete === item.id ? (
                      <>
                        <button
                          onClick={() => {
                            removePaidItem(item.id);
                            setConfirmDelete(null);
                            refresh();
                          }}
                          className="btn-primary !min-h-9 !px-3 !text-xs"
                        >
                          Confirm delete
                        </button>
                        <button onClick={() => setConfirmDelete(null)} className="btn-secondary !min-h-9 !px-3 !text-xs">Keep</button>
                      </>
                    ) : (
                      <button onClick={() => setConfirmDelete(item.id)} className="btn-secondary !min-h-9 !px-3 !text-xs">Delete</button>
                    )}
                  </div>
                </div>
                {item.description && <p className="mt-2 text-sm text-ink-soft">{item.description}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="admin-enquiries" className="mt-10">
        <h2 id="admin-enquiries" className="font-heading text-2xl font-bold">Enquiries and waitlist requests</h2>
        {enquiries.length === 0 ? (
          <p className="mt-4 rounded-panel border border-dashed border-control p-5 text-sm text-ink-soft">
            No enquiries yet. Student enquiry pop-ups will appear here.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {enquiries.map((enquiry) => (
              <li key={enquiry.id} className="rounded-panel border border-line bg-paper p-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-bold">{enquiry.itemTitle}</p>
                  <label className="flex items-center gap-2 text-xs text-ink-soft">
                    Status
                    <select
                      value={enquiry.status}
                      onChange={(e) => {
                        setEnquiryStatus(enquiry.id, e.target.value as typeof enquiry.status);
                        refresh();
                      }}
                      className="input !min-h-9 !w-36 !text-xs"
                      aria-label={`Status for enquiry from ${enquiry.name}`}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </label>
                </div>
                <p className="mt-2">
                  {enquiry.name} · <a href={`mailto:${enquiry.email}`} className="link">{enquiry.email}</a>
                  {enquiry.phone && <> · {enquiry.phone}</>}
                </p>
                {enquiry.message && <p className="mt-1 text-ink-soft">"{enquiry.message}"</p>}
                <p className="mt-1 text-xs text-ink-soft">{new Date(enquiry.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
