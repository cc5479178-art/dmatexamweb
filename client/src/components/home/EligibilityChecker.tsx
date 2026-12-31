import { useState } from 'react';
import { OFFICIAL_LINKS } from '../../data/exam';

type Result = 'need' | 'not' | 'check';

export function EligibilityChecker() {
  const [degree, setDegree] = useState('');
  const [intake, setIntake] = useState('');
  const [aps, setAps] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  function check() {
    if (!degree || !intake || !aps) return;
    if (intake === 'unsure') {
      setResult('check');
    } else if (degree === 'other') {
      setResult('not');
    } else if (intake === 'before') {
      setResult('not');
    } else if (['engineering', 'commerce', 'business', 'tourism'].includes(degree) && intake === 'summer2027plus') {
      setResult('need');
    } else {
      setResult('check');
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <div>
          <label htmlFor="degree" className="label">What is your bachelor's degree field?</label>
          <select id="degree" value={degree} onChange={(e) => setDegree(e.target.value)} className="input">
            <option value="">Choose one</option>
            <option value="engineering">Engineering and Technology</option>
            <option value="commerce">Commerce, Accounting, Finance, Economics</option>
            <option value="business">Business and Management</option>
            <option value="tourism">Tourism, Travel and Hospitality</option>
            <option value="other">Another field (science, arts, medicine, law...)</option>
          </select>
        </div>
        <div>
          <label htmlFor="intake" className="label">When do you plan to start your Master's?</label>
          <select id="intake" value={intake} onChange={(e) => setIntake(e.target.value)} className="input">
            <option value="">Choose one</option>
            <option value="summer2027plus">Summer semester 2027 or later</option>
            <option value="before">Before summer semester 2027</option>
            <option value="unsure">Not sure yet</option>
          </select>
        </div>
        <div>
          <label htmlFor="aps" className="label">Where are you with APS?</label>
          <select id="aps" value={aps} onChange={(e) => setAps(e.target.value)} className="input">
            <option value="">Choose one</option>
            <option value="certified">I already have an APS certificate</option>
            <option value="applied">I have applied and am waiting</option>
            <option value="notstarted">I have not started APS yet</option>
          </select>
        </div>
        <button onClick={check} disabled={!degree || !intake || !aps} className="btn-primary">
          Check my situation
        </button>
        <p className="text-sm text-ink-soft">
          Advisory only. Transitional exemptions and integrated degrees can change the outcome; APS India makes
          the final decision.
        </p>
      </div>
      <div aria-live="polite">
        {result === 'need' && (
          <div className="rounded-panel bg-mist p-6">
            <h3 className="font-heading text-xl font-bold">You probably need it</h3>
            <p className="mt-2">
              For a German Master's starting summer semester 2027 or later, APS India guidance lists your
              degree field among those that require the dMAT. Exceptions exist, so confirm your exact case.
            </p>
            {aps === 'notstarted' && <p className="mt-2">You will also need to complete APS verification before the test.</p>}
            <a href={OFFICIAL_LINKS.faq} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block">Official FAQ ↗</a>
          </div>
        )}
        {result === 'not' && (
          <div className="rounded-panel bg-mist p-6">
            <h3 className="font-heading text-xl font-bold">You probably do not need it</h3>
            <p className="mt-2">
              Based on your answers, the dMAT requirement for the Summer 2027 intake does not appear to
              apply to you. Exceptions do exist, so verify with the official sources.
            </p>
            <a href={OFFICIAL_LINKS.faq} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block">Official FAQ ↗</a>
          </div>
        )}
        {result === 'check' && (
          <div className="rounded-panel bg-sky p-6">
            <h3 className="font-heading text-xl font-bold">Check with APS India</h3>
            <p className="mt-2">
              Your situation needs a closer look. Eligibility depends on your degree field, intake and
              individual circumstances. APS India makes the final call.
            </p>
            <div className="mt-4 flex flex-wrap gap-4">
              <a href={OFFICIAL_LINKS.aps} target="_blank" rel="noopener noreferrer" className="link">APS India ↗</a>
              <a href={OFFICIAL_LINKS.faq} target="_blank" rel="noopener noreferrer" className="link">Official FAQ ↗</a>
            </div>
          </div>
        )}
        {!result && <p className="text-ink-soft">Answer the three questions to see a preliminary result.</p>}
      </div>
    </div>
  );
}
