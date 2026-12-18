import { X } from 'lucide-react';
import { useState } from 'react';
import { useDb } from '../hooks/useDb';

export function NoticeBar() {
  const { notice } = useDb().settings;
  const [closed, setClosed] = useState('');
  if (!notice || closed === notice) return null;
  return (
    <div className="card mt-2 flex h-12 items-center overflow-hidden">
      <span className="flex h-full items-center gap-2 bg-brand px-3 text-xs font-bold text-white">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" />NOTICE
      </span>
      <div className="min-w-0 flex-1 overflow-hidden text-sm"><span className="marquee">{notice}</span></div>
      <button aria-label="নোটিশ বন্ধ করুন" className="mr-2 grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full bg-brand text-white" onClick={() => setClosed(notice)}>
        <X size={16} />
      </button>
    </div>
  );
}
