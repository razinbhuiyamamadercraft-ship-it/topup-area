import { useEffect, type ReactNode } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import { App as NativeApp } from '@capacitor/app';
import { AdminCustomers } from './admin/AdminCustomers';
import { AdminLayout } from './admin/AdminLayout';
import { AdminOrders } from './admin/AdminOrders';
import { AdminNotice, AdminSettings } from './admin/AdminSettings';
import { AdminBanners, AdminCoupons, AdminPackages, AdminReviews } from './admin/Managers';
import { Overview } from './admin/Overview';
import { RequireLogin } from './components/RequireLogin';
import { Empty } from './components/ui';
import { CustomerLayout } from './layouts/CustomerLayout';
import { AccountPage } from './pages/AccountPage';
import { AddMoneyPage } from './pages/AddMoneyPage';
import { CodesPage } from './pages/CodesPage';
import { FreeFirePage } from './pages/FreeFirePage';
import { HomePage } from './pages/HomePage';
import { AboutPage, ContactPage, PrivacyPage, RobloxPage, TermsPage, TournamentPage } from './pages/InfoPages';
import { LoginPage } from './pages/LoginPage';
import { OrderDetailPage } from './pages/OrderDetailPage';
import { OrdersPage } from './pages/OrdersPage';
import { PaymentPage } from './pages/PaymentPage';

/** পেজ বদলালে উপরে স্ক্রল + Android back button */
function AppBehaviour() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    const handle = NativeApp.addListener('backButton', () => {
      if (window.location.pathname === '/') NativeApp.exitApp();
      else navigate(-1);
    });
    return () => { handle.then((h) => h.remove()); };
  }, [navigate]);
  return null;
}

const guard = (page: ReactNode) => <RequireLogin>{page}</RequireLogin>;

export default function App() {
  return (
    <BrowserRouter>
      <AppBehaviour />
      <Routes>
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/free-fire" element={<FreeFirePage />} />
          <Route path="/roblox" element={<RobloxPage />} />
          <Route path="/tournament" element={<TournamentPage />} />
          <Route path="/pay/:id" element={guard(<PaymentPage />)} />
          <Route path="/orders" element={guard(<OrdersPage />)} />
          <Route path="/orders/:id" element={guard(<OrderDetailPage />)} />
          <Route path="/add-money" element={guard(<AddMoneyPage />)} />
          <Route path="/codes" element={<CodesPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<div className="mt-6"><Empty text="পেজটি পাওয়া যায়নি।" to="/" action="Home" /></div>} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Overview />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="packages" element={<AdminPackages />} />
          <Route path="banners" element={<AdminBanners />} />
          <Route path="notice" element={<AdminNotice />} />
          <Route path="coupons" element={<AdminCoupons />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="reviews" element={<AdminReviews />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
