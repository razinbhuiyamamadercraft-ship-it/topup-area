import { Check, Info, ReceiptText, RefreshCw, Wallet } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Art } from '../assets/Art';
import { Modal, Row, StepCard } from '../components/ui';
import { useDb, useUser } from '../hooks/useDb';
import { couponService } from '../services/CouponService';
import { orderService } from '../services/OrderService';
import { reload } from '../services/store';
import { balanceOf } from '../services/WalletService';
import type { PaymentMethod } from '../types';
import { isBdPhone, isPlayerId, methodLabel, taka, uid } from '../utils';

const DRAFT = 'topup-area-draft';

interface Draft { packageId: string; playerId: string; playerName: string; phone: string; method: PaymentMethod; coupon: string; key: string }

function loadDraft(): Draft {
  const empty: Draft = { packageId: '', playerId: '', playerName: '', phone: '', method: 'bkash', coupon: '', key: uid('CHK') };
  try {
    return { ...empty, ...JSON.parse(sessionStorage.getItem(DRAFT) ?? '{}') };
  } catch {
    return empty;
  }
}

export function FreeFirePage() {
  const db = useDb();
  const user = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const [draft, setDraft] = useState<Draft>(() => {
    const d = loadDraft();
    const wanted = params.get('pack');
    return wanted ? { ...d, packageId: wanted, key: uid('CHK') } : d;
  });
  const [couponInput, setCouponInput] = useState(draft.coupon);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);

  // কিছু বদলালে নতুন checkout key — একই checkout থেকে ডুপ্লিকেট অর্ডার হবে না
  function update(patch: Partial<Draft>) {
    const next = { ...draft, ...patch, key: uid('CHK') };
    setDraft(next);
    setErrors({});
    sessionStorage.setItem(DRAFT, JSON.stringify(next));
  }

  const packs = db.packages.filter((p) => p.game === 'freefire' && p.enabled);
  const pack = packs.find((p) => p.id === draft.packageId);
  let discount = 0;
  let couponError = '';
  if (draft.coupon && pack) {
    try {
      discount = couponService.validate(draft.coupon, pack.price, user?.id ?? null).discount;
    } catch (e) {
      couponError = (e as Error).message;
    }
  }
  const total = pack ? pack.price - discount : 0;
  const balance = user ? balanceOf(db, user.id) : 0;

  function review() {
    const next: Record<string, string> = {};
    if (!pack) next.pack = 'একটি প্যাকেজ বাছাই করুন।';
    if (!isPlayerId(draft.playerId)) next.playerId = 'Player ID ৬-১৪ সংখ্যার হতে হবে।';
    if (!isBdPhone(draft.phone)) next.phone = '১১ সংখ্যার মোবাইল নম্বর দিন (01XXXXXXXXX)।';
    if (couponError) next.coupon = couponError;
    if (user && pack && draft.method === 'wallet' && balance < total) next.form = `ডেমো ব্যালেন্স কম। আরও ${taka(total - balance)} যোগ করুন।`;
    const first = Object.values(next)[0];
    if (first) {
      setErrors({ ...next, form: next.form ?? first });
      return;
    }
    sessionStorage.setItem(DRAFT, JSON.stringify(draft));
    if (!user) navigate('/login', { state: { from: location.pathname } });
    else setConfirm(true);
  }

  function placeOrder() {
    if (busy || !pack) return;
    setBusy(true);
    try {
      const order = orderService.create({
        idempotencyKey: draft.key, packageId: pack.id, playerId: draft.playerId, playerName: draft.playerName,
        phone: draft.phone, paymentMethod: draft.method, couponCode: draft.coupon, expectedAmount: total,
      });
      sessionStorage.removeItem(DRAFT);
      navigate(order.paymentStatus === 'pending' ? `/pay/${order.id}` : `/orders/${order.id}`);
    } catch (e) {
      setErrors({ form: (e as Error).message });
      setConfirm(false);
      setBusy(false);
    }
  }

  const summary = (
    <div className="rounded-lg bg-page p-3">
      <Row k="প্যাকেজ" v={pack?.label ?? '—'} />
      <Row k="Player ID" v={draft.playerId || '—'} />
      <Row k="মোবাইল" v={draft.phone || '—'} />
      <Row k="পেমেন্ট" v={methodLabel[draft.method]} />
      {discount > 0 && <Row k={`কুপন ছাড় (${draft.coupon.toUpperCase()})`} v={`- ${taka(discount)}`} />}
      <Row k="মোট" v={<span className="text-lg text-price">{taka(total)}</span>} />
    </div>
  );

  const tile = (active: boolean) =>
    `relative cursor-pointer overflow-hidden rounded-xl border-2 text-center ${active ? 'border-brand shadow-md' : 'border-line'}`;
  const corner = <span className="absolute left-0 top-0 rounded-br-lg bg-brand p-0.5 text-white"><Check size={14} /></span>;

  return (
    <>
      <div className="card my-3 flex items-center gap-3 p-3">
        <Art kind="diamonds" className="h-16 w-16 rounded-lg" />
        <div>
          <h1 className="text-lg font-bold">Free Fire Top Up</h1>
          <p className="text-xs text-muted">Bangladesh · ডেমো সার্ভিস · নমুনা দাম</p>
        </div>
      </div>

      <StepCard n={1} title="Select Recharge">
        {packs.length === 0 && <p className="text-muted">এখন কোনো প্যাকেজ চালু নেই।</p>}
        <div className="grid grid-cols-2 gap-2" role="radiogroup">
          {packs.map((p) => {
            const active = p.id === draft.packageId;
            return (
              <button key={p.id} role="radio" aria-checked={active} onClick={() => update({ packageId: p.id })}
                className={`flex min-h-14 cursor-pointer items-center gap-2 rounded-lg border-2 px-2 py-2 text-left ${active ? 'border-brand bg-green-50' : 'border-line bg-white'}`}>
                <span className={`h-4 w-4 shrink-0 rounded-full ${active ? 'border-4 border-brand bg-white' : 'bg-slate-300'}`} />
                <span className="min-w-0 flex-1 text-[13px] font-medium leading-tight">{p.label}</span>
                <span className="shrink-0 text-[13px] font-bold text-price">{taka(p.price)}</span>
              </button>
            );
          })}
        </div>
        {errors.pack && <p className="err">{errors.pack}</p>}
      </StepCard>

      <StepCard n={2} title="Account Info">
        <label className="label" htmlFor="pid">Player ID</label>
        <input id="pid" className="input" inputMode="numeric" placeholder="Player ID" value={draft.playerId} onChange={(e) => update({ playerId: e.target.value.replace(/\D/g, '').slice(0, 14) })} />
        {errors.playerId && <p className="err">{errors.playerId}</p>}
        <p className="mt-1 text-xs text-muted">ডেমোতে Player ID যাচাই করা হয় না — নিজে ভালোভাবে মিলিয়ে নিন।</p>
        <label className="label mt-3" htmlFor="pname">Player Name (ঐচ্ছিক)</label>
        <input id="pname" className="input" maxLength={30} placeholder="গেমে আপনার নাম" value={draft.playerName} onChange={(e) => update({ playerName: e.target.value })} />
        <label className="label mt-3" htmlFor="phone">আপনার মোবাইল নম্বর</label>
        <input id="phone" className="input" inputMode="tel" placeholder="01XXXXXXXXX" value={draft.phone} onChange={(e) => update({ phone: e.target.value.replace(/\D/g, '').slice(0, 11) })} />
        {errors.phone && <p className="err">{errors.phone}</p>}
        <p className="mt-3 rounded-lg bg-red-50 p-2 text-xs font-semibold text-red-700">গেম পাসওয়ার্ড, OTP বা রিকভারি কোড কখনো দেবেন না। আমরা এগুলো চাই না।</p>
      </StepCard>

      <StepCard n={3} title="Select one option">
        <div className="grid grid-cols-2 gap-3">
          <button aria-pressed={draft.method === 'wallet'} className={tile(draft.method === 'wallet')} onClick={() => update({ method: 'wallet' })}>
            {draft.method === 'wallet' && corner}
            <span className="grid h-20 place-items-center text-brand"><Wallet size={40} /></span>
            <span className="block bg-slate-200 py-2 text-sm font-semibold">Wallet Pay</span>
          </button>
          <button aria-pressed={draft.method !== 'wallet'} className={tile(draft.method !== 'wallet')} onClick={() => update({ method: draft.method === 'nagad' ? 'nagad' : 'bkash' })}>
            {draft.method !== 'wallet' && corner}
            <span className="flex h-20 flex-col items-center justify-center font-bold"><span><span className="text-pink-600">bKash</span> · <span className="text-orange-600">Nagad</span></span><span className="text-xs text-muted">DEMO</span></span>
            <span className="block bg-slate-200 py-2 text-sm font-semibold">Instant Pay</span>
          </button>
        </div>

        {draft.method === 'wallet' ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
            <Info size={16} /> আপনার ডেমো ব্যালেন্স <b className="text-brand">{taka(balance)}</b>
            <button aria-label="ব্যালেন্স রিফ্রেশ" className="cursor-pointer rounded border border-line p-1" onClick={reload}><RefreshCw size={14} /></button>
            <Link to="/add-money" className="font-semibold text-brand underline">Add Money</Link>
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-2 gap-3">
            {(['bkash', 'nagad'] as const).map((m) => (
              <button key={m} aria-pressed={draft.method === m} onClick={() => update({ method: m })}
                className={`btn border-2 ${draft.method === m ? 'border-brand bg-green-50' : 'border-line bg-white'}`}>{methodLabel[m]}</button>
            ))}
          </div>
        )}

        <label className="label mt-4" htmlFor="coupon">কুপন কোড (ঐচ্ছিক)</label>
        <div className="flex gap-2">
          <input id="coupon" className="input uppercase" placeholder="যেমন WELCOME10" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} />
          <button className="btn-outline shrink-0" onClick={() => update({ coupon: couponInput.trim() })}>Apply</button>
        </div>
        {(couponError || errors.coupon) && <p className="err">{couponError || errors.coupon}</p>}
        {discount > 0 && <p className="mt-1 text-sm font-semibold text-brand-dark">কুপন যুক্ত হয়েছে — {taka(discount)} ছাড়</p>}

        <p className="mb-2 mt-3 flex items-center gap-2 text-sm text-muted"><Info size={16} /> প্রোডাক্ট কিনতে আপনার প্রয়োজন <b className="text-brand">{taka(total)}</b></p>
        {summary}
        {errors.form && <p className="err" role="alert">{errors.form}</p>}
        <button className="btn-primary mt-3 w-full" onClick={review}>Buy Now</button>
      </StepCard>

      <section className="card mb-4">
        <h2 className="flex items-center gap-2 border-b border-line p-3 font-semibold"><ReceiptText className="text-brand" size={20} /> Rules &amp; Conditions</h2>
        <ul className="list-disc space-y-1 p-3 pl-8 text-sm">
          {db.settings.rules.split('\n').filter(Boolean).map((r, i) => <li key={i}>{r}</li>)}
        </ul>
      </section>

      {confirm && (
        <Modal title="অর্ডার নিশ্চিত করুন (ডেমো)" onClose={() => setConfirm(false)}>
          {summary}
          <button className="btn-primary mt-3 w-full" disabled={busy} onClick={placeOrder}>Confirm Order</button>
        </Modal>
      )}
    </>
  );
}
