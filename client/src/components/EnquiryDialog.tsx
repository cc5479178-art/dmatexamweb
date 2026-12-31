import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { addEnquiry } from '../lib/catalog';
import { formatPrice } from '../data/packages';

interface EnquiryTarget {
  itemKey: string;
  itemTitle: string;
  priceInr?: number;
}

export function EnquiryDialog({
  target,
  open,
  onClose,
}: {
  target: EnquiryTarget | null;
  open: boolean;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) {
      setSent(false);
      setErrors({});
      firstFieldRef.current?.focus();
    }
  }, [open, target?.itemKey]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const all = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (all.length === 0) return;
      const first = all[0];
      const last = all[all.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose]);

  if (!open || !target) return null;

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (phone.trim() && !/^[0-9+\s-]{8,15}$/.test(phone.trim())) next.phone = 'Please enter a valid phone number, or leave it empty.';
    if (!consent) next.consent = 'Please allow us to contact you about this enquiry.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    addEnquiry({
      itemKey: target!.itemKey,
      itemTitle: target!.itemTitle,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
    });
    setSent(true);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[rgb(21_40_59/0.5)] p-4 sm:items-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        className="enter-soft max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-panel border border-line bg-paper p-6 shadow-menu"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="enquiry-title" className="font-heading text-xl font-bold">
              {sent ? 'Enquiry sent' : 'Join the waitlist'}
            </h2>
            <p className="mt-1 text-sm text-ink-soft">{target.itemTitle}</p>
            {typeof target.priceInr === 'number' && (
              <p className="mt-1 font-mono text-lg font-bold text-navy">{formatPrice(target.priceInr)}</p>
            )}
          </div>
          <button onClick={onClose} className="btn-secondary !min-h-10 !w-10 !px-0" aria-label="Close dialog">
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        {sent ? (
          <div className="mt-4">
            <p className="flex items-start gap-2 rounded-panel bg-sky p-4 text-sm leading-relaxed">
              <CheckCircle2 size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-navy" aria-hidden="true" />
              Thank you, {name.trim()}. Your enquiry has been saved. The consultancy will contact you at {email.trim()}
              when this content is available. No payment has been taken.
            </p>
            <p className="mt-2 text-xs text-ink-soft">Demo note: enquiries are stored in this browser only.</p>
            <button onClick={onClose} className="btn-primary mt-4">Done</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-4 space-y-4">
            <p className="text-sm leading-relaxed text-ink-soft">
              Online payment is not active yet. Send an enquiry and we will contact you. You will not be charged.
            </p>
            <div>
              <label htmlFor="enquiry-name" className="label">Full name</label>
              <input
                id="enquiry-name"
                ref={firstFieldRef}
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
              />
              {errors.name && <p id="enquiry-name-error" className="mt-1 text-sm font-bold text-signal">{errors.name}</p>}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="enquiry-email" className="label">Email</label>
                <input
                  id="enquiry-email"
                  type="email"
                  className="input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                />
                {errors.email && <p id="enquiry-email-error" className="mt-1 text-sm font-bold text-signal">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="enquiry-phone" className="label">Phone (optional)</label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  className="input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                />
                {errors.phone && <p id="enquiry-phone-error" className="mt-1 text-sm font-bold text-signal">{errors.phone}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="enquiry-message" className="label">Your question (optional)</label>
              <textarea
                id="enquiry-message"
                className="input min-h-24 py-2"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
              />
            </div>
            <div>
              <label className="flex items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 accent-[#142b45]"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  aria-invalid={Boolean(errors.consent)}
                />
                <span>I agree that Abroad Aspirants Consultancy may contact me about this enquiry.</span>
              </label>
              {errors.consent && <p className="mt-1 text-sm font-bold text-signal">{errors.consent}</p>}
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="btn-primary">Send enquiry</button>
              <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function EnquiryButton({
  target,
  label,
  className,
}: {
  target: EnquiryTarget;
  label: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (wasOpen.current && !open) buttonRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  return (
    <>
      <button ref={buttonRef} onClick={() => setOpen(true)} className={className ?? 'btn-primary !min-h-10 !px-4 !text-sm'}>
        {label}
      </button>
      <EnquiryDialog target={target} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
