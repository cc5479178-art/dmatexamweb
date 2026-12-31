import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { AdminLayout } from './components/layout/AdminLayout';
import Home from './pages/Home';
import ExamGuide from './pages/ExamGuide';
import PracticePage from './pages/PracticePage';
import MockTestsPage from './pages/MockTestsPage';
import VideosPage from './pages/VideosPage';
import PackagesPage from './pages/PackagesPage';
import PackageDetail from './pages/PackageDetail';
import TipsPage from './pages/TipsPage';
import StudyPlanPage from './pages/StudyPlanPage';
import DatesPage from './pages/DatesPage';
import EligibilityPage from './pages/EligibilityPage';
import PreviousYearPapers from './pages/PreviousYearPapers';
import ContactPage from './pages/ContactPage';
import CreditsPage from './pages/CreditsPage';
import LegalPage from './pages/LegalPage';
import RegisterPage from './pages/RegisterPage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import ExamPlayer from './pages/ExamPlayer';
import ResultPage from './pages/ResultPage';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      {/* Admin uses its own shell, without the public header and footer. */}
      <Route element={<AdminLayout />}>
        <Route path="admin" element={<Admin />} />
      </Route>
      {/* The exam player is distraction-free, without the public header and footer. */}
      <Route path="exam/:attemptId" element={<ExamPlayer />} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="dmat-exam" element={<ExamGuide />} />
        <Route path="practice" element={<PracticePage />} />
        <Route path="mock-tests" element={<MockTestsPage />} />
        <Route path="videos" element={<VideosPage />} />
        <Route path="packages" element={<PackagesPage />} />
        <Route path="packages/:slug" element={<PackageDetail />} />
        <Route path="tips" element={<TipsPage />} />
        <Route path="study-plan" element={<StudyPlanPage />} />
        <Route path="dates" element={<DatesPage />} />
        <Route path="do-i-need-dmat" element={<EligibilityPage />} />
        <Route path="previous-year-papers" element={<PreviousYearPapers />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="credits" element={<CreditsPage />} />
        <Route path="privacy" element={<LegalPage doc="privacy" />} />
        <Route path="terms" element={<LegalPage doc="terms" />} />
        <Route path="refunds" element={<LegalPage doc="refunds" />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="login" element={<Login />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="results/:attemptId" element={<ResultPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
