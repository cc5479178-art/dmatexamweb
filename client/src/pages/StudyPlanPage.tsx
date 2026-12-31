import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { CHECKLIST_SEED } from '../data/dashboardDemo';

export default function StudyPlanPage() {
  return (
    <div className="container-site max-w-3xl py-12">
      <PageHeader
        title="Your four-week study plan"
        intro="A simple starting roadmap. Adjust the pace to your schedule; the interactive planner that saves across devices is part of the student dashboard build."
      />
      <ol className="mt-8 space-y-4">
        {CHECKLIST_SEED.map((task) => (
          <li key={task.id} className="rounded-panel border border-line p-5">
            <p className="font-bold text-coral">{task.week}</p>
            <p className="mt-1">{task.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link to="/tips" className="btn-primary">Read the six time-saving tips</Link>
        <Link to="/practice" className="btn-secondary">Start practising</Link>
      </div>
    </div>
  );
}
