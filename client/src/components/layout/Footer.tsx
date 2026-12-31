import { Link } from 'react-router-dom';
import { BrandLockup } from '../BrandMark';
import { site } from '../../config/site';
import { DISCLAIMER, OFFICIAL_LINKS } from '../../data/exam';

const COLUMNS: { title: string; links: { label: string; to: string; external?: boolean }[] }[] = [
  {
    title: 'Learn',
    links: [
      { label: 'Packages and plans', to: '/packages' },
      { label: 'Video library', to: '/videos' },
      { label: 'Study plan', to: '/study-plan' },
      { label: 'Tips', to: '/tips' },
    ],
  },
  {
    title: 'Practice',
    links: [
      { label: 'Practice library', to: '/practice' },
      { label: 'Mock tests', to: '/mock-tests' },
      { label: 'Previous year papers', to: '/previous-year-papers' },
    ],
  },
  {
    title: 'Exam Information',
    links: [
      { label: 'Exam guide', to: '/dmat-exam' },
      { label: 'Eligibility', to: '/do-i-need-dmat' },
      { label: 'Dates and centres', to: '/dates' },
    ],
  },
  {
    title: 'Student Support',
    links: [
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Contact and counselling', to: '/contact' },
      { label: 'Image and video credits', to: '/credits' },
    ],
  },
  {
    title: 'Legal & Official Sources',
    links: [
      { label: 'Privacy', to: '/privacy' },
      { label: 'Terms', to: '/terms' },
      { label: 'Refunds', to: '/refunds' },
      { label: 'dMAT in India', to: OFFICIAL_LINKS.india, external: true },
      { label: 'Register on g.a.s.t.', to: OFFICIAL_LINKS.registration, external: true },
      { label: 'APS India', to: OFFICIAL_LINKS.aps, external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-site py-12">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <BrandLockup theme="dark" />
            <p className="mt-3 text-sm text-white/70">{site.productLine}</p>
            <address className="mt-3 space-y-1 text-sm not-italic text-white/70">
              <a href={site.phoneHref} className="block hover:text-gold">{site.phone}</a>
              <a href={site.emailHref} className="block hover:text-gold">{site.email}</a>
              <p>{site.hours}</p>
            </address>
          </div>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="font-heading text-base font-bold text-gold">{col.title}</p>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.to} target="_blank" rel="noopener noreferrer" className="hover:text-white">{l.label} ↗</a>
                    ) : (
                      <Link to={l.to} className="hover:text-white">{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-site py-6">
          <p className="text-sm text-white/70">{DISCLAIMER}</p>
          <p className="mt-2 text-sm text-white/50">© {new Date().getFullYear()} Abroad Aspirants Consultancy. All rights reserved.</p>
        </div>
      </div>
      {site.whatsapp && (
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-4 right-4 z-40 hidden rounded-control bg-gold px-4 py-3 font-bold text-ink shadow-menu"
          aria-label="Chat on WhatsApp"
        >
          WhatsApp
        </a>
      )}
    </footer>
  );
}
