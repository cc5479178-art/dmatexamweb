import { Link } from 'react-router-dom';
import { BrandMark } from '../BrandMark';
import { site } from '../../config/site';
import { DISCLAIMER, OFFICIAL_LINKS } from '../../data/exam';

export function Footer() {
  return (
    <footer className="bg-spruce-deep text-white">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandMark size={36} />
            <span className="leading-tight">
              <span className="block font-heading text-base font-extrabold">Abroad Aspirants</span>
              <span className="block text-sm text-white/70">Consultancy</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-white/70">{site.productLine}</p>
          <address className="mt-4 space-y-2 text-sm not-italic text-white/70">
            <a href={site.phoneHref} className="block hover:text-marigold">
              {site.phone}
            </a>
            <a href={site.emailHref} className="block hover:text-marigold">
              {site.email}
            </a>
            <p>{site.hours}</p>
            {site.address.map((a) => (
              <p key={a} className="max-w-xs">
                {a}
              </p>
            ))}
          </address>
        </div>
        <nav aria-label="Prepare">
          <p className="font-heading text-base font-bold text-marigold">Prepare</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><Link to="/dmat-exam" className="hover:text-white">dMAT exam guide</Link></li>
            <li><Link to="/practice" className="hover:text-white">Practice papers</Link></li>
            <li><Link to="/mock-tests" className="hover:text-white">Mock tests</Link></li>
            <li><Link to="/videos" className="hover:text-white">Videos</Link></li>
            <li><Link to="/packages" className="hover:text-white">Packages</Link></li>
            <li><Link to="/tips" className="hover:text-white">Tips</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <p className="font-heading text-base font-bold text-marigold">Support</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><Link to="/do-i-need-dmat" className="hover:text-white">Do I need the dMAT?</Link></li>
            <li><Link to="/dates" className="hover:text-white">2027 dates and centres</Link></li>
            <li><Link to="/study-plan" className="hover:text-white">Study plan</Link></li>
            <li><Link to="/previous-year-papers" className="hover:text-white">Previous year papers</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
          <p className="mt-6 font-heading text-base font-bold text-marigold">Official</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><a href={OFFICIAL_LINKS.india} target="_blank" rel="noopener noreferrer" className="hover:text-white">dMAT in India ↗</a></li>
            <li><a href={OFFICIAL_LINKS.registration} target="_blank" rel="noopener noreferrer" className="hover:text-white">Register on g.a.s.t. ↗</a></li>
            <li><a href={OFFICIAL_LINKS.aps} target="_blank" rel="noopener noreferrer" className="hover:text-white">APS India ↗</a></li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <p className="font-heading text-base font-bold text-marigold">Legal</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><Link to="/privacy" className="hover:text-white">Privacy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms</Link></li>
            <li><Link to="/refunds" className="hover:text-white">Refunds</Link></li>
            <li><Link to="/credits" className="hover:text-white">Image and video credits</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <div className="container-site py-6">
          <p className="text-sm text-white/70">{DISCLAIMER}</p>
          <p className="mt-2 text-sm text-white/50">
            © {new Date().getFullYear()} Abroad Aspirants Consultancy. All rights reserved.
          </p>
        </div>
      </div>
      {site.whatsapp && (
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-4 right-4 z-40 hidden rounded-control bg-marigold px-4 py-3 font-bold text-ink shadow-menu"
          aria-label="Chat on WhatsApp"
        >
          WhatsApp
        </a>
      )}
    </footer>
  );
}
