import { Headset, Home, KeyRound, MessageCircle, Plus, ShoppingBag, User, Wallet } from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { useDb, useUser } from '../hooks/useDb';
import { balanceOf } from '../services/WalletService';
import { taka } from '../utils';

const nav = [
  { to: '/', label: 'Home', Icon: Home },
  { to: '/orders', label: 'My Orders', Icon: ShoppingBag },
  { to: '/add-money', label: 'Add Money', Icon: Plus },
  { to: '/codes', label: 'My Codes', Icon: KeyRound },
  { to: '/account', label: 'My Account', Icon: User },
];

export function CustomerLayout() {
  const db = useDb();
  const user = useUser();
  const { whatsapp } = db.settings;
  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-30 border-b border-line bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-2 px-3">
          <Link to="/" aria-label={db.settings.storeName}>
            {db.settings.storeName === 'TopUp ARea' ? <Logo /> : <span className="text-xl font-bold">{db.settings.storeName}</span>}
          </Link>
          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/add-money" className="flex items-center gap-1 rounded-full bg-brand px-3 py-2 text-sm font-bold text-white" aria-label="ডেমো ওয়ালেট ব্যালেন্স">
                <Wallet size={16} />{taka(balanceOf(db, user.id))}<span className="text-[9px] opacity-80">DEMO</span>
              </Link>
              <Link to="/account" aria-label="প্রোফাইল" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-dark text-lg font-bold text-white ring-2 ring-brand/30">
                {user.name[0]?.toUpperCase()}
              </Link>
            </div>
          ) : (
            <Link to="/login" className="btn-primary">Login</Link>
          )}
        </div>
      </header>
      <div className="bg-amber-100 px-3 py-1 text-center text-xs font-semibold text-amber-900">
        ডেমো অ্যাপ — কোনো আসল টাকা লেনদেন বা গেম ডেলিভারি হয় না
      </div>

      <main className="mx-auto max-w-3xl px-3 pt-1"><Outlet /></main>

      <div className="fixed bottom-24 right-3 z-20 flex flex-col gap-2">
        {whatsapp ? (
          <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp সাপোর্ট" className="grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-lg"><MessageCircle /></a>
        ) : (
          <Link to="/contact" aria-label="WhatsApp সাপোর্ট" className="grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-lg"><MessageCircle /></Link>
        )}
        <Link to="/contact" aria-label="কাস্টমার সাপোর্ট" className="grid h-12 w-12 place-items-center rounded-full bg-brand text-white shadow-lg ring-4 ring-brand/25"><Headset /></Link>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 rounded-t-2xl border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="mx-auto grid h-16 max-w-3xl grid-cols-5">
          {nav.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `flex flex-col items-center justify-end gap-1 pb-2 text-[11px] font-semibold ${isActive ? 'text-brand' : 'text-muted'}`}>
              {to === '/add-money' ? (
                <span className="-mt-7 grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-brand text-white shadow-lg"><Icon size={28} /></span>
              ) : <Icon size={22} />}
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
