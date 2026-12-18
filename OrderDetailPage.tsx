import { RefreshCw } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { OrderDetails } from '../components/OrderDetails';
import { Empty, SectionTitle } from '../components/ui';
import { useDb, useUser } from '../hooks/useDb';
import { reload } from '../services/store';

export function OrderDetailPage() {
  const { id } = useParams();
  const db = useDb();
  const user = useUser();
  const order = db.orders.find((o) => o.id === id && o.customerId === user?.id);
  if (!order) return <div className="mt-4"><Empty text="অর্ডার পাওয়া যায়নি।" to="/orders" action="My Orders" /></div>;
  return (
    <>
      <SectionTitle plain="Order" accent="Details" />
      <div className="card p-4">
        <OrderDetails o={order} />
        <p className="mt-3 rounded-lg bg-amber-100 p-2 text-xs font-semibold text-amber-900">ডেমো অর্ডার — কোনো আসল ডায়মন্ড পাঠানো হবে না।</p>
        {order.paymentStatus === 'pending' && <Link className="btn-primary mt-3 w-full" to={`/pay/${order.id}`}>ডেমো পেমেন্ট সম্পন্ন করুন</Link>}
        <button className="btn-outline mt-2 w-full" onClick={reload}><RefreshCw size={16} /> Refresh status</button>
        <Link className="btn-outline mt-2 w-full" to="/orders">সব অর্ডার</Link>
      </div>
    </>
  );
}
