import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NAV = [
  { to: '/exam', label: 'Exam & Syllabus' },
  { to: '/courses', label: 'Courses' },
  { to: '/mock-tests', label: 'Mock Tests' },
  { to: '/resources', label: 'Free Resources' },
  { to: '/about', label: 'About' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="bg-deepnavy px-5 py-2 text-center text-xs text-white md:text-sm">
        Planning your Master&apos;s in Germany?{' '}
        <Link to="/exam" className="font-semibold text-gold underline underline-offset-2 hover:text-white">
          Read the latest official exam update
        </Link>
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-white">
        <div className="container-site flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2" aria-label="dMAT Prep by Abroad Aspirants — home">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink font-heading text-lg font-800 font-bold text-gold">
              d
            </span>
            <span className="font-heading text-lg font-extrabold tracking-tight text-ink">
              dMAT Prep <span className="font-medium text-muted">by Abroad Aspirants</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-coral ${isActive ? 'text-coral' : 'text-body'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/login" className="text-sm font-medium text-ink hover:text-coral">
              Sign in
            </Link>
            <Link to="/practice" className="btn-primary !h-10 !px-4">
              Start free practice
            </Link>
          </div>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-border lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {open ? (
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
        {open && (
          <nav className="border-t border-border bg-white px-5 py-4 lg:hidden" aria-label="Mobile navigation">
            <ul className="flex flex-col gap-1">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-sm font-medium text-body hover:bg-paper"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
                <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary">
                  Sign in
                </Link>
                <Link to="/practice" onClick={() => setOpen(false)} className="btn-primary">
                  Start free practice
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
