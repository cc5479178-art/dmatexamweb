import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { OFFICIAL_LINKS } from '../data/exam';

export default function PreviousYearPapers() {
  return (
    <div className="container-site max-w-3xl py-12">
      <PageHeader
        title="Previous year dMAT papers"
        intro="The honest answer, based on research checked on 31 December 2026."
      />
      <div className="mt-8 space-y-4 leading-relaxed">
        <p>
          The dMAT launched in India only in the 2026 cycle, and the exam body g.a.s.t. does not publish previous
          papers. <strong>No verified officially released previous-year papers are listed here yet.</strong>
        </p>
        <p>
          Any website selling “previous year”, “leaked” or “real” dMAT papers is not an official source, and we do
          not link to or copy such material.
        </p>
        <p>
          What does exist for free: the official preparatory booklet with sample exercises, and independent
          practice from other publishers. Our own original exam-style papers will be listed in the practice
          library once they are written and reviewed.
        </p>
      </div>
      <div className="mt-8 flex flex-wrap gap-4">
        <a href={OFFICIAL_LINKS.booklet} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Open the official free booklet ↗
        </a>
        <Link to="/practice" className="btn-secondary">Practice library</Link>
      </div>
    </div>
  );
}
