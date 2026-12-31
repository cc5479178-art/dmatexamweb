import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { site } from '../../config/site';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'rate-limited';

export function ConsultancyForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', email: '', whatsapp: '', degree: '', intake: '', message: '', consent: false });

  function update(field: keyof typeof form, value: string | boolean) {
    setForm((f) => ({ ...f, [field]: value }));
    setFieldError(null);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.email.trim() && !form.whatsapp.trim()) {
      setFieldError('Please provide an email or phone number so we can respond.');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.status === 429) {
        setStatus('rate-limited');
        return;
      }
      if (!res.ok) {
        setStatus('error');
        return;
      }
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    const contact = form.whatsapp.trim() ? `on ${form.whatsapp}` : `at ${form.email}`;
    return (
      <div className="rounded-panel bg-mist p-6" role="status">
        <CheckCircle2 size={28} strokeWidth={1.75} className="text-navy" aria-hidden="true" />
        <h3 className="mt-3 font-heading text-xl font-bold">Request received</h3>
        <p className="mt-2">
          Thank you, {form.name.split(' ')[0]}. We will contact you {contact} during working hours ({site.hours}).
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label htmlFor="cf-name" className="label">Your name</label>
        <input id="cf-name" required maxLength={80} value={form.name} onChange={(e) => update('name', e.target.value)} className="input" autoComplete="name" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-email" className="label">Email (optional)</label>
          <input id="cf-email" type="email" maxLength={120} value={form.email} onChange={(e) => update('email', e.target.value)} className="input" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="cf-whatsapp" className="label">Phone or WhatsApp (optional)</label>
          <input id="cf-whatsapp" inputMode="tel" maxLength={15} value={form.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} className="input" autoComplete="tel" placeholder="98XXXXXXXX" />
        </div>
      </div>
      {fieldError && <p className="text-sm font-bold text-signal" role="alert">{fieldError}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-degree" className="label">Your degree field</label>
          <input id="cf-degree" maxLength={120} value={form.degree} onChange={(e) => update('degree', e.target.value)} className="input" />
        </div>
        <div>
          <label htmlFor="cf-intake" className="label">Target exam or intake</label>
          <select id="cf-intake" value={form.intake} onChange={(e) => update('intake', e.target.value)} className="input">
            <option value="">Choose one</option>
            <option value="summer2027plus">Summer semester 2027 or later</option>
            <option value="jan2027">January 2027 dMAT sitting</option>
            <option value="march2027">March 2027 dMAT sitting</option>
            <option value="unsure">Not sure yet</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="label">How can we help? (optional)</label>
        <textarea id="cf-message" rows={4} maxLength={2000} value={form.message} onChange={(e) => update('message', e.target.value)} className="input" />
      </div>
      <div className="flex items-start gap-3">
        <input id="cf-consent" type="checkbox" required checked={form.consent} onChange={(e) => update('consent', e.target.checked)} className="mt-1 h-5 w-5 accent-coral" />
        <label htmlFor="cf-consent" className="text-sm">
          I agree to be contacted by Abroad Aspirants Consultancy about this enquiry.
        </label>
      </div>
      {status === 'error' && (
        <p className="rounded-control bg-mist p-3 text-sm font-bold text-signal" role="alert">
          Could not send your request. Please try again, or call us on {site.phone}.
        </p>
      )}
      {status === 'rate-limited' && (
        <p className="rounded-control bg-mist p-3 text-sm font-bold text-signal" role="alert">
          Too many requests just now. Please wait a few minutes and try again.
        </p>
      )}
      <button type="submit" disabled={status === 'sending'} className="btn-primary">
        {status === 'sending' ? 'Sending…' : 'Request a call'}
      </button>
    </form>
  );
}
