import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { PaidItemsSection } from '../components/PaidItemsSection';
import { OFFICIAL_LINKS } from '../data/exam';
import { INDEPENDENT_RESOURCES } from '../data/resources';

export default function PracticePage() {
  return (
    <div className="container-site py-12">
      <PageHeader
        title="Practice library"
        intro="Official free material, reviewed independent practice, and our own original exam-style papers. Everything is labelled by source."
      />

      <section className="mt-10" aria-labelledby="official-free">
        <h2 id="official-free" className="font-heading text-2xl font-bold">Official free preparation material</h2>
        <p className="mt-2 max-w-3xl text-sm text-ink-soft">
          Published by g.a.s.t. Free to access at the source. We link out only: we do not copy, rebrand, sell or
          place these files behind a login.
        </p>
        <ul className="mt-4 space-y-3">
          <li className="rounded-panel border border-line p-4">
            <p className="font-bold">General Academic Module preparatory booklet (PDF)</p>
            <p className="mt-1 text-sm text-ink-soft">Core and subject sample exercises with solutions. Free, official, external.</p>
            <a href={OFFICIAL_LINKS.booklet} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block">Open the official PDF ↗</a>
          </li>
          <li className="rounded-panel border border-line p-4">
            <p className="font-bold">dMAT in India · exam structure · FAQs</p>
            <div className="mt-2 flex flex-wrap gap-4 text-sm">
              <a href={OFFICIAL_LINKS.india} target="_blank" rel="noopener noreferrer" className="link">India page ↗</a>
              <a href="https://www.d-mat.de/en/this-is-how-the-dmat-is-structured/" target="_blank" rel="noopener noreferrer" className="link">Exam structure ↗</a>
              <a href={OFFICIAL_LINKS.faq} target="_blank" rel="noopener noreferrer" className="link">FAQs ↗</a>
            </div>
          </li>
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="independent">
        <h2 id="independent" className="font-heading text-2xl font-bold">Independent free practice</h2>
        <p className="mt-2 text-sm text-ink-soft">
          Third-party resources with publisher attribution. Each is marked “editor review required” until an admin
          approves it. These are not official past papers.
        </p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {INDEPENDENT_RESOURCES.map((r) => (
            <li key={r.url} className="rounded-panel border border-line p-4">
              <p className="font-bold">{r.label}</p>
              <p className="mt-1 text-sm text-ink-soft">{r.publisher}</p>
              <p className="mt-2 text-xs"><span className="rounded-control bg-sky px-2 py-1 font-bold text-navy">External · editor review required</span></p>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block text-sm">Visit publisher ↗</a>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 space-y-10">
        <PaidItemsSection
          kind="paper"
          title="Abroad Aspirants original paper packs"
          intro="Original exam-style practice papers written and reviewed by our faculty. These are not official or previous year papers."
          emptyText="No paid paper packs are published yet. Papers appear here only after the original questions exist and pass review."
        />
        <PaidItemsSection
          kind="material"
          title="Abroad Aspirants study materials"
          intro="Notes, PDFs and planner materials created by our faculty for paid access."
          emptyText="No paid study materials are published yet. Join a package waitlist and we will contact you when materials are ready."
        />
      </div>

      <section className="mt-10" aria-labelledby="original">
        <h2 id="original" className="font-heading text-2xl font-bold">Abroad Aspirants original practice</h2>
        <div className="mt-4 rounded-panel border border-line p-5">
          <p className="font-bold">Free sample puzzle</p>
          <p className="mt-1 text-sm text-ink-soft">
            Try the original Latin square sample on the home page now. Our full original question bank
            (diagnostic, topic drills and timed sections) is being reviewed and will appear here when published.
          </p>
          <a href="/#hero-puzzle" className="btn-primary mt-4 !min-h-10 !px-4 !text-sm">Try the free sample</a>
          <Link to="/mock-tests" className="link mt-3 ml-4 inline-block text-sm">Or take the timed 15-question mini mock →</Link>
        </div>
        <div className="mt-4 rounded-panel border border-dashed border-control p-5 text-sm text-ink-soft">
          <p className="font-bold text-ink">Advertised paper packs are not yet available for purchase.</p>
          <p className="mt-1">We list papers only when the original questions exist and pass review. See our{' '}
            <Link to="/previous-year-papers" className="link">previous year papers note</Link> for the honest position on old papers.
          </p>
        </div>
      </section>
    </div>
  );
}
