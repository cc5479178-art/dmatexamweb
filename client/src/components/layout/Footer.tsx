import { Link } from 'react-router-dom';
import { CONTACT, DISCLAIMER, OFFICIAL_LINKS } from '../../data/examContent';

export function Footer() {
  return (
    <footer className="bg-deepnavy text-white">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-heading text-lg font-extrabold">dMAT Prep</p>
          <p className="mt-1 text-sm text-white/70">by Abroad Aspirants</p>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Prepare with purpose. Take your next step towards Germany.
          </p>
          <div className="mt-4 space-y-1 text-sm text-white/70">
            <a href={CONTACT.phoneHref} className="block hover:text-gold">
              {CONTACT.phone}
            </a>
            <a href={CONTACT.emailHref} className="block hover:text-gold">
              {CONTACT.email}
            </a>
            <p>{CONTACT.hours}</p>
          </div>
        </div>
        <nav aria-label="Exam guides">
          <p className="font-heading text-sm font-bold uppercase tracking-wide text-gold">Exam guides</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><Link to="/exam" className="hover:text-white">About the dMAT</Link></li>
            <li><Link to="/syllabus" className="hover:text-white">Syllabus & modules</Link></li>
            <li><Link to="/eligibility" className="hover:text-white">Eligibility</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQs</Link></li>
          </ul>
        </nav>
        <nav aria-label="Learning products">
          <p className="font-heading text-sm font-bold uppercase tracking-wide text-gold">Learning</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><Link to="/courses" className="hover:text-white">Courses & packages</Link></li>
            <li><Link to="/mock-tests" className="hover:text-white">Mock tests</Link></li>
            <li><Link to="/practice" className="hover:text-white">Free diagnostic</Link></li>
            <li><Link to="/videos" className="hover:text-white">Video library</Link></li>
            <li><Link to="/study-plan" className="hover:text-white">Four-week plan</Link></li>
          </ul>
        </nav>
        <nav aria-label="Official sources and legal">
          <p className="font-heading text-sm font-bold uppercase tracking-wide text-gold">Official sources</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            {OFFICIAL_LINKS.slice(0, 3).map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-heading text-sm font-bold uppercase tracking-wide text-gold">Legal</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><Link to="/privacy" className="hover:text-white">Privacy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms</Link></li>
            <li><Link to="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link to="/image-credits" className="hover:text-white">Image credits</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site py-6">
          <p className="text-xs leading-relaxed text-white/60">{DISCLAIMER}</p>
          <p className="mt-2 text-xs text-white/60">
            © {new Date().getFullYear()} Abroad Aspirants Consultancy. All rights reserved. Demo build — not yet published.
          </p>
        </div>
      </div>
    </footer>
  );
}
