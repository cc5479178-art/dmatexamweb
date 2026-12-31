import { Link } from 'react-router-dom';
import { DeadlineStrip } from '../components/home/DeadlineStrip';
import { HeroPuzzle } from '../components/home/HeroPuzzle';
import { ExamTimeline } from '../components/home/ExamTimeline';
import { QuestionTypes } from '../components/home/QuestionTypes';
import { PapersList } from '../components/home/PapersList';
import { VideosSection } from '../components/home/VideosSection';
import { PackagesSection } from '../components/home/PackagesSection';
import { DatesSection } from '../components/home/DatesSection';
import { EligibilityChecker } from '../components/home/EligibilityChecker';
import { ConsultancyForm } from '../components/home/ConsultancyForm';
import { FaqSection, Testimonials } from '../components/home/FaqSection';
import { SmartImage } from '../components/SmartImage';
import { TIPS } from '../data/tips';
import { site } from '../config/site';
import { OFFICIAL_LINKS } from '../data/exam';

function Section({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`container-site py-14 md:py-20 ${className}`}>
      <h2 className="font-heading text-3xl font-bold md:text-4xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <DeadlineStrip />

      {/* Hero: grouped copy on the left, compact labelled puzzle preview on the right */}
      <section className="border-b border-line">
        <div className="container-site grid gap-10 py-12 lg:grid-cols-2 lg:items-start lg:gap-12 lg:py-16">
          <div>
            <p className="mb-4 inline-block border-l-4 border-gold pl-3 text-sm font-bold text-navy">dMAT preparation 2027</p>
            <h1>Your Master&apos;s in Germany starts with smarter dMAT preparation.</h1>
            <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-ink-soft">
              Learn the question types, practise original papers and improve with timed mocks and step-by-step
              explanations.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link to="/mock-tests" className="btn-primary">Start Free Mock</Link>
              <Link to="/packages" className="btn-secondary">Explore 2027 Packages</Link>
            </div>
          </div>
          <div id="hero-puzzle" className="w-full max-w-md lg:justify-self-end">
            <HeroPuzzle />
          </div>
        </div>
      </section>

      <Section title="What happens on test day">
        <ExamTimeline />
      </Section>

      <section className="bg-mist">
        <Section title="Learn the three patterns first">
          <QuestionTypes />
        </Section>
      </section>

      <Section title="Practice papers written for the current format">
        <PapersList />
      </Section>

      {/* Previous papers, answered honestly */}
      <section className="bg-navy-deep text-white">
        <div className="container-site py-14 md:py-20">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">Looking for dMAT previous year papers?</h2>
          <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-white/80">
            The exam body does not publish them. We write original papers in the same format, with a worked
            solution for every question.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link to="/mock-tests" className="btn-gold">Try a free paper</Link>
            <a href={OFFICIAL_LINKS.booklet} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white hover:bg-white/10">
              Open the official booklet ↗
            </a>
          </div>
        </div>
      </section>

      <Section title="Free lessons to start with">
        <VideosSection />
      </Section>

      <section className="bg-mist">
        <Section title="Pick what you are missing">
          <PackagesSection />
        </Section>
      </section>

      <Section title="Six habits that save time">
        <ol className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {TIPS.map((tip, i) => (
            <li key={tip.id}>
              <h3 className="font-heading text-xl font-bold">
                <span className="mr-2 font-mono text-navy">{i + 1}.</span>
                {tip.title}
              </h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{tip.body}</p>
            </li>
          ))}
        </ol>
        <Link to="/tips" className="link mt-8 inline-block">All tips and the study plan →</Link>
      </Section>

      <section className="bg-mist">
        <Section title="2027 test dates">
          <DatesSection />
        </Section>
      </section>

      <Section title="Do I need the dMAT?">
        <EligibilityChecker />
      </Section>

      {/* Consultancy */}
      <section className="border-t border-line bg-paper">
        <div className="container-site grid gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold md:text-4xl">Need help beyond the exam?</h2>
            <SmartImage
              src="https://images.unsplash.com/photo-1600071915831-ab725ff03c52?auto=format&fit=crop&w=1200&q=75"
              alt="Heidelberg old town"
              credit="Photo: Joshua Rondeau, Unsplash"
              className="mt-6 overflow-hidden rounded-panel"
            />
            {site.services.length > 0 && (
              <>
                <p className="mt-6 font-bold">Our consultancy services</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {site.services.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </>
            )}
          </div>
          <div className="rounded-panel border border-line bg-mist p-6">
            <h3 className="font-heading text-xl font-bold">Request a call</h3>
            <p className="mt-1 text-sm text-ink-soft">Tell us a little about yourself and we will call you back.</p>
            <div className="mt-5">
              <ConsultancyForm />
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="bg-mist">
        <Section title="Frequently asked questions">
          <FaqSection />
        </Section>
      </section>
    </>
  );
}
