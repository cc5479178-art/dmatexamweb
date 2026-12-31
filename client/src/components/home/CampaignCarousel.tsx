import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { ShapeMatrix, ShapeSequence } from '../Shape';
import { SmartImage } from '../SmartImage';
import { OFFICIAL_LINKS } from '../../data/exam';

interface Slide {
  id: string;
  headline: string;
  subheading: string;
  cta: { label: string; to: string };
  theme: string;
  visual: 'newyear' | 'books' | 'practice' | 'journey';
}

const SLIDES: Slide[] = [
  {
    id: 'newyear',
    headline: 'New Year. New Goals. Germany 2027.',
    subheading: "Make this the year you take the next step towards your Master's.",
    cta: { label: 'Explore 2027 Plans', to: '/packages' },
    theme: 'bg-navy-deep text-white',
    visual: 'newyear',
  },
  {
    id: 'complete',
    headline: 'One Preparation. Every dMAT Module.',
    subheading: 'Build confidence with concepts, practice papers and timed mock tests.',
    cta: { label: 'Explore Complete Prep', to: '/packages/complete' },
    theme: 'bg-sky text-ink',
    visual: 'books',
  },
  {
    id: 'free',
    headline: 'Start Today. Learn for Free.',
    subheading: 'Discover the exam format and try original practice questions.',
    cta: { label: 'Take Free Mock', to: '/mock-tests' },
    theme: 'bg-mist text-ink',
    visual: 'practice',
  },
  {
    id: 'journey',
    headline: 'Your Germany Journey, Your Pace.',
    subheading: 'Plan your preparation, build stronger skills and revisit your mistakes.',
    cta: { label: 'Create My Study Plan', to: '/study-plan' },
    theme: 'bg-lavender text-ink',
    visual: 'journey',
  },
];

const CONFETTI = [
  { left: '8%', top: '12%', color: '#E5B749' },
  { left: '22%', top: '68%', color: '#C84236' },
  { left: '38%', top: '20%', color: '#E5B749' },
  { left: '55%', top: '78%', color: '#E5B749' },
  { left: '70%', top: '14%', color: '#C84236' },
  { left: '84%', top: '60%', color: '#E5B749' },
  { left: '92%', top: '30%', color: '#E5B749' },
];

