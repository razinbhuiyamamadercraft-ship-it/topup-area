import type { Banner, Pack, Review, Settings } from '../types';
import { uid } from '../utils';
import { mutate } from './store';

function upsert<T extends { id: string }>(list: T[], item: T, prefix: string) {
  const i = list.findIndex((x) => x.id === item.id);
  if (i >= 0) list[i] = item;
  else list.push({ ...item, id: uid(prefix) });
}

export const productService = {
  savePackage(p: Pack) {
    if (!p.label.trim()) throw new Error('প্যাকেজের নাম দিন।');
    if (!Number.isInteger(p.quantity) || p.quantity < 1) throw new Error('পরিমাণ সঠিক নয়।');
    if (!Number.isInteger(p.price) || p.price < 1) throw new Error('দাম সঠিক নয়।');
    mutate((db) => upsert(db.packages, p, 'PKG'));
  },
  removePackage: (id: string) => mutate((db) => { db.packages = db.packages.filter((p) => p.id !== id); }),
  saveBanner(b: Banner) {
    if (!b.title.trim()) throw new Error('ব্যানারের শিরোনাম দিন।');
    if (b.link && !b.link.startsWith('/')) throw new Error('লিংক / দিয়ে শুরু হতে হবে, যেমন /free-fire');
    if (b.image && !/^(https:\/\/|data:image\/)/.test(b.image)) throw new Error('ছবির লিংক https:// দিয়ে শুরু হতে হবে।');
    mutate((db) => upsert(db.banners, b, 'BNR'));
  },
  removeBanner: (id: string) => mutate((db) => { db.banners = db.banners.filter((b) => b.id !== id); }),
  saveReview(r: Review) {
    if (!r.name.trim() || !r.text.trim()) throw new Error('নাম ও রিভিউ লিখুন।');
    mutate((db) => upsert(db.reviews, r, 'REV'));
  },
  removeReview: (id: string) => mutate((db) => { db.reviews = db.reviews.filter((r) => r.id !== id); }),
  saveSettings(s: Settings) {
    if (!s.storeName.trim()) throw new Error('স্টোরের নাম দিন।');
    if (s.whatsapp && !/^\d{10,15}$/.test(s.whatsapp)) throw new Error('WhatsApp নম্বর দেশ কোডসহ শুধু সংখ্যা দিন, যেমন 8801XXXXXXXXX');
    mutate((db) => { db.settings = s; });
  },
};
