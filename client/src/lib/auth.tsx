import { createContext, useContext, useState, type ReactNode } from 'react';

export interface DemoUser {
  email: string;
  name: string;
  role: 'student' | 'admin';
}

/** Demo accounts only. No real authentication, no real accounts are created. */
export const DEMO_ACCOUNTS = [
  { email: 'student@demo.in', password: 'demo1234', name: 'Demo Student', role: 'student' as const },
  { email: 'admin@demo.in', password: 'admin123', name: 'Demo Admin', role: 'admin' as const },
];

interface AuthContextValue {
  user: DemoUser | null;
  login: (email: string, password: string) => { ok: boolean; error?: string; user?: DemoUser };
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = 'dmat-demo-user';

function readStoredUser(): DemoUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as DemoUser) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(readStoredUser);

  function login(email: string, password: string) {
    const account = DEMO_ACCOUNTS.find(
      (a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password,
    );
    if (!account) {
      return { ok: false, error: 'Those demo credentials do not match. Use one of the demo accounts below.' };
    }
    const demoUser: DemoUser = { email: account.email, name: account.name, role: account.role };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoUser));
    setUser(demoUser);
    return { ok: true, user: demoUser };
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
