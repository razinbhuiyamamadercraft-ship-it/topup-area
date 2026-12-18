import type { DeliveryStatus, Order, PaymentMethod } from '../types';
import { isBdPhone, isPlayerId, taka, uid } from '../utils';
import { checkCoupon } from './CouponService';
import { mockPaymentService } from './PaymentService';
import { mutate } from './store';
import { addTx, balanceOf } from './WalletService';

export interface NewOrder {
  idempotencyKey: string;
  packageId: string;
  playerId: string;
  playerName: string;
  phone: string;
  paymentMethod: PaymentMethod;
  couponCode: string;
  expectedAmount: number;
}

export const orderService = {
  /** একই idempotencyKey দিয়ে বারবার কল করলেও একটিই অর্ডার হয়। দাম সবসময় store থেকে নেওয়া হয়। */
  create(input: NewOrder): Order {
    return mutate((db) => {
      const userId = db.sessionUserId;
      if (!userId) throw new Error('অর্ডার করতে আগে লগইন করুন।');
      const existing = db.orders.find((o) => o.idempotencyKey === input.idempotencyKey && o.customerId === userId);
      if (existing) return existing;
      const pack = db.packages.find((p) => p.id === input.packageId && p.enabled);
      if (!pack) throw new Error('প্যাকেজটি এখন পাওয়া যাচ্ছে না।');
      if (!isPlayerId(input.playerId)) throw new Error('সঠিক Player ID দিন।');
      if (!isBdPhone(input.phone)) throw new Error('সঠিক মোবাইল নম্বর দিন।');
      const discount = input.couponCode ? checkCoupon(db, input.couponCode, pack.price, userId).discount : 0;
      const amount = pack.price - discount;
      if (amount !== input.expectedAmount) throw new Error('দাম পরিবর্তন হয়েছে। আবার দেখে নিশ্চিত করুন।');
      const wallet = input.paymentMethod === 'wallet';
      if (wallet && balanceOf(db, userId) < amount) throw new Error(`ডেমো ওয়ালেটে যথেষ্ট ব্যালেন্স নেই। দরকার ${taka(amount)}।`);
      const order: Order = {
        id: uid('TA'),
        idempotencyKey: input.idempotencyKey,
        customerId: userId,
        game: pack.game,
        packageId: pack.id,
        packageLabel: pack.label,
        playerId: input.playerId,
        playerName: input.playerName.trim(),
        phone: input.phone,
        originalAmount: pack.price,
        discount,
        amount,
        couponCode: discount ? input.couponCode.trim().toUpperCase() : '',
        paymentMethod: input.paymentMethod,
        transactionRef: '',
        paymentStatus: wallet ? 'successful' : 'pending',
        deliveryStatus: 'pending',
        refunded: false,
        createdAt: new Date().toISOString(),
      };
      if (wallet) {
        order.transactionRef = uid('DEMOW');
        addTx(db, { userId, type: 'purchase', amount, method: 'wallet', reference: order.id, status: 'successful' });
      }
      db.orders.unshift(order);
      return order;
    });
  },

  /** শুধু Pending অর্ডারের ফলাফল বসে, তাই একই পেমেন্ট দুইবার প্রসেস হয় না। */
  pay(orderId: string, transactionRef: string, simulate: 'success' | 'failure'): void {
    mutate((db) => {
      const order = db.orders.find((o) => o.id === orderId && o.customerId === db.sessionUserId);
      if (!order) throw new Error('অর্ডার পাওয়া যায়নি।');
      if (order.paymentStatus !== 'pending') return;
      const result = mockPaymentService.process({ orderRef: order.id, amount: order.amount, method: order.paymentMethod, transactionRef }, simulate);
      if (result.status === 'successful' && db.orders.some((o) => o.id !== order.id && o.paymentStatus === 'successful' && o.transactionRef === result.transactionRef)) {
        throw new Error('এই রেফারেন্স অন্য অর্ডারে ব্যবহার হয়েছে।');
      }
      order.transactionRef = result.transactionRef;
      order.paymentStatus = result.status;
      if (result.status === 'failed') order.deliveryStatus = 'failed';
    });
  },

  /** DEMO ADMIN: ডেলিভারি স্ট্যাটাস বদলায়। ওয়ালেট অর্ডার Failed হলে ডেমো টাকা একবার ফেরত যায়। */
  setDelivery(orderId: string, status: DeliveryStatus): void {
    mutate((db) => {
      const order = db.orders.find((o) => o.id === orderId);
      if (!order) throw new Error('অর্ডার পাওয়া যায়নি।');
      if (order.refunded) throw new Error('টাকা ফেরত দেওয়া অর্ডার আর বদলানো যাবে না।');
      if ((status === 'processing' || status === 'completed') && order.paymentStatus !== 'successful') {
        throw new Error('পেমেন্ট সফল না হলে Processing/Completed করা যাবে না।');
      }
      order.deliveryStatus = status;
      if (status === 'failed' && order.paymentMethod === 'wallet' && order.paymentStatus === 'successful') {
        order.refunded = true;
        addTx(db, { userId: order.customerId, type: 'refund', amount: order.amount, method: 'wallet', reference: order.id, status: 'successful' });
      }
    });
  },
};
