import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { LogoMark } from '../components/Logo';

const tabs = [
  ['', 'Overview'], ['orders', 'Orders'], ['packages', 'Packages'], ['banners', 'Banners'], ['notice', 'Notice'],
  ['coupons', 'Coupons'], ['customers', 'Customers'], ['reviews', 'Reviews'], ['settings', 'Settings'],
];

export function AdminLayout() {
  return (
    <div className="min-h-screen pb-10">
      <header className="sticky top-0 z-30 border-b border-line bg-white pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex max-w-3xl items-center gap-2 px-3 py-2">
          <LogoMark size={30} />
          <b className="flex-1">DEMO ADMIN</b>
          <Link to="/" className="btn-outline"><ArrowLeft size={16} /> স্টোর</Link>
        </div>
        <nav className="mx-auto grid max-w-3xl grid-cols-3 gap-1 px-2 pb-2 sm:grid-cols-5">
          {tabs.map(([to, label]) => (
            <NavLink key={label} end to={`/admin${to ? `/${to}` : ''}`} className={({ isActive }) => `rounded-lg py-1.5 text-center text-xs font-semibold ${isActive ? 'bg-brand text-white' : 'bg-page text-muted'}`}>{label}</NavLink>
          ))}
        </nav>
      </header>
      <p className="flex items-start gap-2 bg-red-50 px-3 py-2 text-xs text-red-700">
        <ShieldAlert size={16} className="shrink-0" /> এই অ্যাডমিন সুরক্ষিত নয় — যে কেউ খুলতে পারে। পরিবর্তন শুধু এই ডিভাইসে কার্যকর। Production-এ server-side role-based login বাধ্যতামূলক।
      </p>
      <main className="mx-auto max-w-3xl p-3"><Outlet /></main>
    </div>
  );
}
