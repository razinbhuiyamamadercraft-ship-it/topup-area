import { useState } from 'react';
import { OrderDetails } from '../components/OrderDetails';
import { Badge, Empty, Modal } from '../components/ui';
import { useDb } from '../hooks/useDb';
import { orderService } from '../services/OrderService';
import type { DeliveryStatus } from '../types';
import { deliveryLabel, formatDate, payLabel, taka } from '../utils';

export function AdminOrders() {
  const { orders } = useDb();
  const [q, setQ] = useState('');
  const [game, setGame] = useState('');
  const [pay, setPay] = useState('');
  const [delivery, setDelivery] = useState('');
  const [openId, setOpenId] = useState('');
  const [error, setError] = useState('');
  const term = q.trim().toLowerCase();
  const shown = orders.filter((o) =>
    (!term || [o.id, o.playerId, o.phone].some((v) => v.toLowerCase().includes(term))) &&
    (!game || o.game === game) && (!pay || o.paymentStatus === pay) && (!delivery || o.deliveryStatus === delivery));
  const open = orders.find((o) => o.id === openId);

  function change(status: DeliveryStatus) {
    try {
      orderService.setDelivery(openId, status);
      setError('');
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <>
      <input className="input" placeholder="Order ID / Player ID / ফোন দিয়ে খুঁজুন" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="mt-2 grid grid-cols-3 gap-2">
        <select aria-label="গেম ফিল্টার" className="input px-1 text-sm" value={game} onChange={(e) => setGame(e.target.value)}>
          <option value="">সব গেম</option><option value="freefire">Free Fire</option><option value="roblox">Roblox</option>
        </select>
        <select aria-label="পেমেন্ট ফিল্টার" className="input px-1 text-sm" value={pay} onChange={(e) => setPay(e.target.value)}>
          <option value="">সব পেমেন্ট</option>{Object.entries(payLabel).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select aria-label="ডেলিভারি ফিল্টার" className="input px-1 text-sm" value={delivery} onChange={(e) => setDelivery(e.target.value)}>
          <option value="">সব ডেলিভারি</option>{Object.entries(deliveryLabel).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      <p className="my-2 text-xs text-muted">{shown.length} টি অর্ডার</p>
      <div className="space-y-2">
        {shown.length === 0 && <Empty text="কোনো অর্ডার পাওয়া যায়নি।" />}
        {shown.map((o) => (
          <button key={o.id} className="card block w-full cursor-pointer p-3 text-left" onClick={() => { setOpenId(o.id); setError(''); }}>
            <p className="break-all text-xs text-muted">{o.id} · {formatDate(o.createdAt)}</p>
            <p className="flex justify-between gap-2 font-semibold"><span>{o.packageLabel}</span><span>{taka(o.amount)}</span></p>
            <p className="mt-1 flex flex-wrap gap-2"><Badge status={o.paymentStatus} label={`পেমেন্ট: ${payLabel[o.paymentStatus]}`} /><Badge status={o.deliveryStatus} label={`ডেলিভারি: ${deliveryLabel[o.deliveryStatus]}`} /></p>
          </button>
        ))}
      </div>
      {open && (
        <Modal title="অর্ডার বিস্তারিত" onClose={() => setOpenId('')}>
          <OrderDetails o={open} />
          <p className="label mt-3">ডেমো ডেলিভারি স্ট্যাটাস বদলান</p>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(deliveryLabel) as DeliveryStatus[]).map((s) => (
              <button key={s} className={`btn border text-sm ${open.deliveryStatus === s ? 'border-brand bg-green-50' : 'border-line'}`} onClick={() => change(s)}>{deliveryLabel[s]}</button>
            ))}
          </div>
          {error && <p className="err" role="alert">{error}</p>}
        </Modal>
      )}
    </>
  );
}
