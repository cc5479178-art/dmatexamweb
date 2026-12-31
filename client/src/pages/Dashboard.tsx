import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CalendarDays, CheckCircle2, ChevronRight, Flag, Play, RotateCcw, Target, Trash2, TrendingUp } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { mockApi } from '../lib/mockApi';
import { getDashboardData, getLastAttempt, removeBookmark, removeMistake, setDailyGoal } from '../lib/studentData';
import { getMyEnquiries, type Enquiry } from '../lib/catalog';
import { CountUp } from '../components/motion/CountUp';
import { Badge } from '../components/ui/Badge';
import { CHECKLIST_SEED } from '../data/dashboardDemo';
import { TEST_DATES } from '../data/exam';

type DashboardData = ReturnType<typeof getDashboardData>;

export default function DashboardPage() {
  const { user } = useAuth();
  const email = user?.email ?? 'student@demo.in';
  const [data, setData] = useState<DashboardData>(() => getDashboardData(email));
  const [checklist, setChecklist] = useState<boolean[]>(() => {
    try {
      const raw = localStorage.getItem(`dmat-demo-checklist-${email}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === CHECKLIST_SEED.length) return parsed;
      }
    } catch {
      /* ignore */
    }
    return CHECKLIST_SEED.map(() => false);
  });
  const [resume, setResume] = useState<{ id: string; status: 'active' | 'submitted' } | null>(null);
  const [myEnquiries, setMyEnquiries] = useState<Enquiry[]>(() => getMyEnquiries(email));

  useEffect(() => {
    setData(getDashboardData(email));
    setMyEnquiries(getMyEnquiries(email));
  }, [email]);

  useEffect(() => {
    const id = getLastAttempt(email);
    if (!id) {
      setResume(null);
      return;
    }
    mockApi
      .getAttempt(id)
      .then((r) => setResume({ id, status: r.attempt.status }))
      .catch(() => setResume(null));
  }, [email, data.recent.length]);

  const firstName = user?.name ?? 'there';
  const nextDate = new Date(`${TEST_DATES[0].testDate}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const maxWeek = Math.max(1, ...data.week.map((d) => d.count));
  const goal = data.dailyGoal;
  const todayPct = goal > 0 ? Math.min(100, Math.round((data.todayCount / goal) * 100)) : 0;

  function refresh() {
    setData(getDashboardData(email));
  }

  function toggleCheck(i: number) {
    const next = checklist.map((v, idx) => (idx === i ? !v : v));
    setChecklist(next);
    localStorage.setItem(`dmat-demo-checklist-${email}`, JSON.stringify(next));
  }

  return (
    <div className="mx-auto max-w-site px-4 py-8 sm:px-6 lg:px-8">
      <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">
        Demo workspace. Progress is saved in this browser only, not a production account.
      </p>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Ready for your next milestone, {firstName}?</h1>
          <p className="mt-1 text-sm text-ink-soft">Everything below is built from your real activity on this device.</p>
        </div>
        <Link to="/dates" className="btn-secondary !min-h-10 !px-4 !text-sm">
          <CalendarDays size={16} strokeWidth={1.75} /> Next exam: {nextDate}
        </Link>
      </div>

      <section aria-label="Your statistics" className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: 'Questions completed', value: <CountUp value={data.questionsCompleted} />, icon: CheckCircle2 },
          { label: 'Accuracy', value: data.accuracy === null ? 'Not yet' : <CountUp value={data.accuracy} format={(n) => `${n}%`} />, icon: TrendingUp },
          { label: 'Mocks taken', value: <CountUp value={data.mocksTaken} />, icon: Flag },
          { label: 'Study streak', value: <CountUp value={data.streak} format={(n) => `${n} ${n === 1 ? 'day' : 'days'}`} />, icon: Target },
        ].map((s) => (
          <div key={s.label} className="panel p-4">
            <s.icon size={20} strokeWidth={1.75} className="text-navy" aria-hidden="true" />
            <p className="mt-2 font-mono text-2xl font-bold text-ink">{s.value}</p>
            <p className="text-xs text-ink-soft">{s.label}</p>
          </div>
        ))}
      </section>

      {resume && (
        <section aria-label="Continue learning" className="mt-6 card flex flex-wrap items-center justify-between gap-4 border-navy bg-sky p-5">
          <div>
            <h2 className="font-heading text-lg font-bold text-ink">Continue learning</h2>
            <p className="mt-1 text-sm text-ink-soft">
              {resume.status === 'active' ? 'Your mini mock is in progress. Your timer and answers are saved.' : 'Your last mini mock is submitted and ready to review.'}
            </p>
          </div>
          {resume.status === 'active' ? (
            <Link to={`/exam/${resume.id}`} className="btn-primary">
              <Play size={16} strokeWidth={1.75} /> Resume mock
            </Link>
          ) : (
            <Link to={`/results/${resume.id}`} className="btn-primary">
              View results <ChevronRight size={16} strokeWidth={1.75} />
            </Link>
          )}
        </section>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="daily-goal" className="panel p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="daily-goal" className="font-heading text-lg font-bold text-ink">Daily study goal</h2>
            <label className="flex items-center gap-2 text-sm text-ink-soft">
              Goal
              <input
                type="number"
                min={1}
                max={100}
                value={goal}
                onChange={(e) => {
                  const n = Math.max(1, Math.min(100, Number(e.target.value) || 1));
                  setDailyGoal(email, n);
                  refresh();
                }}
                className="input !min-h-10 !w-20 text-center"
                aria-label="Daily question goal"
              />
              questions
            </label>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm">
              <span className="text-ink-soft">Today</span>
              <span className="font-mono font-bold text-ink">{data.todayCount} / {goal}</span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-mist" role="progressbar" aria-valuenow={todayPct} aria-valuemin={0} aria-valuemax={100} aria-label="Today's goal progress">
              <div className="progress-fill h-full rounded-full bg-navy" style={{ transform: `scaleX(${todayPct / 100})` }} />
            </div>
          </div>
          <div className="mt-5 flex items-end justify-between gap-2" aria-label="Last seven days activity">
            {data.week.map((d) => (
              <div key={d.key} className="flex flex-1 flex-col items-center gap-1">
                <span className="font-mono text-xs text-ink-soft">{d.count || ''}</span>
                <div className="flex h-20 w-full items-end overflow-hidden rounded-md bg-mist">
                  <div
                    className={`w-full rounded-md ${d.isToday ? 'bg-navy' : 'bg-gold'}`}
                    style={{ height: `${d.count ? Math.max(12, (d.count / maxWeek) * 100) : 0}%` }}
                  />
                </div>
                <span className="text-xs text-ink-soft">{d.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            {data.streak > 0
              ? `${data.streak}-day streak. Keep it gentle: one question counts as a win.`
              : 'Start today with one question. Missed days are okay, your plan waits for you.'}
          </p>
        </section>

        <section aria-labelledby="topic-mastery" className="panel p-5">
          <h2 id="topic-mastery" className="font-heading text-lg font-bold text-ink">Topic mastery</h2>
          {data.topics.length === 0 ? (
            <div className="mt-4 rounded-lg border border-dashed border-control p-6 text-center">
              <p className="text-sm text-ink-soft">Complete a mock or answer questions to see topic mastery here.</p>
              <Link to="/practice" className="btn-primary mt-4">Try a practice question</Link>
            </div>
          ) : (
            <ul className="mt-4 space-y-4">
              {data.topics.map((t) => (
                <li key={t.topic}>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-ink">{t.topic}</span>
                    <span className="font-mono text-ink-soft">{t.correct}/{t.total} correct · {t.percent}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-mist" role="progressbar" aria-valuenow={t.percent} aria-valuemin={0} aria-valuemax={100} aria-label={`${t.topic} accuracy`}>
                    <div className="progress-fill h-full rounded-full bg-navy" style={{ transform: `scaleX(${t.percent / 100})` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="mistakes" className="panel p-5">
          <div className="flex items-center justify-between">
            <h2 id="mistakes" className="font-heading text-lg font-bold text-ink">Mistake notebook</h2>
            {data.mistakes.length > 0 && <Badge variant="warning">{data.mistakes.length} to review</Badge>}
          </div>
          {data.mistakes.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-control p-6 text-center text-sm text-ink-soft">No mistakes yet. Wrong answers from your mocks collect here for targeted retry.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {data.mistakes.map((m) => (
                <li key={m.id} className="rounded-lg border border-line p-4">
                  <p className="text-sm font-semibold text-ink">{m.topic}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{m.prompt}</p>
                  <p className="mt-2 text-xs text-ink-soft">
                    Your answer: <span className="font-semibold text-coral">{m.givenChoice ?? 'Skipped'}</span>
                    {' · '}Correct: <span className="font-semibold text-navy">{m.correctChoice}</span>
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Link to="/practice" className="btn-secondary !min-h-9 !px-3 !text-xs">
                      <RotateCcw size={14} strokeWidth={1.75} /> Retry in practice
                    </Link>
                    <button
                      onClick={() => {
                        removeMistake(email, m.id);
                        refresh();
                      }}
                      className="btn-secondary !min-h-9 !px-3 !text-xs"
                      aria-label={`Remove mistake ${m.id}`}
                    >
                      <Trash2 size={14} strokeWidth={1.75} /> Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="saved" className="panel p-5">
          <h2 id="saved" className="font-heading text-lg font-bold text-ink">Saved questions</h2>
          {data.bookmarks.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-control p-6 text-center text-sm text-ink-soft">Tap Save on the question of the day to build your personal library.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {data.bookmarks.map((b) => (
                <li key={b.id} className="rounded-lg border border-line p-4">
                  <p className="text-sm font-semibold text-ink">{b.topic}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{b.prompt}</p>
                  <div className="mt-3 flex gap-2">
                    <Link to="/practice" className="btn-secondary !min-h-9 !px-3 !text-xs">
                      <BookOpen size={14} strokeWidth={1.75} /> Practise
                    </Link>
                    <button
                      onClick={() => {
                        removeBookmark(email, b.id);
                        refresh();
                      }}
                      className="btn-secondary !min-h-9 !px-3 !text-xs"
                      aria-label={`Remove saved question ${b.id}`}
                    >
                      <Trash2 size={14} strokeWidth={1.75} /> Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section aria-labelledby="recent" className="panel mt-6 p-5">
        <h2 id="recent" className="font-heading text-lg font-bold text-ink">Recent attempts</h2>
        {data.recent.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-control p-6 text-center">
            <p className="text-sm text-ink-soft">No attempts yet. Take the free mini mock and it will appear here.</p>
            <Link to="/mock-tests" className="btn-primary mt-4">Start free mini mock</Link>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {data.recent.map((r) => (
              <li key={r.attemptId} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-semibold text-ink">Mini mock attempt</p>
                  <p className="text-xs text-ink-soft">{new Date(r.submittedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-ink">{r.score}/{r.total}</span>
                  <Link to={`/results/${r.attemptId}`} className="btn-secondary !min-h-9 !px-3 !text-xs">Review</Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="my-enquiries" className="panel mt-6 p-5">
        <h2 id="my-enquiries" className="font-heading text-lg font-bold text-ink">My waitlist and enquiries</h2>
        {myEnquiries.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-control p-6 text-center">
            <p className="text-sm text-ink-soft">No enquiries yet. Join a waitlist from any package and it will appear here.</p>
            <Link to="/packages" className="btn-primary mt-4">Explore packages</Link>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {myEnquiries.map((e) => (
              <li key={e.id} className="rounded-lg border border-line p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">{e.itemTitle}</p>
                  <Badge variant={e.status === 'new' ? 'info' : e.status === 'contacted' ? 'warning' : 'neutral'} className="capitalize">{e.status}</Badge>
                </div>
                <p className="mt-1 text-xs text-ink-soft">
                  Sent {new Date(e.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}. We will contact you at {e.email}.
                  No payment has been taken.
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="free-access" className="panel mt-6 p-5">
        <h2 id="free-access" className="font-heading text-lg font-bold text-ink">Free with your account</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { to: '/mock-tests', label: 'Free mini mock (15 questions, 25 min)' },
            { to: '/practice', label: 'Free practice questions and official material' },
            { to: '/videos', label: 'Free official and independent videos' },
            { to: '/study-plan', label: 'Four-week study plan' },
          ].map((f) => (
            <li key={f.to}>
              <Link to={f.to} className="flex items-center justify-between rounded-lg border border-line p-3 text-sm font-semibold text-ink transition-colors hover:bg-mist">
                {f.label} <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="checklist" className="panel mt-6 p-5">
        <h2 id="checklist" className="font-heading text-lg font-bold text-ink">Your 4-week starter checklist</h2>
        <p className="mt-1 text-sm text-ink-soft">A simple plan while the full study planner is being built. Saved in this browser.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {CHECKLIST_SEED.map((item, i) => (
            <li key={item.id}>
              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-line p-3 text-sm">
                <input type="checkbox" checked={checklist[i]} onChange={() => toggleCheck(i)} className="mt-0.5 h-4 w-4 accent-[#142b45]" />
                <span className={checklist[i] ? 'text-ink-soft line-through' : 'text-ink'}>
                  <span className="mr-2 text-xs font-semibold text-navy">{item.week}</span>
                  {item.text}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="library" className="panel mt-6 p-5">
        <h2 id="library" className="font-heading text-lg font-bold text-ink">My library</h2>
        <p className="mt-4 rounded-lg border border-dashed border-control p-6 text-center text-sm text-ink-soft">
          Purchased papers, mocks and lessons will appear here. Nothing is available for purchase in this demo yet.
        </p>
      </section>
    </div>
  );
}
