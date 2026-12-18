import type { PaymentMethod } from '../types';
import { isTrxRef } from '../utils';

export interface PaymentRequest { orderRef: string; amount: number; method: PaymentMethod; transactionRef: string }
export interface PaymentResult { status: 'successful' | 'failed'; transactionRef: string }

/**
 * ভবিষ্যতের আসল gateway এই interface মেনে চলবে, কিন্তু যাচাই হবে শুধু secure backend-এ,
 * অফিসিয়াল gateway response দিয়ে। কাস্টমারের লেখা Transaction ID কখনো পেমেন্টের প্রমাণ নয়।
 */
export interface PaymentService {
  process(request: PaymentRequest, simulate: 'success' | 'failure'): PaymentResult;
}

export const mockPaymentService: PaymentService = {
  process(request, simulate) {
    const ref = request.transactionRef.trim().toUpperCase();
    if (!isTrxRef(ref)) throw new Error('ডেমো রেফারেন্স ৫-৩০টি ইংরেজি অক্ষর/সংখ্যা হতে হবে।');
    if (!(request.amount > 0)) throw new Error('পরিমাণ সঠিক নয়।');
    return { status: simulate === 'success' ? 'successful' : 'failed', transactionRef: ref };
  },
};
