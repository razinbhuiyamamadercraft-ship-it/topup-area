import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Modal } from '../components/ui';

export interface Field {
  key: string;
  label: string;
  type?: 'text' | 'number' | 'checkbox' | 'date' | 'textarea' | 'select' | 'image';
  options?: [string, string][];
}

interface Props<T> {
  items: T[];
  fields: Field[];
  blank: T;
  addLabel: string;
  render: (item: T) => ReactNode;
  onSave: (item: T) => void;
  onDelete: (id: string) => void;
}

/** ফোনের গ্যালারি থেকে ছবি ছোট করে data URL বানায় (storage বাঁচাতে) */
function shrinkImage(file: File, done: (url: string) => void) {
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, 900 / img.width);
    const canvas = document.createElement('canvas');
    canvas.width = img.width * scale;
    canvas.height = img.height * scale;
    canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
    done(canvas.toDataURL('image/jpeg', 0.75));
    URL.revokeObjectURL(img.src);
  };
  img.src = URL.createObjectURL(file);
}

export function CrudList<T extends { id: string }>({ items, fields, blank, addLabel, render, onSave, onDelete }: Props<T>) {
  const [editing, setEditing] = useState<T | null>(null);
  const [deleting, setDeleting] = useState('');
  const [error, setError] = useState('');

  const set = (key: string, value: unknown) => setEditing((e) => (e ? { ...e, [key]: value } : e));

  function submit(e: FormEvent) {
    e.preventDefault();
    try {
      onSave(editing!);
      setEditing(null);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <>
      <button className="btn-primary mb-3 w-full" onClick={() => { setEditing(blank); setError(''); }}><Plus size={18} /> {addLabel}</button>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="card flex items-center gap-2 p-3">
            <div className="min-w-0 flex-1 break-words text-sm">{render(item)}</div>
            <button aria-label="Edit" className="btn-outline px-3" onClick={() => { setEditing(item); setError(''); }}><Pencil size={16} /></button>
            <button aria-label="Delete" className={deleting === item.id ? 'btn-danger px-3 text-xs' : 'btn-outline px-3 text-red-600'}
              onClick={() => { if (deleting === item.id) { onDelete(item.id); setDeleting(''); } else setDeleting(item.id); }}>
              {deleting === item.id ? 'নিশ্চিত?' : <Trash2 size={16} />}
            </button>
          </div>
        ))}
      </div>
      {editing && (
        <Modal title={editing.id ? 'Edit' : addLabel} onClose={() => setEditing(null)}>
          <form onSubmit={submit} className="space-y-3" noValidate>
            {fields.map(({ key, label, type = 'text', options }) => {
              const value = (editing as Record<string, unknown>)[key];
              if (type === 'checkbox') {
                return <label key={key} className="flex items-center gap-2"><input type="checkbox" className="h-5 w-5 accent-green-600" checked={Boolean(value)} onChange={(e) => set(key, e.target.checked)} /> {label}</label>;
              }
              return (
                <label key={key} className="block"><span className="label">{label}</span>
                  {type === 'select' ? (
                    <select className="input" value={String(value)} onChange={(e) => set(key, e.target.value)}>{options!.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
                  ) : type === 'textarea' ? (
                    <textarea className="input" rows={3} value={String(value)} onChange={(e) => set(key, e.target.value)} />
                  ) : type === 'image' ? (
                    <>
                      <input className="input" placeholder="https://... (খালি রাখলে রঙিন ডিজাইন)" value={String(value)} onChange={(e) => set(key, e.target.value)} />
                      <input type="file" accept="image/*" className="mt-2 w-full text-sm" onChange={(e) => { const f = e.target.files?.[0]; if (f) shrinkImage(f, (url) => set(key, url)); }} />
                    </>
                  ) : (
                    <input className="input" type={type} value={String(value)} onChange={(e) => set(key, type === 'number' ? Number(e.target.value) : e.target.value)} />
                  )}
                </label>
              );
            })}
            {error && <p className="err" role="alert">{error}</p>}
            <button className="btn-primary w-full">Save</button>
          </form>
        </Modal>
      )}
    </>
  );
}
