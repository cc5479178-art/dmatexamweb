import { Link, Navigate } from 'react-router-dom';
import { ShieldX } from 'lucide-react';
import { useAuth } from '../lib/auth';

export function Forbidden() {
  return (
    <div className="container-site flex flex-col items-center py-24 text-center">
      <ShieldX size={40} strokeWidth={1.5} className="text-signal" aria-hidden="true" />
      <h1 className="mt-4 font-heading text-3xl font-bold">Permission denied</h1>
      <p className="mt-2 max-w-md text-ink-soft">
        This area is restricted to academy administrators. Your demo account does not have admin access.
      </p>
      <Link to="/dashboard" className="btn-primary mt-6">Go to my dashboard</Link>
    </div>
  );
}

export default function Admin() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'admin') return <Forbidden />;

  const kpis = [
    { label: 'Published courses', value: '0' },
    { label: 'Pending content review', value: '0' },
    { label: 'Students', value: '0 · demo only' },
    { label: 'Verified paid orders', value: '₹0' },
    { label: 'Active campaigns', value: '0 · NEWYEAR2027 is draft/off' },
    { label: 'Enquiries', value: 'Not connected' },
    { label: 'Test attempts', value: '0' },
  ];

  return (
    <div className="p-6 lg:p-8">
      <h1 className="font-heading text-3xl font-bold">Academy Administration</h1>
      <p className="mt-2 max-w-2xl text-sm text-ink-soft">
        Signed in as {user.email} (demo admin). This workspace shows real states only: zero counts and “Not
        connected” where no live database or payment provider is configured. No sample metrics are invented here.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-panel border border-line bg-paper p-5">
            <p className="font-mono text-2xl font-bold tabular-nums text-navy">{k.value}</p>
            <p className="mt-1 text-sm text-ink-soft">{k.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-panel border border-line bg-mist p-5 text-sm leading-relaxed">
        <p className="font-bold">Admin CMS modules are being built next</p>
        <p className="mt-1 text-ink-soft">
          Courses, videos, papers, question bank, mock builder, packages, campaigns, students, orders, enquiries,
          exam updates, site content, settings and audit log will appear here as they are implemented and connected
          to persistent storage. Nothing is published from this demo shell.
        </p>
      </div>
    </div>
  );
}
