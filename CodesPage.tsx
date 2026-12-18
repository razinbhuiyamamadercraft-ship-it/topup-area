import { Copy } from 'lucide-react';
import { useState } from 'react';
import { Badge, Empty, SectionTitle } from '../components/ui';
import { useDb, useUser } from '../hooks/useDb';
import { couponStatus } from '../services/CouponService';
import { copyText, taka } from '../utils';

const statusLabel = { active: 'চালু', disabled: 'বন্ধ', expired: 'মেয়াদ শেষ', used: 'ব্যবহৃত' };

export function CodesPage() {
  const db = useDb();
  const user = useUser();
  const [copied, setCopied] = useState('');
  return (
    <>
      <SectionTitle plain="My" accent="Codes (Demo)" />
      <div className="space-y-3">
        {db.coupons.length === 0 && <Empty text="এখন কোনো কুপন নেই।" />}
        {db.coupons.map((c) => {
          const status = couponStatus(db, c, user?.id ?? null);
          return (
            <div key={c.id} className="card border-dashed p-3">
              <div className="flex items-center justify-between gap-2">
                <b className="break-all text-lg text-brand-dark">{c.code}</b>
                <Badge status={status} label={statusLabel[status]} />
              </div>
              <p className="text-sm">{c.description}</p>
              <p className="text-xs text-muted">ছাড়: {c.type === 'percent' ? `${c.value}%` : taka(c.value)} · সর্বনিম্ন {taka(c.minAmount)} · মেয়াদ {c.expiresOn}</p>
              <button className="btn-outline mt-2 w-full" disabled={status !== 'active'} onClick={async () => setCopied((await copyText(c.code)) ? c.id : '')}>
                <Copy size={16} /> {copied === c.id ? 'কপি হয়েছে ✓' : 'Copy code'}
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
