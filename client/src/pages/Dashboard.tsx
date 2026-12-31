import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { nextTestDate, formatDate, OFFICIAL_LINKS } from '../data/exam';
import { TOPIC_PROGRESS_SEED, ATTEMPTS_SEED, CHECKLIST_SEED } from '../data/dashboardDemo';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [checklist, setChecklist] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(`dmat-demo-checklist-${user?.email ?? 'guest'}`);
      return raw ? (JSON.parse(raw) as string[]) : CHECKLIST_SEED.map((t) => t.id);
    } catch {
      return CHECKLIST_SEED.map((t) => t.id);
    }
  });

  if (!user) return <Navigate to="/login" replace />;

  const next = nextTestDate();

  function toggleTask(id: string) {
    setChecklist((prev) => {
      const nextList = prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id];
      localStorage.setItem(`dmat-demo-checklist-${user!.email}`, JSON.stringify(nextList));
      return nextList;
    });
  }

  return (
    <div className="container-site py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">Welcome back, {user.name.split(' ')[0]}</h1>
          <p className="mt-1 text-sm text-ink-soft">
            Demo dashboard · signed in as {user.email} · all data on this page is sample data
          </p>
        </div>
        <button onClick={logout} className="btn-secondary !min-h-10 !px-4 !text-sm">
          <LogOut size={16} strokeWidth={1.75} /> Sign out
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Questions practiced', value: '42' },
          { label: 'Accuracy', value: '68%' },
          { label: 'Mocks taken', value: '2' },
          { label: 'Day streak', value: '5' },
        ].map((s) => (
          <div key={s.label} className="rounded-panel border border-line bg-paper p-5">
            <p className="font-mono text-3xl font-bold tabular-nums text-navy">{s.value}</p>
            <p className="mt-1 text-sm text-ink-soft">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="continue-learning">
          <h2 id="continue-learning" className="font-heading text-xl font-bold">Continue learning</h2>
          <div className="mt-4 rounded-panel border border-line bg-mist p-5">
            <p className="font-bold">Latin Squares · Grid logic drill</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={60} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full bg-coral" style={{ width: '60%' }} />
            </div>
            <p className="mt-2 text-sm text-ink-soft">60% complete · next: 10 timed questions</p>
            <Link to="/practice" className="btn-primary mt-4 !min-h-10 !px-4 !text-sm">Resume practice</Link>
          </div>

          <h2 className="mt-8 font-heading text-xl font-bold">Progress by topic</h2>
          <ul className="mt-4 space-y-3">
            {TOPIC_PROGRESS_SEED.map((t) => (
              <li key={t.topic} className="rounded-panel border border-line p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold">{t.topic}</span>
                  <span className="font-mono tabular-nums text-ink-soft">{t.percent}% · {t.correct}/{t.attempted} correct</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
                  <div className="h-full bg-navy" style={{ width: `${t.percent}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div>
          <section aria-labelledby="next-exam">
            <h2 id="next-exam" className="font-heading text-xl font-bold">Your next test date</h2>
            {next ? (
              <div className="mt-4 rounded-panel bg-sky p-5">
                <p className="font-mono text-xl font-bold tabular-nums">{formatDate(next.testDate)}</p>
                <p className="mt-1 text-sm">Register by {formatDate(next.registerBy)} on the official portal.</p>
                <a href={OFFICIAL_LINKS.registration} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block text-sm">
                  Register on g.a.s.t. ↗
                </a>
              </div>
            ) : (
              <p className="mt-4 text-ink-soft">No upcoming sittings published right now. Check the official site.</p>
            )}
          </section>

          <section aria-labelledby="attempts" className="mt-8">
            <h2 id="attempts" className="font-heading text-xl font-bold">Recent practice attempts</h2>
            <ul className="mt-4 divide-y divide-line rounded-panel border border-line">
              {ATTEMPTS_SEED.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 p-4 text-sm">
                  <span className="font-bold">{a.name}</span>
                  <span className="font-mono tabular-nums">{a.score}/{a.total} · {a.date}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-ink-soft">Practice results only, never official dMAT scores.</p>
          </section>

          <section aria-labelledby="purchases" className="mt-8">
            <h2 id="purchases" className="font-heading text-xl font-bold">Your library</h2>
            <div className="mt-4 rounded-panel border border-dashed border-control p-5 text-sm text-ink-soft">
              No purchases yet. <Link to="/packages" className="link">Browse packages →</Link>
            </div>
          </section>
        </div>
      </div>

      <section aria-labelledby="checklist" className="mt-10">
        <h2 id="checklist" className="font-heading text-xl font-bold">Your 4-week checklist</h2>
        <p className="mt-1 text-sm text-ink-soft">Saved in this browser for the demo account.</p>
        <ul className="mt-4 grid gap-2 md:grid-cols-2">
          {CHECKLIST_SEED.map((task) => {
            const done = checklist.includes(task.id);
            return (
              <li key={task.id}>
                <label className={`flex cursor-pointer items-start gap-3 rounded-panel border p-4 ${done ? 'border-navy bg-mist' : 'border-line bg-paper'}`}>
                  <input type="checkbox" checked={done} onChange={() => toggleTask(task.id)} className="mt-1 h-5 w-5 accent-coral" />
                  <span>
                    <span className={`block text-sm font-bold ${done ? 'line-through text-ink-soft' : ''}`}>{task.week}</span>
                    <span className="block text-sm text-ink-soft">{task.text}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
