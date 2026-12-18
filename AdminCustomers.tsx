import { useState } from 'react';
import { Empty, Modal, Row } from '../components/ui';
import { useDb } from '../hooks/useDb';
import { balanceOf } from '../services/WalletService';
import { deliveryLabel, formatDate, payLabel, taka } from '../utils';

export function AdminCustomers() {
  const db = useDb();
  const [openId, setOpenId] = useState('');
  const open = db.users.find((u) => u.id === openId);
  const ordersOf = (id: string) => db.orders.filter((o) => o.customerId === id);
  return (
    <div className="space-y-2">
      {db.users.length === 0 && <Empty text="এখনো কোনো ডেমো ইউজার নেই।" />}
      {db.users.map((u) => (
        <button key={u.id} className="card block w-full cursor-pointer p-3 text-left" onClick={() => setOpenId(u.id)}>
          <b>{u.name}</b><p className="break-all text-xs text-muted">{u.email} · {ordersOf(u.id).length} অর্ডার · ব্যালেন্স {taka(balanceOf(db, u.id))}</p>
        </button>
      ))}
      {open && (
        <Modal title={open.name} onClose={() => setOpenId('')}>
          <Row k="ID" v={open.id} /><Row k="ইমেইল" v={open.email} /><Row k="যোগ দিয়েছেন" v={formatDate(open.createdAt)} />
          <h4 className="mb-1 mt-3 font-bold">অর্ডার হিস্টোরি</h4>
          {ordersOf(open.id).length === 0 && <p className="text-muted">কোনো অর্ডার নেই।</p>}
          {ordersOf(open.id).map((o) => (
            <div key={o.id} className="border-b border-line py-2 text-sm">
              <p className="break-all text-xs text-muted">{o.id}</p>
              <p>{o.packageLabel} · {taka(o.amount)}</p>
              <p className="text-xs">{payLabel[o.paymentStatus]} / {deliveryLabel[o.deliveryStatus]}</p>
            </div>
          ))}
        </Modal>
      )}
    </div>
  );
}
