import type { Coupon, Database } from '../types';
import { taka, uid } from '../utils';
import { getDb, mutate } from './store';

export interface CouponResult { coupon: Coupon; discount: number }

export function couponStatus(db: Database, c: Coupon, userId: string | null): 'active' | 'disabled' | 'expired' | 'used' {
  if (!c.active) return 'disabled';
  const end = new Date(`${c.expiresOn}T23:59:59`);
  if (Number.isNaN(end.getTime()) || end < new Date()) return 'expired';
  if (c.oncePerUser && userId && db.orders.some((o) => o.customerId === userId && o.couponCode === c.code && o.paymentStatus !== 'failed')) return 'used';
  return 'active';
}

export function checkCoupon(db: Database, code: string, amount: number, userId: string | null): CouponResult {
  const coupon = db.coupons.find((c) => c.code === code.trim().toUpperCase());
  if (!coupon) throw new Error('কুপন কোডটি সঠিক নয়।');
  const status = couponStatus(db, coupon, userId);
  if (status === 'disabled') throw new Error('কুপনটি বন্ধ আছে।');
  if (status === 'expired') throw new Error('কুপনের মেয়াদ শেষ।');
  if (status === 'used') throw new Error('আপনি এই কুপন আগে ব্যবহার করেছেন।');
  if (amount < coupon.minAmount) throw new Error(`এই কুপনের জন্য সর্বনিম্ন ${taka(coupon.minAmount)} দরকার।`);
  const raw = coupon.type === 'percent' ? Math.floor((amount * coupon.value) / 100) : coupon.value;
  return { coupon, discount: Math.min(raw, amount - 1) };
}

export const couponService = {
  validate: (code: string, amount: number, userId: string | null) => checkCoupon(getDb(), code, amount, userId),
  save(input: Coupon) {
    const code = input.code.trim().toUpperCase();
    if (!/^[A-Z0-9]{3,20}$/.test(code)) throw new Error('কোড ৩-২০টি ইংরেজি অক্ষর/সংখ্যা হতে হবে।');
    if (!(input.value > 0) || (input.type === 'percent' && input.value > 90)) throw new Error('ছাড়ের মান সঠিক নয় (percent সর্বোচ্চ 90)।');
    if (!(input.minAmount >= 0)) throw new Error('সর্বনিম্ন পরিমাণ সঠিক নয়।');
    if (!input.expiresOn) throw new Error('মেয়াদের তারিখ দিন।');
    mutate((db) => {
      if (db.coupons.some((c) => c.code === code && c.id !== input.id)) throw new Error('এই কোড আগে থেকেই আছে।');
      const coupon = { ...input, code, id: input.id || uid('CPN') };
      const i = db.coupons.findIndex((c) => c.id === coupon.id);
      if (i >= 0) db.coupons[i] = coupon; else db.coupons.push(coupon);
    });
  },
  remove: (id: string) => mutate((db) => { db.coupons = db.coupons.filter((c) => c.id !== id); }),
};
