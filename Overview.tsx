import { useDb } from '../hooks/useDb';
import { taka } from '../utils';

export function Overview() {
  const { orders, users } = useDb();
  const paid = orders.filter((o) => o.paymentStatus === 'successful' && o.deliveryStatus !== 'failed');
  const stats: [string, string | number][] = [
    ['Total demo orders', orders.length],
    ['Successful demo orders', paid.length],
    ['Pending orders', orders.filter((o) => o.paymentStatus !== 'failed' && ['pending', 'processing'].includes(o.deliveryStatus)).length],
    ['Failed orders', orders.filter((o) => o.paymentStatus === 'failed' || o.deliveryStatus === 'failed').length],
    ['Demo revenue', taka(paid.reduce((s, o) => s + o.amount, 0))],
    ['Registered demo users', users.length],
  ];
  return (
    <div className="grid grid-cols-2 gap-3">
      {stats.map(([k, v]) => (
        <div key={k} className="card p-4"><p className="text-xs text-muted">{k}</p><p className="text-2xl font-bold text-brand-dark">{v}</p></div>
      ))}
    </div>
  );
}
