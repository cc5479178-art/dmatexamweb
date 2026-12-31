import { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { useAuth, DEMO_ACCOUNTS } from '../lib/auth';

export default function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (user) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = login(email, password);
    if (result.ok && result.user) {
      navigate(result.user.role === 'admin' ? '/admin' : '/dashboard');
    } else {
      setError(result.error ?? 'Login failed.');
    }
  }

  function fillDemo(role: 'student' | 'admin') {
    const account = DEMO_ACCOUNTS.find((a) => a.role === role)!;
    setEmail(account.email);
    setPassword(account.password);
    setError(null);
  }

  return (
    <div className="container-site max-w-md py-16">
      <h1 className="font-heading text-3xl font-bold">Log in</h1>
      <p className="mt-2 rounded-control bg-sky p-3 text-sm">
        <strong>Demo mode:</strong> this is a mock login for previewing the student dashboard. No real
        account is created and no data leaves your browser.
      </p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="login-email" className="label">Email</label>
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            autoComplete="username"
          />
        </div>
        <div>
          <label htmlFor="login-password" className="label">Password</label>
          <input
            id="login-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
            autoComplete="current-password"
          />
        </div>
        {error && (
          <p className="rounded-control bg-mist p-3 text-sm font-bold text-signal" role="alert">{error}</p>
        )}
        <button type="submit" className="btn-primary w-full">Log in</button>
      </form>
      <div className="mt-6 rounded-panel border border-line p-4">
        <p className="text-sm font-bold">Try a demo account</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => fillDemo('student')} className="btn-secondary !min-h-10 !px-4 !text-sm">
            Student: student@demo.in / demo1234
          </button>
          <button onClick={() => fillDemo('admin')} className="btn-secondary !min-h-10 !px-4 !text-sm">
            Admin: admin@demo.in / admin123
          </button>
        </div>
      </div>
      <p className="mt-6 text-sm text-ink-soft">
        Just exploring? <Link to="/" className="link">Back to home</Link>
      </p>
    </div>
  );
}
