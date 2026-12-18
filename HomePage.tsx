import { Headset, MessageCircle, PackageSearch, ShieldCheck, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Art, type ArtKind } from '../assets/Art';
import { HeroSlider } from '../components/HeroSlider';
import { NoticeBar } from '../components/NoticeBar';
import { SectionTitle } from '../components/ui';
import { useDb } from '../hooks/useDb';
import { taka } from '../utils';

const offers: { to: string; art: ArtKind; art_title: string; name: string }[] = [
  { to: '/free-fire', art: 'diamonds', art_title: 'ডায়মন্ড অফার', name: 'Free Fire Offer' },
  { to: '/codes', art: 'sale', art_title: 'ডিসকাউন্ট', name: 'Discount Coupon' },
  { to: '/tournament', art: 'trophy', art_title: 'টুর্নামেন্ট', name: 'Demo Tournament' },
];

const games: { to: string; art: ArtKind; name: string; text: string }[] = [
  { to: '/free-fire', art: 'diamonds', name: 'Free Fire', text: 'ডায়মন্ড ও মেম্বারশিপ (ডেমো)' },
  { to: '/roblox', art: 'blocks', name: 'Roblox', text: 'অফিসিয়াল কেনার অপশন' },
];

const reasons = [
  { Icon: Zap, title: 'সহজ অর্ডার', text: 'কয়েক ট্যাপেই অর্ডার' },
  { Icon: ShieldCheck, title: 'নিরাপদ ডেমো চেকআউট', text: 'পাসওয়ার্ড বা OTP চাওয়া হয় না' },
  { Icon: PackageSearch, title: 'অর্ডার ট্র্যাকিং', text: 'স্ট্যাটাস পরিষ্কার দেখা যায়' },
  { Icon: Headset, title: 'কাস্টমার সাপোর্ট', text: 'Contact পেজ থেকে যোগাযোগ' },
];

export function HomePage() {
  const { packages, reviews, settings } = useDb();
  const popular = packages.filter((p) => p.popular && p.enabled);
  return (
    <>
      <NoticeBar />
      <HeroSlider />

      {(() => {
        const cls = 'mt-3 flex w-44 items-center gap-3 rounded-lg bg-gradient-to-r from-brand to-[#2bd84a] px-4 py-2.5 text-white shadow-md';
        const inner = (<><MessageCircle size={28} /><span className="leading-tight"><span className="block text-[11px] opacity-80">CHAT</span><b>WhatsApp</b></span></>);
        return settings.whatsapp
          ? <a className={cls} href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer">{inner}</a>
          : <Link className={cls} to="/contact">{inner}</Link>;
      })()}

      <SectionTitle plain="Special" accent="Offer" />
      <div className="grid grid-cols-3 gap-3">
        {offers.map((o) => (
          <Link key={o.name} to={o.to} className="card overflow-hidden border-b-4 border-b-brand/40">
            <Art kind={o.art} title={o.art_title} className="aspect-square w-full" />
            <p className="px-1 py-3 text-center text-xs font-semibold sm:text-sm">{o.name}</p>
          </Link>
        ))}
      </div>

      <SectionTitle accent="Game Categories" />
      <div className="grid grid-cols-2 gap-3">
        {games.map((g) => (
          <div key={g.name} className="card flex flex-col overflow-hidden">
            <Art kind={g.art} title={g.name} className="aspect-[4/3] w-full" />
            <div className="flex flex-1 flex-col gap-2 p-3 text-center">
              <h3 className="font-bold">{g.name}</h3>
              <p className="flex-1 text-xs text-muted">{g.text}</p>
              <Link to={g.to} className="btn-primary">Buy Now</Link>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle plain="Popular" accent="Packages" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {popular.map((p) => (
          <div key={p.id} className="card p-3 text-center">
            <Art kind={p.kind === 'membership' ? 'pass' : 'diamonds'} className="mx-auto h-14 w-14 rounded-full" />
            <p className="mt-2 text-sm font-semibold">{p.label}</p>
            <p className="font-bold text-price">{taka(p.price)}</p>
            <Link to={`/free-fire?pack=${p.id}`} className="btn-primary mt-2 w-full">Buy Now</Link>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-muted">সব দাম নমুনা (SAMPLE DEMO) — অফিসিয়াল দাম নয়।</p>

      <SectionTitle plain="Why" accent="Choose Us" />
      <div className="grid grid-cols-2 gap-3">
        {reasons.map(({ Icon, title, text }) => (
          <div key={title} className="card p-3">
            <Icon className="text-brand" />
            <h3 className="mt-1 text-sm font-bold">{title}</h3>
            <p className="text-xs text-muted">{text}</p>
          </div>
        ))}
      </div>

      {reviews.length > 0 && (<>
        <SectionTitle plain="Customer" accent="Reviews (Demo)" />
        <div className="grid gap-3 sm:grid-cols-2">
          {reviews.map((r) => (
            <blockquote key={r.id} className="card p-3">
              <div className="flex gap-0.5 text-amber-500" aria-label={`${r.rating} স্টার`}>
                {Array.from({ length: r.rating }, (_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="mt-1 text-sm">{r.text}</p>
              <footer className="mt-1 text-xs text-muted">— {r.name} · DEMO রিভিউ</footer>
            </blockquote>
          ))}
        </div>
      </>)}

      <footer className="mt-8 border-t border-line pt-5 text-sm text-muted">
        <p className="font-bold text-ink">{settings.storeName}</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms and Conditions</Link>
        </div>
        <p className="mt-3">সাপোর্ট: {settings.supportEmail || 'ইমেইল এখনো সেট করা হয়নি'}</p>
        <p className="mt-2 text-xs">Free Fire ও Roblox নিজ নিজ মালিকের ট্রেডমার্ক। এই ডেমো তাদের সাথে সংযুক্ত বা অনুমোদিত নয়।</p>
      </footer>
    </>
  );
}
