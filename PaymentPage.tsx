import { TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { Row } from '../components/ui';
import { useDb, useUser } from '../hooks/useDb';
import { orderService } from '../services/OrderService';
import { methodLabel, taka } from '../utils';

export function PaymentPage() {
  const { id } = useParams();
  const db = useDb();
  const user = useUser();
  const navigate = useNavigate();
  const [ref, setRef] = useState('');
  const [error, setError] = useState('');
  const order = db.orders.find((o) => o.id === id && o.customerId === user?.id);

  if (!order) return <Navigate to="/orders" replace />;
  if (order.paymentStatus !== 'pending') return <Navigate to={`/orders/${order.id}`} replace />;

  function simulate(result: 'success' | 'failure') {
    try {
      orderService.pay(order!.id, ref, result);
      navigate(`/orders/${order!.id}`, { replace: true });
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <div className="card mt-3 p-4">
      <h1 className="text-xl font-bold">{methodLabel[order.paymentMethod]} পেমেন্ট</h1>
      <p className="my-3 flex gap-2 rounded-lg bg-amber-100 p-3 text-sm font-semibold text-amber-900">
        <TriangleAlert className="shrink-0" size={20} /> {db.settings.paymentInstructions}
      </p>
      <Row k="Order ID" v={order.id} />
      <Row k="ডেমো প্রাপক" v={order.paymentMethod === 'nagad' ? db.settings.nagadNumber : db.settings.bkashNumber} />
      <Row k="পরিমাণ" v={taka(order.amount)} />
      <label className="label mt-4" htmlFor="trx">ডেমো ট্রানজেকশন রেফারেন্স</label>
      <input id="trx" className="input uppercase" placeholder="DEMO12345" value={ref} onChange={(e) => { setRef(e.target.value); setError(''); }} />
      {error && <p className="err" role="alert">{error}</p>}
      <button className="btn-primary mt-4 w-full" onClick={() => simulate('success')}>Simulate Successful Payment</button>
      <button className="btn-danger mt-2 w-full" onClick={() => simulate('failure')}>Simulate Failed Payment</button>
      <p className="mt-3 text-xs text-muted">কোনো আসল bKash/Nagad যাচাই হয় না। এটি শুধু ফলাফল সিমুলেট করে।</p>
    </div>
  );
}
