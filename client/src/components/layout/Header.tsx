import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLockup } from '../BrandMark';
import { SearchBox } from '../SearchBox';
import { useAuth } from '../../lib/auth';
import { OFFICIAL_LINKS } from '../../data/exam';

interface NavItem {
  label: string;
  to: string;
  external?: boolean;
}
interface NavGroup {
  label: string;
  items: NavItem[];
}

const GROUPS: NavGroup[] = [
  {
    label: 'Courses',
    items: [
      { label: 'All Packages', to: '/packages' },
      { label: 'Complete dMAT 2027', to: '/packages/complete' },
      { label: 'Core Module', to: '/packages?type=papers' },
      { label: 'General Academic Module', to: '/practice' },
      { label: 'Self-paced Video Courses', to: '/packages/videos' },
      { label: 'Upcoming Live Batches', to: '/packages/live' },
    ],
  },
  {
    label: 'Free Study Material',
    items: [
      { label: 'Official Sample Booklet', to: OFFICIAL_LINKS.booklet, external: true },
      { label: 'Figure Sequences Practice', to: '/practice' },
      { label: 'Mathematical Equations Practice', to: '/practice' },
      { label: 'Latin Squares Practice', to: '/practice' },
      { label: 'General Academic Practice', to: '/practice' },
      { label: 'Original Sample Papers', to: '/practice' },
      { label: 'Preparation Guides', to: '/tips' },
    ],
  },
  {
    label: 'Mock Tests',
    items: [
      { label: 'Free Diagnostic', to: '/mock-tests' },
      { label: 'Sectional Tests', to: '/mock-tests' },
      { label: 'Full-length Mocks', to: '/mock-tests' },
      { label: 'My Results', to: '/dashboard' },
    ],
  },
  {
    label: 'Exam Guide',
    items: [
      { label: 'What is dMAT?', to: '/dmat-exam' },
      { label: 'Eligibility', to: '/do-i-need-dmat' },
      { label: 'Exam Pattern & Syllabus', to: '/dmat-exam' },
      { label: '2027 Exam Dates', to: '/dates' },
      { label: 'Registration Guidance', to: '/dmat-exam' },
      { label: 'FAQs', to: '/dmat-exam' },
    ],
  },
];

const DIRECT_LINKS: NavItem[] = [{ label: 'Talk to an Expert', to: '/contact' }];

function NavDropdown({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const focusFirstOnOpen = useRef(false);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        if (ref.current?.contains(document.activeElement)) buttonRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (open && focusFirstOnOpen.current) {
      focusFirstOnOpen.current = false;
      menuRef.current?.querySelector<HTMLElement>('a')?.focus();
    }
  }, [open]);

  function focusItem(delta: number) {
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a') ?? []);
    if (items.length === 0) return;
    const current = items.indexOf(document.activeElement as HTMLAnchorElement);
    items[(current + delta + items.length) % items.length].focus();
  }

  function onButtonKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusFirstOnOpen.current = true;
      setOpen(true);
    }
  }

  function onMenuKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusItem(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusItem(-1);
    }
  }

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        ref={buttonRef}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onButtonKeyDown}
        aria-expanded={open}
        aria-haspopup="true"
        className={`nav-underline flex min-h-11 items-center gap-1 text-sm font-medium text-ink hover:text-navy`}
      >
        {group.label}
        <ChevronDown size={15} strokeWidth={1.75} aria-hidden="true" className={open ? 'rotate-180 transition-transform' : 'transition-transform'} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 w-72 rounded-panel border border-line bg-paper p-2 shadow-menu">
          <ul ref={menuRef} onKeyDown={onMenuKeyDown}>
            {group.items.map((item) => (
              <li key={item.label}>
                {item.external ? (
                  <a
                    href={item.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="block rounded-control px-3 py-2.5 text-sm font-medium hover:bg-mist"
                  >
                    {item.label} ↗
                  </a>
                ) : (
                  <Link to={item.to} onClick={() => setOpen(false)} className="block rounded-control px-3 py-2.5 text-sm font-medium hover:bg-mist">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 bg-paper ${scrolled ? 'border-b border-line' : 'border-b border-transparent'}`}>
      <div className="container-site flex h-[68px] items-center justify-between gap-4">
        <Link to="/" aria-label="Abroad Aspirants Consultancy, home" onClick={() => setOpen(false)} className="shrink-0">
          <BrandLockup />
        </Link>
        <nav className="hidden items-center gap-4 xl:flex" aria-label="Main">
          {GROUPS.map((g) => <NavDropdown key={g.label} group={g} />)}
          {DIRECT_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-underline text-sm font-medium ${isActive ? 'is-active text-navy' : 'text-ink'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-4 xl:flex">
          <SearchBox />
          {user ? (
            <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="text-[15px] font-bold text-navy hover:text-coral">
              {user.role === 'admin' ? 'Admin' : 'Dashboard'}
            </Link>
          ) : (
            <Link to="/login" className="text-[15px] font-bold text-navy hover:text-coral">Log in</Link>
          )}
          <Link to="/mock-tests" className="btn-primary !min-h-11 !px-4 !text-[15px]">Start Free Mock</Link>
        </div>
        <button
          className="flex h-12 w-12 items-center justify-center rounded-control text-ink xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
        </button>
      </div>
      {open && (
        <nav className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-paper xl:hidden" aria-label="Mobile">
          <div className="container-site flex flex-col gap-4 py-4">
            <SearchBox onNavigate={() => setOpen(false)} />
            {GROUPS.map((g) => (
              <details key={g.label} className="group rounded-control border border-line">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-bold">
                  {g.label}
                  <ChevronDown size={18} strokeWidth={1.75} className="transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <ul className="border-t border-line px-2 py-2">
                  {g.items.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a href={item.to} target="_blank" rel="noopener noreferrer" className="block rounded-control px-3 py-3 text-sm hover:bg-mist">
                          {item.label} ↗
                        </a>
                      ) : (
                        <Link to={item.to} onClick={() => setOpen(false)} className="block rounded-control px-3 py-3 text-sm hover:bg-mist">
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            {[{ label: 'Packages', to: '/packages' }, ...DIRECT_LINKS].map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-line text-lg font-medium">
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-2">
              {user ? (
                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setOpen(false)} className="btn-secondary">
                  {user.role === 'admin' ? 'Admin' : 'Dashboard'}
                </Link>
              ) : (
                <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary">Log in</Link>
              )}
              {user && (
                <button onClick={() => { logout(); setOpen(false); }} className="btn-secondary">Sign out</button>
              )}
              <Link to="/mock-tests" onClick={() => setOpen(false)} className="btn-primary">Start Free Mock</Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
