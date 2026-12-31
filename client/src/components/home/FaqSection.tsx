import { useState } from 'react';
import { FAQS } from '../../data/faq';

export function FaqSection() {
  return (
    <div className="divide-y divide-line rounded-panel border border-line">
      {FAQS.map((f) => (
        <details key={f.q} className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
            {f.q}
            <span aria-hidden="true" className="text-2xl font-normal text-spruce transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
}

/** Real, consented testimonials only. Empty until an admin adds one. */
export const TESTIMONIALS: Testimonial[] = [];

export function Testimonials() {
  const [items] = useState(TESTIMONIALS);
  if (items.length === 0) return null;
  return (
    <section className="container-site py-16" aria-label="Student testimonials">
      <h2 className="font-heading text-3xl font-bold">What students say</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((t) => (
          <figure key={t.name} className="rounded-panel border border-line p-6">
            <blockquote className="leading-relaxed">“{t.quote}”</blockquote>
            <figcaption className="mt-4 text-sm font-bold">
              {t.name} <span className="font-normal text-ink-soft">{t.detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
