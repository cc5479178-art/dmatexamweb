import { Link } from 'react-router-dom';
import { nextTestDate, formatDate, OFFICIAL_LINKS } from '../../data/exam';

/** Slim deadline strip. Hidden automatically when no sitting remains. */
export function DeadlineStrip() {
  const next = nextTestDate();
  if (!next) return null;
  return (
    <div className="bg-spruce-deep px-4 py-2.5 text-center text-sm text-white">
      Next dMAT: {formatDate(next.testDate)}. Register by {formatDate(next.registerBy)}.{' '}
      <a
        href={OFFICIAL_LINKS.registration}
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold text-marigold underline underline-offset-4 hover:text-white"
      >
        Register on g.a.s.t. ↗
      </a>
      <Link to="/dates" className="ml-3 text-white/70 underline underline-offset-4 hover:text-white">
        All dates
      </Link>
    </div>
  );
}
