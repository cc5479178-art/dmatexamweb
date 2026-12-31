import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import Home from './pages/Home';
import Exam from './pages/Exam';
import Diagnostic from './pages/Diagnostic';
import StubPage from './pages/StubPage';
import NotFound from './pages/NotFound';

const STUB_ROUTES = [
  '/about',
  '/syllabus',
  '/eligibility',
  '/courses',
  '/papers',
  '/mock-tests',
  '/resources',
  '/videos',
  '/study-plan',
  '/blog',
  '/faq',
  '/contact',
  '/login',
  '/register',
  '/privacy',
  '/terms',
  '/refund-policy',
  '/image-credits',
  '/cart',
  '/checkout',
];

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="exam" element={<Exam />} />
        <Route path="practice" element={<Diagnostic />} />
        {STUB_ROUTES.map((path) => (
          <Route key={path} path={path.slice(1)} element={<StubPage />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
