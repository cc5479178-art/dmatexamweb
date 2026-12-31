import { Link, NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Globe } from 'lucide-react';

const ADMIN_NAV = [{ to: '/admin', label: 'Overview', end: true }];

/** Separate admin workspace shell: navy sidebar, distinct from the public and student layouts. */
export function AdminLayout() {
  return (
    <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="bg-navy-deep text-white lg:min-h-screen">
        <div className="border-b border-white/15 px-5 py-5">
          <p className="font-heading text-lg font-extrabold">Academy Administration</p>
          <p className="mt-1 text-xs text-white/60">Abroad Aspirants Consultancy · demo</p>
        </div>
        <nav aria-label="Admin" className="px-3 py-4">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col">
            {ADMIN_NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center gap-2 whitespace-nowrap rounded-control px-3 text-sm font-bold ${isActive ? 'bg-white/15 text-white' : 'text-white/75 hover:bg-white/10'}`
                  }
                >
                  <LayoutDashboard size={18} strokeWidth={1.75} aria-hidden="true" />
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to="/" className="flex min-h-11 items-center gap-2 whitespace-nowrap rounded-control px-3 text-sm font-bold text-white/75 hover:bg-white/10">
                <Globe size={18} strokeWidth={1.75} aria-hidden="true" />
                View public site
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
      <main id="main-content" className="min-w-0">
        <Outlet />
      </main>
    </div>
  );
}
