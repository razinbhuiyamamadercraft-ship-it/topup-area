import { useState, type FormEvent } from 'react';
import { useDb } from '../hooks/useDb';
import { productService } from '../services/ProductService';
import { resetDb } from '../services/store';
import type { Settings } from '../types';

type FieldDef = [keyof Settings, string, boolean?];

const settingFields: FieldDef[] = [
  ['storeName', 'Store name'], ['supportEmail', 'Support email'], ['whatsapp', 'WhatsApp নম্বর (8801XXXXXXXXX)'],
  ['bkashNumber', 'bKash Demo প্রাপক'], ['nagadNumber', 'Nagad Demo প্রাপক'],
  ['paymentInstructions', 'পেমেন্ট নির্দেশনা', true], ['notice', 'Store announcement', true],
  ['rules', 'Rules & Conditions (প্রতি লাইনে একটি)', true], ['about', 'About Us', true],
];

function SettingsForm({ fields }: { fields: FieldDef[] }) {
  const { settings } = useDb();
  const [form, setForm] = useState(settings);
  const [msg, setMsg] = useState('');
  function save(e: FormEvent) {
    e.preventDefault();
    try {
      productService.saveSettings(form);
      setMsg('সেভ হয়েছে ✓');
    } catch (err) {
      setMsg((err as Error).message);
    }
  }
  return (
    <form onSubmit={save} className="card space-y-3 p-4">
      {fields.map(([key, label, long]) => (
        <label key={key} className="block"><span className="label">{label}</span>
          {long
            ? <textarea className="input" rows={key === 'rules' ? 7 : 3} value={form[key]} onChange={(e) => { setForm({ ...form, [key]: e.target.value }); setMsg(''); }} />
            : <input className="input" value={form[key]} onChange={(e) => { setForm({ ...form, [key]: e.target.value }); setMsg(''); }} />}
        </label>
      ))}
      {msg && <p role="status" className="text-sm font-semibold">{msg}</p>}
      <button className="btn-primary w-full">Save</button>
    </form>
  );
}

export const AdminNotice = () => <SettingsForm fields={[['notice', 'হোমপেজের নোটিশ (খালি রাখলে দেখাবে না)', true]]} />;

export function AdminSettings() {
  const [sure, setSure] = useState(false);
  return (
    <>
      <SettingsForm fields={settingFields} />
      <button className="btn-outline mt-4 w-full text-red-600" onClick={() => { if (sure) { resetDb(); setSure(false); } else setSure(true); }}>
        {sure ? 'নিশ্চিত? সব ডেমো ডেটা মুছবে' : 'Reset all demo data'}
      </button>
    </>
  );
}
