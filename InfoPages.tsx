import { ExternalLink, Mail, MessageCircle, Trophy } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Art } from '../assets/Art';
import { SectionTitle } from '../components/ui';
import { useDb } from '../hooks/useDb';

const Page = ({ title, children }: { title: string; children: ReactNode }) => (
  <>
    <SectionTitle accent={title} />
    <div className="card space-y-3 p-4 text-sm leading-relaxed">{children}</div>
  </>
);

const External = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className="btn-primary w-full" href={href} target="_blank" rel="noreferrer">{children} <ExternalLink size={16} /></a>
);

export const RobloxPage = () => (
  <Page title="Roblox">
    <Art kind="blocks" title="Roblox" className="aspect-[2/1] w-full rounded-lg" />
    <p>Roblox একটি অনলাইন প্ল্যাটফর্ম যেখানে ব্যবহারকারীরা গেম খেলে ও তৈরি করে। Robux হলো Roblox-এর ভার্চুয়াল কারেন্সি।</p>
    <h3 className="font-bold">অফিসিয়ালভাবে কেনার উপায়</h3>
    <ul className="list-disc pl-5">
      <li>Roblox-এর অফিসিয়াল ওয়েবসাইট বা অ্যাপের ভেতর থেকে।</li>
      <li>অনুমোদিত বিক্রেতার অফিসিয়াল Roblox Gift Card।</li>
      <li>দাম, পেমেন্ট মাধ্যম ও বাংলাদেশে প্রাপ্যতা Roblox নিজে ঠিক করে — কেনার আগে সেখানে দেখে নিন।</li>
    </ul>
    <p className="rounded-lg bg-red-50 p-3 font-semibold text-red-700">TopUp ARea Robux বিক্রি বা ট্রান্সফার করে না। আপনার Roblox পাসওয়ার্ড বা OTP কাউকে দেবেন না।</p>
    <External href="https://www.roblox.com/upgrades/robux">Roblox-এ Robux কিনুন</External>
    <External href="https://www.roblox.com/giftcards">অফিসিয়াল Gift Card</External>
    <p className="text-muted">অনুমোদিত ক্যাটালগ যুক্ত করার ব্যবস্থা ভবিষ্যতে: src/data/robloxCatalog.ts</p>
  </Page>
);

export const TournamentPage = () => (
  <Page title="Demo Tournament">
    <Trophy className="mx-auto text-amber-500" size={48} />
    <p>এটি একটি <b>নমুনা প্রমোশন</b>। কোনো আসল টুর্নামেন্ট, রেজিস্ট্রেশন ফি বা পুরস্কার নেই।</p>
    <Link to="/free-fire" className="btn-primary w-full">ডায়মন্ড প্যাকেজ দেখুন</Link>
  </Page>
);

export const AboutPage = () => {
  const { settings } = useDb();
  return <Page title="About Us"><p>{settings.about}</p><p>এই ভার্সনে আসল পেমেন্ট বা গেম সাপ্লায়ার যুক্ত নেই।</p></Page>;
};

export function ContactPage() {
  const { settings } = useDb();
  return (
    <Page title="Contact Us">
      {settings.whatsapp
        ? <External href={`https://wa.me/${settings.whatsapp}`}><MessageCircle size={18} /> WhatsApp: +{settings.whatsapp}</External>
        : <p className="text-muted">WhatsApp নম্বর এখনো সেট করা হয়নি। (Admin → Settings থেকে দিন)</p>}
      {settings.supportEmail
        ? <a className="btn-outline w-full break-all" href={`mailto:${settings.supportEmail}`}><Mail size={18} /> {settings.supportEmail}</a>
        : <p className="text-muted">সাপোর্ট ইমেইল এখনো সেট করা হয়নি।</p>}
    </Page>
  );
}

export const PrivacyPage = () => (
  <Page title="Privacy Policy">
    <p>এই ডেমো ভার্সনে আপনার নাম, ইমেইল, পাসওয়ার্ড হ্যাশ, মোবাইল নম্বর, Player ID ও অর্ডার শুধু আপনার ডিভাইসের ব্রাউজার/অ্যাপ স্টোরেজে থাকে। অ্যাপ এগুলো কোনো সার্ভারে পাঠায় না।</p>
    <p>ব্রাউজার ডেটা মুছলে সব তথ্য মুছে যায়। ফন্ট Google Fonts থেকে লোড হয়।</p>
    <p>আসল সার্ভিস চালুর আগে এই পলিসি আইনগতভাবে যাচাই করে নতুন করে লিখতে হবে।</p>
  </Page>
);

export function TermsPage() {
  const { settings } = useDb();
  return (
    <Page title="Terms and Conditions">
      <ul className="list-disc pl-5">{settings.rules.split('\n').filter(Boolean).map((r, i) => <li key={i}>{r}</li>)}</ul>
      <p>এটি ডেমো; কোনো কেনাবেচা বা আর্থিক বাধ্যবাধকতা তৈরি হয় না।</p>
    </Page>
  );
}
