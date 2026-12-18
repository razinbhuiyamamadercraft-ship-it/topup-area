import { PackageOpen } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export function SectionTitle({ plain, accent }: { plain?: string; accent: string }) {
  return (
    <div className="mb-3 mt-7 flex items-center gap-3">
      <span className="h-7 w-1.5 rounded bg-brand" />
      <h2 className="text-xl font-bold">{plain} <span className="text-brand">{accent}</span></h2>
      <span className="h-px flex-1 bg-brand/25" />
    </div>
  );
}

export function StepCard({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="card mb-3 overflow-hidden">
      <header className="flex items-center gap-3 border-b border-line px-3 py-3">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-sm font-bold text-white">{n}</span>
        <h2 className="text-lg font-semibold">{title}</h2>
      </header>
      <div className="p-3">{children}</div>
    </section>
  );
}

export function Empty({ text, to, action }: { text: string; to?: string; action?: string }) {
  return (
    <div className="card flex flex-col items-center gap-3 p-8 text-center text-muted">
      <PackageOpen size={40} />
      <p>{text}</p>
      {to && <Link className="btn-primary" to={to}>{action}</Link>}
    </div>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center" onClick={onClose}>
      <div role="dialog" aria-label={title} className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-4 pb-6 sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-bold">{title}</h3>
          <button className="btn-outline" onClick={onClose}>বন্ধ</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Row({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="flex justify-between gap-3 border-b border-line py-1.5 text-sm last:border-0">
      <span className="text-muted">{k}</span>
      <span className="min-w-0 break-all text-right font-semibold">{v}</span>
    </div>
  );
}

const tones: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  processing: 'bg-blue-100 text-blue-800',
  successful: 'bg-green-100 text-green-800',
  completed: 'bg-green-100 text-green-800',
  active: 'bg-green-100 text-green-800',
  failed: 'bg-red-100 text-red-700',
};

export const Badge = ({ status, label }: { status: string; label: string }) => (
  <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${tones[status] ?? 'bg-slate-100 text-slate-600'}`}>{label}</span>
);
