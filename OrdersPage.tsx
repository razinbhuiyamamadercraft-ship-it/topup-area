import { RefreshCw, Search } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Empty, SectionTitle } from '../components/ui';
import { useDb, useUser } from '../hooks/useDb';
import { reload } from '../services/store';
import { deliveryLabel, formatDate, payLabel, taka } from '../utils';

export function OrdersPage() {
  const db = useDb();
  const user = useUser();
  const [query, setQuery] = useState('');
  const [refreshed, setRefreshed] = useState('');
  const mine = db.orders.filter((o) => o.customerId === user?.id);
  const shown = mine.filter((o) => o.id.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <>
      <SectionTitle plain="My" accent="Orders" />
      <div className="flex gap-2">
        <div className="relative min-w-0 flex-1">
          <Search size={18} className="absolute left-3 top-3 text-muted" />
          <input className="input pl-10" placeholder="Order ID দিয়ে খুঁজুন" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <button className="btn-outline" aria-label="স্ট্যাটাস রিফ্রেশ" onClick={() => { reload(); setRefreshed(new Date().toLocaleTimeString('bn-BD')); }}><RefreshCw size={18} /></button>
      </div>
      {refreshed && <p className="mt-1 text-xs text-muted">সর্বশেষ রিফ্রেশ: {refreshed}</p>}
      <div className="mt-3 space-y-3">
        {shown.length === 0 && <Empty text={mine.length ? 'এই ID-র কোনো অর্ডার নেই।' : 'এখনো কোনো অর্ডার নেই।'} to="/free-fire" action="টপ-আপ করুন" />}
        {shown.map((o) => (
          <Link key={o.id} to={`/orders/${o.id}`} className="card block p-3">
            <p className="break-all text-xs text-muted">{o.id}</p>
            <div className="flex justify-between gap-2 font-bold">
              <span>Free Fire · {o.packageLabel}</span><span className="text-price">{taka(o.amount)}</span>
            </div>
            <p className="text-xs text-muted">{formatDate(o.createdAt)}</p>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              <span>পেমেন্ট: <Badge status={o.paymentStatus} label={payLabel[o.paymentStatus]} /></span>
              <span>ডেলিভারি: <Badge status={o.deliveryStatus} label={deliveryLabel[o.deliveryStatus]} /></span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
