import type { Database, PaymentMethod, WalletTx } from '../types';
import { uid } from '../utils';
import { mockPaymentService } from './PaymentService';
import { mutate } from './store';

export const balanceOf = (db: Database, userId: string) =>
  db.walletTxs
    .filter((t) => t.userId === userId && t.status === 'successful')
    .reduce((sum, t) => sum + (t.type === 'purchase' ? -t.amount : t.amount), 0);

export function addTx(db: Database, tx: Omit<WalletTx, 'id' | 'createdAt'>) {
  db.walletTxs.push({ ...tx, id: uid('WTX'), createdAt: new Date().toISOString() });
}

export const walletService = {
  addMoney(userId: string, amount: number, method: Exclude<PaymentMethod, 'wallet'>, reference: string, simulate: 'success' | 'failure') {
    if (!Number.isInteger(amount) || amount < 10 || amount > 50000) throw new Error('৳10 থেকে ৳50,000 এর মধ্যে পূর্ণ সংখ্যা লিখুন।');
    const result = mockPaymentService.process({ orderRef: uid('TOP'), amount, method, transactionRef: reference }, simulate);
    mutate((db) => {
      if (result.status === 'successful' && db.walletTxs.some((t) => t.type === 'add' && t.status === 'successful' && t.reference === result.transactionRef)) {
        throw new Error('এই রেফারেন্স আগে ব্যবহার হয়েছে। অন্য রেফারেন্স দিন।');
      }
      addTx(db, { userId, type: 'add', amount, method, reference: result.transactionRef, status: result.status });
    });
    return result.status;
  },
};