function SlideVisual({ kind }: { kind: Slide['visual'] }) {
  if (kind === 'newyear') {
    return (
      <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-panel bg-navy md:h-52" aria-hidden="true">
        {CONFETTI.map((c, i) => (
          <span key={i} className="absolute h-2 w-2 rotate-45 rounded-sm" style={{ left: c.left, top: c.top, background: c.color }} />
        ))}
        <span className="font-heading text-7xl font-extrabold tracking-tight text-gold md:text-8xl">2027</span>
      </div>
    );
  }
  if (kind === 'books') {
    return (
      <div className="flex h-40 items-end justify-center gap-3 md:h-52" aria-hidden="true">
        {[
          { label: 'Core', color: 'bg-navy' },
          { label: 'Mocks', color: 'bg-coral' },
          { label: 'Plans', color: 'bg-gold' },
        ].map((b, i) => (
          <div key={b.label} className={`flex w-20 flex-col justify-between rounded-control p-3 text-left shadow-menu ${b.color} ${i === 2 ? 'text-ink' : 'text-white'}`} style={{ height: 120 + i * 24 }}>
            <span className="font-heading text-sm font-bold">{b.label}</span>
            <span className="text-xs opacity-80">dMAT 2027</span>
          </div>
        ))}
        <div className="mb-2 w-28 rounded-control border border-line bg-paper p-3">
          <p className="text-xs font-bold text-ink">Your progress</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
            <div className="h-full w-2/3 bg-coral" />
          </div>
          <p className="mt-1 font-mono text-xs text-ink-soft">12 of 18 lessons</p>
        </div>
      </div>
    );
  }
  if (kind === 'practice') {
    return (
      <div className="flex h-40 flex-col justify-center gap-4 md:h-52" aria-hidden="true">
        <ShapeSequence cells={['triangle-up', 'triangle-right', '?']} />
        <div className="flex justify-center">
          <ShapeMatrix cells={[['A', 'B', '?'], ['B', 'C', 'A'], ['C', 'A', 'B']]} />
        </div>
      </div>
    );
  }
  return (
    <div className="h-40 md:h-52" aria-hidden="true">
      <SmartImage
        src="https://images.unsplash.com/photo-1600071915831-ab725ff03c52?auto=format&fit=crop&w=1200&q=75"
        alt=""
        className="h-24 w-full overflow-hidden rounded-panel md:h-28"
      />
      <div className="mt-3 space-y-2">
        {['Eligibility checked', 'Core skills', 'Timed mocks'].map((step, i) => (
          <div key={step} className="flex items-center gap-2 text-xs font-bold text-ink">
            <span className={`flex h-5 w-5 items-center justify-center rounded-full ${i < 2 ? 'bg-navy text-white' : 'border border-control bg-paper'}`}>{i + 1}</span>
            {step}
            <span className="ml-auto h-1.5 w-24 overflow-hidden rounded-full bg-line">
              <span className={`block h-full ${i < 2 ? 'w-full bg-navy' : 'w-1/3 bg-gold'}`} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CampaignCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [manualPaused, setManualPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = SLIDES.length;

  const goNext = useCallback(() => {
    setDirection('next');
    setIndex((i) => (i + 1) % n);
  }, [n]);
  const goPrev = useCallback(() => {
    setDirection('prev');
    setIndex((i) => (i - 1 + n) % n);
  }, [n]);
  const goTo = (i: number) => {
    setDirection(i > index ? 'next' : 'prev');
    setIndex(i);
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const shouldAuto = !manualPaused && !hovered && !focused && !hidden && !reducedMotion;
  useEffect(() => {
    if (!shouldAuto) return;
    const iv = window.setInterval(goNext, 6500);
    return () => window.clearInterval(iv);
  }, [shouldAuto, goNext]);

  function slideClass(i: number): string {
    const active = i === index;
    const prev = (index - 1 + n) % n;
    const next = (index + 1) % n;
    let pos = direction === 'next' ? 'translate-x-full' : '-translate-x-full';
    if (active) pos = 'translate-x-0';
    else if (direction === 'next' && i === prev) pos = '-translate-x-full';
    else if (direction === 'prev' && i === next) pos = 'translate-x-full';
    return `${pos} ${active ? 'z-10 opacity-100' : 'z-0 opacity-0'} ${active ? '' : 'pointer-events-none'}`;
  }

  return (
    <section
      className="container-site py-6"
      aria-roledescription="carousel"
      aria-label="2027 preparation highlights"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goPrev();
        if (e.key === 'ArrowRight') goNext();
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(delta) > 50) {
          if (delta < 0) goNext();
          else goPrev();
        }
        touchX.current = null;
      }}
    >
      <div className="relative min-h-[300px] overflow-hidden rounded-panel sm:min-h-[600px] md:min-h-[380px] lg:min-h-[360px]">
        {SLIDES.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.id}
              aria-hidden={!active}
              className={`absolute inset-0 transition-[transform,opacity] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${slideClass(i)} ${slide.theme}`}
            >
              <div key={`${i}-${active}`} className="grid h-full items-center gap-6 p-6 md:grid-cols-2 md:p-10">
                <div>
                  <h2 className={`enter-soft font-heading text-3xl font-extrabold md:text-4xl ${active ? 'text-inherit' : ''}`}>{slide.headline}</h2>
                  <p className="enter-soft mt-3 max-w-md text-base leading-relaxed opacity-80" style={{ animationDelay: '70ms' }}>{slide.subheading}</p>
                  <Link
                    to={slide.cta.to}
                    tabIndex={active ? 0 : -1}
                    className={`enter-soft btn mt-5 ${slide.id === 'newyear' ? 'btn-gold' : 'btn-primary'}`}
                    style={{ animationDelay: '140ms' }}
                  >
                    {slide.cta.label}
                  </Link>
                </div>
                <div className="enter-soft hidden sm:block" style={{ animationDelay: '210ms' }}>
                  <SlideVisual kind={slide.visual} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={() => setManualPaused((v) => !v)}
          aria-pressed={manualPaused}
          aria-label={manualPaused ? 'Play automatic slideshow' : 'Pause automatic slideshow'}
          className="flex h-11 w-11 items-center justify-center rounded-control border border-line bg-paper text-ink hover:bg-mist"
        >
          {manualPaused ? <Play size={18} strokeWidth={1.75} /> : <Pause size={18} strokeWidth={1.75} />}
        </button>
        <div className="flex items-center gap-2" role="group" aria-label="Choose slide">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}: ${s.headline}`}
              aria-current={i === index}
              className={`h-3 w-3 rounded-full transition-colors ${i === index ? 'bg-coral' : 'bg-control'}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={goPrev} aria-label="Previous slide" className="flex h-11 w-11 items-center justify-center rounded-control border border-line bg-paper text-ink hover:bg-mist">
            <ChevronLeft size={20} strokeWidth={1.75} />
          </button>
          <button onClick={goNext} aria-label="Next slide" className="flex h-11 w-11 items-center justify-center rounded-control border border-line bg-paper text-ink hover:bg-mist">
            <ChevronRight size={20} strokeWidth={1.75} />
          </button>
        </div>
      </div>
      <p className="mt-2 text-xs text-ink-soft">
        Campaign highlights are independent of the official exam notice above. Official booklet:{' '}
        <a href={OFFICIAL_LINKS.booklet} target="_blank" rel="noopener noreferrer" className="link">d-mat.de PDF ↗</a>
      </p>
    </section>
  );
}
