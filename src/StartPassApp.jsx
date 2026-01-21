import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';

// 全ページの読み込み
import LandingPage from './pages/1.startpass-lp';
import LoginPage from './pages/2.startpass-login';
import RegisterPage from './pages/3.startpass-register';
import PasswordResetPage from './pages/4.startpass-password-reset';
import LegalPage from './pages/6.startpass-legal';
import SetupPage from './pages/7.startpass-setup';
import IntegrationsPage from './pages/8.startpass-integrations';
import HealthCheckPage from './pages/9.startpass-health-check';
import DashboardPage from './pages/10.startpass-dashboard';
import CalendarPage from './pages/10.5startpass-calendar';
import NotificationsPage from './pages/11.startpass-notifications';
import FinancialPage from './pages/12.startpass-financial';
import HrPage from './pages/13.startpass-hr';
import BenefitsPage from './pages/18.startpass-benefits';
import BenefitDetailPage from './pages/19.startpass-benefit-detail';
import CompanyProfilePage from './pages/21.startpass-company-profile';
import MembersPage from './pages/22.startpass-members';
import AccountSettingsPage from './pages/24.startpass-account-settings';
import BillingPage from './pages/25.startpass-billing';
import AdminTenantsPage from './pages/28.startpass-admin-tenants';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function StartPassApp() {
  return (
    <Router>
      <ScrollToTop />
      <div className="antialiased text-gray-900 bg-gray-50 min-h-screen font-sans">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/password/reset" element={<PasswordResetPage />} />
          <Route path="/legal/*" element={<LegalPage />} />
          <Route path="/setup" element={<SetupPage />} />
          <Route path="/health-check" element={<HealthCheckPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/financial" element={<FinancialPage />} />
          <Route path="/hr" element={<HrPage />} />
          <Route path="/benefits" element={<BenefitsPage />} />
          <Route path="/benefits/:id" element={<BenefitDetailPage />} />
          <Route path="/settings/integrations" element={<IntegrationsPage />} />
          <Route path="/settings/profile" element={<CompanyProfilePage />} />
          <Route path="/settings/members" element={<MembersPage />} />
          <Route path="/settings/account" element={<AccountSettingsPage />} />
          <Route path="/settings/billing" element={<BillingPage />} />
          <Route path="/admin/tenants" element={<AdminTenantsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}
