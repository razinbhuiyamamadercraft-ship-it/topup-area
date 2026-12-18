import { useDb } from '../hooks/useDb';
import { couponService } from '../services/CouponService';
import { productService } from '../services/ProductService';
import type { Banner, Coupon, Pack, Review } from '../types';
import { taka } from '../utils';
import { CrudList } from './CrudList';

export function AdminPackages() {
  const { packages } = useDb();
  return (
    <CrudList<Pack>
      items={packages}
      addLabel="Add package"
      blank={{ id: '', game: 'freefire', kind: 'diamond', label: '', quantity: 1, price: 1, enabled: true, popular: false }}
      fields={[
        { key: 'label', label: 'নাম (যেমন 100 Diamonds)' },
        { key: 'kind', label: 'ধরন', type: 'select', options: [['diamond', 'Diamond'], ['membership', 'Membership']] },
        { key: 'quantity', label: 'পরিমাণ', type: 'number' },
        { key: 'price', label: 'ডেমো দাম (৳)', type: 'number' },
        { key: 'enabled', label: 'চালু (Enabled)', type: 'checkbox' },
        { key: 'popular', label: 'হোমপেজে Popular', type: 'checkbox' },
      ]}
      render={(p) => <><b>{p.label}</b> · <span className="text-price">{taka(p.price)}</span><br /><span className="text-xs text-muted">Qty {p.quantity} · {p.enabled ? 'চালু' : 'বন্ধ'}{p.popular ? ' · Popular' : ''}</span></>}
      onSave={productService.savePackage}
      onDelete={productService.removePackage}
    />
  );
}

export function AdminBanners() {
  const { banners } = useDb();
  return (
    <CrudList<Banner>
      items={banners}
      addLabel="Add banner"
      blank={{ id: '', badge: 'অফার', title: '', subtitle: '', link: '/free-fire', theme: 'green', image: '' }}
      fields={[
        { key: 'badge', label: 'ছোট ট্যাগ' },
        { key: 'title', label: 'শিরোনাম' },
        { key: 'subtitle', label: 'বিবরণ' },
        { key: 'link', label: 'ক্লিক করলে কোথায় যাবে (যেমন /free-fire)' },
        { key: 'theme', label: 'রঙ', type: 'select', options: [['green', 'সবুজ'], ['dark', 'গাঢ়'], ['orange', 'কমলা']] },
        { key: 'image', label: 'ছবি (ঐচ্ছিক, নিজের ছবি দিন)', type: 'image' },
      ]}
      render={(b) => <><b>{b.title}</b><br /><span className="text-xs text-muted">{b.subtitle}</span></>}
      onSave={productService.saveBanner}
      onDelete={productService.removeBanner}
    />
  );
}

export function AdminCoupons() {
  const { coupons } = useDb();
  return (
    <CrudList<Coupon>
      items={coupons}
      addLabel="Add coupon"
      blank={{ id: '', code: '', description: '', type: 'percent', value: 5, minAmount: 0, expiresOn: '2027-12-31', active: true, oncePerUser: false }}
      fields={[
        { key: 'code', label: 'কোড' },
        { key: 'description', label: 'বিবরণ' },
        { key: 'type', label: 'ছাড়ের ধরন', type: 'select', options: [['percent', 'Percent %'], ['flat', 'নির্দিষ্ট টাকা ৳']] },
        { key: 'value', label: 'মান', type: 'number' },
        { key: 'minAmount', label: 'সর্বনিম্ন অর্ডার (৳)', type: 'number' },
        { key: 'expiresOn', label: 'মেয়াদ', type: 'date' },
        { key: 'active', label: 'চালু', type: 'checkbox' },
        { key: 'oncePerUser', label: 'প্রতি ইউজার একবার', type: 'checkbox' },
      ]}
      render={(c) => <><b>{c.code}</b> · {c.type === 'percent' ? `${c.value}%` : taka(c.value)}<br /><span className="text-xs text-muted">{c.active ? 'চালু' : 'বন্ধ'} · {c.expiresOn}</span></>}
      onSave={couponService.save}
      onDelete={couponService.remove}
    />
  );
}

export function AdminReviews() {
  const { reviews } = useDb();
  return (
    <CrudList<Review>
      items={reviews}
      addLabel="Add demo review"
      blank={{ id: '', name: '', rating: 5, text: '' }}
      fields={[
        { key: 'name', label: 'নাম (ডেমো)' },
        { key: 'rating', label: 'রেটিং', type: 'select', options: ['5', '4', '3', '2', '1'].map((v): [string, string] => [v, `${v} স্টার`]) },
        { key: 'text', label: 'রিভিউ', type: 'textarea' },
      ]}
      render={(r) => <><b>{r.name}</b> · {r.rating}★<br /><span className="text-xs text-muted">{r.text}</span></>}
      onSave={(r) => productService.saveReview({ ...r, rating: Number(r.rating) })}
      onDelete={productService.removeReview}
    />
  );
}
