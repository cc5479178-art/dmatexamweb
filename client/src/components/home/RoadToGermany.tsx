import { Link } from 'react-router-dom';
import { BookOpen, Compass, Flag, PenLine, Timer } from 'lucide-react';
import { OFFICIAL_LINKS } from '../../data/exam';

const STEPS = [
  { label: 'Check eligibility', to: '/do-i-need-dmat', icon: Compass, external: false },
  { label: 'Learn concepts', to: '/practice', icon: BookOpen, external: false },
  { label: 'Practise', to: '/practice', icon: PenLine, external: false },
  { label: 'Take mocks', to: '/mock-tests', icon: Timer, external: false },
  { label: 'Official exam', to: OFFICIAL_LINKS.registration, icon: Flag, external: true },
];

export function RoadToGermany() {
  return (
    <div>
      <ol className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-0">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          const content = (
            <span className="flex h-full items-center gap-3 rounded-panel border border-line bg-paper p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-menu">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-sky text-navy">
                <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-bold text-coral">Step {i + 1}</span>
                <span className="block font-bold">{step.label}</span>
              </span>
            </span>
          );
          return (
            <li key={step.label} className="flex flex-1 flex-col gap-3 md:flex-row md:items-center">
              {step.external ? (
                <a href={step.to} target="_blank" rel="noopener noreferrer" className="block flex-1">{content} ↗</a>
              ) : (
                <Link to={step.to} className="block flex-1">{content}</Link>
              )}
              {i < STEPS.length - 1 && (
                <span aria-hidden="true" className="hidden text-control md:block">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-sm text-ink-soft">
        Admission and visa guidance is independent of the testing authority. Always confirm official requirements on
        d-mat.de and APS India.
      </p>
    </div>
  );
}
