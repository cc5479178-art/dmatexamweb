import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';

export default function RegisterPage() {
  return (
    <div className="container-site max-w-xl py-16">
      <PageHeader title="Create an account" intro="Real student registration arrives with production authentication." />
      <p className="mt-4 rounded-control bg-sky p-4 text-sm leading-relaxed">
        This build currently offers demo logins for preview only. To explore the student dashboard now, use the
        demo student account on the login page. No real account is created here.
      </p>
      <Link to="/login" className="btn-primary mt-6">Go to demo login</Link>
    </div>
  );
}
