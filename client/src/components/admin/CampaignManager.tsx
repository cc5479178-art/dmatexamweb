import { useState, type FormEvent } from 'react';
import {
  addCampaign,
  getActiveCampaigns,
  getCampaigns,
  removeCampaign,
  updateCampaign,
  type Campaign,
} from '../../lib/campaigns';

const EMPTY = { headline: '', offerText: '', link: '/packages', startDate: '2027-01-01', endDate: '2027-01-10', status: 'draft' as 'draft' | 'active' };

function todayISO(): string {
  return new Date().toLocaleDateString('en-CA');
}

function campaignState(c: Campaign): { label: string; className: string } {
  const today = todayISO();
  if (c.status === 'draft') return { label: 'Draft · hidden', className: 'bg-mist text-ink' };
  if (today < c.startDate) return { label: 'Scheduled', className: 'bg-sky text-navy' };
  if (today > c.endDate) return { label: 'Expired · hidden', className: 'bg-mist text-ink' };
  return { label: 'Active · shown in top strip', className: 'bg-gold text-ink' };
}

export function CampaignManager({ onChanged }: { onChanged: () => void }) {
  const [campaigns, setCampaigns] = useState<Campaign[]>(() => getCampaigns());
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  function reload() {
    setCampaigns(getCampaigns());
    onChanged();
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (form.headline.trim().length < 3 || form.offerText.trim().length < 3) {
      setError('Please enter both a headline and an offer text.');
      return;
    }
    if (!form.link.startsWith('/')) {
      setError('Link must be an internal path, for example /packages/complete.');
      return;
    }
    if (form.startDate > form.endDate) {
      setError('End date must be on or after the start date.');
      return;
    }
    const input = {
      headline: form.headline.trim(),
      offerText: form.offerText.trim(),
      link: form.link,
      startDate: form.startDate,
      endDate: form.endDate,
      status: form.status,
    };
    if (editingId) updateCampaign(editingId, input);
    else addCampaign(input);
    setForm(EMPTY);
    setEditingId(null);
    setError(null);
    setSaved(true);
    reload();
  }

  return (
    <section aria-labelledby="admin-campaigns" className="mt-10">
      <h2 id="admin-campaigns" className="font-heading text-2xl font-bold">Campaigns and top offer strip</h2>
      <p className="mt-1 text-sm text-ink-soft">
        Active campaigns inside their date range scroll in the strip at the top of every page. Drafts and expired
        campaigns stay hidden. Only publish offers you have approved.
      </p>
      <p className="mt-1 text-sm font-bold text-navy">{getActiveCampaigns().length} campaign(s) currently visible publicly.</p>

      <form onSubmit={submit} className="mt-4 rounded-panel border border-line bg-paper p-5" noValidate>
        <h3 className="font-heading text-lg font-bold">{editingId ? 'Edit campaign' : 'Add a campaign'}</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="camp-headline" className="label">Headline</label>
            <input id="camp-headline" className="input" value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} placeholder="New Year. New Goals. Germany 2027." />
          </div>
          <div>
            <label htmlFor="camp-offer" className="label">Offer text</label>
            <input id="camp-offer" className="input" value={form.offerText} onChange={(e) => setForm({ ...form, offerText: e.target.value })} placeholder="New Year Offer: ₹2,000 off on Complete A to Z" />
          </div>
          <div>
            <label htmlFor="camp-link" className="label">Link</label>
            <input id="camp-link" className="input" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} />
          </div>
          <div>
            <label htmlFor="camp-status" className="label">Status</label>
            <select id="camp-status" className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as 'draft' | 'active' })}>
              <option value="draft">Draft (hidden)</option>
              <option value="active">Active</option>
            </select>
          </div>
          <div>
            <label htmlFor="camp-start" className="label">Start date</label>
            <input id="camp-start" type="date" className="input" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
          </div>
          <div>
            <label htmlFor="camp-end" className="label">End date</label>
            <input id="camp-end" type="date" className="input" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
          </div>
        </div>
        {error && <p className="mt-3 text-sm font-bold text-signal" role="alert">{error}</p>}
        {saved && <p className="mt-3 text-sm font-bold text-navy" role="status">Campaign saved.</p>}
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="submit" className="btn-primary !min-h-10 !px-4 !text-sm">{editingId ? 'Save changes' : 'Add campaign'}</button>
          {editingId && (
            <button type="button" className="btn-secondary !min-h-10 !px-4 !text-sm" onClick={() => { setEditingId(null); setForm(EMPTY); }}>
              Cancel edit
            </button>
          )}
        </div>
      </form>

      <ul className="mt-4 space-y-3">
        {campaigns.map((c) => {
          const state = campaignState(c);
          return (
            <li key={c.id} className="rounded-panel border border-line bg-paper p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-bold">{c.headline}</p>
                  <p className="mt-1 text-sm text-ink-soft">{c.offerText} · {c.link}</p>
                  <p className="mt-1 text-xs text-ink-soft">{c.startDate} to {c.endDate}</p>
                </div>
                <span className={`rounded-control px-2.5 py-1 text-xs font-bold ${state.className}`}>{state.label}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setEditingId(c.id);
                    setForm({ headline: c.headline, offerText: c.offerText, link: c.link, startDate: c.startDate, endDate: c.endDate, status: c.status });
                    setSaved(false);
                    setError(null);
                  }}
                  className="btn-secondary !min-h-9 !px-3 !text-xs"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    updateCampaign(c.id, { status: c.status === 'active' ? 'draft' : 'active' });
                    reload();
                  }}
                  className="btn-secondary !min-h-9 !px-3 !text-xs"
                >
                  {c.status === 'active' ? 'Deactivate' : 'Activate'}
                </button>
                {confirmDelete === c.id ? (
                  <>
                    <button
                      onClick={() => {
                        removeCampaign(c.id);
                        setConfirmDelete(null);
                        reload();
                      }}
                      className="btn-primary !min-h-9 !px-3 !text-xs"
                    >
                      Confirm delete
                    </button>
                    <button onClick={() => setConfirmDelete(null)} className="btn-secondary !min-h-9 !px-3 !text-xs">Keep</button>
                  </>
                ) : (
                  <button onClick={() => setConfirmDelete(c.id)} className="btn-secondary !min-h-9 !px-3 !text-xs">Delete</button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
