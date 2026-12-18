import type { Order } from '../types';
import { deliveryLabel, formatDate, methodLabel, payLabel, taka } from '../utils';
import { Badge, Row } from './ui';

export function OrderDetails({ o }: { o: Order }) {
  return (
    <div>
      <Row k="Order ID" v={o.id} />
      <Row k="Customer ID" v={o.customerId} />
      <Row k="গেম" v="Free Fire" />
      <Row k="প্যাকেজ" v={o.packageLabel} />
      <Row k="Player ID" v={o.playerId} />
      {o.playerName && <Row k="Player Name" v={o.playerName} />}
      <Row k="মোবাইল" v={o.phone} />
      {o.discount > 0 && <Row k={`ছাড় (${o.couponCode})`} v={`- ${taka(o.discount)}`} />}
      <Row k="পরিমাণ" v={taka(o.amount)} />
      <Row k="পেমেন্ট মাধ্যম" v={methodLabel[o.paymentMethod]} />
      <Row k="ডেমো রেফারেন্স" v={o.transactionRef || '—'} />
      <Row k="পেমেন্ট" v={<Badge status={o.paymentStatus} label={payLabel[o.paymentStatus]} />} />
      <Row k="ডেলিভারি" v={<Badge status={o.deliveryStatus} label={deliveryLabel[o.deliveryStatus]} />} />
      {o.refunded && <Row k="রিফান্ড" v="ডেমো ওয়ালেটে ফেরত" />}
      <Row k="তারিখ" v={formatDate(o.createdAt)} />
    </div>
  );
}
