import { ChevronRight, KeyRound, LayoutDashboard, LogOut, Mail, ShoppingBag, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionTitle } from '../components/ui';
import { useDb, useUser } from '../hooks/useDb';
import { authService } from '../services/AuthService';
import { balanceOf } from '../services/WalletService';
import { formatDate, taka } from '../utils';

const links = [
  { to: '/orders', label: 'My Orders', Icon: ShoppingBag },
  { to: '/add-money', label: 'Wallet / Add Money', Icon: Wallet },
  { to: '/codes', label: 'My Codes', Icon: KeyRound },
  { to: '/contact', label: 'Contact Us', Icon: Mail },
  { to: '/admin', label: 'Admin Dashboard (DEMO ADMIN)', Icon: LayoutDashboard },
];

export function AccountPage() {
  const db = useDb();
  const user = useUser();
  return (
    <>
      <SectionTitle plain="My" accent="Account" />
      {user ? (
        <div className="card flex items-center gap-3 p-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-dark text-2xl font-bold text-white">{user.name[0]?.toUpperCase()}</span>
          <div className="min-w-0">
            <p className="font-bold">{user.name}</p>
            <p className="break-all text-sm text-muted">{user.email}</p>
            <p className="text-xs text-muted">{user.provider === 'demo' ? 'ডেমো অ্যাকাউন্ট' : 'ইমেইল অ্যাকাউন্ট (ডেমো)'} · {formatDate(user.createdAt)}</p>
            <p className="text-sm font-semibold text-brand-dark">ডেমো ব্যালেন্স: {taka(balanceOf(db, user.id))}</p>
          </div>
        </div>
      ) : (
        <div className="card p-4 text-center"><p className="mb-2 text-muted">আপনি লগইন করেননি।</p><Link to="/login" state={{ from: '/account' }} className="btn-primary">Login</Link></div>
      )}
      <div className="card mt-3 divide-y divide-line">
        {links.map(({ to, label, Icon }) => (
          <Link key={to} to={to} className="flex items-center gap-3 p-3.5"><Icon size={20} className="text-brand" /><span className="flex-1 font-medium">{label}</span><ChevronRight size={18} /></Link>
        ))}
      </div>
      {user && <button className="btn-outline mt-3 w-full text-red-600" onClick={() => authService.logout()}><LogOut size={18} /> Logout</button>}
    </>
  );
}
