import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { TIPS } from '../data/tips';
import { CHECKLIST_SEED } from '../data/dashboardDemo';

export default function TipsPage() {
  return (
    <div className="container-site py-12">
      <PageHeader
        title="Tips and your study plan"
        intro="Six habits that save time in the exam hall, plus a simple four-week roadmap to start with."
      />
      <ol className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
        {TIPS.map((tip, i) => (
          <li key={tip.id}>
            <h2 className="font-heading text-xl font-bold">
              <span className="mr-2 font-mono text-coral">{i + 1}.</span>
              {tip.title}
            </h2>
            <p className="mt-2 leading-relaxed text-ink-soft">{tip.body}</p>
          </li>
        ))}
      </ol>
      <section className="mt-12" aria-labelledby="roadmap">
        <h2 id="roadmap" className="font-heading text-2xl font-bold">Your four-week roadmap</h2>
        <ol className="mt-4 space-y-3">
          {CHECKLIST_SEED.map((task) => (
            <li key={task.id} className="rounded-panel border border-line p-4">
              <p className="font-bold text-coral">{task.week}</p>
              <p className="mt-1 text-sm">{task.text}</p>
            </li>
          ))}
        </ol>
        <Link to="/study-plan" className="btn-primary mt-6">Open the study plan</Link>
      </section>
    </div>
  );
}
