import { useState } from 'react';
import { Link } from 'react-router-dom';

const INTAKES = [
  { value: 'jan2027', label: 'January 2027 dMAT' },
  { value: 'march2027', label: 'March 2027 dMAT' },
  { value: 'unsure', label: 'Not sure yet' },
];
const TIMES = [
  { value: 'low', label: 'Less than 1 hour a day' },
  { value: 'medium', label: '1 to 2 hours a day' },
  { value: 'high', label: 'More than 2 hours a day' },
];
const LEVELS = [
  { value: 'fresh', label: 'Starting fresh' },
  { value: 'practising', label: 'Already practising' },
  { value: 'revising', label: 'Revising for a retake' },
];

export function LearningPathSelector() {
  const [intake, setIntake] = useState('');
  const [time, setTime] = useState('');
  const [level, setLevel] = useState('');
  const [plan, setPlan] = useState<{ pace: string; focus: string; next: { to: string; label: string } } | null>(null);

  function showPlan() {
    const pace = time === 'low' ? '6 to 8 weeks' : time === 'medium' ? '4 to 6 weeks' : '3 to 4 weeks';
    const focus =
      level === 'fresh'
        ? 'Start with the free diagnostic, then Week 1 fundamentals, untimed.'
        : level === 'practising'
          ? 'Drill your weakest Core type at Core pacing, then mix in academic passages.'
          : 'Take a timed mini mock and review every mistake before full mocks.';
    const next =
      level === 'fresh'
        ? { to: '/mock-tests', label: 'Start the free diagnostic' }
        : level === 'practising'
          ? { to: '/practice', label: 'Open topic practice' }
          : { to: '/mock-tests', label: 'Take a timed mini mock' };
    setPlan({ pace, focus, next });
  }

  const ready = intake && time && level;
  const intakeNote =
    intake === 'jan2027'
      ? 'For the January sitting, registration closes 4 January 2027 on the official portal.'
      : intake === 'march2027'
        ? 'For the March sitting, registration closes 1 March 2027 on the official portal.'
        : 'Check the official 2027 dates and centres before planning.';

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label htmlFor="lp-intake" className="label">Preparing for which intake?</label>
          <select id="lp-intake" value={intake} onChange={(e) => { setIntake(e.target.value); setPlan(null); }} className="input">
            <option value="">Choose one</option>
            {INTAKES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="lp-time" className="label">Daily study time</label>
          <select id="lp-time" value={time} onChange={(e) => { setTime(e.target.value); setPlan(null); }} className="input">
            <option value="">Choose one</option>
            {TIMES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="lp-level" className="label">Your current level</label>
          <select id="lp-level" value={level} onChange={(e) => { setLevel(e.target.value); setPlan(null); }} className="input">
            <option value="">Choose one</option>
            {LEVELS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>
      <button onClick={showPlan} disabled={!ready} className="btn-primary mt-4">Show my plan</button>
      {plan && (
        <div className="mt-4 rounded-panel bg-mist p-5" aria-live="polite">
          <p className="font-heading text-lg font-bold">Your suggested pace: {plan.pace}</p>
          <p className="mt-2 text-sm leading-relaxed">{plan.focus}</p>
          <p className="mt-2 text-sm text-ink-soft">{intakeNote}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to={plan.next.to} className="btn-primary !min-h-10 !px-4 !text-sm">{plan.next.label}</Link>
            <Link to="/study-plan" className="btn-secondary !min-h-10 !px-4 !text-sm">Open the study plan</Link>
          </div>
        </div>
      )}
    </div>
  );
}
