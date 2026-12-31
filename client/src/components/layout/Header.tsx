import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLockup } from '../BrandMark';
import { useAuth } from '../../lib/auth';

const NAV = [
  { to: '/dmat-exam', label: 'dMAT exam' },
  { to: '/practice', label: 'Practice papers' },
  { to: '/mock-tests', label: 'Mock tests' },
  { to: '/videos', label: 'Videos' },
  { to: '/packages', label: 'Packages' },
  { to: '/tips', label: 'Tips' },
];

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
    <header
      className={`sticky top-0 z-40 bg-paper ${scrolled ? 'border-b border-line' : 'border-b border-transparent'}`}
    >
      <div className="container-site flex h-[68px] items-center justify-between gap-4">
        <Link to="/" aria-label="Abroad Aspirants Consultancy, home" onClick={() => setOpen(false)}>
          <BrandLockup />
        </Link>
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors hover:text-navy ${isActive ? 'text-navy' : 'text-ink'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-4 xl:flex">
          {user ? (
            <>
              <Link to="/dashboard" className="text-[15px] font-bold text-navy hover:text-navy-deep">
                Dashboard
              </Link>
              <button onClick={logout} className="text-[15px] font-medium text-ink-soft hover:text-ink">
                Sign out
              </button>
            </>
          ) : (
            <Link to="/login" className="text-[15px] font-bold text-navy hover:text-navy-deep">
              Log in
            </Link>
          )}
          <Link to="/mock-tests" className="btn-primary !min-h-11 !px-4 !text-[15px]">
            Take the free mock
          </Link>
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
        <nav
          className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-paper xl:hidden"
          aria-label="Mobile"
        >
          <ul className="container-site flex flex-col py-4">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-line text-lg font-medium text-ink"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center border-b border-line text-lg font-medium text-ink"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setOpen(false);
                    }}
                    className="flex min-h-12 w-full items-center border-b border-line text-left text-lg font-medium text-ink"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-line text-lg font-medium text-ink"
                >
                  Log in
                </Link>
              )}
            </li>
            <li className="pt-4">
              <Link to="/mock-tests" onClick={() => setOpen(false)} className="btn-primary w-full">
                Take the free mock
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
