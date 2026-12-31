import { PageHeader } from '../components/PageHeader';
import { EligibilityChecker } from '../components/home/EligibilityChecker';
import { OFFICIAL_LINKS } from '../data/exam';

export default function EligibilityPage() {
  return (
    <div className="container-site py-12">
      <PageHeader
        title="Do I need the dMAT?"
        intro="A preliminary check based on APS India guidance. It is advisory only; APS makes the final eligibility decision."
      />
      <div className="mt-8">
        <EligibilityChecker />
      </div>
      <p className="mt-6 text-sm text-ink-soft">
        Always confirm your exact case with{' '}
        <a href={OFFICIAL_LINKS.aps} target="_blank" rel="noopener noreferrer" className="link">APS India ↗</a> and the{' '}
        <a href={OFFICIAL_LINKS.faq} target="_blank" rel="noopener noreferrer" className="link">official FAQ ↗</a>.
      </p>
    </div>
  );
}
