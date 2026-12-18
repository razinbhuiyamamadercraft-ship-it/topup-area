import { useState } from 'react';
import { Badge, SectionTitle } from '../components/ui';
import { useDb, useUser } from '../hooks/useDb';
import { balanceOf, walletService } from '../services/WalletService';
import { formatDate, methodLabel, taka } from '../utils';

const typeLabel = { add: 'Add Money', purchase: 'কেনাকাটা', refund: 'রিফান্ড' };

export function AddMoneyPage() {
  const db = useDb();
  const user = useUser()!;
  const [method, setMethod] = useState<'bkash' | 'nagad'>('bkash');
  const [amount, setAmount] = useState('');
  const [ref, setRef] = useState('');
  const [msg, setMsg] = useState({ ok: true, text: '' });
  const history = db.walletTxs.filter((t) => t.userId === user.id).slice().reverse();

  function simulate(result: 'success' | 'failure') {
    try {
      const status = walletService.addMoney(user.id, Number(amount), method, ref, result);
      setMsg(status === 'successful'
        ? { ok: true, text: `${taka(Number(amount))} ডেমো ব্যালেন্স যোগ হয়েছে।` }
        : { ok: false, text: 'ডেমো পেমেন্ট ব্যর্থ (সিমুলেশন)। ব্যালেন্স বদলায়নি।' });
      if (status === 'successful') { setAmount(''); setRef(''); }
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    }
  }

  return (
    <>
      <div className="mt-3 rounded-xl bg-gradient-to-br from-brand-dark to-brand p-5 text-center text-white">
        <p className="text-sm">বর্তমান DEMO ব্যালেন্স</p>
        <p className="text-4xl font-bold">{taka(balanceOf(db, user.id))}</p>
        <p className="text-xs opacity-80">এটি আসল টাকা নয়</p>
      </div>

      <div className="card mt-3 p-4">
        <h1 className="text-lg font-bold">Add Money (Demo)</h1>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(['bkash', 'nagad'] as const).map((m) => (
            <button key={m} aria-pressed={method === m} onClick={() => setMethod(m)} className={`btn border-2 ${method === m ? 'border-brand bg-green-50' : 'border-line'}`}>{methodLabel[m]}</button>
          ))}
        </div>
        <p className="mt-2 break-words text-sm">ডেমো প্রাপক: <b>{method === 'bkash' ? db.settings.bkashNumber : db.settings.nagadNumber}</b></p>
        <p className="my-2 rounded-lg bg-amber-100 p-2 text-xs font-semibold text-amber-900">{db.settings.paymentInstructions}</p>
        <label className="label" htmlFor="amt">পরিমাণ (৳)</label>
        <input id="amt" className="input" inputMode="numeric" placeholder="500" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))} />
        <div className="mt-2 grid grid-cols-4 gap-2">
          {[100, 200, 500, 1000].map((v) => <button key={v} className="btn-outline px-1" onClick={() => setAmount(String(v))}>{taka(v)}</button>)}
        </div>
        <label className="label mt-3" htmlFor="ref">ডেমো ট্রানজেকশন রেফারেন্স</label>
        <input id="ref" className="input uppercase" placeholder="DEMO12345" value={ref} onChange={(e) => setRef(e.target.value)} />
        {msg.text && <p role="status" className={`mt-2 text-sm font-semibold ${msg.ok ? 'text-brand-dark' : 'text-red-600'}`}>{msg.text}</p>}
        <button className="btn-primary mt-3 w-full" onClick={() => simulate('success')}>Simulate Successful Payment</button>
        <button className="btn-danger mt-2 w-full" onClick={() => simulate('failure')}>Simulate Failed Payment</button>
      </div>

      <SectionTitle plain="Wallet" accent="History (Demo)" />
      <div className="card divide-y divide-line">
        {history.length === 0 && <p className="p-4 text-center text-muted">এখনো কোনো লেনদেন নেই।</p>}
        {history.map((t) => (
          <div key={t.id} className="flex items-center justify-between gap-2 p-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold">{typeLabel[t.type]} · {methodLabel[t.method]}</p>
              <p className="break-all text-xs text-muted">{t.reference} · {formatDate(t.createdAt)}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-bold">{t.type === 'purchase' ? '-' : '+'}{taka(t.amount)}</p>
              <Badge status={t.status} label={t.status === 'successful' ? 'Successful (Demo)' : 'Failed (Demo)'} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
