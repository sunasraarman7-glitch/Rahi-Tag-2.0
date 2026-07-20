import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { CookieConsent } from './components/CookieConsent';
import { ToastContainer } from './components/ToastContainer';
import { FloatingContact } from './components/FloatingContact';
import { BackToTop } from './components/BackToTop';
import { analytics } from './firebase';
import { logEvent } from 'firebase/analytics';

// Pages
import { Home } from './pages/Home';
import { OrderNow } from './pages/OrderNow';
import { Login } from './pages/Login';
import { Support } from './pages/Support';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';
import { RefundPolicy } from './pages/RefundPolicy';
import { NotFound } from './pages/NotFound';
import { Maintenance } from './pages/Maintenance';
import { ScanPortal } from './pages/ScanPortal';
import { useAppStore } from './store/useAppStore';
import { useAuthStore } from './store/useAuthStore';

// Client Portal Pages
import { PortalLayout } from './pages/portal/PortalLayout';
import { Onboarding } from './pages/portal/Onboarding';
import { Dashboard } from './pages/portal/Dashboard';
import { Vehicles } from './pages/portal/Vehicles';
import { Stickers } from './pages/portal/Stickers';
import { Orders } from './pages/portal/Orders';
import { EmergencyContacts } from './pages/portal/EmergencyContacts';
import { Notifications } from './pages/portal/Notifications';
import { Referral } from './pages/portal/Referral';
import { Support as PortalSupport } from './pages/portal/Support';
import { Billing } from './pages/portal/Billing';
import { Profile } from './pages/portal/Profile';
import { Settings } from './pages/portal/Settings';
import { Security } from './pages/portal/Security';

// Admin Pages
import { AdminLayout } from './pages/admin/AdminLayout';
import { DashboardOverview } from './pages/admin/DashboardOverview';
import { AnalyticsCenter } from './pages/admin/AnalyticsCenter';
import { CustomerManager } from './pages/admin/CustomerManager';
import { VehicleManager } from './pages/admin/VehicleManager';
import { StickerManager } from './pages/admin/StickerManager';
import { OrderManager } from './pages/admin/OrderManager';
import { PricingCMS } from './pages/admin/PricingCMS';
import { SupportCenter } from './pages/admin/SupportCenter';
import { SettingsAudit } from './pages/admin/SettingsAudit';

const queryClient = new QueryClient();

// Scroll & Hash Link Helper
const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Small timeout to allow element rendering
      const timeoutId = setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timeoutId);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as any });
    }
  }, [pathname, hash]);

  return null;
};

// Main layout to conditionally render global header/footer based on page
const AppContent: React.FC = () => {
  const { theme } = useAppStore();
  const { initAuthListener } = useAuthStore();
  const location = useLocation();

  // Initialize Firebase Auth listener on mount
  useEffect(() => {
    const unsubscribe = initAuthListener();
    return () => unsubscribe();
  }, [initAuthListener]);

  // Initialize theme class
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Trigger Firebase Analytics page view log
  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'page_view', {
        page_path: location.pathname,
        page_location: window.location.href,
        page_title: document.title
      });
    }
  }, [location]);

  // Pages that don't need the header and footer (e.g. 404, maintenance, client portal, admin)
  const isPortalPage = location.pathname.startsWith('/portal');
  const isScanPage = location.pathname.startsWith('/scan');
  const isAdminPage = location.pathname.startsWith('/admin');
  const isMinimalPage = ['/maintenance', '/404'].includes(location.pathname) || isPortalPage || isScanPage || isAdminPage;

  return (
    <div className="min-h-screen bg-zinc-950 dark:bg-zinc-950 light:bg-slate-50 transition-colors duration-300 relative flex flex-col justify-between">
      {/* SEO Metadata */}
      <Helmet>
        <title>Rahi Tag v2.0 — Smart QR Vehicle Security & Emergency Support</title>
        <meta name="description" content="Protect your vehicle and safeguard your personal details with reflective QR stickers. Enable anonymized call routing and sync medical profile cards for emergency assistance." />
      </Helmet>

      {/* Global Elements */}
      <LoadingScreen />
      <ToastContainer />
      <ScrollToTop />
      
      {!isMinimalPage && <Navbar />}

      {/* Main Content */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/order" element={<OrderNow />} />
          <Route path="/login" element={<Login />} />
          <Route path="/support" element={<Support />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/refund" element={<RefundPolicy />} />
          <Route path="/maintenance" element={<Maintenance />} />
          <Route path="/scan/:stickerId" element={<ScanPortal />} />
          
          {/* Client Portal Routing */}
          <Route path="/portal" element={<PortalLayout />}>
            <Route path="onboarding" element={<Onboarding />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="vehicles" element={<Vehicles />} />
            <Route path="stickers" element={<Stickers />} />
            <Route path="orders" element={<Orders />} />
            <Route path="contacts" element={<EmergencyContacts />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="referral" element={<Referral />} />
            <Route path="support" element={<PortalSupport />} />
            <Route path="billing" element={<Billing />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="security" element={<Security />} />
          </Route>

          {/* Admin Routing */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="analytics" element={<AnalyticsCenter />} />
            <Route path="customers" element={<CustomerManager />} />
            <Route path="vehicles" element={<VehicleManager />} />
            <Route path="stickers" element={<StickerManager />} />
            <Route path="orders" element={<OrderManager />} />
            <Route path="pricing" element={<PricingCMS />} />
            <Route path="support" element={<SupportCenter />} />
            <Route path="settings" element={<SettingsAudit />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!isMinimalPage && <Footer />}

      {!isMinimalPage && (
        <>
          <CookieConsent />
          <FloatingContact />
          <BackToTop />
        </>
      )}
    </div>
  );
};

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
